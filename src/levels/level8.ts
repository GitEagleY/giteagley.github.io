import type { LevelData } from './types';

/**
 * Level 8 — "Mekorama Factory" (three-tier factory cascade)
 *
 * Three-tier cascade (y=1.0 -> y=0.5 -> y=0.0) with 4 turns and architectural pillars:
 *   Tier 3 (y=1.0): +Z over button -> curve -> -X -> ramp down to Tier 2
 *   Tier 2 (y=0.5): -X past mover & disabled zapper -> bumper -> +Z -> curve -> +X -> ramp down to Tier 1
 *   Tier 1 (y=0.0): +X through sliding gate -> bumper -> +Z past open-alcove rotor & pushable crate to finish
 */
const level8: LevelData = {
  id: 8,
  name: 'Mekorama Factory',
  theme: 'factory',
  parTime: 22,
  optimalRemovals: 3,
  solution: ['removable-t3', 'removable-t2', 'removable-t1'],
  solutionObstaclesMoving: false,
  timeLimit: 48,
  description:
    'Descend three factory tiers! Press the button, freeze the slider and alcove rotor with MOVERS (or M), and shove the crate to the finish.',
  ballStart: [3, 3.5, -5],
  finishPosition: [3, 0.5, 5],
  launchDirection: [0, 0, 1],
  blocks: [
    // === TIER 3: UPPER FACTORY DECK (y = 1.0) ===
    // Entry +Z lane: x = 3, z = -5..-2
    ...[-5, -4, -3, -2].map((z) => ({
      id: `floor-t3-z-${z}`,
      position: [3, 1.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#64748b',
    })),
    // Upper -X catwalk: z = -2, x = 2..1
    ...[2, 1].map((x) => ({
      id: `floor-t3-x-${x}`,
      position: [x, 1.0, -2] as [number, number, number],
      type: 'floor' as const,
      color: '#64748b',
    })),
    // Fake upper terrace branch (decoy dead-end): x = 1, z = -3..-4
    { id: 'floor-decoy-t3-m3', position: [1, 1.0, -3], type: 'floor', color: '#475569' },
    { id: 'floor-decoy-t3-m4', position: [1, 1.0, -4], type: 'floor', color: '#475569' },

    // === RAMP 1 (Tier 3 -> Tier 2 along -X at x = 0, z = -2) ===
    {
      id: 'ramp-t3-t2',
      position: [0, 0.75, -2],
      rotation: [0, 0, Math.PI / 14],
      type: 'floor',
      color: '#b45309',
    },

    // === TIER 2: MID FACTORY DECK (y = 0.5) ===
    // Mid -X lane: z = -2, x = -1..-3
    ...[-1, -2, -3].map((x) => ({
      id: `floor-t2-x1-${x}`,
      position: [x, 0.5, -2] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Mid +Z lane: x = -3, z = -1..2
    ...[-1, 0, 1, 2].map((z) => ({
      id: `floor-t2-z-${z}`,
      position: [-3, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Mid +X approach to Ramp 2: z = 2, x = -2..-1
    ...[-2, -1].map((x) => ({
      id: `floor-t2-x2-${x}`,
      position: [x, 0.5, 2] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),

    // === RAMP 2 (Tier 2 -> Tier 1 along +X at x = 0, z = 2) ===
    {
      id: 'ramp-t2-t1',
      position: [0, 0.25, 2],
      rotation: [0, 0, -Math.PI / 14],
      type: 'floor',
      color: '#b45309',
    },

    // === TIER 1: LOWER FACTORY FLOOR (y = 0.0) ===
    // Lower +X lane: z = 2, x = 1..3
    ...[1, 2, 3].map((x) => ({
      id: `floor-t1-x-${x}`,
      position: [x, 0.0, 2] as [number, number, number],
      type: 'floor' as const,
      color: '#334155',
    })),
    // Fake lower factory bay (decoy dead-end): x = 1, z = 1..0
    { id: 'floor-decoy-t1-1', position: [1, 0.0, 1], type: 'floor', color: '#1e293b' },
    { id: 'floor-decoy-t1-0', position: [1, 0.0, 0], type: 'floor', color: '#1e293b' },

    // Lower +Z finish lane: x = 3, z = 3..5
    ...[3, 4, 5].map((z) => ({
      id: `floor-t1-z-${z}`,
      position: [3, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#334155',
    })),
    // Open rotor alcove floor: x = 4..5, z = 3..5
    ...[4, 5].flatMap((x) =>
      [3, 4, 5].map((z) => ({
        id: `floor-alcove-${x}-${z}`,
        position: [x, 0.0, z] as [number, number, number],
        type: 'floor' as const,
        color: '#1e293b',
      }))
    ),

    // === TIER 3 WALLS (y = 2.0) ===
    { id: 'wall-start-back', position: [3, 2.0, -6], type: 'static', color: '#64748b' },
    ...[-5, -4, -3].map((z) => ({
      id: `wall-t3-l-${z}`,
      position: [2, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[-5, -4, -3].map((z) => ({
      id: `wall-t3-r-${z}`,
      position: [4, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    // Upper -X catwalk walls (omit [2,2,-1] for curve-t3; [1,2,-3] is decoy!)
    { id: 'wall-t3-x-s1', position: [1, 2.0, -1], type: 'static', color: '#64748b' },
    // Fake upper terrace walls
    { id: 'wall-decoy-t3-l', position: [0, 2.0, -4], type: 'static', color: '#475569' },
    { id: 'wall-decoy-t3-end', position: [1, 2.0, -5], type: 'static', color: '#475569' },

    // === RAMP 1 SIDE WALLS (y = 1.75) ===
    { id: 'wall-r1-n', position: [0, 1.75, -3], type: 'static', color: '#64748b' },
    { id: 'wall-r1-s', position: [0, 1.75, -1], type: 'static', color: '#64748b' },

    // === TIER 2 WALLS (y = 1.5) ===
    // Mid -X lane (omit [-1,1.5,-3] for mover-factory, omit [-3,1.5,-3] & [-4,1.5,-2] for bounce-t2-nw)
    { id: 'wall-t2-x1-n2', position: [-2, 1.5, -3], type: 'static', color: '#64748b' },
    { id: 'wall-t2-x1-s1', position: [-1, 1.5, -1], type: 'static', color: '#64748b' },
    { id: 'wall-t2-x1-s2', position: [-2, 1.5, -1], type: 'static', color: '#64748b' },
    // Mid +Z lane
    ...[-1, 0, 1].map((z) => ({
      id: `wall-t2-z-l-${z}`,
      position: [-4, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[0, 1].map((z) => ({
      id: `wall-t2-z-r-${z}`,
      position: [-2, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    // Mid +X lane
    { id: 'wall-t2-x2-n1', position: [-1, 1.5, 1], type: 'static', color: '#64748b' },
    { id: 'wall-t2-x2-s2', position: [-2, 1.5, 3], type: 'static', color: '#64748b' },
    { id: 'wall-t2-x2-s1', position: [-1, 1.5, 3], type: 'static', color: '#64748b' },

    // === RAMP 2 SIDE WALLS (y = 1.25) ===
    { id: 'wall-r2-n', position: [0, 1.25, 1], type: 'static', color: '#64748b' },
    { id: 'wall-r2-s', position: [0, 1.25, 3], type: 'static', color: '#64748b' },

    // === TIER 1 WALLS (y = 1.0) ===
    // Lower +X lane (omit [3,1,1] & [4,1,2] for bounce-t1-se; [1,1,1] is decoy!)
    { id: 'wall-t1-x-n2', position: [2, 1.0, 1], type: 'static', color: '#64748b' },
    { id: 'wall-t1-x-s1', position: [1, 1.0, 3], type: 'static', color: '#64748b' },
    { id: 'wall-t1-x-s2', position: [2, 1.0, 3], type: 'static', color: '#64748b' },
    // Fake lower bay walls
    { id: 'wall-decoy-t1-l', position: [0, 1.0, 0], type: 'static', color: '#475569' },
    { id: 'wall-decoy-t1-r', position: [2, 1.0, 0], type: 'static', color: '#475569' },
    { id: 'wall-decoy-t1-end', position: [1, 1.0, -1], type: 'static', color: '#475569' },

    // Lower +Z finish lane & open rotor alcove perimeter
    ...[4, 5].map((z) => ({
      id: `wall-t1-z-l-${z}`,
      position: [2, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[3, 4, 5].map((z) => ({
      id: `wall-alcove-r-${z}`,
      position: [6, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#475569',
    })),
    { id: 'wall-alcove-s-4', position: [4, 1.0, 6], type: 'static', color: '#64748b' },
    { id: 'wall-alcove-s-5', position: [5, 1.0, 6], type: 'static', color: '#64748b' },
    { id: 'wall-end', position: [3, 1.0, 6], type: 'static', color: '#64748b' },

    // === ARCHITECTURAL SUPPORT PILLARS & FACTORY ARCHES ===
    // Pillars under Tier 3 (y = 0.0)
    { id: 'pillar-t3-ne', position: [3, 0.0, -5], type: 'static', color: '#9a5b32' },
    { id: 'pillar-t3-se', position: [3, 0.0, -2], type: 'static', color: '#9a5b32' },
    { id: 'pillar-t3-w', position: [2, 0.0, -2], type: 'static', color: '#475569' },
    // Plinths under Tier 2 (y = -0.5)
    { id: 'plinth-t2-nw', position: [-3, -0.5, -2], type: 'static', color: '#334155' },
    { id: 'plinth-t2-sw', position: [-3, -0.5, 2], type: 'static', color: '#334155' },
    { id: 'plinth-t2-e', position: [-2, -0.5, 2], type: 'static', color: '#334155' },
    // Factory lintel beam over removable-t3 (prevents Chaos hopping over the closed gate)
    { id: 'lintel-t3', position: [3, 3.0, -3], type: 'static', color: '#9a5b32' },
    // Decorative factory gantry arch beam over Ramp 2 (high above ball at y = 2.5)
    { id: 'arch-r2-l', position: [0, 2.25, 1], type: 'static', color: '#9a5b32' },
    { id: 'arch-r2-r', position: [0, 2.25, 3], type: 'static', color: '#9a5b32' },
    { id: 'arch-r2-top', position: [0, 3.25, 2], type: 'static', size: [0.95, 0.6, 2.95], color: '#c27849' },

    // === FOUR ZERO-OVERLAP REDIRECTS (2 SMOOTH CURVES + 2 BUMPERS) ===
    // Turn 1 (Tier 3): +Z (x=3) -> -X (z=-2)
    {
      id: 'curve-t3',
      position: [2.55, 2.0, -2.45],
      rotation: [0, 0, 0],
      type: 'static',
      shape: 'curve',
      curveRadius: 0.9,
      color: '#c27849',
    },
    // Turn 2 (Tier 2): -X (z=-2) -> +Z (x=-3)
    {
      id: 'bounce-t2-nw',
      position: [-3.325, 1.5, -2.325],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Turn 3 (Tier 2): +Z (x=-3) -> +X (z=2)
    {
      id: 'bounce-t2-sw',
      position: [-3.325, 1.5, 2.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Turn 4 (Tier 1): +X (z=2) -> +Z (x=3)
    {
      id: 'bounce-t1-se',
      position: [3.25, 1.0, 1.675],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // === FLOOR BUTTON, ZAPPER & SLIDING COPPER GATE ===
    { id: 'button-factory', position: [3, 1.5, -4], type: 'button', buttonId: 'btn-factory' },
    { id: 'zapper-factory', position: [-2, 1.0, -2], type: 'zapper', controlledBy: 'btn-factory' },
    { id: 'gate-factory', position: [2, 1.0, 2], type: 'gate', controlledBy: 'btn-factory', color: '#c27849' },

    // === KINEMATIC SLIDER & OPEN-ALCOVE MOTOR ROTOR ===
    {
      id: 'mover-factory',
      position: [-1, 1.5, -3.4],
      type: 'mover',
      moveOffset: [0, 0, 1.4],
      moveSpeed: 2.1,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'rotor-factory',
      position: [4.5, 0.9, 3.8],
      type: 'rotor',
      size: [1.1, 0.72, 0.22],
      moveSpeed: 1.9,
      movePhase: Math.PI / 2,
      color: '#c27849',
    },

    // === DYNAMIC PUSHABLE CRATE ===
    { id: 'pushable-factory', position: [3, 0.92, 4.85], type: 'pushable', color: '#b45309' },

    // === ESSENTIAL GOLDEN GATES (3 required removals) ===
    { id: 'removable-t3', position: [3, 2.0, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-t2', position: [-3, 1.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-t1', position: [3, 1.0, 3.8], type: 'removable', color: '#FFD700' },

    // === REAL BRANCHING DECOY BLOCKS (fake upper catwalk & lower factory bay) ===
    { id: 'decoy-t3-branch', position: [1, 2.0, -3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-t1-branch', position: [1, 1.0, 1], type: 'removable', color: '#FFD700' },
  ],
};

export default level8;
