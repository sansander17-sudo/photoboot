(() => {
  const NS = (window.SugarSnap = window.SugarSnap || {});

  class SoundEffects {
    constructor() {
      this.enabled = true;
      this.ctx = null;
    }

    getContext() {
      if (!this.enabled) return null;
      if (!this.ctx && typeof window !== 'undefined') {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playTone(freq, duration = 0.08, type = 'sine', gainVal = 0.09) {
      const ctx = this.getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    beep(step = 1) {
      const freqs = { 3: 523.25, 2: 659.25, 1: 783.99 };
      this.playTone(freqs[step] || 587.33, 0.11, 'triangle', 0.1);
    }

    shutter() {
      const ctx = this.getContext();
      if (!ctx) return;
      this.playTone(880, 0.05, 'triangle', 0.11);
      setTimeout(() => this.playTone(1174.66, 0.09, 'sine', 0.09), 45);
    }

    pop() {
      this.playTone(698.46, 0.07, 'sine', 0.08);
    }

    print() {
      const ctx = this.getContext();
      if (!ctx) return;
      // Subtle mechanical thermal printer stepper pulses
      const pulses = [0, 140, 280, 420, 560, 720, 900, 1100];
      pulses.forEach((delay, idx) => {
        setTimeout(() => {
          const pitch = idx === pulses.length - 1 ? 880 : 210 + (idx % 2) * 35;
          const wave = idx === pulses.length - 1 ? 'sine' : 'triangle';
          this.playTone(pitch, 0.055, wave, 0.045);
        }, delay);
      });
    }
  }

  NS.sfx = new SoundEffects();
})();