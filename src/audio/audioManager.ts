import { logger } from '../utils/logger';

/**
 * Thin Web Audio API wrapper for synthesised SFX.
 *
 * All playback is best-effort and never throws — an unavailable or blocked
 * AudioContext must never break gameplay actions.
 */
class AudioManager {
  private ctx: AudioContext | null = null;
  private unavailable = false;

  private getCtx(): AudioContext | null {
    if (this.unavailable) return null;
    if (!this.ctx) {
      const Ctor =
        typeof window !== 'undefined'
          ? window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
          : undefined;
      if (!Ctor) {
        this.unavailable = true;
        logger.warn('Web Audio API is not supported in this browser; sound disabled.');
        return null;
      }
      try {
        this.ctx = new Ctor();
      } catch (err) {
        this.unavailable = true;
        logger.warn('Failed to initialize AudioContext; sound disabled.', err);
        return null;
      }
    }
    return this.ctx;
  }

  /** Call before scheduling any sound to unblock a suspended context. */
  resume(): void {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch((err) => {
        logger.warn('AudioContext resume failed:', err);
      });
    }
  }

  /** Clamp volume to a safe range for exponential ramps (must be > 0). */
  private safeVolume(v: number): number {
    return Math.max(v, 0.0001);
  }

  private safePlay(label: string, sfxVolume: number, muted: boolean, fn: (ctx: AudioContext) => void): void {
    if (muted || sfxVolume <= 0) return;
    const ctx = this.getCtx();
    if (!ctx) return;
    try {
      this.resume();
      fn(ctx);
    } catch (err) {
      logger.warn(`Failed to play SFX "${label}":`, err);
    }
  }

  playBlockPop(sfxVolume: number, muted: boolean): void {
    this.safePlay('blockPop', sfxVolume, muted, (ctx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.1);

      const vol = this.safeVolume(sfxVolume * 0.3);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.15);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
    });
  }

  playBlockUndo(sfxVolume: number, muted: boolean): void {
    this.safePlay('blockUndo', sfxVolume, muted, (ctx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.frequency.setValueAtTime(280, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(620, ctx.currentTime + 0.09);

      const vol = this.safeVolume(sfxVolume * 0.24);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.12);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
    });
  }

  playLevelComplete(sfxVolume: number, muted: boolean): void {
    this.safePlay('levelComplete', sfxVolume, muted, (ctx) => {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C E G C
      const vol = this.safeVolume(sfxVolume * 0.3);

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.frequency.value = freq;
        const t = ctx.currentTime + i * 0.12;
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);

        osc.start(t);
        osc.stop(t + 0.25);
        osc.onended = () => {
          osc.disconnect();
          gain.disconnect();
        };
      });
    });
  }

  playBallFall(sfxVolume: number, muted: boolean): void {
    this.safePlay('ballFall', sfxVolume, muted, (ctx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.5);

      const vol = this.safeVolume(sfxVolume * 0.2);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
    });
  }

  playSwitchClick(sfxVolume: number, muted: boolean): void {
    this.safePlay('switchClick', sfxVolume, muted, (ctx) => {
      const notes = [520, 780];
      const vol = this.safeVolume(sfxVolume * 0.25);

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.connect(gain);
        gain.connect(ctx.destination);

        const t = ctx.currentTime + i * 0.045;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);

        osc.start(t);
        osc.stop(t + 0.07);
        osc.onended = () => {
          osc.disconnect();
          gain.disconnect();
        };
      });
    });
  }

  playZap(sfxVolume: number, muted: boolean): void {
    this.safePlay('zap', sfxVolume, muted, (ctx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.connect(gain);
      gain.connect(ctx.destination);

      const t = ctx.currentTime;
      osc.frequency.setValueAtTime(920, t);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.22);

      const vol = this.safeVolume(sfxVolume * 0.25);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);

      osc.start(t);
      osc.stop(t + 0.24);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
    });
  }

  playBooster(sfxVolume: number, muted: boolean): void {
    this.safePlay('booster', sfxVolume, muted, (ctx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.connect(gain);
      gain.connect(ctx.destination);

      const t = ctx.currentTime;
      osc.frequency.setValueAtTime(240, t);
      osc.frequency.exponentialRampToValueAtTime(720, t + 0.2);

      const vol = this.safeVolume(sfxVolume * 0.28);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

      osc.start(t);
      osc.stop(t + 0.22);
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
      };
    });
  }

  playPortalWarp(sfxVolume: number, muted: boolean): void {
    this.safePlay('portalWarp', sfxVolume, muted, (ctx) => {
      const notes = [880, 440, 1174.66];
      const vol = this.safeVolume(sfxVolume * 0.22);

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.connect(gain);
        gain.connect(ctx.destination);

        const t = ctx.currentTime + i * 0.055;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

        osc.start(t);
        osc.stop(t + 0.14);
        osc.onended = () => {
          osc.disconnect();
          gain.disconnect();
        };
      });
    });
  }
}

export const audioManager = new AudioManager();
