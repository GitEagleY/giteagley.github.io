import type { LevelData } from './types';

const level4: LevelData = {
  id: 4,
  name: 'Up & Over',
  theme: 'snowy',
  parTime: 16,
  optimalRemovals: 4,
  timeLimit: 40,
  description: 'Glide over the snowy rise',
  ballStart: [0, 1.5, -4],
  finishPosition: [0, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Approach floors at base level (y = 0)
    { id: 'floor-0', position: [0, 0, -4], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-1', position: [0, 0, -3], type: 'floor', color: '#3a8c3a' },

    // Gentle upward slope to crest (15 degrees)
    { id: 'ramp-up', position: [0, 0.25, -2], rotation: [-Math.PI / 12, 0, 0], type: 'floor', color: '#3a8c3a' },

    // Plateau crest floors (y = 0.5)
    { id: 'floor-crest-1', position: [0, 0.5, -1], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-crest-2', position: [0, 0.5, 0], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-crest-3', position: [0, 0.5, 1], type: 'floor', color: '#3a8c3a' },

    // Gentle downward slope to base (15 degrees)
    { id: 'ramp-down', position: [0, 0.25, 2], rotation: [Math.PI / 12, 0, 0], type: 'floor', color: '#3a8c3a' },

    // Finish runway floors (y = 0)
    { id: 'floor-runway-1', position: [0, 0, 3], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-runway-2', position: [0, 0, 4], type: 'floor', color: '#3a8c3a' },

    // Left walls along the entire course
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `wall-left-${i}`,
      position: [-1, (i >= 2 && i <= 6) ? 1.2 : 0.6, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Right walls along the entire course
    ...Array.from({ length: 9 }, (_, i) => ({
      id: `wall-right-${i}`,
      position: [1, (i >= 2 && i <= 6) ? 1.2 : 0.6, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // End wall stopping the ball after finish
    { id: 'wall-end', position: [0, 0.6, 5], type: 'static', color: '#5a9c5a' },

    // Removable blocks
    { id: 'removable-0', position: [0, 0.5, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [0, 1.0, -1], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [0, 1.0, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-3', position: [0, 0.5, 3], type: 'removable', color: '#FFD700' },
  ],
};

export default level4;
