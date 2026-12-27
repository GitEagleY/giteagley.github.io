import type { LevelData } from './types';

/**
 * Level 10 — "Warp Pipes" (copper)
 * Three elevated copper towers (y=1.5 -> y=0.5 -> y=0.0) supported by copper/stone pillars,
 * linked by two paired teleport portal relays (cyan A->B, violet C->D).
 */
const level10: LevelData = {
  id: 10,
  name: 'Warp Pipes',
  theme: 'copper',
  parTime: 13,
  optimalRemovals: 3,
  solution: ['removable-0', 'removable-1', 'removable-2'],
  timeLimit: 36,
  description:
    'Descend three copper towers through twin cyan and violet warp portals to reach the courtyard finish!',
  mechanicTip: {
    id: 'portal',
    title: 'Warp Portals',
    body: 'Paired portal rings teleport the sphere across disconnected islands and redirect your momentum.',
    hint: 'Enter the cyan ring to cross the void!',
    icon: 'portal',
  },
  ballStart: [-5, 4.0, -4],
  finishPosition: [1, 0.5, 6],
  launchDirection: [1, 0, 0],
  blocks: [
    // === TOWER A: HIGH COPPER SPIRE (y=1.5) ===
    // Entry leg (+X): x=-5..-2, z=-4
    ...[-5, -4, -3, -2].map((x) => ({
      id: `fa-x-${x}`,
      position: [x, 1.5, -4] as [number, number, number],
      type: 'floor' as const,
      color: '#d97706',
    })),
    // Portal A leg (+Z): x=-2, z=-3..-1
    ...[-3, -2, -1].map((z) => ({
      id: `fa-z-${z}`,
      position: [-2, 1.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#d97706',
    })),
    // Fake branch on Tower A (+Z from x=-4): z=-3..-2
    ...[-3, -2].map((z) => ({
      id: `fa-fake-${z}`,
      position: [-4, 1.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#b45309',
    })),

    // Tower A walls (omit [-2,2.5,-5] & [-1,2.5,-4] for bounce-a1)
    { id: 'wa-start', position: [-6, 2.5, -4], type: 'static', color: '#78716c' },
    ...[-5, -4, -3].map((x) => ({
      id: `wa-t-${x}`,
      position: [x, 2.5, -5] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    { id: 'wa-b-m5', position: [-5, 2.5, -3], type: 'static', color: '#78716c' },
    { id: 'wa-b-m3', position: [-3, 2.5, -3], type: 'static', color: '#78716c' },
    ...[-2, -1].map((z) => ({
      id: `wa-zl-${z}`,
      position: [-3, 2.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[-3, -2, -1].map((z) => ({
      id: `wa-zr-${z}`,
      position: [-1, 2.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    { id: 'wa-end', position: [-2, 2.5, 0], type: 'static', color: '#78716c' },
    // Tower A fake branch dead-end enclosure
    { id: 'wa-fake-l', position: [-5, 2.5, -2], type: 'static', color: '#78716c' },
    { id: 'wa-fake-end', position: [-4, 2.5, -1], type: 'static', color: '#78716c' },

    // Copper support pillars under Tower A
    ...[0.5, -0.5, -1.5].flatMap((y) => [
      { id: `pila-1-${y}`, position: [-5, y, -4] as [number, number, number], type: 'static' as const, color: '#9a5b32' },
      { id: `pila-2-${y}`, position: [-2, y, -4] as [number, number, number], type: 'static' as const, color: '#9a5b32' },
      { id: `pila-3-${y}`, position: [-2, y, -1] as [number, number, number], type: 'static' as const, color: '#9a5b32' },
    ]),

    // === TOWER B: MID COPPER RELAY (y=0.5) ===
    // Portal B exit leg (+Z): x=3, z=-4..0
    ...[-4, -3, -2, -1, 0].map((z) => ({
      id: `fb-z-${z}`,
      position: [3, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#c27849',
    })),
    // Portal C leg (+X): x=4..6, z=0
    ...[4, 5, 6].map((x) => ({
      id: `fb-x-${x}`,
      position: [x, 0.5, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#c27849',
    })),
    // Fake branch on Tower B (-Z from x=5): z=-1..-2
    ...[-1, -2].map((z) => ({
      id: `fb-fake-${z}`,
      position: [5, 0.5, z] as [number, number, number],
      type: 'floor' as const,
      color: '#9a5b32',
    })),

    // Tower B walls (omit [2,1.5,0] & [3,1.5,1] for bounce-b1)
    { id: 'wb-back', position: [3, 1.5, -5], type: 'static', color: '#78716c' },
    ...[-4, -3, -2, -1].map((z) => ({
      id: `wb-zl-${z}`,
      position: [2, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[-4, -3, -2, -1].map((z) => ({
      id: `wb-zr-${z}`,
      position: [4, 1.5, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[4, 5, 6].map((x) => ({
      id: `wb-xb-${x}`,
      position: [x, 1.5, 1] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    { id: 'wb-xt-6', position: [6, 1.5, -1], type: 'static', color: '#78716c' },
    { id: 'wb-end', position: [7, 1.5, 0], type: 'static', color: '#78716c' },
    // Tower B fake branch dead-end enclosure
    { id: 'wb-fake-r', position: [6, 1.5, -2], type: 'static', color: '#78716c' },
    { id: 'wb-fake-end', position: [5, 1.5, -3], type: 'static', color: '#78716c' },

    // Copper support pillars under Tower B
    ...[-0.5, -1.5].flatMap((y) => [
      { id: `pilb-1-${y}`, position: [3, y, -4] as [number, number, number], type: 'static' as const, color: '#9a5b32' },
      { id: `pilb-2-${y}`, position: [3, y, 0] as [number, number, number], type: 'static' as const, color: '#9a5b32' },
      { id: `pilb-3-${y}`, position: [6, y, 0] as [number, number, number], type: 'static' as const, color: '#9a5b32' },
    ]),

    // === TOWER C: LOWER COURTYARD (y=0.0) ===
    // Portal D exit leg (-X): x=5..1, z=4
    ...[5, 4, 3, 2, 1].map((x) => ({
      id: `fc-x-${x}`,
      position: [x, 0.0, 4] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Finish lane (+Z): x=1, z=5..7
    ...[5, 6, 7].map((z) => ({
      id: `fc-z-${z}`,
      position: [1, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#3a8c3a',
    })),
    // Fake branch on Tower C (+Z from x=4): z=5..6
    ...[5, 6].map((z) => ({
      id: `fc-fake-${z}`,
      position: [4, 0.0, z] as [number, number, number],
      type: 'floor' as const,
      color: '#2f7a2f',
    })),

    // Tower C walls (omit [0,1,4] & [1,1,3] for bounce-c1)
    { id: 'wc-back', position: [6, 1.0, 4], type: 'static', color: '#78716c' },
    ...[2, 3, 4, 5].map((x) => ({
      id: `wc-xt-${x}`,
      position: [x, 1.0, 3] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[2, 3, 5].map((x) => ({
      id: `wc-xb-${x}`,
      position: [x, 1.0, 5] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[5, 6, 7].map((z) => ({
      id: `wc-zl-${z}`,
      position: [0, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    ...[6, 7].map((z) => ({
      id: `wc-zr-${z}`,
      position: [2, 1.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#78716c',
    })),
    { id: 'wc-end', position: [1, 1.0, 8], type: 'static', color: '#78716c' },
    // Tower C fake branch dead-end enclosure
    { id: 'wc-fake-l', position: [3, 1.0, 6], type: 'static', color: '#78716c' },
    { id: 'wc-fake-r', position: [5, 1.0, 6], type: 'static', color: '#78716c' },
    { id: 'wc-fake-end', position: [4, 1.0, 7], type: 'static', color: '#78716c' },

    // Copper support pillars under Tower C
    ...[-1.0, -2.0].flatMap((y) => [
      { id: `pilc-1-${y}`, position: [5, y, 4] as [number, number, number], type: 'static' as const, color: '#9a5b32' },
      { id: `pilc-2-${y}`, position: [1, y, 4] as [number, number, number], type: 'static' as const, color: '#9a5b32' },
      { id: `pilc-3-${y}`, position: [1, y, 7] as [number, number, number], type: 'static' as const, color: '#9a5b32' },
    ]),

    // === TWO PAIRS OF WARP PORTALS ===
    // Pair 1 (Cyan): Tower A -> Tower B (+Z)
    {
      id: 'portal-a',
      position: [-2, 2.0, -1],
      type: 'portal',
      portalId: 'A',
      targetPortalId: 'B',
      exitDirection: [0, 0, 1],
      portalColor: '#38bdf8',
    },
    {
      id: 'portal-b',
      position: [3, 1.0, -4],
      type: 'portal',
      portalId: 'B',
      targetPortalId: 'A',
      exitDirection: [0, 0, 1],
      portalColor: '#38bdf8',
    },
    // Pair 2 (Violet): Tower B -> Tower C (-X)
    {
      id: 'portal-c',
      position: [6, 1.0, 0],
      type: 'portal',
      portalId: 'C',
      targetPortalId: 'D',
      exitDirection: [-1, 0, 0],
      portalColor: '#a855f7',
    },
    {
      id: 'portal-d',
      position: [5, 0.5, 4],
      type: 'portal',
      portalId: 'D',
      targetPortalId: 'C',
      exitDirection: [-1, 0, 0],
      portalColor: '#a855f7',
    },

    // === THREE CRISP 90° DEFLECTORS ===
    // Tower A: +X -> +Z
    {
      id: 'bounce-a1',
      position: [-1.675, 2.5, -4.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#c27849',
    },
    // Tower B: +Z -> +X
    {
      id: 'bounce-b1',
      position: [2.675, 1.5, 0.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#c27849',
    },
    // Tower C: -X -> +Z
    {
      id: 'bounce-c1',
      position: [0.675, 1.0, 3.675],
      rotation: [0, Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      size: [1.42, 0.95, 0.22],
      color: '#c27849',
    },

    // Pushable crate on lower courtyard exit lane
    { id: 'pushable-10', position: [1, 0.92, 6.2], type: 'pushable', color: '#b45309' },

    // === ESSENTIAL GOLDEN GATES (3) ===
    { id: 'removable-0', position: [-3, 2.5, -4], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [3, 1.5, -2], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [3, 1.0, 4], type: 'removable', color: '#FFD700' },

    // === REAL BRANCH DECOYS (3) ===
    { id: 'decoy-a', position: [-4, 2.5, -3], type: 'removable', color: '#FFD700' },
    { id: 'decoy-b', position: [5, 1.5, -1], type: 'removable', color: '#FFD700' },
    { id: 'decoy-c', position: [4, 1.0, 5], type: 'removable', color: '#FFD700' },
  ],
};

export default level10;
