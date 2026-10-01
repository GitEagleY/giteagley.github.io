import type { LevelData } from './types';

/**
 * Level 5 — "The Gauntlet"  (volcanic theme)
 *
 * Layout (top-down, Y=0 floor plane):
 *
 *        Z
 *        ^
 *   8    |    [3,8] FINISH
 *   7    |    [3,7] floor
 *   6    |    [3,6] floor      ← seg-4: x=3, z=6..8 → finish at [3,0.5,8]
 *   5    |    [3,5] Turn3 bumper deflects +Z → -X … wait, we go -X to reach x=1 finish
 *
 * Revised clean layout — all corridors are 1 tile wide (ball center on that tile):
 *
 *  Seg-1  x=0, z= -5 → -1    direction: +Z
 *  Turn-1 corner at (0,z=0): deflects +Z → +X
 *  Seg-2  z=0, x=  1 →  5    direction: +X
 *  Turn-2 corner at (x=6,0): deflects +X → +Z
 *  Seg-3  x=6, z=  1 →  5    direction: +Z
 *  Turn-3 corner at (6,z=6):  deflects +Z → -X
 *  Seg-4  z=6, x=  5 →  1    direction: -X   finish at [1, 0.5, 6]
 *
 * Bumpers sit precisely AT the corner floor tile and are inset so the
 * ball exits perfectly centred on the next corridor.
 *
 * Essential removables (5):  one per segment that physically blocks the ball,
 * placed centrally in the corridor.
 *
 * Decoy removables (6): placed visually close to walls / arches so they
 * look tempting but removing them does nothing.
 */

const level5: LevelData = {
  id: 5,
  name: 'The Gauntlet',
  theme: 'volcanic',
  parTime: 16,
  optimalRemovals: 5,
  timeLimit: 45,
  description: 'Three volcanic 45° turns and five true gatekeepers — only the real blockers stand between you and the flag!',
  ballStart:       [0, 2.5, -5],
  finishPosition:  [1, 0.5,  6],
  launchDirection: [0, 0, 1],

  blocks: [
    // ─────────────────────────────────────────────────────────────
    // FLOOR TILES  (y = 0, colour #991b1b)
    // ─────────────────────────────────────────────────────────────

    // Seg-1 floor: x=0, z=-5 to z=0
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `floor-s1-${i}`,
      position: [0, 0, i - 5] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),

    // Seg-2 floor: z=0, x=1 to x=5
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-s2-${i}`,
      position: [i + 1, 0, 0] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),

    // Corner-1 floor tile (the tile the bumper sits on)
    { id: 'floor-c1', position: [0, 0, 0], type: 'floor' as const, color: '#991b1b' },
    // Corner-2 floor tile
    { id: 'floor-c2', position: [6, 0, 0], type: 'floor' as const, color: '#991b1b' },
    // Corner-3 floor tile
    { id: 'floor-c3', position: [6, 0, 6], type: 'floor' as const, color: '#991b1b' },

    // Seg-3 floor: x=6, z=1 to z=5
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-s3-${i}`,
      position: [6, 0, i + 1] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),

    // Seg-4 floor: z=6, x=5 down to x=1
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `floor-s4-${i}`,
      position: [5 - i, 0, 6] as [number, number, number],
      type: 'floor' as const,
      color: '#991b1b',
    })),

    // ─────────────────────────────────────────────────────────────
    // OUTER WALLS  (y = 1, colour #dc2626)
    // ─────────────────────────────────────────────────────────────

    // Seg-1 left wall: x=-1, z=-5 to z=0
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `wall-s1-left-${i}`,
      position: [-1, 1, i - 5] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    // Seg-1 right wall: x=1, z=-5 to z=-1
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-s1-right-${i}`,
      position: [1, 1, i - 5] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),

    // Seg-2 top wall: z=-1, x=1 to x=5
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-s2-top-${i}`,
      position: [i + 1, 1, -1] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    // Seg-2 bottom wall: z=1, x=1 to x=5
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-s2-bot-${i}`,
      position: [i + 1, 1, 1] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),

    // Seg-3 left wall: x=5, z=1 to z=5
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-s3-left-${i}`,
      position: [5, 1, i + 1] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    // Seg-3 right wall: x=7, z=1 to z=5
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-s3-right-${i}`,
      position: [7, 1, i + 1] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),

    // Seg-4 top wall: z=5, x=1 to x=5
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-s4-top-${i}`,
      position: [i + 1, 1, 5] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    // Seg-4 bottom wall (backstop behind finish): z=7, x=1 to x=5
    ...Array.from({ length: 5 }, (_, i) => ({
      id: `wall-s4-bot-${i}`,
      position: [i + 1, 1, 7] as [number, number, number],
      type: 'static' as const,
      color: '#dc2626',
    })),
    // Finish side wall: x=0, z=6 (stops ball if it overshoots left)
    { id: 'wall-finish-left', position: [0, 1, 6], type: 'static' as const, color: '#dc2626' },

    // Corner closing walls to keep the 3 corner pockets tidy
    { id: 'wall-c1-a', position: [-1, 1,  1], type: 'static' as const, color: '#dc2626' },
    { id: 'wall-c2-a', position: [ 7, 1, -1], type: 'static' as const, color: '#dc2626' },
    { id: 'wall-c2-b', position: [ 7, 1,  1], type: 'static' as const, color: '#dc2626' },
    { id: 'wall-c3-a', position: [ 7, 1,  6], type: 'static' as const, color: '#dc2626' },
    { id: 'wall-c3-b', position: [ 7, 1,  7], type: 'static' as const, color: '#dc2626' },
    { id: 'wall-c3-c', position: [ 6, 1,  7], type: 'static' as const, color: '#dc2626' },

    // ─────────────────────────────────────────────────────────────
    // ARCHWAY PILLARS (y = 2) — visual interest, no gameplay effect
    // ─────────────────────────────────────────────────────────────
    { id: 'pillar-s1-l', position: [-1, 2, -3], type: 'static' as const, color: '#b91c1c' },
    { id: 'pillar-s1-r', position: [ 1, 2, -3], type: 'static' as const, color: '#b91c1c' },
    { id: 'pillar-s2-l', position: [ 3, 2, -1], type: 'static' as const, color: '#b91c1c' },
    { id: 'pillar-s2-r', position: [ 3, 2,  1], type: 'static' as const, color: '#b91c1c' },
    { id: 'pillar-s3-l', position: [ 5, 2,  3], type: 'static' as const, color: '#b91c1c' },
    { id: 'pillar-s3-r', position: [ 7, 2,  3], type: 'static' as const, color: '#b91c1c' },

    // ─────────────────────────────────────────────────────────────
    // CORNER TURN BUMPERS (45° deflectors, colour #4ade80)
    //
    // Physics: RigidBody rotation is in Euler [x,y,z] radians.
    // A flat wall-slab rotated -45° around Y deflects +Z → +X (Turn 1 & 2).
    // A flat wall-slab rotated +45° around Y deflects +Z → -X (Turn 3).
    //
    // Bumper positions are placed so the ball centre (radius 0.35) contacts
    // the face at the exact moment it reaches the corner tile centre.
    // The slab geometry is [1.42 × 0.95 × 0.22], so its half-depth is 0.11.
    // We offset by 0.45 from the corner centre (0.35 ball + 0.11 slab half).
    // ─────────────────────────────────────────────────────────────

    // Turn-1: corner [0,0] — deflects +Z → +X
    // Bumper face points toward (-Z, +X) so normal faces (+Z, -X)
    // Placed at x=0 + offset along face-normal = slight -x, +z shift
    {
      id: 'bounce-1',
      position: [0, 1, 0] as [number, number, number],
      rotation: [0, -Math.PI / 4, 0] as [number, number, number],
      type: 'static' as const,
      color: '#4ade80',
    },

    // Turn-2: corner [6,0] — deflects +X → +Z
    // Ball arrives in +X direction and is reflected into +Z.
    // Rotation [0, Math.PI/4, 0] — matches level-4 bounce-t3-1 "reflects +Z to -X"
    // but mirrored: here the ball hits from -Z side of the slab → exits +Z.
    {
      id: 'bounce-2',
      position: [6, 1, 0] as [number, number, number],
      rotation: [0, Math.PI / 4, 0] as [number, number, number],
      type: 'static' as const,
      color: '#4ade80',
    },

    // Turn-3: corner [6,6] — deflects +Z → -X
    // Matches level-4 bounce-t3-1 "reflects +Z to -X" with [0, Math.PI/4, 0]
    {
      id: 'bounce-3',
      position: [6, 1, 6] as [number, number, number],
      rotation: [0, Math.PI / 4, 0] as [number, number, number],
      type: 'static' as const,
      color: '#4ade80',
    },

    // ─────────────────────────────────────────────────────────────
    // ESSENTIAL PATH OBSTACLES — 5 blocks the ball MUST pass through
    // Placed squarely in the centre of each corridor segment.
    // Player must remove all 5 to solve the level.
    // ─────────────────────────────────────────────────────────────
    // Seg-1 gate (z=-3, x=0) — early in segment 1
    { id: 'removable-0', position: [0, 1, -3], type: 'removable' as const, color: '#FFD700' },
    // Seg-1 second gate (z=-1, x=0) — near the turn
    { id: 'removable-1', position: [0, 1, -1], type: 'removable' as const, color: '#FFD700' },
    // Seg-2 gate (z=0, x=3) — mid segment 2
    { id: 'removable-2', position: [3, 1,  0], type: 'removable' as const, color: '#FFD700' },
    // Seg-3 gate (x=6, z=3) — mid segment 3
    { id: 'removable-3', position: [6, 1,  3], type: 'removable' as const, color: '#FFD700' },
    // Seg-4 gate (z=6, x=3) — mid segment 4
    { id: 'removable-4', position: [3, 1,  6], type: 'removable' as const, color: '#FFD700' },

    // ─────────────────────────────────────────────────────────────
    // DECOY / OPTIONAL BLOCKS — removing these doesn't help.
    // Carefully placed to NOT overlap any static wall tile.
    // ─────────────────────────────────────────────────────────────
    // Overhead arches (y=2) — ball radius 0.35 means it passes under y=1 top safely
    { id: 'removable-arch-s1', position: [0, 2, -3],  type: 'removable' as const, color: '#FFD700' },
    { id: 'removable-arch-s2', position: [3, 2,  0],  type: 'removable' as const, color: '#FFD700' },
    { id: 'removable-arch-s3', position: [6, 2,  3],  type: 'removable' as const, color: '#FFD700' },
    { id: 'removable-arch-s4', position: [3, 2,  6],  type: 'removable' as const, color: '#FFD700' },

    // Dead-end pocket off Seg-2 top wall: a mini alcove at z=-2 with its own floor.
    // Ball can never reach here because the wall at z=-1 has no gap leading to z=-2.
    // (It looks like a blocked shortcut — tempts the player to clear it.)
    { id: 'floor-spur-1',      position: [3, 0, -2],  type: 'floor'     as const, color: '#7f1d1d' },
    { id: 'removable-spur-1',  position: [3, 1, -2],  type: 'removable' as const, color: '#FFD700' },

    // Dead-end pocket at z=8 (one tile beyond the backstop wall, behind wall-c3-c at [6,1,7]):
    { id: 'floor-spur-2',      position: [3, 0,  8],  type: 'floor'     as const, color: '#7f1d1d' },
    { id: 'removable-spur-2',  position: [3, 1,  8],  type: 'removable' as const, color: '#FFD700' },
  ],
};

export default level5;
