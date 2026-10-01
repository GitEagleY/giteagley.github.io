import { Component, useState, startTransition, Suspense, useCallback, type ReactNode } from 'react';
import { MainMenu } from './components/ui/MainMenu';
import { LevelSelect } from './components/ui/LevelSelect';
import { Scene } from './components/game/Scene';
import { HUD } from './components/hud/HUD';
import { WinScreen } from './components/ui/WinScreen';
import { FailScreen } from './components/ui/FailScreen';
import { useGameStore } from './store/gameStore';
import level1 from './levels/level1';
import level2 from './levels/level2';
import level3 from './levels/level3';
import level4 from './levels/level4';
import level5 from './levels/level5';
import type { LevelData } from './levels/types';

type Screen = 'MENU' | 'LEVEL_SELECT' | 'GAME';

const LEVELS: Record<number, LevelData> = { 1: level1, 2: level2, 3: level3, 4: level4, 5: level5 };

interface ErrorBoundaryProps {
  onBackToMenu: () => void;
  onRetry: () => void;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-[#050807] p-4 z-50">
          <div className="glass-panel-glow rounded-3xl p-6 max-w-sm w-full text-center space-y-4 border border-emerald-500/30">
            <h2 className="text-lg font-black text-white">3D Renderer Reset Needed</h2>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Your browser ran out of active WebGL contexts from previous tabs or reloads. Click below to re-initialize the 3D view.
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  this.setState({ hasError: false });
                  this.props.onRetry();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-500 text-neutral-950 font-bold text-sm"
              >
                Retry 3D View
              </button>
              <button
                onClick={this.props.onBackToMenu}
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
  const { currentLevelId, setCurrentLevel, resetLevel } = useGameStore();

  const currentLevel = LEVELS[currentLevelId] ?? level1;

  const goToMenu = useCallback(() => startTransition(() => setScreen('MENU')), []);
  const goToLevelSelect = useCallback(() => startTransition(() => setScreen('LEVEL_SELECT')), []);

  const startLevel = useCallback((id: number) => {
    startTransition(() => {
      setCanvasActivated(true);
      setCurrentLevel(id);
      setScreen('GAME');
    });
  }, [setCurrentLevel]);

  const handleReset = useCallback(() => resetLevel(), [resetLevel]);
  const handleNextLevel = useCallback(
    () => startLevel(Math.min(currentLevelId + 1, 5)),
    [startLevel, currentLevelId]
  );

  // phase is read inside child components — avoid subscribing here to prevent
  // unnecessary full-App re-renders on every phase change.
  const phase = useGameStore((s) => s.phase);

  return (
    <div className="w-screen h-dvh relative overflow-hidden bg-[#050807] select-none text-white font-sans">
      {/* Persistent Single-WebGL-Context Layer (mounted once first level starts, never torn down on level switch) */}
      {canvasActivated && (
        <div
          className={`absolute inset-0 transition-opacity duration-200 ${
            screen === 'GAME' ? 'opacity-100 pointer-events-auto z-10' : 'opacity-0 pointer-events-none -z-10'
          }`}
        >
          <CanvasErrorBoundary onBackToMenu={goToMenu} onRetry={handleReset}>
            <Suspense
              fallback={
                <div className="absolute inset-0 flex items-center justify-center text-emerald-400 font-mono text-sm tracking-wider">
                  Initializing voxel engine...
                </div>
              }
            >
              <Scene level={currentLevel} />
            </Suspense>
          </CanvasErrorBoundary>

          {screen === 'GAME' && <HUD level={currentLevel} onReset={handleReset} onMenu={goToLevelSelect} />}

          {screen === 'GAME' && phase === 'WIN' && (
            <WinScreen
              level={currentLevel}
              onNextLevel={handleNextLevel}
              onRetry={handleReset}
              onMenu={goToLevelSelect}
            />
          )}

          {screen === 'GAME' && phase === 'FAIL' && (
            <FailScreen
              onRetry={handleReset}
              onMenu={goToLevelSelect}
            />
          )}
        </div>
      )}

      {/* Main Menu Fullscreen Screen */}
      {screen === 'MENU' && (
        <div className="absolute inset-0 z-20">
          <MainMenu
            onPlay={() => startLevel(1)}
            onLevelSelect={goToLevelSelect}
          />
        </div>
      )}

      {/* Level Selection Fullscreen Screen */}
      {screen === 'LEVEL_SELECT' && (
        <div className="absolute inset-0 z-20">
          <LevelSelect
            onSelectLevel={startLevel}
            onBack={goToMenu}
          />
        </div>
      )}
    </div>
  );
}

export default App;
