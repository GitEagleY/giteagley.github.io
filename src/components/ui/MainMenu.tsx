import { useProgressStore } from '../../store/progressStore';

interface MainMenuProps {
  onPlay: () => void;
  onLevelSelect: () => void;
}

export function MainMenu({ onPlay, onLevelSelect }: MainMenuProps) {
  const { levelStars } = useProgressStore();
  const totalStars = Object.values(levelStars).reduce((a, b) => a + b, 0 as number);

  return (
    <main className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-neutral-950 via-emerald-950/60 to-black text-white select-none px-6">
      {/* Brand & Hero Icon */}
      <div className="mb-10 text-center flex flex-col items-center">
        <div className="w-20 h-20 mb-4 rounded-3xl bg-neutral-900 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-2xl shadow-emerald-950/60">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-10 h-10">
            <path d="M12 2L2 12l10 10 10-10L12 2zm0 18L4 12l8-8 8 8-8 8z" />
          </svg>
        </div>

        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
          Voxel
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
            {' '}Rolling
          </span>
        </h1>
        <p className="text-neutral-400 mt-2 text-base sm:text-lg max-w-xs">
          Remove blocks. Launch the ball. Master 3D puzzles.
        </p>

        {totalStars > 0 && (
          <div className="mt-3 px-3.5 py-1.5 rounded-full bg-neutral-900/80 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center gap-1.5 shadow-sm">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-yellow-400">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>{totalStars} / 15 Stars Earned</span>
          </div>
        )}
      </div>

      {/* Primary Actions */}
      <nav aria-label="Game Navigation" className="flex flex-col gap-3.5 w-full max-w-xs">
        <button
          onPointerDown={onPlay}
          className="min-h-[60px] w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-bold text-xl rounded-2xl shadow-xl shadow-emerald-950/60 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 border-b-4 border-emerald-700"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M8 5v14l11-7z" />
          </svg>
          Play Game
        </button>

        <button
          onPointerDown={onLevelSelect}
          className="min-h-[52px] w-full bg-neutral-900 hover:bg-neutral-850 text-neutral-200 hover:text-white font-semibold text-lg rounded-2xl shadow-lg border border-neutral-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-emerald-400">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
          </svg>
          Level Select
        </button>
      </nav>

      {/* Instructions footer */}
      <footer className="mt-12 text-neutral-500 text-xs text-center flex items-center justify-center gap-1.5">
        <span>Tap golden blocks to remove</span>
        <span>·</span>
        <span>Press Roll!</span>
        <span>·</span>
        <span>Collect 3 Stars</span>
      </footer>
    </main>
  );
}
