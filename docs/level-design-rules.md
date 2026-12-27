# Level Design & Creation Rules — Voxel Rolling

Every level in **Voxel Rolling** must be **physically solvable, overlap-free, visually readable, and genuinely engaging**. These rules are enforced automatically by [`src/levels/levelRules.ts`](../src/levels/levelRules.ts) and verified in CI by `levels.test.ts` and `levels.physics.test.ts`.

---

## 1. Grid & Coordinate System

| Element | Standard Size | Y Center | Placement Rule |
| --- | --- | :-: | --- |
| `floor` tile | `0.95 × 0.95 × 0.95` | `0.0` (tiers: `0.5`, `1.0`) | Integer XZ grid spacing (`1.0m`) |
| `static` wall / `removable` block / `gate` | `0.95 × 0.95 × 0.95` | `floorY + 1.0` | Integer XZ grid; never stack inside another solid |
| `pushable` crate | `0.82 × 0.82 × 0.82` | `floorY + 0.92` | `mass = 0.25 kg` (vs ball `1.5 kg`) |
| `ballStart` | Sphere `r = 0.35` | `floorY + 2.0–2.5` | Always above a continuous `floor` tile |
| `finishPosition` | Flag pad | `floorY + 0.5` | Always above a continuous `floor` tile |
| Trigger pads (`button`, `zapper`, `booster`, `portal`) | Sensor pad | `floorY + 0.5` | Must sit centered on a `floor` tile (`|dx| <= 0.45, |dz| <= 0.45`) with zero solid obstruction above |

---

## 2. Zero-Overlap Geometry Formulas

### A. Smooth 90° Curved Turns (`shape: 'curve'`)
Standard zero-overlap parameters: `CURVE_DEFAULT_RADIUS = 0.9`, `CURVE_THICKNESS = 0.16`, `CURVE_HEIGHT = 0.95`.
- Because `R + t/2 = 0.98`, place the curve center at **`0.45m` offset inside the corner cell `(tx, tz)`** so the outer face stays strictly inside the corridor cell (`0.45 - 0.98 = -0.53` ≈ wall face, zero clipping!).
- Keep the two adjacent straight outer walls **at least 1 tile back** from the curve chord edges.

### B. 45° Angled Bumpers (`shape: 'bumper'`)
- Dimensions: `1.42 × 0.95 × 0.22`.
- **Critical rule**: Omit the single outer wall cube directly behind a 45° corner bumper — the bumper itself replaces the corner wall. Leaving both produces a `0.38m` solid overlap.

### C. Kinematic Movers (`mover`)
- `moveOffset` must be clear of **every** static wall, curve, bumper, and gate across the entire `[0..1]` oscillation sweep.
- When designing a level solvable with `solutionObstaclesMoving: false`, park movers off-lane at `movePhase = 0` so toggling `MOVERS` cleanly opens the path.

### D. Spinning Motor Rotors (`rotor`)
- Reserve an **open chamber** around the rotor hub: every wall, curve, bumper, gate, and removable block at the same elevation must stay at least `bladeHalfLength + blockHalfWidth` from the rotor center so the `360°` sweep **never** clips any geometry.

---

## 3. Complexity & Puzzle Deduction Laws

1. **No Boring Straight Levels (Level 2+)**:
   - **Level 1** stays simple to support the 4-step onboarding tutorial.
   - **Levels 2–5** must include **at least 2 redirection elements** (`curve`, `bumper`, or `portal`) AND span **at least `2 × 2` units** in both X and Z.
   - **Levels 6–15** must include **at least 3 redirection elements** (`curve`, `bumper`, or `portal`) AND span **at least `3 × 3` units** in both X and Z.
2. **Multi-Tier Verticality (Levels 6+)**:
   - Every level with `id >= 6` must feature **at least 2 distinct floor Y elevations** (rounded to 2 decimal places) among `type: 'floor'` blocks (e.g., ramps, terraces, drop-downs, or multi-deck portal jumps).
3. **Minimum Decoys & No Trivial Overhead Decoys**:
   - Every level must contain **at least 2 optional/decoy/trap removable blocks** (`removableCount >= optimalRemovals + 2`).
   - For **Levels 6+**, no decoy removable block (not in `level.solution`) may sit directly above a solution removable block (`|dx| < 0.1`, `|dz| < 0.1`, `dy > 0.5`). Decoys must be meaningful spatial choices, never cosmetic stacks atop required removals.
4. **Cross-Level Silhouette Uniqueness (Levels 6–15)**:
   - No two levels in **Levels 6–15** may share the same `(ballStart, finishPosition)` pair, ensuring each mid/late-game stage has a distinct spatial silhouette.
5. **Real Hazard Meaning**:
   - Zappers (`zapper`) should either block a path until a linked `button` disables them, or punish mistakenly removing a decoy deflector (`outcome === 'zapped'` for Levels 5 and 13; `'zapped'` or `'fell'` for Level 15).
6. **Engaged Mechanics**:
   - If a level places a `gate`, `booster`, or `portal` on the main route, the optimal headless Rapier run must actually activate/use it.
7. **Valid Normalized Vectors**:
   - `launchDirection`, `boostDirection`, and `exitDirection` must all be unit vectors (`|len - 1| <= 0.05`).

---

## 4. Verification Checklist

Run the full automated suite after creating or modifying any level:

```bash
npm run lint
npm run typecheck
npm run typecheck:tests
npm test -- --run
npm run build:only
```

What CI validates automatically:
- `src/levels/levels.test.ts` — calls `validateLevelRules(level)` on **every level 1–15** and verifies cross-level `(ballStart, finishPosition)` silhouette uniqueness across Levels 6–15.
- `src/physics/obstacles.physics.test.ts` — verifies every obstacle type in isolation using real Rapier WASM.
- `src/levels/levels.physics.test.ts` — verifies solvability on `Slow`, `Normal` (`<= parTime`), `Fast`, and `Chaos`, unsolvability with 0 removals, mechanic engagement, and decoy-deflector trap failure on Levels 5, 13, and 15.
