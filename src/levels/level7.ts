import type { LevelData } from './types';

/**
 * Level 7 — "Clockwork Gates" (clockwork Mekorama diorama)
 *
 * 360° square courtyard spiral with elevation drop around a central clockwork tower:
 *   Upper terrace (y=0.5): +X past red button & open 3×3 rotor chamber -> bumper -> +Z
 *   Ramp descent (y=0.5 -> 0.0) along +Z -> sliding copper gate
 *   Lower terrace (y=0.0): curve -> -X past disabled zapper -> curve -> -Z to finish
 */
const level7: LevelData = {
  id: 7,
  name: 'Clockwork Gates',
  theme: 'clockwork',
  parTime: 18,
  optimalRemovals: 3,
  solution: ['removable-north', 'removable-east', 'removable-south'],
  solutionObstaclesMoving: false,
  timeLimit: 44,
  description:
    'Spiral 360° around the clockwork spire! Hit the red button, freeze the spinning rotor with MOVERS (or M), and descend past the sliding gate.',
  mechanicTip: {
    id: 'rotor',
    title: 'Motor Rotors',
    body: 'Spinning copper blades sweep across the track. Freeze them aligned with the lane using MOVERS (or M) to roll straight past!',
    hint: 'Freeze MOVERS or time the blade spin!',
    icon: 'rotor',
  },
  ballStart: [-3, 3.0, -3],
  finishPosition: [-3, 0.5, 0],
  launchDirection: [1, 0, 0],
  blocks: [
    // === UPPER TERRACE FLOOR (y = 0.5) ===
    // North entry lane (+X): x = -3..0, z = -3
    ...[-3, -2, -1, 0].map((x) => ({
      id: `floor-n-${x}`,
      position: [x, 0.5, -3] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Open 3×3 Rotor Chamber floor: x = 1..3, z = -4..-2
    ...[1, 2, 3].flatMap((x) =>
      [-4, -3, -2].map((z) => ({
        id: `floor-ch-${x}-${z}`,
        position: [x, 0.5, z] as [number, number, number],
        type: 'floor' as const,
        color: '#334155',
      }))
    ),
    // Upper east exit before ramp: x = 3, z = -1
    { id: 'floor-e-m1', position: [3, 0.5, -1], type: 'floor', color: '#475569' },

    // === EAST RAMP DESCENT (x = 3, z = 0: y = 0.5 -> 0.0) ===
    {
      id: 'ramp-east',
      position: [3, 0.25, 0],
      rotation: [Math.PI / 14, 0, 0],
      type: 'floor',
      color: '#991b1b',
    },

    // === LOWER COURTYARD FLOOR (y = 0.0) ===
    // East lower lane (+Z): x = 3, z = 1..3
    ...[1, 2, 3].map((z) => ({
      id: `floor-e-${z}`,
      position: [3, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Fake east trap branch: x = 4..5, z = 1
    { id: 'floor-decoy-e-4', position: [4, 0.0, 1], type: 'floor', color: '#1e293b' },
    { id: 'floor-decoy-e-5', position: [5, 0.0, 1], type: 'floor', color: '#1e293b' },

    // South lower lane (-X): z = 3, x = 2..-3
    ...[2, 1, 0, -1, -2, -3].map((x) => ({
      id: `floor-s-${x}`,
      position: [x, 0.0, 3] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Fake south dead-end alcove: x = 0, z = 4..5
    { id: 'floor-decoy-s-4', position: [0, 0.0, 4], type: 'floor', color: '#1e293b' },
    { id: 'floor-decoy-s-5', position: [0, 0.0, 5], type: 'floor', color: '#1e293b' },

    // West finish lane (-Z): x = -3, z = 2..0
    ...[2, 1, 0].map((z) => ({
      id: `floor-w-${z}`,
      position: [-3, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),

    // === UPPER TERRACE WALLS (y = 1.5) ===
    { id: 'wall-start-back', position: [-4, 1.5, -3], type: 'static', color: '#991b1b' },
    // North entry walls
    ...[-3, -2, -1, 0].map((x) => ({
      id: `wall-n-t-${x}`,
      position: [x, 1.5, -4] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[-3, -2, -1, 0].map((x) => ({
      id: `wall-n-b-${x}`,
      position: [x, 1.5, -2] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    // Open 3×3 Rotor Chamber perimeter walls (strictly clear of 360° rotor sweep)
    ...[1, 2, 3].map((x) => ({
      id: `wall-ch-n-${x}`,
      position: [x, 1.5, -5] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[-4, -2, -1].map((z) => ({
      id: `wall-ch-e-${z}`,
      position: [4, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    { id: 'wall-ch-s-1', position: [1, 1.5, -1], type: 'static', color: '#64748b' },
    { id: 'wall-ch-s-2', position: [2, 1.5, -1], type: 'static', color: '#64748b' },

    // === RAMP SIDE WALLS (y = 1.25) ===
    { id: 'wall-ramp-l', position: [2, 1.25, 0], type: 'static', color: '#991b1b' },
    { id: 'wall-ramp-r', position: [4, 1.25, 0], type: 'static', color: '#991b1b' },

    // === LOWER COURTYARD WALLS (y = 1.0) ===
    // East lower walls (omit [4,1,1] where decoy-east-trap sits)
    { id: 'wall-e-l-1', position: [2, 1.0, 1], type: 'static', color: '#991b1b' },
    { id: 'wall-e-l-2', position: [2, 1.0, 2], type: 'static', color: '#991b1b' },
    { id: 'wall-e-r-2', position: [4, 1.0, 2], type: 'static', color: '#991b1b' },
    // Fake east trap branch walls
    { id: 'wall-decoy-e-n5', position: [5, 1.0, 0], type: 'static', color: '#64748b' },
    { id: 'wall-decoy-e-s5', position: [5, 1.0, 2], type: 'static', color: '#64748b' },
    { id: 'wall-decoy-e-end', position: [6, 1.0, 1], type: 'static', color: '#64748b' },

    // South lower walls ([0,1,4] is decoy!)
    ...[1, 0, -1, -2].map((x) => ({
      id: `wall-s-n-${x}`,
      position: [x, 1.0, 2] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    { id: 'wall-s-s-2', position: [2, 1.0, 4], type: 'static', color: '#991b1b' },
    { id: 'wall-s-s-1', position: [1, 1.0, 4], type: 'static', color: '#991b1b' },
    { id: 'wall-s-s-m1', position: [-1, 1.0, 4], type: 'static', color: '#991b1b' },
    { id: 'wall-s-s-m2', position: [-2, 1.0, 4], type: 'static', color: '#991b1b' },
    // Fake south alcove walls
    { id: 'wall-decoy-s-l', position: [-1, 1.0, 5], type: 'static', color: '#64748b' },
    { id: 'wall-decoy-s-r', position: [1, 1.0, 5], type: 'static', color: '#64748b' },
    { id: 'wall-decoy-s-end', position: [0, 1.0, 6], type: 'static', color: '#64748b' },

    // West finish lane walls
    ...[2, 1, 0].map((z) => ({
      id: `wall-w-l-${z}`,
      position: [-4, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[1, 0].map((z) => ({
      id: `wall-w-r-${z}`,
      position: [-2, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    { id: 'wall-end', position: [-3, 1.0, -1], type: 'static', color: '#991b1b' },

    // === CENTRAL CLOCKWORK TOWER & UPPER TERRACE SUPPORT PLINTHS ===
    { id: 'tower-base', position: [0, 0.0, 0], type: 'static', color: '#334155' },
    { id: 'tower-mid', position: [0, 1.0, 0], type: 'static', color: '#64748b' },
    { id: 'tower-top', position: [0, 2.0, 0], type: 'static', color: '#c27849' },
    { id: 'tower-finial', position: [0, 3.0, 0], type: 'static', color: '#991b1b' },
    { id: 'plinth-nw', position: [-3, -0.5, -3], type: 'static', color: '#334155' },
    { id: 'plinth-ne', position: [3, -0.5, -3], type: 'static', color: '#334155' },
    { id: 'plinth-ch', position: [1, -0.5, -3], type: 'static', color: '#334155' },

    // === THREE ZERO-OVERLAP REDIRECTS (1 BUMPER + 2 SMOOTH CURVES) ===
    // NE corner bumper: +X (z=-3) -> +Z (x=3)
    {
      id: 'bounce-ne',
      position: [3.325, 1.5, -3.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // SE corner bumper: +Z (x=3) -> -X (z=3)
    {
      id: 'bounce-se',
      position: [3.325, 1.0, 3.325],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // SW corner bumper: -X (z=3) -> -Z (x=-3)
    {
      id: 'bounce-sw',
      position: [-3.325, 1.0, 3.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // === SPINNING MOTOR ROTOR (open 3×3 chamber, 360° clear of all walls/bumpers) ===
    {
      id: 'rotor-clockwork',
      position: [1.9, 1.4, -3.75],
      type: 'rotor',
      size: [1.3, 0.72, 0.24],
      moveSpeed: 1.8,
      movePhase: 0,
      color: '#c27849',
    },

    // === FLOOR BUTTON, SLIDING COPPER GATE & ZAPPERS ===
    { id: 'button-clockwork', position: [-1, 1.0, -3], type: 'button', buttonId: 'btn-cw' },
    { id: 'gate-cw', position: [3, 1.0, 2], type: 'gate', controlledBy: 'btn-cw', color: '#c27849' },
    { id: 'zapper-cw', position: [1, 0.5, 3], type: 'zapper', controlledBy: 'btn-cw' },
    // Unlinked trap zapper inside the fake east branch
    { id: 'zapper-trap-east', position: [5, 0.5, 1], type: 'zapper' },

    // === ESSENTIAL GOLDEN GATES (3 required removals) ===
    { id: 'removable-north', position: [0, 1.5, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-east', position: [3, 1.5, -1], type: 'removable', color: '#FFD700' },
    { id: 'removable-south', position: [-1, 1.0, 3], type: 'removable', color: '#FFD700' },

    // === REAL BRANCHING DECOY BLOCKS (fake trap branch & dead-end alcove) ===
    { id: 'decoy-east-trap', position: [4, 1.0, 1], type: 'removable', color: '#FFD700' },
    { id: 'decoy-south-branch', position: [0, 1.0, 4], type: 'removable', color: '#FFD700' },
  ],
};

export default level7;
