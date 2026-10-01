import type { LevelData } from './types';

const level2: LevelData = {
  id: 2,
  name: 'First Bend',
  theme: 'meadow',
  parTime: 8,
  optimalRemovals: 2,
  timeLimit: 25,
  description: 'Read the 45° corner deflector — ignore the false branches and upper arches!',
  ballStart: [0, 1.5, -4],
  finishPosition: [4, 0.5, 0],
  launchDirection: [0, 0, 1],
  blocks: [
    // Main entry floor along Z (x = 0, z = -4 to 1)
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `floor-z-${i}`,
      position: [0, 0, i - 4] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // True right turn floor along +X (x = 1 to 4, z = 0)
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `floor-x-right-${i}`,
      position: [i + 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // False left branch floor along -X (x = -1 to -3, z = 0)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-x-left-${i}`,
      position: [-i - 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#2f7330',
    })),
    // False forward continuation behind bumper (x = 0, z = 2 to 4)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-z-forward-${i}`,
      position: [0, 0, i + 2] as [number, number, number],
      type: 'floor' as const,
      color: '#2f7330',
    })),

    // Left wall along entry Z (x = -1, z = -4 to -1; excluding z = -2 where decoy guardrail sits)
    ...[0, 1, 3].map((i) => ({
      id: `wall-z-left-${i}`,
      position: [-1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    // Right wall along entry Z (x = 1, z = -4 to -1)
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-z-right-${i}`,
      position: [1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),

    // Top wall along true +X corridor (z = -1, x = 2 and 4; x = 3 is golden guardrail)
    { id: 'wall-x-top-0', position: [2, 0.5, -1], type: 'static', color: '#5a9c5a' },
    { id: 'wall-x-top-2', position: [4, 0.5, -1], type: 'static', color: '#5a9c5a' },

    // Bottom wall along true +X corridor (z = 1, x = 1, 2, 4; x = 3 is golden guardrail)
    { id: 'wall-x-bottom-0', position: [1, 0.5, 1], type: 'static', color: '#5a9c5a' },
    { id: 'wall-x-bottom-1', position: [2, 0.5, 1], type: 'static', color: '#5a9c5a' },
    { id: 'wall-x-bottom-3', position: [4, 0.5, 1], type: 'static', color: '#5a9c5a' },

    // End wall stopping the ball at finish
    { id: 'wall-x-end', position: [5, 0.5, 0], type: 'static', color: '#5a9c5a' },

    // Walls framing the false left branch (z = -1 and z = 1, x = -2 to -3)
    { id: 'wall-false-left-top-1', position: [-2, 0.5, -1], type: 'static', color: '#488248' },
    { id: 'wall-false-left-top-2', position: [-3, 0.5, -1], type: 'static', color: '#488248' },
    { id: 'wall-false-left-bot-1', position: [-1, 0.5, 1], type: 'static', color: '#488248' },
    { id: 'wall-false-left-bot-2', position: [-2, 0.5, 1], type: 'static', color: '#488248' },
    { id: 'wall-false-left-bot-3', position: [-3, 0.5, 1], type: 'static', color: '#488248' },

    // Walls framing the false forward branch (x = -1 and x = 1, z = 2 to 4)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `wall-false-fwd-left-${i}`,
      position: [-1, 0.5, i + 2] as [number, number, number],
      type: 'static' as const,
      color: '#488248',
    })),
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `wall-false-fwd-right-${i}`,
      position: [1, 0.5, i + 2] as [number, number, number],
      type: 'static' as const,
      color: '#488248',
    })),

    // Archway pillars on entry & exit corridors
    { id: 'pillar-entry-l', position: [-1, 1.5, -2], type: 'static', color: '#5a9c5a' },
    { id: 'pillar-entry-r', position: [1, 1.5, -2], type: 'static', color: '#5a9c5a' },
    { id: 'pillar-exit-t', position: [2, 1.5, -1], type: 'static', color: '#5a9c5a' },
    { id: 'pillar-exit-b', position: [2, 1.5, 1], type: 'static', color: '#5a9c5a' },

    // 45-degree corner bumper reflecting (0, 0, 1) -> (1, 0, 0)
    {
      id: 'bounce-corner',
      position: [0, 0.5, 0.6],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      color: '#4ade80',
    },

    // === ESSENTIAL OBSTACLES (must remove only these 2!) ===
    { id: 'removable-0', position: [0, 0.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [2, 0.5, 0], type: 'removable', color: '#FFD700' },

    // === OPTIONAL / DECOY PUZZLE BLOCKS (7 decoys — leave them alone for 3 stars!) ===
    // Upper arch decoys above the two true gates
    { id: 'removable-arch-0', position: [0, 1.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-arch-1', position: [2, 1.5, 0], type: 'removable', color: '#FFD700' },
    // Guardrail wall blocks along entry & exit corridors
    { id: 'removable-guard-1', position: [-1, 0.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-guard-2', position: [3, 0.5, -1], type: 'removable', color: '#FFD700' },
    { id: 'removable-guard-3', position: [3, 0.5, 1], type: 'removable', color: '#FFD700' },
    // False left & forward corridor blockers
    { id: 'removable-false-left', position: [-2, 0.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-false-fwd', position: [0, 0.5, 3], type: 'removable', color: '#FFD700' },
  ],
};

export default level2;
