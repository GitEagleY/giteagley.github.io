import type { LevelData } from './types';

const level4: LevelData = {
  id: 4,
  name: 'Up & Over',
  theme: 'snowy',
  parTime: 8,
  optimalRemovals: 3,
  timeLimit: 25,
  description: 'Climb the icy ridge — clear only the lower gate blocks and keep the guardrails intact!',
  ballStart: [0, 1.5, -4],
  finishPosition: [0, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Approach floors at base level (y = 0)
    { id: 'floor-0', position: [0, 0, -4], type: 'floor', color: '#38bdf8' },
    { id: 'floor-1', position: [0, 0, -3], type: 'floor', color: '#38bdf8' },

    // Gentle upward slope to crest (15 degrees)
    { id: 'ramp-up', position: [0, 0.25, -2], rotation: [-Math.PI / 12, 0, 0], type: 'floor', color: '#7dd3fc' },

    // Plateau crest floors (y = 0.5)
    { id: 'floor-crest-1', position: [0, 0.5, -1], type: 'floor', color: '#bae6fd' },
    { id: 'floor-crest-2', position: [0, 0.5, 0], type: 'floor', color: '#bae6fd' },
    { id: 'floor-crest-3', position: [0, 0.5, 1], type: 'floor', color: '#bae6fd' },

    // Gentle downward slope to base (15 degrees)
    { id: 'ramp-down', position: [0, 0.25, 2], rotation: [Math.PI / 12, 0, 0], type: 'floor', color: '#7dd3fc' },

    // Finish runway floors (y = 0)
    { id: 'floor-runway-1', position: [0, 0, 3], type: 'floor', color: '#38bdf8' },
    { id: 'floor-runway-2', position: [0, 0, 4], type: 'floor', color: '#38bdf8' },

    // Flanking left & right snowy terraces (x = -2 and x = 2, z = -2 to 2)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-terrace-left-${i}`,
      position: [-2, 0, i - 2] as [number, number, number],
      type: 'floor' as const,
      color: '#0284c7',
    })),
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-terrace-right-${i}`,
      position: [2, 0, i - 2] as [number, number, number],
      type: 'floor' as const,
      color: '#0284c7',
    })),

    // Left walls along the main course (excluding i = 4 [z = 0] where decoy block sits)
    ...[0, 1, 2, 3, 5, 6, 7, 8].map((i) => ({
      id: `wall-left-${i}`,
      position: [-1, (i >= 2 && i <= 6) ? 1.2 : 0.6, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#e0f2fe',
    })),
    // Right walls along the main course (excluding i = 4 [z = 0] where decoy block sits)
    ...[0, 1, 2, 3, 5, 6, 7, 8].map((i) => ({
      id: `wall-right-${i}`,
      position: [1, (i >= 2 && i <= 6) ? 1.2 : 0.6, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#e0f2fe',
    })),

    // Outer terrace walls (x = -3 and x = 3, z = -2 to 2)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-outer-left-${i}`,
      position: [-3, 0.6, i - 2] as [number, number, number],
      type: 'static' as const,
      color: '#7dd3fc',
    })),
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-outer-right-${i}`,
      position: [3, 0.6, i - 2] as [number, number, number],
      type: 'static' as const,
      color: '#7dd3fc',
    })),

    // End wall stopping the ball after finish
    { id: 'wall-end', position: [0, 0.6, 5], type: 'static', color: '#e0f2fe' },

    // === ESSENTIAL PATH OBSTACLES (3 required removals) ===
    { id: 'removable-0', position: [0, 0.5, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [0, 1.0, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [0, 0.5, 3], type: 'removable', color: '#FFD700' },

    // === OPTIONAL / DECOY PUZZLE BLOCKS (7 decoys — leave alone for 3 stars!) ===
    // Stacked upper arch blocks above the 3 true blockers (ball rolls underneath them!)
    { id: 'removable-arch-0', position: [0, 1.5, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-arch-1', position: [0, 2.0, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-arch-2', position: [0, 1.5, 3], type: 'removable', color: '#FFD700' },
    // Guardrail puzzle blocks on the ridge crest
    { id: 'removable-decoy-left', position: [-1, 1.2, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-decoy-right', position: [1, 1.2, 0], type: 'removable', color: '#FFD700' },
    // Side terrace decoy blocks
    { id: 'removable-terrace-left', position: [-2, 0.6, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-terrace-right', position: [2, 0.6, 0], type: 'removable', color: '#FFD700' },
  ],
};

export default level4;
