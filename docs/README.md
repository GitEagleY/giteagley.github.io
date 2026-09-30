# Voxel Rolling — Documentation Index

Welcome to the technical documentation for **Voxel Rolling**, a 3D isometric physics voxel puzzle game built with React 19, React Three Fiber, Rapier WASM, Zustand, and Tailwind CSS.

---

## Documentation Sections

1. [Architecture & System Design](architecture.md)
   - Architectural layers & component hierarchy
   - Rendering pipeline and Three.js scene graph
   - Rapier WASM physics simulation and continuous collision detection
   - State management with Zustand
   - Performance and bundle optimizations

2. [Game Mechanics & Level Design](game-mechanics.md)
   - Core gameplay loop and game phase transitions
   - Block classification, materials, and physics behaviors
   - 90-degree corner deflection mathematics
   - Deterministic star rating criteria
   - Level overview for Levels 1 through 5

3. [Clean Code Principles](code-principles.md)
   - DRY (Don't Repeat Yourself): Shared schemas, pure calculations, reusable vector components
   - KISS (Keep It Simple, Stupid): Declarative phase machine, procedural audio synthesis
   - SOLID Principles: SRP, OCP, LSP, ISP, and DIP applied to game architecture

4. [Creating & Contributing Levels](contributing.md)
   - `LevelData` interface specification
   - Level solvability and physics verification guidelines
   - Registering new levels and running the automated test suite
