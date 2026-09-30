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
    <div className="absolute inset-0 flex flex-col justify-between items-center overflow-y-auto overflow-x-hidden bg-neutral-950 text-white select-none px-4 sm:px-6 py-6 sm:py-10">
      {/* Background ambient voxel landscape with soft overlay */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <img
          src="./menu-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-25 filter brightness-75 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/60 to-neutral-950/95" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-emerald-600/15 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-green-500/10 rounded-full blur-[100px]" />
      </div>

      {/* Top Header Bar: Sound Controls & Progress */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between z-10 pt-[var(--sat)]">
        {/* Progress pill */}
        <div className="glass-panel px-3.5 py-1.5 rounded-full flex items-center gap-2 text-xs sm:text-sm font-medium border border-emerald-500/25">
          <TrophyIcon className="w-4 h-4 text-emerald-400" />
          <span className="text-neutral-300">
            <strong className="text-white">{unlockedLevels.length}</strong>/5 Levels
          </span>
          <span className="text-neutral-600">·</span>
          <div className="flex items-center gap-1 text-yellow-400">
            <StarIcon className="w-3.5 h-3.5" />
            <strong className="text-white">{totalStars}</strong>/15
          </div>
        </div>

        {/* Audio Mute toggle */}
        <button
          onClick={toggleMute}
          aria-label={muted ? 'Unmute game audio' : 'Mute game audio'}
          className="glass-panel w-11 h-11 rounded-full flex items-center justify-center text-neutral-300 hover:text-white hover:border-emerald-400/50 transition-all active:scale-95"
        >
          {muted ? <SoundMuteIcon className="w-5 h-5 text-neutral-500" /> : <SoundOnIcon className="w-5 h-5 text-emerald-400" />}
        </button>
      </header>

      {/* Main Hero Card — perfectly scaled for mobile up to ultrawide */}
      <main className="w-full max-w-md mx-auto my-auto flex flex-col items-center text-center z-10 py-6">
        {/* Animated Brand Emblem */}
        <div className="relative mb-6 group">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500 to-green-400 opacity-30 blur-lg group-hover:opacity-60 transition duration-500" />
          <div className="relative w-22 h-22 sm:w-26 sm:h-26 rounded-3xl bg-neutral-900/90 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-2xl">
            {/* 3D Isometric Cube & Ball Graphic */}
            <svg viewBox="0 0 100 100" className="w-14 h-14 sm:w-16 sm:h-16">
              <polygon points="50,15 80,32 50,50 20,32" fill="#34d399" opacity="0.9" />
              <polygon points="20,32 50,50 50,82 20,64" fill="#059669" />
              <polygon points="50,50 80,32 80,64 50,82" fill="#047857" />
              <circle cx="50" cy="30" r="14" fill="#f4f4f5" />
              <circle cx="46" cy="26" r="4" fill="#ffffff" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
          VOXEL <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-300">ROLLING</span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-neutral-400 mt-3 max-w-xs sm:max-w-sm font-medium">
          Remove obstacle blocks in real time. Launch the metallic ball and conquer 3D physics mazes.
        </p>

        {/* Primary Action Buttons */}
        <nav aria-label="Game navigation" className="w-full mt-8 flex flex-col gap-3.5">
          <button
            onClick={onPlay}
            className="w-full min-h-[58px] sm:min-h-[64px] px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-extrabold text-lg sm:text-xl tracking-wide shadow-xl shadow-emerald-950/60 active:scale-[0.98] transition-all flex items-center justify-center gap-3 border-b-4 border-emerald-700"
          >
            <PlayIcon className="w-6 h-6 text-neutral-950 fill-current" />
            <span>PLAY GAME</span>
          </button>

          <button
            onClick={onLevelSelect}
            className="w-full min-h-[52px] sm:min-h-[56px] px-6 rounded-2xl glass-panel hover:bg-neutral-800/90 text-white font-bold text-base sm:text-lg tracking-wide border border-neutral-700/60 hover:border-emerald-500/50 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
          >
            <MenuIcon className="w-5 h-5 text-emerald-400" />
            <span>SELECT LEVEL</span>
          </button>
        </nav>

        {/* Feature Badges */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 text-[11px] sm:text-xs text-neutral-400 font-medium">
          <span className="glass-panel px-3 py-1 rounded-full flex items-center gap-1.5 border border-emerald-950/80">
            <SparklesIcon className="w-3.5 h-3.5 text-emerald-400" />
            3D Rapier Physics
          </span>
          <span className="glass-panel px-3 py-1 rounded-full flex items-center gap-1.5 border border-emerald-950/80">
            Touch &amp; Click Controls
          </span>
          <span className="glass-panel px-3 py-1 rounded-full flex items-center gap-1.5 border border-emerald-950/80">
            5 Unique Mazes
          </span>
        </div>
      </main>

      {/* Footer tips */}
      <footer className="w-full max-w-md mx-auto text-center z-10 pb-[var(--sab)] text-xs text-neutral-500">
        <p>Tap golden blocks to clear path &middot; Press Roll! to launch</p>
      </footer>
    </div>
  );
}
