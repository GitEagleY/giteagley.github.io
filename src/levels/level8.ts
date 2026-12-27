import type { LevelData } from './types';

/**
 * Level 8 — "Mekorama Factory" (factory grand finale)
 *
 * Combines every Mekorama mechanic: smooth curved 90° turns, floor pressure button,
 * sliding copper gate, electric zapper, kinematic slider, spinning motor rotor,
 * and a dynamic pushable physics crate.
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
    'The ultimate Mekorama trial: curves, buttons, zappers, crates, sliders, and rotors in one grand factory!',
  ballStart: [0, 2.5, -5],
  finishPosition: [5, 0.5, 3.5],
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
    // Segment 3 floor: x = 5, z = 1..5 (extra backstop tile at z=5 for pushed crate)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-s3-${i}`,
      position: [5, 0, i + 1] as [number, number, number],
      type: 'floor' as const,
      color: '#475569',
    })),

    // Segment 1 walls
    { id: 'wall-s1-back', position: [0, 1, -6], type: 'static', color: '#64748b' },
    ...[-5, -4, -3, -2, -1].map((z) => ({
      id: `wall-s1-l-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[-5, -4, -2, -1].map((z) => ({
      id: `wall-s1-r-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),

    // Segment 2 walls (skip [1,1,-1] and [4,1,1] which belong to s1/s3; gap at x=3, z=-1 for mover)
    ...[2, 4].map((x) => ({
      id: `wall-s2-t-${x}`,
      position: [x, 1, -1] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[1, 2, 3].map((x) => ({
      id: `wall-s2-b-${x}`,
      position: [x, 1, 1] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),

    // Segment 3 walls (flush rotor sits at x=5.72, z=2 so the lane stays clean when paused)
    ...[1, 2, 3, 4, 5].map((z) => ({
      id: `wall-s3-l-${z}`,
      position: [4, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    ...[1, 3, 4, 5].map((z) => ({
      id: `wall-s3-r-${z}`,
      position: [6, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#64748b',
    })),
    { id: 'wall-s3-end', position: [5, 1, 6], type: 'static', color: '#64748b' },

    // === TWO SMOOTH CURVED 90° TURNS ===
    // Turn 1: +Z (x=0) -> +X (z=0)
    {
      id: 'curve-f1',
      position: [0.78, 1.0, -0.78],
      rotation: [0, -Math.PI / 2, 0],
      type: 'static',
      shape: 'curve',
      curveRadius: 1.25,
      color: '#c27849',
    },
    // Turn 2: +X (z=0) -> +Z (x=5)
    {
      id: 'curve-f2',
      position: [4.22, 1.0, 0.78],
      rotation: [0, Math.PI / 2, 0],
      type: 'static',
      shape: 'curve',
      curveRadius: 1.25,
      color: '#c27849',
    },

    // === FLOOR BUTTON, ZAPPER & SLIDING COPPER GATE ===
    { id: 'button-factory', position: [0, 0.5, -4], type: 'button', buttonId: 'btn-factory' },
    { id: 'zapper-factory', position: [2, 0.5, 0], type: 'zapper', controlledBy: 'btn-factory' },
    { id: 'gate-factory', position: [5, 1, 1], type: 'gate', controlledBy: 'btn-factory', color: '#c27849' },

    // === KINEMATIC SLIDER & SPINNING MOTOR ROTOR ===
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
      position: [5.72, 0.9, 2],
      type: 'rotor',
      size: [1.85, 0.72, 0.28],
      moveSpeed: 1.9,
      movePhase: Math.PI / 2,
      color: '#c27849',
    },

    // === DYNAMIC PUSHABLE CRATE (ball shoves it into the end backstop while crossing the finish) ===
    { id: 'pushable-factory', position: [5, 0.92, 3.0], type: 'pushable', color: '#b45309' },

    // === ESSENTIAL GOLDEN GATES (3 required removals) ===
    { id: 'removable-0', position: [0, 1, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [4, 1, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [5, 1, 2.0], type: 'removable', color: '#FFD700' },

    // === DECOY BLOCKS ===
    { id: 'decoy-f0', position: [0, 2, -2], type: 'removable', color: '#FFD700' },
    { id: 'decoy-f1', position: [4, 2, 0], type: 'removable', color: '#FFD700' },
    { id: 'decoy-f2', position: [5, 2, 2.0], type: 'removable', color: '#FFD700' },
  ],
};

export default level8;
