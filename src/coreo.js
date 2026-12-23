// Coreografie dei colpi finali (Risonanza) e delle combo: tutto ciò che si vede prima dell'impatto.
// Ogni funzione riceve la regia B, i personaggi e il punto colpito [x, y]. I danni li mostra poi battle.js.
import { T, TAU, lerp } from './util.js';
import { Audio } from './audio.js';
const V = { oro: [1, .8, .35], blu: [.4, .7, 1], ver: [.45, 1, .7], vio: [.75, .5, 1], ros: [1, .35, .3], fuo: [1, .5, .18], ghi: [.6, .9, 1], bia: [1, 1, .95] };
const out = k => 1 - (1 - k) ** 3, into = k => k * k * k;
// --- mattoni ---
const ghost = (B, v, c, life = .32) => B.ghosts.push({ look: v.look, fr: v.fr, flip: v.flip, x: v.x, y: v.y, z: v.z || 0, rot: v.rot, t: 0, d: life, tint: c, sx: v.sx, blob: 0 });
const dash = (B, v, x, y, d = .14, c = V.blu) => { const x0 = v.x, y0 = v.y; if (Math.abs(x - x0) > 3) v.flip = x < x0; let n = 0; v.pose = 'hit'; Audio.sfx('slash'); return B.tween(d, k => { v.x = lerp(x0, x, k); v.y = lerp(y0, y, k); if (k * 5 >= n) { n++; ghost(B, v, c); } }); };
const leap = (B, v, x, y, h, d, spin = 0) => { const x0 = v.x, y0 = v.y, z0 = v.z || 0; let n = 0; return B.tween(d, k => { v.x = lerp(x0, x, k); v.y = lerp(y0, y, k); v.z = z0 * (1 - k) + Math.sin(k * Math.PI) * h; v.rot = spin * TAU * k; if (spin && k * 7 >= n) { n++; ghost(B, v, V.oro, .22); } if (k >= 1) { v.z = 0; v.rot = 0; } }); };
const rise = (B, v, h, d) => { const z0 = v.z || 0; B.fx.burst(v.x, v.y, V.bia, 14, 40, .4, 5); B.fx.ring(v.x, v.y, V.bia, 26, .4); Audio.sfx('wind'); let n = 0; return B.tween(d, k => { v.z = lerp(z0, h, out(k)); v.a = 1 - into(k); if (k * 5 >= n) { n++; ghost(B, v, V.blu, .25); } }); };
const fall = (B, v, x, y, h, d, c = V.oro) => { v.x = x; v.y = y; v.a = 1; v.pose = 'hit'; let n = 0; return B.tween(d, k => { v.z = h * (1 - into(k)); if (k * 6 >= n) { n++; ghost(B, v, c, .2); } B.g.r && B.fx.add(.1, q => B.g.r.fx(x, y - v.z - 20, 20 * (1 - q), c, .5 * (1 - q))); if (k >= 1) v.z = 0; }); };
const charge = (B, v, c, d = .5) => { v.pose = 'cast'; B.fx.gather(v.x, v.y - 16, c, 26, 54, d); B.fx.ring(v.x, v.y, c, 34, d); Audio.sfx('cast'); return B.w(d * 1000); };
const quake = (B, k = 1) => { B.shake = Math.max(B.shake, k); };
const near = (B, x, side) => x + side * T * .95;
// --- colpi finali personali ---
export const RIS = {
  // Aren sale, il falco di luce gira sul campo e scende con lui
  async cielo(B, u, x, y) {
    const v = u.v; await charge(B, v, V.ver, .4); await rise(B, v, 150, .32); Audio.sfx('wind');
    B.fx.falcon(x - 160, y + 74, x + 50, y + 4, V.ver, .42, 1.1); await B.w(430); B.fx.falcon(x + 70, y - 70, x, y - 4, V.ver, .3, 1.6); await fall(B, v, near(B, x, -1), y, 170, .26, V.ver); quake(B); B.fx.play('slash', x, y, 2);
  },
  // Nives apre la valigetta: tante croci di luce, poi un'onda che si allarga
  async prontuario(B, u) {
    const v = u.v; await charge(B, v, V.ghi, .45); const L = B.core.units.filter(q => !q.side); L.forEach((q, i) => B.fx.cross(q.v.x, q.v.y - 44, V.ver, .75, i * .09)); B.fx.ring(v.x, v.y, V.ver, 130, .9); Audio.sfx('heal'); await B.w(520);
  },
  // Brando conta i passi, salta e presenta il conto
  async conto(B, u, x, y) {
    const v = u.v; await charge(B, v, V.oro, .5); v.pose = 'wind'; for (let i = 0; i < 3; i++) { v.x += v.flip ? -7 : 7; B.fx.burst(v.x, v.y, V.oro, 7, 26, .3, 4); Audio.sfx('passo'); quake(B, .3 + i * .12); await B.w(120); }
    await leap(B, v, near(B, x, -1), y, 120, .46, 1); v.pose = 'hit'; quake(B, 1.1); B.fx.cracks(x, y, V.fuo, 74, .9); B.fx.burst(x, y, [1, .75, .4], 40, 90, .8, 6, 40); Audio.sfx('smash');
  },
  // Latta apre tutti gli sportelli: razzi, poi un raggio
  async protocollo(B, u, x, y) {
    const v = u.v; await charge(B, v, V.fuo, .45); v.pose = 'wind'; for (let i = 0; i < 7; i++) { B.fx.arc(v.x, v.y - 26, x + (Math.random() - .5) * 90, y - 4 + (Math.random() - .5) * 44, V.fuo, .42, 70 + Math.random() * 40, i * .06, 1); } Audio.sfx('shot'); await B.w(260); Audio.sfx('shot'); await B.w(420); v.pose = 'hit'; B.fx.beam(v.x + (v.flip ? -10 : 10), v.y - 20, x, y - 12, V.bia, .4, 15); quake(B, .9); Audio.sfx('bolt'); await B.w(170);
  },
  // Ione alza la mano: sopra il campo appare il quadrante, le lancette tornano indietro
  async rintocco(B, u) {
    const v = u.v; await charge(B, v, V.vio, .45); const cx = B.cam0.x, cy = B.cam0.y - 6; B.fx.clock(cx, cy, 86, V.vio, 1.15); Audio.sfx('bell'); B.g.r.post.wave = 1.4; await B.w(760); B.g.r.post.wave = 0; quake(B, .6); for (let i = 0; i < 3; i++) B.fx.ring(cx, cy, i % 2 ? V.ghi : V.vio, 120 + i * 30, .7, i * .1);
  },
  // Zaira scompare. Si vedono solo i tagli
  async notte(B, u, x, y) {
    const v = u.v; await charge(B, v, V.vio, .3); B.dimT = .1; B.fx.burst(v.x, v.y - 14, V.vio, 18, 40, .35, 5); v.a = 0; await B.w(230);
    for (let i = 0; i < 5; i++) { const a = -1.2 + i * 1.35, dx = Math.cos(a) * 46, dy = Math.sin(a) * 22; v.x = x - dx; v.y = y - dy; v.a = .9; dash(B, v, x + dx, y + dy, .07, V.vio); B.fx.slash(x, y - 14, i % 2 ? V.ros : V.vio, a, 58, .03); await B.w(92); v.a = 0; } await B.w(120); v.a = 1; v.x = near(B, x, -1); v.y = y;
  },
  // Kasimir saluta, poi parte: la carica lascia una scia di fuoco
  async vohl(B, u, x, y) {
    const v = u.v; await charge(B, v, V.oro, .4); v.pose = 'wind'; B.fx.slash(v.x, v.y - 26, V.oro, -1.57, 60); await B.w(260); const x0 = v.x, y0 = v.y; await dash(B, v, x + (x > x0 ? 40 : -40), y, .16, V.fuo); for (let i = 0; i < 9; i++) B.fx.burst(lerp(x0, x, i / 8), lerp(y0, y, i / 8) - 6, V.fuo, 9, 20, .5, 8, -22, i * .02); quake(B, .9);
  },
};
// --- combo ---
export const COMBO = {
  async rugiada(B, a, b, x, y) { await charge(B, b, V.ghi, .3); B.fx.beam(b.x, b.y - 18, x, y - 10, V.ghi, .35, 8); Audio.sfx('ice'); await dash(B, a, x + 34, y, .15, V.ghi); B.fx.petals(x, y, V.ghi, 34, 14, .8); await dash(B, a, near(B, x, -1), y, .12, V.ghi); },
  async maglio(B, a, b, x, y) { await dash(B, a, b.x + 14, b.y, .14); b.pose = 'wind'; await B.w(170); b.pose = 'hit'; Audio.sfx('smash'); quake(B, .5); B.fx.ring(b.x, b.y, V.oro, 32, .35); await leap(B, a, x - 16, y, 170, .5, 2); quake(B, 1); B.fx.cracks(x, y, V.oro, 52, .7); },
  async novanta(B, a, b, x, y) { b.pose = 'cast'; B.fx.clock(x, y - 14, 46, V.vio, 1); Audio.sfx('time'); for (let i = 0; i < 9; i++) { const q = i / 9 * TAU, r = 48; B.ghosts.push({ look: a.look, fr: i % 2 ? 'wind' : 'hit', flip: Math.cos(q) > 0, x: x + Math.cos(q) * r, y: y + Math.sin(q) * r * .55, z: 0, t: -.03 * i, d: .75, tint: V.vio, blob: 0 }); } await B.w(480); await dash(B, a, near(B, x, -1), y, .1, V.vio); for (let i = 0; i < 6; i++) B.fx.slash(x, y - 14, i % 2 ? V.vio : V.bia, i * .52, 60, i * .02); },
  async gemelle(B, a, b, x, y) { for (let i = 0; i < 2; i++) { dash(B, a, x + (i ? -36 : 36), y - 10, .11, V.blu); B.fx.slash(x, y - 14, V.blu, -.6, 46, .04); await B.w(110); dash(B, b, x + (i ? 36 : -36), y + 8, .11, V.oro); B.fx.slash(x, y - 14, V.oro, .7, 46, .04); await B.w(110); } },
  async croce(B, a, b, x, y) { a.pose = b.pose = 'wind'; await B.w(120); dash(B, a, x - 46, y - 30, .12); await dash(B, b, x + 46, y - 30, .12, V.ros); await B.w(90); dash(B, a, x + 34, y + 22, .11, V.blu); B.fx.slash(x, y - 14, V.blu, .62, 78, .03); await dash(B, b, x - 34, y + 22, .11, V.ros); B.fx.slash(x, y - 14, V.ros, 2.52, 78); quake(B, .8); },
  async cannone(B, a, b, x, y) { const [br, la] = a.look === 'brando' ? [a, b] : [b, a]; await dash(B, br, la.x + 12, la.y, .15, V.oro); la.pose = 'wind'; await charge(B, la, V.fuo, .28); Audio.sfx('shot'); B.fx.burst(la.x + 16, la.y - 16, V.fuo, 24, 50, .4, 8); quake(B, .5); await leap(B, br, x, y, 46, .32, 3); quake(B, 1.1); B.fx.burst(x, y - 6, V.oro, 32, 80, .6, 6, 30); },
  async urto(B, a, b, x, y) { const [ni, br] = a.look === 'nives' ? [a, b] : [b, a]; await leap(B, br, near(B, x, -1), y, 60, .3); quake(B, .7); B.fx.play('smash', x, y, 0); await B.w(120); ni.pose = 'hit'; B.fx.arc(ni.x, ni.y - 18, x, y - 12, V.ver, .26, 30); Audio.sfx('shot'); await B.w(280); B.fx.cross(x, y - 26, V.ver, .5); },
  async luna(B, a, b) { a.pose = b.pose = 'cast'; const cx = B.cam0.x, cy = B.cam0.y - 56; B.fx.moon(cx, cy, 30, V.ghi, 1.5); Audio.sfx('time'); await B.w(420); B.fx.rain(cx, B.cam0.y + 10, 120, 60, V.ghi, 44, .9); await B.w(480); },
  async bulloni(B, a, b, x, y) { const z = a.look === 'zaira' ? a : b, l = z === a ? b : a; await dash(B, z, l.x + 10, l.y + 6, .13, V.oro); Audio.sfx('chest'); await B.w(110); await leap(B, z, (z.x + x) / 2, y - 6, 90, .22); z.z = 60; for (let i = 0; i < 16; i++) B.fx.arc(z.x, z.y - 70, x + (Math.random() - .5) * 110, y + (Math.random() - .5) * 60, i % 3 ? V.oro : V.bia, .3, 14, i * .022); Audio.sfx('shot'); await B.w(420); z.z = 0; },
  async nucleo(B, a, b, x, y) { const l = a.look === 'latta' ? a : b, i = l === a ? b : a; i.pose = 'cast'; B.fx.beam(i.x, i.y - 20, l.x, l.y - 22, V.vio, .5, 5); await charge(B, l, V.vio, .5); l.pose = 'hit'; Audio.sfx('bolt'); B.fx.beam(l.x + 10, l.y - 20, x, y - 12, V.ghi, .45, 20); quake(B, 1); await B.w(200); },
};
