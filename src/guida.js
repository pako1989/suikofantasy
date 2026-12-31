// La guida: si tocca il riquadro dell'obiettivo (o il tasto V) e una fila di luci mostra la strada, per pochi secondi. 
// Dove porta ogni obiettivo sta in src/data/guida.js (storia principale) e guida2.js (storie a parte). Qui si sceglie il prossimo passaggio, si cerca il cammino e si accendono le luci.
import { MAPS } from './data/maps.js';
import { GUIDA, SCALI, PASSAGGI } from './data/guida.js';
import { GUIDE, PASSI2 } from './data/guida2.js';
import { S, opts, saveOpts } from './state.js';
import { T } from './util.js';
import { ui, el, auto } from './ui.js';
import { Audio } from './audio.js';
const F = k => !!S.flags[k], vale = need => !need || (need[0] === '!' ? !F(need.slice(1)) : F(need));
const cerca = o => (GUIDE[S.storia] || []).find(([k]) => typeof k === 'string' ? o.startsWith(k) : k.test(o))?.[1];
export const voce = W => { const q = S.obj && (S.storia ? cerca(S.obj) : GUIDA[S.obj]); return (typeof q === 'function' ? q(W.map) : q) || null; };
const punto = (x, y) => [(x + .5) * T, (y + .8) * T];
// I passaggi aperti da una mappa: [dove porta, punto in cui andare]
const passi = m => {
  const d = MAPS[m], L = []; if (!d) return L; if (!S.storia && m === 'vetraia' && F('vertice') && !F('fronte')) return L; /* la notte dell'accampamento non si va via */
  for (const e of d.exits || []) if (vale(e.need)) L.push([e.to, [(e.x + e.w / 2) * T, (e.y + e.h / 2) * T]]); for (const o of d.doors || []) if (o.to || S.storia && MAPS[o.act]) L.push([o.to || o.act, [o.x * T + 12, (o.y + 1) * T + 10]]);
  for (const [a, b, q, f] of S.storia ? PASSI2 : PASSAGGI) if (a === m && vale(f)) L.push([b, typeof q === 'string' ? q : punto(...q)]);
  if (S.storia) return L; if (m === 'aeronave') for (const k in SCALI) { if (F(SCALI[k]) && (k !== 'specchi' || !F('fine3'))) L.push([k, 'timone']); } else if (F(SCALI[m]) && m !== 'specchi') L.push(['aeronave', 'scaletta']);
  return L;
};
// Il primo passaggio della strada più breve fra due mappe
export const verso = (da, a) => { const visti = new Set([da]); let L = passi(da).map(p => [p[0], p]); while (L.length) { const N = []; for (const [m, primo] of L) { if (m === a) return primo; if (visti.has(m)) continue; visti.add(m); for (const p of passi(m)) N.push([p[0], primo]); } L = N; } return null; };
const cosa = (W, id) => W.ents.find(e => e.id === id && !e.fol && !e.hidden) || W.stage.props.find(p => p.o?.id === id) || W.stage.props.find(p => p.k === id);
// Dove andare adesso, su questa mappa: { x, y, nome } oppure null se non si sa
export function meta(W, v = voce(W)) {
  if (!v) return null; const [m, a, b] = v, trova = q => { if (typeof q !== 'string') return q; const e = cosa(W, q); return e ? [e.x, e.y] : null; };
  if (m !== W.map) { const p = verso(W.map, m), q = p && trova(p[1]); return q && { x: q[0], y: q[1], nome: p[1] === 'timone' ? 'Al timone, poi: ' + MAPS[m].name : p[1] === 'scaletta' ? 'A bordo della Malanotte' : MAPS[p[0]].name, via: 1 }; }
  if (a === undefined) return null; const q = trova(typeof a === 'string' ? a : punto(a, b)); return q && { x: q[0], y: q[1], nome: '' };
}
// Il cammino a piedi, in punti distanti mezza casella. Chi passeggia non conta: contano muri e arredi
export function cammino(W, tx, ty, vicino = 30, h = W.hero) {
  const st = W.stage, q = 12, nx = Math.ceil(st.w * T / q) + 1, key = (a, b) => b * nx + a, prova = (x, y) => ![[-6, -4], [6, -4], [-6, 2], [6, 2]].some(([a, b]) => st.blocked(x + a, y + b)), M = h === W.hero ? null : st.passi ||= new Map(), libero = (x, y) => { if (!M) return prova(x, y); const k = y * 4096 + x; let v = M.get(k); if (v === undefined) M.set(k, v = prova(x, y)); return v; }; // chi passeggia ricorda dove si può andare
  const sx = Math.round(h.x / q), sy = Math.round(h.y / q), da = new Map([[key(sx, sy), null]]); let L = [[sx, sy]], best = null, bd = 1e9;
  while (L.length && bd > vicino) { const N = []; for (const [x, y] of L) { const d = Math.hypot(x * q - tx, y * q - ty); if (d < bd) { bd = d; best = [x, y]; } for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) { const k = key(x + a, y + b); if (x + a < 0 || y + b < 0 || x + a >= nx || y + b > st.h * 2 + 1 || da.has(k) || !libero((x + a) * q, (y + b) * q) || a && b && (!libero((x + a) * q, y * q) || !libero(x * q, (y + b) * q))) continue; da.set(k, [x, y]); N.push([x + a, y + b]); } } L = N; }
  if (!best || bd > T * 3.2) return null; const P = []; for (let c = best; c; c = da.get(key(...c))) P.unshift([c[0] * q, c[1] * q]); return P;
}
const LUCI = 16, DURA = 7;
let accese = null;
const spegni = () => { if (!accese) return; for (const d of accese.d) d.remove(); accese = null; };
// `v`: un altro posto, [mappa, id], al posto dell'obiettivo
export function mostra(W, v = voce(W)) {
  if (W.lock || W.g.mode !== 'world' || !v) return false; spegni(); if (!opts.guida) { opts.guida = 1; saveOpts(); }
  const m = meta(W, v); if (!m) { ui.toast(S.party.length > 1 ? 'Siete già nel posto giusto. Guardatevi intorno.' : 'Il posto è questo. Guarda bene intorno.'); return false; } const P = cammino(W, m.x, m.y); if (!P) { ui.toast('Da qui la strada non si vede.'); return false; }
  // Una luce ogni casella scarsa, dalla terza in poi: non coprono i piedi di chi cammina
  const L = P.filter((_, i) => i % 2 === 0 && i > 2).slice(0, LUCI); L.push([m.x, m.y]); accese = { t: 0, W, map: W.map, L, d: L.map((_, i) => { const d = el('i', 'lucina' + (i === L.length - 1 ? ' meta' : ''), '', ui.hud); d.style.animationDelay = i * .07 + 's'; return d; }) };
  Audio.sfx('ok'); if (m.nome) ui.toast(`Verso: <b>${m.nome}</b>`); segui(0); return true;
}
// Le luci seguono la visuale e si spengono quando ci si passa sopra
export function segui(dt) {
  const a = accese; if (!a) return; a.t += dt; const { W } = a; if (a.t > DURA || W.lock || W.map !== a.map || W.g.mode !== 'world') return spegni(); const r = W.g.r, h = W.hero;
  a.L.forEach(([x, y], i) => { const d = a.d[i], s = r.toScreen(x, y, 0); if (Math.hypot(x - h.x, y - h.y) < 18) d.classList.add('fatta'); d.style.left = s[0] + 'px'; d.style.top = s[1] + 'px'; }); if (a.t > DURA - .6) for (const d of a.d) d.classList.add('fatta');
}
export function initGuida(W) {
  ui.haVia = () => !!voce(W); ui.ob.onclick = () => mostra(W); addEventListener('keydown', e => { if (e.code === 'KeyV' && !e.repeat && e.target.tagName !== 'INPUT') mostra(W); });
}
// La prima volta lo si dice, una volta sola, quando si è liberi di camminare da un po'
let attesa = 0;
export const consiglia = (W, dt) => { if (opts.guida || auto.on || W.lock || W.g.mode !== 'world' || !voce(W) || (attesa += dt) < 6) return; opts.guida = 1; saveOpts(); ui.toast('Tocca l\'<b>obiettivo</b> in alto: delle luci ti mostrano la strada'); };
