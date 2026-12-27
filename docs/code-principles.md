# Clean Code Principles (DRY, KISS, SOLID) — Voxel Rolling

This guide documents how clean software engineering principles are applied throughout the **Voxel Rolling** codebase.

---

## 1. DRY (Don't Repeat Yourself)

### Single Source of Truth for Physics
- Every physics constant, collider size, material property, launch velocity, Chaos ricochet rule, and `RunTracker` lives in `src/physics/physicsConfig.ts`.
- Both the live 3D game (`Ball.tsx`, `VoxelBlock.tsx`) and the headless Rapier simulator (`src/physics/simulateLevel.ts`) consume the exact same module so verified levels behave identically in-game.

### Level Registry & Schema
- All levels conform to `LevelData` (`src/levels/types.ts`) and are registered in `src/levels/index.ts`.
- `App.tsx`, `LevelSelect.tsx`, `progressStore.ts` (`LEVEL_COUNT`), `levels.test.ts`, and `levels.physics.test.ts` all read from the same registry without hardcoding level counts.

### Reusable UI Components & Pure Logic
- Crisp 8-bit pixel SVG icons live in `src/components/ui/Icons.tsx` with uniform sizing and `currentColor` fills.
- `StarDisplay` (`src/components/hud/StarDisplay.tsx`) is reused across `LevelSelect`, `HUD`, and `WinScreen`.
- `calculateStars` (`src/hooks/useStarRating.ts`) is the single pure function shared by the HUD hook, victory modal, and unit tests.
- `useFocusTrap` and `useArcadeControls` encapsulate modal focus trapping and global arcade keyboard shortcuts as reusable hooks.

---

## 2. KISS (Keep It Simple, Stupid)

### Declarative Phase State Machine
- Game flow uses a plain TypeScript union type:
  ```typescript
  export type GamePhase = 'MENU' | 'LEVEL_SELECT' | 'PLAYING' | 'ROLLING' | 'WIN' | 'FAIL';
  ```
- Synchronous, guarded Zustand actions handle transitions without event buses or saga middleware.

### Procedural Web Audio Synthesis
- `AudioManager` (`src/audio/audioManager.ts`) synthesizes all effects using the native Web Audio API:
  - Block pop: descending pitch sweep
  - Victory: ascending arpeggio
  - Fall: descending glide
- Zero external audio files, zero decoding latency, zero CORS issues.

### Flat Retro-Arcade CSS System
- `src/index.css` defines CSS custom properties (`--arc-*`) and utility classes (`.pixel-box*`, `.pixel-btn*`, `.font-pixel`) using stepped `box-shadow` borders and Tailwind CSS 4 layout utilities — no heavy animation libraries or complex blur effects.

---

## 3. SOLID Principles

### Single Responsibility Principle (SRP)
- **`Ball.tsx`**: Ball physics, launch velocity, Chaos ricochet, and `RunTracker` win/fail updates.
- **`VoxelBlock.tsx`**: Rendering a single voxel cube, angled bumper, or curved turn with procedural pixel textures (`voxelTextures.ts`), and removal interaction.
- **`MekoramaMechanics.tsx`**: Kinematic movers, spinning rotors, sliding gates, buttons, electric zappers, pushable crates, booster jump pads, and paired warp portals.
- **`LevelDecor.tsx` / `decorGenerator.ts`**: Deterministic, zero-collider Google Dino-style voxel perimeter decor.
- **`ErrorScreen.tsx` / `ErrorIllustrations.tsx`**: Shared retro-arcade CRT error screens (`E-APP`, `E-3D`, `E-NET`, `E-GL`, `E-GL-NA`, `404.html`).
- **`Scene.tsx`**: WebGL `Canvas`, lighting, camera rig, `OrbitControls`, and WebGL context loss/restore recovery.
- **Stores**: `gameStore` (ephemeral gameplay flow), `progressStore` (persisted unlocks/stars with `sanitizeProgress`), and `audioStore` (persisted audio settings).
- **Hooks**: `useArcadeControls` (keyboard input), `useFocusTrap` (modal accessibility), `useStarRating` (star calculation).

### Open/Closed Principle (OCP)
- Adding a new level only requires creating `src/levels/level<N>.ts` and registering it in `src/levels/index.ts`. The renderer, level selector, progress sanitizer, and static/physics test suites automatically support it without modifying core engine code.

### Liskov Substitution Principle (LSP)
- Every `BlockDefinition` shares position, optional rotation, and typed classification (`floor`, `static`, `removable`, `pushable`, `button`, `gate`, `zapper`, `mover`, `rotor`, `booster`, `portal`, optional `shape: 'cube' | 'bumper' | 'curve'`), allowing physics and rendering layers to process any block uniformly.

### Interface Segregation Principle (ISP)
- Component props (`LevelSelectProps`, `WinScreenProps`, `FailScreenProps`, `HUDProps`, `SceneProps`) pass only the specific data and callbacks each view needs, avoiding unnecessary coupling to global stores.

### Dependency Inversion Principle (DIP)
- UI screens depend on high-level store actions (`startRoll`, `removeBlock`, `resetLevel`, `leaveGame`) and pure helpers (`getLevel`, `getNextLevelId`, `calculateStars`) rather than low-level Three.js or Rapier primitives.
