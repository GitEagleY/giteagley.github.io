import type { LevelData } from './types';

/**
 * Level 9 — "Spring Canyon" (meadow)
 * Cascade of 3 stepped floating islands (y=1.0 -> y=0.5 -> y=0.0) supported by stone canyon pillars,
 * linked by two directional emerald spring boosters across twin 2-tile canyon gaps.
 */
const level9: LevelData = {
  id: 9,
  name: 'Spring Canyon',
  theme: 'meadow',
  parTime: 13,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  timeLimit: 36,
  description:
    'Vault across twin stepped canyon islands with emerald spring pads, then smash the wooden crate at the base!',
  mechanicTip: {
    id: 'booster',
    title: 'Spring Boosters',
    body: 'Directional emerald pads launch the sphere high across floor gaps — even at Slow speed!',
    hint: 'Clear the gate before the jump pad!',
    icon: 'booster',
  },
  ballStart: [-4, 3.5, -5],
  finishPosition: [-4, 0.5, 5],
  launchDirection: [0, 0, 1],
  blocks: [
    // === ISLAND 1: HIGH PLATEAU (y=1.0) ===
    // Start lane (+Z): x=-4, z=-5..-2
    ...[-5, -4, -3, -2].map((z) => ({
      id: `f1-z-${z}`,
      position: [-4, 1.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#4ade80',
    })),
    // Launch runway (+X): x=-3..-1, z=-2
    ...[-3, -2, -1].map((x) => ({
      id: `f1-x-${x}`,
      position: [x, 1.0, -2] as [number, number, number],
      type: 'floor' as const,
      color: '#4ade80',
    })),
    // Fake branch spur on Island 1 (-Z from x=-2): z=-3..-4
    ...[-3, -4].map((z) => ({
      id: `f1-fake-${z}`,
      position: [-2, 1.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),

    // Island 1 walls (omit [-5,2,-2] & [-4,2,-1] for bounce-1)
    { id: 'w1-start', position: [-4, 2.0, -6], type: 'static', color: '#5a9c5a' },
    ...[-5, -4, -3].map((z) => ({
      id: `w1-l-${z}`,
      position: [-5, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[-5, -4, -3].map((z) => ({
      id: `w1-r-${z}`,
      position: [-3, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[-3, -2, -1].map((x) => ({
      id: `w1-b-${x}`,
      position: [x, 2.0, -1] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    { id: 'w1-t-m1', position: [-1, 2.0, -3], type: 'static', color: '#5a9c5a' },
    // Island 1 fake branch dead-end enclosure
    { id: 'w1-fake-r', position: [-1, 2.0, -4], type: 'static', color: '#5a9c5a' },
    { id: 'w1-fake-end', position: [-2, 2.0, -5], type: 'static', color: '#5a9c5a' },

    // Stone canyon pillars under Island 1
    ...[0.0, -1.0].flatMap((y) => [
      { id: `pil-1a-${y}`, position: [-4, y, -5] as [number, number, number], type: 'static' as const, color: '#64748b' },
      { id: `pil-1b-${y}`, position: [-4, y, -2] as [number, number, number], type: 'static' as const, color: '#64748b' },
      { id: `pil-1c-${y}`, position: [-1, y, -2] as [number, number, number], type: 'static' as const, color: '#64748b' },
    ]),

    // === ISLAND 2: MID CANYON LEDGE (y=0.5) ===
    // Landing runway (+X): x=2..5, z=-2 (2-tile gap at x=0,1)
    ...[2, 3, 4, 5].map((x) => ({
      id: `f2-x1-${x}`,
      position: [x, 0.5, -2] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Mid spine (+Z): x=5, z=-1..2
    ...[-1, 0, 1, 2].map((z) => ({
      id: `f2-z-${z}`,
      position: [5, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Return launch runway (-X): x=4..2, z=2
    ...[4, 3, 2].map((x) => ({
      id: `f2-x2-${x}`,
      position: [x, 0.5, 2] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Fake branch spur on Island 2 (+Z from x=3): z=3..4
    ...[3, 4].map((z) => ({
      id: `f2-fake-${z}`,
      position: [3, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#2f7a2f',
    })),

    // Island 2 walls (omit [5,1.5,-3] & [6,1.5,-2] for bounce-2; omit [6,1.5,2] & [5,1.5,3] for bounce-3)
    ...[2, 3, 4].map((x) => ({
      id: `w2-t1-${x}`,
      position: [x, 1.5, -3] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[2, 3, 4].map((x) => ({
      id: `w2-b1-${x}`,
      position: [x, 1.5, -1] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[0, 1].map((z) => ({
      id: `w2-zl-${z}`,
      position: [4, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[-1, 0, 1].map((z) => ({
      id: `w2-zr-${z}`,
      position: [6, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[2, 3].map((x) => ({
      id: `w2-t2-${x}`,
      position: [x, 1.5, 1] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    { id: 'w2-b2-4', position: [4, 1.5, 3], type: 'static', color: '#5a9c5a' },
    { id: 'w2-b2-2', position: [2, 1.5, 3], type: 'static', color: '#5a9c5a' },
    // Island 2 fake branch dead-end enclosure
    { id: 'w2-fake-l', position: [2, 1.5, 4], type: 'static', color: '#5a9c5a' },
    { id: 'w2-fake-r', position: [4, 1.5, 4], type: 'static', color: '#5a9c5a' },
    { id: 'w2-fake-end', position: [3, 1.5, 5], type: 'static', color: '#5a9c5a' },

    // Stone canyon pillars under Island 2
    ...[-0.5, -1.5].flatMap((y) => [
      { id: `pil-2a-${y}`, position: [2, y, -2] as [number, number, number], type: 'static' as const, color: '#64748b' },
      { id: `pil-2b-${y}`, position: [5, y, -2] as [number, number, number], type: 'static' as const, color: '#64748b' },
      { id: `pil-2c-${y}`, position: [5, y, 2] as [number, number, number], type: 'static' as const, color: '#64748b' },
      { id: `pil-2d-${y}`, position: [2, y, 2] as [number, number, number], type: 'static' as const, color: '#64748b' },
    ]),

    // === ISLAND 3: VALLEY FLOOR (y=0.0) ===
    // Landing runway (-X): x=-1..-4, z=2 (2-tile gap at x=1,0)
    ...[-1, -2, -3, -4].map((x) => ({
      id: `f3-x-${x}`,
      position: [x, 0.0, 2] as [number, number, number],
      type: 'floor' as const,
      color: '#2f7a2f',
    })),
    // Finish lane (+Z): x=-4, z=3..6
    ...[3, 4, 5, 6].map((z) => ({
      id: `f3-z-${z}`,
      position: [-4, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#2f7a2f',
    })),
    // Fake branch spur on Island 3 (+X from z=4): x=-3..-2
    ...[-3, -2].map((x) => ({
      id: `f3-fake-${x}`,
      position: [x, 0.0, 4] as [number, number, number],
      type: 'floor' as const,
      color: '#276727',
    })),

    // Island 3 walls (omit [-5,1,2] & [-4,1,1] for bounce-4)
    ...[-1, -2, -3].map((x) => ({
      id: `w3-t-${x}`,
      position: [x, 1.0, 1] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[-1, -2, -3].map((x) => ({
      id: `w3-b-${x}`,
      position: [x, 1.0, 3] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[3, 4, 5, 6].map((z) => ({
      id: `w3-l-${z}`,
      position: [-5, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    ...[5, 6].map((z) => ({
      id: `w3-r-${z}`,
      position: [-3, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#5a9c5a',
    })),
    { id: 'w3-end', position: [-4, 1.0, 7], type: 'static', color: '#5a9c5a' },
    // Island 3 fake branch dead-end enclosure
    { id: 'w3-fake-b', position: [-2, 1.0, 5], type: 'static', color: '#5a9c5a' },
    { id: 'w3-fake-end', position: [-1, 1.0, 4], type: 'static', color: '#5a9c5a' },

    // Stone canyon pillars under Island 3
    ...[-1.0, -2.0].flatMap((y) => [
      { id: `pil-3a-${y}`, position: [-1, y, 2] as [number, number, number], type: 'static' as const, color: '#64748b' },
      { id: `pil-3b-${y}`, position: [-4, y, 2] as [number, number, number], type: 'static' as const, color: '#64748b' },
      { id: `pil-3c-${y}`, position: [-4, y, 6] as [number, number, number], type: 'static' as const, color: '#64748b' },
    ]),

    // === TWIN SPRING BOOSTERS ===
    {
      id: 'booster-1',
      position: [-1, 1.5, -2],
      type: 'booster',
      boostDirection: [1, 0, 0],
      boostSpeed: 6.5,
      boostUp: 2.4,
    },
    {
      id: 'booster-2',
      position: [2, 1.0, 2],
      type: 'booster',
      boostDirection: [-1, 0, 0],
      boostSpeed: 6.5,
      boostUp: 2.4,
    },

    // === FOUR CRISP 90° DEFLECTORS ===
    // Island 1: +Z -> +X
    {
      id: 'bounce-1',
      position: [-4.325, 2.0, -1.675],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Island 2: +X -> +Z
    {
      id: 'bounce-2',
      position: [5.325, 1.5, -2.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Island 2: +Z -> -X
    {
      id: 'bounce-3',
      position: [5.325, 1.5, 2.325],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },
    // Island 3: -X -> +Z
    {
      id: 'bounce-4',
      position: [-4.325, 1.0, 1.675],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#4ade80',
    },

    // Pushable crate on valley exit lane
    { id: 'pushable-9', position: [-4, 0.92, 5.1], type: 'pushable', color: '#b45309' },

    // === ESSENTIAL GOLDEN GATES (3) ===
    { id: 'removable-0', position: [-4, 2.0, -3], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [5, 1.5, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [-4, 1.0, 3], type: 'removable', color: '#FFD700' },

    // === REAL BRANCH DECOYS (3) ===
    { id: 'decoy-branch-1', position: [-2, 2.0, -3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-branch-2', position: [3, 1.5, 3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-branch-3', position: [-3, 1.0, 4], type: 'removable', color: '#FFD700' },
  ],
};

export default level9;
