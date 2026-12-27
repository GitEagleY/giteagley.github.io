import type { LevelData } from './types';

/**
 * Level 14 — "Clockwork Spire" (clockwork)
 * Spiral clockwork tower descent (y=1.5 -> ramp -> y=1.0 -> booster jump -> y=0.5 -> ramp -> y=0.0)
 * wrapping clockwise around central spire pillars, combining floor button, booster jump,
 * kinematic copper mover, open-alcove motor rotor, and sliding copper gate.
 */
const level14: LevelData = {
  id: 14,
  name: 'Clockwork Spire',
  theme: 'clockwork',
  parTime: 18,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  solutionObstaclesMoving: false,
  timeLimit: 44,
  description:
    'Spiral down the clockwork spire: freeze the slider & rotor, hit the crown button, and leap the belfry gap!',
  ballStart: [-1, 3.0, -4],
  finishPosition: [-1, 0.5, -1],
  launchDirection: [1, 0, 0],
  blocks: [
    // === TIER 4: SPIRE CROWN (y=1.5, North edge z=-4) ===
    ...[-1, 0, 1, 2, 3, 4, 5].map((x) => ({
      id: `f-t4-x-${x}`,
      position: [x, 1.5, -4] as [number, number, number],
      type: 'floor' as const,
      color: '#64748b',
    })),
    { id: 'f-t4-turn', position: [5, 1.5, -3], type: 'floor', color: '#64748b' },
    // Fake clockwork chute off Crown (x=2, z=-5..-6)
    { id: 'f-decoy1-a', position: [2, 1.5, -5], type: 'floor', color: '#334155' },
    { id: 'f-decoy1-b', position: [2, 1.5, -6], type: 'floor', color: '#334155' },

    // === RAMP 1: CROWN -> UPPER BELFRY (y=1.25, +Z descent) ===
    {
      id: 'ramp-1',
      position: [5, 1.25, -2],
      rotation: [Math.PI / 12, 0, 0],
      type: 'floor',
      color: '#475569',
    },

    // === TIER 3: UPPER BELFRY (y=1.0, East edge x=5) ===
    { id: 'f-t3-0', position: [5, 1.0, -1], type: 'floor', color: '#475569' },
    { id: 'f-t3-1', position: [5, 1.0, 0], type: 'floor', color: '#475569' },

    // === TIER 2: LOWER BELFRY (y=0.5, after 2-tile chasm z=1..2) ===
    ...[3, 4, 5, 6].map((z) => ({
      id: `f-t2-z-${z}`,
      position: [5, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    ...[4, 3, 2, 1, 0, -1].map((x) => ({
      id: `f-t2-x-${x}`,
      position: [x, 0.5, 6] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    { id: 'f-t2-turn', position: [-1, 0.5, 5], type: 'floor', color: '#475569' },
    // Fake clockwork alcove off Lower Belfry (x=0, z=7..8)
    { id: 'f-decoy2-a', position: [0, 0.5, 7], type: 'floor', color: '#334155' },
    { id: 'f-decoy2-b', position: [0, 0.5, 8], type: 'floor', color: '#334155' },

    // === RAMP 2: LOWER BELFRY -> SPIRE BASE (y=0.25, -Z descent) ===
    {
      id: 'ramp-2',
      position: [-1, 0.25, 4],
      rotation: [-Math.PI / 12, 0, 0],
      type: 'floor',
      color: '#334155',
    },

    // === TIER 1: SPIRE BASE (y=0.0, West edge x=-1) ===
    ...[3, 2, 1, 0, -1].map((z) => ({
      id: `f-t1-z-${z}`,
      position: [-1, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#334155',
    })),
    // Open rotor alcove beside x=-1, z=1..2
    { id: 'f-alc-1', position: [-2, 0.0, 1], type: 'floor', color: '#1e293b' },
    { id: 'f-alc-2', position: [-2, 0.0, 2], type: 'floor', color: '#1e293b' },

    // === TIER 4 WALLS ===
    { id: 'w-t4-back', position: [-2, 2.5, -4], type: 'static', color: '#991b1b' },
    ...[-1, 0, 1, 3, 4].map((x) => ({
      id: `w-t4-n-${x}`,
      position: [x, 2.5, -5] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[-1, 0, 1, 2, 3, 4].map((x) => ({
      id: `w-t4-s-${x}`,
      position: [x, 2.5, -3] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    { id: 'w-t4-e-2', position: [6, 2.5, -3], type: 'static', color: '#991b1b' },
    { id: 'w-decoy1-end', position: [2, 2.5, -6], type: 'static', color: '#7f1d1d' },

    // === RAMP 1 SIDE WALLS ===
    { id: 'w-r1-l', position: [4, 2.25, -2], type: 'static', color: '#991b1b' },
    { id: 'w-r1-r', position: [6, 2.25, -2], type: 'static', color: '#991b1b' },

    // === TIER 3 WALLS ===
    ...[-1, 0].map((z) => ({
      id: `w-t3-l-${z}`,
      position: [4, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[-1, 0].map((z) => ({
      id: `w-t3-r-${z}`,
      position: [6, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),

    // === TIER 2 WALLS (gap at [3,1.5,7] for mover, decoy at [0,1.5,7]) ===
    ...[3, 4, 5].map((z) => ({
      id: `w-t2-l-${z}`,
      position: [4, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[3, 4, 5].map((z) => ({
      id: `w-t2-r-${z}`,
      position: [6, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[3, 2, 1, 0].map((x) => ({
      id: `w-t2-n-${x}`,
      position: [x, 1.5, 5] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[4, 2, 1].map((x) => ({
      id: `w-t2-s-${x}`,
      position: [x, 1.5, 7] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    { id: 'w-t2-w-6', position: [-2, 1.5, 5], type: 'static', color: '#991b1b' },
    { id: 'w-decoy2-end', position: [0, 1.5, 8], type: 'static', color: '#7f1d1d' },

    // === RAMP 2 SIDE WALLS ===
    { id: 'w-r2-l', position: [-2, 1.25, 4], type: 'static', color: '#991b1b' },
    { id: 'w-r2-r', position: [0, 1.25, 4], type: 'static', color: '#991b1b' },

    // === TIER 1 WALLS (open alcove at x=-2, z=1..2 for rotor) ===
    { id: 'w-t1-l-4', position: [-2, 1.0, 3], type: 'static', color: '#991b1b' },
    { id: 'w-t1-l-1', position: [-2, 1.0, 0], type: 'static', color: '#991b1b' },
    { id: 'w-t1-l-0', position: [-2, 1.0, -1], type: 'static', color: '#991b1b' },
    ...[3, 2, 1, 0, -1].map((z) => ({
      id: `w-t1-r-${z}`,
      position: [0, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    { id: 'w-t1-end', position: [-1, 1.0, -2], type: 'static', color: '#991b1b' },

    // === CENTRAL CLOCKWORK SPIRE CORE & SUPPORT PILLARS ===
    ...[0, 1, 2, 3, 4].map((y) => ({
      id: `spire-core-${y}`,
      position: [2, y, 1] as [number, number, number],
      type: 'static' as const,
      color: y === 4 ? '#c27849' : '#334155',
    })),
    { id: 'spire-buttress-w', position: [1, 0, 1], type: 'static', color: '#475569' },
    { id: 'spire-buttress-e', position: [3, 0, 1], type: 'static', color: '#475569' },
    { id: 'spire-buttress-n', position: [2, 0, 0], type: 'static', color: '#475569' },
    { id: 'spire-buttress-s', position: [2, 0, 2], type: 'static', color: '#475569' },
    // Tier support columns
    { id: 'pillar-crown-w', position: [-1, 0.5, -4], type: 'static', color: '#1e293b' },
    { id: 'pillar-crown-e', position: [5, 0.5, -4], type: 'static', color: '#1e293b' },
    { id: 'pillar-belfry-e', position: [5, -0.5, 6], type: 'static', color: '#1e293b' },
    { id: 'pillar-belfry-w', position: [-1, -0.5, 6], type: 'static', color: '#1e293b' },

    // === MECHANICS: BUTTON, BOOSTER, MOVER, GATE & OPEN-ALCOVE ROTOR ===
    { id: 'btn-14', position: [3, 2.0, -4], type: 'button', buttonId: 'btn-14' },
    {
      id: 'booster-14',
      position: [5, 1.5, 0],
      type: 'booster',
      boostDirection: [0, 0, 1],
      boostSpeed: 7.0,
      boostUp: 2.0,
    },
    {
      id: 'mover-14',
      position: [3, 1.5, 7.4],
      type: 'mover',
      moveOffset: [0, 0, -1.4],
      moveSpeed: 2.0,
      movePhase: 0,
      color: '#c27849',
    },
    { id: 'gate-14', position: [2, 1.5, 6], type: 'gate', controlledBy: 'btn-14', color: '#c27849' },
    {
      id: 'rotor-14',
      position: [-2.05, 0.9, 1.5],
      type: 'rotor',
      size: [1.1, 0.72, 0.22],
      moveSpeed: 1.8,
      movePhase: Math.PI / 2,
      color: '#c27849',
    },

    // === 3 CRISP 90° DEFLECTORS ===
    // Tier 4: +X -> +Z at (5, -4)
    {
      id: 'bounce-1',
      position: [5.325, 2.5, -4.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 2: +Z -> -X at (5, 6)
    {
      id: 'bounce-2',
      position: [5.325, 1.5, 6.325],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Tier 2: -X -> -Z at (-1, 6)
    {
      id: 'bounce-3',
      position: [-1.325, 1.5, 6.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // === ESSENTIAL GOLDEN GATES (3) ===
    { id: 'removable-0', position: [1, 2.5, -4], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [1, 1.5, 6], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [-1, 1.0, 0], type: 'removable', color: '#FFD700' },

    // === REAL BRANCHING DECOYS (2 — false crown chute & false belfry alcove) ===
    { id: 'decoy-crown', position: [2, 2.5, -5], type: 'removable', color: '#FFD700' },
    { id: 'decoy-belfry', position: [0, 1.5, 7], type: 'removable', color: '#FFD700' },
  ],
};

export default level14;
