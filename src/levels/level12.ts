import type { LevelData } from './types';

/**
 * Level 12 — "Glacier Express" (snowy)
 * Booster jump over an icy chasm, floor pressure button opening a copper gate, and 2 turns.
 */
const level12: LevelData = {
  id: 12,
  name: 'Glacier Express',
  theme: 'snowy',
  parTime: 12,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  timeLimit: 35,
  description:
    'Hit the red button before launching over the icy chasm to slide open the copper gate ahead!',
  ballStart: [0, 2.5, -5],
  finishPosition: [4, 0.5, 5],
  launchDirection: [0, 0, 1],
  blocks: [
    // Island A: x=0, z=-5..-2
    ...[-5, -4, -3, -2].map((z) => ({
      id: `fa-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#bae6fd',
    })),
    // Island B after 2-tile chasm: x=0, z=1..3 -> +X to x=4 -> +Z to z=6
    ...[1, 2, 3].map((z) => ({
      id: `fb-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#7dd3fc',
    })),
    ...[1, 2, 3, 4].map((x) => ({
      id: `fx-${x}`,
      position: [x, 0, 3] as [number, number, number],
      type: 'floor' as const,
      color: '#7dd3fc',
    })),
    ...[4, 5, 6].map((z) => ({
      id: `fc-${z}`,
      position: [4, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#38bdf8',
    })),

    // Walls
    { id: 'w-start', position: [0, 1, -6], type: 'static', color: '#e0f2fe' },
    ...[-5, -4, -3, -2].map((z) => ({
      id: `w-al-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#e0f2fe',
    })),
    ...[-5, -4, -3, -2].map((z) => ({
      id: `w-ar-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#e0f2fe',
    })),
    ...[1, 2].map((z) => ({
      id: `w-bl-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#7dd3fc',
    })),
    ...[1, 2].map((z) => ({
      id: `w-br-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#7dd3fc',
    })),
    ...[1, 2].map((x) => ({
      id: `w-xb-${x}`,
      position: [x, 1, 4] as [number, number, number],
      type: 'static' as const,
      color: '#7dd3fc',
    })),
    ...[2, 3].map((x) => ({
      id: `w-xt-${x}`,
      position: [x, 1, 2] as [number, number, number],
      type: 'static' as const,
      color: '#7dd3fc',
    })),
    ...[4, 5, 6].map((z) => ({
      id: `w-cl-${z}`,
      position: [3, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#38bdf8',
    })),
    ...[4, 5, 6].map((z) => ({
      id: `w-cr-${z}`,
      position: [5, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#38bdf8',
    })),
    { id: 'w-end', position: [4, 1, 7], type: 'static', color: '#38bdf8' },

    // Button & Booster on Island A + Sliding Copper Gate on Island B
    { id: 'btn-glacier', position: [0, 0.5, -4], type: 'button', buttonId: 'btn-12' },
    {
      id: 'booster-glacier',
      position: [0, 0.5, -2],
      type: 'booster',
      boostDirection: [0, 0, 1],
      boostSpeed: 9.2,
      boostUp: 4.0,
    },
    { id: 'gate-glacier', position: [4, 1, 4], type: 'gate', controlledBy: 'btn-12', color: '#c27849' },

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

    // Essential golden gates (2)
    { id: 'removable-0', position: [0, 1, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [2, 1, 3], type: 'removable', color: '#FFD700' },

    // Decoys (2)
    { id: 'decoy-0', position: [0, 2, -3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-1', position: [2, 2, 3], type: 'removable', color: '#FFD700' },
  ],
};

export default level12;
