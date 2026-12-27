import type { LevelData } from './types';

/**
 * Level 10 — "Warp Pipes" (copper)
 * Introduces Paired Teleport Portals ('portal') linking two disconnected copper islands.
 */
const level10: LevelData = {
  id: 10,
  name: 'Warp Pipes',
  theme: 'copper',
  parTime: 10,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  timeLimit: 32,
  description:
    'Roll into the glowing warp ring to teleport to the second island rotated 90°!',
  mechanicTip: {
    id: 'portal',
    title: 'Warp Portals',
    body: 'Paired portal rings teleport the sphere across disconnected islands and redirect your momentum.',
    hint: 'Enter the cyan ring to cross the void!',
    icon: 'portal',
  },
  ballStart: [0, 2.5, -4],
  finishPosition: [10, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Island 1: x=0, z=-4..0
    ...[-4, -3, -2, -1, 0].map((z) => ({
      id: `floor-i1-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Island 2: x=6..10, z=0 -> +Z to z=5
    ...[6, 7, 8, 9, 10].map((x) => ({
      id: `floor-i2x-${x}`,
      position: [x, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    ...[1, 2, 3, 4, 5].map((z) => ({
      id: `floor-i2z-${z}`,
      position: [10, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),

    // Island 1 walls
    { id: 'wall-start', position: [0, 1, -5], type: 'static', color: '#78716c' },
    ...[-4, -3, -2, -1, 0].map((z) => ({
      id: `wall-i1l-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[-4, -3, -2, -1, 0].map((z) => ({
      id: `wall-i1r-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    { id: 'wall-i1end', position: [0, 1, 1], type: 'static', color: '#78716c' },

    // Island 2 walls (omit [10,1,-1] for bounce-i2)
    { id: 'wall-i2back', position: [5, 1, 0], type: 'static', color: '#78716c' },
    ...[6, 7, 8, 9].map((x) => ({
      id: `wall-i2t-${x}`,
      position: [x, 1, -1] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[6, 7, 8, 9].map((x) => ({
      id: `wall-i2b-${x}`,
      position: [x, 1, 1] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[2, 3, 4, 5].map((z) => ({
      id: `wall-i2zl-${z}`,
      position: [9, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[1, 2, 3, 4, 5].map((z) => ({
      id: `wall-i2zr-${z}`,
      position: [11, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    { id: 'wall-end', position: [10, 1, 6], type: 'static', color: '#78716c' },

    // Paired warp portals (redirects +Z -> +X)
    {
      id: 'portal-a',
      position: [0, 0.5, 0],
      type: 'portal',
      portalId: 'A',
      targetPortalId: 'B',
      exitDirection: [1, 0, 0],
      portalColor: '#38bdf8',
    },
    {
      id: 'portal-b',
      position: [6, 0.5, 0],
      type: 'portal',
      portalId: 'B',
      targetPortalId: 'A',
      exitDirection: [1, 0, 0],
      portalColor: '#38bdf8',
    },

    // Turn +X -> +Z on Island 2
    {
      id: 'bounce-i2',
      position: [10.325, 1, -0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#c27849',
    },

    // Pushable crate on exit lane
    { id: 'pushable-10', position: [10, 0.92, 4.2], type: 'pushable', color: '#b45309' },

    // Essential golden gates (2)
    { id: 'removable-0', position: [0, 1, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [8, 1, 0], type: 'removable', color: '#FFD700' },

    // Decoys (2)
    { id: 'decoy-0', position: [0, 2, -2], type: 'removable', color: '#FFD700' },
    { id: 'decoy-1', position: [8, 2, 0], type: 'removable', color: '#FFD700' },
  ],
};

export default level10;
