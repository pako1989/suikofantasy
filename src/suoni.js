// I rumori dei luoghi: acqua, pioggia, vento, fuoco che restano sotto la musica, e ogni tanto un uccello, un grillo, una goccia.
// Si sentono di più quando si è vicini. Nessun file: un solo rumore filtrato che gira, leggero anche per un telefono.
import { T, clamp } from './util.js';
import { ac, hiss, osc, pluck, tom, I } from './synth.js';
// f e q: tono del filtro. lf: ogni quanto respira, in Hz. am: quanto cambia di volume. sw: quanto si sposta il tono
const STRATI = {
  acqua: { t: 'bandpass', f: 760, q: .45, v: .17, lf: .23, am: .22, sw: 140 }, cascata: { t: 'bandpass', f: 1250, q: .35, v: .17, lf: .4, am: .08, sw: 90 },
  pioggia: { t: 'bandpass', f: 3000, q: .3, v: .12, lf: .13, am: .18, sw: 500 }, vento: { t: 'bandpass', f: 460, q: 1.5, v: .3, lf: .09, am: .5, sw: 190 }, fuoco: { t: 'lowpass', f: 420, q: .5, v: .22, lf: 1.7, am: .3, sw: 80 },
};
const vivi = {}; let uscita = null, rumore = null, prima = 0, verso = {};
const FUOCHI = /^(falo|camino|caldaia|stufa|bracere|forno|fornace|focolare)/, CADE = /^(cascata|fontana|mulino)/, CHIUSI = /interno|marmo|cella|ferro|avorio|roccia|rovina/;
export const nodo = bus => { uscita = bus; };
function strato(k) {
  if (vivi[k]) return vivi[k]; const p = STRATI[k]; if (!rumore) { const n = ac.sampleRate * 5 | 0, b = rumore = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c), m = ac.sampleRate * .4 | 0; for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; for (let i = 0; i < m; i++) { const q = i / m; d[n - m + i] = d[n - m + i] * Math.sqrt(1 - q) + d[i] * Math.sqrt(q); } } }
  const s = ac.createBufferSource(), l = ac.createBiquadFilter(), a = ac.createGain(), g = ac.createGain(), o = ac.createOscillator(), oa = ac.createGain(), of = ac.createGain(); s.buffer = rumore; s.loop = true; s.loopStart = .4; s.loopEnd = 5; l.type = p.t; l.frequency.value = p.f; l.Q.value = p.q; a.gain.value = 1 - p.am; g.gain.value = 0;
  o.frequency.value = p.lf; oa.gain.value = p.am; of.gain.value = p.sw; o.connect(oa).connect(a.gain); o.connect(of).connect(l.frequency); s.connect(l).connect(a).connect(g).connect(uscita); s.start(0, Math.random() * 4); o.start(); return vivi[k] = { s, o, g, v: 0, zitto: 0 };
}
// Quanto deve sentirsi ogni strato nel punto che la camera guarda
export function ascolta(W) {
  const st = W.stage, e = st.env, tema = st.def.theme, dentro = CHIUSI.test(tema), x = W.cam.x, y = W.cam.y, V = {}, su = (k, v) => { V[k] = Math.max(V[k] || 0, v); }, vicino = (px, py, r) => clamp(1 - Math.hypot(px - x, (py - y) * 1.15) / (r * T)) ** 1.2;
  let acqua = 0, d = 99; const cx = x / T | 0, cy = y / T | 0; for (let j = -8; j <= 8; j++) { const r = st.rows[cy + j]; if (r) for (let i = -9; i <= 9; i++) if (r[cx + i] === '~') { acqua++; d = Math.min(d, Math.hypot(i, j * 1.15)); } } if (acqua > 3) su('acqua', clamp(1 - d / 9) ** 1.2 * (tema === 'rovina' ? .5 : 1) * Math.min(1, .5 + acqua / 60));
  for (const p of st.props) if (p.o.burn || FUOCHI.test(p.k) && p.k !== 'falo0') su('fuoco', vicino(p.x, p.y, p.o.burn ? 9 : 6)); else if (CADE.test(p.k)) su('cascata', vicino(p.x, p.y, p.k === 'cascata' ? 10 : 6) * (p.k === 'cascata' ? 1 : .45)); for (const f of st.fires) su('fuoco', vicino(f[0], f[1], 8));
  if (/^pioggia/.test(e.parts)) su('pioggia', dentro ? .5 : 1); if (e.parts === 'bufera') su('vento', 1); else if (!dentro) su('vento', { neve: .5, cielo: .62, terra: .1, forte: .16, bianca: .3, citta: .14 }[tema] || 0); else if (e.parts === 'neve') su('vento', .22); if (st.corre) su('vento', .4);
  verso = { uccelli: !dentro && /foglie|polline/.test(e.parts || '') && tema !== 'cielo' && !(V.pioggia || V.fuoco > .5), grilli: !dentro && e.parts === 'lucciole', vetri: tema === 'vetro', gocce: /roccia|rovina/.test(tema) && !(V.fuoco > .5), scoppi: V.fuoco || 0, rotaie: st.corre || 0 };
  return V;
}
const voci = {
  uccelli: t => { const f = 2100 + Math.random() * 1300, n = 2 + Math.random() * 4 | 0, su = Math.random() < .5; for (let i = 0; i < n; i++) { const a = t + i * (.09 + Math.random() * .05), g = ac.createGain(); pluck(g, a, .025 + Math.random() * .025, .022, .03); g.connect(uscita); const o = osc('sine', f, a, .16, g); o.frequency.setValueAtTime(f * (su ? .86 : 1.14), a); o.frequency.exponentialRampToValueAtTime(f * (su ? 1.16 : .84), a + .07); } return 2.5 + Math.random() * 6; },
  grilli: t => { const f = 3500 + Math.random() * 350; for (let i = 0; i < 4; i++) { const g = ac.createGain(); pluck(g, t + i * .045, .024, .008, .012); g.connect(uscita); osc('triangle', f, t + i * .045, .06, g); } return .6 + Math.random() * 1.6; },
  gocce: t => { const f = 900 + Math.random() * 700, g = ac.createGain(); pluck(g, t, .03 + Math.random() * .02, .03); g.connect(uscita); const o = osc('sine', f, t, .3, g); o.frequency.setValueAtTime(f * .8, t); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + .05); return 1.6 + Math.random() * 5; },
  vetri: t => { for (let i = 0, n = 1 + Math.random() * 4 | 0; i < n; i++) { const g = ac.createGain(), a = t + Math.random() * .7; pluck(g, a, .024, .16); g.connect(uscita); osc('sine', [1568, 1760, 2093, 2349, 2637][Math.random() * 5 | 0], a, .9, g); } return .9 + Math.random() * 2.6; },
  scoppi: (t, v) => { for (let i = 0, n = 1 + Math.random() * 3 | 0; i < n; i++) hiss(t + Math.random() * .25, .012 + Math.random() * .03, v * (.25 + Math.random() * .4), 1300 + Math.random() * 2200, uscita, 'bandpass', 2); return .12 + Math.random() * .5; },
  rotaie: (t, v) => { for (const d of [0, .13]) { tom(t + d, .2 * Math.min(1, v), uscita, 95); hiss(t + d, .06, .07 * Math.min(1, v), 900, uscita); } return .95 / clamp(v, .35, 1.4); },
};
const attesa = {};
// Da chiamare a ogni passo del gioco: ricalcola due volte al secondo e sfuma da un luogo all'altro
export function ambiente(W, quanto, dt) {
  if (!ac || !uscita || ac.state !== 'running') return; const t = ac.currentTime;
  if (t - prima > .45 || t < prima) { prima = t; const V = W && quanto ? ascolta(W) : {}; if (!W || !quanto) verso = {}; for (const k in STRATI) { const v = (V[k] || 0) * quanto * STRATI[k].v; if (v < .002 && !vivi[k]) continue; const s = strato(k); if (Math.abs(s.v - v) > .001) { s.v = v; s.g.gain.cancelScheduledValues(t); s.g.gain.setTargetAtTime(v, t, .5); } if (v) s.zitto = 0; else if (++s.zitto > 12) { s.s.stop(); s.o.stop(); s.g.disconnect(); delete vivi[k]; } } }
  for (const k in voci) { if (!verso[k]) { attesa[k] = undefined; continue; } attesa[k] = (attesa[k] ?? .3 + Math.random() * 2) - dt; if (attesa[k] <= 0) attesa[k] = voci[k](t + .02, verso[k] * quanto); }
}
// Il passo cambia col terreno sotto i piedi: [tono, filtro, durata, forza, tonfo]
const SUOLO = { erba: [1500, 1, .055, .09, 0], terra: [700, .8, .05, .10, 0], legno: [420, 2.2, .045, .20, 150], pietra: [1050, 1.6, .035, .14, 0], neve: [2300, .9, .1, .12, 0], tappeto: [360, .7, .05, .10, 0], ferro: [1750, 6, .06, .24, 0], vetro: [3200, 7, .07, .18, 0] };
const sotto = (c, tema) => c === 'n' ? 'neve' : c === 'R' ? 'tappeto' : 'wb'.includes(c) ? 'legno' : tema === 'cielo' ? 'legno' : tema === 'ferro' ? 'ferro' : tema === 'vetro' ? 'vetro' : 'rqkmuiS:'.includes(c) || /marmo|cella|avorio/.test(tema) ? 'pietra' : /roccia|rovina|interno/.test(tema) || ',s^'.includes(c) ? 'terra' : tema === 'neve' ? 'neve' : 'erba';
let ultimo = 0; export const suolo = (st, x, y) => sotto(st.rows[y / T | 0]?.[x / T | 0] || '.', st.def.theme);
export function passo(st, x, y, v = 1) {
  if (!ac || !uscita || ac.state !== 'running') return; const t = ac.currentTime + .005; if (t - ultimo < .11) return; ultimo = t; const [f, q, d, g, b] = SUOLO[suolo(st, x, y)], r = .88 + Math.random() * .24;
  hiss(t, d, g * v, f * r, uscita, 'bandpass', q); hiss(t + d * .7, d * .8, g * v * .45, f * r * 1.25, uscita, 'bandpass', q); if (b) tom(t, .032 * v, uscita, b * r);
}
// I suoni che il racconto nomina
const scoppio = (t, d, n, f, v, B) => { for (let i = 0; i < n; i++) { const k = Math.random() ** 1.3; hiss(t + k * d, .02 + Math.random() * .03, v * (1 - k * .7) * (.4 + Math.random() * .6), f * (.7 + Math.random() * .7), B, 'bandpass', 1.1); } };
const trillo = (f, a, d, v, B, vib = 0) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, a); g.gain.linearRampToValueAtTime(v, a + .03); g.gain.setValueAtTime(v, a + d - .06); g.gain.linearRampToValueAtTime(.0001, a + d); g.connect(B); const o = osc('triangle', f, a, d + .02, g); if (vib) { const l = ac.createOscillator(), h = ac.createGain(); l.frequency.value = vib; h.gain.value = f * .05; l.connect(h).connect(o.frequency); l.start(a); l.stop(a + d); } return o; };
export const RACCONTO = {
  tuono: (t, B) => { const l = hiss(t, 2.6, .9, 420, B, 'lowpass'); l.frequency.exponentialRampToValueAtTime(130, t + 2); hiss(t, .18, .3, 1500, B); for (const [d, v] of [[.3, .7], [.75, .5], [1.2, .3]]) tom(t + d, v, B, 52); },
  corno: (t, B) => { I.corno(196, t, .5, .45, B); I.corno(294, t + .5, 1.3, .5, B); }, schiera: (t, B) => { RACCONTO.corno(t, B); for (let i = 0; i < 12; i++) tom(t + 1.9 + i * .24, i % 4 ? .5 : .95, B, i % 4 ? 88 : 66); },
  applausi: (t, B) => scoppio(t, 2.4, 110, 1500, .75, B), fischio: (t, B) => { for (const f of [587, 740, 880]) { trillo(f, t, .35, .06, B); trillo(f, t + .5, 1.3, .07, B); } hiss(t, .3, .08, 2600, B, 'highpass'); hiss(t + .5, 1.2, .1, 2600, B, 'highpass'); },
  fischietto: (t, B) => { trillo(2350, t, .3, .07, B, 34); trillo(2350, t + .42, .55, .07, B, 34); }, scricchiolio: (t, B) => { for (let i = 0; i < 9; i++) hiss(t + i * .035 + Math.random() * .015, .03, 1.6, 520 + i * 45 + Math.random() * 60, B, 'bandpass', 9); }, bussa: (t, B) => { for (const d of [0, .2, .4]) { tom(t + d, .45, B, 170); hiss(t + d, .03, .2, 900, B); } },
  ulula: (t, B) => { const o = trillo(390, t, 1.9, .07, B); o.frequency.setValueAtTime(330, t); o.frequency.linearRampToValueAtTime(560, t + .5); o.frequency.setValueAtTime(560, t + 1.1); o.frequency.linearRampToValueAtTime(400, t + 1.9); }, vetro: (t, B) => { hiss(t, .12, .3, 4200, B, 'highpass'); for (let i = 0; i < 12; i++) { const g = ac.createGain(), a = t + Math.random() * .5; pluck(g, a, .035, .07); g.connect(B); osc('sine', 2000 + Math.random() * 2600, a, .6, g); } }, crollo: (t, B) => { hiss(t, 1.8, .8, 260, B, 'lowpass'); scoppio(t + .1, 1.6, 26, 420, .5, B); for (const d of [0, .22, .5, .9]) tom(t + d, .9 - d * .6, B, 60 - d * 10); },
  violino: (t, B) => [[587, .3], [659, .3], [698, .6], [587, .3], [880, .9]].reduce((a, [f, d]) => { I.archi(f, a, d, 1, B); return a + d; }, t), organetto: (t, B) => [523, 659, 784, 1047, 784, 659].forEach((f, i) => { trillo(f, t + i * .2, .19, .045, B, 5); trillo(f / 2, t + i * .2, .19, .03, B); }),
};
// Gli strati che stanno suonando adesso
export const accesi = () => Object.keys(vivi);
