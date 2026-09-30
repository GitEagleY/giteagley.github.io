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
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#0f0f1a' }}>
      {screen === 'MENU' && (
        <MainMenu
          onPlay={() => startLevel(1)}
          onLevelSelect={goToLevelSelect}
        />
      )}

      {screen === 'LEVEL_SELECT' && (
        <LevelSelect
          onSelectLevel={startLevel}
          onBack={goToMenu}
        />
      )}

      {screen === 'GAME' && (
        <>
          <Suspense fallback={
            <div className="absolute inset-0 flex items-center justify-center text-white text-2xl">
              Loading physics...
            </div>
          }>
            <Scene level={currentLevel} />
          </Suspense>

          <HUD onReset={handleReset} onMenu={goToLevelSelect} />

          {phase === 'WIN' && (
            <WinScreen
              level={currentLevel}
              onNextLevel={handleNextLevel}
              onRetry={handleReset}
              onMenu={goToLevelSelect}
            />
          )}

          {phase === 'FAIL' && (
            <FailScreen
              onRetry={handleReset}
              onMenu={goToLevelSelect}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
