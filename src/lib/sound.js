let ctx = null;
function ac() {
  if (typeof window === 'undefined') return null;
  if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); }
  if (ctx?.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}
function t(freq, dur = 0.09, type = 'triangle', vol = 0.05, slide = null) {
  const c = ac(); if (!c) return;
  const n = c.currentTime, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, n);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, slide), n + dur);
  g.gain.setValueAtTime(vol, n); g.gain.exponentialRampToValueAtTime(0.001, n + dur);
  o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + dur + 0.01);
}
export function rpgSfx(id, on = true) {
  if (!on) return;
  if (id === 'hit') t(240, 0.08, 'sawtooth', 0.05, 110);
  else if (id === 'crit') { t(620, 0.12, 'triangle', 0.07, 1080); setTimeout(() => t(880, 0.1, 'sine', 0.05, 1240), 50); }
  else if (id === 'spell') t(360, 0.22, 'sawtooth', 0.06, 920);
  else if (id === 'overdrive') { t(180, 0.2, 'sawtooth', 0.08, 660); setTimeout(() => t(520, 0.28, 'triangle', 0.08, 1240), 90); }
  else if (id === 'heal') t(440, 0.22, 'sine', 0.06, 780);
  else if (id === 'win') [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => t(f, 0.18, 'triangle', 0.07), i * 80));
}
