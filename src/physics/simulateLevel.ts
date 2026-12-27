import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';
import type { BlockDefinition, LevelData } from '../levels/types';
import {
  BALL_MASS,
  FIXED_TIMESTEP,
  PUSHABLE_ANGULAR_DAMPING,
  PUSHABLE_FRICTION,
  PUSHABLE_LINEAR_DAMPING,
  PUSHABLE_MASS,
  PUSHABLE_RESTITUTION,
  RunTracker,
  checkMechanicTriggers,
  computeChaosRicochet,
  computeLaunchVelocity,
  computeMoverPosition,
  computeRotorAngle,
  evaluateSpecialPads,
  getBallMaterial,
  getBlockHalfExtents,
  getBlockMaterial,
  getCurveSegments,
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
  activatedButtons: string[];
  usedBoosters: string[];
  usedPortals: string[];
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
  seed = 1,
  obstaclesMoving = level.solutionObstaclesMoving ?? true
): Promise<SimulationResult> {
  await ensureRapier();
  const rng = mulberry32(seed);
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  world.timestep = FIXED_TIMESTEP;

  try {
    const gateBodies = new Map<string, { block: BlockDefinition; body: RAPIER.RigidBody }>();
    const movers: Array<{ block: BlockDefinition; body: RAPIER.RigidBody }> = [];
    const rotors: Array<{ block: BlockDefinition; body: RAPIER.RigidBody }> = [];

    for (const block of level.blocks) {
      if (removedIds.has(block.id)) continue;
      // Floor trigger pads are non-blocking sensors resting on floor tiles
      if (
        block.type === 'button' ||
        block.type === 'zapper' ||
        block.type === 'booster' ||
        block.type === 'portal'
      ) {
        continue;
      }

      const mat = getBlockMaterial(block, speed);

      if (block.shape === 'curve') {
        const blockQuat = new THREE.Quaternion().setFromEuler(
          new THREE.Euler(...(block.rotation ?? [0, 0, 0]))
        );
        const body = world.createRigidBody(
          RAPIER.RigidBodyDesc.fixed().setTranslation(...block.position).setRotation(blockQuat)
        );
        for (const seg of getCurveSegments(block.curveRadius)) {
          const segQuat = new THREE.Quaternion().setFromEuler(
            new THREE.Euler(0, seg.localRotationY, 0)
          );
          const colDesc = RAPIER.ColliderDesc.cuboid(
            seg.size[0] / 2,
            seg.size[1] / 2,
            seg.size[2] / 2
          )
            .setTranslation(...seg.localPosition)
            .setRotation(segQuat)
            .setRestitution(mat.restitution)
            .setFriction(mat.friction);
          if (mat.useMaxRestitution) {
            colDesc.setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Max);
          }
          world.createCollider(colDesc, body);
        }
        continue;
      }

      if (block.type === 'mover') {
        const startPos = computeMoverPosition(block, 0);
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(block.rotation ?? [0, 0, 0])));
        const body = world.createRigidBody(
          RAPIER.RigidBodyDesc.kinematicPositionBased()
            .setTranslation(...startPos)
            .setRotation(q)
        );
        const half = getBlockHalfExtents(block);
        world.createCollider(
          RAPIER.ColliderDesc.cuboid(...half)
            .setRestitution(mat.restitution)
            .setFriction(mat.friction),
          body
        );
        movers.push({ block, body });
        continue;
      }

      if (block.type === 'rotor') {
        const startAngle = computeRotorAngle(block, 0);
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, startAngle, 0));
        const body = world.createRigidBody(
          RAPIER.RigidBodyDesc.kinematicPositionBased()
            .setTranslation(...block.position)
            .setRotation(q)
        );
        const half = getBlockHalfExtents(block);
        world.createCollider(
          RAPIER.ColliderDesc.cuboid(...half)
            .setRestitution(0.75)
            .setFriction(0.05),
          body
        );
        rotors.push({ block, body });
        continue;
      }

      if (block.type === 'pushable') {
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(block.rotation ?? [0, 0, 0])));
        const body = world.createRigidBody(
          RAPIER.RigidBodyDesc.dynamic()
            .setTranslation(...block.position)
            .setRotation(q)
            .setCcdEnabled(true)
            .setLinearDamping(PUSHABLE_LINEAR_DAMPING)
            .setAngularDamping(PUSHABLE_ANGULAR_DAMPING)
        );
        const half = getBlockHalfExtents(block);
        world.createCollider(
          RAPIER.ColliderDesc.cuboid(...half)
            .setMass(PUSHABLE_MASS)
            .setFriction(PUSHABLE_FRICTION)
            .setRestitution(PUSHABLE_RESTITUTION),
          body
        );
        continue;
      }

      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(block.rotation ?? [0, 0, 0])));
      const body = world.createRigidBody(
        RAPIER.RigidBodyDesc.fixed().setTranslation(...block.position).setRotation(q)
      );
      const half = getBlockHalfExtents(block);
      const colDesc = RAPIER.ColliderDesc.cuboid(...half)
        .setRestitution(mat.restitution)
        .setFriction(mat.friction);
      if (mat.useMaxRestitution) {
        colDesc.setRestitutionCombineRule(RAPIER.CoefficientCombineRule.Max);
      }
      world.createCollider(colDesc, body);

      if (block.type === 'gate') {
        gateBodies.set(block.id, { block, body });
      }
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
    const activatedButtons = new Set<string>();
    const usedBoosters = new Set<string>();
    const usedPortals = new Set<string>();
    const padCooldowns = new Map<string, number>();
    const chaos = isChaosSpeed(speed);
    const path: string[] = [];
    const maxSteps = Math.ceil((level.timeLimit + 2) / FIXED_TIMESTEP);
    let moverTime = 0;

    for (let step = 0; step < maxSteps; step++) {
      if (obstaclesMoving) {
        moverTime += FIXED_TIMESTEP;
        for (const m of movers) {
          const [mx, my, mz] = computeMoverPosition(m.block, moverTime);
          m.body.setNextKinematicTranslation({ x: mx, y: my, z: mz });
        }
        for (const r of rotors) {
          const angle = computeRotorAngle(r.block, moverTime);
          const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, angle, 0));
          r.body.setNextKinematicRotation(q);
        }
      }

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

      const triggers = checkMechanicTriggers(p, level.blocks, activatedButtons);
      if (triggers.newlyActivatedButtons.length > 0) {
        for (const btnId of triggers.newlyActivatedButtons) {
          activatedButtons.add(btnId);
        }
        for (const { block, body } of gateBodies.values()) {
          if (block.controlledBy && activatedButtons.has(block.controlledBy)) {
            body.setEnabled(false);
          }
        }
      }
      if (triggers.zapped) {
        return {
          outcome: 'zapped',
          time: tracker.time + FIXED_TIMESTEP,
          path,
          activatedButtons: [...activatedButtons],
          usedBoosters: [...usedBoosters],
          usedPortals: [...usedPortals],
        };
      }

      const special = evaluateSpecialPads(p, ballBody.linvel(), level.blocks, tracker.time, padCooldowns);
      if (special.boost) {
        usedBoosters.add(special.boost.blockId);
        ballBody.setLinvel(special.boost.linvel, true);
      } else if (special.portal) {
        usedPortals.add(special.portal.fromId);
        ballBody.setTranslation(special.portal.position, true);
        ballBody.setLinvel(special.portal.linvel, true);
      }

      const outcome = tracker.update(ballBody.translation(), ballBody.linvel(), FIXED_TIMESTEP);
      if (outcome) {
        return {
          outcome,
          time: tracker.time,
          path,
          activatedButtons: [...activatedButtons],
          usedBoosters: [...usedBoosters],
          usedPortals: [...usedPortals],
        };
      }
    }
    return {
      outcome: 'timeout',
      time: tracker.time,
      path,
      activatedButtons: [...activatedButtons],
      usedBoosters: [...usedBoosters],
      usedPortals: [...usedPortals],
    };
  } finally {
    world.free();
  }
}
