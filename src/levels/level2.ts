import type { LevelData } from './types';

const level2: LevelData = {
  id: 2,
  name: 'First Bend',
  theme: 'meadow',
  parTime: 12,
  optimalRemovals: 2,
  timeLimit: 30,
  description: 'Make it turn!',
  ballStart: [0, 1.5, -4],
  finishPosition: [4, 0.5, 0],
  launchDirection: [0, 0, 1],
  blocks: [
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-z-${i}`, position: [0, 0, i - 4] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `floor-x-${i}`, position: [i + 1, 0, 0] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-z-left-${i}`, position: [-1, 0.5, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `wall-z-right-${i}`, position: [1, 0.5, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-x-top-${i}`, position: [i + 1, 0.5, -1] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-x-bottom-${i}`, position: [i + 1, 0.5, 1] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    { id: 'bounce-corner', position: [0, 0.5, 1], rotation: [0, -Math.PI / 4, 0], type: 'static', color: '#5a9c5a' },
    { id: 'removable-0', position: [0, 0.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [2, 0.5, 0], type: 'removable', color: '#FFD700' },
  ],
};

export default level2;
