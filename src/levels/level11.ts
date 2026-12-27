import type { LevelData } from './types';

/**
 * Level 11 — "Autumn Mill" (autumn)
 * S-bend autumn courtyard with kinematic slider, open-alcove spinning rotor, and pushable crate.
 */
const level11: LevelData = {
  id: 11,
  name: 'Autumn Mill',
  theme: 'autumn',
  parTime: 13,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  solutionObstaclesMoving: false,
  timeLimit: 36,
  description:
    'Freeze the autumn mill slider and rotor with MOVERS (or M) to glide through the S-bend!',
  ballStart: [0, 2.5, -5],
  finishPosition: [4, 0.5, 5],
  launchDirection: [0, 0, 1],
  blocks: [
    ...[-5, -4, -3, -2, -1, 0].map((z) => ({
      id: `f-z1-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),
    ...[1, 2, 3, 4].map((x) => ({
      id: `f-x-${x}`,
      position: [x, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),
    ...[1, 2, 3, 4, 5, 6].map((z) => ({
      id: `f-z2-${z}`,
      position: [4, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),
    // Open rotor alcove beside z=3..4
    { id: 'f-alc-1', position: [5, 0, 3], type: 'floor', color: '#92400e' },
    { id: 'f-alc-2', position: [5, 0, 4], type: 'floor', color: '#92400e' },

    // Walls (omit [-1,1,0] for bounce-1, [4,1,-1] for bounce-2, [2,1,-1] for mover)
    { id: 'w-start', position: [0, 1, -6], type: 'static', color: '#d97706' },
    ...[-5, -4, -3, -2, -1].map((z) => ({
      id: `w-z1l-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    ...[-5, -4, -3, -2, -1].map((z) => ({
      id: `w-z1r-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    ...[1, 2, 3].map((x) => ({
      id: `w-xb-${x}`,
      position: [x, 1, 1] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    { id: 'w-xt-3', position: [3, 1, -1], type: 'static', color: '#d97706' },
    ...[2, 3, 4, 5, 6].map((z) => ({
      id: `w-z2l-${z}`,
      position: [3, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    { id: 'w-z2r-2', position: [5, 1, 2], type: 'static', color: '#d97706' },
    { id: 'w-z2r-5', position: [5, 1, 5], type: 'static', color: '#d97706' },
    { id: 'w-z2r-6', position: [5, 1, 6], type: 'static', color: '#d97706' },
    { id: 'w-end', position: [4, 1, 7], type: 'static', color: '#d97706' },

    // Two crisp 90° deflectors
    {
      id: 'bounce-1',
      position: [-0.28, 1, 0.28],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    {
      id: 'bounce-2',
      position: [4.325, 1, -0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // Flat speed strip to propel Slow balls cleanly past the turn into the mill rotor!
    {
      id: 'booster-mill',
      position: [4, 0.5, 1],
      type: 'booster',
      boostDirection: [0, 0, 1],
      boostSpeed: 7.5,
      boostUp: 0,
    },

    // Kinematic slider & open-alcove rotor
    {
      id: 'mover-11',
      position: [2, 1, -1.4],
      type: 'mover',
      moveOffset: [0, 0, 1.4],
      moveSpeed: 2.0,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'rotor-11',
      position: [5.0, 0.9, 3.5],
      type: 'rotor',
      size: [1.1, 0.72, 0.22],
      moveSpeed: 1.7,
      movePhase: Math.PI / 2,
      color: '#c27849',
    },

    // Pushable crate
    { id: 'pushable-11', position: [4, 0.92, 5.2], type: 'pushable', color: '#92400e' },

    // Essential golden gates (2)
    { id: 'removable-0', position: [0, 1, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [4, 1, 2], type: 'removable', color: '#FFD700' },

    // Decoys (2)
    { id: 'decoy-0', position: [0, 2, -3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-1', position: [4, 2, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level11;
