# Architecture & System Design — Voxel Rolling

This document describes the software architecture, rendering pipeline, physics integration, state management, accessibility, PWA setup, and bundle optimizations of **Voxel Rolling**.

---

## 1. High-Level Architectural Overview

Voxel Rolling is a client-side reactive 3D puzzle game combining **React 19**, **React Three Fiber (R3F)**, **Rapier Physics (WASM)**, and **Zustand 5**, wrapped in a flat retro-arcade CRT interface.

```mermaid
flowchart TB
    Root["React 19 Root (main.tsx)<br/>AppErrorBoundary + Service Worker"] --> App["App.tsx<br/>Screen Router + Lazy Scene"]

    App --> UI["UI & Overlay Layer<br/>MainMenu · LevelSelect · HUD · TutorialOverlay · Win · Fail · ErrorScreen"]
    App --> Boundary["CanvasErrorBoundary"]
    Boundary --> Scene["Lazy 3D Viewport (Scene.tsx)<br/>R3F Canvas + OrbitControls + Lighting + LevelDecor"]

    Scene --> Physics["Rapier Physics World<br/>(Physics key={level.id} paused={!active})"]
    Physics --> Ball["Ball (dynamic + CCD + explicit BallCollider)"]
    Physics --> Blocks["VoxelBlock (cube / bumper / curve + voxelTextures)"]
    Physics --> Mechanics["MekoramaMechanics<br/>(mover · rotor · gate · button · zapper · pushable · booster · portal)"]
    Physics --> Finish["FinishLine (goal marker)"]

    UI <--> Stores["Zustand Stores<br/>gameStore · progressStore · audioStore"]
    Ball <--> Stores
    Blocks <--> Stores

    PhysicsConfig["physicsConfig.ts<br/>(Single Source of Truth)"] --> Ball
    PhysicsConfig --> Blocks
    PhysicsConfig --> Simulator["simulateLevel.ts<br/>(Headless Rapier CI Tests)"]
```

---

## 2. Rendering Pipeline & Three.js Scene Graph

### Lazy-Loaded Persistent Canvas
- `Scene.tsx` is loaded with `React.lazy()` and prefetched (`preloadScene()`) when the user interacts with `MainMenu` or `LevelSelect`.
- Once activated, a single WebGL context persists across levels (`canvasActivated`), while hidden states mark the `<main>` layer `aria-hidden` and `inert`.
- When menus are open (`active === false`), `frameloop="never"` and `<Physics paused>` halt both rendering and simulation to save CPU/GPU.

### Canvas Configuration & Lighting
- **Antialiasing & DPR**: `antialias: true`, `powerPreference: 'default'`, and device pixel ratio capped at `dpr={[1, 1.5]}` to preserve frame rate and battery on high-DPI mobile screens.
- **Backdrop**: Dark space background (`#050807`), atmospheric `fog` (`25` to `70`), and subtle `Stars` (`count={600}`).
- **Lighting Model**:
  - `ambientLight` (intensity `0.85`) for uniform ambient readability.
  - `directionalLight` (intensity `1.6`) at `[12, 18, 12]` with a single `1024×1024` shadow map and `-0.0001` bias to avoid shadow acne without excessive GPU cost.
  - `hemisphereLight` (`#86efac` sky, `#064e3b` ground, intensity `0.65`) for outdoor voxel bounce lighting.

### Camera Rigging & OrbitControls
- `getLevelCenter()` computes the horizontal bounding-box center `[cx, 0, cz]` of all blocks in the active level.
- `CameraSetup` positions the isometric camera at `[cx + 14, 15, cz + 14]` and updates `OrbitControls` target to `[cx, 0, cz]`.
- `OrbitControls` disables panning (`enablePan={false}`), clamps zoom (`minDistance={6}`, `maxDistance={35}`), enables damping (`0.08`), and maps `touches={{ ONE: 0, TWO: 2 }}` for one-finger orbit and two-finger pinch zoom.

### Resilience & Error Recovery
- **Shared CRT Error Screens** (`src/components/ui/ErrorScreen.tsx` & `ErrorIllustrations.tsx`): Retro-arcade styled error views with 8-bit SVG art and clear recovery actions.
- **`AppErrorBoundary`** (`src/main.tsx`): Catches fatal React errors (`E-APP`).
- **`CanvasErrorBoundary`** (`src/App.tsx`): Catches 3D renderer crashes (`E-3D`) and chunk-load network errors (`E-NET`), letting the user retry the WebGL scene (`canvasKey` increment) or return to the menu.
- **WebGL Context Recovery** (`src/components/game/Scene.tsx`): Listens for `webglcontextlost` (`E-GL`) / unavailable WebGL (`E-GL-NA`) and `webglcontextrestored`, displaying recovery controls while paused.
- **Custom 404 Page** (`public/404.html`): Matches the retro-arcade CRT aesthetic for missing routes.

---

## 3. Physics Simulation (Rapier WASM)

- **Single Source of Truth (`src/physics/physicsConfig.ts`)**: All constants (`BALL_MASS`, `PUSHABLE_MASS`, `FIXED_TIMESTEP`, `WIN_RADIUS`, `WIN_HEIGHT`, `STUCK_SPEED`, `STUCK_SECONDS`, `LAUNCH_GRACE_SECONDS`), visual/collider sizes, curve segments (`getCurveSegments`), kinematic helpers (`computeMoverPosition`, `computeRotorAngle`), trigger/pad evaluators (`checkMechanicTriggers`, `evaluateSpecialPads`), ball colors & materials, Chaos ricochet math, and `RunTracker` are shared between the live game and the headless test runner (`src/physics/simulateLevel.ts`).
- **Explicit Collider Mass Parity**: Both `Ball.tsx` and `PushableBlock` (`MekoramaMechanics.tsx`) use `colliders={false}` with explicit `<BallCollider mass={BALL_MASS} />` (`1.5 kg`) and `<CuboidCollider mass={PUSHABLE_MASS} />` (`0.25 kg`) so live Rapier physics match headless simulation 1:1.
- **Formal Level Rules & Isolated Obstacle Tests**: `src/levels/levelRules.ts` enforces zero 3D OBB SAT overlap, swept `mover` and `rotor` clearance, pad support, valid button/portal links, multi-tier verticality, and complexity rules; `src/physics/obstacles.physics.test.ts` tests every obstacle mechanic in isolation.
- **Isolated Physics Worlds**: `<Physics key={level.id}>` cleanly tears down and recreates colliders when switching levels.
- **Continuous Collision Detection (CCD)**: Enabled on the dynamic ball (`ccd={true}`) to eliminate tunneling through thin deflectors or walls.
- **Dynamic Materials**:
  - Ball mass: `1.5` kg; fixed timestep `1/60`s.
  - Restitution, friction, and linear/angular damping scale with the selected speed preset via `getBallMaterial(speed)`.
  - Bumpers use `restitution: 1.0` with `CoefficientCombineRule.Max` so 45° deflectors produce reliable 90° turns at every speed.
- **Race-Free Launch**: Initial velocity (`setLinvel`, plus random `angvel` in Chaos mode) is applied inside `useFrame` rather than React effects.

---

## 4. State Management (Zustand)

State is partitioned into three focused stores:

| Store | File | Persisted | Storage Key | Responsibility |
| --- | --- | :-: | --- | --- |
| `useGameStore` | `src/store/gameStore.ts` | No | — | Game phase (`MENU` → `LEVEL_SELECT` → `PLAYING` → `ROLLING` → `WIN` / `FAIL`), `currentLevelId`, `removedBlockIds`, `activatedButtonIds`, `obstaclesMoving`, `tutorialOpen`, `elapsedTime`, `ballSpeed`, `failReason` (`fell` \| `stuck` \| `timeout` \| `zapped`) |
| `useProgressStore` | `src/store/progressStore.ts` | Yes | `voxelRollingSave` | Unlocked level IDs, personal-best star ratings (`0–3`), `tutorialSeen`, and `seenTips`, validated on rehydration via `sanitizeProgress()` |
| `useAudioStore` | `src/store/audioStore.ts` | Yes | `voxelRollingAudio` | `musicVolume`, `sfxVolume` (clamped `0..1`), and `muted` flag |

Guard checks inside `gameStore` actions ensure invalid phase transitions (e.g., `startRoll` outside `PLAYING`, `finishRun` outside `ROLLING`, `removeBlock` during `ROLLING`) are safely ignored.

---

## 5. Retro Arcade Design System, Input & Accessibility

- **Design System (`src/index.css`)**:
  - Arcade cabinet CSS custom properties (`--arc-bg`, `--arc-panel`, `--arc-border`, `--arc-gold`, `--arc-green`, `--arc-red`).
  - `Press Start 2P` pixel typography (`font-pixel`), crisp pixel text shadows, and notched 8-bit borders via stepped `box-shadow` (`.pixel-box`, `.pixel-box-gold`, `.pixel-box-red`, `.pixel-btn*`) with no rounded corners.
  - CRT scanline overlay styling on `MainMenu` and `LevelSelect`, floating Pac-Man style counters in `HUD`, and crisp 8-bit pixel SVG icons (`Icons.tsx`, `StarDisplay.tsx`).
- **Keyboard Controls (`src/hooks/useArcadeControls.ts`)**: Global listener supporting `Space` (Roll), `R` (Restart), `M` (Toggle Movers), `1–4` (Speed presets), and `Escape` (Close tutorial / Stage Select), ignoring held repeats, modifier combos, and form inputs.
- **Accessibility**:
  - `useFocusTrap` (`src/hooks/useFocusTrap.ts`) traps keyboard focus inside `WinScreen`/`FailScreen` modals and restores focus on close.
  - Screen-reader labels on the 3D canvas, live error alerts, hidden decorative SVGs, `inert` background layers, `focus-visible` gold outlines, and viewport zoom enabled.

---

## 6. PWA & SEO

- **PWA**: `public/manifest.webmanifest` (standalone display, maskable & standard PNG icons `192`/`512`, `favicon.svg`) and a minimal production Service Worker (`public/sw.js`) registered in `src/main.tsx` only when `import.meta.env.PROD` is true.
- **SEO**: Synchronized dynamic `document.title` per screen/level (`src/App.tsx`), JSON-LD schema, Open Graph / Twitter Card metadata (`public/og-image.jpg`, `public/og-image.svg`), `robots.txt`, `sitemap.xml`, and `<noscript>` fallback in `index.html`.

---

## 7. Performance & Build Optimizations

- **Vite 8 / Rolldown Code Splitting (`vite.config.ts`)**:
  - Eager chunks: `react`, `zustand`
  - Lazy chunks: `three`, `r3f`, `rapier` (excluded from `modulePreload` so initial Main Menu load never downloads the ~2.26 MB WASM bundle).
- **Build Speed**: `target: 'es2020'`, `sourcemap: false`, `reportCompressedSize: false`, and `optimizeDeps` pre-bundling for core dependencies.
- **Incremental TypeScript**: Project references with cached `node_modules/.tmp` `tsbuildinfo` in CI and a dedicated `tsconfig.test.json` for tests.
- **Zero External Audio / Minimal Assets**: Procedural Web Audio tones, SVG icons, and compressed JPEG backgrounds (`menu-bg.jpg`, `level-select-bg.jpg`, `og-image.jpg`).
