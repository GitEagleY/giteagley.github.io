import type { LevelData } from './types';

const level2: LevelData = {
  id: 2,
  name: 'First Bend',
  theme: 'meadow',
  parTime: 8,
  optimalRemovals: 2,
  timeLimit: 25,
  description: 'Navigate the 90-degree corner — avoid decoy blocks!',
  ballStart: [0, 1.5, -4],
  finishPosition: [4, 0.5, 0],
  launchDirection: [0, 0, 1],
  blocks: [
    // Floor along Z (from z = -4 to 0)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-z-${i}`,
      position: [0, 0, i - 4] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Floor under corner bumper
    { id: 'floor-corner', position: [0, 0, 1], type: 'floor', color: '#3a8c3a' },
    // Floor along X (from x = 1 to 4)
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `floor-x-${i}`,
      position: [i + 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),

    // Left outer wall along Z (x = -1, excluding z = -1 where decoy sits)
    ...[0, 1, 2, 4, 5].map((i) => ({
      id: `wall-z-left-${i}`,
      position: [-1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Right wall along Z (x = 1, z = -4 to -1) — z=0 is left open for the turn!
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-z-right-${i}`,
      position: [1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Top wall along X (z = -1, excluding x = 3 where decoy sits)
    ...[0, 2].map((i) => ({
      id: `wall-x-top-${i}`,
      position: [i + 2, 0.5, -1] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Bottom wall along X (z = 1, x = 1 to 4)
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-x-bottom-${i}`,
      position: [i + 1, 0.5, 1] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // End wall stopping the ball at finish
    { id: 'wall-x-end', position: [5, 0.5, 0], type: 'static', color: '#5a9c5a' },
    // 45-degree corner bumper to reflect (0, 0, 1) into (1, 0, 0)
    {
      id: 'bounce-corner',
      position: [0, 0.5, 0.6],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      color: '#4ade80',
    },

    // Essential obstacles (must remove these 2)
    { id: 'removable-0', position: [0, 0.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [2, 0.5, 0], type: 'removable', color: '#FFD700' },

    // Optional / Decoy puzzle blocks (leave them alone for 3 stars!)
    { id: 'removable-decoy-1', position: [3, 0.5, -1], type: 'removable', color: '#FFD700' },
    { id: 'removable-decoy-2', position: [-1, 0.5, -1], type: 'removable', color: '#FFD700' },
  ],
};

export default level2;
