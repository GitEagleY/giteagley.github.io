import { AlertCircleIcon, RetryIcon, MenuIcon } from './Icons';

interface FailScreenProps {
  onRetry: () => void;
  onMenu: () => void;
}

export function FailScreen({ onRetry, onMenu }: FailScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/85 backdrop-blur-xl z-50 pointer-events-auto p-4 select-none overflow-y-auto">
      <div className="glass-panel-glow border-red-500/30 rounded-3xl p-6 sm:p-8 max-w-sm sm:max-w-md w-full text-center shadow-2xl relative my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Glow halo */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-32 bg-red-500/15 rounded-full blur-2xl pointer-events-none" />

        {/* Dropped Icon */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 rounded-3xl bg-neutral-900 border border-red-500/40 flex items-center justify-center text-red-400 shadow-xl shadow-red-950/60">
          <AlertCircleIcon className="w-8 h-8 sm:w-10 sm:h-10 text-red-400" />
        </div>

        {/* Title & Diagnostic Hint */}
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Ball Dropped</h2>
        <p className="text-xs sm:text-sm text-neutral-400 mt-2 mb-6 font-medium leading-relaxed">
          The ball plunged into the void. Tap golden blocks to open safe channels and guide it along the path.
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-2.5">
          <button
            onClick={onRetry}
            className="w-full min-h-[52px] sm:min-h-[56px] px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-black text-base sm:text-lg tracking-wide shadow-xl shadow-emerald-950/60 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 border-b-4 border-emerald-700"
          >
            <RetryIcon className="w-5 h-5 text-neutral-950" />
            <span>RESTART LEVEL</span>
          </button>

          <button
            onClick={onMenu}
            className="w-full min-h-[46px] px-4 rounded-xl glass-panel hover:bg-neutral-800 text-neutral-300 hover:text-white font-semibold text-xs sm:text-sm border border-neutral-700/60 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <MenuIcon className="w-4 h-4 text-neutral-400" />
            <span>Level Select</span>
          </button>
        </div>
      </div>
    </div>
  );
}
