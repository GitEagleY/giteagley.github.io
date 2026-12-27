import type { LevelData } from './types';

/**
 * Level 14 — "Clockwork Spire" (clockwork)
 * Combines Booster Jump, kinematic copper mover, open-alcove rotor, button, and sliding gate!
 */
const level14: LevelData = {
  id: 14,
  name: 'Clockwork Spire',
  theme: 'clockwork',
  parTime: 14,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  solutionObstaclesMoving: false,
  timeLimit: 38,
  description:
    'Freeze the clockwork slider & rotor, press the red button, jump the gap, and bend to the goal!',
  ballStart: [0, 2.5, -5],
  finishPosition: [4, 0.5, 5],
  launchDirection: [0, 0, 1],
  blocks: [
    // Island A: x=0, z=-5..-2
    ...[-5, -4, -3, -2].map((z) => ({
      id: `fa-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Island B after 2-tile chasm: x=0, z=1..3 -> +X to x=4 -> +Z to z=6
    ...[1, 2, 3].map((z) => ({
      id: `fb-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    ...[1, 2, 3, 4].map((x) => ({
      id: `fx-${x}`,
      position: [x, 0, 3] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    ...[4, 5, 6].map((z) => ({
      id: `fc-${z}`,
      position: [4, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Open rotor alcove beside z=4..5
    { id: 'f-alc-1', position: [5, 0, 4], type: 'floor', color: '#334155' },
    { id: 'f-alc-2', position: [5, 0, 5], type: 'floor', color: '#334155' },

    // Walls
    { id: 'w-start', position: [0, 1, -6], type: 'static', color: '#991b1b' },
    ...[-5, -4, -3, -2].map((z) => ({
      id: `w-al-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[-5, -4, -3, -2].map((z) => ({
      id: `w-ar-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[1, 2].map((z) => ({
      id: `w-bl-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[1, 2].map((z) => ({
      id: `w-br-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    { id: 'w-xb-1', position: [1, 1, 4], type: 'static', color: '#991b1b' },
    ...[2, 3].map((x) => ({
      id: `w-xt-${x}`,
      position: [x, 1, 2] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[4, 5, 6].map((z) => ({
      id: `w-cl-${z}`,
      position: [3, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    { id: 'w-cr-6', position: [5, 1, 6], type: 'static', color: '#991b1b' },
    { id: 'w-end', position: [4, 1, 7], type: 'static', color: '#991b1b' },

    // Button & Booster on Island A
    { id: 'btn-14', position: [0, 0.5, -4], type: 'button', buttonId: 'btn-14' },
    {
      id: 'booster-14',
      position: [0, 0.5, -2],
      type: 'booster',
      boostDirection: [0, 0, 1],
      boostSpeed: 9.2,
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

    // Sliding copper gate + kinematic mover + open-alcove rotor
    { id: 'gate-14', position: [4, 1, 4], type: 'gate', controlledBy: 'btn-14', color: '#c27849' },
    {
      id: 'mover-14',
      position: [2, 1, 4.4],
      type: 'mover',
      moveOffset: [0, 0, -1.4],
      moveSpeed: 2.0,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'rotor-14',
      position: [5.05, 0.9, 4.5],
      type: 'rotor',
      size: [1.1, 0.72, 0.22],
      moveSpeed: 1.8,
      movePhase: Math.PI / 2,
      color: '#c27849',
    },

    // Essential golden gates (2)
    { id: 'removable-0', position: [0, 1, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [3, 1, 3], type: 'removable', color: '#FFD700' },

    // Decoys (2)
    { id: 'decoy-0', position: [0, 2, -3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-1', position: [3, 2, 3], type: 'removable', color: '#FFD700' },
  ],
};

export default level14;
