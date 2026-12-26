import type { LevelData } from './types';

/**
 * Level 5 — "The Gauntlet" (volcanic theme)
 *
 * Design philosophy
 * ─────────────────
 * • ONE straight corridor, no turns, no bumpers — guaranteed solvable.
 * • 3 tiles wide (x = -1, 0, 1) with solid guardrails at x = ±2 so the
 *   ball can NEVER fall off sideways even on Chaos speed.
 * • Ball launches +Z from z = -6 to finish at z = 8.
 * • 5 golden gate blocks sit dead-centre (x = 0) across the path, flanked
 *   by solid gate pillars at x = ±1 so the ball MUST clear every gate.
 *   Side decoys at x = ±1 between gates and overhead arches look tempting
 *   but don't block.
 * • Volcanic columns flanking the corridor get progressively TALLER
 *   toward the finish, giving a strong visual sense of "ascending the volcano".
 * • On Chaos speed the ball slams off the guardrails creating wild
 *   lateral bounces — fun chaos, but it still can't escape the corridor.
 *
 * Top-down map (x→, z↓):
 *   x: -3  -2  -1   0   1   2   3
 *  z=-6  col wall  F   F   F  wall col
 *  z=-5  col wall  F  [R0] F  wall col
 *  ...
 *  z= 8  col wall  F  [R4] F  wall  col  ← finish [0, 0.5, 8]
 *  F = floor tile, R = removable gate, col = decorative column
 */

// Helper: generate positions for one column stack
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
  optimalRemovals: 5,
  solution: ['removable-0', 'removable-1', 'removable-2', 'removable-3', 'removable-4'],
  timeLimit: 40,
  description:
    'Five golden gates guard the volcanic corridor. Chaos speed will bounce you off the walls — but you can\'t escape!',
  ballStart: [0, 2.5, -6],
  finishPosition: [0, 0.5, 8],
  launchDirection: [0, 0, 1],

  blocks: [
    // ─────────────────────────────────────────────────────
    // FLOOR  —  3 tiles wide (x = -1, 0, 1), z = -6 to 8
    // ─────────────────────────────────────────────────────
    ...Array.from({ length: 15 }, (_, zi) =>
      [-1, 0, 1].map(x => ({
        id: `floor-${x + 1}-z${zi - 6}`,
        position: [x, 0, zi - 6] as [number, number, number],
        type: 'floor' as const,
        color: '#991b1b',
      }))
    ).flat(),

    // ─────────────────────────────────────────────────────
    // GUARDRAIL WALLS  —  x = ±2, y = 1, z = -6 to 8
    // Ball literally cannot leave the corridor sideways.
    // ─────────────────────────────────────────────────────
    ...Array.from({ length: 15 }, (_, zi) =>
      [-2, 2].map(x => ({
        id: `rail-${x > 0 ? 'r' : 'l'}-z${zi - 6}`,
        position: [x, 1, zi - 6] as [number, number, number],
        type: 'static' as const,
        color: '#dc2626',
      }))
    ).flat(),

    // Backstop wall (behind ball start, catches any freak backward bounce)
    { id: 'wall-back-l', position: [-1, 1, -7], type: 'static' as const, color: '#dc2626' },
    { id: 'wall-back-c', position: [ 0, 1, -7], type: 'static' as const, color: '#dc2626' },
    { id: 'wall-back-r', position: [ 1, 1, -7], type: 'static' as const, color: '#dc2626' },

    // Finish backstop wall (stops ball from rolling past the flag)
    { id: 'wall-end-l', position: [-1, 1, 9], type: 'static' as const, color: '#dc2626' },
    { id: 'wall-end-c', position: [ 0, 1, 9], type: 'static' as const, color: '#dc2626' },
    { id: 'wall-end-r', position: [ 1, 1, 9], type: 'static' as const, color: '#dc2626' },

    // ─────────────────────────────────────────────────────
    // DECORATIVE VOLCANIC COLUMNS  (x = ±3)
    // Height grows with z to sell the "ascending volcano" look.
    // Columns are purely cosmetic — x = ±3 is outside the play area.
    // ─────────────────────────────────────────────────────
    ...col(-3, -5, 1), ...col(3, -5, 1),   // z = -5 : height 1
    ...col(-3, -2, 2), ...col(3, -2, 2),   // z = -2 : height 2
    ...col(-3,  1, 3), ...col(3,  1, 3),   // z =  1 : height 3
    ...col(-3,  4, 4), ...col(3,  4, 4),   // z =  4 : height 4
    ...col(-3,  7, 5), ...col(3,  7, 5),   // z =  7 : height 5 (tallest)

    // Archway capstones that bridge over the corridor mid-stretch (visual only, y = 2)
    { id: 'arch-l-z-2', position: [-2, 2, -2], type: 'static' as const, color: '#b91c1c' },
    { id: 'arch-r-z-2', position: [ 2, 2, -2], type: 'static' as const, color: '#b91c1c' },
    { id: 'arch-l-z3',  position: [-2, 2,  3], type: 'static' as const, color: '#b91c1c' },
    { id: 'arch-r-z3',  position: [ 2, 2,  3], type: 'static' as const, color: '#b91c1c' },

    // ─────────────────────────────────────────────────────
    // ESSENTIAL GATE BLOCKS  (5 required removals)
    // All dead-centre at x = 0, y = 1, flanked by static gate pillars
    // at x = ±1 so the ball physically cannot bypass any gate.
    // ─────────────────────────────────────────────────────
    ...([-4, -2, 1, 4, 7] as const).flatMap((z, i) => [
      { id: `gate-l-${i}`, position: [-1, 1, z] as [number, number, number], type: 'static' as const, color: '#b91c1c' },
      { id: `removable-${i}`, position: [0, 1, z] as [number, number, number], type: 'removable' as const, color: '#FFD700' },
      { id: `gate-r-${i}`, position: [1, 1, z] as [number, number, number], type: 'static' as const, color: '#b91c1c' },
    ]),

    // ─────────────────────────────────────────────────────
    // DECOY BLOCKS  (6 optional — removing them does nothing)
    // Placed at x = ±1 (side tiles) or y = 2 (overhead arches).
    // ─────────────────────────────────────────────────────
    // Side-tile decoys — look like they might block the ball but x ≠ 0
    { id: 'decoy-side-0', position: [-1, 1, -3], type: 'removable' as const, color: '#FFD700' },
    { id: 'decoy-side-1', position: [ 1, 1,  0], type: 'removable' as const, color: '#FFD700' },
    { id: 'decoy-side-2', position: [-1, 1,  3], type: 'removable' as const, color: '#FFD700' },
    { id: 'decoy-side-3', position: [ 1, 1,  6], type: 'removable' as const, color: '#FFD700' },

    // Overhead arch decoys — y = 2, ball passes underneath
    { id: 'decoy-arch-0', position: [0, 2, -2], type: 'removable' as const, color: '#FFD700' },
    { id: 'decoy-arch-1', position: [0, 2,  3], type: 'removable' as const, color: '#FFD700' },
  ],
};

export default level5;
