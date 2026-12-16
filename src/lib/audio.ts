class PlaygroundAudioEngine {
  private ctx: AudioContext | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Ignore resume error outside user gesture
      });
    }
    return this.ctx;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    type: OscillatorType,
    volume: number,
    delaySec = 0,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, start);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, start + durationSec);
    }
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  }

  playSunChime(enabled: boolean): void {
    if (!enabled) return;
    // Cheerful ding-dong sun laugh melody: G5 -> C6 -> E6
    this.playTone(783.99, 783.99, 0.14, 'triangle', 0.16, 0);
    this.playTone(1046.5, 1046.5, 0.18, 'triangle', 0.18, 0.09);
    this.playTone(1318.51, 1318.51, 0.26, 'sine', 0.14, 0.18);
  }

  playCloudPop(enabled: boolean): void {
    if (!enabled) return;
    this.playTone(440, 660, 0.11, 'sine', 0.13, 0);
  }

  playFootprintHop(enabled: boolean): void {
    if (!enabled) return;
    this.playTone(523.25, 659.25, 0.09, 'triangle', 0.14, 0);
    this.playTone(659.25, 783.99, 0.12, 'triangle', 0.13, 0.08);
  }

  playGameLaunch(enabled: boolean): void {
    if (!enabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, freq, idx === notes.length - 1 ? 0.24 : 0.11, 'triangle', 0.15, idx * 0.055);
    });
  }

  playToggle(enabled: boolean): void {
    if (!enabled) return;
    this.playTone(587.33, 880, 0.08, 'sine', 0.12, 0);
  }
}

export const playgroundAudio = new PlaygroundAudioEngine();
