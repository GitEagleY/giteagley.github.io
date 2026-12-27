import type { LevelData } from './types';

const level2: LevelData = {
  id: 2,
  name: 'The Grand Illusion',
  theme: 'meadow',
  parTime: 10,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  timeLimit: 30,
  description: 'Smooth curved corners bend your trajectory — watch out for floating illusions!',
  mechanicTip: {
    id: 'curve',
    title: 'Smooth Curves',
    body: 'Rounded corner blocks guide the sphere smoothly around 90° turns without losing speed.',
    hint: 'Trace the curved track and press ROLL!',
    icon: 'curve',
  },
  ballStart: [0, 2.5, -4],
  finishPosition: [4, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // True Path Floor
    // Z-segment 1
    ...Array.from({ length: 5 }, (_, i) => ({ id: `floor-z1-${i}`, position: [0, 0, i - 4] as [number, number, number], type: 'floor' as const, color: '#3a8c3a' })),
    // X-segment
    ...Array.from({ length: 4 }, (_, i) => ({ id: `floor-x-${i}`, position: [i + 1, 0, 0] as [number, number, number], type: 'floor' as const, color: '#3a8c3a' })),
    // Z-segment 2
    ...Array.from({ length: 4 }, (_, i) => ({ id: `floor-z2-${i}`, position: [4, 0, i + 1] as [number, number, number], type: 'floor' as const, color: '#3a8c3a' })),

    // Fake Paths Floor
    // Left branch (-X) from Z=-2
    ...Array.from({ length: 3 }, (_, i) => ({ id: `floor-fake-left-${i}`, position: [-i - 1, 0, -2] as [number, number, number], type: 'floor' as const, color: '#2f7330' })),
    // Forward branch (+Z) from Z=1
    ...Array.from({ length: 3 }, (_, i) => ({ id: `floor-fake-fwd-${i}`, position: [0, 0, i + 1] as [number, number, number], type: 'floor' as const, color: '#2f7330' })),

    // Walls - Z-segment 1 (omit [-1, 1, -1] where curve-1 wraps around the corner)
    { id: 'wall-z1-back', position: [0, 1.0, -5], type: 'static', color: '#5a9c5a' },
    ...[0, 1].map(i => ({ id: `wall-z1-l-${i}`, position: [-1, 1.0, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),
    ...[0, 1, 2].map(i => ({ id: `wall-z1-r-${i}`, position: [1, 1.0, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),

    // Walls - X-segment (omit [3, 1, -1] for curve-2 and [1, 1, 1] for curve-1)
    ...[1, 2, 4].map(i => ({ id: `wall-x-t-${i}`, position: [i, 1.0, -1] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),
    ...[2, 3].map(i => ({ id: `wall-x-b-${i}`, position: [i, 1.0, 1] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),

    // Walls - Z-segment 2 (omit [5, 1, 1] where curve-2 wraps around the corner)
    ...[2, 3, 4].map(i => ({ id: `wall-z2-l-${i}`, position: [3, 1.0, i] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),
    ...[0, 2, 3, 4].map(i => ({ id: `wall-z2-r-${i}`, position: [5, 1.0, i] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),
    { id: 'wall-z2-end', position: [4, 1.0, 5], type: 'static', color: '#5a9c5a' },

    // Walls - Fake Left Branch
    ...[2, 3].map(i => ({ id: `wall-fl-t-${i}`, position: [-i, 1.0, -3] as [number, number, number], type: 'static' as const, color: '#488248' })),
    ...[2, 3].map(i => ({ id: `wall-fl-b-${i}`, position: [-i, 1.0, -1] as [number, number, number], type: 'static' as const, color: '#488248' })),
    { id: 'wall-fl-end', position: [-4, 1.0, -2], type: 'static', color: '#488248' },

    // Walls - Fake Forward Branch
    ...[1, 2, 3].map(i => ({ id: `wall-ff-l-${i}`, position: [-1, 1.0, i] as [number, number, number], type: 'static' as const, color: '#488248' })),
    ...[2, 3].map(i => ({ id: `wall-ff-r-${i}`, position: [1, 1.0, i] as [number, number, number], type: 'static' as const, color: '#488248' })),
    { id: 'wall-ff-end', position: [0, 1.0, 4], type: 'static', color: '#488248' },

    // Smooth Curved 90° Turns (zero-overlap R=0.90 curve standard)
    // Turn 1: +Z (x=0) -> +X (z=0)
    { id: 'curve-1', position: [0.45, 1.0, -0.45], rotation: [0, -Math.PI / 2, 0], type: 'static', shape: 'curve', curveRadius: 0.9, color: '#4ade80' },
    // Turn 2: +X (z=0) -> +Z (x=4)
    { id: 'curve-2', position: [3.55, 1.0, 0.45], rotation: [0, Math.PI / 2, 0], type: 'static', shape: 'curve', curveRadius: 0.86, color: '#4ade80' },

    // The Grand Illusion Deflector (trimmed cleanly between supporting pillars at y=2.0)
    { id: 'bounce-fake-floating', position: [0, 2.0, -2], rotation: [0, Math.PI / 4, 0], type: 'static', shape: 'bumper', size: [1.15, 0.95, 0.2], color: '#4ade80' },
    // Supporting pillars for the illusion
    { id: 'pillar-ill-l', position: [-1, 2.0, -2], type: 'static', color: '#5a9c5a' },
    { id: 'pillar-ill-r', position: [1, 2.0, -2], type: 'static', color: '#5a9c5a' },

    // === ESSENTIAL PATH OBSTACLES (3 required removals) ===
    { id: 'removable-0', position: [0, 1.0, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [2, 1.0, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [4, 1.0, 2], type: 'removable', color: '#FFD700' },

    // === DECOYS ===
    // Fake path blockers
    { id: 'removable-fake-left', position: [-2, 1.0, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-fake-fwd', position: [0, 1.0, 2], type: 'removable', color: '#FFD700' },
    // Upper arch decoys over true path
    { id: 'removable-arch-0', position: [0, 2.0, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-arch-1', position: [2, 2.0, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-arch-2', position: [4, 2.0, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level2;
