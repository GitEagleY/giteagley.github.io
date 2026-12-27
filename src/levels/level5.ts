import type { LevelData } from './types';

/**
 * Level 5 — "The Gauntlet" (volcanic theme)
 *
 * Introduces Electric Zappers ('zapper') as a genuine puzzle hazard:
 * • A glowing golden 45° deflector sits in front of an ALWAYS-ON zapper on the center lane.
 * • If you mistakenly remove that golden deflector, the sphere rolls straight into the zapper!
 * • Leave it intact to detour onto the right volcanic lane, press the red floor button to power
 *   down the finish-line zapper, and blast through the remaining gates to the goal.
 */

const col = (x: number, z: number, maxY: number) =>
  Array.from({ length: maxY }, (_, yi) => ({
    id: `col-${x > 0 ? 'r' : 'l'}-${Math.abs(x)}-z${z}-y${yi + 1}`,
    position: [x, yi + 1, z] as [number, number, number],
    type: 'static' as const,
    color: '#7f1d1d',
  }));

const level5: LevelData = {
  id: 5,
  name: 'The Gauntlet',
  theme: 'volcanic',
  parTime: 10,
  optimalRemovals: 4,
  solution: ['removable-0', 'removable-1', 'removable-2', 'removable-3'],
  timeLimit: 40,
  description:
    'Don\'t remove the golden deflector or you\'ll roll straight into a live zapper! Detour to press the red button.',
  mechanicTip: {
    id: 'zapper',
    title: 'Electric Zappers',
    body: 'Blue hazard pads zap the sphere on contact! Keep the angled golden block intact to detour around the live zapper and press the red button.',
    hint: 'Avoid removing the angled golden block!',
    icon: 'zapper',
  },
  ballStart: [0, 2.5, -5],
  finishPosition: [2, 0.5, 5],
  launchDirection: [0, 0, 1],

  blocks: [
    // Entry lane floor (x = 0, z = -5..1)
    ...Array.from({ length: 7 }, (_, zi) => ({
      id: `floor-c-z${zi - 5}`,
      position: [0, 0, zi - 5] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),

    // Bridge floor connecting x = 0 to x = 2 at z = -2
    { id: 'floor-bridge-1', position: [1, 0, -2], type: 'floor', color: '#7f1d1d' },

    // Right gauntlet lane floor (x = 2, z = -2..5)
    ...Array.from({ length: 8 }, (_, zi) => ({
      id: `floor-r-z${zi - 2}`,
      position: [2, 0, zi - 2] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),

    // Left outer wall along entry lane (omit [-1,1,-2] where decoy-deflector forms the corner wall)
    ...[-5, -4, -3, -1, 0, 1].map((z) => ({
      id: `wall-l-z${z}`,
      position: [-1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),

    // Divider wall between entry lane & right lane (x = 1, open at z = -2)
    ...[-5, -4, -3, -1, 0, 1, 2, 3, 4, 5].map((z) => ({
      id: `wall-mid-z${z}`,
      position: [1, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),

    // Right outer wall (omit [3,1,-2] where bounce-detour-1 forms the corner wall)
    ...[-1, 0, 1, 2, 3, 4, 5].map((z) => ({
      id: `wall-r-z${z}`,
      position: [3, 1, z] as [number, number, number],
      type: 'static' as const,
      color: '#b91c1c',
    })),

    // Caps & backstops (omit [2,1,-3] where bounce-detour-1 meets the corner)
    { id: 'wall-back-c', position: [0, 1, -6], type: 'static', color: '#dc2626' },
    { id: 'wall-trap-end', position: [0, 1, 2], type: 'static', color: '#7f1d1d' },
    { id: 'wall-end-r', position: [2, 1, 6], type: 'static', color: '#dc2626' },

    // Decorative volcanic columns flanking the gauntlet
    ...col(-2, -4, 1),
    ...col(-2, -1, 2),
    ...col(4, 0, 2),
    ...col(4, 3, 3),
    ...col(4, 5, 4),

    // === GOLDEN DEFLECTOR (DECOY — LEAVE INTACT!) ===
    // Deflects +Z (x=0) -> +X (z=-2) onto the right lane.
    // Removing it sends the ball straight into the ALWAYS-ON zapper at [0, 0.5, 0]!
    {
      id: 'decoy-deflector',
      position: [-0.325, 1.0, -1.675],
      rotation: [0, -Math.PI / 4, 0],
      type: 'removable',
      shape: 'bumper',
      color: '#FFD700',
    },

    // Turn +X (z=-2) -> +Z (x=2)
    {
      id: 'bounce-detour-1',
      position: [2.325, 1.0, -2.325],
      rotation: [0, -Math.PI / 4, 0],
      type: 'static',
      shape: 'bumper',
      color: '#4ade80',
    },

    // === ELECTRIC ZAPPERS & RED FLOOR BUTTON ===
    // Always-on trap zapper on center lane — catches players who remove decoy-deflector!
    { id: 'zapper-trap', position: [0, 0.5, 0], type: 'zapper' },
    // Red button on the right lane (integer floor center!) powers down the finish-line zapper
    { id: 'button-gauntlet', position: [2, 0.5, 0], type: 'button', buttonId: 'btn-gauntlet' },
    { id: 'zapper-finish', position: [2, 0.5, 3], type: 'zapper', controlledBy: 'btn-gauntlet' },

    // === ESSENTIAL GOLDEN GATES (4 required removals) ===
    { id: 'removable-0', position: [0, 1, -3.5], type: 'removable', color: '#FFD700' },
    { id: 'removable-1', position: [2, 1, -1], type: 'removable', color: '#FFD700' },
    { id: 'removable-2', position: [2, 1, 2], type: 'removable', color: '#FFD700' },
    { id: 'removable-3', position: [2, 1, 4.2], type: 'removable', color: '#FFD700' },

    // === OVERHEAD ARCH DECOYS ===
    { id: 'decoy-arch-0', position: [0, 2, -3.5], type: 'removable', color: '#FFD700' },
    { id: 'decoy-arch-1', position: [2, 2, 2], type: 'removable', color: '#FFD700' },
  ],
};

export default level5;
