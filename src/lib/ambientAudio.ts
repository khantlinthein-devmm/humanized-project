"use client";

export type AmbientMode = "rain" | "bowl" | "wind";

let activeCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;

export function stopAmbient() {
  if (activeCtx) {
    try {
      activeCtx.close();
    } catch {
      // Ignore close error
    }
    activeCtx = null;
    masterGain = null;
  }
}

export function setAmbientVolume(volume: number) {
  if (masterGain && activeCtx) {
    masterGain.gain.setTargetAtTime(
      Math.max(0.001, Math.min(0.6, volume)),
      activeCtx.currentTime,
      0.1
    );
  }
}

export function startAmbient(mode: AmbientMode, volume = 0.25) {
  if (typeof window === "undefined") return;
  stopAmbient();

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(
      Math.max(0.01, Math.min(0.6, volume)),
      ctx.currentTime + 0.8
    );
    gain.connect(ctx.destination);

    activeCtx = ctx;
    masterGain = gain;

    if (mode === "bowl") {
      // Warm harmonic singing bowl drone with slow breathing modulation
      const freqs = [216, 324, 432];
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
      lfoGain.gain.setValueAtTime(0.06, ctx.currentTime);
      lfo.connect(lfoGain);
      lfo.start();

      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.35 : idx === 1 ? 0.16 : 0.1, ctx.currentTime);
        lfoGain.connect(oscGain.gain);
        osc.connect(oscGain);
        oscGain.connect(gain);
        osc.start();
      });
      return;
    }

    // Generate 4 seconds of soft brown noise for rain / wind
    const bufferSize = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 3.2;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    if (mode === "rain") {
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(850, ctx.currentTime);
    } else {
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(360, ctx.currentTime);
      filter.Q.setValueAtTime(1.4, ctx.currentTime);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.09, ctx.currentTime);
      lfoGain.gain.setValueAtTime(140, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
    }

    noise.connect(filter);
    filter.connect(gain);
    noise.start();
  } catch {
    stopAmbient();
  }
}
