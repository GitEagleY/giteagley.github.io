import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { LOCAL_STORAGE_KEY } from '../utils/constants';
import { LEVEL_COUNT } from '../levels';
import { logger } from '../utils/logger';

type StarValue = 0 | 1 | 2 | 3;

interface ProgressState {
  unlockedLevels: number[];
  levelStars: Record<number, StarValue>;
  tutorialSeen: boolean;
  seenTips: string[];
  unlockLevel: (id: number) => void;
  saveStars: (levelId: number, stars: 1 | 2 | 3) => void;
  markTutorialSeen: () => void;
  markTipSeen: (tipId: string) => void;
  resetProgress: () => void;
}

export function sanitizeProgress(
  raw: unknown
): Pick<ProgressState, 'unlockedLevels' | 'levelStars' | 'tutorialSeen' | 'seenTips'> {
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
  const tutorialSeen = typeof input.tutorialSeen === 'boolean' ? input.tutorialSeen : false;
  const seenTipsSet = new Set<string>();
  if (Array.isArray(input.seenTips)) {
    for (const t of input.seenTips) {
      if (typeof t === 'string' && t.length > 0 && t.length <= 64) {
        seenTipsSet.add(t);
      }
    }
  }
  return {
    unlockedLevels: [...unlockedSet].sort((a, b) => a - b),
    levelStars,
    tutorialSeen,
    seenTips: [...seenTipsSet],
  };
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      unlockedLevels: [1],
      levelStars: {},
      tutorialSeen: false,
      seenTips: [],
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
      markTutorialSeen: () => set({ tutorialSeen: true }),
      markTipSeen: (tipId) =>
        set((state) => ({
          seenTips: state.seenTips.includes(tipId) ? state.seenTips : [...state.seenTips, tipId],
        })),
      resetProgress: () => set({ unlockedLevels: [1], levelStars: {}, tutorialSeen: false, seenTips: [] }),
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
