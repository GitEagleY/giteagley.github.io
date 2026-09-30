import { AlertCircleIcon, RetryIcon, MenuIcon } from './Icons';

interface FailScreenProps {
  onRetry: () => void;
  onMenu: () => void;
}

export function FailScreen({ onRetry, onMenu }: FailScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-xl z-50 pointer-events-auto p-4 select-none">
      <div className="glass-panel border-red-500/25 rounded-3xl p-5 sm:p-7 max-w-sm w-full text-center shadow-2xl relative animate-modal">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-24 h-24 bg-red-500/15 rounded-full blur-2xl pointer-events-none" />

        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-neutral-900 border border-red-500/30 flex items-center justify-center">
          <AlertCircleIcon className="w-7 h-7 text-red-400" />
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">Ball Dropped</h2>
        <p className="text-xs sm:text-sm text-neutral-400 mt-2 mb-5 leading-relaxed">
          The ball fell into the void. Tap golden blocks to open safe channels and try again.
        </p>

        <div className="flex flex-col gap-2">
          <button
            onClick={onRetry}
            className="w-full h-12 sm:h-14 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-black text-base tracking-wide shadow-lg shadow-emerald-950/60 active:scale-[0.98] transition-all flex items-center justify-center gap-2 border-b-4 border-emerald-700"
          >
            <RetryIcon className="w-4 h-4 fill-current" />
            RESTART LEVEL
          </button>
          <button
            onClick={onMenu}
            className="w-full h-11 px-4 rounded-xl glass-panel hover:bg-neutral-800 text-neutral-300 hover:text-white font-semibold text-sm border border-neutral-700/50 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <MenuIcon className="w-4 h-4 text-neutral-400" />
            Level Select
          </button>
        </div>
      </div>
    </div>
  );
}
