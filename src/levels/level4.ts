import type { LevelData } from './types';

const level4: LevelData = {
  id: 4,
  name: 'Alpine Slopes',
  theme: 'snowy',
  parTime: 15,
  optimalRemovals: 3,
  timeLimit: 40,
  description: 'Start from the peak and trace the avalanche down three tiers! Watch out for dead ends.',
  ballStart: [0, 2.5, -5],
  finishPosition: [2, 0.5, 6],
  launchDirection: [0, 0, 1],
  blocks: [
    // === TIER 1: BASE (y=0.0) ===
    ...[-2, -1, 0, 1, 2].flatMap(x => [3, 4, 5, 6].map(z => ({
      id: `floor-t1-${x}-${z}`, position: [x, 0, z] as [number, number, number], type: 'floor' as const, color: '#38bdf8'
    }))),

    // Outer Walls for Tier 1 (y=1.0)
    ...[3, 4, 5, 6].map(z => ({ id: `wall-t1-l-${z}`, position: [-3, 1.0, z] as [number, number, number], type: 'static' as const, color: '#38bdf8' })),
    ...[3, 4, 5, 6].map(z => ({ id: `wall-t1-r-${z}`, position: [3, 1.0, z] as [number, number, number], type: 'static' as const, color: '#38bdf8' })),
    ...[-2, -1, 0, 1, 2].map(x => ({ id: `wall-t1-b-${x}`, position: [x, 1.0, 7] as [number, number, number], type: 'static' as const, color: '#38bdf8' })),

    // === TIER 2: MID (y=0.5) ===
    ...[-2, -1, 0, 1, 2].flatMap(x => [-1, 0, 1].map(z => ({
      id: `floor-t2-${x}-${z}`, position: [x, 0.5, z] as [number, number, number], type: 'floor' as const, color: '#bae6fd'
    }))),

    // Outer Walls for Tier 2 (y=1.5)
    ...[-1, 0, 1].map(z => ({ id: `wall-t2-l-${z}`, position: [-3, 1.5, z] as [number, number, number], type: 'static' as const, color: '#bae6fd' })),
    ...[-1, 0, 1].map(z => ({ id: `wall-t2-r-${z}`, position: [3, 1.5, z] as [number, number, number], type: 'static' as const, color: '#bae6fd' })),

    // === TIER 3: PEAK (y=1.0) ===
    ...[-2, -1, 0, 1, 2].flatMap(x => [-5, -4, -3].map(z => ({
      id: `floor-t3-${x}-${z}`, position: [x, 1.0, z] as [number, number, number], type: 'floor' as const, color: '#e0f2fe'
    }))),

    // Outer Walls for Tier 3 (y=2.0)
    ...[-5, -4, -3].map(z => ({ id: `wall-t3-l-${z}`, position: [-3, 2.0, z] as [number, number, number], type: 'static' as const, color: '#e0f2fe' })),
    ...[-5, -4, -3].map(z => ({ id: `wall-t3-r-${z}`, position: [3, 2.0, z] as [number, number, number], type: 'static' as const, color: '#e0f2fe' })),
    ...[-2, -1, 0, 1, 2].map(x => ({ id: `wall-t3-t-${x}`, position: [x, 2.0, -6] as [number, number, number], type: 'static' as const, color: '#e0f2fe' })),

    // === RAMPS ===
    // Tier 3 -> Tier 2 (y=0.75, Z=-2)
    ...[-2, 0, 2].map(x => ({ id: `ramp-u-${x}`, position: [x, 0.75, -2] as [number, number, number], rotation: [Math.PI / 12, 0, 0] as [number, number, number], type: 'floor' as const, color: '#7dd3fc' })),
    // Ramp dividers
    ...[-1, 1].map(x => ({ id: `div-u-${x}`, position: [x, 2.0, -2] as [number, number, number], type: 'static' as const, color: '#e0f2fe' })),

    // Tier 2 -> Tier 1 (y=0.25, Z=2)
    ...[-2, 0, 2].map(x => ({ id: `ramp-d-${x}`, position: [x, 0.25, 2] as [number, number, number], rotation: [Math.PI / 12, 0, 0] as [number, number, number], type: 'floor' as const, color: '#7dd3fc' })),
    // Ramp dividers
    ...[-1, 1].map(x => ({ id: `div-d-${x}`, position: [x, 1.5, 2] as [number, number, number], type: 'static' as const, color: '#bae6fd' })),

    // === DEFLECTORS ===
    // Tier 3: +Z to -X (Center to Left)
    { id: 'bounce-t3-1', position: [0.3, 2.0, -4], rotation: [0, Math.PI / 4, 0], type: 'static', color: '#4ade80' },
    // Tier 3: -X to +Z (Left down the ramp)
    { id: 'bounce-t3-2', position: [-2.2, 2.0, -4.1], rotation: [0, Math.PI / 4, 0], type: 'static', color: '#4ade80' },

    // Tier 2: +Z to +X (Left to Center)
    { id: 'bounce-t2-1', position: [-2, 1.5, 0.3], rotation: [0, -Math.PI / 4, 0], type: 'static', color: '#4ade80' },
    // Tier 2: +X to +Z (Center down the ramp)
    { id: 'bounce-t2-2', position: [0, 1.5, 0], rotation: [0, -Math.PI / 4, 0], type: 'static', color: '#4ade80' },

    // Tier 1: +Z to +X (Center to Right)
    { id: 'bounce-t1-1', position: [0, 1.0, 4], rotation: [0, -Math.PI / 4, 0], type: 'static', color: '#4ade80' },
    // Tier 1: +X to +Z (Right to Finish)
    // { id: 'bounce-t1-2', position: [1.7, 1.0, 3.9], rotation: [0, -Math.PI / 4, 0], type: 'static', color: '#4ade80' },

    // === ESSENTIAL PATH OBSTACLES (3 required removals) ===
    { id: 'removable-true-t3', position: [-2, 2.0, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-true-t2', position: [0, 1.5, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-true-t1', position: [2, 1.0, 5], type: 'removable', color: '#FFD700' },

    // === OPTIONAL / DECOY PUZZLE BLOCKS ===
    { id: 'removable-fake-t3-r', position: [2, 2.0, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-fake-t2-r', position: [2, 1.5, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-fake-t1-l', position: [-2, 1.0, 5], type: 'removable', color: '#FFD700' },

    // Dead end decorative walls to make the fake paths look blocked (optional, but blocks the ends nicely)
    { id: 'dead-end-l', position: [-2, 1.0, 6], type: 'static', color: '#38bdf8' },
    { id: 'dead-end-c', position: [0, 1.0, 6], type: 'static', color: '#38bdf8' },
  ],
};

export default level4;
