import { Component, lazy, useEffect, useState, startTransition, Suspense, useCallback, type ErrorInfo, type ReactNode } from 'react';
import { MainMenu } from './components/ui/MainMenu';
import { LevelSelect } from './components/ui/LevelSelect';
import { HUD } from './components/hud/HUD';
import { WinScreen } from './components/ui/WinScreen';
import { FailScreen } from './components/ui/FailScreen';
import { useGameStore } from './store/gameStore';
import { getLevel, getNextLevelId } from './levels';
import { logger } from './utils/logger';

const loadScene = () => import('./components/game/Scene');
const Scene = lazy(() => loadScene().then((m) => ({ default: m.Scene })));
const preloadScene = () => {
  void loadScene();
};

type Screen = 'MENU' | 'LEVEL_SELECT' | 'GAME';

interface ErrorBoundaryProps {
  onBackToMenu: () => void;
  onRetry: () => void;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('3D scene error boundary caught:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="absolute inset-0 flex items-center justify-center bg-[#050807] p-4 z-50"
        >
          <div className="glass-panel-glow rounded-3xl p-6 max-w-sm w-full text-center space-y-4 border border-emerald-500/30">
            <h2 className="text-lg font-black text-white">3D Renderer Error</h2>
            <p className="text-xs text-neutral-300 leading-relaxed">
              The 3D view encountered an unexpected error and needs to re-initialize.
            </p>
            {this.state.message && (
              <p className="text-[11px] font-mono text-red-300/90 bg-red-950/50 border border-red-800/40 rounded-lg px-2.5 py-1.5 break-words">
                {this.state.message}
              </p>
            )}
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  this.props.onRetry();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-500 text-neutral-950 font-bold text-sm"
              >
                Retry 3D View
              </button>
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, message: '' });
                  this.props.onBackToMenu();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-neutral-900 text-neutral-200 font-semibold text-xs border border-neutral-700"
              >
                Back to Menu
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [screen, setScreen] = useState<Screen>('MENU');
  const [canvasActivated, setCanvasActivated] = useState(false);
  const [canvasKey, setCanvasKey] = useState(0);

  // Granular selectors prevent full-App re-renders on every timer tick.
  const currentLevelId = useGameStore((s) => s.currentLevelId);
  const phase = useGameStore((s) => s.phase);
  const failReason = useGameStore((s) => s.failReason);
  const setCurrentLevel = useGameStore((s) => s.setCurrentLevel);
  const resetLevel = useGameStore((s) => s.resetLevel);
  const leaveGame = useGameStore((s) => s.leaveGame);

  const currentLevel = getLevel(currentLevelId);
  const isGameActive = screen === 'GAME';

  // Keep document title synchronized with the active screen for SEO and tab clarity.
  useEffect(() => {
    if (screen === 'MENU') {
      document.title = 'Voxel Rolling — 3D Physics Puzzle Game';
    } else if (screen === 'LEVEL_SELECT') {
      document.title = 'Select Stage — Voxel Rolling';
    } else {
      document.title = `Level ${currentLevel.id}: ${currentLevel.name} — Voxel Rolling`;
    }
  }, [screen, currentLevel.id, currentLevel.name]);

  const goToMenu = useCallback(() => {
    leaveGame('MENU');
    startTransition(() => setScreen('MENU'));
  }, [leaveGame]);

  const goToLevelSelect = useCallback(() => {
    leaveGame('LEVEL_SELECT');
    startTransition(() => setScreen('LEVEL_SELECT'));
  }, [leaveGame]);

  const startLevel = useCallback(
    (id: number) => {
      startTransition(() => {
        setCanvasActivated(true);
        setCurrentLevel(id);
        setScreen('GAME');
      });
    },
    [setCurrentLevel]
  );

  const handleReset = useCallback(() => resetLevel(), [resetLevel]);
  const handleCanvasRetry = useCallback(() => {
    setCanvasKey((k) => k + 1);
    resetLevel();
  }, [resetLevel]);

  const handleNextLevel = useCallback(() => {
    const nextId = getNextLevelId(currentLevelId);
    if (nextId !== null) {
      startLevel(nextId);
    } else {
      goToLevelSelect();
    }
  }, [startLevel, goToLevelSelect, currentLevelId]);

  return (
    <div className="w-screen h-dvh relative overflow-hidden bg-[#050807] select-none text-white font-sans">
      {/* Persistent Single-WebGL-Context Layer (paused when menus are open) */}
      {canvasActivated && (
        <main
          aria-hidden={!isGameActive}
          inert={!isGameActive}
          className={`absolute inset-0 transition-opacity duration-200 ${
            isGameActive ? 'opacity-100 pointer-events-auto z-10' : 'opacity-0 pointer-events-none -z-10'
          }`}
        >
          <CanvasErrorBoundary onBackToMenu={goToMenu} onRetry={handleCanvasRetry}>
            <Suspense
              fallback={
                <div className="absolute inset-0 flex items-center justify-center text-emerald-400 font-mono text-sm tracking-wider">
                  Initializing voxel engine...
                </div>
              }
            >
              <Scene key={canvasKey} level={currentLevel} active={isGameActive} />
            </Suspense>
          </CanvasErrorBoundary>

          {isGameActive && <HUD level={currentLevel} onReset={handleReset} onMenu={goToLevelSelect} />}

          {isGameActive && phase === 'WIN' && (
            <WinScreen
              level={currentLevel}
              onNextLevel={handleNextLevel}
              onRetry={handleReset}
              onMenu={goToLevelSelect}
            />
          )}

          {isGameActive && phase === 'FAIL' && (
            <FailScreen
              reason={failReason}
              onRetry={handleReset}
              onMenu={goToLevelSelect}
            />
          )}
        </main>
      )}

      {screen === 'MENU' && (
        <div className="absolute inset-0 z-20">
          <MainMenu
            onPlay={() => startLevel(1)}
            onLevelSelect={goToLevelSelect}
            onPrefetchGame={preloadScene}
          />
        </div>
      )}

      {screen === 'LEVEL_SELECT' && (
        <div className="absolute inset-0 z-20">
          <LevelSelect
            onSelectLevel={startLevel}
            onBack={goToMenu}
            onPrefetchGame={preloadScene}
          />
        </div>
      )}
    </div>
  );
}

export default App;
