<div align="center">

<img src="public/og-image.jpg" alt="Voxel Rolling — 3D Isometric Physics Voxel Puzzle Game" width="720" />

# Voxel Rolling

**Remove blocks. Press Roll. Master 3D voxel physics puzzles.**

A retro arcade 3D isometric voxel puzzle game built with React 19, Three.js, React Three Fiber, and Rapier WASM physics.  
Playable on desktop (mouse & keyboard) and mobile (touch), and installable as a Progressive Web App.

[**Play Live Demo**](https://giteagley.github.io/) · [**Documentation**](docs/README.md) · [**Level Guide**](#levels--puzzle-mechanics) · [**Report Bug**](https://github.com/GitEagleY/voxel-rolling/issues) · [**Request Feature**](https://github.com/GitEagleY/voxel-rolling/issues)

<br />

[![CI & Deploy](https://github.com/GitEagleY/voxel-rolling/actions/workflows/deploy.yml/badge.svg)](https://github.com/GitEagleY/voxel-rolling/actions/workflows/deploy.yml)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r186-000000?logo=three.js&logoColor=white)](https://threejs.org/)
[![Rapier WASM](https://img.shields.io/badge/Physics-Rapier_WASM-orange)](https://rapier.rs/)
[![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-fbbf24.svg)](LICENSE)

</div>

---

## Table of Contents

- [About the Project](#about-the-project)
- [Key Features](#key-features)
- [How to Play](#how-to-play)
  - [Controls](#controls)
  - [Speed Presets](#speed-presets)
  - [Star Rating System](#star-rating-system)
- [Levels & Puzzle Mechanics](#levels--puzzle-mechanics)
- [Architecture](#architecture)
  - [Game State Machine](#game-state-machine)
  - [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Engineering & Performance](#engineering--performance)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Available Scripts](#available-scripts)
- [Testing & Quality Gates](#testing--quality-gates)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)
- [Author](#author)

---

## About the Project

**Voxel Rolling** is a tactile 3D physics puzzle game wrapped in a flat retro-arcade CRT aesthetic. Each stage presents an isometric voxel maze containing glowing golden removable blocks, angled 45° deflectors, guardrails, and decoy traps. Your goal is to remove the *minimum* number of blocks required so the launched metallic ball reaches the emerald finish marker within the par time.

Unlike brute-force physics toys, every level is verified by a **headless Rapier WASM simulator** in CI across multiple speed presets — guaranteeing that every level is deterministically solvable and cannot be beaten with zero removals.

---

## Key Features

- **15 Multi-Tier 3D Levels** — Handcrafted Mekorama-inspired dioramas across 7 distinct visual themes (`meadow`, `autumn`, `snowy`, `volcanic`, `copper`, `clockwork`, `factory`), with ramps, stepped islands, arches, and support pillars.
- **Mekorama Physics & Mechanics** — Smooth 90° curved turns (`curve`), pushable physics crates (`pushable`), red floor `button`s & sliding copper `gate`s, electric `zapper`s, kinematic `mover` sliders & spinning `rotor` blades with a free `MOVERS` pause toggle (`M`), spring `booster` jump pads, and paired `portal` warp rings.
- **Procedural Textures & Voxel Decor** — `16×16` Mekorama-style pixel `CanvasTexture`s on every block and deterministic Google Dino-style voxel perimeter decor.
- **Interactive Tutorial & Contextual Tips** — Optional, skippable, mobile-friendly 4-step coach overlay on first entry to Level 1 plus first-encounter `NEW MECHANIC` tip cards.
- **Real-time 3D WASM Physics** — Powered by `@react-three/rapier` with Continuous Collision Detection (CCD) to prevent tunneling at high speeds.
- **4 Distinct Speed Presets** — `Slow`, `Normal`, `Fast`, and wild `Chaos` ricochet mode, each with a unique ball color and tuned material physics (`restitution`, `friction`, damping).
- **Retro Arcade CRT Interface** — Crisp `Press Start 2P` pixel typography, notched 8-bit pixel boxes, floating HUD counters, scanline CRT screens, custom CRT error screens (`E-APP`, `E-3D`, `E-NET`, `E-GL`, `E-GL-NA`, `404.html`), and hand-crafted 8-bit SVG icons.
- **Procedural Web Audio** — Zero external audio files; sound effects and victory fanfares are synthesized on demand with the native Web Audio API.
- **Keyboard, Mouse & Touch Controls** — Full desktop arcade shortcuts (`Space`, `R`, `1–4`, `Escape`) alongside mobile-friendly `44px+` touch targets and orbit/pinch gestures.
- **Installable PWA** — Web App Manifest, maskable/standard PNG icons, and production Service Worker (`public/sw.js`).
- **Accessibility First** — Modal focus traps (`useFocusTrap`), `inert` hidden game layer, labeled canvas/error alerts, live star rating announcements, reduced-motion support, and visible focus rings.
- **Fast Initial Load** — 3D scene (`three`, `r3f`, `rapier` ~2.26 MB WASM) is lazily loaded and excluded from initial `modulePreload`, keeping the Main Menu lightweight and instant.
- **Resilient Runtime** — App and 3D `Canvas` error boundaries, WebGL context loss/restoration handling, and sanitized `localStorage` persistence.

---

## How to Play

1. **Inspect the Maze** — Orbit and zoom around the isometric 3D level to spot hidden deflectors, traps, and optimal paths.
2. **Remove Golden Blocks** — Click or tap glowing golden blocks (`#FFD700`) to remove both their visual mesh and Rapier collider.
3. **Choose Speed (Optional)** — Pick a ball speed preset (`Slow`, `Normal`, `Fast`, or `Chaos`).
4. **Launch the Ball** — Press **Roll!** (or `Space`) to launch the ball along the level's starting direction.
5. **Reach the Finish** — Guide the ball into the emerald finish marker before time runs out without falling off the track or getting stuck.
6. **Master 3 Stars** — Finish at or under par time while removing only the optimal number of blocks.

### Controls

| Action | Desktop (Mouse) | Keyboard | Mobile (Touch) |
| --- | --- | --- | --- |
| Remove block | Left-click golden block | — | Tap golden block |
| Orbit camera | Left-drag empty space / Right-drag | — | One-finger drag |
| Zoom camera | Scroll wheel | — | Two-finger pinch |
| Launch ball | Click **Roll!** | `Space` | Tap **Roll!** |
| Restart level | Click **Restart** | `R` | Tap **Restart** |
| Select speed preset | Click speed button | `1` / `2` / `3` / `4` | Tap speed button |
| Toggle moving obstacles | Click **MOVERS** / copper `O` block | `M` | Tap **MOVERS** / copper `O` block |
| Open tutorial | Click **?** / **HOW TO PLAY** | — | Tap **?** / **HOW TO PLAY** |
| Return to stage select | Click menu button | `Escape` | Tap menu button |

### Speed Presets

| Key | Preset | Speed (m/s) | Ball Color | Behavior |
| --- | --- | --- | --- | --- |
| `1` | **Slow** | `3.5` | `#60a5fa` (Blue) | Controlled, low-bounce roll for careful inspection |
| `2` | **Normal** | `6.5` | `#e4e4e7` (Silver) | Default balanced speed used for par-time verification |
| `3` | **Fast** | `10.0` | `#fb923c` (Orange) | Brisk pace with higher restitution and reduced damping |
| `4` | **Chaos** | `15.0` | `#e879f9` (Magenta) | Wild ricochet mode with random spin and ±14° bounce deflection |

> Ball colors are intentionally kept distinct from golden removable blocks (`#FFD700`) and green angled deflectors (`#4ade80`).

### Star Rating System

| Stars | Criteria |
| --- | --- |
| **1 Star** | Ball reached the finish line |
| **2 Stars** | Time `<= 1.5 × parTime` **OR** removed blocks `<= optimalRemovals` |
| **3 Stars** | Time `<= parTime` **AND** removed blocks `<= optimalRemovals` |

---

## Levels & Puzzle Mechanics

Not every golden block should be removed — guardrails, dead-end traps, and decoy blocks reward careful deduction:

| # | Name | Theme | Par Time | Time Limit | Optimal | Total | Key Mechanics |
| :-: | --- | --- | :-: | :-: | :-: | :-: | --- |
| 1 | **Twin Channels** | Meadow | `6s` | `20s` | `1` | `8` | Onboarding straight corridor with parallel decoy lanes |
| 2 | **The Grand Illusion** | Meadow | `10s` | `30s` | `3` | `8` | `curve` turns with floating decoy deflector & side branches |
| 3 | **The Covered Tunnel** | Autumn | `12s` | `35s` | `1` | `5` | Hidden deflector beneath roof + `pushable` crate |
| 4 | **Alpine Slopes** | Snowy | `15s` | `40s` | `3` | `6` | Three-tier ramp descent + `button` & sliding copper `gate` |
| 5 | **The Gauntlet** | Volcanic | `10s` | `40s` | `4` | `7` | `zapper` trap guarded by decoy deflector + `button` |
| 6 | **Copper Curves** | Copper | `16s` | `40s` | `3` | `5` | Two-tier hairpin U-turn + `curve`, 2 `mover`s, `pushable` |
| 7 | **Clockwork Gates** | Clockwork | `18s` | `44s` | `3` | `5` | 360° courtyard spiral + `rotor`, `button`, `gate`, `zapper` |
| 8 | **Mekorama Factory** | Factory | `22s` | `48s` | `3` | `5` | Three-tier cascade + `curve`, `mover`, `rotor`, `button`, `gate`, `zapper`, `pushable` |
| 9 | **Spring Canyon** | Meadow | `13s` | `36s` | `3` | `6` | 3 stepped floating islands + 2 `booster` jumps, `pushable` |
| 10 | **Warp Pipes** | Copper | `13s` | `36s` | `3` | `6` | 3 elevated towers + 2 pairs of `portal` warp rings, `pushable` |
| 11 | **Autumn Mill** | Autumn | `16s` | `40s` | `3` | `6` | 4-leg watermill snake + `mover`, `rotor`, speed `booster`, `pushable` |
| 12 | **Glacier Express** | Snowy | `16s` | `40s` | `3` | `5` | Two snowy tiers + `booster` ski-jump, `button`, `gate` |
| 13 | **Magma Switchyard** | Volcanic | `18s` | `42s` | `3` | `5` | Lava switchyard + `portal`, `button`, 2 `zapper`s, trap deflector |
| 14 | **Clockwork Spire** | Clockwork | `18s` | `44s` | `3` | `5` | Spiral tower descent + `booster`, `mover`, `rotor`, `button`, `gate` |
| 15 | **Grand Diorama** | Factory | `20s` | `48s` | `3` | `6` | 3-island finale combining every mechanic in the game |

---

## Architecture

### Game State Machine

```mermaid
stateDiagram-v2
    [*] --> MENU
    MENU --> LEVEL_SELECT: Start / Stages
    LEVEL_SELECT --> MENU: Back
    LEVEL_SELECT --> PLAYING: Select Level
    PLAYING --> PLAYING: Remove Block / Reset / Speed
    PLAYING --> ROLLING: Roll! (Space)
    ROLLING --> PLAYING: Restart (R)
    ROLLING --> WIN: Reach Finish
    ROLLING --> FAIL: fell / stuck / timeout / zapped
    WIN --> PLAYING: Next Level / Retry
    WIN --> LEVEL_SELECT: Stages
    FAIL --> PLAYING: Retry (R)
    FAIL --> LEVEL_SELECT: Stages
```

### Project Structure

```text
voxel-rolling/
├── .github/
│   └── workflows/
│       └── deploy.yml              # CI/CD: lint, typecheck, tests, build & Pages deploy
├── docs/                           # Deep-dive technical documentation
│   ├── README.md                   # Documentation index
│   ├── architecture.md             # Rendering, physics, state & bundle architecture
│   ├── game-mechanics.md           # Gameplay loop, math, speeds & level design
│   ├── code-principles.md          # DRY, KISS & SOLID applied to the codebase
│   ├── contributing.md             # Level creation & physics solvability guide
│   ├── level-design-rules.md       # Formal 3D OBB, clearance & complexity rules
│   └── deployment.md               # GitHub Pages & Actions workflow guide
├── public/                         # Static assets, SEO & PWA files
│   ├── manifest.webmanifest        # Installable PWA manifest
│   ├── sw.js                       # Minimal production service worker
│   ├── icon-192.png / icon-512.png # Standard & maskable PWA icons
│   ├── og-image.jpg / og-image.svg # Social preview cards
│   ├── favicon.svg
│   ├── robots.txt / sitemap.xml
│   └── 404.html
├── src/
│   ├── main.tsx                    # Entry point, AppErrorBoundary & SW registration
│   ├── App.tsx                     # Screen router, lazy Scene, CanvasErrorBoundary
│   ├── index.css                   # Tailwind 4 + retro arcade CRT design tokens
│   ├── audio/
│   │   └── audioManager.ts         # Procedural Web Audio synthesizer
│   ├── components/
│   │   ├── game/                   # 3D R3F scene (Scene, Level, Ball, VoxelBlock, MekoramaMechanics, LevelDecor, voxelTextures, FinishLine)
│   │   ├── hud/                    # Floating arcade HUD (HUD, RollButton, StarDisplay, TutorialOverlay)
│   │   └── ui/                     # Screens & modals (MainMenu, LevelSelect, Win, Fail, ErrorScreen, ErrorIllustrations, Icons)
│   ├── hooks/
│   │   ├── useArcadeControls.ts    # Space / R / M / 1-4 / Esc shortcuts (+ tests)
│   │   ├── useFocusTrap.ts         # Accessible modal focus trapping (+ tests)
│   │   └── useStarRating.ts        # Deterministic star calculation (+ tests)
│   ├── levels/
│   │   ├── index.ts                # Level registry (LEVELS, getLevel, getNextLevelId)
│   │   ├── types.ts                # LevelData & BlockDefinition interfaces
│   │   ├── level1.ts – level15.ts  # 15 multi-tier level definitions with optimal solutions
│   │   ├── levelRules.ts           # 3D OBB SAT, swept clearances & complexity validator
│   │   ├── levels.test.ts          # Static geometry, levelRules & silhouette tests
│   │   └── levels.physics.test.ts  # Headless Rapier solvability & trap tests
│   ├── physics/
│   │   ├── physicsConfig.ts        # Shared physics constants, materials, curves, movers & RunTracker
│   │   ├── physicsConfig.test.ts   # Unit tests for physics config
│   │   ├── obstacles.physics.test.ts # Isolated Rapier tests per obstacle type
│   │   └── simulateLevel.ts        # Headless Rapier simulator for CI verification
│   ├── store/
│   │   ├── gameStore.ts            # Ephemeral phase, timer, movers toggle, speed & removed blocks
│   │   ├── progressStore.ts        # Persisted unlocks, best stars, tutorialSeen & seenTips
│   │   └── audioStore.ts           # Persisted volume & mute settings
│   └── utils/
│       ├── constants.ts            # Shared gameplay & storage constants
│       ├── errorHelpers.ts         # Error formatting & chunk-load detection (+ tests)
│       └── logger.ts               # Lightweight namespaced logger
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
├── index.html
├── package.json
├── tsconfig*.json
├── vite.config.ts
└── vitest.config.ts
```

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | [React 19](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) (strict mode, incremental builds) |
| Build Tool | [Vite 8](https://vite.dev/) with Rolldown code splitting |
| 3D Rendering | [Three.js](https://threejs.org/) (`r186`), [React Three Fiber](https://r3f.docs.pmnd.rs/) (`v9`), [`@react-three/drei`](https://drei.docs.pmnd.rs/) |
| Physics Engine | [`@react-three/rapier`](https://github.com/pmndrs/react-three-rapier) (Rapier WASM) |
| State Management | [Zustand 5](https://zustand-demo.pmnd.rs/) with sanitized `localStorage` persistence |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) + custom retro-arcade CRT utilities |
| Audio | Native Web Audio API (procedural synthesis) |
| Linting | [oxlint](https://oxc.rs/docs/guide/usage/linter.html) |
| Testing | [Vitest 5](https://vitest.dev/), React Testing Library, `jsdom`, headless Rapier |
| CI/CD | [GitHub Actions](https://docs.github.com/en/actions) → GitHub Pages |

---

## Engineering & Performance

- **Single Source of Truth for Physics** — `src/physics/physicsConfig.ts` drives both the live R3F scene and the headless Rapier simulator so tested levels behave identically in-game.
- **Lazy 3D & WASM Splitting** — `three`, `r3f`, and `rapier` live in dedicated chunks loaded only when entering a level (and prefetched on menu hover/focus).
- **Zero-Waste Backgrounding** — `frameloop={active ? 'always' : 'never'}` and `<Physics paused={!active}>` halt GPU/CPU work while menus are open.
- **Mobile-Safe DPR & Shadows** — Device pixel ratio capped at `[1, 1.5]` with a single `1024×1024` directional shadow map.
- **Incremental TypeScript & CI Caching** — Split `tsconfig.test.json` and cached `node_modules/.tmp` `tsbuildinfo` keep CI checks fast.

---

## Getting Started

### Prerequisites

- **Node.js** `22 LTS` (recommended, matches CI) or `>= 20`
- **npm** `10+`

### Installation

```bash
# Clone the repository
git clone https://github.com/GitEagleY/voxel-rolling.git
cd voxel-rolling

# Install dependencies (clean lockfile install)
npm ci

# Start the Vite dev server with HMR
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server with Hot Module Replacement |
| `npm run lint` | Run `oxlint` static analysis across the codebase |
| `npm run typecheck` | Run incremental TypeScript project checks (`tsc -b`) |
| `npm run typecheck:tests` | Type-check test files via `tsconfig.test.json` |
| `npm test` | Start Vitest in interactive watch mode |
| `npm test -- --run` | Run all unit, hook, schema, and headless physics tests once |
| `npm run build` | Type-check and build the production bundle to `dist/` |
| `npm run build:only` | Build `dist/` without running `tsc -b` (used in CI after typecheck) |
| `npm run preview` | Serve the built `dist/` bundle locally |

---

## Testing & Quality Gates

Every push and pull request targeting `main` runs the full CI pipeline in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `npm run lint` — fast `oxlint` check
2. `npm run typecheck` & `npm run typecheck:tests` — strict TypeScript checks
3. `npm test -- --run` — Vitest suite (**12 test files, 314 tests**) covering:
   - Zustand store transitions & `localStorage` sanitization (`src/store.test.ts`)
   - Hooks & UI: `useArcadeControls`, `useFocusTrap`, `useStarRating`, `TutorialOverlay`, `ErrorScreen`, `errorHelpers`
   - Procedural decor determinism (`src/components/game/decorGenerator.test.ts`)
   - Physics config & isolated obstacle tests (`src/physics/physicsConfig.test.ts`, `src/physics/obstacles.physics.test.ts`)
   - Static schema, `levelRules` 3D OBB/verticality/complexity & silhouette uniqueness (`src/levels/levels.test.ts`)
   - **Headless Rapier physics solvability** for all 15 levels across every speed preset (`src/levels/levels.physics.test.ts`)
4. `npm run build:only` — production Vite build
5. **Deploy to GitHub Pages** — runs only on `main` pushes and manual `workflow_dispatch`

---

## Documentation

Comprehensive guides live in [`docs/`](docs/README.md):

| Document | Summary |
| --- | --- |
| [Architecture & System Design](docs/architecture.md) | Rendering pipeline, Rapier physics, Zustand stores, lazy loading & PWA |
| [Game Mechanics & Level Design](docs/game-mechanics.md) | Core loop, block types, deflection math, speed presets & star criteria |
| [Clean Code Principles](docs/code-principles.md) | How DRY, KISS, and SOLID are applied across the repository |
| [Creating & Contributing Levels](docs/contributing.md) | `LevelData` contract, bumper geometry rules & physics verification |
| [Level Design & Validation Rules](docs/level-design-rules.md) | Formal 3D OBB zero-overlap, clearance & complexity rules |
| [Deployment Guide](docs/deployment.md) | GitHub Pages configuration and CI/CD pipeline breakdown |

---

## Contributing

Contributions are welcome — especially new puzzle levels, accessibility improvements, and physics tests!

Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening a pull request. For level design specifics, see [`docs/contributing.md`](docs/contributing.md).

---

## Security

If you discover a security vulnerability, please follow the reporting instructions in [`SECURITY.md`](SECURITY.md) instead of opening a public issue.

---

## License

Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for more information.

---

## Author

- **GitEagleY** — [@GitEagleY](https://github.com/GitEagleY)
