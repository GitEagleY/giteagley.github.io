# Creating & Contributing Levels — Voxel Rolling

This guide explains how to design, register, and verify new solvable levels for **Voxel Rolling**.

For general repository workflow, PR guidelines, and Commit Message conventions, see [`CONTRIBUTING.md`](../CONTRIBUTING.md). For strict zero-overlap formulas, chamber clearances, and complexity laws, see [`docs/level-design-rules.md`](level-design-rules.md).

---

## 1. The `LevelData` Interface

Every level exports a default object conforming to `LevelData` (`src/levels/types.ts`):

```typescript
export type BlockType =
  | 'static'
  | 'removable'
  | 'floor'
  | 'button'
  | 'gate'
  | 'zapper'
  | 'mover'
  | 'rotor'
  | 'pushable'
  | 'booster'
  | 'portal';

/** Collider/mesh shape: a regular voxel cube, thin 45° deflector, or smooth 90° curve. */
export type BlockShape = 'cube' | 'bumper' | 'curve';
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
  buttonId?: string;
  controlledBy?: string;
  moveOffset?: Position3D;
  moveSpeed?: number;
  movePhase?: number;
  size?: Position3D;
  curveRadius?: number;
  boostDirection?: Position3D;
  boostSpeed?: number;
  boostUp?: number;
  portalId?: string;
  targetPortalId?: string;
  exitDirection?: Position3D;
  portalColor?: string;
}

export interface LevelData {
  id: number;
  name: string;
  theme: string;
  parTime: number;
  optimalRemovals: number;
  solution: string[];
  solutionObstaclesMoving?: boolean;
  mechanicTip?: MechanicTip;
  ballStart: Position3D;
  finishPosition: Position3D;
  blocks: BlockDefinition[];
  timeLimit: number;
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

What the level & physics tests verify:
- **`src/levels/levels.test.ts`**: Unique IDs, unique positions, normalized `launchDirection`, floor under finish, `0 < parTime < 60`, `timeLimit > parTime`, valid `solution`, `validateLevelRules(level)` (zero 3D OBB overlaps, swept clearances, pad support, verticality, `>= 3` redirects on Levels 6+, no stacked overhead decoys), and cross-level silhouette uniqueness for Levels 6–15.
- **`src/physics/obstacles.physics.test.ts`**: Isolated Rapier WASM tests for every obstacle mechanic (`curve`, `pushable`, `button`/`gate`, `zapper`, `mover`, `rotor`, `booster`, `portal`).
- **`src/levels/levels.physics.test.ts`**: Runs `simulateLevel()` with real headless Rapier WASM across `Slow`, `Normal` (`<= parTime`), `Fast`, and `Chaos` presets, verifies 0-removal unsolvability, signature mechanic engagement, and decoy-deflector trap failure on Levels 5, 13, and 15.
