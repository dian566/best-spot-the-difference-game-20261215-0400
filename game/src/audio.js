// Synthesised WebAudio blips — no audio files, no network.
let ctx = null;
function tone(freq, dur, type = 'sine', gain = 0.08, when = 0) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime + when);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + dur);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + when); o.stop(ctx.currentTime + when + dur);
  } catch { /* audio is decoration */ }
}
export const sfx = {
  found: (combo) => { tone(660 + combo * 60, 0.14); tone(990 + combo * 60, 0.18, 'sine', 0.07, 0.07); },
  wrong: () => tone(150, 0.22, 'sawtooth', 0.06),
  swap: () => { tone(420, 0.12, 'triangle'); tone(840, 0.16, 'triangle', 0.08, 0.1); },
  hint: () => tone(1180, 0.2, 'sine', 0.06),
  clear: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.24, 'triangle', 0.09, i * 0.11)),
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, 0.3, 'triangle', 0.09, i * 0.16)),
};
