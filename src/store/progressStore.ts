import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { LOCAL_STORAGE_KEY } from '../utils/constants';

interface ProgressState {
  unlockedLevels: number[];
  levelStars: Record<number, 0 | 1 | 2 | 3>;
  unlockLevel: (id: number) => void;
  saveStars: (levelId: number, stars: 1 | 2 | 3) => void;
  resetProgress: () => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      unlockedLevels: [1],
      levelStars: {},
      unlockLevel: (id) => set((state) => ({
        unlockedLevels: state.unlockedLevels.includes(id)
          ? state.unlockedLevels
          : [...state.unlockedLevels, id],
      })),
      saveStars: (levelId, stars) => set((state) => ({
        levelStars: {
          ...state.levelStars,
          [levelId]: Math.max(state.levelStars[levelId] ?? 0, stars) as 0 | 1 | 2 | 3,
        },
      })),
      resetProgress: () => set({ unlockedLevels: [1], levelStars: {} }),
    }),
    {
      name: LOCAL_STORAGE_KEY,
    }
  )
);
