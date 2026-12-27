import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { ErrorScreen } from './components/ui/ErrorScreen';
import { CrackedVoxelArt } from './components/ui/ErrorIllustrations';
import { formatErrorDetails } from './utils/errorHelpers';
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

interface AppErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  componentStack?: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): Partial<AppErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('Fatal application error:', error, info.componentStack);
    this.setState({ componentStack: info.componentStack ?? undefined });
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorScreen
          code="E-APP"
          title="System Crash"
          description="Voxel Rolling hit an unexpected error and needs to restart."
          illustration={<CrackedVoxelArt />}
          variant="red"
          fullscreen
          technicalDetails={formatErrorDetails(this.state.error, this.state.componentStack)}
          actions={[
            {
              label: 'Reload Game',
              variant: 'primary',
              onClick: () => window.location.reload(),
            },
          ]}
        />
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
