import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { LOCAL_STORAGE_KEY } from '../utils/constants';
import { LEVEL_COUNT } from '../levels';
import { logger } from '../utils/logger';

type StarValue = 0 | 1 | 2 | 3;

interface ProgressState {
  unlockedLevels: number[];
  levelStars: Record<number, StarValue>;
  unlockLevel: (id: number) => void;
  saveStars: (levelId: number, stars: 1 | 2 | 3) => void;
  resetProgress: () => void;
}

export function sanitizeProgress(raw: unknown): Pick<ProgressState, 'unlockedLevels' | 'levelStars'> {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const unlockedSet = new Set<number>([1]);
  if (Array.isArray(input.unlockedLevels)) {
    for (const v of input.unlockedLevels) {
      if (typeof v === 'number' && Number.isInteger(v) && v >= 1 && v <= LEVEL_COUNT) {
        unlockedSet.add(v);
      }
    }
  }
  const levelStars: Record<number, StarValue> = {};
  if (input.levelStars && typeof input.levelStars === 'object' && !Array.isArray(input.levelStars)) {
    for (const [k, v] of Object.entries(input.levelStars)) {
      const id = Number(k);
      if (Number.isInteger(id) && id >= 1 && id <= LEVEL_COUNT && typeof v === 'number' && v >= 0 && v <= 3) {
        levelStars[id] = Math.floor(v) as StarValue;
      }
    }
  }
  return { unlockedLevels: [...unlockedSet].sort((a, b) => a - b), levelStars };
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      unlockedLevels: [1],
      levelStars: {},
      unlockLevel: (id) =>
        set((state) => ({
          unlockedLevels: state.unlockedLevels.includes(id)
            ? state.unlockedLevels
            : [...state.unlockedLevels, id].sort((a, b) => a - b),
        })),
      saveStars: (levelId, stars) =>
        set((state) => ({
          levelStars: {
            ...state.levelStars,
            [levelId]: Math.max(state.levelStars[levelId] ?? 0, stars) as StarValue,
          },
        })),
      resetProgress: () => set({ unlockedLevels: [1], levelStars: {} }),
    }),
    {
      name: LOCAL_STORAGE_KEY,
      version: 1,
      merge: (persisted, current) => ({ ...current, ...sanitizeProgress(persisted) }),
      onRehydrateStorage: () => (_state, error) => {
        if (error) logger.warn('Failed to rehydrate progress store:', error);
      },
    }
  )
);
