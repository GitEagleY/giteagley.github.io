import type { LevelData } from './types';

/**
 * Level 7 — "Clockwork Gates" (clockwork Mekorama diorama)
 *
 * Redesigned into an S-bend clockwork court with a wide-open 3×3 rotor chamber
 * so the spinning motor blade NEVER clips any wall or removable block.
 */
const level7: LevelData = {
  id: 7,
  name: 'Clockwork Gates',
  theme: 'clockwork',
  parTime: 13,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  solutionObstaclesMoving: false,
  timeLimit: 36,
  description:
    'A clockwork court with a spinning rotor! Freeze it aligned with MOVERS (or M), hit the red button, and curve to the goal.',
  mechanicTip: {
    id: 'rotor',
    title: 'Motor Rotors',
    body: 'Spinning copper blades sweep across the track. Freeze them aligned with the lane using MOVERS (or M) to roll straight past!',
    hint: 'Freeze MOVERS or time the blade spin!',
    icon: 'rotor',
  },
  ballStart: [0, 2.5, -5],
  finishPosition: [4, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Entry Z-lane floor (x = 0, z = -5..-2)
    ...[-5, -4, -3, -2].map((z) => ({
      id: `floor-in-${z}`,
      position: [0, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),

    // Open 3×3 Rotor Chamber floor (x = -1..1, z = -1..1) + exit bridge (x = 2..4, z = 0)
    ...[-1, 0, 1].flatMap((x) =>
      [-1, 0, 1].map((z) => ({
        id: `floor-ch-${x}-${z}`,
        position: [x, 0, z] as [number, number, number],
        type: 'floor' as const,
        color: '#334155',
      }))
    ),
    ...[2, 3, 4].map((x) => ({
      id: `floor-mid-${x}`,
      position: [x, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),

    // Exit Z-lane floor (x = 4, z = 1..5)
    ...[1, 2, 3, 4, 5].map((z) => ({
      id: `floor-out-${z}`,
      position: [4, 0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),

    // Entry walls (x = ±1, z = -5..-2) + start backstop
    { id: 'wall-start-back', position: [0, 1, -6], type: 'static', color: '#991b1b' },
    ...[-5, -4, -3, -2].map((z) => ({
      id: `wall-in-l-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[-5, -4, -3, -2].map((z) => ({
      id: `wall-in-r-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),

    // Open perimeter walls around 3×3 rotor chamber (x = -2, z = -1..1 and z = 2, x = -1..1)
    ...[-1, 0, 1].map((z) => ({
      id: `wall-ch-l-${z}`,
      position: [-2, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[-1, 0, 1].map((x) => ({
      id: `wall-ch-s-${x}`,
      position: [x, 1, 2] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    // Bottom wall along exit bridge
    ...[2, 3].map((x) => ({
      id: `wall-mid-b-${x}`,
      position: [x, 1, 1] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    // Top wall along exit bridge (omit [4,1,-1] for bounce-exit)
    { id: 'wall-mid-t-2', position: [2, 1, -1], type: 'static', color: '#991b1b' },

    // Exit Z-lane walls (omit [5, 1, 1] for curve-2; keep [3, 1, 1] as inner guide)
    ...[2, 3, 4, 5].map((z) => ({
      id: `wall-out-l-${z}`,
      position: [3, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[2, 3, 4, 5].map((z) => ({
      id: `wall-out-r-${z}`,
      position: [5, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    { id: 'wall-end', position: [4, 1, 6], type: 'static', color: '#991b1b' },

    // === TWO ZERO-OVERLAP 90° REDIRECTIONS ===
    // Bumper inside the rotor chamber: +Z (x=0) -> +X (z=0)
    // Wait: remove rotor collision by keeping the blade in the north-east quadrant
    {
      id: 'bounce-ch',
      position: [-0.325, 1.0, 0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.18, 0.95, 0.2],
      color: '#4ade80',
    },
    // Crisp 45° exit bumper: +X (z=0) -> +Z (x=4)
    {
      id: 'bounce-exit',
      position: [4.325, 1.0, -0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // === SPINNING MOTOR ROTOR (south-east corner of 3×3 chamber; clear of path when paused) ===
    {
      id: 'rotor-clockwork',
      position: [0.85, 0.9, 0.85],
      type: 'rotor',
      size: [1.2, 0.72, 0.24],
      moveSpeed: 1.8,
      movePhase: 0,
      color: '#c27849',
    },

    // === FLOOR BUTTON, ZAPPER & SLIDING COPPER GATE ===
    { id: 'button-clockwork', position: [0, 0.5, -4], type: 'button', buttonId: 'btn-cw' },
    { id: 'zapper-cw', position: [2, 0.5, 0], type: 'zapper', controlledBy: 'btn-cw' },
    { id: 'gate-cw', position: [4, 1, 3], type: 'gate', controlledBy: 'btn-cw', color: '#c27849' },

    // === ESSENTIAL GOLDEN GATES (2 required removals) ===
    { id: 'removable-0', position: [0, 1, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [4, 1, 2], type: 'removable', color: '#FFD700' },

    // === DECOYS ===
    { id: 'decoy-arch-0', position: [0, 2, -3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-arch-1', position: [4, 2, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level7;
