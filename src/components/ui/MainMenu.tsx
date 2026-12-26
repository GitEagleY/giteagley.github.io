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
      className="absolute inset-0 flex flex-col bg-neutral-950 text-white select-none overflow-y-auto overflow-x-hidden"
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
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/50 to-neutral-950/90" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-emerald-950/25 to-transparent" />
      </div>

      {/* Top Navigation Bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between px-3 sm:px-6 py-2 sm:py-4 shrink-0">
        <div
          className="glass-panel inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-emerald-500/25 text-xs sm:text-sm font-medium shadow-lg"
          aria-label={`${unlockedLevels.length} of ${LEVEL_COUNT} levels unlocked, ${totalStars} of ${maxStars} stars collected`}
        >
          <span className="inline-flex items-center gap-1.5 text-neutral-300">
            <TrophyIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <strong className="text-white font-bold">{unlockedLevels.length}</strong>
            <span className="text-neutral-400">/{LEVEL_COUNT} Levels</span>
          </span>
          <span className="w-px h-3.5 bg-neutral-700/80" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 text-neutral-300">
            <StarIcon className="w-4 h-4 text-yellow-400 shrink-0" />
            <strong className="text-white font-bold">{totalStars}</strong>
            <span className="text-neutral-400">/{maxStars}</span>
          </span>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          className="glass-panel min-w-[44px] min-h-[44px] px-3.5 py-2 rounded-full flex items-center gap-2 border border-neutral-700/60 hover:border-emerald-400/50 active:scale-95 transition-all text-xs font-semibold text-neutral-200"
        >
          {muted ? (
            <>
              <SoundMuteIcon className="w-4 h-4 text-neutral-400 shrink-0" />
              <span>Muted</span>
            </>
          ) : (
            <>
              <SoundOnIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Sound On</span>
            </>
          )}
        </button>
      </header>

      {/* Main Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-3 sm:px-6 py-4 my-auto">
        <div className="w-full max-w-md flex flex-col items-center text-center gap-6">
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-emerald-500/20 blur-2xl" aria-hidden="true" />
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-neutral-900/95 border border-emerald-400/35 flex items-center justify-center shadow-2xl">
                <svg viewBox="0 0 100 100" className="w-13 h-13 sm:w-15 sm:h-15" aria-hidden="true" focusable="false">
                  <polygon points="50,15 80,32 50,50 20,32" fill="#34d399" opacity="0.95" />
                  <polygon points="20,32 50,50 50,82 20,64" fill="#059669" />
                  <polygon points="50,50 80,32 80,64 50,82" fill="#047857" />
                  <circle cx="50" cy="30" r="12" fill="#f4f4f5" />
                  <circle cx="46" cy="26" r="3.5" fill="#ffffff" />
                </svg>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/30 text-[11px] font-mono uppercase tracking-widest text-emerald-300 font-semibold">
              3D Isometric Physics Puzzle
            </span>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-none">
              VOXEL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-300 to-teal-300">
                ROLLING
              </span>
            </h1>
          </div>

          <nav aria-label="Main menu" className="w-full flex flex-col gap-3">
            <button
              type="button"
              onClick={onPlay}
              onPointerEnter={onPrefetchGame}
              onFocus={onPrefetchGame}
              className="w-full min-h-[52px] sm:min-h-[56px] px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-green-400 to-emerald-500 hover:from-emerald-400 hover:to-green-300 text-neutral-950 font-black text-base sm:text-lg tracking-wide shadow-xl shadow-emerald-950/60 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 border-b-4 border-emerald-700"
            >
              <PlayIcon className="w-5 h-5 fill-current shrink-0" />
              <span>PLAY NOW</span>
            </button>
            <button
              type="button"
              onClick={onLevelSelect}
              onPointerEnter={onPrefetchGame}
              onFocus={onPrefetchGame}
              className="w-full min-h-[48px] sm:min-h-[52px] px-6 py-3 rounded-2xl bg-neutral-900/90 hover:bg-neutral-800/90 text-white font-bold text-sm sm:text-base tracking-wide border border-emerald-500/25 hover:border-emerald-400/50 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
            >
              <MenuIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>SELECT LEVEL</span>
            </button>
          </nav>
        </div>
      </main>

      <footer className="relative z-10 text-center px-4 py-2 text-xs text-neutral-400 shrink-0">
        Drag to rotate camera · Tap golden blocks to remove · Avoid decoy removals for 3★
      </footer>
    </div>
  );
}
