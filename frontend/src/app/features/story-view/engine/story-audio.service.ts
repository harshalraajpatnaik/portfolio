import { Injectable } from '@angular/core';

/**
 * Opt-in Web Audio API architectural soundscape for Story Mode.
 * Muted/inactive by default; runs zero audio until user clicks "Sound On".
 */
@Injectable({ providedIn: 'root' })
export class StoryAudioService {
  private ctx?: AudioContext;
  private padGain?: GainNode;
  private osc1?: OscillatorNode;
  private osc2?: OscillatorNode;

  isEnabled = false;

  toggle(): boolean {
    if (this.isEnabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.isEnabled;
  }

  enable(): void {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      if (!this.osc1) {
        this.padGain = this.ctx.createGain();
        this.padGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        this.padGain.gain.exponentialRampToValueAtTime(0.032, this.ctx.currentTime + 0.9);
        this.padGain.connect(this.ctx.destination);

        this.osc1 = this.ctx.createOscillator();
        this.osc1.type = 'sine';
        this.osc1.frequency.setValueAtTime(146.83, this.ctx.currentTime); // Warm D3

        this.osc2 = this.ctx.createOscillator();
        this.osc2.type = 'triangle';
        this.osc2.frequency.setValueAtTime(220.0, this.ctx.currentTime); // A3 fifth

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(420, this.ctx.currentTime);

        this.osc1.connect(filter);
        this.osc2.connect(filter);
        filter.connect(this.padGain);

        this.osc1.start();
        this.osc2.start();
      } else if (this.padGain) {
        this.padGain.gain.setTargetAtTime(0.032, this.ctx.currentTime, 0.25);
      }

      this.isEnabled = true;
    } catch {
      this.isEnabled = false;
    }
  }

  disable(): void {
    if (this.ctx && this.padGain) {
      this.padGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
    }
    this.isEnabled = false;
  }

  playChapterChime(): void {
    if (!this.isEnabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(660, this.ctx.currentTime + 0.16);
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.3);
    } catch {
      // Ignore Web Audio autoplay blocks cleanly
    }
  }

  dispose(): void {
    this.disable();
    try {
      this.osc1?.stop();
      this.osc2?.stop();
      void this.ctx?.close();
    } catch {
      // ignore
    }
    this.osc1 = undefined;
    this.osc2 = undefined;
    this.ctx = undefined;
  }
}
