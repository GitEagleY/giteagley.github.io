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
    // Raise chunk-size warning threshold (three.js chunks are legitimately large)
    chunkSizeWarningLimit: 2000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            // Split large 3D/physics libraries into separate cacheable chunks
            { name: 'three', test: /node_modules[\\/]three/ },
            { name: 'r3f', test: /node_modules[\\/]@react-three[\\/](fiber|drei)/ },
            { name: 'rapier', test: /node_modules[\\/]@react-three[\\/]rapier/ },
            // Keep React in its own chunk for long-term caching
            { name: 'react', test: /node_modules[\\/]react(-dom)?[\\/]/ },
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
