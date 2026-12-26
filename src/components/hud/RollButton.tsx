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
      className="voxel-btn-primary min-h-[48px] sm:min-h-[54px] min-w-[128px] sm:min-w-[176px] px-6 sm:px-8 py-2.5 sm:py-3 rounded-[2px] font-black text-base sm:text-lg tracking-wider select-none flex items-center justify-center gap-2"
    >
      <PlayIcon className="w-5 h-5 fill-current shrink-0" />
      <span>ROLL!</span>
    </button>
  );
}
