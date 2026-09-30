import type { LevelData } from './types';

const level4: LevelData = {
  id: 4,
  name: 'Up & Over',
  theme: 'snowy',
  parTime: 18,
  optimalRemovals: 4,
  timeLimit: 40,
  description: 'Gravity is your friend... and enemy',
  ballStart: [0, 1.5, -4],
  finishPosition: [0, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    { id: 'floor-0', position: [0, 0, -4], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-1', position: [0, 0, -3], type: 'floor', color: '#3a8c3a' },
    
    // Ramp up
    { id: 'ramp-up-1', position: [0, 0.5, -2.5], rotation: [-Math.PI / 4, 0, 0], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-2', position: [0, 1, -2], type: 'floor', color: '#3a8c3a' },
    { id: 'ramp-up-2', position: [0, 1.5, -1.5], rotation: [-Math.PI / 4, 0, 0], type: 'floor', color: '#3a8c3a' },
    
    { id: 'floor-3', position: [0, 2, -1], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-4', position: [0, 2, 0], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-5', position: [0, 2, 1], type: 'floor', color: '#3a8c3a' },
    
    // Ramp down
    { id: 'ramp-down-1', position: [0, 1.5, 1.5], rotation: [Math.PI / 4, 0, 0], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-6', position: [0, 1, 2], type: 'floor', color: '#3a8c3a' },
    { id: 'ramp-down-2', position: [0, 0.5, 2.5], rotation: [Math.PI / 4, 0, 0], type: 'floor', color: '#3a8c3a' },
    
    { id: 'floor-7', position: [0, 0, 3], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-8', position: [0, 0, 4], type: 'floor', color: '#3a8c3a' },
    
    // Walls
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `wall-left-${i}`, position: [-1, i > 1 && i < 7 ? (i === 2 || i === 6 ? 1.5 : 2.5) : 0.5, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `wall-right-${i}`, position: [1, i > 1 && i < 7 ? (i === 2 || i === 6 ? 1.5 : 2.5) : 0.5, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a',
    })),
    
    { id: 'removable-0', position: [0, 0.5, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [0, 1.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [0, 2.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-3', position: [0, 1.5, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level4;
