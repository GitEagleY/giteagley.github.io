import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';
import type { LevelData } from '../levels/types';
import {
  BALL_MASS,
  FIXED_TIMESTEP,
  RunTracker,
  computeChaosRicochet,
  computeLaunchVelocity,
  getBallMaterial,
  getBlockHalfExtents,
  getBlockMaterial,
  isChaosSpeed,
  type Rng,
  type RunOutcome,
} from './physicsConfig';
import { BALL_RADIUS } from '../utils/constants';

/**
 * Headless replica of the in-game physics (same Rapier engine, same shared
 * tuning from physicsConfig). Used by tests to prove that levels are solvable.
 */

export interface SimulationResult {
  outcome: RunOutcome;
  time: number;
  /** Ball position sampled twice per second — useful to debug failures. */
  path: string[];
}

let rapierReady: Promise<void> | null = null;
const ensureRapier = () => (rapierReady ??= RAPIER.init());

export function mulberry32(seed: number): Rng {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export async function simulateLevel(
  level: LevelData,
  removedIds: ReadonlySet<string>,
  speed: number,
  seed = 1
): Promise<SimulationResult> {
  await ensureRapier();
  const rng = mulberry32(seed);
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  world.timestep = FIXED_TIMESTEP;

  try {
    for (const block of level.blocks) {
      if (removedIds.has(block.id)) continue;
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(block.rotation ?? [0, 0, 0])));
      const body = world.createRigidBody(
        RAPIER.RigidBodyDesc.fixed().setTranslation(...block.position).setRotation(q)
      );
      const half = getBlockHalfExtents(block);
      const mat = getBlockMaterial(block, speed);
      const colDesc = RAPIER.ColliderDesc.cuboid(...half)
        .setRestitution(mat.restitution)
        .setFriction(mat.friction);
      if (mat.useMaxRestitution) {
        colDesc.setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Max);
      }
      world.createCollider(colDesc, body);
    }

    const bm = getBallMaterial(speed);
    const ballBody = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(...level.ballStart)
        .setCcdEnabled(true)
        .setLinearDamping(bm.linearDamping)
        .setAngularDamping(bm.angularDamping)
    );
    const ballCollider = world.createCollider(
      RAPIER.ColliderDesc.ball(BALL_RADIUS)
        .setRestitution(bm.restitution)
        .setFriction(bm.friction)
        .setMass(BALL_MASS)
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),
      ballBody
    );
    const events = new RAPIER.EventQueue(true);

    // PLAYING phase: the ball settles on the start tile for ~1.5 s
    for (let i = 0; i < 90; i++) world.step();

    const launch = computeLaunchVelocity(level.launchDirection, speed, rng);
    ballBody.setLinvel(launch.linvel, true);
    if (launch.angvel) ballBody.setAngvel(launch.angvel, true);

    const tracker = new RunTracker(level);
    const chaos = isChaosSpeed(speed);
    const path: string[] = [];
    const maxSteps = Math.ceil((level.timeLimit + 2) / FIXED_TIMESTEP);

    for (let step = 0; step < maxSteps; step++) {
      world.step(events);
      if (chaos) {
        events.drainCollisionEvents((h1, h2, started) => {
          if (!started || (h1 !== ballCollider.handle && h2 !== ballCollider.handle)) return;
          const next = computeChaosRicochet(ballBody.linvel(), speed, rng);
          if (next) ballBody.setLinvel(next, true);
        });
      }
      const p = ballBody.translation();
      if (step % 30 === 0) path.push(`(${p.x.toFixed(1)},${p.y.toFixed(1)},${p.z.toFixed(1)})`);
      const outcome = tracker.update(p, ballBody.linvel(), FIXED_TIMESTEP);
      if (outcome) return { outcome, time: tracker.time, path };
    }
    return { outcome: 'timeout', time: tracker.time, path };
  } finally {
    world.free();
  }
}
