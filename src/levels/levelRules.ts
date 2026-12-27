import type { BlockDefinition, LevelData, Position3D } from './types';
import { getBlockSize, getCurveSegments } from '../physics/physicsConfig';

type Vec3 = [number, number, number];

interface OBB {
  center: Vec3;
  half: Vec3;
  axes: [Vec3, Vec3, Vec3];
}

const PAD_TYPES = new Set(['button', 'zapper', 'booster', 'portal']);
const OVERLAP_TOLERANCE = 0.015;

function rotMat([rx, ry, rz]: Position3D): [Vec3, Vec3, Vec3] {
  const cx = Math.cos(rx), sx = Math.sin(rx);
  const cy = Math.cos(ry), sy = Math.sin(ry);
  const cz = Math.cos(rz), sz = Math.sin(rz);
  // THREE.Euler default order 'XYZ': R = Rx * Ry * Rz
  return [
    [cy * cz, -cy * sz, sy],
    [sx * sy * cz + cx * sz, -sx * sy * sz + cx * cz, -sx * cy],
    [-cx * sy * cz + sx * sz, cx * sy * sz + sx * cz, cx * cy],
  ];
}

function makeOBB(center: Position3D, size: Position3D, rot: Position3D = [0, 0, 0]): OBB {
  const m = rotMat(rot);
  return {
    center: [center[0], center[1], center[2]],
    half: [size[0] / 2, size[1] / 2, size[2] / 2],
    axes: [
      [m[0][0], m[1][0], m[2][0]],
      [m[0][1], m[1][1], m[2][1]],
      [m[0][2], m[1][2], m[2][2]],
    ],
  };
}

const dot = (a: Vec3, b: Vec3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

function cross(a: Vec3, b: Vec3): Vec3 {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

/** Returns penetration depth (> 0 if intersecting) between two 3D oriented bounding boxes (SAT). */
export function obbPenetration(a: OBB, b: OBB): number {
  const d: Vec3 = [
    b.center[0] - a.center[0],
    b.center[1] - a.center[1],
    b.center[2] - a.center[2],
  ];
  const axes: Vec3[] = [...a.axes, ...b.axes];
  for (const ax of a.axes) {
    for (const bx of b.axes) {
      const c = cross(ax, bx);
      const len = Math.hypot(c[0], c[1], c[2]);
      if (len > 1e-6) axes.push([c[0] / len, c[1] / len, c[2] / len]);
    }
  }
  let minOverlap = Infinity;
  for (const L of axes) {
    const ra =
      a.half[0] * Math.abs(dot(a.axes[0], L)) +
      a.half[1] * Math.abs(dot(a.axes[1], L)) +
      a.half[2] * Math.abs(dot(a.axes[2], L));
    const rb =
      b.half[0] * Math.abs(dot(b.axes[0], L)) +
      b.half[1] * Math.abs(dot(b.axes[1], L)) +
      b.half[2] * Math.abs(dot(b.axes[2], L));
    const overlap = ra + rb - Math.abs(dot(d, L));
    if (overlap <= 0) return 0;
    if (overlap < minOverlap) minOverlap = overlap;
  }
  return minOverlap;
}

function solidBoxesFor(block: BlockDefinition): OBB[] {
  if (PAD_TYPES.has(block.type) || block.type === 'rotor') return [];
  if (block.shape === 'curve') {
    const m = rotMat(block.rotation ?? [0, 0, 0]);
    const baseRotY = block.rotation?.[1] ?? 0;
    return getCurveSegments(block.curveRadius).map((seg) => {
      const lp = seg.localPosition;
      const wp: Position3D = [
        block.position[0] + m[0][0] * lp[0] + m[0][1] * lp[1] + m[0][2] * lp[2],
        block.position[1] + m[1][0] * lp[0] + m[1][1] * lp[1] + m[1][2] * lp[2],
        block.position[2] + m[2][0] * lp[0] + m[2][1] * lp[1] + m[2][2] * lp[2],
      ];
      return makeOBB(wp, seg.size, [0, baseRotY + seg.localRotationY, 0]);
    });
  }
  return [makeOBB(block.position, getBlockSize(block), block.rotation)];
}

/**
 * Validates a level against all formal geometry, clearance, linkage, and complexity rules.
 * Returns an empty array when the level passes every rule.
 */
export function validateLevelRules(level: LevelData): string[] {
  const errors: string[] = [];
  const solidEntries = level.blocks.flatMap((block) =>
    solidBoxesFor(block).map((box) => ({ block, box }))
  );

  // 1. Zero 3D OBB overlap between any two distinct solid blocks
  for (let i = 0; i < solidEntries.length; i++) {
    for (let j = i + 1; j < solidEntries.length; j++) {
      const A = solidEntries[i];
      const B = solidEntries[j];
      if (A.block.id === B.block.id) continue;
      const depth = obbPenetration(A.box, B.box);
      const isSlopeFloorSeam =
        A.block.type === 'floor' &&
        B.block.type === 'floor' &&
        ((A.block.rotation?.[0] ?? 0) !== 0 ||
          (A.block.rotation?.[2] ?? 0) !== 0 ||
          (B.block.rotation?.[0] ?? 0) !== 0 ||
          (B.block.rotation?.[2] ?? 0) !== 0);
      const tol = isSlopeFloorSeam ? 0.045 : OVERLAP_TOLERANCE;
      if (depth > tol) {
        errors.push(`OVERLAP: ${A.block.id} <-> ${B.block.id} (depth ${depth.toFixed(3)}m)`);
      }
    }
  }

  // 2. Swept kinematic mover clearance along its entire moveOffset
  for (const mover of level.blocks.filter((b) => b.type === 'mover')) {
    const offset = mover.moveOffset ?? [0, 0, 0];
    const sz = getBlockSize(mover);
    for (let k = 0; k <= 10; k++) {
      const f = k / 10;
      const pos: Position3D = [
        mover.position[0] + offset[0] * f,
        mover.position[1] + offset[1] * f,
        mover.position[2] + offset[2] * f,
      ];
      const mBox = makeOBB(pos, sz, mover.rotation);
      let hit = false;
      for (const s of solidEntries) {
        if (s.block.id === mover.id || s.block.type === 'floor' || s.block.type === 'removable') {
          continue;
        }
        const depth = obbPenetration(mBox, s.box);
        if (depth > OVERLAP_TOLERANCE) {
          errors.push(`MOVER-SWEEP: ${mover.id} hits ${s.block.id} at t=${f.toFixed(1)} (depth ${depth.toFixed(3)}m)`);
          hit = true;
          break;
        }
      }
      if (hit) break;
    }
  }

  // 3. Swept 360° rotor clearance against walls, curves, bumpers, gates, and removable blocks
  for (const rotor of level.blocks.filter((b) => b.type === 'rotor')) {
    const [w, h] = getBlockSize(rotor);
    const radius = w / 2;
    for (const other of level.blocks) {
      if (
        other.id === rotor.id ||
        other.type === 'floor' ||
        PAD_TYPES.has(other.type)
      ) {
        continue;
      }
      const otherHalfY = getBlockSize(other)[1] / 2;
      if (Math.abs(other.position[1] - rotor.position[1]) >= h / 2 + otherHalfY) continue;
      // Approximate min horizontal distance from rotor hub to other block center
      const dx = Math.abs(other.position[0] - rotor.position[0]);
      const dz = Math.abs(other.position[2] - rotor.position[2]);
      const dist = Math.hypot(dx, dz);
      const otherHalf = Math.max(getBlockSize(other)[0], getBlockSize(other)[2]) / 2;
      if (dist < radius + otherHalf - OVERLAP_TOLERANCE) {
        errors.push(
          `ROTOR-SWEEP: ${rotor.id} clips ${other.id} (dist ${dist.toFixed(2)}m < ${(radius + otherHalf).toFixed(2)}m)`
        );
      }
    }
  }

  // 4. Pad floor support, clearance, and link validity
  const buttonIds = new Set(
    level.blocks.filter((b) => b.type === 'button' && b.buttonId).map((b) => b.buttonId!)
  );
  const portalIds = new Set(
    level.blocks.filter((b) => b.type === 'portal' && b.portalId).map((b) => b.portalId!)
  );

  for (const b of level.blocks) {
    if (PAD_TYPES.has(b.type)) {
      const hasFloor = level.blocks.some(
        (f) =>
          f.type === 'floor' &&
          Math.abs(f.position[0] - b.position[0]) <= 0.45 &&
          Math.abs(f.position[2] - b.position[2]) <= 0.45 &&
          f.position[1] < b.position[1]
      );
      if (!hasFloor) {
        errors.push(`PAD-NO-FLOOR: ${b.id} at [${b.position.join(', ')}]`);
      }
      const padBox = makeOBB([b.position[0], b.position[1] + 0.18, b.position[2]], [0.65, 0.3, 0.65]);
      for (const s of solidEntries) {
        if (s.block.type === 'floor') continue;
        if (obbPenetration(padBox, s.box) > OVERLAP_TOLERANCE) {
          errors.push(`PAD-BLOCKED: ${b.id} obstructed by ${s.block.id}`);
        }
      }
    }

    if (b.controlledBy && !buttonIds.has(b.controlledBy)) {
      errors.push(`INVALID-LINK: ${b.id} references unknown buttonId "${b.controlledBy}"`);
    }

    if (b.type === 'portal') {
      if (!b.portalId) errors.push(`PORTAL-NO-ID: ${b.id}`);
      if (b.targetPortalId && !portalIds.has(b.targetPortalId)) {
        errors.push(`INVALID-PORTAL: ${b.id} targets unknown portalId "${b.targetPortalId}"`);
      }
      if (b.exitDirection) {
        const len = Math.hypot(b.exitDirection[0], b.exitDirection[1], b.exitDirection[2]);
        if (Math.abs(len - 1) > 0.05) {
          errors.push(`UNNORMALIZED-PORTAL-EXIT: ${b.id} (len=${len.toFixed(2)})`);
        }
      }
    }

    if (b.type === 'booster' && b.boostDirection) {
      const len = Math.hypot(b.boostDirection[0], b.boostDirection[1], b.boostDirection[2]);
      if (Math.abs(len - 1) > 0.05) {
        errors.push(`UNNORMALIZED-BOOST: ${b.id} (len=${len.toFixed(2)})`);
      }
    }
  }

  // 5. Non-straight complexity rule for Levels 2+ (stricter for Levels 6+)
  if (level.id >= 2) {
    const minRedirects = level.id >= 6 ? 3 : 2;
    const minSpan = level.id >= 6 ? 3 : 2;
    const redirects = level.blocks.filter(
      (b) => b.shape === 'bumper' || b.shape === 'curve' || b.type === 'portal'
    ).length;
    if (redirects < minRedirects) {
      errors.push(
        `TOO-STRAIGHT: Level ${level.id} has only ${redirects} turn/redirect element(s) (min ${minRedirects})`
      );
    }
    const floors = level.blocks.filter((b) => b.type === 'floor');
    if (floors.length > 0) {
      const xs = floors.map((f) => f.position[0]);
      const zs = floors.map((f) => f.position[2]);
      const xSpan = Math.max(...xs) - Math.min(...xs);
      const zSpan = Math.max(...zs) - Math.min(...zs);
      if (xSpan < minSpan || zSpan < minSpan) {
        errors.push(
          `COLLINEAR-TRACK: Level ${level.id} spans (${xSpan}, ${zSpan}) (min ${minSpan}×${minSpan})`
        );
      }
    }
  }

  // 5b. Multi-tier verticality rule for Levels 6+
  if (level.id >= 6) {
    const floorElevations = new Set(
      level.blocks
        .filter((b) => b.type === 'floor')
        .map((f) => Number(f.position[1].toFixed(2)))
    );
    if (floorElevations.size < 2) {
      errors.push(
        `FLAT-LEVEL: Level ${level.id} has only ${floorElevations.size} distinct floor elevation(s) (min 2)`
      );
    }
  }

  // 6. Puzzle deduction rule: every level must include decoy/optional removable blocks
  const removableCount = level.blocks.filter((b) => b.type === 'removable').length;
  if (level.optimalRemovals < 1) {
    errors.push(`NO-SOLUTION: optimalRemovals must be >= 1`);
  }
  if (removableCount < level.optimalRemovals + 2) {
    errors.push(
      `INSUFFICIENT-DECOYS: Level ${level.id} has ${removableCount} removables for opt=${level.optimalRemovals} (need >= ${level.optimalRemovals + 2})`
    );
  }

  // 6b. Forbid trivial stacked overhead decoys for Levels 6+
  if (level.id >= 6) {
    const solutionSet = new Set(level.solution);
    const solutionRemovables = level.blocks.filter(
      (b) => b.type === 'removable' && solutionSet.has(b.id)
    );
    const decoyRemovables = level.blocks.filter(
      (b) => b.type === 'removable' && !solutionSet.has(b.id)
    );
    for (const decoy of decoyRemovables) {
      for (const sol of solutionRemovables) {
        const dx = decoy.position[0] - sol.position[0];
        const dy = decoy.position[1] - sol.position[1];
        const dz = decoy.position[2] - sol.position[2];
        if (Math.abs(dx) < 0.1 && Math.abs(dz) < 0.1 && dy > 0.5) {
          errors.push(
            `OVERHEAD-DECOY: ${decoy.id} sits directly above solution block ${sol.id} (dy=${dy.toFixed(2)}m)`
          );
        }
      }
    }
  }

  return errors;
}
