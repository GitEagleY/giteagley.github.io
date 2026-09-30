import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

export function useGameTimer(active: boolean) {
  const startTimeRef = useRef<number | null>(null);
  const setElapsedTime = useGameStore((s) => s.setElapsedTime);

  useEffect(() => {
    if (!active) {
      startTimeRef.current = null;
      return;
    }

    startTimeRef.current = performance.now();
    let rafId: number;

    const tick = () => {
      if (startTimeRef.current !== null) {
        setElapsedTime((performance.now() - startTimeRef.current) / 1000);
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, setElapsedTime]);
}
