import type { LevelData } from './types';

const level4: LevelData = {
  id: 4,
  name: 'Alpine Slopes',
  theme: 'snowy',
  parTime: 15,
  optimalRemovals: 3,
  solution: ['removable-true-t3', 'removable-true-t2', 'removable-true-t1'],
  timeLimit: 40,
  description: 'Descend three snowy tiers and trigger the red floor button to slide open the copper gate!',
  mechanicTip: {
    id: 'button',
    title: 'Buttons & Gates',
    body: 'Roll over glowing red star buttons to slide open linked copper gates ahead on the track.',
    hint: 'Spot the red button on Tier 2!',
    icon: 'button',
  },
  ballStart: [0, 2.5, -5],
  finishPosition: [2, 0.5, 6],
  launchDirection: [0, 0, 1],
  blocks: [
    // === TIER 1: BASE (y=0.0) ===
    ...[-2, -1, 0, 1, 2].flatMap(x => [3, 4, 5, 6].map(z => ({
      id: `floor-t1-${x}-${z}`, position: [x, 0, z] as [number, number, number], type: 'floor' as const, color: '#38bdf8'
    }))),

    // Outer Walls for Tier 1 (omit [3,1,4] where bounce-t1-2 forms the corner wall)
    ...[3, 4, 5, 6].map(z => ({ id: `wall-t1-l-${z}`, position: [-3, 1.0, z] as [number, number, number], type: 'static' as const, color: '#38bdf8' })),
    ...[3, 5, 6].map(z => ({ id: `wall-t1-r-${z}`, position: [3, 1.0, z] as [number, number, number], type: 'static' as const, color: '#38bdf8' })),
    ...[-2, -1, 0, 1, 2].map(x => ({ id: `wall-t1-b-${x}`, position: [x, 1.0, 7] as [number, number, number], type: 'static' as const, color: '#38bdf8' })),

    // === TIER 2: MID (y=0.5) ===
    ...[-2, -1, 0, 1, 2].flatMap(x => [-1, 0, 1].map(z => ({
      id: `floor-t2-${x}-${z}`, position: [x, 0.5, z] as [number, number, number], type: 'floor' as const, color: '#bae6fd'
    }))),

    // Outer Walls for Tier 2 (omit [-3,1.5,0] where bounce-t2-1 forms the corner wall)
    ...[-1, 1].map(z => ({ id: `wall-t2-l-${z}`, position: [-3, 1.5, z] as [number, number, number], type: 'static' as const, color: '#bae6fd' })),
    ...[-1, 0, 1].map(z => ({ id: `wall-t2-r-${z}`, position: [3, 1.5, z] as [number, number, number], type: 'static' as const, color: '#bae6fd' })),

    // === TIER 3: PEAK (y=1.0) ===
    ...[-2, -1, 0, 1, 2].flatMap(x => [-5, -4, -3].map(z => ({
      id: `floor-t3-${x}-${z}`, position: [x, 1.0, z] as [number, number, number], type: 'floor' as const, color: '#e0f2fe'
    }))),

    // Outer Walls for Tier 3 (omit [-3,2,-4] where bounce-t3-2 forms the corner wall)
    ...[-5, -3].map(z => ({ id: `wall-t3-l-${z}`, position: [-3, 2.0, z] as [number, number, number], type: 'static' as const, color: '#e0f2fe' })),
    ...[-5, -4, -3].map(z => ({ id: `wall-t3-r-${z}`, position: [3, 2.0, z] as [number, number, number], type: 'static' as const, color: '#e0f2fe' })),
    ...[-2, -1, 0, 1, 2].map(x => ({ id: `wall-t3-t-${x}`, position: [x, 2.0, -6] as [number, number, number], type: 'static' as const, color: '#e0f2fe' })),

    // === RAMPS ===
    // Tier 3 -> Tier 2 (y=0.75, Z=-2)
    ...[-2, 0, 2].map(x => ({ id: `ramp-u-${x}`, position: [x, 0.75, -2] as [number, number, number], rotation: [Math.PI / 14, 0, 0] as [number, number, number], type: 'floor' as const, color: '#7dd3fc' })),
    // Supporting floor under upper ramp dividers
    ...[-1, 1].map(x => ({ id: `floor-div-u-${x}`, position: [x, 0.75, -2] as [number, number, number], type: 'floor' as const, color: '#bae6fd' })),
    // Ramp dividers
    ...[-1, 1].map(x => ({ id: `div-u-${x}`, position: [x, 2.0, -2] as [number, number, number], type: 'static' as const, color: '#e0f2fe' })),
    // Side walls closing upper ramp
    { id: 'wall-ramp-u-l', position: [-3, 1.75, -2], type: 'static', color: '#e0f2fe' },
    { id: 'wall-ramp-u-r', position: [3, 1.75, -2], type: 'static', color: '#e0f2fe' },

    // Tier 2 -> Tier 1 (y=0.25, Z=2)
    ...[-2, 0, 2].map(x => ({ id: `ramp-d-${x}`, position: [x, 0.25, 2] as [number, number, number], rotation: [Math.PI / 12, 0, 0] as [number, number, number], type: 'floor' as const, color: '#7dd3fc' })),
    // Supporting floor under lower ramp dividers
    ...[-1, 1].map(x => ({ id: `floor-div-d-${x}`, position: [x, 0.25, 2] as [number, number, number], type: 'floor' as const, color: '#7dd3fc' })),
    // Ramp dividers
    ...[-1, 1].map(x => ({ id: `div-d-${x}`, position: [x, 1.5, 2] as [number, number, number], type: 'static' as const, color: '#bae6fd' })),
    // Side walls closing lower ramp
    { id: 'wall-ramp-d-l', position: [-3, 1.25, 2], type: 'static', color: '#bae6fd' },
    { id: 'wall-ramp-d-r', position: [3, 1.25, 2], type: 'static', color: '#bae6fd' },

    // === DEFLECTORS ===
    // Positioned using exact 45-degree reflection geometry:
    // offset = (BALL_RADIUS + BUMPER_HALF_THICKNESS) / sqrt(2) ≈ 0.325 along the plate normal.
    // Tier 3: +Z (x=0) -> -X (z=-4)
    { id: 'bounce-t3-1', position: [0.325, 2.0, -3.675], rotation: [0, Math.PI / 4, 0], type: 'static', shape: 'bumper', color: '#4ade80' },
    // Tier 3: -X (z=-4) -> +Z (x=-2)
    { id: 'bounce-t3-2', position: [-2.325, 2.0, -4.325], rotation: [0, Math.PI / 4, 0], type: 'static', shape: 'bumper', color: '#4ade80' },

    // Tier 2: +Z (x=-2) -> +X (z=0)
    { id: 'bounce-t2-1', position: [-2.325, 1.5, 0.325], rotation: [0, -Math.PI / 4, 0], type: 'static', shape: 'bumper', size: [1.42, 0.95, 0.22], color: '#4ade80' },
    // Tier 2: +X (z=0) -> +Z (x=0)
    { id: 'bounce-t2-2', position: [0.15, 1.5, -0.325], rotation: [0, -Math.PI / 4, 0], type: 'static', shape: 'bumper', color: '#4ade80' },

    // Tier 1: +Z (x=0) -> +X (z=4)
    { id: 'bounce-t1-1', position: [-0.325, 1.0, 4.325], rotation: [0, -Math.PI / 4, 0], type: 'static', shape: 'bumper', color: '#4ade80' },
    // Tier 1: +X (z=4) -> +Z (x=2)
    { id: 'bounce-t1-2', position: [2.325, 1.0, 3.675], rotation: [0, -Math.PI / 4, 0], type: 'static', shape: 'bumper', color: '#4ade80' },

    // Inner guide pillars keeping turns aligned down the ramps at every speed
    { id: 'guide-t3-c', position: [-1, 2.0, -3], type: 'static', color: '#e0f2fe' },
    { id: 'guide-t2-c', position: [-1, 1.5, 1], type: 'static', color: '#bae6fd' },
    { id: 'guide-t2-e', position: [1, 1.5, 1], type: 'static', color: '#bae6fd' },
    { id: 'guide-t2-top', position: [-1, 1.5, -1], type: 'static', color: '#bae6fd' },

    // === ESSENTIAL PATH OBSTACLES (3 required removals) ===
    { id: 'removable-true-t3', position: [-2, 2.0, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-true-t2', position: [0, 1.5, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-true-t1', position: [2, 1.0, 5], type: 'removable', color: '#FFD700' },

    // === MEKORAMA FLOOR BUTTON & LINKED COPPER GATE ===
    { id: 'button-alpine', position: [-1, 1.0, 0], type: 'button', buttonId: 'btn-alpine' },
    { id: 'gate-alpine', position: [1, 1.0, 4], type: 'gate', controlledBy: 'btn-alpine', color: '#c27849' },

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
