// Una bestia che cerca davvero chi gioca, sulla mappa. Lo usa «Non correre» (story70.js).
// caccia(W, { bestia: id di chi cerca (già in scena), giro: [[x, y]] in caselle, nascondigli: [id degli arredi], presa: async C => {}, sente: () => 0-1 quanto è attenta, voce: suono }) dura finché non si chiama smetti() o si cambia mappa.
//   Piano non si fa rumore; di corsa si sente fino a UDITO caselle. Vede solo davanti a sé, e non attraverso i muri. Chi si nasconde mentre lei lo guarda viene trovato.
//   Se vede qualcuno che si muove lo insegue, ed è più veloce. Se chi è visto si ferma, viene ad annusarlo e poi se ne va: basta non muoversi finché non è lontana.
//   Stati: 'giro' gira, 'sente' va dove ha sentito qualcosa, 'cerca' si guarda intorno, 'vede' insegue, 'annusa' viene a vedere chi è fermo. Il tempo si ferma durante le scene. Si chiama a ogni passo da world.js (W.ogni); W.andatura è quanto si va veloci.
import { opts } from './state.js';
import { ui, el, auto } from './ui.js';
import { Audio } from './audio.js';
import { T, clamp } from './util.js';
import { cammino } from './guida.js';
const px = v => v * T + T / 2, py = v => v * T + 20;
export const PIANO = .62, CORSA = 1.16, UDITO = 8.5, VISTA = 4.6, VEL = { giro: 38, sente: 62, cerca: 0, vede: 134, annusa: 44 };
const DICE = { giro: 'Non sa che ci sei', sente: 'Ha sentito qualcosa', cerca: 'Ti sta cercando', vede: 'Ti ha vista! Ferma!', annusa: 'Ti annusa. Non muoverti', nasc: 'Sei nascosta' };
let s = null, r = null, b = null;
const verso = e => e.dir === 'side' ? [e.flip ? -1 : 1, 0] : [0, e.dir === 'up' ? -1 : 1];
const libera = (W, x0, y0, x1, y1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 8); for (let i = 1; i < n; i++) if (W.stage.blocked(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; };
const scrivi = () => {
  if (!s || auto.on) { r?.remove(); b?.remove(); r = b = null; return; } const k = s.nasc && s.f !== 'vede' ? 'nasc' : s.f;
  r ||= el('div', '#caccia win', '', ui.hud); const t = DICE[k]; if (r.textContent !== t) { r.textContent = t; r.dataset.k = k; }
  if (!b) { b = el('button', '#corri win', '', ui.hud); b.onclick = () => corri(); } b.textContent = s.nasc ? 'Esci' : s.corre ? 'Piano' : 'Corri'; b.classList.toggle('su', !!s.corre && !s.nasc);
};
export const corri = v => { if (!s) return; if (s.nasc) return esci(); s.corre = v ?? !s.corre; Audio.sfx('knock'); passo(); scrivi(); };
const passo = () => { if (s) s.W.andatura = (s.corre ? CORSA : PIANO) / (opts.passo || 1); };
const tasti = e => { if (e.key === 'g' && !e.repeat && s && !s.W.lock) corri(); };
export const smetti = () => { if (s) { const h = s.W.hero; h.hidden = false; s.W.ogni = null; s.W.andatura = 1; s = null; removeEventListener('keydown', tasti); } scrivi(); };
export const stato = () => s && { f: s.f, nasc: s.nasc, corre: s.corre, bestia: s.e, meta: s.P?.at(-1) };
const vai = (f, x, y) => { if (!s) return; if (f !== s.f) { if (f === 'vede') { Audio.sfx('crit'); s.W.emote(s.e, '!', 1200); s.W.shakeV = .2; } else if (f === 'sente') { Audio.sfx('scricchiolio'); s.W.emote(s.e, '?', 1100); } } s.f = f; s.t = f === 'cerca' ? 3.2 : 0; if (x !== undefined) s.P = strada(x, y); scrivi(); };
const strada = (x, y) => { const P = cammino(s.W, x, y, 14, s.e); return P && P.length > 1 ? P.slice(1) : []; };
// Un rumore in un punto: la bestia ci va, se è abbastanza vicino
export function rumore(x, y, q = UDITO) { if (!s || s.f === 'vede') return false; const d = Math.hypot(x - s.e.x, y - s.e.y); if (d > q * T * (s.q.sente?.() ?? 1)) return false; if (s.f === 'annusa') return true; if (s.f !== 'sente' || !s.P.length || Math.hypot(s.P.at(-1)[0] - x, s.P.at(-1)[1] - y) > T * 1.5) vai('sente', x, y); return true; }
export const vista = () => { if (!s || s.nasc) return false; const h = s.W.hero, e = s.e, dx = h.x - e.x, dy = h.y - e.y, d = Math.hypot(dx, dy) || 1, [a, c] = verso(e), q = s.q.sente?.() ?? 1; return (d < T * 1.1 || d < VISTA * T * q && (dx * a + dy * c) / d > .5 || s.f === 'vede' && d < VISTA * 1.7 * T) && libera(s.W, e.x, e.y, h.x, h.y); };
export function nasconditi(id) { if (!s || s.nasc) return; const p = s.W.stage.prop(id); if (!p) return; s.nasc = id; s.da = [s.W.hero.x, s.W.hero.y]; s.corre = 0; passo(); s.W.hero.hidden = true; s.W.hero.mv = false; Audio.sfx('door'); s.visto = vedeva(); scrivi(); }
const vedeva = () => { if (s.f !== 'vede') return 0; const h = s.W.hero, e = s.e; return Math.hypot(h.x - e.x, h.y - e.y) < VISTA * 1.3 * T && libera(s.W, e.x, e.y, h.x, h.y) ? 1 : 0; };
export function esci() { if (!s?.nasc) return; s.nasc = null; s.W.hero.hidden = false; Audio.sfx('door'); scrivi(); }
const prende = () => { const f = s.q.presa, W = s.W; smetti(); W.run(f); };
export function caccia(W, q) {
  smetti(); const e = W.get(q.bestia); if (!e) return; s = { W, q, e, map: W.map, f: 'giro', t: 0, i: 0, P: [], corre: 0, nasc: null, passi: 0 }; e.solid = 0; e.wander = 0; passo(); addEventListener('keydown', tasti);
  for (const id of q.nascondigli) { const p = W.stage.prop(id); if (p) p.act = { l: 'Nasconditi', run: async () => { if (s?.nasc) esci(); else nasconditi(id); } }; }
  scrivi(); W.ogni = dt => tic(dt);
}
function tic(dt) {
  if (!s) return; const { W, e, q } = s; if (W.map !== s.map) return smetti(); const h = W.hero;
  // Chi è nascosto esce appena si muove
  if (s.nasc && Math.hypot(h.x - s.da[0], h.y - s.da[1]) > 3) { [h.x, h.y] = s.da; esci(); }
  if (h.mv && s.corre && !s.nasc && (s.passi -= dt) <= 0) { s.passi = .45; rumore(h.x, h.y); }
  const d = Math.hypot(h.x - e.x, h.y - e.y); s.fermo = h.mv ? 0 : (s.fermo || 0) + dt; s.pace = Math.max(0, (s.pace || 0) - dt);
  // Chi resta fermo, per lei, è un albero
  if (s.f === 'annusa') {
    if (h.mv && !s.nasc) { if (d < T * 3) return prende(); return vai('vede', h.x, h.y); }
    if (d > T * 2.3 && s.P.length) { avanza(dt, d); return; } e.mv = false; e.face(h.x - e.x, h.y - e.y); if ((s.t += dt) > 1.8) { s.P = []; s.pace = 5; s.pausa = 0; vai('giro'); } return;
  }
  if (s.nasc) { if (s.f === 'vede' && s.visto && d < T * 1.5) return prende(); if (s.f === 'vede' && !s.visto) vai('cerca'); }
  else if (vista() && !s.pace) { s.perso = 0; if (s.f !== 'vede') vai('vede', h.x, h.y); else if (s.fermo > .45) return vai('annusa', h.x, h.y); if (d < T * .8 && h.mv) return prende(); }
  else if (s.f === 'vede' && (s.perso = (s.perso || 0) + dt) > 2.6) vai('cerca');
  if (s.f === 'cerca') { e.mv = false; s.t -= dt; const k = Math.floor(s.t / .8); if (k !== s.k) { s.k = k; e.face(...[[1, 0], [0, 1], [-1, 0], [0, -1]][(k + 8) % 4]); } if (s.t <= 0) { s.P = []; vai('giro'); } return; }
  if (s.f === 'vede' && !s.nasc && ((s.rifai = (s.rifai || 0) - dt) <= 0)) { s.rifai = .35; if (!s.perso) s.P = strada(h.x, h.y); }
  if (s.pausa > 0 && s.f === 'giro') { s.pausa -= dt; e.mv = false; return; }
  if (!s.P?.length) { if (s.f === 'giro') { const [x, y] = q.giro[s.i]; s.i = (s.i + 1) % q.giro.length; s.P = strada(px(x), py(y)); s.pausa = .9; } else if (s.f === 'sente') vai('cerca'); else if (s.f === 'vede' && (s.perso || s.nasc)) { if (s.nasc && s.visto) { s.P = [[s.da[0], s.da[1]]]; } else vai('cerca'); } return; }
  avanza(dt, d);
}
function avanza(dt, d) {
  const { e, q } = s; let v = VEL[s.f] * (s.f === 'giro' ? 1 : clamp(q.sente?.() ?? 1, .7, 1.1)) * dt; e.mv = true; if ((s.orma = (s.orma || 0) - dt) <= 0) { s.orma = s.f === 'vede' ? .26 : .55; if (d < T * 9) Audio.sfx('passoP'); }
  while (v > 0 && s.P.length) { const [x, y] = s.P[0], a = x - e.x, c = y - e.y, k = Math.hypot(a, c); if (k > .5) e.face(a, c); if (k <= v) { e.x = x; e.y = y; v -= k; s.P.shift(); } else { e.x += a / k * v; e.y += c / k * v; v = 0; } }
}
export const vera = () => !!s;
