import { useProgressStore } from '../../store/progressStore';

interface MainMenuProps {
  onPlay: () => void;
  onLevelSelect: () => void;
}

export function MainMenu({ onPlay, onLevelSelect }: MainMenuProps) {
  const { levelStars } = useProgressStore();
  const totalStars = Object.values(levelStars).reduce((a, b) => a + b, 0 as number);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-indigo-900 via-purple-900 to-gray-900">
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="text-6xl mb-3">🔮</div>
        <h1 className="text-5xl font-black text-white tracking-tight">
          Voxel
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
            {' '}Rolling
          </span>
        </h1>
        <p className="text-gray-400 mt-2 text-lg">Remove blocks. Roll to the finish.</p>
        {totalStars > 0 && (
          <p className="text-yellow-400 mt-1 text-sm">⭐ {totalStars} stars collected</p>
        )}
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-4 w-full max-w-xs px-6">
        <button
          onPointerDown={onPlay}
          className="min-h-[64px] w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-300 hover:to-emerald-400 text-white font-bold text-2xl rounded-2xl shadow-2xl border-b-4 border-emerald-700 active:scale-95 transition-all"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          ▶ Play
        </button>
        <button
          onPointerDown={onLevelSelect}
          className="min-h-[56px] w-full bg-gray-700 hover:bg-gray-600 text-white font-bold text-xl rounded-2xl shadow-lg active:scale-95 transition-all"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          🗺️ Levels
        </button>
      </div>

      <p className="mt-12 text-gray-600 text-sm">Tap blocks to remove · Press Roll! · ⭐⭐⭐</p>
    </div>
  );
}
