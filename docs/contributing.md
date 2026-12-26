# Creating New Levels — Voxel Rolling

This guide explains how to design, test, and contribute new solvable levels to **Voxel Rolling**.

---

## 1. The `LevelData` Interface

Every level is defined as an export conforming to the `LevelData` interface:

```typescript
export interface LevelData {
  id: number;
  name: string;
  theme: string;
  parTime: number;
  optimalRemovals: number;
  timeLimit: number;
  description: string;
  ballStart: [number, number, number];
  finishPosition: [number, number, number];
  launchDirection: [number, number, number];
  blocks: BlockDefinition[];
}
```

---

## 2. Level Solvability Guidelines

To ensure every level is physically solvable and fun to play:

1. **Continuous Floor**: Every corridor, turn, and runway must have solid `floor` blocks beneath it. Never place an angled bumper over an empty void.
2. **Proper Bumper Angles**:
   - Turn $+Z$ to $+X$: `rotation: [0, -Math.PI / 4, 0]`
   - Turn $+Z$ to $-X$: `rotation: [0, Math.PI / 4, 0]`
   - Turn $+X$ to $+Z$: `rotation: [0, -Math.PI / 4, 0]`
   - Turn $-X$ to $+Z$: `rotation: [0, Math.PI / 4, 0]`
3. **No Duplicate Coordinates**: Every block must have unique `[x, y, z]` coordinates. The automated test suite validates this rule.
4. **Elevation Limits**: When using slopes, keep inclines $\le 15^\circ$ ($\pm \pi / 12$) so the ball can smoothly climb without stalling under gravity.
5. **Clear Removable Blocks**: Ensure removable blocks physically obstruct the ball before being removed, but leave a clear path once cleared.

---

## 3. Registering the Level

1. Create `src/levels/level<N>.ts` implementing `LevelData` (including `solution` with the optimal removable block IDs, and `shape: 'bumper'` on 45-degree deflectors).
2. Add the level to `LEVELS` in `src/levels/index.ts`. The app, level select, main menu, and both static & physics test suites read from this registry automatically.

---

## 4. Running the Tests

Before submitting a PR, run the verification suite:

```bash
npm test
npm run build
```
