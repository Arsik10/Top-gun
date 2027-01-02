// Fully synthesized sound (WebAudio) - no audio files needed, works offline.
let ctx = null, master = null, noiseBuf = null;
let engine = null;
let enabled = true;
const last = {};

function ensure() {
  if (ctx || !enabled) return !!ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  try {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch (e) { ctx = null; }
  return !!ctx;
}
function throttle(key, gap) {
  const t = performance.now();
  if (last[key] && t - last[key] < gap) return true;
  last[key] = t; return false;
}
function noise(dur, freq, q, gain, type = 'lowpass', freqEnd) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  if (freqEnd) f.frequency.exponentialRampToValueAtTime(freqEnd, ctx.currentTime + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(gain, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  s.connect(f); f.connect(g); g.connect(master);
  s.start(0, Math.random()); s.stop(ctx.currentTime + dur + 0.05);
}
function tone(freq, dur, gain, type = 'square', freqEnd) {
  const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
  if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, ctx.currentTime + dur);
  const g = ctx.createGain(); g.gain.setValueAtTime(gain, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
  o.connect(g); g.connect(master); o.start(); o.stop(ctx.currentTime + dur + 0.02);
}

export const sfx = {
  setEnabled(v) { enabled = v; if (!v) this.engineStop(); if (master) master.gain.value = v ? 0.55 : 0; },
  unlock() { if (ensure() && ctx.state === 'suspended') ctx.resume(); },
  gun() { if (!ensure() || throttle('gun', 55)) return; noise(0.07, 1800, 0.8, 0.28, 'bandpass'); tone(110, 0.05, 0.12, 'square', 60); },
  missile() { if (!ensure()) return; noise(1.1, 500, 0.7, 0.5, 'bandpass', 2600); },
  rocket() { if (!ensure() || throttle('rk', 70)) return; noise(0.4, 900, 0.7, 0.3, 'bandpass', 2400); },
  boom(vol = 1) { if (!ensure() || throttle('boom', 400)) return; noise(1.5, 420, 0.4, 1.0 * vol, 'lowpass', 38); tone(58, 0.34, 0.5 * vol, 'sine', 26); setTimeout(() => ctx && tone(52, 0.4, 0.4 * vol, 'sine', 24), 130); },
  flare() { if (!ensure()) return; noise(0.25, 3500, 1, 0.2, 'highpass'); },
  explosion(vol = 1) { if (!ensure() || throttle('ex', 60)) return; noise(1.4, 700, 0.5, 0.9 * vol, 'lowpass', 60); tone(70, 0.5, 0.4 * vol, 'sine', 30); },
  hit() { if (!ensure() || throttle('hit', 70)) return; noise(0.09, 2600, 2, 0.3, 'bandpass'); tone(300, 0.06, 0.1, 'triangle', 120); },
  hitMarker() { if (!ensure() || throttle('hm', 60)) return; tone(1500, 0.04, 0.08, 'square'); },
  lockBeep() { if (!ensure() || throttle('lb', 160)) return; tone(1250, 0.06, 0.07, 'square'); },
  lockTone() { if (!ensure() || throttle('lt', 110)) return; tone(1900, 0.1, 0.08, 'square'); },
  warning() { if (!ensure() || throttle('warn', 230)) return; tone(760, 0.1, 0.12, 'sawtooth'); tone(560, 0.1, 0.1, 'sawtooth'); },
  dive() { if (!ensure() || throttle('dive', 620)) return; tone(420, 0.26, 0.15, 'sawtooth', 980); setTimeout(() => ctx && tone(420, 0.2, 0.12, 'sawtooth', 980), 290); },
  click() { if (!ensure()) return; tone(880, 0.05, 0.08, 'triangle'); },
  buy() { if (!ensure()) return; tone(660, 0.09, 0.1, 'triangle'); setTimeout(() => ctx && tone(990, 0.14, 0.1, 'triangle'), 90); },
  cheat() { if (!ensure()) return; [784, 1175, 1568].forEach((f, i) => setTimeout(() => ctx && tone(f, 0.14, 0.11, 'square'), i * 75)); },
  deny() { if (!ensure()) return; tone(180, 0.18, 0.12, 'sawtooth'); },
  win() { if (!ensure()) return; [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => ctx && tone(f, 0.3, 0.12, 'triangle'), i * 140)); },
  lose() { if (!ensure()) return; [392, 330, 262].forEach((f, i) => setTimeout(() => ctx && tone(f, 0.4, 0.12, 'triangle'), i * 200)); },

  engineStart() {
    if (!ensure() || engine) return;
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 400;
    const g = ctx.createGain(); g.gain.value = 0.0;
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 60;
    const og = ctx.createGain(); og.gain.value = 0.0;
    s.connect(f); f.connect(g); g.connect(master); o.connect(og); og.connect(master);
    s.start(); o.start();
    engine = { s, f, g, o, og };
  },
  engineSet(thr, ab, speedFrac) {
    if (!engine || !ctx) return;
    const t = ctx.currentTime;
    engine.f.frequency.setTargetAtTime(300 + thr * 900 + (ab ? 1200 : 0) + speedFrac * 500, t, 0.15);
    engine.g.gain.setTargetAtTime(0.07 + thr * 0.1 + (ab ? 0.12 : 0), t, 0.15);
    engine.o.frequency.setTargetAtTime(45 + thr * 50 + (ab ? 15 : 0), t, 0.15);
    engine.og.gain.setTargetAtTime(0.015 + thr * 0.02, t, 0.15);
  },
  engineStop() {
    if (!engine) return;
    try { engine.s.stop(); engine.o.stop(); } catch (e) { /* already stopped */ }
    engine = null;
  },
};
