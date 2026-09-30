import type { LevelData } from './types';

const level1: LevelData = {
  id: 1,
  name: 'Baby Steps',
  theme: 'meadow',
  parTime: 6,
  optimalRemovals: 1,
  timeLimit: 20,
  description: 'Clear the path — ignore the decoy!',
  ballStart: [0, 1.5, -4],
  finishPosition: [0, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Floor tiles (z = -4 to 4)
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `floor-${i}`,
      position: [0, 0, i - 4] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Static left walls (x = -1, z = -4 to 4)
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `wall-left-${i}`,
      position: [-1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Right walls (excluding z = 2 where decoy sits)
    ...[0, 1, 2, 3, 4, 5, 7, 8].map((i) => ({
      id: `wall-right-${i}`,
      position: [1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),

    // Essential blocker: directly on track at z = 0 (MUST be removed)
    {
      id: 'removable-0',
      position: [0, 0.5, 0],
      type: 'removable',
      color: '#FFD700',
    },

    // Decoy/optional block: on the side wall at z = 2 (do not remove for 3 stars!)
    {
      id: 'removable-decoy-1',
      position: [1, 0.5, 2],
      type: 'removable',
      color: '#FFD700',
    },
  ],
};

export default level1;
