// Il mondo a orecchio: lo schermo è buio, e si vede solo quello che fa rumore. Chi parla, chi cammina e le cose che suonano aprono un cerchio nel buio; col bastone si batte per terra e per un momento si sente la stanza intera.
// ascolto(W, () => storia in corso, mappa => [{ x, y, id: chi suona (al posto di x, y), ogni: secondi, r: caselle, sfx, col }]) resta acceso finché si è in quella storia; si può richiamare a ogni mappa. vista(k, ms): 1 buio, 0 si vede tutto.
// È una tela sopra il gioco e sotto l'interfaccia, a metà misura: funziona allo stesso modo in 2D e in 3D. Nelle prove non disegna niente. Lo usa «A orecchio» (scene60.js).
import { ui, el, auto } from './ui.js';
import { Audio } from './audio.js';
const T = 16, K = .5, ORO = '232,196,119', BLU = '150,190,240';
let cv = null, q = null, onde = [], buio = 1, da = 1, a = 1, t0 = 0, dur = 0, passi = new WeakMap(), tocco = null, suoni = [], ultima = 0;
export const vista = (k, ms = 0) => { da = buio; a = k; t0 = performance.now(); dur = ms; if (!ms) buio = k; };
export const onda = (x, y, r = 2.4, ms = 1100, col = ORO, e = null) => { onde.push({ x, y, r, ms, col, e, t: performance.now() }); if (onde.length > 40) onde.shift(); };
export const batti = () => { if (!q) return; const h = q.W.hero; Audio.sfx('legno'); onda(h.x, h.y, 7, 2600, BLU); };
const spegni = () => { cv?.remove(); tocco?.remove(); cv = tocco = q = null; onde = []; buio = a = 1; };
addEventListener('keydown', e => { if (q && e.code === 'KeyB' && !q.W.lock && !e.repeat) batti(); });
export function ascolto(W, vale, cose) {
  const nuovo = !cv; q = { W, vale, cose, map: null }; if (auto.on) return;
  if (nuovo) { cv = el('canvas', '#orecchi'); ui.root.before(cv); tocco = el('button', '#batti win', 'Batti', ui.hud); tocco.setAttribute('aria-label', 'Batti il bastone per terra'); tocco.onclick = batti; requestAnimationFrame(gira); }
}
function gira(t) {
  if (!q || !cv) return; const { W } = q; if (!q.vale() || W.g.mode !== 'world') return spegni(); requestAnimationFrame(gira);
  if (q.map !== W.map) { q.map = W.map; onde = []; suoni = q.cose(W.map).map(s => ({ ...s, t: t + (s.dopo || Math.random() * s.ogni) * 1000 })); }
  const r = W.g.r, w = Math.round(innerWidth * K), h = Math.round(innerHeight * K); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  if (dur && t - t0 < dur) buio = da + (a - da) * (t - t0) / dur; else buio = a;
  // Chi cammina si sente a ogni passo
  if (t - ultima > 60) { ultima = t; for (const e of W.ents) { if (e.hidden || e.a < .5) continue; const p = passi.get(e); if (!p) { passi.set(e, [e.x, e.y]); continue; } const d = Math.hypot(e.x - p[0], e.y - p[1]); if (d > 40) passi.set(e, [e.x, e.y]); else if (d > 15) { passi.set(e, [e.x, e.y]); onda(e.x, e.y, e === W.hero ? 2.3 : 1.9, 900); } } }
  for (const s of suoni) if (t > s.t) { s.t = t + s.ogni * 1000 * (.92 + Math.random() * .16); const e = s.id ? W.get(s.id) : null; if (s.id && !e || s.libero && W.lock) continue; onda(e ? e.x : s.x * T + T / 2, e ? e.y : s.y * T + T, s.r, s.ms || 1300, s.col === 'blu' ? BLU : ORO, e); if (s.sfx && !W.lock) Audio.sfx(s.sfx); }
  onde = onde.filter(o => t - o.t < o.ms);
  const c = cv.getContext('2d'); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); if (buio <= .01) return;
  c.fillStyle = `rgba(5,6,16,${.975 * buio})`; c.fillRect(0, 0, w, h);
  const P = (x, y, z = 8) => { const s = r.toScreen(x, y, z); return [s[0] * K, s[1] * K]; }, u = Math.abs(P(W.cam.x + T, W.cam.y)[0] - P(W.cam.x, W.cam.y)[0]) || 20;
  c.globalCompositeOperation = 'destination-out';
  const buco = (x, y, R, al) => { if (R < 1 || al <= 0) return; c.save(); c.translate(x, y); c.scale(1, .82); const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(0,0,0,${al})`); g.addColorStop(.55, `rgba(0,0,0,${al * .75})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, R, 0, 7); c.fill(); c.restore(); };
  const H = W.hero; if (!H.hidden) buco(...P(H.x, H.y, 15), u * 2, .8);
  const v = W.lock ? W.stage.voce : null; if (v && !v.hidden && W.ents.includes(v)) buco(...P(v.x, v.y, 14), u * (2 + Math.sin(t / 260) * .12), .92);
  const N = onde.map(o => { const k = Math.max(0, (t - o.t) / o.ms), f = 1 - (1 - k) ** 2; return { o, k, R: u * o.r * f, s: P(o.e ? o.e.x : o.x, o.e ? o.e.y : o.y) }; });
  for (const { k, R, s } of N) buco(...s, R * 1.12, .92 * (1 - k * k));
  c.globalCompositeOperation = 'source-over'; for (const { o, k, R, s } of N) { c.strokeStyle = `rgba(${o.col},${.5 * (1 - k) * buio})`; c.lineWidth = 1.2; c.beginPath(); c.ellipse(s[0], s[1], R, R * .82, 0, 0, 7); c.stroke(); }
}
