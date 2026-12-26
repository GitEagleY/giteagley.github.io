import { useProgressStore } from '../../store/progressStore';
import { useAudioStore } from '../../store/audioStore';
import { LEVEL_COUNT } from '../../levels';
import { PlayIcon, MenuIcon, StarIcon, SoundOnIcon, SoundMuteIcon, TrophyIcon } from './Icons';

interface MainMenuProps {
  onPlay: () => void;
  onLevelSelect: () => void;
  onPrefetchGame?: () => void;
}

export function MainMenu({ onPlay, onLevelSelect, onPrefetchGame }: MainMenuProps) {
  const levelStars = useProgressStore((s) => s.levelStars);
  const unlockedLevels = useProgressStore((s) => s.unlockedLevels);
  const muted = useAudioStore((s) => s.muted);
  const toggleMute = useAudioStore((s) => s.toggleMute);
  const totalStars = Object.values(levelStars).reduce((a, b) => a + b, 0 as number);
  const maxStars = LEVEL_COUNT * 3;

  return (
    <div
      className="absolute inset-0 flex flex-col bg-[#111312] text-white select-none overflow-y-auto overflow-x-hidden"
      style={{
        paddingTop: 'max(12px, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'max(12px, env(safe-area-inset-left, 0px))',
        paddingRight: 'max(12px, env(safe-area-inset-right, 0px))',
      }}
    >
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/menu-bg.jpg"
          alt=""
          width={1280}
          height={714}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between px-3 sm:px-6 py-2 sm:py-4 shrink-0">
        <div
          className="voxel-panel-flat inline-flex items-center gap-3 px-3.5 py-2 rounded-[2px] text-xs sm:text-sm font-medium"
          aria-label={`${unlockedLevels.length} of ${LEVEL_COUNT} levels unlocked, ${totalStars} of ${maxStars} stars collected`}
        >
          <span className="inline-flex items-center gap-1.5 text-neutral-300">
            <TrophyIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
            <strong className="text-white font-bold">{unlockedLevels.length}</strong>
            <span className="text-neutral-400">/{LEVEL_COUNT} Levels</span>
          </span>
          <span className="w-[2px] h-4 bg-[#2e3330]" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 text-neutral-300">
            <StarIcon className="w-4 h-4 text-[#eab308] shrink-0" />
            <strong className="text-white font-bold">{totalStars}</strong>
            <span className="text-neutral-400">/{maxStars}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          className="voxel-btn-secondary min-w-[44px] min-h-[44px] px-3.5 py-2 rounded-[2px] flex items-center gap-2 text-xs font-bold text-neutral-200"
        >
          {muted ? (
            <>
              <SoundMuteIcon className="w-4 h-4 text-neutral-400 shrink-0" />
              <span>Muted</span>
            </>
          ) : (
            <>
              <SoundOnIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
              <span>Sound On</span>
            </>
          )}
        </button>
      </header>

      {/* Main Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-3 sm:px-6 py-4 my-auto">
        <div className="w-full max-w-md flex flex-col items-center text-center gap-6">
          <div className="flex flex-col items-center gap-3">
            <div className="voxel-panel w-20 h-20 sm:w-24 sm:h-24 rounded-[2px] flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-13 h-13 sm:w-15 sm:h-15" aria-hidden="true" focusable="false">
                <polygon points="50,15 80,32 50,50 20,32" fill="#34d399" />
                <polygon points="20,32 50,50 50,82 20,64" fill="#059669" />
                <polygon points="50,50 80,32 80,64 50,82" fill="#047857" />
                <circle cx="50" cy="30" r="12" fill="#e4e4e7" />
                <circle cx="46" cy="26" r="3.5" fill="#ffffff" />
              </svg>
            </div>

            <span className="inline-flex items-center px-3 py-1 bg-[#191c1a] border-2 border-[#2e3330] rounded-[2px] text-[11px] font-mono uppercase tracking-widest text-[#22c55e] font-semibold">
              3D Isometric Physics Puzzle
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-none">
            VOXEL <span className="text-[#22c55e]">ROLLING</span>
          </h1>

          <nav aria-label="Main menu" className="w-full flex flex-col gap-3">
            <button
              type="button"
              onClick={onPlay}
              onPointerEnter={onPrefetchGame}
              onFocus={onPrefetchGame}
              className="voxel-btn-primary w-full min-h-[52px] sm:min-h-[56px] px-6 py-3.5 rounded-[2px] font-black text-base sm:text-lg tracking-wide flex items-center justify-center gap-2.5"
            >
              <PlayIcon className="w-5 h-5 fill-current shrink-0" />
              <span>PLAY NOW</span>
            </button>
            <button
              type="button"
              onClick={onLevelSelect}
              onPointerEnter={onPrefetchGame}
              onFocus={onPrefetchGame}
              className="voxel-btn-secondary w-full min-h-[48px] sm:min-h-[52px] px-6 py-3 rounded-[2px] font-bold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2.5"
            >
              <MenuIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
              <span>SELECT LEVEL</span>
            </button>
          </nav>
        </div>
      </main>

      <footer className="relative z-10 text-center px-4 py-2 text-xs text-neutral-300 shrink-0">
        Drag to rotate camera · Tap golden blocks to remove · Avoid decoy removals for 3★
      </footer>
    </div>
  );
}
