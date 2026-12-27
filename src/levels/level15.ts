import type { LevelData } from './types';

/**
 * Level 15 — "Grand Diorama" (factory grand finale)
 * Three-island factory diorama at 3 distinct heights (y=1.5, y=0.5, y=0.0) combining EVERY mechanic:
 * Removable Golden Deflector Decoy + Always-On Zapper Trap + Floor Button + Booster Jump +
 * Paired Portals + Button-Disabled Zapper + Kinematic Mover + Sliding Gate + Open-Alcove Rotor +
 * Pushable Crate + Architectural Factory Gantries!
 */
const level15: LevelData = {
  id: 15,
  name: 'Grand Diorama',
  theme: 'factory',
  parTime: 20,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  solutionObstaclesMoving: false,
  timeLimit: 48,
  description:
    'The ultimate Mekorama finale: protect the golden deflector, jump the chasm, warp across, freeze the machines, and smash the crate!',
  ballStart: [-6, 3.0, -5],
  finishPosition: [-2, 0.5, 9],
  launchDirection: [0, 0, 1],
  blocks: [
    // === ISLAND 1: HIGH GANTRY (y=1.5) ===
    ...[-5, -4, -3, -2, -1, 0].map((z) => ({
      id: `f1-z-${z}`,
      position: [-6, 1.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#64748b',
    })),
    ...[-5, -4, -3, -2].map((x) => ({
      id: `f1-x-${x}`,
      position: [x, 1.5, -2] as [number, number, number],
      type: 'floor' as const,
      color: '#64748b',
    })),
    // Fake gantry spur off Island 1 (x=-4, z=-3..-4)
    { id: 'f-decoy1-a', position: [-4, 1.5, -3], type: 'floor', color: '#475569' },
    { id: 'f-decoy1-b', position: [-4, 1.5, -4], type: 'floor', color: '#475569' },

    // === ISLAND 2: MID REFINERY (y=0.5, after 3-tile chasm x=-1..1) ===
    ...[2, 3, 4, 5, 6].map((x) => ({
      id: `f2-x-${x}`,
      position: [x, 0.5, -2] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    ...[-1, 0, 1, 2, 3].map((z) => ({
      id: `f2-z-${z}`,
      position: [6, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),

    // === ISLAND 3: GROUND FOUNDRY (y=0.0, via warp portal) ===
    ...[4, 3, 2, 1, 0, -1, -2].map((x) => ({
      id: `f3-x-${x}`,
      position: [x, 0.0, 7] as [number, number, number],
      type: 'floor' as const,
      color: '#334155',
    })),
    ...[8, 9, 10].map((z) => ({
      id: `f3-z-${z}`,
      position: [-2, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#334155',
    })),
    // Open rotor alcove beside z=7, x=0..1
    { id: 'f-alc-1', position: [0, 0.0, 6], type: 'floor', color: '#1e293b' },
    { id: 'f-alc-2', position: [1, 0.0, 6], type: 'floor', color: '#1e293b' },
    // Fake foundry chute off Island 3 (x=2, z=8..9)
    { id: 'f-decoy2-a', position: [2, 0.0, 8], type: 'floor', color: '#1e293b' },
    { id: 'f-decoy2-b', position: [2, 0.0, 9], type: 'floor', color: '#1e293b' },

    // === ISLAND 1 WALLS (omit [-7,2.5,-2] and [-6,2.5,-1] for decoy-deflector & zapper-trap) ===
    { id: 'w1-back', position: [-6, 2.5, -6], type: 'static', color: '#94a3b8' },
    ...[-5, -4, -3].map((z) => ({
      id: `w1-l-${z}`,
      position: [-7, 2.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#94a3b8',
    })),
    ...[-5, -4, -3].map((z) => ({
      id: `w1-r-${z}`,
      position: [-5, 2.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#94a3b8',
    })),
    { id: 'w1-trap-l', position: [-7, 2.5, -1], type: 'static', color: '#64748b' },
    { id: 'w1-trap-l2', position: [-7, 2.5, 0], type: 'static', color: '#64748b' },
    { id: 'w1-trap-r2', position: [-5, 2.5, 0], type: 'static', color: '#64748b' },
    { id: 'w1-trap-end', position: [-6, 2.5, 1], type: 'static', color: '#64748b' },
    ...[-3, -2].map((x) => ({
      id: `w1-n-${x}`,
      position: [x, 2.5, -3] as [number, number, number],
      type: 'static' as const,
      color: '#94a3b8',
    })),
    ...[-5, -4, -3, -2].map((x) => ({
      id: `w1-s-${x}`,
      position: [x, 2.5, -1] as [number, number, number],
      type: 'static' as const,
      color: '#94a3b8',
    })),
    { id: 'w-decoy1-end', position: [-4, 2.5, -4], type: 'static', color: '#64748b' },

    // === ISLAND 2 WALLS (gap at [7,1.5,0] for mover) ===
    ...[2, 3, 4, 5].map((x) => ({
      id: `w2-n-${x}`,
      position: [x, 1.5, -3] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[2, 3, 4, 5].map((x) => ({
      id: `w2-s-${x}`,
      position: [x, 1.5, -1] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[0, 1, 2, 3].map((z) => ({
      id: `w2-l-${z}`,
      position: [5, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    { id: 'w2-r-m1', position: [7, 1.5, -1], type: 'static', color: '#64748b' },
    ...[1, 2, 3].map((z) => ({
      id: `w2-r-${z}`,
      position: [7, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    { id: 'w2-end', position: [6, 1.5, 4], type: 'static', color: '#64748b' },

    // === ISLAND 3 WALLS (open alcove at z=6, x=0..1 for rotor; decoy at [2,1.0,8]) ===
    { id: 'w3-back', position: [5, 1.0, 7], type: 'static', color: '#64748b' },
    ...[4, 3, 2, -1].map((x) => ({
      id: `w3-n-${x}`,
      position: [x, 1.0, 6] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[4, 3, 1, 0, -1].map((x) => ({
      id: `w3-s-${x}`,
      position: [x, 1.0, 8] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[8, 9, 10].map((z) => ({
      id: `w3-l-${z}`,
      position: [-3, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[9, 10].map((z) => ({
      id: `w3-r-${z}`,
      position: [-1, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    { id: 'w3-end', position: [-2, 1.0, 11], type: 'static', color: '#64748b' },
    { id: 'w-decoy2-end', position: [2, 1.0, 9], type: 'static', color: '#475569' },

    // === ARCHITECTURAL FACTORY PILLARS & GANTRY ARCH ===
    { id: 'pillar-1a-hi', position: [-6, 0.5, -5], type: 'static', color: '#334155' },
    { id: 'pillar-1a-lo', position: [-6, -0.5, -5], type: 'static', color: '#1e293b' },
    { id: 'pillar-1b-hi', position: [-2, 0.5, -2], type: 'static', color: '#334155' },
    { id: 'pillar-1b-lo', position: [-2, -0.5, -2], type: 'static', color: '#1e293b' },
    { id: 'pillar-2a', position: [2, -0.5, -2], type: 'static', color: '#1e293b' },
    { id: 'pillar-2b', position: [6, -0.5, -2], type: 'static', color: '#1e293b' },
    { id: 'pillar-2c', position: [6, -0.5, 3], type: 'static', color: '#1e293b' },
    // Overhead factory gantry arch at x=-3 on Island 1
    { id: 'gantry-n', position: [-3, 3.5, -3], type: 'static', color: '#c27849' },
    { id: 'gantry-s', position: [-3, 3.5, -1], type: 'static', color: '#c27849' },
    { id: 'gantry-top-n', position: [-3, 4.5, -3], type: 'static', color: '#475569' },
    { id: 'gantry-top-c', position: [-3, 4.5, -2], type: 'static', color: '#475569' },
    { id: 'gantry-top-s', position: [-3, 4.5, -1], type: 'static', color: '#475569' },

    // === GOLDEN DEFLECTOR DECOY GUARDING ALWAYS-ON ZAPPER TRAP ===
    // Intact: reflects +Z -> +X at (-6, -2). Removed: ball hits zapper-trap at (-6, 2.0, 0)!
    {
      id: 'decoy-deflector',
      position: [-6.325, 2.5, -1.675],
      rotation: [0, -Math.PI / 4, 0],
      type: 'removable',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#FFD700',
    },
    { id: 'zapper-trap', position: [-6, 2.0, 0], type: 'zapper' },

    // === ALL MECHANICS ACROSS 3 ISLANDS ===
    { id: 'btn-15', position: [-6, 2.0, -3], type: 'button', buttonId: 'btn-15' },
    {
      id: 'booster-15',
      position: [-2, 2.0, -2],
      type: 'booster',
      boostDirection: [1, 0, 0],
      boostSpeed: 7.2,
      boostUp: 2.2,
    },
    { id: 'zapper-15', position: [6, 1.0, -1], type: 'zapper', controlledBy: 'btn-15' },
    {
      id: 'mover-15',
      position: [7.4, 1.5, 0],
      type: 'mover',
      moveOffset: [-1.4, 0, 0],
      moveSpeed: 2.1,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'portal-15a',
      position: [6, 1.0, 3],
      type: 'portal',
      portalId: 'A',
      targetPortalId: 'B',
      exitDirection: [-1, 0, 0],
      portalColor: '#a855f7',
    },
    {
      id: 'portal-15b',
      position: [4, 0.5, 7],
      type: 'portal',
      portalId: 'B',
      targetPortalId: 'A',
      exitDirection: [-1, 0, 0],
      portalColor: '#a855f7',
    },
    { id: 'gate-15', position: [3, 1.0, 7], type: 'gate', controlledBy: 'btn-15', color: '#c27849' },
    {
      id: 'rotor-15',
      position: [0.5, 0.9, 5.95],
      type: 'rotor',
      size: [1.1, 0.72, 0.22],
      moveSpeed: 1.9,
      movePhase: 0,
      color: '#c27849',
    },
    { id: 'pushable-15', position: [-2, 0.92, 8.3], type: 'pushable', color: '#b45309' },

    // === STATIC 90° DEFLECTORS ===
    // Island 2: +X -> +Z at (6, -2)
    {
      id: 'bounce-2',
      position: [6.325, 1.5, -2.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Island 3: -X -> +Z at (-2, 7)
    {
      id: 'bounce-3',
      position: [-2.325, 1.0, 6.675],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // === ESSENTIAL GOLDEN GATES (3 — one per island) ===
    { id: 'removable-0', position: [-6, 2.5, -4], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [6, 1.5, 1], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [-1, 1.0, 7], type: 'removable', color: '#FFD700' },

    // === ADDITIONAL REAL DECOYS (2 — false gantry spur & false foundry chute) ===
    { id: 'decoy-gantry', position: [-4, 2.5, -3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-foundry', position: [2, 1.0, 8], type: 'removable', color: '#FFD700' },
  ],
};

export default level15;
