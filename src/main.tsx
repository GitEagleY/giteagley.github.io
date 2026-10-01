import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

// Silence Three.js r186 internal THREE.Clock deprecation warning triggered by @react-three/fiber
const origWarn = console.warn;
console.warn = (...args: unknown[]) => {
  if (typeof args[0] === 'string' && args[0].includes('THREE.Clock:')) {
    return;
  }
  origWarn.apply(console, args);
};

createRoot(document.getElementById('root')!).render(<App />);
