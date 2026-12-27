# Creating & Contributing Levels — Voxel Rolling

This guide explains how to design, register, and verify new solvable levels for **Voxel Rolling**.

For general repository workflow, PR guidelines, and Commit Message conventions, see [`CONTRIBUTING.md`](../CONTRIBUTING.md). For strict zero-overlap formulas, chamber clearances, and complexity laws, see [`docs/level-design-rules.md`](level-design-rules.md).

---

## 1. The `LevelData` Interface

Every level exports a default object conforming to `LevelData` (`src/levels/types.ts`):

```typescript
export type BlockType = 'static' | 'removable' | 'floor';
export type BlockShape = 'cube' | 'bumper';
export type Position3D = [number, number, number];

export interface BlockDefinition {
  /** Unique within a level. */
  id: string;
  position: Position3D;
  /** Euler XYZ rotation in radians. */
  rotation?: Position3D;
  type: BlockType;
  shape?: BlockShape;
  color?: string;
}

export interface LevelData {
  id: number;
  name: string;
  theme: string;
  /** Time (s) under which the time criterion for 3 stars is met. */
  parTime: number;
  /** Number of removals of the intended solution. */
  optimalRemovals: number;
  /** IDs of the removable blocks forming the intended optimal solution. */
  solution: string[];
  ballStart: Position3D;
  finishPosition: Position3D;
  blocks: BlockDefinition[];
  /** Hard limit (s) of one run; exceeding it fails the level. */
  timeLimit: number;
  /** Normalized direction vector for ball launch. */
  launchDirection: Position3D;
  description: string;
}
```

---

## 2. Level Solvability Guidelines

To pass both static validation and headless Rapier physics simulation:

1. **Unique IDs & Coordinates**: Every block must have a unique `id` and unique `[x, y, z]` position (rounded to 3 decimals).
2. **Normalized Launch Direction**: `Math.hypot(x, y, z)` must be approximately `1`.
3. **Continuous Floor**: Every corridor, turn, and finish position must have solid `floor` blocks beneath it. Never place an angled bumper over an empty void.
4. **Proper Bumper Angles (`shape: 'bumper'`)**:
   - Turn $+Z \to +X$: `rotation: [0, -Math.PI / 4, 0]`
   - Turn $+Z \to -X$: `rotation: [0, Math.PI / 4, 0]`
   - Turn $+X \to +Z$: `rotation: [0, -Math.PI / 4, 0]`
   - Turn $-X \to +Z$: `rotation: [0, Math.PI / 4, 0]`
5. **Elevation Limits**: Keep slope inclines $\le 15^\circ$ ($\pm \pi / 12$) so the ball smoothly rolls without stalling.
6. **Valid Optimal Solution**:
   - Every ID in `solution` must exist and have `type: 'removable'`.
   - `solution` must contain no duplicates, and `optimalRemovals === solution.length`.
   - Removing `solution` must win on `Slow`, `Normal` (with time `<= parTime`), and `Fast` speeds.
   - Leaving **no** blocks removed must **not** win on any speed preset.

---

## 3. Registering a New Level

1. Create `src/levels/level<N>.ts` implementing `LevelData`.
2. Import and append it to `LEVELS` in `src/levels/index.ts`.
3. `LEVEL_COUNT`, `getLevel`, `getNextLevelId`, `LevelSelect`, `progressStore`, `levels.test.ts`, and `levels.physics.test.ts` all pick it up automatically.

---

## 4. Verification Suite

Before opening a pull request, run the exact same checks as CI:

```bash
npm run lint
npm run typecheck
npm run typecheck:tests
npm test -- --run
npm run build
```

What the level tests verify:
- **`src/levels/levels.test.ts`**: Unique IDs, unique positions, normalized `launchDirection`, floor under finish, `0 < parTime < 60`, `timeLimit > parTime`, and valid `solution` referencing removable blocks.
- **`src/levels/levels.physics.test.ts`**: Runs `simulateLevel()` with real headless Rapier WASM across `Slow`, `Normal`, `Fast`, and `Chaos` presets (using 8 deterministic seeds for Chaos).
