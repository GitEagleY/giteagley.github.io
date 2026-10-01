import type { LevelData } from './types';

const level3: LevelData = {
  id: 3,
  name: 'Fork in the Road',
  theme: 'autumn',
  parTime: 10,
  optimalRemovals: 3,
  timeLimit: 25,
  description: 'Two symmetric wings, one angled splitter — deduce which wing the ball enters!',
  ballStart: [0, 1.5, -4],
  finishPosition: [-3, 0.5, 3],
  launchDirection: [0, 0, 1],
  blocks: [
    // Initial straight path floor (x = 0, z = -4 to 0)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-start-${i}`,
      position: [0, 0, i - 4] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),
    // Floor under center splitter
    { id: 'floor-splitter', position: [0, 0, 1], type: 'floor', color: '#b45309' },

    // Left branch floor (true path: x = -1 to -3, z = 0)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-left-x-${i}`,
      position: [-i - 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),
    // Floor under left corner bumper
    { id: 'floor-left-bumper', position: [-3, 0, -1], type: 'floor', color: '#b45309' },
    // Left branch turn floor towards +Z (x = -3, z = 1 to 3)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-left-z-${i}`,
      position: [-3, 0, i + 1] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),

    // Right branch floor (mirror decoy wing: x = 1 to 3, z = 0)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-right-x-${i}`,
      position: [i + 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#92400e',
    })),
    // Right branch turn floor towards +Z (x = 3, z = 1 to 3)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-right-z-${i}`,
      position: [3, 0, i + 1] as [number, number, number],
      type: 'floor' as const,
      color: '#92400e',
    })),

    // Start corridor walls (x = -1 and x = 1, z = -4 to -1)
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-start-left-${i}`,
      position: [-1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-start-right-${i}`,
      position: [1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),

    // Left branch walls
    { id: 'wall-left-top-0', position: [-2, 0.5, -1], type: 'static', color: '#d97706' },
    { id: 'wall-left-top-2', position: [-4, 0.5, -1], type: 'static', color: '#d97706' },
    { id: 'wall-left-top-3', position: [-4, 0.5, 0], type: 'static', color: '#d97706' },
    // Bottom wall of left corridor (z = 1, x = -1 to -2)
    ...Array.from({ length: 2 }, (_, i) => ({
      id: `wall-left-bottom-${i}`,
      position: [-i - 1, 0.5, 1] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    // Outer wall along +Z (x = -4, z = 1 and 3; z = 2 is golden guardrail decoy)
    ...[0, 2].map((i) => ({
      id: `wall-left-out-${i}`,
      position: [-4, 0.5, i + 1] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    // Inner wall along +Z (x = -2, z = 2 to 3)
    ...Array.from({ length: 2 }, (_, i) => ({
      id: `wall-left-in-${i}`,
      position: [-2, 0.5, i + 2] as [number, number, number],
      type: 'static' as const,
      color: '#d97706',
    })),
    // End wall behind finish (x = -3, z = 4)
    { id: 'wall-finish-end', position: [-3, 0.5, 4], type: 'static', color: '#d97706' },

    // Mirror right wing walls (scenic puzzle symmetry)
    { id: 'wall-right-top-0', position: [2, 0.5, -1], type: 'static', color: '#b45309' },
    { id: 'wall-right-top-1', position: [3, 0.5, -1], type: 'static', color: '#b45309' },
    { id: 'wall-right-bottom-0', position: [1, 0.5, 1], type: 'static', color: '#b45309' },
    { id: 'wall-right-bottom-1', position: [2, 0.5, 1], type: 'static', color: '#b45309' },
    { id: 'wall-right-out-0', position: [4, 0.5, 0], type: 'static', color: '#b45309' },
    { id: 'wall-right-out-1', position: [4, 0.5, 1], type: 'static', color: '#b45309' },
    { id: 'wall-right-out-3', position: [4, 0.5, 3], type: 'static', color: '#b45309' },
    { id: 'wall-right-in-0', position: [2, 0.5, 2], type: 'static', color: '#b45309' },
    { id: 'wall-right-in-1', position: [2, 0.5, 3], type: 'static', color: '#b45309' },

    // Archway pillars
    { id: 'pillar-start-l', position: [-1, 1.5, -2], type: 'static', color: '#d97706' },
    { id: 'pillar-start-r', position: [1, 1.5, -2], type: 'static', color: '#d97706' },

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

    // === ESSENTIAL PATH OBSTACLES (3 required removals) ===
    { id: 'removable-0', position: [0, 0.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [-2, 0.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [-3, 0.5, 2], type: 'removable', color: '#FFD700' },

    // === OPTIONAL / DECOY PUZZLE BLOCKS (7 decoys — leave alone for 3 stars!) ===
    // Upper arch decoys above true path
    { id: 'removable-arch-start', position: [0, 1.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-arch-left', position: [-3, 1.5, 2], type: 'removable', color: '#FFD700' },
    // Guardrail decoys on left wing
    { id: 'removable-decoy-left-wall', position: [-4, 0.5, 2], type: 'removable', color: '#FFD700' },
    // Right decoy wing blocks (ball never enters right wing!)
    { id: 'removable-trap-right-1', position: [2, 0.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-trap-right-2', position: [3, 0.5, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-trap-right-3', position: [3, 0.5, 2], type: 'removable', color: '#FFD700' },
    { id: 'removable-trap-right-wall', position: [4, 0.5, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level3;
