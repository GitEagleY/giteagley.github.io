import type { LevelData } from './types';

/**
 * Level 11 — "Autumn Mill" (autumn)
 * Multi-tier autumn watermill snake (y=1.0 -> ramp -> y=0.5 -> ramp -> y=0.0) with brick mill
 * arches & pillars, kinematic slider, open-alcove spinning rotor, flat speed-strip booster, and pushable crate.
 */
const level11: LevelData = {
  id: 11,
  name: 'Autumn Mill',
  theme: 'autumn',
  parTime: 16,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  solutionObstaclesMoving: false,
  timeLimit: 40,
  description:
    'Descend three autumn watermill tiers and freeze the slider and rotor with MOVERS (or M) to clear the mill!',
  ballStart: [4, 3.5, -4],
  finishPosition: [4, 0.5, 8],
  launchDirection: [-1, 0, 0],
  blocks: [
    // === TIER 3: UPPER MILL RACE (y=1.0) ===
    // Leg 1 (-X): x=4..0, z=-4
    ...[4, 3, 2, 1, 0].map((x) => ({
      id: `f3-x-${x}`,
      position: [x, 1.0, -4] as [number, number, number],
      type: 'floor' as const,
      color: '#d97706',
    })),
    // Approach to Ramp 1 (+Z): x=0, z=-3
    { id: 'f3-z-m3', position: [0, 1.0, -3], type: 'floor', color: '#d97706' },
    // Fake mill sluice branch (-Z from x=3): z=-5..-6
    ...[-5, -6].map((z) => ({
      id: `f3-fake-${z}`,
      position: [3, 1.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),

    // Tier 3 walls (omit [-1,2,-4] & [0,2,-5] for bounce-1)
    { id: 'w3-start', position: [5, 2.0, -4], type: 'static', color: '#c2410c' },
    ...[1, 2, 4].map((x) => ({
      id: `w3-t-${x}`,
      position: [x, 2.0, -5] as [number, number, number],
      type: 'static' as const,
      color: '#c2410c',
    })),
    ...[1, 2, 3, 4].map((x) => ({
      id: `w3-b-${x}`,
      position: [x, 2.0, -3] as [number, number, number],
      type: 'static' as const,
      color: '#c2410c',
    })),
    { id: 'w3-zl-m3', position: [-1, 2.0, -3], type: 'static', color: '#c2410c' },
    // Fake sluice 1 dead-end enclosure
    { id: 'w3-fake-l', position: [2, 2.0, -6], type: 'static', color: '#c2410c' },
    { id: 'w3-fake-r', position: [4, 2.0, -6], type: 'static', color: '#c2410c' },
    { id: 'w3-fake-end', position: [3, 2.0, -7], type: 'static', color: '#c2410c' },

    // Brick mill arch over Tier 3 (x=1, z=-4)
    { id: 'arch3-l', position: [1, 3.0, -5], type: 'static', color: '#9a3412' },
    { id: 'arch3-r', position: [1, 3.0, -3], type: 'static', color: '#9a3412' },
    { id: 'arch3-top', position: [1, 3.0, -4], type: 'static', color: '#7c2d12' },

    // Support pillars under Tier 3
    ...[0.0, -1.0].flatMap((y) => [
      { id: `pil3-a-${y}`, position: [4, y, -4] as [number, number, number], type: 'static' as const, color: '#7c2d12' },
      { id: `pil3-b-${y}`, position: [0, y, -4] as [number, number, number], type: 'static' as const, color: '#7c2d12' },
    ]),

    // === RAMP 1: TIER 3 (y=1.0) -> TIER 2 (y=0.5) at x=0, z=-2 ===
    {
      id: 'ramp-1',
      position: [0, 0.75, -2],
      rotation: [Math.PI / 12, 0, 0],
      type: 'floor',
      color: '#f59e0b',
    },
    { id: 'w-ramp1-l', position: [-1, 1.75, -2], type: 'static', color: '#c2410c' },
    { id: 'w-ramp1-r', position: [1, 1.75, -2], type: 'static', color: '#c2410c' },

    // === TIER 2: MID WATERWHEEL DECK (y=0.5) ===
    // Leg 2 (+Z): x=0, z=-1..1
    ...[-1, 0, 1].map((z) => ({
      id: `f2-z-${z}`,
      position: [0, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),
    // Leg 3 (+X): x=1..4, z=1
    ...[1, 2, 3, 4].map((x) => ({
      id: `f2-x-${x}`,
      position: [x, 0.5, 1] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),
    // Approach to Ramp 2 (+Z): x=4, z=2
    { id: 'f2-z2-2', position: [4, 0.5, 2], type: 'floor', color: '#b45309' },
    // Fake mill sluice branch (+Z from x=1): z=2..3
    ...[2, 3].map((z) => ({
      id: `f2-fake-${z}`,
      position: [1, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#92400e',
    })),

    // Tier 2 walls (omit [-1,1.5,1] & [0,1.5,2] for bounce-2; omit [2,1.5,0] for mover-11; omit [4,1.5,0] & [5,1.5,1] for bounce-3)
    ...[-1, 0].map((z) => ({
      id: `w2-zl-${z}`,
      position: [-1, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    ...[-1, 0].map((z) => ({
      id: `w2-zr-${z}`,
      position: [1, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    { id: 'w2-xt-3', position: [3, 1.5, 0], type: 'static', color: '#d97706' },
    ...[2, 3].map((x) => ({
      id: `w2-xb-${x}`,
      position: [x, 1.5, 2] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    { id: 'w2-z2r-2', position: [5, 1.5, 2], type: 'static', color: '#d97706' },
    // Fake sluice 2 dead-end enclosure
    { id: 'w2-fake-l1', position: [0, 1.5, 3], type: 'static', color: '#d97706' },
    { id: 'w2-fake-r1', position: [2, 1.5, 3], type: 'static', color: '#d97706' },
    { id: 'w2-fake-end', position: [1, 1.5, 4], type: 'static', color: '#d97706' },

    // Support pillars under Tier 2
    ...[-0.5, -1.5].flatMap((y) => [
      { id: `pil2-a-${y}`, position: [0, y, 1] as [number, number, number], type: 'static' as const, color: '#7c2d12' },
      { id: `pil2-b-${y}`, position: [4, y, 1] as [number, number, number], type: 'static' as const, color: '#7c2d12' },
    ]),

    // === RAMP 2: TIER 2 (y=0.5) -> TIER 1 (y=0.0) at x=4, z=3 ===
    {
      id: 'ramp-2',
      position: [4, 0.25, 3],
      rotation: [Math.PI / 12, 0, 0],
      type: 'floor',
      color: '#f59e0b',
    },
    { id: 'w-ramp2-l', position: [3, 1.25, 3], type: 'static', color: '#d97706' },
    { id: 'w-ramp2-r', position: [5, 1.25, 3], type: 'static', color: '#d97706' },

    // === TIER 1: LOWER MILL COURTYARD (y=0.0) ===
    // Leg 4 (+Z): x=4, z=4..9
    ...[4, 5, 6, 7, 8, 9].map((z) => ({
      id: `f1-z-${z}`,
      position: [4, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#92400e',
    })),
    // Open rotor alcove beside z=5..6
    { id: 'f1-alc-1', position: [5, 0.0, 5], type: 'floor', color: '#78350f' },
    { id: 'f1-alc-2', position: [5, 0.0, 6], type: 'floor', color: '#78350f' },
    // Fake mill sluice branch (-X from z=7): x=3..2
    ...[3, 2].map((x) => ({
      id: `f1-fake-${x}`,
      position: [x, 0.0, 7] as [number, number, number],
      type: 'floor' as const,
      color: '#78350f',
    })),

    // Tier 1 walls (open alcove at [5,1,5] & [5,1,6]; open fake sluice at [3,1,7])
    ...[4, 5, 6, 8, 9].map((z) => ({
      id: `w1-zl-${z}`,
      position: [3, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    ...[4, 7, 8, 9].map((z) => ({
      id: `w1-zr-${z}`,
      position: [5, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    { id: 'w1-end', position: [4, 1.0, 10], type: 'static', color: '#d97706' },
    // Fake sluice 3 dead-end enclosure
    { id: 'w1-fake-t', position: [2, 1.0, 6], type: 'static', color: '#d97706' },
    { id: 'w1-fake-b', position: [2, 1.0, 8], type: 'static', color: '#d97706' },
    { id: 'w1-fake-end', position: [1, 1.0, 7], type: 'static', color: '#d97706' },

    // Brick mill arch over lower finish courtyard (x=4, z=8)
    { id: 'arch1-l1', position: [3, 2.0, 8], type: 'static', color: '#9a3412' },
    { id: 'arch1-r1', position: [5, 2.0, 8], type: 'static', color: '#9a3412' },
    { id: 'arch1-l2', position: [3, 3.0, 8], type: 'static', color: '#9a3412' },
    { id: 'arch1-r2', position: [5, 3.0, 8], type: 'static', color: '#9a3412' },
    { id: 'arch1-top', position: [4, 3.0, 8], type: 'static', color: '#7c2d12' },

    // Support pillars under Tier 1
    ...[-1.0, -2.0].flatMap((y) => [
      { id: `pil1-a-${y}`, position: [4, y, 4] as [number, number, number], type: 'static' as const, color: '#7c2d12' },
      { id: `pil1-b-${y}`, position: [4, y, 9] as [number, number, number], type: 'static' as const, color: '#7c2d12' },
    ]),

    // === THREE CRISP 90° DEFLECTORS ===
    // Tier 3: -X -> +Z
    {
      id: 'bounce-1',
      position: [-0.325, 2.0, -4.325],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 2: +Z -> +X
    {
      id: 'bounce-2',
      position: [-0.325, 1.5, 1.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 2: +X -> +Z
    {
      id: 'bounce-3',
      position: [4.325, 1.5, 0.675],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // Flat speed strip on Tier 2 to propel Slow balls briskly through the mill!
    {
      id: 'booster-mill',
      position: [1, 1.0, 1],
      type: 'booster',
      boostDirection: [1, 0, 0],
      boostSpeed: 7.5,
      boostUp: 0,
    },

    // Kinematic slider & open-alcove spinning rotor
    {
      id: 'mover-11',
      position: [2, 1.5, -0.4],
      type: 'mover',
      moveOffset: [0, 0, 1.4],
      moveSpeed: 2.0,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'rotor-11',
      position: [5.0, 0.9, 5.5],
      type: 'rotor',
      size: [1.1, 0.72, 0.22],
      moveSpeed: 1.7,
      movePhase: Math.PI / 2,
      color: '#c27849',
    },

    // Pushable crate on lower courtyard exit lane
    { id: 'pushable-11', position: [4, 0.92, 8.2], type: 'pushable', color: '#92400e' },

    // === ESSENTIAL GOLDEN GATES (3) ===
    { id: 'removable-0', position: [2, 2.0, -4], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [3, 1.5, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [4, 1.0, 7], type: 'removable', color: '#FFD700' },

    // === REAL MILL SLUICE DECOYS (3) ===
    { id: 'decoy-sluice-1', position: [3, 2.0, -5], type: 'removable', color: '#FFD700' },
    { id: 'decoy-sluice-2', position: [1, 1.5, 2], type: 'removable', color: '#FFD700' },
    { id: 'decoy-sluice-3', position: [3, 1.0, 7], type: 'removable', color: '#FFD700' },
  ],
};

export default level11;
