import type { LevelData } from './types';

/**
 * Level 6 — "Copper Curves" (copper Mekorama diorama)
 *
 * Introduces kinematic copper sliders ('mover') + the free MOVERS toggle (HUD / M / tap),
 * paired with a smooth 90° curved turn and a dynamic pushable crate.
 */
const level6: LevelData = {
  id: 6,
  name: 'Copper Curves',
  theme: 'copper',
  parTime: 10,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  solutionObstaclesMoving: false,
  timeLimit: 32,
  description:
    'Copper O-blocks slide across the track! Tap them, press M, or hit MOVERS to freeze them out of your way.',
  mechanicTip: {
    id: 'mover',
    title: 'Moving Obstacles',
    body: 'Copper blocks with "O" handles slide on rails. Tap them, press M, or use the MOVERS toggle to pause/resume anytime — it\'s free!',
    hint: 'Pause MOVERS or time your roll!',
    icon: 'mover',
  },
  ballStart: [0, 2.5, -5],
  finishPosition: [5, 0.5, 0],
  launchDirection: [0, 0, 1],
  blocks: [
    // Z-corridor floor (x = 0, z = -5..0)
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `floor-z-${i}`,
      position: [0, 0, i - 5] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // X-corridor floor (x = 1..6, z = 0) — extra tile at x=6 for backstop
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `floor-x-${i}`,
      position: [i + 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),

    // Backstop & side walls for Z-corridor
    { id: 'wall-start-back', position: [0, 1, -6], type: 'static', color: '#78716c' },
    ...[-5, -4, -3, -2, -1].map((z) => ({
      id: `wall-zl-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[-5, -4, -2, -1].map((z) => ({
      id: `wall-zr-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),

    // Side walls & backstop for X-corridor (skip x=1, z=-1 which is already wall-zr--1)
    ...[2, 4, 5, 6].map((x) => ({
      id: `wall-xt-${x}`,
      position: [x, 1, -1] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[1, 2, 3, 4, 5, 6].map((x) => ({
      id: `wall-xb-${x}`,
      position: [x, 1, 1] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    { id: 'wall-end', position: [7, 1, 0], type: 'static', color: '#78716c' },

    // Smooth Curved 90° Turn: +Z (x=0) -> +X (z=0), arc in (-X, +Z) via rotY = -π/2
    {
      id: 'curve-copper',
      position: [0.78, 1.0, -0.78],
      rotation: [0, -Math.PI / 2, 0],
      type: 'static',
      shape: 'curve',
      curveRadius: 1.25,
      color: '#c27849',
    },

    // === KINEMATIC COPPER SLIDERS (start parked off-lane at moverTime = 0, slide into lane) ===
    {
      id: 'mover-z',
      position: [1.4, 1.0, -3],
      type: 'mover',
      moveOffset: [-1.4, 0, 0],
      moveSpeed: 2.0,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'mover-x',
      position: [3, 1.0, -1.4],
      type: 'mover',
      moveOffset: [0, 0, 1.4],
      moveSpeed: 2.2,
      movePhase: 0,
      color: '#c27849',
    },

    // === PUSHABLE PHYSICS CRATE ===
    { id: 'pushable-crate', position: [4, 0.92, 0], type: 'pushable', color: '#b45309' },

    // === ESSENTIAL GOLDEN GATES (2 required removals) ===
    { id: 'removable-0', position: [0, 1, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [2, 1, 0], type: 'removable', color: '#FFD700' },

    // === DECOY BLOCKS (leave alone for 3 stars!) ===
    { id: 'decoy-arch-0', position: [0, 2, -2], type: 'removable', color: '#FFD700' },
    { id: 'decoy-arch-1', position: [2, 2, 0], type: 'removable', color: '#FFD700' },
    { id: 'decoy-side', position: [5, 2, -1], type: 'removable', color: '#FFD700' },
  ],
};

export default level6;
