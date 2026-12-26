# Voxel Rolling

[![Deploy to GitHub Pages](https://github.com/GitEagleY/GitEagleY.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/GitEagleY/GitEagleY.github.io/actions/workflows/deploy.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r186-black?logo=three.js)](https://threejs.org)
[![Vitest](https://img.shields.io/badge/Vitest-passing-brightgreen?logo=vitest)](https://vitest.dev)

> **Remove blocks. Press Roll. Master 3D voxel physics puzzles.**

A 3D isometric voxel puzzle game where you guide a shiny metallic ball from start to finish by removing obstacle blocks and testing your trajectory with real physics. Playable on both desktop (mouse) and mobile (touch).

[Play now on GitHub Pages](https://giteagley.github.io/)

---

## Documentation

Full architectural, technical, and mechanical documentation is available in [`docs/`](docs/):

- [Architecture & Rendering Pipeline](docs/architecture.md)
- [Game Mechanics & Deflection Physics](docs/game-mechanics.md)
- [Clean Code Principles (DRY, KISS, SOLID)](docs/code-principles.md)
- [Creating & Contributing Levels](docs/contributing.md)

---

## How to Play

1. **Study the Level**: The isometric 3D view shows the entire voxel maze. Rotate the camera with a one-finger drag on mobile or left-click drag on PC.
2. **Identify Removable Blocks**: Glowing golden blocks indicate removable obstacles.
3. **Tap / Click to Remove**: Tapping a golden block removes both its visual mesh and its physics collider immediately.
4. **Press Roll!**: Launches the ball with smooth, natural physics.
5. **Goal**: Guide the ball to the green finish marker to win.
6. **Restart**: Tap the Restart button anytime to reset the level and test different paths.
7. **Star Rating**: Earn up to 3 stars by completing the level fast and removing as few blocks as possible.

### Controls

| Action | Desktop | Mobile |
|---|---|---|
| Remove Block | Left-click golden block | Tap golden block |
| Orbit Camera | Left-drag empty space / Right-drag | One-finger drag |
| Zoom Camera | Scroll wheel | Two-finger pinch |
| Launch Ball | Click **Roll!** button | Tap **Roll!** button |
| Restart Level | Click **Restart** button | Tap **Restart** button |

### Star System

| Stars | Condition |
|---|---|
| 1 Star | Ball reached the finish line |
| 2 Stars | Time ≤ 1.5× par time OR used ≤ optimal block removals |
| 3 Stars | Time ≤ par time AND used ≤ optimal block removals |

---

## Levels & Puzzle Mechanics

Each level introduces genuine puzzle deduction — not all golden blocks should be removed! Guardrail blocks, trap corridors, and decoy blocks must be identified to achieve 3-star mastery:

| Level | Name | Theme | Par Time | Time Limit | Optimal Removals | Total Removable | Mechanic |
|---|---|---|---|---|---|---|---|
| 1 | **Twin Channels** | Meadow | 6s | 20s | 1 | 8 | Straight corridor with parallel decoy lanes & overhead arch decoys |
| 2 | **The Grand Illusion** | Meadow | 10s | 30s | 3 | 8 | Multi-turn track with floating decoy deflector & side branches |
| 3 | **The Covered Tunnel** | Autumn | 12s | 35s | 1 | 5 | Hidden deflector beneath a solid roof; rotate camera to inspect |
| 4 | **Alpine Slopes** | Snowy | 15s | 40s | 3 | 6 | Three-tier ramp descent with exact 90° deflectors & dead ends |
| 5 | **The Gauntlet** | Volcanic | 10s | 40s | 5 | 11 | Gated volcanic corridor; all 5 central gates must be cleared |

---

## Architecture & Codebase

```
voxel-rolling/
├── .github/workflows/        # CI/CD: GitHub Actions deployment pipeline
├── docs/                     # Detailed architectural and mechanical guides
├── public/                   # Favicon, OG social card, static assets
└── src/
    ├── main.tsx              # React 19 root with AppErrorBoundary
    ├── App.tsx               # Screen router (MENU, LEVEL_SELECT, GAME)
    ├── components/
    │   ├── game/             # 3D R3F components (Scene, Level, Ball, VoxelBlock, FinishLine)
    │   ├── hud/              # 2D heads-up display overlay (RollButton, Timer, Stars)
    │   └── ui/               # Full-screen menus (MainMenu, LevelSelect, WinScreen, FailScreen)
    ├── levels/               # Level registry (index.ts) and level1.ts–level5.ts
    ├── physics/              # Shared physics config & headless Rapier simulator
    ├── store/                # Zustand stores (gameStore, progressStore, audioStore)
    ├── hooks/                # Custom React hooks (useStarRating)
    ├── audio/                # Procedural Web Audio API sound manager
    └── utils/                # Constants and logger
```

### Game State Machine

```
MENU --> LEVEL_SELECT --> PLAYING --> ROLLING --> WIN
              ^               |          |          |
              |               <----------+          |
              |                 (restart)      FAIL |
              <-------------------------------------+
```

---

## Technologies Used

- **React 19**: Modern UI and component state management.
- **TypeScript (Strict Mode)**: 100% type safety across physics, geometry, and stores.
- **Vite 8**: Modern build tool with Rolldown manual chunk splitting.
- **Three.js & React Three Fiber (R3F)**: Declarative WebGL 3D rendering.
- **@react-three/drei**: Isometric controls and lighting helpers.
- **@react-three/rapier**: High-performance WASM physics simulation.
- **Zustand 5**: Lightweight state management with persistent storage.
- **Tailwind CSS 4**: Modern styling for responsive menus and overlays.
- **Vitest**: Unit testing suite for stores, star logic, and level validity.
- **Web Audio API**: Real-time sound synthesis with zero external audio assets.

---

## Clean Code & Optimization

- **DRY, KISS, SOLID**: Isolated responsibilities, declarative state machine, reusable vector iconography.
- **Continuous Collision Detection (CCD)**: Enabled on dynamic bodies to prevent tunneling.
- **Calibrated Rolling Velocity**: Explicit mass and linear velocity for realistic, trackable ball movement.
- **Mobile Touch Target Optimization**: All buttons and interactive areas adhere to WCAG 48px+ touch targets.
- **Device Pixel Ratio (DPR) Capping**: Capped at `[1, 2]` to preserve frame rate on high-DPI displays.

---

## Development & Testing

```bash
# Install dependencies
npm install

# Start development server with HMR
npm run dev

# Run unit tests
npm test

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Authors

| Name | Role | GitHub |
|---|---|---|
| Contributor | Developer | [@GitEagleY](https://github.com/GitEagleY) |

---

## License

MIT - see [LICENSE](LICENSE) for details.
