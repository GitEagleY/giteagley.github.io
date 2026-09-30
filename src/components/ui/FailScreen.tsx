interface FailScreenProps {
  onRetry: () => void;
  onMenu: () => void;
}

export function FailScreen({ onRetry, onMenu }: FailScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-md z-50 pointer-events-auto p-4 select-none">
      <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl">
        <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-neutral-800 border border-neutral-700/60 flex items-center justify-center text-emerald-400">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
          </svg>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Ball Dropped</h2>
        <p className="text-sm text-neutral-400 mt-2 mb-6">
          The ball fell off the track. Try removing different blocks to guide it safely.
        </p>

        <div className="flex flex-col gap-2.5">
          <button
            onPointerDown={onRetry}
            className="w-full min-h-[48px] bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-bold text-base rounded-xl py-2.5 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/60"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
            </svg>
            Restart Level
          </button>
          <button
            onPointerDown={onMenu}
            className="w-full min-h-[42px] text-neutral-400 hover:text-neutral-200 font-medium rounded-xl py-2 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
            Level Select
          </button>
        </div>
      </div>
    </div>
  );
}
