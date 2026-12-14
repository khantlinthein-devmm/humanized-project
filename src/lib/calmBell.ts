"use client";

/**
 * Synthesizes a gentle, serene singing-bowl / temple bell chime using Web Audio API.
 * Requires zero external audio files and works offline.
 */
export function playCalmBell() {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Gentle fundamental (432 Hz) + soft harmonic overtone (864 Hz)
    const freqs = [
      { f: 432, gain: 0.18, decay: 3.2 },
      { f: 864, gain: 0.06, decay: 2.2 },
      { f: 1296, gain: 0.025, decay: 1.4 },
    ];

    for (const part of freqs) {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(part.f, now);

      gainNode.gain.setValueAtTime(0.0001, now);
      gainNode.gain.exponentialRampToValueAtTime(part.gain, now + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + part.decay);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + part.decay + 0.1);
    }

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 3600);
  } catch {
    // Ignore if browser autoplay policy blocks audio
  }
}
