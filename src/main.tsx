import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { logger } from './utils/logger';

// Silence Three.js r186 internal THREE.Clock deprecation warning triggered by @react-three/fiber.
// Guarded so HMR never stacks multiple wrappers.
const PATCH_FLAG = '__voxelClockWarnPatched';
const win = window as unknown as Record<string, boolean>;
if (!win[PATCH_FLAG]) {
  win[PATCH_FLAG] = true;
  const origWarn = console.warn.bind(console);
  console.warn = (...args: unknown[]) => {
    const first = args[0];
    if (typeof first === 'string' && first.startsWith('THREE.Clock:')) return;
    origWarn(...args);
  };
}

class AppErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('Fatal application error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="w-screen h-dvh flex items-center justify-center bg-[#111312] text-white p-4"
        >
          <div className="voxel-panel border-[#ef4444] rounded-[2px] max-w-sm w-full text-center space-y-4 p-6">
            <h1 className="text-lg font-black">Something went wrong</h1>
            <p className="text-xs text-neutral-300">
              Please reload the page to restart Voxel Rolling.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="voxel-btn-primary w-full min-h-[44px] rounded-[2px] font-bold text-sm"
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Root element #root not found in document.');
}

createRoot(rootEl).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);

// Register minimal Service Worker in production so browsers offer desktop/mobile install.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      logger.warn('Service worker registration failed:', err);
    });
  });
}
