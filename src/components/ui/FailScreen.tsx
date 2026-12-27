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
  zapped: {
    badge: 'Zapped',
    title: 'High Voltage!',
    body: 'The sphere touched an active electric zapper. Roll over the red floor button to power it down!',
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
      className="absolute inset-0 flex items-center justify-center bg-black/80 z-50 pointer-events-auto p-4 select-none overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fail-title"
      aria-describedby="fail-desc"
    >
      <div className="pixel-box-red p-6 sm:p-7 max-w-sm w-full text-center relative my-auto animate-modal">
        <div className="w-14 h-14 mx-auto mb-3.5 bg-[#450a0a] border-2 border-[#ef4444] flex items-center justify-center">
          <AlertCircleIcon className="w-8 h-8 text-[#ef4444]" />
        </div>

        <span className="inline-block font-pixel text-[9px] uppercase tracking-wider text-[#fca5a5]">
          {copy.badge}
        </span>
        <h2 id="fail-title" className="font-pixel text-base sm:text-lg text-white pixel-text-shadow mt-2">
          {copy.title}
        </h2>
        <p id="fail-desc" className="text-xs sm:text-sm text-neutral-300 mt-3 mb-6 leading-relaxed">
          {copy.body}
        </p>

        <div className="flex flex-col gap-3">
          <button
            ref={retryBtnRef}
            type="button"
            onClick={onRetry}
            className="pixel-btn-green w-full min-h-[50px] px-5 font-pixel text-xs tracking-wide flex items-center justify-center gap-2"
          >
            <RetryIcon className="w-4 h-4 fill-current shrink-0" />
            <span>TRY AGAIN</span>
          </button>
          <button
            type="button"
            onClick={onMenu}
            className="pixel-btn w-full min-h-[44px] px-4 font-pixel text-[10px] flex items-center justify-center gap-2"
          >
            <MenuIcon className="w-4 h-4 text-[#fbbf24] shrink-0" />
            <span>Level Select</span>
          </button>
        </div>
      </div>
    </div>
  );
}
