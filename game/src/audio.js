// Tiny synthesized sound kit: no audio files, no network, one mute switch.
let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + at;
  osc.type = type; osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.001, start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(start); osc.stop(start + dur + 0.02);
}

const sfx = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; return muted; },
  found(combo) {
    const base = 620 + Math.min(combo, 6) * 70;
    tone(base, 0, 0.16, 'triangle', 0.2);
    tone(base * 1.5, 0.07, 0.22, 'triangle', 0.18);
  },
  wrong() { tone(160, 0, 0.2, 'sawtooth', 0.08); tone(118, 0.05, 0.24, 'sawtooth', 0.07); },
  hint() { tone(880, 0, 0.12, 'sine', 0.12); tone(1174, 0.09, 0.16, 'sine', 0.12); },
  tick() { tone(1046, 0, 0.05, 'square', 0.045); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle', 0.18)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.32, 'triangle', 0.14)); },
};
