# Architecture & System Design — Voxel Rolling

This document describes the software architecture, rendering pipeline, physics integration, and state management of **Voxel Rolling**.

---

## 1. High-Level Architectural Overview

Voxel Rolling is built as a client-side reactive 3D puzzle game combining **React 19**, **React Three Fiber (R3F)**, **Rapier Physics (WASM)**, and **Zustand**.

```
+-------------------------------------------------------------------------+
|                              React 19 Root                              |
|                                (App.tsx)                                |
+--------------------+-------------------------------+--------------------+
                     |                               |
                     v                               v
        +-------------------------+     +-------------------------+
        |   UI Overlay Layer      |     |    3D Game Viewport     |
        | (MainMenu, LevelSelect, |     |       (Scene.tsx)       |
        |  WinScreen, FailScreen, |     +------------+------------+
        |         HUD)            |                  |
        +------------+------------+                  v
                     |                  +-------------------------+
                     |                  |   Rapier Physics World  |
                     |                  |   (<Physics gravity>)   |
                     |                  +------------+------------+
                     |                               |
                     v                               v
          +---------------------+       +-------------------------+
          |    Zustand Stores   | <==== |  RigidBodies & Sensors  |
          |  - gameStore        |       |  - Ball (dynamic)       |
          |  - progressStore    |       |  - VoxelBlocks (fixed)  |
          |  - audioStore       |       |  - FinishLine (goal)    |
          +---------------------+       +-------------------------+
```

---

## 2. Rendering Pipeline & Three.js Scene Graph

### React Three Fiber Integration
- **`Canvas`**: Configured with `antialias: true`, `powerPreference: 'default'`, and capped device pixel ratio (`dpr={[1, 1.5]}`) to prevent overheating on high-density mobile displays. When menus are open, `frameloop="never"` and `<Physics paused>` stop rendering and simulation.
- **Lighting Model**:
  - `ambientLight` (intensity `0.85`) for overall ambient illumination.
  - `directionalLight` (intensity `1.6`) positioned at `[12, 18, 12]` with single shadow map allocation (`1024x1024`) and negative shadow bias (`-0.0001`) to eliminate shadow acne without GPU strain.
  - `hemisphereLight` (`#86efac` sky, `#064e3b` ground, intensity `0.65`) creating natural outdoor voxel bounce lighting.
- **Camera Rigging & OrbitControls**:
  - Isometric viewing angle set by default at `[center.x + 14, 15, center.z + 14]`, where `center` is computed from the level's bounding box.
  - `OrbitControls` configured with `makeDefault` and dynamically updated `target` to ensure smooth 360-degree rotation around the level's true center.
  - `touches={{ ONE: 0, TWO: 2 }}` maps single-finger touch to orbit rotation (`THREE.TOUCH.ROTATE`) and two-finger touch to pinch zoom (`THREE.TOUCH.DOLLY_PAN`).

---

## 3. Physics Simulation (Rapier WASM)

- **Shared Config & Headless Simulator**: All physics constants, materials, launch velocity, Chaos ricochet math, and `RunTracker` live in `src/physics/physicsConfig.ts` — shared between the live game and the headless Rapier test runner (`src/physics/simulateLevel.ts`).
- **Isolated Physics Worlds**: The `<Physics key={level.id}>` provider uses the level ID as its reconciliation key. When changing levels, Rapier unmounts existing rigid bodies cleanly and instantiates fresh colliders.
- **Continuous Collision Detection (CCD)**: Enabled on the ball (`ccd={true}`) to eliminate tunneling through thin deflectors or boundary walls at high speeds.
- **Ball Dynamics**:
  - Mass: `1.5` kg.
  - Speed presets: `Slow` (3.5), `Normal` (6.5, default), `Fast` (10.0), `Chaos` (15.0).
  - Restitution, friction, and linear/angular damping scale with the selected speed via `getBallMaterial(speed)`.
  - Bumper blocks use `restitution: 1.0` with `CoefficientCombineRule.Max` so 45-degree deflectors produce crisp 90-degree turns at every speed.
- **Controlled Launch**: `setLinvel` initializes the ball along `launchDirection` inside `useFrame` to avoid effect-vs-frame races.

---

## 4. State Management (Zustand)

The state layer is divided into three isolated stores following Single Responsibility:

1. **`gameStore`** (`src/store/gameStore.ts`):
   - Manages phase transitions: `MENU` -> `LEVEL_SELECT` -> `PLAYING` -> `ROLLING` -> `WIN` / `FAIL`.
   - Tracks current level ID, set of removed block IDs, and active rolling timer.
   - Atomic action methods ensure level restarts and phase changes cleanly reset timers and block sets.
2. **`progressStore`** (`src/store/progressStore.ts`):
   - Persisted to browser `localStorage` (`voxelRollingSave`).
   - Stores set of unlocked levels and personal-best star ratings (1 to 3 stars) per level.
3. **`audioStore`** (`src/store/audioStore.ts`):
   - Persisted user sound volume and mute preferences.

---

## 5. Performance & Build Optimizations

- **Vite Rolldown Manual Chunks**: Heavy runtime libraries are partitioned into dedicated vendor chunks (`three`, `r3f`, `rapier`, `react`), enabling aggressive parallel downloads and browser caching.
- **Memoized Block Lists**: Level block parsing (`useMemo`) avoids rebuilding the mesh tree every frame.
- **Zero Heavy Image Assets**: UI icons, logos, favicons, and social cards use vector SVGs and procedural Web Audio API tones, keeping initial download small and load times instant.
