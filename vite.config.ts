import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Root path for username.github.io without subdirectories
  base: '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules/@react-three/fiber') || id.includes('node_modules/@react-three/drei')) return 'r3f';
          if (id.includes('node_modules/@react-three/rapier')) return 'rapier';
          if (id.includes('node_modules/@react-three/postprocessing')) return 'postprocessing';
        }
      }
    }
  }
})
