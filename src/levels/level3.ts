import type { LevelData } from './types';

const level3: LevelData = {
  id: 3,
  name: 'Fork in the Road',
  theme: 'autumn',
  parTime: 10,
  optimalRemovals: 3,
  timeLimit: 25,
  description: 'Deduce the true path — dead ends contain decoy traps!',
  ballStart: [0, 1.5, -4],
  finishPosition: [-3, 0.5, 3],
  launchDirection: [0, 0, 1],
  blocks: [
    // Initial straight path floor (z = -4 to 0)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-start-${i}`,
      position: [0, 0, i - 4] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Left branch floor (x = -1 to -3, z = 0)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-left-x-${i}`,
      position: [-i - 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Left branch turn floor towards +z (x = -3, z = 1 to 3)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-left-z-${i}`,
      position: [-3, 0, i + 1] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Right branch floor (dead end leading into void)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-right-x-${i}`,
      position: [i + 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),

    // Start walls (x = -1 and x = 1, z = -4 to -1)
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-start-left-${i}`,
      position: [-1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-start-right-${i}`,
      position: [1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),

    // Left branch walls
    // Top wall (z = -1, x = -2 to -4)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `wall-left-top-${i}`,
      position: [-i - 2, 0.5, -1] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Bottom wall of left corridor (z = 1, x = -1 to -2)
    ...Array.from({ length: 2 }, (_, i) => ({
      id: `wall-left-bottom-${i}`,
      position: [-i - 1, 0.5, 1] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Outer wall along +z (x = -4, z = 1 and 3, leaving z = 2 for decoy block)
    ...[0, 2].map((i) => ({
      id: `wall-left-out-${i}`,
      position: [-4, 0.5, i + 1] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Inner wall along +z (x = -2, z = 2 to 3)
    ...Array.from({ length: 2 }, (_, i) => ({
      id: `wall-left-in-${i}`,
      position: [-2, 0.5, i + 2] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // End wall behind finish (x = -3, z = 4)
    { id: 'wall-finish-end', position: [-3, 0.5, 4], type: 'static', color: '#5a9c5a' },

    // Splitter block at fork: reflects ball towards -X (left true path)
    {
      id: 'splitter',
      position: [0, 0.5, 0.5],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      color: '#4ade80',
    },
    // Left bumper to reflect ball from -X to +Z towards finish
    {
      id: 'bounce-left',
      position: [-3, 0.5, -0.4],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      color: '#4ade80',
    },

    // Essential path obstacles (MUST remove these 3 to reach finish)
    { id: 'removable-0', position: [0, 0.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [-2, 0.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [-3, 0.5, 2], type: 'removable', color: '#FFD700' },

    // Decoy / Trap blocks (optional to remove — wastes removals if clicked!)
    { id: 'removable-trap-right', position: [2, 0.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-decoy-left', position: [-4, 0.5, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level3;
