# Voxel Rolling Project Documentation

## Architecture
- **Tech Stack**: React, React Three Fiber (R3F), Rapier (physics), Tailwind CSS.
- **State Management**: Zustand (`gameStore.ts`, `progressStore.ts`, `audioStore.ts`).
- **Core Loop**:
  1. Menu -> Level Select -> Game
  2. Game phase: `PLAYING` (removing blocks) -> `ROLLING` (physics active).
  3. Win/Fail condition detected by `Ball.tsx`.

## Key Components
- `App.tsx`: Routing between screens.
- `Scene.tsx`: The 3D Canvas, sets up R3F, lighting, physics world.
- `Level.tsx`: Renders voxel blocks based on level data.
- `Ball.tsx`: Contains the main ball rigid body, applies launch force, detects win/fail.
- `CameraRig.tsx`: Positions the camera to frame the level finish position.
- UI Components (`MainMenu`, `LevelSelect`, `WinScreen`, `FailScreen`, `HUD`): React overlay components styled with Tailwind, communicating via Zustand stores.

## Recent Changes
- Removed all emojis, replaced with clean inline SVG icons.
- Replaced purple gradients with Emerald/Mint Green & Black/White aesthetic.
- Fixed Level Select layout, header, and buttons.
- Fixed rotation bug in `Scene.tsx` by passing the `target` explicitly to `OrbitControls`.
- Adjusted `Ball.tsx` physics to be slower (speed=4) and more natural (damping=0.4).
- Added SVG metadata (favicon, og-image) and Open Graph tags.

## Known Issues & Next Steps
- Level solving logic / solver script could be implemented to auto-test all levels for validity.
- Ensure audio manager handles mobile context resumption properly.
