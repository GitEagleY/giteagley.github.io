import type { LevelData } from './types';

/**
 * Level 13 — "Magma Switchyard" (volcanic)
 * Volcanic dual-island puzzle combining Portals, an always-on zapper trap guarded
 * by a golden deflector decoy, and a button-disabled finish zapper!
 */
const level13: LevelData = {
  id: 13,
  name: 'Magma Switchyard',
  theme: 'volcanic',
  parTime: 12,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  timeLimit: 36,
  description:
    'Leave the angled golden deflector intact to dodge the live zapper, then warp to Island 2!',
  ballStart: [0, 2.5, -5],
  finishPosition: [10, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Island 1: x=0, z=-5..-1 plus detour x=1..2, z=-2
    ...[-5, -4, -3, -2, -1, 0].map((z) => ({
      id: `f1-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),
    { id: 'f1-b1', position: [1, 0, -2], type: 'floor', color: '#7f1d1d' },
    { id: 'f1-b2', position: [2, 0, -2], type: 'floor', color: '#7f1d1d' },

    // Island 2 (after warp portal): x=6..10, z=0 -> +Z to z=5
    ...[6, 7, 8, 9, 10].map((x) => ({
      id: `f2x-${x}`,
      position: [x, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),
    ...[1, 2, 3, 4, 5].map((z) => ({
      id: `f2z-${z}`,
      position: [10, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),

    // Island 1 walls (omit [-1,1,-2] for decoy-deflector)
    { id: 'w-start', position: [0, 1, -6], type: 'static', color: '#dc2626' },
    ...[-5, -4, -3, -1, 0].map((z) => ({
      id: `w-1l-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    ...[-5, -4, -3, -1, 0].map((z) => ({
      id: `w-1r-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    { id: 'w-1end', position: [0, 1, 1], type: 'static', color: '#dc2626' },
    { id: 'w-b-end', position: [3, 1, -2], type: 'static', color: '#b91c1c' },
    { id: 'w-b-t', position: [2, 1, -3], type: 'static', color: '#b91c1c' },
    { id: 'w-b-b', position: [2, 1, -1], type: 'static', color: '#b91c1c' },

    // Island 2 walls (omit [10,1,-1] for bounce-i2)
    { id: 'w-2back', position: [5, 1, 0], type: 'static', color: '#dc2626' },
    ...[6, 7, 8, 9].map((x) => ({
      id: `w-2t-${x}`,
      position: [x, 1, -1] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    ...[6, 7, 8, 9].map((x) => ({
      id: `w-2b-${x}`,
      position: [x, 1, 1] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    ...[2, 3, 4, 5].map((z) => ({
      id: `w-2zl-${z}`,
      position: [9, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    ...[1, 2, 3, 4, 5].map((z) => ({
      id: `w-2zr-${z}`,
      position: [11, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    { id: 'w-end', position: [10, 1, 6], type: 'static', color: '#dc2626' },

    // Golden deflector decoy protecting ball from always-on zapper at [0, 0.5, 0]
    {
      id: 'decoy-deflector',
      position: [-0.325, 1, -1.675],
      rotation: [0, -Math.PI / 4, 0],
      type: 'removable',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#FFD700',
    },
    { id: 'zapper-trap', position: [0, 0.5, 0], type: 'zapper' },

    // Red button + Warp Portal A on detour lane
    { id: 'btn-magma', position: [1, 0.5, -2], type: 'button', buttonId: 'btn-13' },
    {
      id: 'portal-a',
      position: [2, 0.5, -2],
      type: 'portal',
      portalId: 'A',
      targetPortalId: 'B',
      exitDirection: [1, 0, 0],
      portalColor: '#f97316',
    },
    {
      id: 'portal-b',
      position: [6, 0.5, 0],
      type: 'portal',
      portalId: 'B',
      targetPortalId: 'A',
      exitDirection: [1, 0, 0],
      portalColor: '#f97316',
    },
    { id: 'zapper-finish', position: [10, 0.5, 2], type: 'zapper', controlledBy: 'btn-13' },

    // Turn +X -> +Z on Island 2
    {
      id: 'bounce-i2',
      position: [10.325, 1, -0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // Essential golden gates (2)
    { id: 'removable-0', position: [0, 1, -3.5], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [8, 1, 0], type: 'removable', color: '#FFD700' },

    // Decoys (2 overhead + decoy-deflector)
    { id: 'decoy-0', position: [0, 2, -3.5], type: 'removable', color: '#FFD700' },
    { id: 'decoy-1', position: [8, 2, 0], type: 'removable', color: '#FFD700' },
  ],
};

export default level13;
