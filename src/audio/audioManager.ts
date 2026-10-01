/**
 * AudioManager — thin Web Audio API wrapper for synthesised SFX.
 *
 * Key invariants
 * ──────────────
 * • AudioContext is created lazily on first use (browser policy).
 * • resume() is called automatically before every sound so the context
 *   is always running when we try to schedule nodes.
 * • exponentialRampToValueAtTime requires a strictly-positive target value,
 *   so we clamp to 0.0001 instead of 0 to prevent DOMException.
 * • Every oscillator is explicitly disconnected in its own onended handler
 *   to avoid node leaks on rapid repeated calls.
 */
class AudioManager {
  private ctx: AudioContext | null = null;

  private getCtx(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
    }
    return this.ctx;
  }

  /** Call before scheduling any sound to unblock a suspended context. */
  resume(): void {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {/* ignore */});
    }
  }

  /** Clamp volume to a safe range for exponential ramps (must be > 0). */
  private safeVolume(v: number): number {
    return Math.max(v, 0.0001);
  }

  playBlockPop(sfxVolume: number, muted: boolean): void {
    if (muted || sfxVolume <= 0) return;
    const ctx = this.getCtx();
    this.resume();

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
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  }

  playLevelComplete(sfxVolume: number, muted: boolean): void {
    if (muted || sfxVolume <= 0) return;
    const ctx = this.getCtx();
    this.resume();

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
      osc.onended = () => { osc.disconnect(); gain.disconnect(); };
    });
  }

  playBallFall(sfxVolume: number, muted: boolean): void {
    if (muted || sfxVolume <= 0) return;
    const ctx = this.getCtx();
    this.resume();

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
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  }
}

export const audioManager = new AudioManager();
