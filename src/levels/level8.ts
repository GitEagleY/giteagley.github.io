import type { LevelData } from './types';

/**
 * Level 8 — "Mekorama Factory" (factory showcase)
 *
 * Zero-overlap layout combining curved turns, floor button, sliding copper gate,
 * electric zapper, kinematic slider, open-alcove motor rotor, and pushable crate.
 */
const level8: LevelData = {
  id: 8,
  name: 'Mekorama Factory',
  theme: 'factory',
  parTime: 14,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  solutionObstaclesMoving: false,
  timeLimit: 40,
  description:
    'The Mekorama factory: curves, buttons, zappers, crates, sliders, and a spinning rotor!',
  ballStart: [0, 2.5, -5],
  finishPosition: [5, 0.5, 5],
  launchDirection: [0, 0, 1],
  blocks: [
    // Segment 1 floor: x = 0, z = -5..0
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `floor-s1-${i}`,
      position: [0, 0, i - 5] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Segment 2 floor: x = 1..5, z = 0
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-s2-${i}`,
      position: [i + 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Segment 3 floor: x = 5, z = 1..6 + open rotor alcove at x = 6..7, z = 2..3
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `floor-s3-${i}`,
      position: [5, 0, i + 1] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),
    // Add corner floor tile [6, 0, 1] and outer guide wall [6, 1, 4] so fast balls stay in the alcove
    { id: 'floor-alcove-1', position: [6, 0, 2], type: 'floor', color: '#334155' },
    { id: 'floor-alcove-2', position: [6, 0, 3], type: 'floor', color: '#334155' },
    { id: 'floor-alcove-3', position: [6, 0, 4], type: 'floor', color: '#334155' },

    // Segment 1 walls (omit [-1, 1, -1] for curve-f1)
    { id: 'wall-s1-back', position: [0, 1, -6], type: 'static', color: '#64748b' },
    ...[-5, -4, -3, -2].map((z) => ({
      id: `wall-s1-l-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[-5, -4, -3, -2, -1].map((z) => ({
      id: `wall-s1-r-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),

    // Segment 2 walls (omit [1, 1, 1] for curve-f1, [5, 1, -1] for bounce-f2, [3, 1, -1] for mover)
    { id: 'wall-s2-t-2', position: [2, 1, -1], type: 'static', color: '#64748b' },
    ...[2, 3, 4].map((x) => ({
      id: `wall-s2-b-${x}`,
      position: [x, 1, 1] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),

    // Segment 3 walls (keep [4,1,2..6] and [6,1,0] to match Level 2's proven curve-2 exit!)
    ...[2, 3, 4, 5, 6].map((z) => ({
      id: `wall-s3-l-${z}`,
      position: [4, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    { id: 'wall-alcove-r-2', position: [7, 1, 2], type: 'static', color: '#64748b' },
    { id: 'wall-alcove-r-3', position: [7, 1, 3], type: 'static', color: '#64748b' },
    { id: 'wall-s3-end', position: [5, 1, 7], type: 'static', color: '#64748b' },

    // === TWO ZERO-OVERLAP CURVED 90° TURNS ===
    {
      id: 'curve-f1',
      position: [0.45, 1.0, -0.45],
      rotation: [0, -Math.PI / 2, 0],
      type: 'static',
      shape: 'curve',
      curveRadius: 0.9,
      color: '#c27849',
    },
    {
      id: 'bounce-f2',
      position: [5.325, 1.0, -0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.18, 0.95, 0.2],
      color: '#4ade80',
    },

    // === FLOOR BUTTON, ZAPPER & SLIDING COPPER GATE ===
    { id: 'button-factory', position: [0, 0.5, -4], type: 'button', buttonId: 'btn-factory' },
    { id: 'zapper-factory', position: [2, 0.5, 0], type: 'zapper', controlledBy: 'btn-factory' },
    { id: 'gate-factory', position: [5, 1, 2], type: 'gate', controlledBy: 'btn-factory', color: '#c27849' },

    // === KINEMATIC SLIDER & OPEN-ALCOVE SPINNING MOTOR ROTOR ===
    {
      id: 'mover-factory',
      position: [3, 1.0, -1.4],
      type: 'mover',
      moveOffset: [0, 0, 1.4],
      moveSpeed: 2.1,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'rotor-factory',
      position: [5.95, 0.9, 2.45],
      type: 'rotor',
      size: [1.1, 0.72, 0.22],
      moveSpeed: 1.9,
      movePhase: Math.PI / 2,
      color: '#c27849',
    },

    // === DYNAMIC PUSHABLE CRATE ===
    { id: 'pushable-factory', position: [5, 0.92, 4.9], type: 'pushable', color: '#b45309' },

    // === ESSENTIAL GOLDEN GATES (3 required removals) ===
    { id: 'removable-0', position: [0, 1, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [4, 1, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [5, 1, 3.8], type: 'removable', color: '#FFD700' },

    // === DECOY BLOCKS ===
    { id: 'decoy-f0', position: [0, 2, -2], type: 'removable', color: '#FFD700' },
    { id: 'decoy-f1', position: [4, 2, 0], type: 'removable', color: '#FFD700' },
    { id: 'decoy-f2', position: [5, 2, 3.8], type: 'removable', color: '#FFD700' },
  ],
};

export default level8;
