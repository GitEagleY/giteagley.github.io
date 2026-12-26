import { useRef } from 'react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { AlertCircleIcon, RetryIcon, MenuIcon } from './Icons';
import type { FailReason } from '../../store/gameStore';

interface FailScreenProps {
  reason: FailReason | null;
  onRetry: () => void;
  onMenu: () => void;
}

const REASON_COPY: Record<FailReason, { badge: string; title: string; body: string }> = {
  fell: {
    badge: 'Dropped Off',
    title: 'Into the Void!',
    body: 'The sphere rolled off the track. Keep protective walls intact and check every 45° deflector!',
  },
  stuck: {
    badge: 'Blocked',
    title: 'Path Blocked',
    body: 'The sphere came to a stop before reaching the flag. Remove the blocking golden voxel on the active lane.',
  },
  timeout: {
    badge: "Time's Up",
    title: 'Out of Time',
    body: 'The run exceeded the level time limit. Try a faster launch speed or clearer path!',
  },
};

export function FailScreen({ reason, onRetry, onMenu }: FailScreenProps) {
  const copy = REASON_COPY[reason ?? 'fell'];
  const dialogRef = useRef<HTMLDivElement>(null);
  const retryBtnRef = useRef<HTMLButtonElement>(null);

  useFocusTrap({ containerRef: dialogRef, initialFocusRef: retryBtnRef, onEscape: onMenu });

  return (
    <div
      ref={dialogRef}
      className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-xl z-50 pointer-events-auto p-4 select-none overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fail-title"
      aria-describedby="fail-desc"
    >
      <div className="glass-panel-glow border-red-500/35 rounded-3xl p-6 sm:p-7 max-w-sm w-full text-center shadow-2xl relative my-auto animate-modal">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-28 h-28 bg-red-500/20 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />

        <div className="w-14 h-14 mx-auto mb-3.5 rounded-2xl bg-red-950/60 border border-red-500/35 flex items-center justify-center">
          <AlertCircleIcon className="w-7 h-7 text-red-400" />
        </div>

        <span className="text-[10px] font-mono uppercase tracking-widest text-red-300 font-bold bg-red-950/80 px-2.5 py-0.5 rounded-full border border-red-800/50">
          {copy.badge}
        </span>
        <h2 id="fail-title" className="text-xl sm:text-2xl font-black text-white tracking-tight mt-2">
          {copy.title}
        </h2>
        <p id="fail-desc" className="text-xs sm:text-sm text-neutral-300 mt-2 mb-6 leading-relaxed">
          {copy.body}
        </p>

        <div className="flex flex-col gap-2.5">
          <button
            ref={retryBtnRef}
            type="button"
            onClick={onRetry}
            className="w-full min-h-[48px] sm:min-h-[52px] px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-black text-sm sm:text-base tracking-wide shadow-lg shadow-emerald-950/60 active:scale-[0.98] transition-all flex items-center justify-center gap-2 border-b-4 border-emerald-700"
          >
            <RetryIcon className="w-4 h-4 fill-current shrink-0" />
            <span>TRY AGAIN</span>
          </button>
          <button
            type="button"
            onClick={onMenu}
            className="w-full min-h-[44px] px-4 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm border border-neutral-700/60 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <MenuIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Level Select</span>
          </button>
        </div>
      </div>
    </div>
  );
}
