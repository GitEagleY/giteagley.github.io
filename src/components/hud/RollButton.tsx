import { useGameStore } from '../../store/gameStore';
import { audioManager } from '../../audio/audioManager';
import { PlayIcon } from '../ui/Icons';

export function RollButton() {
  const { phase, setPhase } = useGameStore();

  if (phase !== 'PLAYING') return null;

  const handleRoll = () => {
    audioManager.resume();
    setPhase('ROLLING');
  };

  return (
    <button
      onClick={handleRoll}
      aria-label="Launch the ball"
      className="
        group relative
        min-h-[56px] sm:min-h-[64px] min-w-[160px] sm:min-w-[200px]
        px-8 py-3.5 sm:py-4
        bg-gradient-to-r from-emerald-500 via-green-400 to-emerald-500
        hover:from-emerald-400 hover:to-green-300
        text-neutral-950 font-black text-xl sm:text-2xl tracking-wider
        rounded-2xl sm:rounded-3xl shadow-2xl shadow-emerald-950/80
        border-b-4 border-emerald-700
        active:scale-95 active:border-b-0 active:translate-y-1
        transition-all duration-150 select-none
        flex items-center justify-center gap-3
      "
    >
      {/* Subtle outer pulse effect */}
      <span className="absolute -inset-0.5 rounded-2xl sm:rounded-3xl bg-emerald-400/40 opacity-75 blur group-hover:opacity-100 transition duration-300" />
      <span className="relative flex items-center gap-2.5">
        <PlayIcon className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
        <span>ROLL!</span>
      </span>
    </button>
  );
}
