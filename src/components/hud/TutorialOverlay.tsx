import { useCallback, useEffect, useRef, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { useProgressStore } from '../../store/progressStore';

interface StepDef {
  title: string;
  body: string;
  hint: string;
  icon: 'camera' | 'block' | 'star' | 'roll';
}

const STEPS: readonly StepDef[] = [
  {
    title: 'Inspect the Maze',
    body: 'Drag with one finger or mouse to orbit. Pinch or scroll to zoom and spot hidden deflectors.',
    hint: 'Try rotating the camera',
    icon: 'camera',
  },
  {
    title: 'Clear Golden Blocks',
    body: 'Tap or click a glowing golden block blocking the launch lane to remove it.',
    hint: 'Tap a golden block to advance',
    icon: 'block',
  },
  {
    title: 'Watch for Decoys!',
    body: 'Not all golden blocks block you. Stay within opt removals and par time for 3★. Try a speed below too!',
    hint: 'Tap Next when ready',
    icon: 'star',
  },
  {
    title: 'Ready? Press ROLL!',
    body: 'Hit ROLL! (or Space) to launch the ball to the green flag. Use Restart anytime to retry.',
    hint: 'Press ROLL! to start',
    icon: 'roll',
  },
];

function StepIcon({ kind }: { kind: StepDef['icon'] }) {
  switch (kind) {
    case 'camera':
      return (
        <svg viewBox="0 0 12 12" className="w-6 h-6 text-[#38bdf8] shrink-0" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
          <path d="M4 1h4v1H6v1H4v1H2v4h1v1h1V8H3V5h1V4h2V3h2v1h1v1h1v2H9v1H7v1h2v1H4V9H2V8H1V4h1V3h1V2h1z" />
        </svg>
      );
    case 'block':
      return (
        <svg viewBox="0 0 12 12" className="w-6 h-6 shrink-0" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
          <rect x="2" y="2" width="8" height="8" fill="#fbbf24" />
          <rect x="2" y="2" width="8" height="1" fill="#fef08a" />
          <rect x="2" y="2" width="1" height="8" fill="#fef08a" />
          <rect x="2" y="9" width="8" height="1" fill="#b45309" />
          <rect x="9" y="2" width="1" height="8" fill="#b45309" />
          <rect x="5" y="5" width="2" height="2" fill="#f59e0b" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 12 12" className="w-6 h-6 text-[#fbbf24] shrink-0" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
          <path d="M5 1h2v2h1v1h3v2H9v1H8v2h1v2H7v-1H5v1H3V9h1V7H3V6H1V4h3V3h1z" />
        </svg>
      );
    case 'roll':
      return (
        <svg viewBox="0 0 12 12" className="w-6 h-6 text-[#22c55e] shrink-0" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
          <path d="M3 1h2v1h2v1h2v1h1v4H9v1H7v1H5v1H3z" />
        </svg>
      );
  }
}

export function TutorialOverlay() {
  const tutorialOpen = useGameStore((s) => s.tutorialOpen);
  const phase = useGameStore((s) => s.phase);
  const removedCount = useGameStore((s) => s.removedBlockIds.size);
  const closeTutorial = useGameStore((s) => s.closeTutorial);
  const markTutorialSeen = useProgressStore((s) => s.markTutorialSeen);

  const [step, setStep] = useState(0);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const baselineRemovedRef = useRef(0);
  const advanceTimerRef = useRef<number | null>(null);

  const clearAdvanceTimer = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  const finish = useCallback(() => {
    clearAdvanceTimer();
    markTutorialSeen();
    closeTutorial();
  }, [markTutorialSeen, closeTutorial]);

  // Reset to step 0 each time the tutorial opens.
  useEffect(() => {
    if (!tutorialOpen) {
      clearAdvanceTimer();
      return;
    }
    setStep(0);
    baselineRemovedRef.current = useGameStore.getState().removedBlockIds.size;
  }, [tutorialOpen]);

  // Auto-hide when run ends so we never overlap WinScreen / FailScreen.
  useEffect(() => {
    if (!tutorialOpen) return;
    if (phase === 'WIN' || phase === 'FAIL') {
      finish();
    }
  }, [tutorialOpen, phase, finish]);

  // Step 1: auto-advance after player orbits or zooms the 3D scene.
  useEffect(() => {
    if (!tutorialOpen || step !== 0) return;

    const scheduleNext = () => {
      if (advanceTimerRef.current !== null) return;
      advanceTimerRef.current = window.setTimeout(() => {
        advanceTimerRef.current = null;
        setStep((s) => (s === 0 ? 1 : s));
      }, 450);
    };

    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement | null)?.closest?.('[data-tutorial-card]')) return;
      dragStartRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const start = dragStartRef.current;
      dragStartRef.current = null;
      if (!start) return;
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) >= 12) {
        scheduleNext();
      }
    };

    const onWheel = () => scheduleNext();

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('wheel', onWheel);
      clearAdvanceTimer();
    };
  }, [tutorialOpen, step]);

  // Step 2: snapshot baseline removals and auto-advance once a golden block is removed.
  useEffect(() => {
    if (tutorialOpen && step === 1) {
      baselineRemovedRef.current = useGameStore.getState().removedBlockIds.size;
    }
  }, [tutorialOpen, step]);

  useEffect(() => {
    if (!tutorialOpen || step !== 1) return;
    if (removedCount > baselineRemovedRef.current) {
      setStep(2);
    }
  }, [tutorialOpen, step, removedCount]);

  // Step 4: complete automatically when the player launches the ball.
  useEffect(() => {
    if (!tutorialOpen || step !== 3) return;
    if (phase === 'ROLLING') {
      finish();
    }
  }, [tutorialOpen, step, phase, finish]);

  if (!tutorialOpen || phase === 'WIN' || phase === 'FAIL') return null;

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <div
      className="absolute inset-x-0 z-40 pointer-events-none flex justify-center px-3"
      style={{
        top: 'calc(max(10px, env(safe-area-inset-top, 0px)) + 68px)',
      }}
      role="region"
      aria-label="How to play tutorial"
    >
      <div
        data-tutorial-card
        className="pixel-box-gold pointer-events-auto w-full max-w-sm p-3.5 sm:p-4 text-left animate-modal"
      >
        {/* Header row: step badge + progress pips + Skip */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="font-pixel text-[8px] sm:text-[9px] text-[#fbbf24] tracking-wider">
              STEP {step + 1}/{STEPS.length}
            </span>
            <div className="flex items-center gap-1" aria-hidden="true">
              {STEPS.map((_, i) => (
                <span
                  key={i}
                  className={[
                    'w-2 h-2 border border-black',
                    i <= step ? 'bg-[#22c55e]' : 'bg-[#1c153d]',
                  ].join(' ')}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={finish}
            className="font-pixel text-[8px] sm:text-[9px] text-neutral-300 hover:text-white underline underline-offset-2 px-1.5 py-1 min-h-[32px] shrink-0"
          >
            SKIP
          </button>
        </div>

        {/* Body */}
        <div className="flex items-start gap-3" aria-live="polite">
          <div className="w-10 h-10 bg-[#0b0718] border-2 border-[#3b2f8a] flex items-center justify-center shrink-0">
            <StepIcon kind={current.icon} />
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <h2 className="font-pixel text-[10px] sm:text-[11px] text-white pixel-text-shadow leading-snug">
              {current.title}
            </h2>
            <p className="text-[11px] sm:text-xs text-neutral-300 leading-relaxed">
              {current.body}
            </p>
            <p className="font-pixel text-[8px] text-[#22c55e] pt-0.5">
              {current.hint}
            </p>
          </div>
        </div>

        {/* Footer navigation buttons */}
        <div className="flex items-center justify-end gap-2 mt-3">
          {step > 0 && (
            <button
              type="button"
              onClick={() => {
                clearAdvanceTimer();
                setStep((s) => Math.max(0, s - 1));
              }}
              className="pixel-btn min-h-[40px] px-3 py-1.5 font-pixel text-[9px]"
            >
              BACK
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              clearAdvanceTimer();
              if (isLast) {
                finish();
              } else {
                setStep((s) => Math.min(STEPS.length - 1, s + 1));
              }
            }}
            className="pixel-btn-green min-h-[40px] px-4 py-1.5 font-pixel text-[9px] tracking-wide"
          >
            {isLast ? 'GOT IT!' : 'NEXT'}
          </button>
        </div>
      </div>
    </div>
  );
}
