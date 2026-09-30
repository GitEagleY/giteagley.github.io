# Clean Code Principles (DRY, KISS, SOLID) — Voxel Rolling

This guide documents how clean software engineering principles are applied throughout the Voxel Rolling codebase.

---

## 1. DRY (Don't Repeat Yourself)

### Level Data Abstraction
- All levels share a strictly typed schema (`LevelData` in `src/levels/types.ts`).
- Common geometry patterns (straight wall sections, floor corridors) use procedural generation pipelines rather than repetitive manual coordinates.
- Physics colliders and visual rendering are bound directly to `BlockDefinition`.

### Reusable UI Components & Vector Icons
- All iconography is consolidated into pure, deterministic SVG components with uniform sizing and `currentColor` fills.
- `StarDisplay` (`src/components/hud/StarDisplay.tsx`) is reused across `LevelSelect`, `HUD`, and `WinScreen` with configurable size variants (`sm`, `lg`).

### Star Calculation Logic
- The star calculation logic resides in a single pure function (`calculateStars` in `src/hooks/useStarRating.ts`).
- Both the gameplay hook (`useStarRating`) and the victory screen (`WinScreen`), as well as the unit test suite (`useStarRating.test.ts`), consume this exact same calculation function.

---

## 2. KISS (Keep It Simple, Stupid)

### Declarative Game Phase State Machine
- Game flow is expressed as a simple union type:
  ```typescript
  type GamePhase = 'MENU' | 'LEVEL_SELECT' | 'PLAYING' | 'ROLLING' | 'WIN' | 'FAIL';
  ```
- No complex asynchronous saga middleware or event buses; state transitions are synchronous, atomic Zustand actions.

### Procedural Web Audio Synthesis
- Rather than loading multiple external audio files that require decoding, buffering, network requests, and CORS handling, `AudioManager` uses the native Web Audio API to synthesize clean frequencies and arpeggios on demand:
  - Block pop: 660 Hz -> 220 Hz pitch decay
  - Victory: C-E-G-C ascending arpeggio
  - Fall: 400 Hz -> 60 Hz descending glide
  - Zero external asset dependencies, zero loading latency.

### Native CSS Layout with Tailwind
- Overlays use standard flex and grid layouts with backdrop filters (`backdrop-blur-md`).
- Mobile touch zones adhere directly to 48px+ touch targets without complex custom gesture libraries.

---

## 3. SOLID Principles

### Single Responsibility Principle (SRP)
- **`Ball.tsx`**: Responsible strictly for ball physics, rolling velocity, and goal/drop sensor detection. Does not render UI or calculate star scores.
- **`VoxelBlock.tsx`**: Responsible for rendering an individual voxel cube, applying material shaders, and handling block removal taps.
- **`Scene.tsx`**: Responsible for WebGL Canvas initialization, camera rig setup, and lights.
- **Stores**: `gameStore` (gameplay flow), `progressStore` (long-term save state), and `audioStore` (sound preferences) are isolated into distinct stores.

### Open/Closed Principle (OCP)
- **Extensible Level Architecture**: Adding a new level requires only creating `src/levels/level6.ts` satisfying `LevelData`. The rendering engine (`Level.tsx`), physics simulator, and level selector consume levels polymorphically without requiring code modifications to the rendering core.

### Liskov Substitution Principle (LSP)
- All block definitions (`BlockDefinition`) implement uniform positioning, optional rotation, and typed tags (`floor`, `static`, `removable`). Any block type can be placed into the level block list and processed consistently by the physics and rendering layers.

### Interface Segregation Principle (ISP)
- Component interfaces (`LevelSelectProps`, `WinScreenProps`, `HUDProps`, `BallProps`) expose only the exact callback handlers and data props required by the component, preventing tight coupling to global store structures.

### Dependency Inversion Principle (DIP)
- High-level game screens do not depend directly on low-level WebGL or Three.js primitives. UI views interact with high-level game actions (`removeBlock`, `resetLevel`, `startLevel`) provided by the Zustand store abstraction.
