import type { LevelData } from './types';

/**
 * Level 6 — "Copper Curves" (copper Mekorama diorama)
 *
 * Dual zero-overlap 90° curved turns (Z-bend) + kinematic copper sliders ('mover')
 * with free MOVERS toggle + dynamic pushable crate.
 */
const level6: LevelData = {
  id: 6,
  name: 'Copper Curves',
  theme: 'copper',
  parTime: 12,
  optimalRemovals: 2,
  solution: ['removable-0', 'removable-1'],
  solutionObstaclesMoving: false,
  timeLimit: 32,
  description:
    'Copper O-blocks slide across the Z-bend! Tap them, press M, or hit MOVERS to freeze them out of your way.',
  mechanicTip: {
    id: 'mover',
    title: 'Moving Obstacles',
    body: 'Copper blocks with "O" handles slide on rails. Tap them, press M, or use the MOVERS toggle to pause/resume anytime — it\'s free!',
    hint: 'Pause MOVERS or time your roll!',
    icon: 'mover',
  },
  ballStart: [0, 2.5, -5],
  finishPosition: [4, 0.5, 4],
  launchDirection: [0, 0, 1],
  blocks: [
    // Z-segment 1 floor (x = 0, z = -5..0)
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `floor-z1-${i}`,
      position: [0, 0, i - 5] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // X-segment floor (x = 1..4, z = 0)
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `floor-x-${i}`,
      position: [i + 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Z-segment 2 floor (x = 4, z = 1..5)
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-z2-${i}`,
      position: [4, 0, i + 1] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),

    // Z-segment 1 walls (omit [-1, 1, -1] for curve-1)
    { id: 'wall-start-back', position: [0, 1, -6], type: 'static', color: '#78716c' },
    ...[-5, -4, -2].map((z) => ({
      id: `wall-z1l-${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[-5, -4, -2, -1].map((z) => ({
      id: `wall-z1r-${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),

    // X-segment walls (omit [1, 1, 1] for curve-1, [4, 1, -1] for bounce-2; gap at x=2, z=-1 for mover-x)
    { id: 'wall-xb-2', position: [2, 1, 1], type: 'static', color: '#78716c' },
    { id: 'wall-xb-3', position: [3, 1, 1], type: 'static', color: '#78716c' },

    // Z-segment 2 walls (omit [5, 1, 1] and [3, 1, 1] so curve-2 exits cleanly)
    ...[2, 3, 4, 5].map((z) => ({
      id: `wall-z2l-${z}`,
      position: [3, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[2, 3, 4, 5].map((z) => ({
      id: `wall-z2r-${z}`,
      position: [5, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    { id: 'wall-end', position: [4, 1, 6], type: 'static', color: '#78716c' },

    // Zero-overlap curved 90° turns (R = 0.90)
    {
      id: 'curve-1',
      position: [0.45, 1.0, -0.45],
      rotation: [0, -Math.PI / 2, 0],
      type: 'static',
      shape: 'curve',
      curveRadius: 0.9,
      color: '#c27849',
    },
    {
      id: 'bounce-2',
      position: [4.15, 1.0, -0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.18, 0.95, 0.2],
      color: '#4ade80',
    },

    // Kinematic copper sliders (swept range strictly clear of all static walls)
    {
      id: 'mover-z',
      position: [-1.4, 1.0, -3],
      type: 'mover',
      moveOffset: [1.4, 0, 0],
      moveSpeed: 2.0,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'mover-x',
      position: [2, 1.0, -1.4],
      type: 'mover',
      moveOffset: [0, 0, 1.4],
      moveSpeed: 2.2,
      movePhase: 0,
      color: '#c27849',
    },

    // Pushable physics crate (placed past turn 2 so ball keeps full straight-line momentum)
    { id: 'pushable-crate', position: [4, 0.92, 3.6], type: 'pushable', color: '#b45309' },

    // Essential golden gates (2 required removals)
    { id: 'removable-0', position: [0, 1, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [4, 1, 2], type: 'removable', color: '#FFD700' },

    // Decoy blocks
    { id: 'decoy-arch-0', position: [0, 2, -2], type: 'removable', color: '#FFD700' },
    { id: 'decoy-arch-1', position: [4, 2, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level6;
