import type { ReactNode } from 'react';

export type ErrorCode = 'E-APP' | 'E-3D' | 'E-GL' | 'E-GL-NA' | 'E-NET';
export type ErrorVariant = 'red' | 'gold' | 'border';

export interface ErrorAction {
  label: string;
  onClick: () => void;
  variant: 'primary' | 'secondary' | 'amber';
}

export interface ErrorScreenProps {
  code: ErrorCode;
  title: string;
  description: string;
  illustration: ReactNode;
  variant?: ErrorVariant;
  fullscreen?: boolean;
  technicalDetails?: string;
  actions: ErrorAction[];
  role?: 'alert' | 'alertdialog';
  ariaLive?: 'assertive' | 'polite';
}

const BOX_CLASS: Record<ErrorVariant, string> = {
  red: 'pixel-box-red',
  gold: 'pixel-box-gold',
  border: 'pixel-box',
};

const CODE_BADGE_CLASS: Record<ErrorVariant, string> = {
  red: 'bg-[#450a0a] border-[#ef4444] text-[#fca5a5]',
  gold: 'bg-[#451a03] border-[#fbbf24] text-[#fde68a]',
  border: 'bg-[#1c153d] border-[#6d5ce7] text-[#c4b5fd]',
};

const TITLE_COLOR_CLASS: Record<ErrorVariant, string> = {
  red: 'text-[#ef4444]',
  gold: 'text-[#fbbf24]',
  border: 'text-white',
};

const BTN_CLASS: Record<ErrorAction['variant'], string> = {
  primary: 'pixel-btn-green',
  amber: 'pixel-btn-amber',
  secondary: 'pixel-btn',
};

export function ErrorScreen({
  code,
  title,
  description,
  illustration,
  variant = 'red',
  fullscreen = false,
  technicalDetails,
  actions,
  role = 'alert',
  ariaLive = 'assertive',
}: ErrorScreenProps) {
  const wrapperClass = fullscreen
    ? 'w-screen h-dvh relative overflow-y-auto flex items-center justify-center bg-[#0b0718] text-white p-4'
    : 'absolute inset-0 z-50 overflow-y-auto flex items-center justify-center bg-[#0b0718]/92 text-white p-4';

  return (
    <div
      role={role}
      aria-live={ariaLive}
      className={wrapperClass}
    >
      <div className="crt-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        className={`${BOX_CLASS[variant]} relative z-10 w-full max-w-md p-6 sm:p-7 text-center space-y-4 my-auto animate-modal`}
      >
        {/* Top error code badge */}
        <div>
          <span
            className={`inline-block border-2 px-2.5 py-1 font-pixel text-[9px] tracking-widest ${CODE_BADGE_CLASS[variant]}`}
          >
            ERR // {code}
          </span>
        </div>

        {/* Custom 8-bit pixel illustration */}
        <div
          className="w-20 h-20 mx-auto bg-[#0b0718] border-2 border-[#3b2f8a] flex items-center justify-center"
          aria-hidden="true"
        >
          {illustration}
        </div>

        {/* Title & description */}
        <div className="space-y-2">
          <h1
            className={`font-pixel text-sm sm:text-base pixel-text-shadow ${TITLE_COLOR_CLASS[variant]}`}
          >
            {title}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-sm mx-auto">
            {description}
          </p>
        </div>

        {/* Recovery actions */}
        <div className="flex flex-col gap-2.5 pt-1">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              onClick={action.onClick}
              className={`${BTN_CLASS[action.variant]} w-full min-h-[46px] px-4 py-2.5 font-pixel text-[10px] tracking-wide`}
            >
              {action.label}
            </button>
          ))}
        </div>

        {/* Collapsible technical details */}
        {technicalDetails && (
          <details className="text-left border-2 border-[#3b2f8a] bg-[#0b0718]">
            <summary className="px-3 py-2 cursor-pointer font-pixel text-[9px] text-neutral-300 hover:text-white select-none">
              Technical Details
            </summary>
            <pre className="px-3 pb-3 pt-1 text-[11px] font-mono text-red-300 whitespace-pre-wrap break-words max-h-36 overflow-y-auto border-t border-[#1c153d]">
              {technicalDetails}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}
