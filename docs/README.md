# Voxel Rolling — Documentation Index

Welcome to the technical documentation for **Voxel Rolling**, a retro arcade 3D isometric physics voxel puzzle game built with React 19, Three.js, React Three Fiber, Rapier WASM, Zustand, and Tailwind CSS 4.

---

## Technical Guides

| Guide | Description |
| --- | --- |
| [Architecture & System Design](architecture.md) | Architectural layers, Mermaid diagrams, lazy-loaded 3D rendering pipeline, Rapier WASM physics, Zustand stores, accessibility, PWA, and bundle optimizations |
| [Game Mechanics & Level Design](game-mechanics.md) | Core gameplay loop, controls & keyboard shortcuts, speed presets & Chaos mode, block classification, 90° deflection math, star rating rules, and Levels 1–5 overview |
| [Clean Code Principles](code-principles.md) | How DRY, KISS, and SOLID principles are applied across components, hooks, stores, physics, and the retro arcade CRT design system |
| [Creating & Contributing Levels](contributing.md) | `LevelData` contract, bumper geometry & solvability rules, registering levels, and running static + headless Rapier tests |
| [Level Design & Validation Rules](level-design-rules.md) | Formal zero-overlap formulas, mover/rotor chamber clearances, non-straight complexity laws & checklist |
| [Deployment Guide](deployment.md) | GitHub Pages configuration, repository permissions, and the full GitHub Actions CI/CD workflow |

---

## Repository Guides

- [Project README](../README.md) — Overview, features, controls, quick start, and scripts
- [Contributing Guide](../CONTRIBUTING.md) — PR workflow, Conventional Commits, and quality standards
- [Changelog](../CHANGELOG.md) — Notable changes derived from repository history
- [Security Policy](../SECURITY.md) — Vulnerability reporting instructions
- [Code of Conduct](../CODE_OF_CONDUCT.md) — Community standards
- [MIT License](../LICENSE) — Licensing terms
