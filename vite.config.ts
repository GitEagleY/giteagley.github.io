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
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Split large 3D/physics libraries into separate cacheable chunks
          if (id.includes('node_modules/three')) return 'three';
          if (
            id.includes('node_modules/@react-three/fiber') ||
            id.includes('node_modules/@react-three/drei')
          ) return 'r3f';
          if (id.includes('node_modules/@react-three/rapier')) return 'rapier';
          if (id.includes('node_modules/@react-three/postprocessing')) return 'postprocessing';
          // Keep React in its own chunk for long-term caching
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) return 'react';
          // Zustand is tiny — keep it with the app
        },
      },
    },
  },
  // Resolve performance: skip scanning node_modules for deps that are already optimised
  optimizeDeps: {
    include: ['react', 'react-dom', 'three', 'zustand'],
  },
})
