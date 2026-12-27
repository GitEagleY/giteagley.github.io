import type { LevelData } from './types';

/**
 * Level 15 — "Grand Diorama" (factory grand finale)
 * Combines EVERY mechanic in the game across two disconnected factory islands:
 * Booster Jump + Paired Portals + Floor Button + Sliding Gate + Electric Zapper
 * + Kinematic Slider + Open-Alcove Motor Rotor + Pushable Crate + 2 Turns!
 */
const level15: LevelData = {
  id: 15,
  name: 'Grand Diorama',
  theme: 'factory',
  parTime: 16,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  solutionObstaclesMoving: false,
  timeLimit: 45,
  description:
    'The ultimate Mekorama finale: jump, warp, disable the zapper, freeze the machines, and smash through!',
  ballStart: [0, 2.5, -5],
  finishPosition: [10, 0.5, 5],
  launchDirection: [0, 0, 1],
  blocks: [
    // Island 1: x=0, z=-5..-2 -> 2-tile chasm -> x=0, z=1..2 (Portal A)
    ...[-5, -4, -3, -2].map((z) => ({
      id: `f1a-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    ...[1, 2].map((z) => ({
      id: `f1b-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),

    // Island 2 (after warp): x=6..10, z=0 -> +Z to z=6 + open rotor alcove
    ...[6, 7, 8, 9, 10].map((x) => ({
      id: `f2x-${x}`,
      position: [x, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    ...[1, 2, 3, 4, 5, 6].map((z) => ({
      id: `f2z-${z}`,
      position: [10, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    { id: 'f-alc-1', position: [11, 0, 3], type: 'floor', color: '#334155' },
    { id: 'f-alc-2', position: [11, 0, 4], type: 'floor', color: '#334155' },

    // Island 1 walls
    { id: 'w-start', position: [0, 1, -6], type: 'static', color: '#64748b' },
    ...[-5, -4, -3, -2].map((z) => ({
      id: `w-1al-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[-5, -4, -3, -2].map((z) => ({
      id: `w-1ar-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[1, 2].map((z) => ({
      id: `w-1bl-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[1, 2].map((z) => ({
      id: `w-1br-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    { id: 'w-1bend', position: [0, 1, 3], type: 'static', color: '#64748b' },

    // Island 2 walls (gap at [8, 1, -1] for mover, alcove at x=11, z=3..4 for rotor, omit [10,1,-1] for bounce-i2)
    { id: 'w-2back', position: [5, 1, 0], type: 'static', color: '#64748b' },
    ...[6, 7, 9].map((x) => ({
      id: `w-2t-${x}`,
      position: [x, 1, -1] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[6, 7, 8, 9].map((x) => ({
      id: `w-2b-${x}`,
      position: [x, 1, 1] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[2, 3, 4, 5, 6].map((z) => ({
      id: `w-2zl-${z}`,
      position: [9, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    { id: 'w-2zr-2', position: [11, 1, 2], type: 'static', color: '#64748b' },
    { id: 'w-2zr-5', position: [11, 1, 5], type: 'static', color: '#64748b' },
    { id: 'w-2zr-6', position: [11, 1, 6], type: 'static', color: '#64748b' },
    { id: 'w-end', position: [10, 1, 7], type: 'static', color: '#64748b' },

    // Button + Booster + Portal A on Island 1
    { id: 'btn-15', position: [0, 0.5, -4], type: 'button', buttonId: 'btn-15' },
    {
      id: 'booster-15',
      position: [0, 0.5, -2],
      type: 'booster',
      boostDirection: [0, 0, 1],
      boostSpeed: 9.0,
      boostUp: 4.0,
    },
    {
      id: 'portal-15a',
      position: [0, 0.5, 2],
      type: 'portal',
      portalId: 'A',
      targetPortalId: 'B',
      exitDirection: [1, 0, 0],
      portalColor: '#a855f7',
    },
    {
      id: 'portal-15b',
      position: [6, 0.5, 0],
      type: 'portal',
      portalId: 'B',
      targetPortalId: 'A',
      exitDirection: [1, 0, 0],
      portalColor: '#a855f7',
    },

    // Zapper, Mover, Gate, Turn Bumper, Open-Alcove Rotor & Pushable Crate on Island 2
    { id: 'zapper-15', position: [7, 0.5, 0], type: 'zapper', controlledBy: 'btn-15' },
    {
      id: 'mover-15',
      position: [8, 1, -1.4],
      type: 'mover',
      moveOffset: [0, 0, 1.4],
      moveSpeed: 2.1,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'bounce-15',
      position: [10.325, 1, -0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    { id: 'gate-15', position: [10, 1, 1], type: 'gate', controlledBy: 'btn-15', color: '#c27849' },
    {
      id: 'rotor-15',
      position: [11.05, 0.9, 3.5],
      type: 'rotor',
      size: [1.1, 0.72, 0.22],
      moveSpeed: 1.9,
      movePhase: Math.PI / 2,
      color: '#c27849',
    },
    { id: 'pushable-15', position: [10, 0.92, 5.2], type: 'pushable', color: '#b45309' },

    // Essential golden gates (3)
    { id: 'removable-0', position: [0, 1, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [9, 1, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [10, 1, 2], type: 'removable', color: '#FFD700' },

    // Decoys (3)
    { id: 'decoy-0', position: [0, 2, -3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-1', position: [9, 2, 0], type: 'removable', color: '#FFD700' },
    { id: 'decoy-2', position: [10, 2, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level15;
