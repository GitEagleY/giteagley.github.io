import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AUDIO_STORAGE_KEY } from '../utils/constants';
import { logger } from '../utils/logger';

interface AudioState {
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  setMusicVolume: (v: number) => void;
  setSfxVolume: (v: number) => void;
  toggleMute: () => void;
}

const clamp01 = (v: unknown, fallback: number): number =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : fallback;

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      musicVolume: 0.7,
      sfxVolume: 0.8,
      muted: false,
      setMusicVolume: (v) => set({ musicVolume: clamp01(v, 0.7) }),
      setSfxVolume: (v) => set({ sfxVolume: clamp01(v, 0.8) }),
      toggleMute: () => set((state) => ({ muted: !state.muted })),
    }),
    {
      name: AUDIO_STORAGE_KEY,
      version: 1,
      merge: (persisted, current) => {
        const input = (persisted && typeof persisted === 'object' ? persisted : {}) as Record<string, unknown>;
        return {
          ...current,
          musicVolume: clamp01(input.musicVolume, current.musicVolume),
          sfxVolume: clamp01(input.sfxVolume, current.sfxVolume),
          muted: typeof input.muted === 'boolean' ? input.muted : current.muted,
        };
      },
      onRehydrateStorage: () => (_state, error) => {
        if (error) logger.warn('Failed to rehydrate audio store:', error);
      },
    }
  )
);
