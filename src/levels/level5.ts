import type { LevelData } from './types';

const level5: LevelData = {
  id: 5,
  name: 'The Gauntlet',
  theme: 'volcanic',
  parTime: 25,
  optimalRemovals: 6,
  timeLimit: 60,
  description: 'The ultimate test',
  ballStart: [0, 1.5, -4],
  finishPosition: [2, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-1-${i}`, position: [0, 0, i - 4] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-2-${i}`, position: [i + 1, 0, 0] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-3-${i}`, position: [3, 0, i] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),
    ...Array.from({ length: 2 }, (_, i) => ({
      id: `floor-4-${i}`, position: [2 - i, 0, 4] as [number, number, number], type: 'floor' as const, color: '#3a8c3a',
    })),

    // First segment walls (Z from -4 to 0, at x=0)
    ...Array.from({ length: 5 }, (_, i) => ({ id: `wall-z1-left-${i}`, position: [-1, 0.5, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),
    ...Array.from({ length: 4 }, (_, i) => ({ id: `wall-z1-right-${i}`, position: [1, 0.5, i - 4] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),
    
    // First corner turn (at x=0, z=0) -> bounce to +X
    { id: 'bounce-1', position: [0, 0.5, 1], rotation: [0, -Math.PI / 4, 0], type: 'static', color: '#5a9c5a' },

    // Second segment walls (X from 1 to 2, at z=0)
    ...Array.from({ length: 2 }, (_, i) => ({ id: `wall-x1-top-${i}`, position: [i + 1, 0.5, -1] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),
    ...Array.from({ length: 2 }, (_, i) => ({ id: `wall-x1-bottom-${i}`, position: [i + 1, 0.5, 1] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),

    // Second corner turn (at x=3, z=0) -> bounce to +Z
    { id: 'bounce-2', position: [4, 0.5, 0], rotation: [0, Math.PI / 4, 0], type: 'static', color: '#5a9c5a' },

    // Third segment walls (Z from 1 to 3, at x=3)
    ...Array.from({ length: 3 }, (_, i) => ({ id: `wall-z2-left-${i}`, position: [2, 0.5, i + 1] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),
    ...Array.from({ length: 3 }, (_, i) => ({ id: `wall-z2-right-${i}`, position: [4, 0.5, i + 1] as [number, number, number], type: 'static' as const, color: '#5a9c5a' })),

    // Third corner turn (at x=3, z=4) -> bounce to -X
    { id: 'bounce-3', position: [3, 0.5, 5], rotation: [0, -Math.PI / 4, 0], type: 'static', color: '#5a9c5a' },

    // Fourth segment walls (X from 2 to 2, at z=4) -> wait, path goes x=3 to x=2, then finishes at x=2, z=4. So it just stops at x=2.
    // Let's add a wall to stop it from falling at x=1
    { id: 'wall-stop', position: [1, 0.5, 4], type: 'static', color: '#5a9c5a' },
    { id: 'wall-x2-top', position: [2, 0.5, 3], type: 'static', color: '#5a9c5a' },
    { id: 'wall-x2-bottom', position: [2, 0.5, 5], type: 'static', color: '#5a9c5a' },

    { id: 'removable-0', position: [0, 0.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [0, 0.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [2, 0.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-3', position: [3, 0.5, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-4', position: [3, 0.5, 3], type: 'removable', color: '#FFD700' },
    { id: 'removable-5', position: [3, 0.5, 4], type: 'removable', color: '#FFD700' },
  ],
};

export default level5;
