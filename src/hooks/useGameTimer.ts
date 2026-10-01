import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

/**
 * Drives the in-game elapsed-time counter via requestAnimationFrame.
 *
 * Bug fix: previously `startTimeRef` was set to `null` in the cleanup
 * function, but the RAF callback checked `startTimeRef.current !== null`
 * before calling `setElapsedTime`. Because cleanup ran synchronously
 * before the next effect (when `active` flipped back to true), this
 * was safe — but only because React guarantees cleanup → new effect
 * ordering. We make the intent explicit by keeping the guard on `active`
 * inside the tick closure, so a stale RAF callback from a previous render
 * cycle can never advance the timer for the next run.
 */
export function useGameTimer(active: boolean) {
  const startTimeRef = useRef<number | null>(null);
  // Granular selector — only re-subscribe to the setter, which is stable
  const setElapsedTime = useGameStore((s) => s.setElapsedTime);

  useEffect(() => {
    if (!active) {
      startTimeRef.current = null;
      return;
    }

    const startedAt = performance.now();
    startTimeRef.current = startedAt;
    let rafId: number;
    let running = true; // local flag guards against stale closure after cleanup

    const tick = () => {
      if (!running) return;
      setElapsedTime((performance.now() - startedAt) / 1000);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      startTimeRef.current = null;
    };
  }, [active, setElapsedTime]);
}
