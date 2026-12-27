import type { LevelData } from './types';

const level3: LevelData = {
  id: 3,
  name: 'The Covered Tunnel',
  theme: 'autumn',
  parTime: 12,
  optimalRemovals: 1,
  solution: ['removable-0'],
  timeLimit: 35,
  description: 'A solid roof hides the deflector inside — and a wooden crate sits on the exit lane!',
  mechanicTip: {
    id: 'pushable',
    title: 'Pushable Crates',
    body: 'Brown wooden crates have real physics mass. Your heavy metallic sphere will smash right through them!',
    hint: 'Clear the golden gate and watch the crate fly!',
    icon: 'pushable',
  },
  ballStart: [0, 2.5, -4],
  finishPosition: [-4, 0.5, 0],
  launchDirection: [0, 0, 1],
  blocks: [
    // Main Entry & Forward Floor
    ...Array.from({ length: 8 }, (_, i) => ({ id: `floor-z-${i}`, position: [0, 0, i - 4] as [number, number, number], type: 'floor' as const, color: '#b45309' })),
    // Left Branch Floor (extra backstop tile at x=-5 for pushed crate)
    ...Array.from({ length: 5 }, (_, i) => ({ id: `floor-x-left-${i}`, position: [-i - 1, 0, 0] as [number, number, number], type: 'floor' as const, color: '#b45309' })),
    // Right Branch Floor
    ...Array.from({ length: 4 }, (_, i) => ({ id: `floor-x-right-${i}`, position: [i + 1, 0, 0] as [number, number, number], type: 'floor' as const, color: '#92400e' })),

    // Walls - Entry Corridor
    { id: 'wall-entry-back', position: [0, 1.0, -5], type: 'static', color: '#d97706' },
    ...[-4, -3, -2].map(z => ({ id: `wall-entry-l-${z}`, position: [-1, 1.0, z] as [number, number, number], type: 'static' as const, color: '#d97706' })),
    ...[-4, -3, -2].map(z => ({ id: `wall-entry-r-${z}`, position: [1, 1.0, z] as [number, number, number], type: 'static' as const, color: '#d97706' })),
    
    // Walls - Left Branch
    { id: 'wall-left-end', position: [-6, 1.0, 0], type: 'static', color: '#d97706' },
    ...[-1, -2, -3, -4, -5].map(x => ({ id: `wall-left-t-${x}`, position: [x, 1.0, -1] as [number, number, number], type: 'static' as const, color: '#d97706' })),
    ...[-1, -2, -3, -4, -5].map(x => ({ id: `wall-left-b-${x}`, position: [x, 1.0, 1] as [number, number, number], type: 'static' as const, color: '#d97706' })),
    
    // Walls - Right Branch
    ...[1, 2, 3, 4].map(x => ({ id: `wall-right-t-${x}`, position: [x, 1.0, -1] as [number, number, number], type: 'static' as const, color: '#b45309' })),
    ...[1, 2, 3, 4].map(x => ({ id: `wall-right-b-${x}`, position: [x, 1.0, 1] as [number, number, number], type: 'static' as const, color: '#b45309' })),
    { id: 'wall-right-end', position: [5, 1.0, 0], type: 'static', color: '#b45309' },

    // Walls - Forward Branch
    ...[2, 3].map(z => ({ id: `wall-fwd-l-${z}`, position: [-1, 1.0, z] as [number, number, number], type: 'static' as const, color: '#d97706' })),
    ...[2, 3].map(z => ({ id: `wall-fwd-r-${z}`, position: [1, 1.0, z] as [number, number, number], type: 'static' as const, color: '#d97706' })),
    { id: 'wall-fwd-end', position: [0, 1.0, 4], type: 'static', color: '#d97706' },

    // Hidden Deflector inside the tunnel
    { id: 'bounce-hidden', position: [0, 1.0, 0.6], rotation: [0, Math.PI / 4, 0], type: 'static', shape: 'bumper', color: '#4ade80' },

    // The Tunnel Roof (y=2.0)
    ...[-1, 0, 1].flatMap(x => [-1, 0, 1].map(z => ({
      id: `roof-${x}-${z}`,
      position: [x, 2.0, z] as [number, number, number],
      type: 'static' as const,
      color: '#78350f'
    }))),

    // Support Pillars for the Roof
    { id: 'pillar-roof-tl', position: [-1, 2.0, -2], type: 'static', color: '#d97706' },
    { id: 'pillar-roof-tr', position: [1, 2.0, -2], type: 'static', color: '#d97706' },

    // === ESSENTIAL PATH OBSTACLES (1 required removal) ===
    { id: 'removable-0', position: [-2, 1.0, 0], type: 'removable', color: '#FFD700' },

    // === DYNAMIC PUSHABLE CRATE (ball shoves it into the backstop) ===
    { id: 'pushable-exit', position: [-3, 0.92, 0], type: 'pushable', color: '#b45309' },

    // === OPTIONAL / DECOY PUZZLE BLOCKS ===
    // Guardrail/Dead-end decoys
    { id: 'removable-decoy-right', position: [2, 1.0, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-decoy-fwd', position: [0, 1.0, 2], type: 'removable', color: '#FFD700' },
    // Archway decoys
    { id: 'removable-arch-l', position: [-2, 2.0, 0], type: 'removable', color: '#FFD700' },
    { id: 'removable-arch-r', position: [2, 2.0, 0], type: 'removable', color: '#FFD700' },
  ],
};

export default level3;
