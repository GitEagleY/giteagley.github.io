import { useGameStore } from '../../store/gameStore';
import { audioManager } from '../../audio/audioManager';
import { PlayIcon } from '../ui/Icons';

export function RollButton() {
  const phase = useGameStore((s) => s.phase);
  const startRoll = useGameStore((s) => s.startRoll);

  if (phase !== 'PLAYING') return null;

  const handleRoll = () => {
    audioManager.resume();
    startRoll();
  };

  return (
    <button
      type="button"
      onClick={handleRoll}
      aria-label="Launch the ball"
      className="
        group relative
        min-h-[48px] sm:min-h-[56px] min-w-[120px] sm:min-w-[180px]
        px-6 sm:px-8 py-2.5 sm:py-3.5
        bg-gradient-to-r from-emerald-500 via-green-400 to-emerald-500
        hover:from-emerald-400 hover:to-green-300
        text-neutral-950 font-black text-base sm:text-xl tracking-wider
        rounded-2xl shadow-2xl shadow-emerald-950/80
        border-b-4 border-emerald-700
        active:scale-95 active:border-b-0 active:translate-y-1
        transition-all duration-150 select-none
        flex items-center justify-center gap-2
      "
    >
      <span className="absolute -inset-0.5 rounded-2xl bg-emerald-400/35 opacity-75 blur group-hover:opacity-100 transition duration-300 pointer-events-none" />
      <span className="relative flex items-center gap-2">
        <PlayIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-current shrink-0" />
        <span>ROLL!</span>
      </span>
    </button>
  );
}
