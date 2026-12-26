# Game Mechanics & Level Design — Voxel Rolling

This document explains the core mechanics, collision dynamics, star calculation rules, and physics tuning of **Voxel Rolling**.

---

## 1. Core Gameplay Loop

1. **Inspection Phase (`PLAYING`)**:
   - The ball rests at the start position.
   - The player can orbit (one-finger drag or left-click drag) and zoom (pinch or mouse wheel) around the 3D isometric maze.
   - Golden glowing voxel blocks indicate removable obstacles.
   - Player taps on golden blocks to remove them. Each removal is accompanied by a pop sound and immediate removal of both the visual mesh and the Rapier physics collider.
2. **Action Phase (`ROLLING`)**:
   - The player presses the large **Roll!** button.
   - The ball is launched at the chosen speed preset (`Slow` 3.5, `Normal` 6.5, `Fast` 10.0, `Chaos` 15.0 m/s) with Continuous Collision Detection (`ccd={true}`) along the level's `launchDirection`.
   - The HUD timer accumulates frame delta (pausing cleanly when tabs are backgrounded) and shows the level's `timeLimit`.
   - Live star estimation is displayed on the HUD.
3. **Outcome (`WIN` / `FAIL`)**:
   - **Win**: The ball reaches within `0.98m` horizontally and `1.35m` vertically of the finish marker. Victory fanfare plays, stars are calculated, best score is saved to `localStorage`, and the next level is unlocked.
   - **Fail**: Triggered atomically if the ball drops below `Y = -5` (`fell`), stops moving (`< 0.12 m/s` for `1.5s` after the `0.8s` grace period, `stuck`), or exceeds `timeLimit` (`timeout`).

---

## 2. Block Classification & Dynamics

| Block Type | Appearance | Physics Collider | Interactive | Purpose |
|---|---|---|---|---|
| `floor` | Green textured cube (`#3a8c3a`) | Fixed cuboid | No | Walking/rolling track supporting the ball |
| `static` | Jade green cube (`#5a9c5a`) | Fixed cuboid | No | Boundary walls and guidance rails |
| `removable` (Essential) | Glowing gold (`#FFD700`) with orange emissive pulse | Fixed cuboid | Yes (tap) | Obstacles that must be cleared to allow passage |
| `removable` (Decoy / Puzzle) | Glowing gold (`#FFD700`) with orange emissive pulse | Fixed cuboid | Yes (tap) | Optional blocks, dead-end traps, or protective guardrails; removing them costs removals and forfeits 3 stars! |
| `shape: 'bumper'` | Angled jade green block (`#4ade80`) | Fixed rotated cuboid (`restitution: 1.0`, `Max`) | No | 45-degree angled deflectors that reflect the ball's momentum by 90 degrees |
| `finish` | Glowing emerald goal with flag | Distance check (`0.98m` XZ, `1.35m` Y) | No | Win detection trigger |

---

## 3. Decoy & Optional Blocks: The Puzzle Element

In classic physics rolling games, simply clearing all highlighted blocks removes the deductive puzzle element. In **Voxel Rolling**, every level incorporates **strategic decoy or optional blocks**:

1. **Guardrail Decoys**: Some removable blocks act as vital protective boundaries (e.g. at the crest of the hill in Level 4). Removing them exposes the ball to falling off the track.
2. **Dead-End Traps**: In branching levels (Level 3), decoy blocks block impassable dead-end corridors. Removing them tempts the ball into traps.
3. **Efficiency Decoys**: Levels 1, 2, and 5 have removable blocks positioned in outer corners or walls. Removing them adds unnecessary removal counts (`blocksRemoved > optimalRemovals`), preventing the player from earning 3 stars.

To earn 3 stars, players must deduce **which blocks are strictly required** and leave the rest alone!

---

## 4. Corner Deflection Mathematics

In 3D orthogonal voxel corridors, changing the ball's trajectory by 90 degrees requires a deflector with an angled reflection normal $\vec{n}$:

$$\vec{v}' = \vec{v} - 2(\vec{v} \cdot \vec{n})\vec{n}$$

- **Turn from $+Z$ to $+X$**:
  - Incoming $\vec{v} = (0, 0, 1)$
  - Desired $\vec{v}' = (1, 0, 0)$
  - Normal $\vec{n} = \left(-\frac{1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}\right)$
  - Achieved by rotation $\theta_y = -\frac{\pi}{4}$ ($-45^\circ$).
- **Turn from $+Z$ to $-X$**:
  - Incoming $\vec{v} = (0, 0, 1)$
  - Desired $\vec{v}' = (-1, 0, 0)$
  - Normal $\vec{n} = \left(\frac{1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}\right)$
  - Achieved by rotation $\theta_y = +\frac{\pi}{4}$ ($+45^\circ$).

Every deflector block is placed on top of a continuous floor tile to ensure the ball is fully supported throughout the turn without dropping into empty space.

---

## 5. Star Rating Calculation

Stars are computed deterministically by comparing performance against level par values:

```typescript
export function calculateStars(
  level: LevelData,
  elapsedTime: number,
  blocksRemoved: number
): 1 | 2 | 3 {
  const threeStarTime = elapsedTime <= level.parTime * STAR_THRESHOLDS.THREE_STAR_TIME_MULTIPLIER;
  const twoStarTime = elapsedTime <= level.parTime * STAR_THRESHOLDS.TWO_STAR_TIME_MULTIPLIER;
  const optimalRemovals = blocksRemoved <= level.optimalRemovals * STAR_THRESHOLDS.THREE_STAR_REMOVALS_MULTIPLIER;

  if (threeStarTime && optimalRemovals) return 3;
  if (twoStarTime || optimalRemovals) return 2;
  return 1;
}
```

---

## 6. Overview of the 5 Levels

| Level | Name | Theme | Par Time | Time Limit | Optimal Removals | Total Removable | Mechanic Focus |
|---|---|---|---|---|---|---|---|
| 1 | Twin Channels | Meadow | 6s | 20s | 1 | 8 | Straight corridor with parallel decoy lanes & overhead arch decoys |
| 2 | The Grand Illusion | Meadow | 10s | 30s | 3 | 8 | Multi-turn track with floating decoy deflector & side branches |
| 3 | The Covered Tunnel | Autumn | 12s | 35s | 1 | 5 | Hidden deflector beneath a solid roof; rotate camera to inspect |
| 4 | Alpine Slopes | Snowy | 15s | 40s | 3 | 6 | Three-tier ramp descent with exact 90-degree deflectors & dead ends |
| 5 | The Gauntlet | Volcanic | 10s | 40s | 5 | 11 | Gated volcanic corridor; all 5 central gates must be cleared |
