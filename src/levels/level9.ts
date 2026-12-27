import type { LevelData } from './types';

/**
 * Level 9 — "Spring Canyon" (meadow)
 * Introduces Booster Jump Pads ('booster') over a 2-tile canyon gap, with 2 crisp 90° turns.
 */
const level9: LevelData = {
  id: 9,
  name: 'Spring Canyon',
  theme: 'meadow',
  parTime: 11,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  timeLimit: 32,
  description:
    'Launch across the canyon with the green spring pad, then curve around to smash the wooden crate!',
  mechanicTip: {
    id: 'booster',
    title: 'Spring Boosters',
    body: 'Directional emerald pads launch the sphere high across floor gaps — even at Slow speed!',
    hint: 'Clear the gate before the jump pad!',
    icon: 'booster',
  },
  ballStart: [0, 2.5, -5],
  finishPosition: [4, 0.5, 5],
  launchDirection: [0, 0, 1],
  blocks: [
    // Launch island floor: x=0, z=-5..-2
    ...[-5, -4, -3, -2].map((z) => ({
      id: `floor-a-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Landing island floor (2-tile gap at z=-1,0): x=0, z=1..3 -> +X to x=4 -> +Z to z=6
    ...[1, 2, 3].map((z) => ({
      id: `floor-b-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    ...[1, 2, 3, 4].map((x) => ({
      id: `floor-x-${x}`,
      position: [x, 0, 3] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    ...[4, 5, 6].map((z) => ({
      id: `floor-c-${z}`,
      position: [4, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),

    // Island A walls
    { id: 'wall-start', position: [0, 1, -6], type: 'static', color: '#5a9c5a' },
    ...[-5, -4, -3, -2].map((z) => ({
      id: `wall-al-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[-5, -4, -3, -2].map((z) => ({
      id: `wall-ar-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),

    // Island B walls (omit [-1,1,3] for bounce-1 and [4,1,2] for bounce-2)
    ...[1, 2].map((z) => ({
      id: `wall-bl-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[1, 2].map((z) => ({
      id: `wall-br-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[1, 2].map((x) => ({
      id: `wall-xb-${x}`,
      position: [x, 1, 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[2, 3].map((x) => ({
      id: `wall-xt-${x}`,
      position: [x, 1, 2] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[4, 5, 6].map((z) => ({
      id: `wall-cl-${z}`,
      position: [3, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[4, 5, 6].map((z) => ({
      id: `wall-cr-${z}`,
      position: [5, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    { id: 'wall-end', position: [4, 1, 7], type: 'static', color: '#5a9c5a' },

    // Booster jump pad launching +Z across the canyon gap
    {
      id: 'booster-canyon',
      position: [0, 0.5, -2],
      type: 'booster',
      boostDirection: [0, 0, 1],
      boostSpeed: 9.0,
      boostUp: 4.0,
    },

    // Two crisp 90° deflectors
    {
      id: 'bounce-1',
      position: [-0.325, 1, 3.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    {
      id: 'bounce-2',
      position: [4.325, 1, 2.675],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // Pushable crate on exit lane
    { id: 'pushable-9', position: [4, 0.92, 5.2], type: 'pushable', color: '#b45309' },

    // Essential golden gates (2)
    { id: 'removable-0', position: [0, 1, -3.5], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [2, 1, 3], type: 'removable', color: '#FFD700' },

    // Decoys (2)
    { id: 'decoy-0', position: [0, 2, -3.5], type: 'removable', color: '#FFD700' },
    { id: 'decoy-1', position: [2, 2, 3], type: 'removable', color: '#FFD700' },
  ],
};

export default level9;
