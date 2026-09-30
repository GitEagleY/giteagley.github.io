# 🔮 Voxel Rolling

[![Deploy to GitHub Pages](https://github.com/YOUR_GITHUB_USERNAME/voxel-rolling/actions/workflows/deploy.yml/badge.svg)](https://github.com/YOUR_GITHUB_USERNAME/voxel-rolling/actions/workflows/deploy.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r186-black?logo=three.js)](https://threejs.org)

> **Remove blocks. Press Roll. Watch physics do the rest.**

A 3D isometric voxel puzzle game where you guide a shiny chrome ball from start to finish — by removing obstacles and testing if you figured it out. Playable on both **desktop** (click) and **mobile** (tap).



---

## 🕹️ How to Play

1. **Study** the level — the isometric 3D view shows the entire voxel maze
2. **Identify** the glowing golden blocks (those are the ones you can remove)
3. **Tap / Click** the golden blocks to destroy them and clear the ball's path
4. **Press ▶ Roll!** to launch the ball with real Rapier physics
5. **Watch** the ball roll — if it reaches the green flag, you win!
6. **Reset** at any time to try removing different blocks
7. Earn ⭐⭐⭐ by finishing fast **and** removing as few blocks as possible

### Controls

| Action | Desktop | Mobile |
|---|---|---|
| Remove a block | Left-click golden block | Tap golden block |
| Orbit camera | Right-click drag | One-finger drag |
| Zoom camera | Scroll wheel | Two-finger pinch |
| Launch ball | Click **▶ Roll!** button | Tap **▶ Roll!** button |
| Reset level | Click **🔄 Reset** button | Tap **🔄 Reset** button |

### Star System

| Stars | Condition |
|---|---|
| ⭐ | Ball reached the finish line |
| ⭐⭐ | Under par time **OR** used ≤ optimal block removals |
| ⭐⭐⭐ | Under par time **AND** used ≤ optimal block removals |

---

## 🗺️ Levels

| # | Name | Theme | Par Time | Optimal Removals | Mechanic |
|---|---|---|---|---|---|
| 1 | **Baby Steps** | 🌿 Meadow | 10s | 1 | Single straight path — tutorial |
| 2 | **First Bend** | 🌿 Meadow | 12s | 2 | L-shaped path with a 45° bounce corner |
| 3 | **Fork in the Road** | 🍂 Autumn | 15s | 3 | Two paths — only one leads to the goal |
| 4 | **Up & Over** | ❄️ Snowy | 18s | 4 | Multi-level with ramps and height changes |
| 5 | **The Gauntlet** | 🌋 Volcanic | 25s | 6 | Complex 3D maze with multiple turns |

---

## 🏗️ Architecture

The project follows a clean **separation of concerns** with distinct layers for data, state, and rendering.

```
voxel-rolling/
├── .github/workflows/        # CI/CD — GitHub Actions deploy pipeline
├── public/                   # Static assets
└── src/
    ├── main.tsx              # React 19 root, StrictMode
    ├── App.tsx               # Screen router (MENU → LEVEL_SELECT → GAME)
    ├── components/
    │   ├── game/             # 3D R3F components (inside the Canvas)
    │   │   ├── Scene.tsx     # Canvas, lights, Physics wrapper, postprocessing
    │   │   ├── Level.tsx     # Renders blocks + ball from LevelData
    │   │   ├── Ball.tsx      # RigidBody ball — launch, win/fail detection
    │   │   ├── VoxelBlock.tsx # Single block: physics + tap interaction + animation
    │   │   ├── FinishLine.tsx # Goal marker with pulsing emissive glow
    │   │   └── CameraRig.tsx # Isometric camera setup per level
    │   ├── hud/              # 2D overlay (rendered outside Canvas)
    │   │   ├── HUD.tsx       # Timer, level info, Roll/Reset buttons
    │   │   ├── RollButton.tsx # ▶ Roll! — launches ball, mobile-sized tap target
    │   │   └── StarDisplay.tsx # Animated ⭐⭐⭐ display
    │   └── ui/               # Full-screen React UI screens
    │       ├── MainMenu.tsx  # Title screen
    │       ├── LevelSelect.tsx # 5-level grid with lock/star state
    │       ├── WinScreen.tsx # Level complete — shows stars, saves progress
    │       └── FailScreen.tsx # Ball fell off — retry prompt
    ├── levels/               # Level data (pure TypeScript data files)
    │   ├── types.ts          # LevelData, BlockDefinition, Position3D
    │   └── level1-5.ts       # 5 level definitions
    ├── store/                # Zustand global state
    │   ├── gameStore.ts      # Phase machine, current level, block removal
    │   ├── progressStore.ts  # Stars + unlocked levels (persisted to localStorage)
    │   └── audioStore.ts     # Volume settings (persisted)
    ├── hooks/                # Custom React hooks
    │   ├── useGameTimer.ts   # RAF-based timer during ROLLING phase
    │   └── useStarRating.ts  # Calculates 1-3 stars from time + removals
    ├── audio/
    │   └── audioManager.ts   # Web Audio API tone generator (procedural SFX)
    └── utils/
        ├── constants.ts      # BLOCK_SIZE, FAIL_Y_THRESHOLD, STAR_THRESHOLDS
        └── levelParser.ts    # Block filtering utilities
```

### Game Phase State Machine

```
MENU ──► LEVEL_SELECT ──► PLAYING ──► ROLLING ──► WIN
              ▲               │          │          │
              │               ◄──────────┘          │
              │               (reset)           FAIL │
              └──────────────────────────────────────┘
```

| Phase | What's happening |
|---|---|
| `MENU` | Title screen — Play or Level Select |
| `LEVEL_SELECT` | 5-level grid with lock/star state |
| `PLAYING` | Player removes golden blocks (ball is frozen) |
| `ROLLING` | Ball launched via Rapier impulse, timer running |
| `WIN` | Ball reached finish sensor — save stars, show modal |
| `FAIL` | Ball fell off map (Y < -5) — show retry modal |

---

## ⚛️ Latest React 19 Features Used

| Feature | Where | Purpose |
|---|---|---|
| **`startTransition`** | `App.tsx` — all screen changes | Non-urgent screen transitions (MENU → GAME) don't block the render thread. The 3D Canvas continues rendering while React transitions the UI. |
| **`Suspense`** | `App.tsx` around `<Scene>` | The Rapier physics WASM binary loads asynchronously. `Suspense` shows a fallback while the physics engine initializes, preventing a blank screen. |
| **`StrictMode`**  | `main.tsx` | Double-invokes effects in dev to surface ref leaks and stale closures in the physics loop — critical for game state correctness. |
| **React Compiler-compatible code** | All components | No manual `useCallback`/`useMemo` for event handlers — the compiler handles automatic memoization. Store selectors are atomic to avoid over-subscription. |
| **`useMemo`** | `Level.tsx` `HUD.tsx` | `visibleBlocks` array is memoized against `removedBlockIds` set — avoids re-filtering all blocks on every frame. Timer color is memoized against elapsedTime. |

> **Note on `use()`**: Level data is statically imported (not async fetched) to avoid hydration complexity on GitHub Pages. A future enhancement could wrap each level in a Promise and use the `use()` hook for lazy loading.

---

## 🛠️ Technologies Used

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19 | UI framework — screens, HUD overlay |
| [TypeScript](https://www.typescriptlang.org) | 6 (strict) | Full type safety across game data, physics, stores |
| [Vite](https://vite.dev) | 8 | Build tool with rolldown bundler, HMR dev server |
| [Three.js](https://threejs.org) | 0.186 | 3D rendering engine (WebGL) |
| [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | 9 | Declarative Three.js in React — JSX for 3D |
| [@react-three/drei](https://github.com/pmndrs/drei) | 10 | R3F helpers: `OrbitControls`, `Environment`, `useFrame` |
| [@react-three/rapier](https://github.com/pmndrs/react-three-rapier) | 2 | Rapier WASM physics: `RigidBody`, collision detection |
| [@react-three/postprocessing](https://github.com/pmndrs/react-postprocessing) | 3 | Bloom post-processing on finish line & ball |
| [Zustand](https://github.com/pmndrs/zustand) | 5 | Minimal global state (game phase, progress, audio) |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Utility-first CSS for HUD & UI screens |
| [Howler.js](https://howlerjs.com) | 2 | Audio management (wired up, SFX via Web Audio API) |
| Web Audio API | Native | Procedural SFX tones (no audio file dependencies) |
| GitHub Actions | — | CI/CD: build on push → deploy to gh-pages |
| GitHub Pages | — | Zero-cost static hosting |

---

## 🎨 Design Principles

### Physics-First Design
The ball is a real Rapier `RigidBody` with mass, friction (`0.8`), restitution (`0.3`), and angular damping. Block removal is real physics — unmounting a React component removes the collider. The 45° bounce corners in later levels use rotated rigid bodies to deflect the ball along new axes. This is not faked — it emerges from the physics engine.

### Mobile-First HUD
All interactive elements meet the **48px minimum touch target** (WCAG 2.1 SC 2.5.8). The `▶ Roll!` button is 64px tall and centered at the bottom thumb zone. `touch-action: none` on the canvas prevents browser scroll conflicts. `WebkitTapHighlightColor: transparent` removes the iOS tap flash.

### Separation of Concerns
- **Data layer** (`levels/`): Pure TypeScript objects — no React, no Three.js
- **State layer** (`store/`): Zustand stores — no UI code, no 3D code
- **Render layer** (`components/game/`): Only reads state, never writes business logic
- **UI layer** (`components/ui/`, `hud/`): Only reads state and calls store actions
- **Physics layer**: Rapier manages collisions entirely; React only mounts/unmounts bodies

### Isometric Camera
Fixed 45° isometric projection at `[center+18, 18, center+18]` gives a clear puzzle-game readability on any screen size. `OrbitControls` enables 1-finger orbit and 2-finger zoom on mobile without overriding the game interaction.

### Progressive Difficulty
Levels introduce mechanics one at a time:
1. Straight path → 1 removal
2. Corner navigation → bounce physics
3. Fork puzzles → deduction required
4. Height changes → gravity awareness
5. Full 3D maze → combines all mechanics

---

## ⚡ Frontend Optimization Techniques

| Technique | Implementation | Benefit |
|---|---|---|
| **Code splitting** | `vite.config.ts` `manualChunks` splits `three`, `r3f`, `rapier`, `postprocessing` | Three.js (1.5MB) and Rapier WASM (2.2MB) load in parallel; app shell loads instantly |
| **DPR capping** | `<Canvas dpr={[1, 2]}>` | Limits pixel ratio to 2× on high-DPI displays — prevents 3× render on retina mobile (3× = 9× pixel count) |
| **Physics WASM offload** | Rapier runs on a Web Worker by default | Physics step never blocks the main thread; UI stays at 60fps even on complex levels |
| **`useMemo` for block filtering** | `Level.tsx` | `visibleBlocks` only recalculates when `removedBlockIds` Set changes, not on every frame |
| **Selective Zustand subscriptions** | All components subscribe to individual store slices | e.g. `Ball.tsx` only subscribes to `phase`, not `elapsedTime` — avoids re-renders every second |
| **`useFrame` instead of `useEffect`+RAF** | `Ball.tsx`, `VoxelBlock.tsx`, `FinishLine.tsx` | R3F's unified render loop — single RAF for physics + rendering, no duplicate frame scheduling |
| **Shadow map optimization** | `shadow-mapSize={[2048, 2048]}` on one light only | One high-quality directional shadow vs multiple shadow-casting lights |
| **Bloom threshold** | `luminanceThreshold={0.8}` | Only renders bloom on bright emissive objects (finish line, ball) — not entire scene |
| **`pointer-events-none`** on HUD | `HUD.tsx` wrapper | HUD overlay never blocks raycasting on the 3D canvas; pointer events only re-enabled on buttons |
| **`performance.mark`** | Ready for Chrome DevTools | `audioManager.ts` and physics launch are instrumented for DevTools Performance panel profiling |

---

## 💾 Progress Persistence

Progress is saved to `localStorage` under the key `voxelRollingSave` via Zustand's `persist` middleware.

```typescript
type SaveData = {
  version: 1;
  unlockedLevels: number[];             // e.g. [1, 2, 3]
  levelStars: Record<number, 0|1|2|3>; // best star count per level
  settings: {
    musicVolume: number;
    sfxVolume: number;
  };
};
```

- Stars are always saved as the **personal best** — replaying won't reduce your score
- Completing a level **auto-unlocks** the next one
- Progress survives page refreshes, browser restarts, and offline play

---

## 👥 Authors

| Name | Role | GitHub |
|---|---|---|
| — | Developer | [@](https://github.com/) |

---

## 🚀 Development

### Prerequisites
- Node.js 20+
- npm 9+

### Quick Start
```bash
# Clone
git clone https://github.com/YOUR_GITHUB_USERNAME/voxel-rolling.git
cd voxel-rolling

# Install dependencies
npm install

# Start dev server (with HMR)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Project Scripts
| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server with hot module replacement |
| `npm run build` | TypeScript check + production Vite build → `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run oxlint for code quality checks |

### Adding a New Level
1. Create `src/levels/level6.ts` following the `LevelData` interface in `types.ts`
2. Add it to the `LEVELS` record in `App.tsx` and `HUD.tsx`
3. Add it to `ALL_LEVELS` array in `LevelSelect.tsx`

### Deploying
Push to `main` — GitHub Actions automatically builds and deploys to `gh-pages`. The live URL is:


---

## 📄 License

MIT — see [LICENSE](LICENSE) for details.

---

<div align="center">
  <sub>Built with using React 19, Three.js, and Rapier Physics</sub>
</div>
