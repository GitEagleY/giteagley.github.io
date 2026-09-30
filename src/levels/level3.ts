import type { LevelData } from './types';

const level3: LevelData = {
  id: 3,
  name: 'Fork in the Road',
  theme: 'autumn',
  parTime: 15,
  optimalRemovals: 3,
  timeLimit: 30,
  description: 'Choose the right path!',
  ballStart: [0, 1.5, -4],
  finishPosition: [-3, 0.5, 3],
  launchDirection: [0, 0, 1],
  blocks: [
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-start-${i}`, position: [0, 0, i - 4] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),
    // Left branch (correct)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-left-x-${i}`, position: [-i - 1, 0, 0] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-left-z-${i}`, position: [-3, 0, i + 1] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),
    // Right branch (dead end)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-right-x-${i}`, position: [i + 1, 0, 0] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),
    
    // Walls for start
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-start-left-${i}`, position: [-1, 0.5, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-start-right-${i}`, position: [1, 0.5, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    
    // Walls for left branch
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-left-top-${i}`, position: [-i - 1, 0.5, -1] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    ...Array.from({ length: 2 }, (_, i) => ({
      id: `wall-left-bottom-${i}`, position: [-i - 1, 0.5, 1] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-left-out-${i}`, position: [-4, 0.5, i] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `wall-left-in-${i}`, position: [-2, 0.5, i + 1] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),

    // Splitter block
    { id: 'splitter', position: [0, 0.5, 1], rotation: [0, Math.PI / 4, 0], type: 'static', color: '#5a9c5a' },

    // Removable blocks
    { id: 'removable-0', position: [0, 0.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [-2, 0.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [-3, 0.5, 1], type: 'removable', color: '#FFD700' },
  ],
};

export default level3;
