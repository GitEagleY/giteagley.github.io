# Voxel Rolling

[![Deploy to GitHub Pages](https://github.com/YOUR_GITHUB_USERNAME/voxel-rolling/actions/workflows/deploy.yml/badge.svg)](https://github.com/YOUR_GITHUB_USERNAME/voxel-rolling/actions/workflows/deploy.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev)
[![Three.js](https://img.shields.io/badge/Three.js-r186-black?logo=three.js)](https://threejs.org)
[![Vitest](https://img.shields.io/badge/Vitest-passing-brightgreen?logo=vitest)](https://vitest.dev)

> **Remove blocks. Press Roll. Master 3D voxel physics puzzles.**

A 3D isometric voxel puzzle game where you guide a shiny metallic ball from start to finish by removing obstacle blocks and testing your trajectory with real physics. Playable on both desktop (mouse) and mobile (touch).

[Play now on GitHub Pages](https://YOUR_GITHUB_USERNAME.github.io/)

---

## Documentation

Full architectural, technical, and mechanical documentation is available in [`docs/`](docs/):

- [Architecture & Rendering Pipeline](docs/architecture.md)
- [Game Mechanics & Deflection Physics](docs/game-mechanics.md)
- [Clean Code Principles (DRY, KISS, SOLID)](docs/code-principles.md)
- [Creating & Contributing Levels](docs/contributing.md)

---

## How to Play

1. **Study the Level**: The isometric 3D view shows the entire voxel maze. Rotate the camera with a one-finger drag on mobile or right-click drag on PC.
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
| 2 Stars | Under par time OR used <= optimal block removals |
| 3 Stars | Under par time AND used <= optimal block removals |

---

## Levels & Puzzle Mechanics

Each level introduces genuine puzzle deduction — not all golden blocks should be removed! Guardrail blocks, trap corridors, and decoy blocks must be identified to achieve 3-star mastery:

| Level | Name | Theme | Par Time | Optimal Removals | Total Removable | Mechanic |
|---|---|---|---|---|---|---|
| 1 | **Baby Steps** | Meadow | 6s | 1 | 2 | Straight corridor; tutorial on ignoring decoy blocks |
| 2 | **First Bend** | Meadow | 8s | 2 | 4 | 90-degree corner with corner deflector & side decoy blocks |
| 3 | **Fork in the Road** | Autumn | 10s | 3 | 5 | Diverging paths; avoiding dead-end trap corridors |
| 4 | **Up & Over** | Snowy | 8s | 3 | 5 | Elevation rise where protective guardrails must stay intact |
| 5 | **The Gauntlet** | Volcanic | 14s | 5 | 8 | 3D maze combining successive 90-degree reflections & decoys |

---

## Architecture & Codebase

```
voxel-rolling/
├── .github/workflows/        # CI/CD: GitHub Actions deployment pipeline
├── docs/                     # Detailed architectural and mechanical guides
├── public/                   # Favicon, OG social card, static assets
└── src/
    ├── main.tsx              # React 19 root with StrictMode
    ├── App.tsx               # Screen router (MENU, LEVEL_SELECT, GAME)
    ├── components/
    │   ├── game/             # 3D R3F components (Canvas, Scene, Level, Ball, Blocks)
    │   ├── hud/              # 2D heads-up display overlay (RollButton, Timer, Stars)
    │   └── ui/               # Full-screen menus (MainMenu, LevelSelect, WinScreen, FailScreen)
    ├── levels/               # Typed level definitions (level1.ts through level5.ts)
    ├── store/                # Zustand stores (gameStore, progressStore, audioStore)
    ├── hooks/                # Custom React hooks (useGameTimer, useStarRating)
    ├── audio/                # Procedural Web Audio API sound manager
    └── utils/                # Constants and level parser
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
| Contributor | Developer | [@YOUR_GITHUB_USERNAME](https://github.com/YOUR_GITHUB_USERNAME) |

---

## License

MIT - see [LICENSE](LICENSE) for details.
