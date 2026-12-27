# Contributing to Voxel Rolling

Thank you for considering contributing to **Voxel Rolling**! Whether you are fixing a bug, improving accessibility, tuning physics, or designing a new voxel puzzle level, your help is welcome.

Please also review our [Code of Conduct](CODE_OF_CONDUCT.md) before participating.

---

## Table of Contents

- [Development Setup](#development-setup)
- [Ways to Contribute](#ways-to-contribute)
- [Creating a New Level](#creating-a-new-level)
- [Pull Request Workflow](#pull-request-workflow)
- [Commit Message Convention](#commit-message-convention)
- [Code Quality Standards](#code-quality-standards)

---

## Development Setup

1. Fork the repository and clone your fork:
   ```bash
   git clone https://github.com/<your-username>/voxel-rolling.git
   cd voxel-rolling
   ```
2. Use **Node.js 22 LTS** (matches CI) and install dependencies:
   ```bash
   npm ci
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

---

## Ways to Contribute

- **Report bugs** — Open a GitHub Issue with browser/OS details, level number, speed preset, and steps to reproduce.
- **Suggest improvements** — Propose new puzzle mechanics, visual refinements, or UX/accessibility enhancements.
- **Add new levels** — Follow [`docs/contributing.md`](docs/contributing.md) and ensure the headless Rapier solvability tests pass.
- **Improve tests & docs** — Keep code, tests, and documentation synchronized.

---

## Creating a New Level

Level authoring has its own dedicated guide covering the `LevelData` interface, 45° bumper angles, decoy placement, and physics solvability checks:

- See [**docs/contributing.md**](docs/contributing.md) for the full level-creation guide.

---

## Pull Request Workflow

1. Create a feature branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Make focused, minimal changes following the repository's existing patterns.
3. Run **all** CI checks locally before pushing:
   ```bash
   npm run lint
   npm run typecheck
   npm run typecheck:tests
   npm test -- --run
   npm run build
   ```
4. Push your branch and open a Pull Request against `main`.
5. Include a clear description of **what** changed, **why**, and screenshots/GIFs for UI or 3D visual changes.

---

## Commit Message Convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | Purpose | Example |
| --- | --- | --- |
| `feat` | New feature or level | `feat(levels): add level 6 ice canyon` |
| `fix` | Bug fix | `fix(a11y): improve focus ring contrast` |
| `perf` | Performance or bundle improvement | `perf(bundle): lazy-load 3D scene` |
| `refactor` | Code restructuring without behavior change | `refactor(ui): simplify HUD counters` |
| `docs` | Documentation updates | `docs: update README and architecture guide` |
| `test` | Adding or updating tests | `test(physics): verify chaos mode seeds` |
| `chore` | Maintenance and tooling | `chore(ui): remove unused icon export` |

---

## Code Quality Standards

- **Strict TypeScript** — Avoid `any`; type props, store slices, and physics helpers explicitly.
- **Single Source of Truth** — Keep physics values in `src/physics/physicsConfig.ts` and constants in `src/utils/constants.ts`.
- **Accessibility** — Maintain keyboard navigation, ARIA roles/labels, focus trapping in modals, and `44px+` touch targets.
- **Clean Architecture** — See [`docs/code-principles.md`](docs/code-principles.md) for DRY, KISS, and SOLID conventions used in this project.
