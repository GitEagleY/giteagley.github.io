import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

// Silence Three.js r186 internal THREE.Clock deprecation warning triggered by @react-three/fiber.
// The warning originates inside the library and cannot be fixed at the app level.
// We scope the suppression tightly to that specific prefix to avoid hiding real warnings.
const _origWarn = console.warn.bind(console);
console.warn = (...args: unknown[]) => {
  const first = args[0];
  if (typeof first === 'string' && first.startsWith('THREE.Clock:')) return;
  _origWarn(...args);
};

createRoot(document.getElementById('root')!).render(<App />);
