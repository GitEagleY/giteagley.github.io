import type { LevelData } from './types';

const level1: LevelData = {
  id: 1,
  name: 'Baby Steps',
  theme: 'meadow',
  parTime: 10,
  optimalRemovals: 1,
  timeLimit: 30,
  description: 'Remove the block blocking the path!',
  ballStart: [0, 1.5, -4],
  finishPosition: [0, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Floor tiles
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `floor-${i}`,
      position: [0, 0, i - 4] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Static walls (left and right)
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `wall-left-${i}`,
      position: [-1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `wall-right-${i}`,
      position: [1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // ONE removable block blocking the path
    {
      id: 'removable-0',
      position: [0, 0.5, 0],
      type: 'removable',
      color: '#FFD700',
    },
  ],
};

export default level1;
