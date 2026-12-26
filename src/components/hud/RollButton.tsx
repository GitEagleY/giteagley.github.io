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
      className="pixel-btn-green min-h-[48px] sm:min-h-[54px] min-w-[124px] sm:min-w-[180px] px-5 sm:px-7 py-2.5 sm:py-3 font-pixel text-xs sm:text-sm tracking-wider select-none flex items-center justify-center gap-2.5"
    >
      <PlayIcon className="w-4 h-4 fill-current shrink-0" />
      <span>ROLL!</span>
    </button>
  );
}
