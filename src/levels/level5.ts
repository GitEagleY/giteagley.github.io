import type { LevelData } from './types';

const level5: LevelData = {
  id: 5,
  name: 'The Gauntlet',
  theme: 'volcanic',
  parTime: 14,
  optimalRemovals: 5,
  timeLimit: 30,
  description: 'Three 45° volcanic deflectors and false shortcuts — only 5 blocks truly block the path!',
  ballStart: [0, 1.5, -4],
  finishPosition: [1, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Segment 1 Floor (z = -4 to 0, x = 0)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-1-${i}`,
      position: [0, 0, i - 4] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),
    // Floor under Turn 1 bumper
    { id: 'floor-t1', position: [0, 0, 1], type: 'floor', color: '#991b1b' },

    // Segment 2 Floor (x = 1 to 3, z = 0)
    ...Array.from({ length: 3 }, (_, i) => ({
      id: `floor-2-${i}`,
      position: [i + 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),
    // Floor under Turn 2 bumper
    { id: 'floor-t2', position: [4, 0, 0], type: 'floor', color: '#991b1b' },

    // Segment 3 Floor (z = 1 to 4, x = 3)
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `floor-3-${i}`,
      position: [3, 0, i + 1] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),
    // Floor under Turn 3 bumper
    { id: 'floor-t3', position: [3, 0, 5], type: 'floor', color: '#991b1b' },

    // Segment 4 Floor (x = 1 to 2, z = 4)
    ...Array.from({ length: 2 }, (_, i) => ({
      id: `floor-4-${i}`,
      position: [2 - i, 0, 4] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),

    // False inner shortcut bridge floor (x = 1, z = 2 to 3) & left decoy spur (x = -2 to -3, z = 0)
    { id: 'floor-shortcut-1', position: [1, 0, 2], type: 'floor', color: '#7f1d1d' },
    { id: 'floor-shortcut-2', position: [1, 0, 3], type: 'floor', color: '#7f1d1d' },
    { id: 'floor-spur-1', position: [-2, 0, 0], type: 'floor', color: '#7f1d1d' },
    { id: 'floor-spur-2', position: [-3, 0, 0], type: 'floor', color: '#7f1d1d' },

    // Segment 1 Walls
    // Left outer wall (x = -1, z = -4 to 1)
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `wall-z1-left-${i}`,
      position: [-1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    // Right wall (x = 1, z = -4 to -1)
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `wall-z1-right-${i}`,
      position: [1, 0.5, i - 4] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),

    // Segment 2 Walls
    // Top wall (z = -1, x = 2 and 4; x = 3 is decoy removable-decoy-1)
    { id: 'wall-x1-top-0', position: [2, 0.5, -1], type: 'static', color: '#dc2626' },
    { id: 'wall-x1-top-2', position: [4, 0.5, -1], type: 'static', color: '#dc2626' },
    // Bottom wall (z = 1, x = 2; x = 1 is decoy removable-decoy-2)
    { id: 'wall-x1-bottom-1', position: [2, 0.5, 1], type: 'static', color: '#dc2626' },

    // Segment 3 Walls
    // Left wall (x = 2, z = 2 to 3)
    ...Array.from({ length: 2 }, (_, i) => ({
      id: `wall-z2-left-${i}`,
      position: [2, 0.5, i + 2] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    // Right outer wall (x = 4, z = 1, 2, 4, 5; z = 3 is decoy removable-decoy-3)
    { id: 'wall-z2-right-0', position: [4, 0.5, 1], type: 'static', color: '#dc2626' },
    { id: 'wall-z2-right-1', position: [4, 0.5, 2], type: 'static', color: '#dc2626' },
    { id: 'wall-z2-right-3', position: [4, 0.5, 4], type: 'static', color: '#dc2626' },
    { id: 'wall-z2-right-4', position: [4, 0.5, 5], type: 'static', color: '#dc2626' },

    // Segment 4 Walls
    // Wall behind finish (x = 0, z = 4)
    { id: 'wall-stop', position: [0, 0.5, 4], type: 'static', color: '#dc2626' },
    // Wall below final corridor (z = 5, x = 1 to 2)
    { id: 'wall-x2-bottom-0', position: [1, 0.5, 5], type: 'static', color: '#dc2626' },
    { id: 'wall-x2-bottom-1', position: [2, 0.5, 5], type: 'static', color: '#dc2626' },

    // Archway pillars
    { id: 'pillar-s1-l', position: [-1, 1.5, -3], type: 'static', color: '#dc2626' },
    { id: 'pillar-s1-r', position: [1, 1.5, -3], type: 'static', color: '#dc2626' },
    { id: 'pillar-s3-l', position: [2, 1.5, 2], type: 'static', color: '#dc2626' },
    { id: 'pillar-s3-r', position: [4, 1.5, 2], type: 'static', color: '#dc2626' },

    // Corner Turn Bumpers
    // Turn 1: reflects (0, 0, 1) -> (1, 0, 0)
    {
      id: 'bounce-1',
      position: [0, 0.5, 0.6],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      color: '#4ade80',
    },
    // Turn 2: reflects (1, 0, 0) -> (0, 0, 1)
    {
      id: 'bounce-2',
      position: [3.6, 0.5, 0],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      color: '#4ade80',
    },
    // Turn 3: reflects (0, 0, 1) -> (-1, 0, 0)
    {
      id: 'bounce-3',
      position: [3, 0.5, 4.6],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      color: '#4ade80',
    },

    // === ESSENTIAL PATH OBSTACLES (5 required removals) ===
    { id: 'removable-0', position: [0, 0.5, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [0, 0.5, -1], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [2, 0.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-3', position: [3, 0.5, 2], type: 'removable', color: '#FFD700' },
    { id: 'removable-4', position: [2, 0.5, 4], type: 'removable', color: '#FFD700' },

    // === OPTIONAL / DECOY PUZZLE BLOCKS (7 decoys — leave alone for 3 stars!) ===
    // Guardrail traps along walls
    { id: 'removable-decoy-1', position: [3, 0.5, -1], type: 'removable', color: '#FFD700' },
    { id: 'removable-decoy-2', position: [1, 0.5, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-decoy-3', position: [4, 0.5, 3], type: 'removable', color: '#FFD700' },
    // False inner shortcut & left spur blockers
    { id: 'removable-shortcut-1', position: [1, 0.5, 2], type: 'removable', color: '#FFD700' },
    { id: 'removable-shortcut-2', position: [1, 0.5, 3], type: 'removable', color: '#FFD700' },
    { id: 'removable-spur-left', position: [-2, 0.5, 0], type: 'removable', color: '#FFD700' },
    // Upper arch decoy blocks
    { id: 'removable-arch-s1', position: [0, 1.5, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-arch-s3', position: [3, 1.5, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level5;
