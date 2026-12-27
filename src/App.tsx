import { Component, lazy, useEffect, useState, startTransition, Suspense, useCallback, type ErrorInfo, type ReactNode } from 'react';
import { MainMenu } from './components/ui/MainMenu';
import { LevelSelect } from './components/ui/LevelSelect';
import { HUD } from './components/hud/HUD';
import { TutorialOverlay } from './components/hud/TutorialOverlay';
import { WinScreen } from './components/ui/WinScreen';
import { FailScreen } from './components/ui/FailScreen';
import { ErrorScreen } from './components/ui/ErrorScreen';
import { DisconnectedCableArt, DroppedBallArt } from './components/ui/ErrorIllustrations';
import { useGameStore } from './store/gameStore';
import { useProgressStore } from './store/progressStore';
import { getLevel, getNextLevelId } from './levels';
import { formatErrorDetails, isChunkLoadError } from './utils/errorHelpers';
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
  error: Error | null;
  componentStack?: string;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.error('3D scene error boundary caught:', error, info.componentStack);
    this.setState({ componentStack: info.componentStack ?? undefined });
  }

  private clearAndRetry = () => {
    this.setState({ hasError: false, error: null, componentStack: undefined });
    this.props.onRetry();
  };

  private clearAndGoMenu = () => {
    this.setState({ hasError: false, error: null, componentStack: undefined });
    this.props.onBackToMenu();
  };

  render() {
    if (this.state.hasError) {
      const technicalDetails = formatErrorDetails(this.state.error, this.state.componentStack);

      if (isChunkLoadError(this.state.error)) {
        return (
          <ErrorScreen
            code="E-NET"
            title="Signal Lost"
            description="Could not load the 3D game engine. Check your connection and try again."
            illustration={<DisconnectedCableArt />}
            variant="gold"
            technicalDetails={technicalDetails}
            actions={[
              { label: 'Retry', variant: 'primary', onClick: this.clearAndRetry },
              { label: 'Reload Page', variant: 'amber', onClick: () => window.location.reload() },
              { label: 'Back to Menu', variant: 'secondary', onClick: this.clearAndGoMenu },
            ]}
          />
        );
      }

      return (
        <ErrorScreen
          code="E-3D"
          title="3D Renderer Error"
          description="The 3D viewport encountered an unexpected problem and needs to re-initialize."
          illustration={<DroppedBallArt />}
          variant="red"
          technicalDetails={technicalDetails}
          actions={[
            { label: 'Retry 3D View', variant: 'primary', onClick: this.clearAndRetry },
            { label: 'Back to Menu', variant: 'secondary', onClick: this.clearAndGoMenu },
          ]}
        />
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
  const openTutorial = useGameStore((s) => s.openTutorial);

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
    (id: number, forceTutorial = false) => {
      startTransition(() => {
        setCanvasActivated(true);
        setCurrentLevel(id);
        const targetLevel = getLevel(id);
        const { tutorialSeen, seenTips } = useProgressStore.getState();
        const shouldShowBaseTutorial = id === 1 && !tutorialSeen;
        const shouldShowMechanicTip =
          targetLevel.mechanicTip !== undefined && !seenTips.includes(targetLevel.mechanicTip.id);

        if (forceTutorial || shouldShowBaseTutorial || shouldShowMechanicTip) {
          openTutorial();
        }
        setScreen('GAME');
      });
    },
    [setCurrentLevel, openTutorial]
  );

  const startTutorial = useCallback(() => startLevel(1, true), [startLevel]);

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
              <Scene key={canvasKey} level={currentLevel} active={isGameActive} onBackToMenu={goToMenu} />
            </Suspense>
          </CanvasErrorBoundary>

          {isGameActive && <HUD level={currentLevel} onReset={handleReset} onMenu={goToLevelSelect} />}
          {isGameActive && <TutorialOverlay level={currentLevel} />}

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
            onHowToPlay={startTutorial}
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
