import { useGameStore } from '../../store/gameStore';
import { audioManager } from '../../audio/audioManager';

export function RollButton() {
  const { phase, setPhase } = useGameStore();

  if (phase !== 'PLAYING') return null;

  const handleRoll = () => {
    audioManager.resume();
    setPhase('ROLLING');
  };

  return (
    <button
      onPointerDown={handleRoll}
      className="
        min-h-[64px] min-w-[160px] px-8 py-4
        bg-gradient-to-r from-green-400 to-emerald-500
        hover:from-green-300 hover:to-emerald-400
        active:scale-95
        text-white font-bold text-2xl rounded-2xl shadow-2xl
        border-b-4 border-emerald-700
        transition-all duration-150 select-none
        flex items-center gap-3 justify-center
      "
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M8 5v14l11-7z"/></svg>
      <span>Roll!</span>
    </button>
  );
}
