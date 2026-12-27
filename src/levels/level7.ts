import type { LevelData } from './types';

/**
 * Level 7 — "Clockwork Gates" (clockwork Mekorama diorama)
 *
 * Introduces spinning Motor Rotors ('rotor') alongside floor pressure buttons,
 * sliding copper gates, and electric zappers.
 */
const level7: LevelData = {
  id: 7,
  name: 'Clockwork Gates',
  theme: 'clockwork',
  parTime: 10,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  solutionObstaclesMoving: false,
  timeLimit: 35,
  description:
    'A spinning motor rotor guards the clockwork hall! Freeze it with MOVERS, press the red button, and clear the path.',
  mechanicTip: {
    id: 'rotor',
    title: 'Motor Rotors',
    body: 'Spinning copper blades sweep across the track. Freeze them aligned with the lane using MOVERS (or M) to roll straight past!',
    hint: 'Freeze MOVERS or time the blade spin!',
    icon: 'rotor',
  },
  ballStart: [0, 2.5, -6],
  finishPosition: [0, 0.5, 6],
  launchDirection: [0, 0, 1],
  blocks: [
    // Main 3-wide clockwork floor (x = -1..1, z = -6..6)
    ...Array.from({ length: 13 }, (_, zi) =>
      [-1, 0, 1].map((x) => ({
        id: `floor-${x + 1}-z${zi - 6}`,
        position: [x, 0, zi - 6] as [number, number, number],
        type: 'floor' as const,
        color: x === 0 ? '#475569' : '#334155',
      }))
    ).flat(),

    // Outer brick/stone walls (x = ±2)
    ...Array.from({ length: 13 }, (_, zi) =>
      [-2, 2].map((x) => ({
        id: `wall-${x > 0 ? 'r' : 'l'}-z${zi - 6}`,
        position: [x, 1, zi - 6] as [number, number, number],
        type: 'static' as const,
        color: '#991b1b',
      }))
    ).flat(),

    // Backstops at z = -7 and z = 7
    ...[-1, 0, 1].map((x) => ({
      id: `wall-back-${x + 1}`,
      position: [x, 1, -7] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),
    ...[-1, 0, 1].map((x) => ({
      id: `wall-end-${x + 1}`,
      position: [x, 1, 7] as [number, number, number],
      type: 'static' as const,
      color: '#991b1b',
    })),

    // Gate flanking pillars at z = -3 and z = 3
    { id: 'pillar-l-1', position: [-1, 1, -3], type: 'static', color: '#64748b' },
    { id: 'pillar-r-1', position: [1, 1, -3], type: 'static', color: '#64748b' },
    { id: 'pillar-l-2', position: [-1, 1, 3], type: 'static', color: '#64748b' },
    { id: 'pillar-r-2', position: [1, 1, 3], type: 'static', color: '#64748b' },

    // === SPINNING MOTOR ROTOR ===
    // Hub positioned at x = 1.15, z = 0; at movePhase = π/2 blade aligns along Z (parallel to lane),
    // leaving x = 0 completely clear when paused at start, and sweeping across x = 0 while spinning!
    {
      id: 'rotor-clockwork',
      position: [1.15, 0.9, 0],
      type: 'rotor',
      size: [2.1, 0.72, 0.28],
      moveSpeed: 1.8,
      movePhase: Math.PI / 2,
      color: '#c27849',
    },

    // === FLOOR BUTTON, ZAPPER & SLIDING COPPER GATE ===
    { id: 'button-clockwork', position: [0, 0.5, -4], type: 'button', buttonId: 'btn-cw' },
    { id: 'zapper-cw', position: [0, 0.5, 2], type: 'zapper', controlledBy: 'btn-cw' },
    { id: 'gate-cw', position: [0, 1, 4.5], type: 'gate', controlledBy: 'btn-cw', color: '#c27849' },

    // === ESSENTIAL GOLDEN GATES (2 required removals) ===
    { id: 'removable-0', position: [0, 1, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [0, 1, 3], type: 'removable', color: '#FFD700' },

    // === DECOY BLOCKS ===
    { id: 'decoy-side-l', position: [-1, 1, -1], type: 'removable', color: '#FFD700' },
    { id: 'decoy-side-r', position: [1, 1, 4], type: 'removable', color: '#FFD700' },
    { id: 'decoy-arch', position: [0, 2, -3], type: 'removable', color: '#FFD700' },
  ],
};

export default level7;
