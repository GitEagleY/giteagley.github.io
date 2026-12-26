# Deploying to GitHub Pages

This document outlines the step-by-step process for deploying this Vite + React application to GitHub Pages, explains what placeholders need to be updated, what settings to configure, and how the underlying continuous deployment (CD) workflow operates.

## Step-by-Step Deployment Guide

Follow these steps to configure and publish your application.

### 1. Update `vite.config.ts` (Placeholders)

By default, Vite expects your application to be served from the root domain (`/`). If you are deploying this application to a GitHub project page (which looks like `https://<YOUR_USERNAME>.github.io/<YOUR_REPO_NAME>/`), you must update the `base` path in your configuration.

Open `vite.config.ts` and modify the `base` property:

```typescript
// vite.config.ts
export default defineConfig({
  // ...
  // Change this from '/' to '/<YOUR_REPO_NAME>/'
  // Example: if your repository is named "voxel-rolling", use '/voxel-rolling/'
  base: '/<YOUR_REPO_NAME>/', 
  // ...
})
```

*Note: If you are deploying to a user site (where the repository name is `<YOUR_USERNAME>.github.io`), you can leave `base: '/'` as is.*

### 2. Configure GitHub Repository Permissions

To allow GitHub Actions to automatically deploy your built code, you need to grant the action write access.

1. Go to your repository on GitHub.
2. Click on **Settings** (the gear icon at the top).
3. In the left sidebar, navigate to **Actions** -> **General**.
4. Scroll down to the **Workflow permissions** section.
5. Select **Read and write permissions**.
6. Click **Save**.

### 3. Push Your Code

Once the `vite.config.ts` is updated and permissions are set, commit and push your changes to the `main` branch.

```bash
git add vite.config.ts
git commit -m "chore: configure base path for github pages"
git push origin main
```

Pushing to the `main` branch will automatically trigger the GitHub Actions workflow.

### 4. Enable GitHub Pages

1. Go to your repository **Settings**.
2. In the left sidebar, click on **Pages**.
3. Under **Build and deployment**, set the **Source** dropdown to **GitHub Actions**.

Once the workflow finishes on `main`, GitHub Pages serves the deployed site automatically.

---

## How Deployment Works

This repository uses [GitHub Actions](https://docs.github.com/en/actions) to automate continuous integration and deployment. The logic is defined in `.github/workflows/deploy.yml`.

Here is a breakdown of what happens automatically when you push to the `main` branch:

1. **Trigger:** The workflow runs on pushes and pull requests to `main`, plus manual `workflow_dispatch`.
2. **Quality & Tests Job:**
   - Spins up an Ubuntu runner, checks out the code, and sets up **Node.js 22 LTS**.
   - Installs dependencies using `npm ci`.
   - Runs `oxlint`, `tsc -b --noEmit`, and the Vitest automated test suite (including headless Rapier physics solvability tests).
   - Builds the production bundle (`npm run build`) and, on `main`, uploads `dist/` using `actions/upload-pages-artifact@v3`.
3. **Deploy Job (Push / manual dispatch on `main` only):**
   - Deploys the uploaded artifact directly to the `github-pages` environment using `actions/deploy-pages@v4`.
