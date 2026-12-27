let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/** Synthesizes a soft, realistic paper page-turn swish using filtered noise. */
export function playPageTurnSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const duration = 0.28;
  const sampleRate = ctx.sampleRate;
  const bufferSize = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
  const data = buffer.getChannelData(0);

  let last = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    // Soften toward pink-ish paper texture
    last = (last + 0.08 * white) / 1.08;
    data[i] = last * 3.2;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(1.4, ctx.currentTime);
  filter.frequency.setValueAtTime(650, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(2200, ctx.currentTime + 0.11);
  filter.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + duration);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.24, ctx.currentTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(ctx.currentTime);
  noise.stop(ctx.currentTime + duration);
}

/** Synthesizes a classic vintage mechanical bell telephone double-ring. */
export function playVintagePhoneRing(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const scheduleBurst = (startOffset: number, burstDuration: number) => {
    const t0 = ctx.currentTime + startOffset;
    const t1 = t0 + burstDuration;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const masterGain = ctx.createGain();

    // Metallic bell frequencies + 20Hz mechanical clapper modulation
    osc1.type = "triangle";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(1320, t0);
    osc2.frequency.setValueAtTime(1760, t0);

    lfo.type = "sine";
    lfo.frequency.setValueAtTime(22, t0);
    lfoGain.gain.setValueAtTime(0.07, t0);

    masterGain.gain.setValueAtTime(0.001, t0);
    masterGain.gain.exponentialRampToValueAtTime(0.09, t0 + 0.02);
    masterGain.gain.setValueAtTime(0.09, t1 - 0.03);
    masterGain.gain.exponentialRampToValueAtTime(0.001, t1);

    lfo.connect(lfoGain);
    lfoGain.connect(masterGain.gain);

    osc1.connect(masterGain);
    osc2.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start(t0);
    osc2.start(t0);
    lfo.start(t0);
    osc1.stop(t1);
    osc2.stop(t1);
    lfo.stop(t1);
  };

  // Classic double ring: "brrring - brrring"
  scheduleBurst(0, 0.34);
  scheduleBurst(0.46, 0.34);
}
