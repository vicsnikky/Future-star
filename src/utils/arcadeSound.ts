// Lightweight Web Audio API sound effects for Play & Learn Arcade
// Zero external audio files required; lazy-initializes safely on user interaction.

const MUTE_STORAGE_KEY = 'fs_arcade_muted';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function isArcadeMuted(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setArcadeMuted(muted: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, muted ? 'true' : 'false');
  } catch {
    // ignore storage restriction
  }
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  volume: number = 0.08,
  delaySec: number = 0
): void {
  if (isArcadeMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const startTime = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // ignore cleanup errors
      }
    };

    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.02);
  } catch {
    // ignore browser audio restriction errors
  }
}

export function playClick(): void {
  playTone(540, 0.05, 'triangle', 0.04);
}

export function playCorrect(): void {
  playTone(523.25, 0.11, 'triangle', 0.08, 0);
  playTone(659.25, 0.14, 'triangle', 0.08, 0.07);
}

export function playCombo(streak: number): void {
  const boost = Math.min(streak, 8) * 35;
  playTone(587.33 + boost, 0.1, 'triangle', 0.08, 0);
  playTone(783.99 + boost, 0.15, 'triangle', 0.08, 0.06);
  if (streak >= 5) {
    playTone(1046.5, 0.18, 'sine', 0.07, 0.12);
  }
}

export function playWrong(): void {
  playTone(230, 0.16, 'sawtooth', 0.06, 0);
  playTone(175, 0.22, 'sawtooth', 0.05, 0.1);
}

export function playMatch(): void {
  playTone(659.25, 0.1, 'sine', 0.08, 0);
  playTone(880, 0.16, 'sine', 0.08, 0.06);
}

export function playRoundComplete(): void {
  playTone(523.25, 0.12, 'triangle', 0.08, 0);
  playTone(659.25, 0.12, 'triangle', 0.08, 0.09);
  playTone(783.99, 0.14, 'triangle', 0.08, 0.18);
  playTone(1046.5, 0.24, 'sine', 0.09, 0.27);
}

export function playGameOver(): void {
  playTone(392.0, 0.15, 'triangle', 0.07, 0);
  playTone(329.63, 0.15, 'triangle', 0.07, 0.14);
  playTone(261.63, 0.28, 'triangle', 0.07, 0.28);
}
