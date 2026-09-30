import { useProgressStore } from '../../store/progressStore';
import { useAudioStore } from '../../store/audioStore';
import { PlayIcon, MenuIcon, StarIcon, SoundOnIcon, SoundMuteIcon, TrophyIcon, SparklesIcon } from './Icons';

interface MainMenuProps {
  onPlay: () => void;
  onLevelSelect: () => void;
}

export function MainMenu({ onPlay, onLevelSelect }: MainMenuProps) {
  const { levelStars, unlockedLevels } = useProgressStore();
  const { muted, toggleMute } = useAudioStore();
  const totalStars = Object.values(levelStars).reduce((a, b) => a + b, 0 as number);

  return (
    <div
      className="absolute inset-0 flex flex-col bg-neutral-950 text-white select-none overflow-hidden"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img src="./menu-bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/50 to-neutral-950/90" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-emerald-950/25 to-transparent" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-4 w-full max-w-xl mx-auto">
        <div className="flex items-center gap-2 glass-panel px-3 py-1.5 rounded-full border border-emerald-500/20 text-xs font-medium">
          <TrophyIcon className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-neutral-300">
            <strong className="text-white">{unlockedLevels.length}</strong>/5
          </span>
          <span className="text-neutral-600">·</span>
          <StarIcon className="w-3.5 h-3.5 text-yellow-400" />
          <strong className="text-white">{totalStars}</strong>
          <span className="text-neutral-500">/15</span>
        </div>
        <button
          onClick={toggleMute}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          className="glass-panel w-10 h-10 rounded-full flex items-center justify-center border border-neutral-700/50 hover:border-emerald-500/50 active:scale-95 transition-all"
        >
          {muted
            ? <SoundMuteIcon className="w-4 h-4 text-neutral-500" />
            : <SoundOnIcon className="w-4 h-4 text-emerald-400" />}
        </button>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-4">
        <div className="w-full max-w-xs sm:max-w-sm flex flex-col items-center text-center gap-6">
          {/* Logo emblem */}
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-emerald-500/15 blur-xl" />
            <div className="relative w-20 h-20 rounded-3xl bg-neutral-900 border border-emerald-500/30 flex items-center justify-center shadow-2xl">
              <svg viewBox="0 0 100 100" className="w-12 h-12" aria-hidden="true">
                <polygon points="50,15 80,32 50,50 20,32" fill="#34d399" opacity="0.95" />
                <polygon points="20,32 50,50 50,82 20,64" fill="#059669" />
                <polygon points="50,50 80,32 80,64 50,82" fill="#047857" />
                <circle cx="50" cy="30" r="12" fill="#f4f4f5" />
                <circle cx="46" cy="26" r="3.5" fill="#ffffff" />
              </svg>
            </div>
          </div>

          {/* Title */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
              VOXEL{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-300">
                ROLLING
              </span>
            </h1>
            <p className="text-sm text-neutral-400 mt-3 leading-relaxed max-w-[260px] mx-auto">
              Remove blocks. Launch the ball. Solve 3D physics puzzles.
            </p>
          </div>

          {/* Action buttons */}
          <nav aria-label="Main menu" className="w-full flex flex-col gap-3">
            <button
              onClick={onPlay}
              className="w-full h-14 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-extrabold text-lg tracking-wide shadow-lg shadow-emerald-950/50 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 border-b-4 border-emerald-700"
            >
              <PlayIcon className="w-5 h-5 fill-current shrink-0" />
              PLAY GAME
            </button>
            <button
              onClick={onLevelSelect}
              className="w-full h-12 px-6 rounded-2xl glass-panel hover:bg-neutral-800/80 text-white font-bold text-base tracking-wide border border-neutral-700/50 hover:border-emerald-500/40 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
            >
              <MenuIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              SELECT LEVEL
            </button>
          </nav>

          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-2">
            {['3D Rapier Physics', 'Touch Controls', '5 Puzzle Levels'].map((feature) => (
              <span
                key={feature}
                className="glass-panel px-3 py-1 rounded-full text-[11px] text-neutral-400 border border-emerald-900/60 flex items-center gap-1.5"
              >
                <SparklesIcon className="w-3 h-3 text-emerald-500" />
                {feature}
              </span>
            ))}
          </div>
        </div>
      </main>

      <footer className="relative z-10 text-center px-4 pb-4 text-xs text-neutral-600">
        Tap golden blocks to clear the path · Press Roll to launch
      </footer>
    </div>
  );
}
