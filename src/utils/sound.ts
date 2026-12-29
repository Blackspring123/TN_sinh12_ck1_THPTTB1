// Web Audio API synthesizer for lively, crisp quiz sound effects without external audio assets.

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'triangle',
  endFrequency?: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;

  const start = ctx.currentTime + startOffset;
  osc.frequency.setValueAtTime(frequency, start);
  if (endFrequency !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFrequency), start + duration);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.02);
}

/** Crisp cheerful arpeggio for a correct answer. */
export function playCorrectSound(streak = 1): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  // Pitch rises subtly as streak builds (capped nicely)
  const boost = Math.min(streak - 1, 6) * 18;
  playTone(ctx, 523.25 + boost, 0, 0.14, 0.14, 'triangle'); // C5
  playTone(ctx, 659.25 + boost, 0.075, 0.16, 0.14, 'triangle'); // E5
  playTone(ctx, 783.99 + boost, 0.15, 0.24, 0.16, 'sine'); // G5
  playTone(ctx, 1046.5 + boost, 0.22, 0.34, 0.11, 'sine'); // C6 sparkle
}

/** Soft, encouraging downward two-note sound for an incorrect answer. */
export function playWrongSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  playTone(ctx, 310, 0, 0.16, 0.11, 'sawtooth', 260);
  playTone(ctx, 220, 0.12, 0.26, 0.1, 'triangle', 175);
}

/** Joyful celebration fanfare for streak milestones or completing a deck/exam. */
export function playCelebrationSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [
    { f: 523.25, t: 0, d: 0.14, v: 0.13 },
    { f: 659.25, t: 0.09, d: 0.14, v: 0.13 },
    { f: 783.99, t: 0.18, d: 0.14, v: 0.14 },
    { f: 1046.5, t: 0.28, d: 0.32, v: 0.16 },
    { f: 783.99, t: 0.44, d: 0.12, v: 0.12 },
    { f: 1046.5, t: 0.56, d: 0.48, v: 0.17 },
    { f: 1318.5, t: 0.56, d: 0.48, v: 0.11 },
  ];
  notes.forEach((n) => playTone(ctx, n.f, n.t, n.d, n.v, 'triangle'));

  // Gentle firework pop sparkles
  setTimeout(() => {
    const c = getAudioContext();
    if (!c) return;
    playFireworkPop(c, 0);
    playFireworkPop(c, 0.16);
    playFireworkPop(c, 0.35);
  }, 150);
}

function playFireworkPop(ctx: AudioContext, offset: number): void {
  const bufferSize = Math.floor(ctx.sampleRate * 0.12);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1400 + Math.random() * 900;
  filter.Q.value = 1.8;

  const gain = ctx.createGain();
  const start = ctx.currentTime + offset;
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.linearRampToValueAtTime(0.09, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(start);
  noise.stop(start + 0.16);
}

/** Subtle click feedback when toggling options or moving questions. */
export function playTapSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 640, 0, 0.04, 0.04, 'sine');
}
