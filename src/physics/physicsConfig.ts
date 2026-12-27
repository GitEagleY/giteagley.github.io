import type { BlockDefinition, LevelData, Position3D } from '../levels/types';
import { FAIL_Y_THRESHOLD } from '../utils/constants';

/**
 * Single source of truth for every physics tuning value.
 * Used by the live game (Ball / VoxelBlock) AND by the headless level
 * simulator, so a level that passes the simulation behaves the same in-game.
 */

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export type Rng = () => number;
export type RunOutcome = 'WIN' | 'fell' | 'stuck' | 'timeout' | 'zapped';

/** Speeds at or above this value enable the "Chaos" ricochet mode. */
export const CHAOS_SPEED_THRESHOLD = 13;
export const isChaosSpeed = (speed: number): boolean => speed >= CHAOS_SPEED_THRESHOLD;

export const BALL_MASS = 1.5;
export const FIXED_TIMESTEP = 1 / 60;

/** Win when horizontal distance to the finish is below this and |dy| below WIN_HEIGHT. */
export const WIN_RADIUS = 0.98;
export const WIN_HEIGHT = 1.35;

/** A ball slower than STUCK_SPEED for STUCK_SECONDS (after the grace period) is stuck. */
export const STUCK_SPEED = 0.12;
export const STUCK_SECONDS = 1.5;
export const LAUNCH_GRACE_SECONDS = 0.8;

/** Visual/collider sizes. */
export const CUBE_SIZE: Position3D = [0.95, 0.95, 0.95];
export const BUMPER_SIZE: Position3D = [1.42, 0.95, 0.22];
export const PUSHABLE_SIZE: Position3D = [0.82, 0.82, 0.82];
export const ROTOR_DEFAULT_SIZE: Position3D = [2.2, 0.72, 0.28];

/** Dynamic pushable crate physics tuning (lightweight enough for the 1.5 kg sphere to shove). */
export const PUSHABLE_MASS = 0.25;
export const PUSHABLE_FRICTION = 0.08;
export const PUSHABLE_RESTITUTION = 0.12;
export const PUSHABLE_LINEAR_DAMPING = 0.45;
export const PUSHABLE_ANGULAR_DAMPING = 0.8;

/** Proximity radii for floor pressure buttons, zappers, boosters, and portals. */
export const BUTTON_TRIGGER_RADIUS = 0.72;
export const BUTTON_TRIGGER_HEIGHT = 1.25;
export const ZAPPER_HIT_RADIUS = 0.62;
export const ZAPPER_HIT_HEIGHT = 0.95;
export const BOOSTER_RADIUS = 0.58;
export const BOOSTER_HEIGHT = 1.0;
export const BOOSTER_DEFAULT_SPEED = 9.5;
export const BOOSTER_DEFAULT_UP = 4.2;
export const BOOSTER_COOLDOWN = 0.35;
export const PORTAL_RADIUS = 0.55;
export const PORTAL_HEIGHT = 1.1;
export const PORTAL_MIN_EXIT_SPEED = 5.5;
export const PORTAL_COOLDOWN = 0.45;

export const CURVE_SEGMENTS = 5;
export const CURVE_DEFAULT_RADIUS = 0.9;
export const CURVE_THICKNESS = 0.16;
export const CURVE_HEIGHT = 0.95;

export interface CurveSegment {
  /** Local offset relative to the curve block's position (before block.rotation). */
  localPosition: Position3D;
  /** Local Y rotation in radians (before block.rotation). */
  localRotationY: number;
  /** Full box dimensions [thickness, height, chordLength]. */
  size: Position3D;
}

/**
 * Generates smooth tangential cuboid chords forming a 90° quarter-circle outer wall
 * spanning θ ∈ [0, π/2] in the local +X/+Z quadrant. Shared between live Rapier
 * CuboidColliders and the headless simulator.
 */
export function getCurveSegments(radius = CURVE_DEFAULT_RADIUS): CurveSegment[] {
  const step = Math.PI / (2 * CURVE_SEGMENTS);
  const chordLen = 2 * radius * Math.sin(step / 2) + 0.08;
  const segments: CurveSegment[] = [];
  for (let i = 0; i < CURVE_SEGMENTS; i++) {
    const theta = (i + 0.5) * step;
    segments.push({
      localPosition: [radius * Math.cos(theta), 0, radius * Math.sin(theta)],
      localRotationY: -theta,
      size: [CURVE_THICKNESS, CURVE_HEIGHT, chordLen],
    });
  }
  return segments;
}

/**
 * Smooth sinusoidal travel for kinematic copper sliders.
 * At moverTime = 0 and movePhase = 0, sits at base position; moves to base + moveOffset.
 */
export function computeMoverPosition(block: BlockDefinition, moverTime: number): Position3D {
  const [bx, by, bz] = block.position;
  const [ox, oy, oz] = block.moveOffset ?? [0, 0, 0];
  const speed = block.moveSpeed ?? 1.8;
  const phase = block.movePhase ?? 0;
  const factor = 0.5 * (1 - Math.cos(moverTime * speed + phase));
  return [bx + ox * factor, by + oy * factor, bz + oz * factor];
}

/** Deterministic Y rotation angle for spinning kinematic motor rotors. */
export function computeRotorAngle(block: BlockDefinition, moverTime: number): number {
  const baseY = block.rotation?.[1] ?? 0;
  const speed = block.moveSpeed ?? 1.6;
  const phase = block.movePhase ?? 0;
  return baseY + phase + moverTime * speed;
}

export interface MechanicTriggerResult {
  newlyActivatedButtons: string[];
  zapped: boolean;
}

/**
 * Checks whether the ball has pressed any unactivated floor pressure button
 * or touched an active electric zapper. Shared between Ball.tsx and simulateLevel.ts.
 */
export function checkMechanicTriggers(
  pos: Vec3,
  blocks: readonly BlockDefinition[],
  activatedButtons: ReadonlySet<string>
): MechanicTriggerResult {
  const newlyActivatedButtons: string[] = [];
  let zapped = false;

  for (const block of blocks) {
    if (block.type === 'button' && block.buttonId) {
      if (activatedButtons.has(block.buttonId)) continue;
      const dx = pos.x - block.position[0];
      const dz = pos.z - block.position[2];
      const dy = Math.abs(pos.y - block.position[1]);
      if (Math.hypot(dx, dz) < BUTTON_TRIGGER_RADIUS && dy < BUTTON_TRIGGER_HEIGHT) {
        newlyActivatedButtons.push(block.buttonId);
      }
    }
  }

  // Evaluate zappers against both previously and newly activated buttons
  for (const block of blocks) {
    if (block.type !== 'zapper') continue;
    const disabled =
      block.controlledBy !== undefined &&
      (activatedButtons.has(block.controlledBy) || newlyActivatedButtons.includes(block.controlledBy));
    if (disabled) continue;

    const dx = pos.x - block.position[0];
    const dz = pos.z - block.position[2];
    const dy = Math.abs(pos.y - block.position[1]);
    if (Math.hypot(dx, dz) < ZAPPER_HIT_RADIUS && dy < ZAPPER_HIT_HEIGHT) {
      zapped = true;
      break;
    }
  }

  return { newlyActivatedButtons, zapped };
}

export interface BoostEvent {
  blockId: string;
  linvel: Vec3;
}

export interface PortalEvent {
  fromId: string;
  toId: string;
  position: Vec3;
  linvel: Vec3;
}

export interface SpecialPadResult {
  boost: BoostEvent | null;
  portal: PortalEvent | null;
}

/**
 * Evaluates directional booster jump pads and paired teleport portals with per-pad cooldowns.
 * Shared between live Ball.tsx and headless simulateLevel.ts.
 */
export function evaluateSpecialPads(
  pos: Vec3,
  vel: Vec3,
  blocks: readonly BlockDefinition[],
  time: number,
  cooldowns: Map<string, number>
): SpecialPadResult {
  const horizSpeed = Math.hypot(vel.x, vel.z);

  for (const block of blocks) {
    if (block.type === 'booster') {
      const readyAt = cooldowns.get(block.id) ?? 0;
      if (time < readyAt) continue;
      const dx = pos.x - block.position[0];
      const dz = pos.z - block.position[2];
      const dy = Math.abs(pos.y - block.position[1]);
      if (Math.hypot(dx, dz) < BOOSTER_RADIUS && dy < BOOSTER_HEIGHT) {
        const dir = block.boostDirection ?? [0, 0, 1];
        const mag = Math.hypot(dir[0], dir[2]) || 1;
        const speed = Math.max(horizSpeed, block.boostSpeed ?? BOOSTER_DEFAULT_SPEED);
        const up = block.boostUp ?? BOOSTER_DEFAULT_UP;
        cooldowns.set(block.id, time + BOOSTER_COOLDOWN);
        return {
          boost: {
            blockId: block.id,
            linvel: { x: (dir[0] / mag) * speed, y: up, z: (dir[2] / mag) * speed },
          },
          portal: null,
        };
      }
    } else if (block.type === 'portal' && block.portalId && block.targetPortalId) {
      const readyAt = cooldowns.get(block.portalId) ?? 0;
      if (time < readyAt) continue;
      const dx = pos.x - block.position[0];
      const dz = pos.z - block.position[2];
      const dy = Math.abs(pos.y - block.position[1]);
      if (Math.hypot(dx, dz) < PORTAL_RADIUS && dy < PORTAL_HEIGHT) {
        const target = blocks.find(
          (b) => b.type === 'portal' && b.portalId === block.targetPortalId
        );
        if (!target) continue;
        const exitDir = target.exitDirection ?? [0, 0, 1];
        const mag = Math.hypot(exitDir[0], exitDir[2]) || 1;
        const exitSpeed = Math.max(horizSpeed, PORTAL_MIN_EXIT_SPEED);
        cooldowns.set(block.portalId, time + PORTAL_COOLDOWN);
        if (target.portalId) cooldowns.set(target.portalId, time + PORTAL_COOLDOWN);
        return {
          boost: null,
          portal: {
            fromId: block.portalId,
            toId: target.portalId ?? block.targetPortalId,
            position: { x: target.position[0], y: target.position[1] + 0.35, z: target.position[2] },
            linvel: {
              x: (exitDir[0] / mag) * exitSpeed,
              y: 0,
              z: (exitDir[2] / mag) * exitSpeed,
            },
          },
        };
      }
    }
  }

  return { boost: null, portal: null };
}

export function getBlockSize(block: BlockDefinition): Position3D {
  if (block.size) return block.size;
  if (block.shape === 'bumper') return BUMPER_SIZE;
  if (block.type === 'pushable') return PUSHABLE_SIZE;
  if (block.type === 'rotor') return ROTOR_DEFAULT_SIZE;
  return CUBE_SIZE;
}

export function getBlockHalfExtents(block: BlockDefinition): Position3D {
  const [x, y, z] = getBlockSize(block);
  return [x / 2, y / 2, z / 2];
}

export interface BallMaterial {
  restitution: number;
  friction: number;
  linearDamping: number;
  angularDamping: number;
}

export interface BallAppearance {
  color: string;
  emissive: string;
  emissiveIntensity: number;
  metalness: number;
  roughness: number;
  /** Contrasting text color when `color` is used as a HUD button background. */
  textColor: string;
  /** Darker border/edge color matching the preset. */
  borderColor: string;
}

/**
 * Distinct ball color for every speed preset — none overlaps with golden
 * removable blocks (#FFD700) or green angled deflectors (#4ade80).
 */
export function getBallAppearance(speed: number): BallAppearance {
  if (isChaosSpeed(speed)) {
    return {
      color: '#e879f9',
      emissive: '#c026d3',
      emissiveIntensity: 0.28,
      metalness: 0.65,
      roughness: 0.18,
      textColor: '#1a0621',
      borderColor: '#a21caf',
    };
  }
  if (speed >= 9) {
    return {
      color: '#fb923c',
      emissive: '#ea580c',
      emissiveIntensity: 0.12,
      metalness: 0.72,
      roughness: 0.16,
      textColor: '#1c0a02',
      borderColor: '#c2410c',
    };
  }
  if (speed <= 4.5) {
    return {
      color: '#60a5fa',
      emissive: '#000000',
      emissiveIntensity: 0,
      metalness: 0.72,
      roughness: 0.16,
      textColor: '#06152a',
      borderColor: '#2563eb',
    };
  }
  return {
    color: '#e4e4e7',
    emissive: '#000000',
    emissiveIntensity: 0,
    metalness: 0.92,
    roughness: 0.08,
    textColor: '#0a0c0b',
    borderColor: '#a1a1aa',
  };
}

export function getBallMaterial(speed: number): BallMaterial {
  const chaos = isChaosSpeed(speed);
  return {
    restitution: chaos ? 0.95 : Math.min(0.28 + (speed / 15) * 0.52, 0.82),
    friction: chaos ? 0.02 : 0.08,
    linearDamping: chaos ? 0 : Math.max(0.005, 0.03 - (speed / 15) * 0.025),
    angularDamping: chaos ? 0 : 0.02,
  };
}

export interface BlockMaterial {
  restitution: number;
  friction: number;
  /** Bumpers use 'max' so 45-degree deflections stay a true 90-degree turn at every speed. */
  useMaxRestitution: boolean;
}

export function getBlockMaterial(block: BlockDefinition, speed: number): BlockMaterial {
  const bumper = block.shape === 'bumper';
  const curve = block.shape === 'curve';
  const floor = block.type === 'floor';
  const chaos = isChaosSpeed(speed);
  if (curve) {
    return { restitution: 0.92, friction: 0, useMaxRestitution: true };
  }
  const restitution = bumper ? 1.0 : chaos ? (floor ? 0.75 : 0.96) : floor ? 0.15 : 0.55;
  const friction = bumper ? 0 : floor ? 0.04 : 0.12;
  return { restitution, friction, useMaxRestitution: bumper };
}

export interface LaunchVelocity {
  linvel: Vec3;
  /** Random spin, only in Chaos mode. */
  angvel: Vec3 | null;
}

export function computeLaunchVelocity(direction: Position3D, speed: number, rng: Rng): LaunchVelocity {
  const chaos = isChaosSpeed(speed);
  const linvel = {
    x: direction[0] * speed,
    // Chaos adds a small upward kick for livelier bouncing without clearing walls
    y: chaos ? 0.9 : (direction[1] || 0) * speed,
    z: direction[2] * speed,
  };
  const angvel = chaos
    ? { x: (rng() - 0.5) * 18, y: (rng() - 0.5) * 18, z: (rng() - 0.5) * 18 }
    : null;
  return { linvel, angvel };
}

/**
 * Chaos mode: after each collision the ball is deflected by up to ±14° and
 * given a capped hop so it ricochets wildly inside the track instead of
 * rocketing over the walls. Returns the new velocity, or null when too slow.
 */
export function computeChaosRicochet(vel: Vec3, speed: number, rng: Rng): Vec3 | null {
  if (!isChaosSpeed(speed)) return null;
  if (Math.hypot(vel.x, vel.z) <= 1.2) return null;

  const angle = (rng() - 0.5) * 0.48;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const boost = 1.04;
  const nx = (vel.x * cos - vel.z * sin) * boost;
  const nz = (vel.x * sin + vel.z * cos) * boost;
  const mag = Math.hypot(nx, nz);
  const scale = mag > 0.001 ? Math.min(mag, speed * 1.15) / mag : 1;
  const ny = vel.y < 1.2 ? Math.max(vel.y, 0.8 + rng() * 1.1) : Math.min(vel.y, 2.0);
  return { x: nx * scale, y: ny, z: nz * scale };
}

/**
 * Frame-rate independent run monitor: decides whether a run is won or failed.
 * Fed with the ball state and the time step of every frame / physics step.
 */
export class RunTracker {
  private readonly level: Pick<LevelData, 'finishPosition' | 'timeLimit'>;
  private elapsed = 0;
  private stuckFor = 0;

  constructor(level: Pick<LevelData, 'finishPosition' | 'timeLimit'>) {
    this.level = level;
  }

  get time(): number {
    return this.elapsed;
  }

  update(pos: Vec3, vel: Vec3, dt: number): RunOutcome | null {
    this.elapsed += dt;

    const [fx, fy, fz] = this.level.finishPosition;
    if (Math.hypot(pos.x - fx, pos.z - fz) < WIN_RADIUS && Math.abs(pos.y - fy) < WIN_HEIGHT) {
      return 'WIN';
    }
    if (pos.y < FAIL_Y_THRESHOLD) return 'fell';

    const speed = Math.hypot(vel.x, vel.y, vel.z);
    if (this.elapsed > LAUNCH_GRACE_SECONDS && speed < STUCK_SPEED) {
      this.stuckFor += dt;
      if (this.stuckFor >= STUCK_SECONDS) return 'stuck';
    } else {
      this.stuckFor = 0;
    }

    if (this.elapsed > this.level.timeLimit) return 'timeout';
    return null;
  }
}
