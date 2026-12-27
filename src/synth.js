// Sintetizzatore WebAudio: strumenti, batteria e lettura degli spartiti. Lo usano gli effetti dal vivo e tools/musica.cjs,
// che trasforma ogni spartito in un file audio.
import { TRACKS } from './data/music.js';
const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }; const midi = s => { const m = /^([A-G])(#|b)?(\d)$/.exec(s); return N[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12; }; const hz = m => 440 * 2 ** ((m - 69) / 12);
const chord = c => { const m = /^([A-G])(#|b)?(m|maj)?$/.exec(c), r = N[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); return m[3] === 'm' ? [r, r + 3, r + 7] : m[3] === 'maj' ? [r, r + 4, r + 7, r + 11] : [r, r + 4, r + 7]; };
const parse = s => { const o = []; let t = 0; for (const k of s.split(/[\s|]+/)) { if (!k) continue; const [n, d] = k.split(':'); if (n !== '-') o.push([t, midi(n), +d]); t += +d; } return { ev: o, len: t }; };
export function compile(id) { const t = TRACKS[id], m = parse(t.mel), ch = t.ch.split(' ').map(chord); return { ...t, id, ch, mel: m, bars: ch.length }; }
export let ac; let noiseB, pulse;
export const pluck = (g, t, v, r, hold = .01) => { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.setTargetAtTime(.0001, t + .004 + hold, r); };
const env = (g, t, a, v, d, r) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.setTargetAtTime(v * .7, t + a, d * .5 + .05); g.gain.setTargetAtTime(.0001, t + d, r); };
export function osc(type, f, t, d, out, det = 0) { const o = ac.createOscillator(); if (type === 'pulse') o.setPeriodicWave(pulse); else o.type = type; o.frequency.value = f; o.detune.value = det; o.connect(out); o.start(t); o.stop(t + d); return o; }
const vib = (o, t, d, amt = 5) => { const l = ac.createOscillator(), g = ac.createGain(); l.frequency.value = 5.2; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amt, t + Math.min(.5, d)); l.connect(g).connect(o.detune); l.start(t); l.stop(t + d + .4); };
export const I = {
  lead(f, t, d, v, B) { const g = ac.createGain(), l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 2600; env(g, t, .014, v * .16, d * .92, .05); g.connect(l).connect(B); const o = osc('pulse', f, t, d + .3, g); vib(o, t, d, 7); osc('triangle', f / 2, t, d + .3, g); },
  flauto(f, t, d, v, B) { const g = ac.createGain(); env(g, t, .045, v * .26, d * .92, .09); g.connect(B); const o = osc('triangle', f, t, d + .5, g); vib(o, t, d, 9); const h = ac.createGain(); h.gain.value = .22; h.connect(g); osc('sine', f * 2, t, d + .5, h); hiss(t, .06, v * .012, 3000, B); },
  archi(f, t, d, v, B) { const g = ac.createGain(), l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(900, t); l.frequency.linearRampToValueAtTime(2100, t + .25); env(g, t, .08, v * .1, d * .95, .14); g.connect(l).connect(B); for (const x of [-7, 0, 8]) vib(osc('sawtooth', f, t, d + .7, g, x), t, d, 6); },
  corno(f, t, d, v, B) { const g = ac.createGain(), l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(400, t); l.frequency.linearRampToValueAtTime(1500, t + .09); l.Q.value = 1; env(g, t, .035, v * .17, d * .9, .08); g.connect(l).connect(B); osc('sawtooth', f, t, d + .4, g, -4); osc('sawtooth', f, t, d + .4, g, 5); osc('triangle', f, t, d + .4, g); },
  campana(f, t, d, v, B) { for (const [k, a, r] of [[1, .2, 1], [2.76, .07, .5], [5.4, .03, .25], [.5, .06, 1.3]]) { const g = ac.createGain(); pluck(g, t, v * a, r * .8, 0); g.connect(B); osc('sine', f * k, t, r * 4, g); } },
  arpa(f, t, d, v, B) { const g = ac.createGain(); pluck(g, t, v * .16, .3); g.connect(B); osc('triangle', f, t, 1.5, g); const h = ac.createGain(); pluck(h, t, v * .05, .08, 0); h.connect(B); osc('sine', f * 3, t, .5, h); },
  pizz(f, t, d, v, B) { const g = ac.createGain(); pluck(g, t, v * .17, .07); g.connect(B); osc('triangle', f, t, .5, g); osc('pulse', f, t, .06, g); },
  chip(f, t, d, v, B) { const g = ac.createGain(); pluck(g, t, v * .06, .05, .02); g.connect(B); osc('pulse', f, t, .3, g); },
  basso(f, t, d, v, B) { const g = ac.createGain(), l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 620; env(g, t, .008, v * .34, d * .85, .04); g.connect(l).connect(B); osc('triangle', f, t, d + .3, g); const h = ac.createGain(); h.gain.value = .5; h.connect(g); osc('triangle', f * 2, t, d + .3, h); },
};
export function hiss(t, d, v, f, B, type = 'bandpass', q = .8) { const s = ac.createBufferSource(), g = ac.createGain(), l = ac.createBiquadFilter(); s.buffer = noiseB; s.loop = true; l.type = type; l.frequency.value = f; l.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(l).connect(g).connect(B); s.start(t, Math.random()); s.stop(t + d + .02); return l; }
export const kick = (t, v, B) => { const g = ac.createGain(); g.gain.setValueAtTime(v * .6, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); g.connect(B); const o = osc('sine', 130, t, .25, g); o.frequency.exponentialRampToValueAtTime(62, t + .12); }, snare = (t, v, B) => { hiss(t, .16, v * .28, 2200, B, 'highpass'); const g = ac.createGain(); g.gain.setValueAtTime(v * .2, t); g.gain.exponentialRampToValueAtTime(.001, t + .09); g.connect(B); osc('triangle', 190, t, .1, g); }, hat = (t, v, B) => hiss(t, .04, v * .12, 8200, B, 'highpass'), tom = (t, v, B, f = 90) => { const g = ac.createGain(); g.gain.setValueAtTime(v * .55, t); g.gain.exponentialRampToValueAtTime(.001, t + .34); g.connect(B); const o = osc('sine', f * 1.5, t, .36, g); o.frequency.exponentialRampToValueAtTime(f * .7, t + .25); hiss(t, .05, v * .08, 900, B); }, wood = (t, v, B) => { const g = ac.createGain(); g.gain.setValueAtTime(v * .16, t); g.gain.exponentialRampToValueAtTime(.001, t + .06); g.connect(B); osc('sine', 820, t, .07, g); };
// Batteria: passo s da 0 a 15 nella battuta b
const DR = {
  valzer: (s, b, t, B) => { if (s === 0) kick(t, .45, B); else if (s % 4 === 0) hat(t, .6, B); }, giostra: (s, b, t, B) => { if (s === 0 || (b % 2 && s === 10)) kick(t, .9, B); if (s === 4 || s === 8) snare(t, s === 4 ? .7 : .45, B); if (s % 2 === 0) hat(t, s % 4 ? .8 : .4, B); if (b % 8 === 7 && s > 5) tom(t, .8, B, 150 - (s - 6) * 14); },
  marcia: (s, b, t, B) => { if (s % 8 === 0) kick(t, .8, B); if ([4, 7, 10, 12, 14].includes(s)) snare(t, s === 4 || s === 12 ? .7 : .28, B); }, legno: (s, b, t, B) => { if (s === 0) tom(t, .4, B, 70); if (s === 6 || s === 12 || (b % 2 && s === 14)) wood(t, .9, B); }, folk: (s, b, t, B) => { if (s === 0 || s === 8) kick(t, .6, B); if (s % 8 === 4) snare(t, .3, B); if (s % 4 === 2) hat(t, .7, B); if (s === 14) wood(t, .7, B); }, picconi: (s, b, t, B) => { if (s === 0) kick(t, .5, B); if (s === 8 && b % 2 === 0) hiss(t, .3, .06, 5200, B, 'bandpass', 14); if (s === 11 && b % 4 === 1) hiss(t, .3, .04, 6400, B, 'bandpass', 14); }, cuore: (s, b, t, B) => { if (s === 0) kick(t, .5, B); if (s === 3) kick(t, .3, B); },
  rock: (s, b, t, B) => { if ([0, 6, 8, 11].includes(s)) kick(t, .9, B); if (s === 4 || s === 12) snare(t, .9, B); if (s % 2 === 0) hat(t, s % 4 ? .9 : .5, B); if (b % 8 === 7 && s > 11) tom(t, .8, B, 150 - (s - 12) * 20); }, doppia: (s, b, t, B) => { if (s % 4 === 0 || s % 8 === 3 || s === 14) kick(t, .85, B); if (s === 4 || s === 12) snare(t, 1, B); hat(t, s % 2 ? .4 : .8, B); if (b % 4 === 3 && s > 11) tom(t, .9, B, 170 - (s - 12) * 25); }, tamburi: (s, b, t, B) => { if ([0, 3, 6, 8, 11].includes(s)) tom(t, s % 8 ? .6 : 1, B, s % 8 ? 95 : 62); if (s === 12 || s === 14) snare(t, .45, B); if (b % 4 === 3 && s > 8) snare(t, .2 + (s - 8) * .06, B); },
};
function step(c, i, t) {
  const da = c.parti?.findLast(p => Math.floor(i / (c.m || 16)) >= p[0]); if (da) c = { ...c, ...da[1] };
  const s16 = 60 / c.bpm / 4, M = c.m || 16, s = i % M, b = Math.floor(i / M) % c.bars, ch = c.ch[b], B = c.out, root = 36 + ((ch[0] + 12) % 12 + (ch[0] % 12 > 7 ? -12 : 0)), e = i % (c.mel.len * 2);
  if (s % 2 === 0) for (const [t0, n, d] of c.at[e / 2] || []) I[c.lead](hz(n), t, d * s16 * 2, .95, B);
  if (c.pad && s === 0) for (const n of ch) { const g = ac.createGain(), l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 1100; env(g, t, s16 * 3, .028, s16 * 15, .3); g.connect(l).connect(B); osc('sawtooth', hz(n % 12 + 60), t, s16 * 20, g, -6); osc('sawtooth', hz(n % 12 + 60), t, s16 * 20, g, 7); }
  const bn = (n, d, v = .8) => I.basso(hz(n), t, d * s16, v, B); const st = c.bass;
  if (st === 'lungo' && s === 0) bn(root, 15, .55); if (st === 'valzer') { if (s === 0) bn(root, 4, .7); else if (s % 4 === 0) for (const n of ch) I.pizz(hz(n % 12 + 60), t, 0, .42, B); } if (st === 'dolce' && (s === 0 || s === 8 || s === 14)) bn(s === 8 ? root + 7 : root, s === 14 ? 2 : 6, .5); if (st === 'marcia' && s % 4 === 0) bn(s % 8 ? root + 7 : root, 3, .7); if (st === 'salti' && s % 4 === 0) bn([root, root + 7, root + 12, root + 7][s / 4], 2.4, .6); if (st === 'goccia' && [0, 7, 10].includes(s)) bn(s === 7 ? root + 12 : root, 3, .5); if (st === 'corsa' && s % 2 === 0) bn(s === 6 || s === 14 ? root + 12 : s === 12 ? root + 7 : root, 1.7, .7);
  const an = k => ch[k % ch.length] % 12 + 60 + 12 * Math.floor(k / ch.length); const a = c.arp;
  if (a === 'arpa' && s % 2 === 0) I.arpa(hz(an([0, 1, 2, 3, 4, 3, 2, 1][s / 2])), t, 0, .5, B); if (a === 'lento' && s % 4 === 0) I.arpa(hz(an([0, 2, 4, 1][s / 4]) + 12), t, 0, .4, B); if (a === 'pizz' && s % 4 === 2) { I.pizz(hz(an(1)), t, 0, .5, B); I.pizz(hz(an(2)), t, 0, .5, B); } if (a === 'chip') I.chip(hz(an([0, 1, 2, 3][s % 4]) + 12), t, 0, .5, B); if (a === 'cristallo' && [0, 3, 6, 10].includes(s)) I.campana(hz(an([0, 2, 1, 3][[0, 3, 6, 10].indexOf(s)]) + 12), t, 0, .18, B);
  if (c.dr) DR[c.dr](s, b, t, B); if (c.bell && s === 0 && b % c.bell === 0) I.campana(hz(root + 24), t, 0, .8, B);
}
// Collega un contesto (dal vivo o fuori linea) ai suoi strumenti: onda a impulsi, rumore, riverbero, uscita
const kits = new WeakMap();
function kit(c) {
  let k = kits.get(c); if (k) return k; const len = c.sampleRate * 2, noise = c.createBuffer(1, len, c.sampleRate), d = noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  // poche armoniche e smussate: il timbro resta "a 16 bit" senza stridere nelle casse piccole
  const re = new Float32Array(16), im = new Float32Array(16); for (let n = 1; n < 16; n++) im[n] = Math.sin(n * Math.PI * .25) * 2 / (n * Math.PI) * Math.exp(-n * .09);
  const ir = c.createBuffer(2, Math.floor(c.sampleRate * 1.6), c.sampleRate); for (let k2 = 0; k2 < 2; k2++) { const q = ir.getChannelData(k2); let y = 0; for (let i = 0; i < q.length; i++) { y += ((Math.random() * 2 - 1) - y) * .35; q[i] = y * Math.min(1, i / 200) * (1 - i / q.length) ** 2.6; } }
  k = { noise, pulse: c.createPeriodicWave(re, im), ir }; kits.set(c, k); return k;
}
export function enter(c) { ac = c; const k = kit(c); noiseB = k.noise; pulse = k.pulse; return k; }
export function reverb(c, k, amt) { const rv = c.createConvolver(), g = c.createGain(); rv.buffer = k.ir; g.gain.value = amt; rv.connect(g); return { in: rv, out: g }; }
// Le casse dei telefoni non riproducono i bassi profondi e li trasformano in ronzio: si tolgono, e si ammorbidiscono gli acuti
export function speaker(c) { const h = c.createBiquadFilter(), h2 = c.createBiquadFilter(), s = c.createBiquadFilter(); h.type = h2.type = 'highpass'; h.frequency.value = 120; h2.frequency.value = 85; s.type = 'highshelf'; s.frequency.value = 4200; s.gain.value = -5; h.connect(h2).connect(s); return { in: h, out: s }; }
// Suona uno spartito fuori linea, a blocchi di quattro battute sommati fra loro. In un brano che si ripete la coda
// delle ultime note rientra all'inizio, quindi la ripetizione non ha stacchi.
export async function bake(id, rate = 44100) {
  const c = compile(id), at = {}; for (const e of c.mel.ev) (at[e[0]] ||= []).push(e); const s16 = 60 / c.bpm / 4, n = c.bars * (c.m || 16), body = Math.round(n * s16 * rate), len = c.once ? body + 2 * rate : body, sum = [new Float32Array(len), new Float32Array(len)];
  for (let a = 0; a < n; a += 64) {
    const z = Math.min(64, n - a), off = new OfflineAudioContext(2, Math.ceil((z * s16 + 5) * rate), rate), k = enter(off), out = off.createGain(), sp = speaker(off), rv = reverb(off, k, .5), from = Math.round(a * s16 * rate);
    out.connect(sp.in); sp.out.connect(off.destination); sp.out.connect(rv.in); rv.out.connect(off.destination); for (let i = 0; i < z; i++) step({ ...c, at, out }, a + i, i * s16 + .002);
    const b = await off.startRendering(); for (let h = 0; h < 2; h++) { const d = b.getChannelData(h); for (let i = 0; i < d.length; i++) { const p = from + i; if (p < len) sum[h][p] += d[i]; else if (!c.once) sum[h][p % len] += d[i]; } }
  }
  let pk = 0, e = 0; for (const o of sum) for (const v of o) { e += v * v; pk = Math.max(pk, Math.abs(v)); } const g = Math.min(.1 / Math.sqrt(e / len / 2), .55 / pk); for (const o of sum) for (let i = 0; i < len; i++) o[i] *= g; if (c.once) for (const o of sum) for (let i = 0; i < rate; i++) o[len - 1 - i] *= i / rate;
  return { ch: sum, sec: len / rate };
}
