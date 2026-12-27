import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Root path for username.github.io without subdirectories
  base: '/',
  build: {
    // Target modern browsers — smaller, faster output
    target: 'es2020',
    // Disable inline sourcemaps in production (reduces bundle size)
    sourcemap: false,
    // Skip gzip size calculations on every build (saves time on large 3D/WASM chunks)
    reportCompressedSize: false,
    // Do not eagerly modulepreload lazy 3D/physics chunks on the Main Menu.
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter((dep) => !/(^|\/)(three|r3f|rapier)-/.test(dep)),
    },
    // Raise chunk-size warning threshold (lazy Rapier WASM chunk is ~2.26 MB)
    chunkSizeWarningLimit: 2500,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            // Keep shared core libraries in small, eager chunks so lazy 3D/WASM chunks
            // are never pulled into the initial Main Menu load.
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'zustand', test: /node_modules[\\/](zustand|use-sync-external-store)[\\/]/ },
            { name: 'levels', test: /[\\/]src[\\/]levels[\\/]/ },
            // Heavy 3D/physics libraries — loaded lazily when entering a level
            { name: 'three', test: /node_modules[\\/]three/ },
            { name: 'r3f', test: /node_modules[\\/]@react-three[\\/](fiber|drei)/ },
            { name: 'rapier', test: /node_modules[\\/](@react-three[\\/]rapier|@dimforge[\\/]rapier)/ },
          ],
        },
      },
    },
  },
  // Resolve performance: skip scanning node_modules for deps that are already optimised
  optimizeDeps: {
    include: ['react', 'react-dom', 'three', 'zustand'],
  },
})
