import type { LevelData } from './types';

const level1: LevelData = {
  id: 1,
  name: 'Twin Channels',
  theme: 'meadow',
  parTime: 6,
  optimalRemovals: 1,
  solution: ['removable-0'],
  timeLimit: 20,
  description: 'Trace the ball’s launch line — only clear the lower gate on the active lane!',
  ballStart: [0, 2.5, -4],
  finishPosition: [0, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Main center track floor (x = 0, z = -4 to 4)
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `floor-main-${i}`,
      position: [0, 0, i - 4] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Parallel right decoy track floor (x = 2, z = -3 to 3)
    ...Array.from({ length: 7 }, (_, i) => ({
      id: `floor-right-${i}`,
      position: [2, 0, i - 3] as [number, number, number],
      type: 'floor' as const,
      color: '#2f7330',
    })),
    // Left side chamber floor (x = -2, z = -2 to 2)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-left-${i}`,
      position: [-2, 0, i - 2] as [number, number, number],
      type: 'floor' as const,
      color: '#2f7330',
    })),

    // Left wall of main lane (x = -1, z = -4 to 4, excluding z = 2 where golden guardrail sits)
    ...[0, 1, 2, 3, 4, 5, 7, 8].map((i) => ({
      id: `wall-main-left-${i}`,
      position: [-1, 1.0, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Median divider wall between main lane and right lane (x = 1, z = -4 to 4, excluding z = -2 where golden divider sits)
    ...[0, 1, 3, 4, 5, 6, 7, 8].map((i) => ({
      id: `wall-median-${i}`,
      position: [1, 1.0, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Outer right wall (x = 3, z = -3 to 3)
    ...Array.from({ length: 7 }, (_, i) => ({
      id: `wall-outer-right-${i}`,
      position: [3, 1.0, i - 3] as [number, number, number],
      type: 'static' as const,
      color: '#488248',
    })),
    // Outer left chamber wall (x = -3, z = -2 to 2)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-outer-left-${i}`,
      position: [-3, 1.0, i - 2] as [number, number, number],
      type: 'static' as const,
      color: '#488248',
    })),
    // Start backstop wall behind ballStart (x = 0, z = -5)
    { id: 'wall-start-back', position: [0, 1.0, -5], type: 'static', color: '#5a9c5a' },
    // Backstop wall behind finish (x = 0, z = 5)
    { id: 'wall-finish-back', position: [0, 1.0, 5], type: 'static', color: '#5a9c5a' },

    // Archway pillars at z = 0 and z = 2 (y = 1.5)
    { id: 'pillar-left-0', position: [-1, 2.0, 0], type: 'static', color: '#5a9c5a' },
    { id: 'pillar-right-0', position: [1, 2.0, 0], type: 'static', color: '#5a9c5a' },
    { id: 'pillar-left-2', position: [-1, 2.0, 2], type: 'static', color: '#5a9c5a' },
    { id: 'pillar-right-2', position: [1, 2.0, 2], type: 'static', color: '#5a9c5a' },

    // === ESSENTIAL BLOCK (1 required removal) ===
    {
      id: 'removable-0',
      position: [0, 1.0, 0],
      type: 'removable',
      color: '#FFD700',
    },

    // === OPTIONAL / DECOY PUZZLE BLOCKS (leave alone for 3 stars!) ===
    // Overhead arch blocks — ball passes underneath y = 1.5 without touching them
    { id: 'removable-arch-0', position: [0, 2.0, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-arch-1', position: [0, 2.0, 2], type: 'removable', color: '#FFD700' },
    // Guardrail / median wall blocks — part of the side walls, not blocking the ball
    { id: 'removable-guard-left', position: [-1, 1.0, 2], type: 'removable', color: '#FFD700' },
    { id: 'removable-guard-median', position: [1, 1.0, -2], type: 'removable', color: '#FFD700' },
    // Parallel decoy lane obstacles
    { id: 'removable-decoy-right-1', position: [2, 1.0, -1], type: 'removable', color: '#FFD700' },
    { id: 'removable-decoy-right-2', position: [2, 1.0, 2], type: 'removable', color: '#FFD700' },
    { id: 'removable-decoy-left-1', position: [-2, 1.0, 0], type: 'removable', color: '#FFD700' },
  ],
};

export default level1;
