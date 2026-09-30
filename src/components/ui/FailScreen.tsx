interface FailScreenProps {
  onRetry: () => void;
  onMenu: () => void;
}

export function FailScreen({ onRetry, onMenu }: FailScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-700 rounded-3xl p-8 max-w-sm w-full mx-4 text-center shadow-2xl">
        <div className="text-5xl mb-4">💥</div>
        <h2 className="text-3xl font-bold text-white mb-2">Oops!</h2>
        <p className="text-gray-400 mb-6">The ball fell off the path. Try removing different blocks!</p>
        <div className="flex flex-col gap-3">
          <button
            onPointerDown={onRetry}
            className="w-full min-h-[52px] bg-gradient-to-r from-orange-400 to-red-500 text-white font-bold text-lg rounded-2xl py-3 active:scale-95 transition-all"
          >
            🔄 Try Again
          </button>
          <button
            onPointerDown={onMenu}
            className="w-full min-h-[48px] text-gray-400 hover:text-white font-medium rounded-2xl py-2 active:scale-95 transition-all"
          >
            ☰ Level Select
          </button>
        </div>
      </div>
    </div>
  );
}
