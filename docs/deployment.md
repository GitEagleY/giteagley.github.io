# Deploying to GitHub Pages

This guide explains how **Voxel Rolling** is built, verified, and deployed to GitHub Pages using GitHub Actions (`.github/workflows/deploy.yml`).

---

## Step-by-Step Setup (New Fork / Repository)

### 1. Configure `base` in `vite.config.ts`

- **User / Organization site** (`https://<USERNAME>.github.io/`): leave `base: '/'` as is (current configuration).
- **Project site** (`https://<USERNAME>.github.io/<REPO>/`): set `base: '/<REPO>/'` in `vite.config.ts`.

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/', // or '/voxel-rolling/' for a project page
  // ...
});
```

### 2. Configure GitHub Pages & Permissions

1. Open your repository **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. The workflow already declares minimal `permissions`:
   ```yaml
   permissions:
     contents: read
     pages: write
     id-token: write
   ```

### 3. Trigger a Deployment

Push to `main` (or trigger **Run workflow** manually from the **Actions** tab):

```bash
git push origin main
```

---

## How the CI/CD Workflow Works

Defined in [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml):

```mermaid
flowchart LR
    Trigger["Push / PR to main<br/>or workflow_dispatch"] --> CI["Job: quality-and-tests<br/>Node.js 22 LTS + npm ci"]
    CI --> Cache["Cache tsbuildinfo<br/>(node_modules/.tmp)"]
    Cache --> Lint["npm run lint (oxlint)"]
    Lint --> Types["npm run typecheck &<br/>npm run typecheck:tests"]
    Types --> Tests["npm test -- --run<br/>(Unit + Headless Rapier)"]
    Tests --> Build["npm run build:only"]
    Build --> Upload["Upload dist/ artifact<br/>(main push / dispatch only)"]
    Upload --> Deploy["Job: deploy<br/>actions/deploy-pages@v4"]
```

### Triggers & Concurrency
- **Triggers**: `push` to `main`, `pull_request` to `main`, and manual `workflow_dispatch`.
- **Concurrency**: Single `pages` group with `cancel-in-progress: false` so an active deployment finishes cleanly.

### Job 1: `quality-and-tests`
Runs on `ubuntu-latest` with **Node.js 22 LTS**:
1. Checks out the repository (`actions/checkout@v4`).
2. Installs dependencies with `npm ci` (with npm cache).
3. Restores/saves TypeScript incremental cache (`node_modules/.tmp`) keyed by `tsconfig*.json` and `package-lock.json`.
4. Runs `npm run lint` (`oxlint`).
5. Runs `npm run typecheck` (`tsc -b`) and `npm run typecheck:tests` (`tsc -p tsconfig.test.json --noEmit`).
6. Runs `npm test -- --run` (Vitest, including headless Rapier solvability tests).
7. On `main` push / manual dispatch: configures Pages (`actions/configure-pages@v5`).
8. Runs `npm run build:only` (`vite build`, skipping duplicate `tsc`).
9. On `main` push / manual dispatch: uploads `dist/` via `actions/upload-pages-artifact@v3`.

### Job 2: `deploy`
Runs only after `quality-and-tests` succeeds on a `push` or `workflow_dispatch` on `main`:
- Deploys the uploaded artifact to the `github-pages` environment using `actions/deploy-pages@v4`.
