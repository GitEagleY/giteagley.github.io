import type { LevelData } from './types';

/**
 * Level 12 — "Glacier Express" (snowy)
 * Three-tier alpine glacier diorama (y=1.0 -> ramp -> y=0.5 -> +X booster ski-jump -> y=0.0):
 * upper terrace slalom, mid-tier red button + ski-jump over an icy chasm, sliding copper gate,
 * and final S-turn on the lower glacier island with real frozen dead-end decoys.
 */
const level12: LevelData = {
  id: 12,
  name: 'Glacier Express',
  theme: 'snowy',
  parTime: 16,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  timeLimit: 40,
  description:
    'Descend the snowy tiers, hit the red button before the +X ski-jump, and carve the S-turn to the goal!',
  ballStart: [-5, 2.5, -4],
  finishPosition: [5, 0.5, 4],
  launchDirection: [1, 0, 0],
  blocks: [
    // === TIER 1: UPPER GLACIER TERRACE (y=1.0) ===
    ...[-5, -4, -3, -2, -1].map((x) => ({
      id: `f-t1-x-${x}`,
      position: [x, 1.0, -4] as [number, number, number],
      type: 'floor' as const,
      color: '#e0f2fe',
    })),
    { id: 'f-t1-turn', position: [-1, 1.0, -3], type: 'floor', color: '#e0f2fe' },
    // Fake frozen chute branch off Tier 1 (x=-4, z=-5..-6)
    { id: 'f-decoy1-a', position: [-4, 1.0, -5], type: 'floor', color: '#bae6fd' },
    { id: 'f-decoy1-b', position: [-4, 1.0, -6], type: 'floor', color: '#bae6fd' },

    // === RAMP: TIER 1 -> TIER 2 (y=0.75, +Z descent) ===
    {
      id: 'ramp-t1-t2',
      position: [-1, 0.75, -2],
      rotation: [Math.PI / 12, 0, 0],
      type: 'floor',
      color: '#7dd3fc',
    },

    // === TIER 2: MID LAUNCHPAD (y=0.5) ===
    { id: 'f-t2-a', position: [-1, 0.5, -1], type: 'floor', color: '#bae6fd' },
    ...[-1, 0, 1, 2].map((x) => ({
      id: `f-t2-x-${x}`,
      position: [x, 0.5, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#bae6fd',
    })),

    // === TIER 3: LOWER GLACIER ISLAND (y=0.0, after 2-tile icy chasm x=3..4) ===
    ...[5, 6, 7, 8].map((x) => ({
      id: `f-t3-land-${x}`,
      position: [x, 0.0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#7dd3fc',
    })),
    { id: 'f-t3-gate-1', position: [8, 0.0, 1], type: 'floor', color: '#7dd3fc' },
    ...[5, 6, 7, 8].map((x) => ({
      id: `f-t3-s-${x}`,
      position: [x, 0.0, 2] as [number, number, number],
      type: 'floor' as const,
      color: '#38bdf8',
    })),
    { id: 'f-t3-end-3', position: [5, 0.0, 3], type: 'floor', color: '#38bdf8' },
    { id: 'f-t3-end-4', position: [5, 0.0, 4], type: 'floor', color: '#38bdf8' },
    // Fake frozen alcove branch off Tier 3 (x=7, z=3..4)
    { id: 'f-decoy2-a', position: [7, 0.0, 3], type: 'floor', color: '#0284c7' },
    { id: 'f-decoy2-b', position: [7, 0.0, 4], type: 'floor', color: '#0284c7' },

    // === TIER 1 WALLS ===
    { id: 'w-t1-back', position: [-6, 2.0, -4], type: 'static', color: '#e0f2fe' },
    ...[-5, -3, -2].map((x) => ({
      id: `w-t1-n-${x}`,
      position: [x, 2.0, -5] as [number, number, number],
      type: 'static' as const,
      color: '#e0f2fe',
    })),
    ...[-5, -4, -3, -2].map((x) => ({
      id: `w-t1-s-${x}`,
      position: [x, 2.0, -3] as [number, number, number],
      type: 'static' as const,
      color: '#e0f2fe',
    })),
    { id: 'w-t1-e-3', position: [0, 2.0, -3], type: 'static', color: '#e0f2fe' },
    // Dead-end walls for fake chute 1
    { id: 'w-decoy1-end', position: [-4, 2.0, -6], type: 'static', color: '#bae6fd' },

    // === RAMP SIDE WALLS ===
    { id: 'w-ramp-l', position: [-2, 1.75, -2], type: 'static', color: '#bae6fd' },
    { id: 'w-ramp-r', position: [0, 1.75, -2], type: 'static', color: '#bae6fd' },

    // === TIER 2 WALLS ===
    { id: 'w-t2-l-1', position: [-2, 1.5, -1], type: 'static', color: '#bae6fd' },
    ...[0, 1, 2].map((x) => ({
      id: `w-t2-n-${x}`,
      position: [x, 1.5, -1] as [number, number, number],
      type: 'static' as const,
      color: '#bae6fd',
    })),
    ...[0, 1, 2].map((x) => ({
      id: `w-t2-s-${x}`,
      position: [x, 1.5, 1] as [number, number, number],
      type: 'static' as const,
      color: '#bae6fd',
    })),

    // === TIER 3 WALLS ===
    ...[5, 6, 7].map((x) => ({
      id: `w-t3-n-${x}`,
      position: [x, 1.0, -1] as [number, number, number],
      type: 'static' as const,
      color: '#7dd3fc',
    })),
    ...[6, 7].map((x) => ({
      id: `w-t3-mid-${x}`,
      position: [x, 1.0, 1] as [number, number, number],
      type: 'static' as const,
      color: '#7dd3fc',
    })),
    { id: 'w-t3-e-1', position: [9, 1.0, 1], type: 'static', color: '#7dd3fc' },
    { id: 'w-t3-s-6', position: [6, 1.0, 3], type: 'static', color: '#38bdf8' },
    { id: 'w-t3-l-3', position: [4, 1.0, 3], type: 'static', color: '#38bdf8' },
    { id: 'w-t3-l-4', position: [4, 1.0, 4], type: 'static', color: '#38bdf8' },
    { id: 'w-t3-r-4', position: [6, 1.0, 4], type: 'static', color: '#38bdf8' },
    { id: 'w-t3-end', position: [5, 1.0, 5], type: 'static', color: '#38bdf8' },
    // Dead-end wall for fake glacier alcove 2
    { id: 'w-decoy2-end', position: [7, 1.0, 4], type: 'static', color: '#0284c7' },

    // === ARCHITECTURAL SUPPORT PILLARS & ICE ARCH ===
    { id: 'pillar-t1-a', position: [-5, 0.0, -4], type: 'static', color: '#0369a1' },
    { id: 'pillar-t1-b', position: [-1, 0.0, -4], type: 'static', color: '#0369a1' },
    { id: 'pillar-t2-a', position: [-1, -0.5, 0], type: 'static', color: '#0369a1' },
    { id: 'pillar-t2-b', position: [2, -0.5, 0], type: 'static', color: '#0369a1' },
    // Ice arch framing the Tier 2 ski-jump approach at x=0
    { id: 'arch-n', position: [0, 2.5, -1], type: 'static', color: '#e0f2fe' },
    { id: 'arch-s', position: [0, 2.5, 1], type: 'static', color: '#e0f2fe' },
    { id: 'arch-top-n', position: [0, 3.5, -1], type: 'static', color: '#bae6fd' },
    { id: 'arch-top-c', position: [0, 3.5, 0], type: 'static', color: '#bae6fd' },
    { id: 'arch-top-s', position: [0, 3.5, 1], type: 'static', color: '#bae6fd' },

    // === MECHANICS: BUTTON, BOOSTER SKI-JUMP & COPPER GATE ===
    { id: 'btn-glacier', position: [0, 1.0, 0], type: 'button', buttonId: 'btn-12' },
    {
      id: 'booster-glacier',
      position: [2, 1.0, 0],
      type: 'booster',
      boostDirection: [1, 0, 0],
      boostSpeed: 7.0,
      boostUp: 2.1,
    },
    {
      id: 'gate-glacier',
      position: [8, 1.0, 1],
      type: 'gate',
      controlledBy: 'btn-12',
      color: '#c27849',
    },

    // === 5 CRISP 90° DEFLECTORS ===
    // Tier 1: +X -> +Z at (-1, -4)
    {
      id: 'bounce-1',
      position: [-0.675, 2.0, -4.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 2: +Z -> +X at (-1, 0)
    {
      id: 'bounce-2',
      position: [-1.325, 1.5, 0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 3: +X -> +Z at (8, 0)
    {
      id: 'bounce-3',
      position: [8.325, 1.0, -0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 3: +Z -> -X at (8, 2)
    {
      id: 'bounce-4',
      position: [8.325, 1.0, 2.325],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 3: -X -> +Z at (5, 2)
    {
      id: 'bounce-5',
      position: [4.675, 1.0, 1.675],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // === ESSENTIAL GOLDEN GATES (3) ===
    { id: 'removable-0', position: [-3, 2.0, -4], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [1, 1.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [6, 1.0, 2], type: 'removable', color: '#FFD700' },

    // === REAL BRANCHING DECOYS (2 — fake frozen chute & false glacier gate) ===
    { id: 'decoy-chute', position: [-4, 2.0, -5], type: 'removable', color: '#FFD700' },
    { id: 'decoy-alcove', position: [7, 1.0, 3], type: 'removable', color: '#FFD700' },
  ],
};

export default level12;
