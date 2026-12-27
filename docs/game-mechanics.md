# Game Mechanics & Level Design — Voxel Rolling

This document explains the core gameplay loop, controls, speed presets, block classification, collision math, star rating criteria, and level design of **Voxel Rolling**.

---

## 1. Core Gameplay Loop

1. **Inspection Phase (`PLAYING`)**:
   - The ball rests at `ballStart`.
   - The player orbits (drag) and zooms (wheel / pinch) around the 3D isometric maze.
   - Golden glowing voxel blocks indicate removable obstacles.
   - Clicking or tapping a golden block triggers a synthesized pop sound and immediately removes both its visual mesh and its Rapier physics collider.
   - Before rolling, the player can switch between 4 speed presets (`Slow`, `Normal`, `Fast`, `Chaos`) via the HUD or keys `1–4`.
2. **Action Phase (`ROLLING`)**:
   - Pressing **Roll!** (or `Space`) launches the ball with Continuous Collision Detection (`ccd={true}`) along the level's normalized `launchDirection`.
   - The HUD timer accumulates frame delta and compares against `parTime` and `timeLimit`, showing a live star rating estimate.
3. **Outcome (`WIN` / `FAIL`)**:
   - **Win**: The ball enters within `0.98m` horizontally (`WIN_RADIUS`) and `1.35m` vertically (`WIN_HEIGHT`) of `finishPosition`. Victory fanfare plays, stars are computed, personal best is saved to `localStorage`, and the next level unlocks.
   - **Fail**: Triggered atomically by `RunTracker` in `src/physics/physicsConfig.ts` if:
     - `fell`: Ball drops below `Y = -5` (`FAIL_Y_THRESHOLD`).
     - `stuck`: Ball speed stays `< 0.12 m/s` (`STUCK_SPEED`) for `1.5s` (`STUCK_SECONDS`) after the `0.8s` launch grace period (`LAUNCH_GRACE_SECONDS`).
     - `timeout`: Elapsed time exceeds the level's `timeLimit`.
     - `zapped`: Ball contacts an active (unpowered/unlinked or unpressed) electric `zapper` pad.
4. **Onboarding & Contextual Tips**:
   - **Tutorial Overlay** (`TutorialOverlay.tsx`): Optional, skippable, mobile-friendly 4-step coach card that auto-opens on first entry to Level 1 (`tutorialSeen`), and can be re-opened from `MainMenu` (`HOW TO PLAY`) or `HUD` (`?`).
   - **Contextual Mechanic Tips**: Levels introducing a new mechanic display a one-time `NEW MECHANIC` tip card persisted in `seenTips` (`curve`, `pushable`, `button`, `zapper`, `mover`, `rotor`, `booster`, `portal`).

---

## 2. Controls & Keyboard Shortcuts

| Action | Mouse | Keyboard (`useArcadeControls`) | Touch |
| --- | --- | --- | --- |
| Remove block | Left-click golden block | — | Tap golden block |
| Orbit camera | Left-drag empty space / Right-drag | — | One-finger drag |
| Zoom camera | Scroll wheel | — | Two-finger pinch |
| Launch ball | Click **Roll!** | `Space` (`PLAYING` only) | Tap **Roll!** |
| Restart level | Click **Restart** | `R` (`PLAYING` / `ROLLING`) | Tap **Restart** |
| Switch speed preset | Click speed button | `1` – `4` (`PLAYING` only) | Tap speed button |
| Toggle moving obstacles | Click **MOVERS** / copper `O` block | `M` | Tap **MOVERS** / copper `O` block |
| Open tutorial | Click **?** / **HOW TO PLAY** | — | Tap **?** / **HOW TO PLAY** |
| Stage select | Click menu button | `Escape` (when no modal is open) | Tap menu button |

Shortcuts ignore key-repeat events, modifier combinations (`Ctrl`/`Meta`/`Alt`), and focused text inputs.

---

## 3. Speed Presets & Chaos Mode

Defined in `src/utils/constants.ts` and styled/tuned in `src/physics/physicsConfig.ts`:

| Key | Label | Speed (m/s) | Ball Color | Restitution | Friction | Linear Damping | Angular Damping |
| --- | --- | :-: | --- | :-: | :-: | :-: | :-: |
| `1` | **Slow** | `3.5` | `#60a5fa` (Blue) | `~0.40` | `0.08` | `~0.024` | `0.02` |
| `2` | **Normal** | `6.5` | `#e4e4e7` (Silver) | `~0.51` | `0.08` | `~0.019` | `0.02` |
| `3` | **Fast** | `10.0` | `#fb923c` (Orange) | `~0.63` | `0.08` | `~0.013` | `0.02` |
| `4` | **Chaos** | `15.0` | `#e879f9` (Magenta) | `0.95` | `0.02` | `0` | `0` |

### Chaos Ricochet Behavior (`speed >= 13`)
- On launch, Chaos mode adds a small upward kick (`y = 0.9`) and random angular spin (`[-9, 9]` rad/s per axis).
- On each collision (`computeChaosRicochet`), when horizontal speed exceeds `1.2 m/s`:
  - The horizontal velocity is deflected randomly by up to `±14°` (`±0.24 rad`) and boosted by `1.04×`, capped at `1.15 × speed`.
  - Vertical velocity receives a capped hop so the ball bounces wildly inside the corridor instead of flying over boundary walls.

Ball colors are chosen so none overlap with golden removable blocks (`#FFD700`) or green angled deflectors (`#4ade80`).

---

## 4. Block Classification & Dynamics

| Block Type | Dimensions | Appearance | Physics Collider | Interactive | Purpose |
| --- | --- | --- | --- | :-: | --- |
| `floor` | `0.95 × 0.95 × 0.95` | Textured voxel cube (`voxelTextures.ts`) | Fixed cuboid (`restitution: 0.15`, `friction: 0.04`) | No | Track supporting the ball (multi-tier terraces & ramps) |
| `static` | `0.95 × 0.95 × 0.95` | Textured wall / pillar cube | Fixed cuboid (`restitution: 0.55`, `friction: 0.12`) | No | Boundary walls, rails, arches & support pillars |
| `removable` (Essential) | `0.95 × 0.95 × 0.95` | Glowing gold (`#FFD700`) with orange pulse | Fixed cuboid | Yes (tap/click) | Obstacles that must be cleared |
| `removable` (Decoy) | `0.95 × 0.95 × 0.95` | Glowing gold (`#FFD700`) with orange pulse | Fixed cuboid | Yes (tap/click) | Fake branches, trap gates, or protective deflectors |
| `shape: 'bumper'` | `1.42 × 0.95 × 0.22` | Angled jade green (`#4ade80`) | Fixed rotated cuboid (`restitution: 1.0`, combine rule `Max`) | No | 45° deflectors for crisp 90° turns |
| `shape: 'curve'` | `R = 0.9`, 5 chords | Smooth quarter-circle copper wall | Fixed tangential cuboids | No | Smooth 90° corner turns |
| `pushable` | `0.82 × 0.82 × 0.82` | Timber crate | Dynamic cuboid (`mass: 0.25 kg`, explicit collider) | Physics | Lightweight crate shoved aside by the `1.5 kg` ball |
| `button` | Floor pad | Red star pressure pad | Distance sensor (`0.72m` XZ) | Roll over | Activates linked `gate`s and disables linked `zapper`s |
| `gate` | `0.95 × 0.95 × 0.95` | Copper sliding barrier | Fixed cuboid (slides down when linked button pressed) | Linked | Blocks track until its linked `buttonId` triggers |
| `zapper` | Floor pad | Electric hazard pad | Distance sensor (`0.62m` XZ) | Roll over | Triggers `zapped` fail unless disabled by linked button |
| `mover` | `0.95 × 0.95 × 0.95` | Copper `O`-handle block | Kinematic position-based cuboid | Toggle (`M`/tap) | Sinusoidal sliding obstacle; free to pause/resume |
| `rotor` | Custom `[w, h, d]` | Spinning copper motor blade | Kinematic rotation-based cuboid | Toggle (`M`) | 360° rotating blade; align and freeze with `MOVERS` |
| `booster` | Floor pad | Directional emerald spring pad | Distance sensor (`0.58m` XZ) | Roll over | Applies launch velocity & optional vertical jump across gaps |
| `portal` | Floor ring | Glowing linked warp ring | Distance sensor (`0.55m` XZ) | Roll over | Teleports ball to `targetPortalId` along `exitDirection` |
| `finish` | Marker | Glowing emerald goal with flag | Distance check (`0.98m` XZ, `1.35m` Y) | No | Win trigger |

---

## 5. Decoy & Optional Blocks: The Puzzle Element

Every level incorporates **strategic decoy or optional blocks** so players must deduce rather than clear everything:

1. **Guardrail Decoys**: Removable blocks that act as protective boundaries; removing them lets the ball fall off the track.
2. **Dead-End Traps**: Decoy blocks sealing impassable side branches.
3. **Efficiency Decoys**: Removable blocks outside the required path that increase `blocksRemoved` above `optimalRemovals`, forfeiting 3 stars.

---

## 6. Corner Deflection Mathematics

Changing the ball's trajectory by 90° in orthogonal voxel corridors uses an angled deflector with reflection normal $\vec{n}$:

$$\vec{v}' = \vec{v} - 2(\vec{v} \cdot \vec{n})\vec{n}$$

- **Turn $+Z \to +X$**:
  - Incoming $\vec{v} = (0, 0, 1)$, outgoing $\vec{v}' = (1, 0, 0)$
  - Normal $\vec{n} = \left(-\frac{1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}\right)$ → rotation $\theta_y = -\frac{\pi}{4}$ (`-45°`).
- **Turn $+Z \to -X$**:
  - Incoming $\vec{v} = (0, 0, 1)$, outgoing $\vec{v}' = (-1, 0, 0)$
  - Normal $\vec{n} = \left(\frac{1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}\right)$ → rotation $\theta_y = +\frac{\pi}{4}$ (`+45°`).

Every deflector sits above a continuous floor tile so the ball stays supported through the turn.

---

## 7. Star Rating Calculation

Stars are computed deterministically by `calculateStars()` in `src/hooks/useStarRating.ts` using thresholds from `STAR_THRESHOLDS` (`src/utils/constants.ts`):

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

| Stars | Condition |
| --- | --- |
| 1 Star | Finished the level |
| 2 Stars | `elapsedTime <= parTime × 1.5` OR `blocksRemoved <= optimalRemovals` |
| 3 Stars | `elapsedTime <= parTime` AND `blocksRemoved <= optimalRemovals` |

---

## 8. Overview of All 15 Levels

| Level | Name | Theme | Par Time | Time Limit | Optimal | Total | Key Mechanics |
| :-: | --- | --- | :-: | :-: | :-: | :-: | --- |
| 1 | Twin Channels | Meadow | `6s` | `20s` | `1` | `8` | Onboarding straight corridor with parallel decoy lanes |
| 2 | The Grand Illusion | Meadow | `10s` | `30s` | `3` | `8` | `curve` turns with floating decoy deflector & side branches |
| 3 | The Covered Tunnel | Autumn | `12s` | `35s` | `1` | `5` | Hidden deflector beneath roof + `pushable` crate |
| 4 | Alpine Slopes | Snowy | `15s` | `40s` | `3` | `6` | Three-tier ramp descent + `button` & sliding copper `gate` |
| 5 | The Gauntlet | Volcanic | `10s` | `40s` | `4` | `7` | `zapper` trap guarded by decoy deflector + `button` |
| 6 | Copper Curves | Copper | `16s` | `40s` | `3` | `5` | Two-tier hairpin U-turn + `curve`, 2 `mover`s, `pushable` |
| 7 | Clockwork Gates | Clockwork | `18s` | `44s` | `3` | `5` | 360° courtyard spiral + `rotor`, `button`, `gate`, `zapper` |
| 8 | Mekorama Factory | Factory | `22s` | `48s` | `3` | `5` | Three-tier cascade + `curve`, `mover`, `rotor`, `button`, `gate`, `zapper`, `pushable` |
| 9 | Spring Canyon | Meadow | `13s` | `36s` | `3` | `6` | 3 stepped floating islands + 2 `booster` jumps, `pushable` |
| 10 | Warp Pipes | Copper | `13s` | `36s` | `3` | `6` | 3 elevated towers + 2 pairs of `portal` warp rings, `pushable` |
| 11 | Autumn Mill | Autumn | `16s` | `40s` | `3` | `6` | 4-leg watermill snake + `mover`, `rotor`, speed `booster`, `pushable` |
| 12 | Glacier Express | Snowy | `16s` | `40s` | `3` | `5` | Two snowy tiers + `booster` ski-jump, `button`, `gate` |
| 13 | Magma Switchyard | Volcanic | `18s` | `42s` | `3` | `5` | Lava switchyard + `portal`, `button`, 2 `zapper`s, trap deflector |
| 14 | Clockwork Spire | Clockwork | `18s` | `44s` | `3` | `5` | Spiral tower descent + `booster`, `mover`, `rotor`, `button`, `gate` |
| 15 | Grand Diorama | Factory | `20s` | `48s` | `3` | `6` | 3-island finale combining every mechanic in the game |
