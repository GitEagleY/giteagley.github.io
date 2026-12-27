import type { LevelData } from './types';

/**
 * Level 13 — "Magma Switchyard" (volcanic)
 * Multi-tier volcanic switchyard (y=1.0 -> -X ramp -> y=0.5) wrapping around a central magma
 * column, with a removable golden deflector ('decoy-deflector') guarding against an always-on
 * zapper trap, a red button disabling the finish zapper, and a warp portal to a lower lava island (y=0.0).
 */
const level13: LevelData = {
  id: 13,
  name: 'Magma Switchyard',
  theme: 'volcanic',
  parTime: 18,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  timeLimit: 42,
  description:
    'Descend the volcanic ridge, leave the golden deflector intact to dodge the live zapper, and warp to the lava island!',
  ballStart: [4, 2.5, -4],
  finishPosition: [-5, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // === TIER 1: UPPER VOLCANIC RIDGE (y=1.0) ===
    ...[-4, -3, -2, -1].map((z) => ({
      id: `f-t1-z-${z}`,
      position: [4, 1.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),
    { id: 'f-t1-turn', position: [3, 1.0, -1], type: 'floor', color: '#991b1b' },

    // === RAMP: TIER 1 -> TIER 2 (y=0.75, -X descent) ===
    {
      id: 'ramp-volcanic',
      position: [2, 0.75, -1],
      rotation: [0, 0, Math.PI / 12],
      type: 'floor',
      color: '#b91c1c',
    },

    // === TIER 2: MID SWITCHYARD (y=0.5) ===
    { id: 'f-t2-a', position: [1, 0.5, -1], type: 'floor', color: '#7f1d1d' },
    { id: 'f-t2-corner', position: [0, 0.5, -1], type: 'floor', color: '#7f1d1d' },
    // Zapper trap lane past decoy-deflector (-X continuation)
    { id: 'f-t2-trap-1', position: [-1, 0.5, -1], type: 'floor', color: '#450a0a' },
    { id: 'f-t2-trap-2', position: [-2, 0.5, -1], type: 'floor', color: '#450a0a' },
    { id: 'f-t2-trap-3', position: [-3, 0.5, -1], type: 'floor', color: '#450a0a' },
    // Main switchyard lane (+Z along x=0, then +X to Portal A)
    ...[0, 1, 2, 3].map((z) => ({
      id: `f-t2-z-${z}`,
      position: [0, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#7f1d1d',
    })),
    { id: 'f-t2-p1', position: [1, 0.5, 3], type: 'floor', color: '#7f1d1d' },
    { id: 'f-t2-p2', position: [2, 0.5, 3], type: 'floor', color: '#7f1d1d' },

    // === TIER 3: LOWER LAVA ISLAND (y=0.0, via warp portal) ===
    ...[-3, -4, -5, -6, -7].map((x) => ({
      id: `f-t3-x1-${x}`,
      position: [x, 0.0, 1] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),
    ...[2, 3, 4].map((z) => ({
      id: `f-t3-z-${z}`,
      position: [-7, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),
    ...[-6, -5, -4].map((x) => ({
      id: `f-t3-x2-${x}`,
      position: [x, 0.0, 4] as [number, number, number],
      type: 'floor' as const,
      color: '#7f1d1d',
    })),
    // Fake volcanic spur branch off Tier 3 (x=-4, z=0..-1)
    { id: 'f-decoy-spur-1', position: [-4, 0.0, 0], type: 'floor', color: '#450a0a' },
    { id: 'f-decoy-spur-2', position: [-4, 0.0, -1], type: 'floor', color: '#450a0a' },

    // === TIER 1 WALLS ===
    { id: 'w-t1-back', position: [4, 2.0, -5], type: 'static', color: '#dc2626' },
    ...[-4, -3, -2].map((z) => ({
      id: `w-t1-l-${z}`,
      position: [3, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    ...[-4, -3, -2].map((z) => ({
      id: `w-t1-r-${z}`,
      position: [5, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    { id: 'w-t1-s-3', position: [3, 2.0, 0], type: 'static', color: '#dc2626' },

    // === RAMP SIDE WALLS ===
    { id: 'w-ramp-n', position: [2, 1.75, -2], type: 'static', color: '#b91c1c' },
    { id: 'w-ramp-s', position: [2, 1.75, 0], type: 'static', color: '#b91c1c' },

    // === TIER 2 WALLS (omit [-1,1.5,-1] and [0,1.5,-2] for decoy-deflector) ===
    { id: 'w-t2-n-1', position: [1, 1.5, -2], type: 'static', color: '#dc2626' },
    { id: 'w-t2-s-1', position: [1, 1.5, 0], type: 'static', color: '#dc2626' },
    { id: 'w-t2-trap-n', position: [-1, 1.5, -2], type: 'static', color: '#991b1b' },
    { id: 'w-t2-trap-n2', position: [-2, 1.5, -2], type: 'static', color: '#991b1b' },
    { id: 'w-t2-trap-s', position: [-1, 1.5, 0], type: 'static', color: '#991b1b' },
    { id: 'w-t2-trap-s2', position: [-2, 1.5, 0], type: 'static', color: '#991b1b' },
    { id: 'w-t2-trap-end', position: [-3, 1.5, -1], type: 'static', color: '#991b1b' },
    ...[1, 2].map((z) => ({
      id: `w-t2-l-${z}`,
      position: [-1, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    ...[1, 2].map((z) => ({
      id: `w-t2-r-${z}`,
      position: [1, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    { id: 'w-t2-p-n', position: [2, 1.5, 2], type: 'static', color: '#dc2626' },
    { id: 'w-t2-p-s1', position: [1, 1.5, 4], type: 'static', color: '#dc2626' },
    { id: 'w-t2-p-s2', position: [2, 1.5, 4], type: 'static', color: '#dc2626' },
    { id: 'w-t2-p-end', position: [3, 1.5, 3], type: 'static', color: '#dc2626' },

    // === TIER 3 WALLS ===
    { id: 'w-t3-back', position: [-2, 1.0, 1], type: 'static', color: '#dc2626' },
    ...[-3, -5, -6].map((x) => ({
      id: `w-t3-n-${x}`,
      position: [x, 1.0, 0] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    ...[-3, -4, -5, -6].map((x) => ({
      id: `w-t3-s-${x}`,
      position: [x, 1.0, 2] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    { id: 'w-t3-l-2', position: [-8, 1.0, 2], type: 'static', color: '#dc2626' },
    { id: 'w-t3-l-3', position: [-8, 1.0, 3], type: 'static', color: '#dc2626' },
    { id: 'w-t3-r-3', position: [-6, 1.0, 3], type: 'static', color: '#dc2626' },
    { id: 'w-t3-f-n5', position: [-5, 1.0, 3], type: 'static', color: '#dc2626' },
    { id: 'w-t3-f-n4', position: [-4, 1.0, 3], type: 'static', color: '#dc2626' },
    { id: 'w-t3-f-s6', position: [-6, 1.0, 5], type: 'static', color: '#dc2626' },
    { id: 'w-t3-f-s5', position: [-5, 1.0, 5], type: 'static', color: '#dc2626' },
    { id: 'w-t3-f-s4', position: [-4, 1.0, 5], type: 'static', color: '#dc2626' },
    { id: 'w-t3-f-end', position: [-3, 1.0, 4], type: 'static', color: '#dc2626' },
    // Dead-end wall for fake volcanic spur
    { id: 'w-decoy-spur-end', position: [-4, 1.0, -1], type: 'static', color: '#7f1d1d' },

    // === CENTRAL MAGMA COLUMN & SUPPORT PILLARS ===
    { id: 'magma-col-0', position: [2, 0.5, 1], type: 'static', color: '#450a0a' },
    { id: 'magma-col-1', position: [2, 1.5, 1], type: 'static', color: '#ea580c' },
    { id: 'magma-col-2', position: [2, 2.5, 1], type: 'static', color: '#f97316' },
    { id: 'magma-col-3', position: [2, 3.5, 1], type: 'static', color: '#450a0a' },
    { id: 'pillar-t1-a', position: [4, 0.0, -4], type: 'static', color: '#450a0a' },
    { id: 'pillar-t1-b', position: [4, 0.0, -1], type: 'static', color: '#450a0a' },
    { id: 'pillar-t2-a', position: [0, -0.5, -1], type: 'static', color: '#450a0a' },
    { id: 'pillar-t2-b', position: [0, -0.5, 3], type: 'static', color: '#450a0a' },
    { id: 'pillar-t2-c', position: [2, -0.5, 3], type: 'static', color: '#450a0a' },

    // === GOLDEN DEFLECTOR DECOY GUARDING ALWAYS-ON ZAPPER TRAP ===
    // Intact: reflects -X -> +Z at (0, -1). Removed: ball hits zapper-trap at (-2, 1.0, -1)!
    {
      id: 'decoy-deflector',
      position: [-0.325, 1.5, -1.325],
      rotation: [0, Math.PI / 4, 0],
      type: 'removable',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#FFD700',
    },
    { id: 'zapper-trap', position: [-2, 1.0, -1], type: 'zapper' },

    // === RED BUTTON, PAIRED PORTALS & FINISH ZAPPER ===
    { id: 'btn-magma', position: [0, 1.0, 2], type: 'button', buttonId: 'btn-13' },
    {
      id: 'portal-a',
      position: [2, 1.0, 3],
      type: 'portal',
      portalId: 'A',
      targetPortalId: 'B',
      exitDirection: [-1, 0, 0],
      portalColor: '#f97316',
    },
    {
      id: 'portal-b',
      position: [-3, 0.5, 1],
      type: 'portal',
      portalId: 'B',
      targetPortalId: 'A',
      exitDirection: [-1, 0, 0],
      portalColor: '#f97316',
    },
    { id: 'zapper-finish', position: [-6, 0.5, 4], type: 'zapper', controlledBy: 'btn-13' },

    // === 4 STATIC 90° DEFLECTORS ===
    // Tier 1: +Z -> -X at (4, -1)
    {
      id: 'bounce-1',
      position: [4.325, 2.0, -0.675],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 2: +Z -> +X at (0, 3)
    {
      id: 'bounce-2',
      position: [-0.325, 1.5, 3.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 3: -X -> +Z at (-7, 1)
    {
      id: 'bounce-3',
      position: [-7.325, 1.0, 0.675],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 3: +Z -> +X at (-7, 4)
    {
      id: 'bounce-4',
      position: [-7.325, 1.0, 4.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // === ESSENTIAL GOLDEN GATES (3) ===
    { id: 'removable-0', position: [4, 2.0, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [0, 1.5, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [-5, 1.0, 1], type: 'removable', color: '#FFD700' },

    // === ADDITIONAL REAL DECOY (false volcanic spur) ===
    { id: 'decoy-spur', position: [-4, 1.0, 0], type: 'removable', color: '#FFD700' },
  ],
};

export default level13;
