import type { LevelData } from './types';

/**
 * Level 6 — "Copper Curves" (copper Mekorama diorama)
 *
 * Two-tier hairpin U-turn + ramp descent:
 *   Upper tier (y=1.0): +Z -> curve -> +X -> curve -> -Z
 *   Ramp descent (y=1.0 -> 0.5 -> 0.0) along -Z
 *   Lower tier (y=0.0): -Z -> 45° bumper -> -X past pushable crate to finish
 */
const level6: LevelData = {
  id: 6,
  name: 'Copper Curves',
  theme: 'copper',
  parTime: 16,
  optimalRemovals: 3,
  solution: ['removable-upper', 'removable-mid', 'removable-lower'],
  solutionObstaclesMoving: false,
  timeLimit: 40,
  description:
    'Sweep around the elevated copper hairpin, descend the terraced ramp, and freeze the sliding O-blocks with MOVERS (or M)!',
  mechanicTip: {
    id: 'mover',
    title: 'Moving Obstacles',
    body: 'Copper blocks with "O" handles slide on rails. Tap them, press M, or use the MOVERS toggle to pause/resume anytime — it\'s free!',
    hint: 'Pause MOVERS or time your roll!',
    icon: 'mover',
  },
  ballStart: [-2, 3.5, -4],
  finishPosition: [-3, 0.5, -5],
  launchDirection: [0, 0, 1],
  blocks: [
    // === UPPER TIER FLOOR (y = 1.0) ===
    // Lane 1 (+Z): x = -2, z = -4..1
    ...[-4, -3, -2, -1, 0, 1].map((z) => ({
      id: `floor-u1-${z}`,
      position: [-2, 1.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Hairpin bridge (+X): x = -1..2, z = 1
    ...[-1, 0, 1, 2].map((x) => ({
      id: `floor-u2-${x}`,
      position: [x, 1.0, 1] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Upper return landing before ramp: x = 2, z = 0
    { id: 'floor-u3-0', position: [2, 1.0, 0], type: 'floor', color: '#3a8c3a' },

    // Fake upper balcony branch (decoy dead-end at x = 0, z = 2..3)
    { id: 'floor-decoy-u-2', position: [0, 1.0, 2], type: 'floor', color: '#2f7330' },
    { id: 'floor-decoy-u-3', position: [0, 1.0, 3], type: 'floor', color: '#2f7330' },

    // === TERRACED RAMP DESCENT (x = 2, rolling -Z: y = 1.0 -> 0.5 -> 0.0) ===
    {
      id: 'ramp-upper',
      position: [2, 0.75, -1],
      rotation: [-Math.PI / 14, 0, 0],
      type: 'floor',
      color: '#b45309',
    },
    { id: 'floor-mid-landing', position: [2, 0.5, -2], type: 'floor', color: '#4d7c0f' },
    {
      id: 'ramp-lower',
      position: [2, 0.25, -3],
      rotation: [-Math.PI / 14, 0, 0],
      type: 'floor',
      color: '#b45309',
    },

    // === LOWER TIER FLOOR (y = 0.0) ===
    // Lower -Z run: x = 2, z = -4..-5
    { id: 'floor-l1-m4', position: [2, 0.0, -4], type: 'floor', color: '#3a8c3a' },
    { id: 'floor-l1-m5', position: [2, 0.0, -5], type: 'floor', color: '#3a8c3a' },
    // Lower -X run to finish: z = -5, x = 1..-3
    ...[1, 0, -1, -2, -3].map((x) => ({
      id: `floor-l2-${x}`,
      position: [x, 0.0, -5] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),

    // Fake lower dead-end bay (decoy branch at x = 1, z = -6..-7)
    { id: 'floor-decoy-l-m6', position: [1, 0.0, -6], type: 'floor', color: '#2f7330' },
    { id: 'floor-decoy-l-m7', position: [1, 0.0, -7], type: 'floor', color: '#2f7330' },

    // === UPPER TIER WALLS (y = 2.0) ===
    { id: 'wall-start-back', position: [-2, 2.0, -5], type: 'static', color: '#78716c' },
    // Left wall of Lane 1 (omit z=-2 for mover-upper, omit z=0 & z=1 for curve-1)
    ...[-4, -3, -1].map((z) => ({
      id: `wall-u1-l-${z}`,
      position: [-3, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    // Right wall of Lane 1
    ...[-4, -3, -2, -1, 0].map((z) => ({
      id: `wall-u1-r-${z}`,
      position: [-1, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    // Hairpin bridge inner/outer walls (omit [-1,2,2] for curve-1; [0,2,2] is decoy!)
    { id: 'wall-u2-n-0', position: [0, 2.0, 0], type: 'static', color: '#78716c' },
    { id: 'wall-u2-n-1', position: [1, 2.0, 0], type: 'static', color: '#78716c' },
    { id: 'wall-u2-s-1', position: [1, 2.0, 2], type: 'static', color: '#78716c' },
    { id: 'wall-u3-r-0', position: [3, 2.0, 0], type: 'static', color: '#78716c' },
    // Walls framing fake upper balcony
    { id: 'wall-decoy-u-l2', position: [-1, 2.0, 3], type: 'static', color: '#57534e' },
    { id: 'wall-decoy-u-r2', position: [1, 2.0, 3], type: 'static', color: '#57534e' },
    { id: 'wall-decoy-u-end', position: [0, 2.0, 4], type: 'static', color: '#57534e' },

    // === RAMP SIDE WALLS ===
    { id: 'wall-ramp-u-l', position: [1, 1.75, -1], type: 'static', color: '#78716c' },
    { id: 'wall-ramp-u-r', position: [3, 1.75, -1], type: 'static', color: '#78716c' },
    { id: 'wall-mid-l', position: [1, 1.5, -2], type: 'static', color: '#78716c' },
    { id: 'wall-mid-r', position: [3, 1.5, -2], type: 'static', color: '#78716c' },
    { id: 'wall-ramp-d-l', position: [1, 1.25, -3], type: 'static', color: '#78716c' },
    { id: 'wall-ramp-d-r', position: [3, 1.25, -3], type: 'static', color: '#78716c' },

    // === LOWER TIER WALLS (y = 1.0) ===
    // Lower -Z lane (omit [3,1,-4] for mover-lower, omit [2,1,-6] & [3,1,-5] for bounce-lower)
    { id: 'wall-l1-l-m4', position: [1, 1.0, -4], type: 'static', color: '#78716c' },
    // Lower -X lane walls (north z=-6, south z=-4; [1,1,-6] is decoy!)
    ...[0, -1, -2, -3].map((x) => ({
      id: `wall-l2-n-${x}`,
      position: [x, 1.0, -6] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[0, -1, -3].map((x) => ({
      id: `wall-l2-s-${x}`,
      position: [x, 1.0, -4] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    { id: 'wall-end', position: [-4, 1.0, -5], type: 'static', color: '#78716c' },
    // Walls framing fake lower bay
    { id: 'wall-decoy-l-l', position: [0, 1.0, -7], type: 'static', color: '#57534e' },
    { id: 'wall-decoy-l-r', position: [2, 1.0, -7], type: 'static', color: '#57534e' },
    { id: 'wall-decoy-l-end', position: [1, 1.0, -8], type: 'static', color: '#57534e' },

    // === THREE ZERO-OVERLAP REDIRECTS (2 SMOOTH CURVES + 1 BUMPER) ===
    // Curve 1: +Z (x=-2) -> +X (z=1) on Upper Tier
    {
      id: 'curve-1',
      position: [-1.55, 2.0, 0.55],
      rotation: [0, -Math.PI / 2, 0],
      type: 'static',
      shape: 'curve',
      curveRadius: 0.9,
      color: '#c27849',
    },
    // Bumper 2: +X (z=1) -> -Z (x=2) completing 180° hairpin on Upper Tier
    {
      id: 'bounce-hairpin',
      position: [2.325, 2.0, 1.325],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Bumper 3: -Z (x=2) -> -X (z=-5) on Lower Tier
    {
      id: 'bounce-lower',
      position: [2.325, 1.0, -5.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // === ARCHITECTURAL COPPER & STONE SUPPORT PILLARS UNDER UPPER TIER (y = 0.0) ===
    { id: 'pillar-u-nw', position: [-2, 0.0, -4], type: 'static', color: '#9a5b32' },
    { id: 'pillar-u-w', position: [-2, 0.0, -1], type: 'static', color: '#57534e' },
    { id: 'pillar-u-sw', position: [-2, 0.0, 1], type: 'static', color: '#9a5b32' },
    { id: 'pillar-u-mid', position: [0, 0.0, 1], type: 'static', color: '#57534e' },
    { id: 'pillar-u-se', position: [2, 0.0, 1], type: 'static', color: '#9a5b32' },

    // === TWO KINEMATIC COPPER MOVERS (swept paths strictly clear of static walls) ===
    {
      id: 'mover-upper',
      position: [-3.4, 2.0, -2],
      type: 'mover',
      moveOffset: [1.4, 0, 0],
      moveSpeed: 2.0,
      movePhase: 0,
      color: '#c27849',
    },
    {
      id: 'mover-lower',
      position: [3.4, 1.0, -4],
      type: 'mover',
      moveOffset: [-1.4, 0, 0],
      moveSpeed: 2.2,
      movePhase: 0,
      color: '#c27849',
    },

    // === DYNAMIC PUSHABLE CRATE (on lower -X straightaway before finish) ===
    { id: 'pushable-crate', position: [-2.1, 0.92, -5], type: 'pushable', color: '#b45309' },

    // === ESSENTIAL GOLDEN GATES (3 required removals) ===
    { id: 'removable-upper', position: [-2, 2.0, -1], type: 'removable', color: '#FFD700' },
    { id: 'removable-mid', position: [1, 1.0, -5], type: 'removable', color: '#FFD700' },
    { id: 'removable-lower', position: [-1, 1.0, -5], type: 'removable', color: '#FFD700' },

    // === REAL BRANCHING DECOY BLOCKS (fake balcony & dead-end bay) ===
    { id: 'decoy-branch-upper', position: [0, 2.0, 2], type: 'removable', color: '#FFD700' },
    { id: 'decoy-branch-lower', position: [1, 1.0, -6], type: 'removable', color: '#FFD700' },
  ],
};

export default level6;
