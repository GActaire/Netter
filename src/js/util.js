/* ============ util.js — petits outils partagés ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function shuffle(a, rnd = Math.random) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
function hashStr(str) {
  let h = 2166136261;
  for (const ch of String(str)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return Math.abs(h) || 1;
}
function pick(arr, rnd = Math.random) { return arr[Math.floor(rnd() * arr.length)]; }

/* ---------- Sauvegarde locale (try/catch : peut être indisponible) ---------- */
const SAVE_KEY = 'netter.save.v1';
const Save = {
  data: null,
  defaults() {
    return {
      v: 1, nom: '', xp: 0, gardes: 0, cas: {}, fiches: {}, quiz: {}, regles: {},
      reglages: { son: true, vitesse: 1 },
      stats: { notesOk: 0, notesTot: 0, consOk: 0, consTot: 0, urgOk: 0, urgTot: 0, patients: 0, sommeNotes: 0 },
      tuto: false,
      libre: { best: 0, bestNuits: 0, parties: 0, patients: 0, dxOk: 0, vus: {}, run: null },
    };
  },
  load(fallback) {
    let d = null;
    try { const raw = localStorage.getItem(SAVE_KEY); if (raw) d = JSON.parse(raw); } catch (e) { d = null; }
    if (!d && fallback && fallback.v) d = fallback;
    const base = this.defaults();
    d = d && typeof d === 'object' ? d : {};
    this.data = Object.assign(base, d);
    this.data.reglages = Object.assign(base.reglages, (d && d.reglages) || {});
    this.data.stats = Object.assign(this.defaults().stats, (d && d.stats) || {});
    ['cas', 'fiches', 'quiz', 'regles'].forEach((k) => { if (!this.data[k] || typeof this.data[k] !== 'object') this.data[k] = {}; });
    this.data.libre = Object.assign(this.defaults().libre, (d && d.libre && typeof d.libre === 'object') ? d.libre : {});
    if (!this.data.libre.vus || typeof this.data.libre.vus !== 'object') this.data.libre.vus = {};
    return this.data;
  },
  write() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(this.data)); } catch (e) { /* stockage indisponible */ } },
  reset() { this.data = this.defaults(); this.write(); },
};

/* ---------- Sons synthétisés (Web Audio, aucun fichier) ---------- */
const Sfx = {
  ctx: null,
  on() { return !Save.data || Save.data.reglages.son !== false; },
  init() {
    if (this.ctx) return;
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; }
  },
  noise(dur) {
    const c = this.ctx, n = Math.max(1, Math.floor(c.sampleRate * dur));
    const b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(); s.buffer = b; return s;
  },
  tone(type, f0, f1, t, dur, vol) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
  },
  play(name) {
    if (!this.on()) return;
    this.init();
    const c = this.ctx; if (!c) return;
    try {
      if (c.state === 'suspended') c.resume().catch(() => {});
      const t = c.currentTime + 0.01;
      if (name === 'stamp') {
        const n = this.noise(0.16), f = c.createBiquadFilter(), g = c.createGain();
        f.type = 'lowpass'; f.frequency.value = 700; n.connect(f); f.connect(g); g.connect(c.destination);
        g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16); n.start(t); n.stop(t + 0.18);
        this.tone('sine', 120, 45, t, 0.2, 0.6);
      } else if (name === 'paper') {
        const n = this.noise(0.24), f = c.createBiquadFilter(), g = c.createGain();
        f.type = 'bandpass'; f.frequency.setValueAtTime(1600, t); f.frequency.linearRampToValueAtTime(3600, t + 0.2); f.Q.value = 0.7;
        n.connect(f); f.connect(g); g.connect(c.destination);
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.09, t + 0.05); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        n.start(t); n.stop(t + 0.25);
      } else if (name === 'pen') {
        for (let i = 0; i < 3; i++) {
          const n = this.noise(0.03), f = c.createBiquadFilter(), g = c.createGain(), ti = t + i * 0.05;
          f.type = 'highpass'; f.frequency.value = 3000; n.connect(f); f.connect(g); g.connect(c.destination);
          g.gain.setValueAtTime(0.05, ti); g.gain.exponentialRampToValueAtTime(0.001, ti + 0.03); n.start(ti); n.stop(ti + 0.04);
        }
      } else if (name === 'ok') {
        this.tone('sine', 660, 0, t, 0.18, 0.12); this.tone('sine', 990, 0, t + 0.09, 0.28, 0.1);
      } else if (name === 'ko') {
        this.tone('triangle', 190, 150, t, 0.26, 0.14);
      } else if (name === 'bell') {
        this.tone('triangle', 1320, 0, t, 0.9, 0.12); this.tone('sine', 2640, 0, t, 0.6, 0.04);
      } else if (name === 'tick') {
        this.tone('square', 1800, 0, t, 0.02, 0.03);
      } else if (name === 'alarm') {
        this.tone('square', 880, 0, t, 0.12, 0.05); this.tone('square', 660, 0, t + 0.14, 0.12, 0.05); this.tone('square', 880, 0, t + 0.28, 0.14, 0.05);
      }
    } catch (e) { /* son ignoré */ }
  },
};
function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* rien */ } }
