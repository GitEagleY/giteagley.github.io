import { useState, startTransition, Suspense } from 'react';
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

function App() {
  const [screen, setScreen] = useState<Screen>('MENU');
  const { phase, currentLevelId, setCurrentLevel, setPhase, resetLevel } = useGameStore();

  const currentLevel = LEVELS[currentLevelId];

  const goToMenu = () => startTransition(() => setScreen('MENU'));
  const goToLevelSelect = () => startTransition(() => setScreen('LEVEL_SELECT'));

  const startLevel = (id: number) => {
    startTransition(() => {
      setCurrentLevel(id);
      setPhase('PLAYING');
      setScreen('GAME');
    });
  };

  const handleReset = () => resetLevel();
  const handleNextLevel = () => startLevel(Math.min(currentLevelId + 1, 5));

  return (
    <div className="w-screen h-[100dvh] relative overflow-hidden bg-[#050807] select-none text-white font-sans">
      {/* 3D Scene Viewport Layer — persistent canvas prevents WASM/WebGL teardown */}
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${
          screen === 'GAME' ? 'opacity-100 pointer-events-auto z-10' : 'opacity-0 pointer-events-none -z-10'
        }`}
      >
        <Suspense
          fallback={
            <div className="absolute inset-0 flex items-center justify-center text-emerald-400 font-mono text-sm tracking-wider">
              Initializing voxel engine...
            </div>
          }
        >
          <Scene key={currentLevelId} level={currentLevel} />
        </Suspense>

        {screen === 'GAME' && <HUD onReset={handleReset} onMenu={goToLevelSelect} />}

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
