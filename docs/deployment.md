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

Once the GitHub Actions workflow finishes successfully for the first time, it will automatically create a new branch called `gh-pages` and push the compiled website there. Now, you need to tell GitHub to serve this branch.

1. Go to your repository **Settings**.
2. In the left sidebar, click on **Pages**.
3. Under **Build and deployment**, ensure the **Source** dropdown is set to **Deploy from a branch**.
4. Under **Branch**, select the **`gh-pages`** branch from the dropdown. Keep the folder as `/ (root)`.
5. Click **Save**.

GitHub will now deploy your site. Within a few minutes, you will see a message at the top of the Pages settings with the live URL of your deployed application.

---

## How Deployment Works

This repository uses [GitHub Actions](https://docs.github.com/en/actions) to automate continuous integration and deployment. The logic is defined in `.github/workflows/deploy.yml`.

Here is a breakdown of what happens automatically when you push to the `main` branch:

1. **Trigger:** The workflow is triggered on every push or pull request to the `main` branch.
2. **Quality & Tests Job:**
   - **Environment Setup:** Spins up an Ubuntu runner, checks out your code, and sets up Node.js 20.
   - **Dependencies:** Installs project dependencies using `npm ci`.
   - **Checks:** Runs the `oxlint` linter, executes the TypeScript compiler (`tsc`) to verify types, and runs your Vitest automated test suite.
   - **Build:** Executes `npm run build` (which runs Vite) to compile the React code into highly optimized static HTML, CSS, and JS files placed inside the `dist/` directory.
   - **Artifacts:** Uploads the `dist/` directory as an artifact so it can be passed to the next job.
3. **Deploy Job (Push to `main` only):**
   - **Download:** Retrieves the built `dist/` artifacts from the previous job.
   - **NoJekyll Marker:** Creates a `.nojekyll` file. This tells GitHub Pages not to process the files using Jekyll, which is crucial because Vite builds files (like `_assets`) with prefixes that Jekyll ignores by default.
   - **Publish:** Uses the `peaceiris/actions-gh-pages` action to take the contents of the `dist/` folder and push them cleanly to the `gh-pages` branch. 
4. **GitHub Pages Serving:** GitHub's internal systems detect changes on the `gh-pages` branch and serve those static files across their global CDN to your custom GitHub Pages URL.
