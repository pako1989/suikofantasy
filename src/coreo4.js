// Coreografie del capitolo 4: colpi finali e combo dei nuovi compagni. Stesse regole di coreo.js.
import { TAU, lerp } from './util.js';
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, leap, charge, quake, near } = mattoni;
const SETTE = [[1, .35, .35], [1, .62, .25], [1, .92, .4], [.45, 1, .6], [.4, .85, 1], [.5, .55, 1], [.85, .5, 1]], NERO = [.42, .42, .62];
const foes = B => B.core.units.filter(q => q.side && q.pv > 0);
// Le piume cadono girando intorno a un punto
const piume = (B, x, y, r, n) => { for (let i = 0; i < n; i++) B.fx.petals(x + (Math.random() - .5) * r, y + (Math.random() - .5) * r * .5, i % 3 ? NERO : V.bia, r * .5, 3, .9); };
Object.assign(RIS, {
  // Vera apre i cassetti: ogni pietra risponde con il suo colore
  async arcobaleno(B, u) {
    const v = u.v, cx = B.cam0.x, cy = B.cam0.y; await charge(B, v, V.ghi, .45); B.dimT = .1;
    for (let i = 0; i < 21; i++) { const a = i / 21 * TAU; B.fx.arc(v.x, v.y - 24, cx + Math.cos(a) * 110, cy - 50 + Math.sin(a) * 40, SETTE[i % 7], .4, 40, i * .025, 0); } Audio.sfx('time'); await B.w(720); B.g.r.post.wave = .8;
    const L = foes(B); for (let k = 0; k < 7; k++) { const q = L[k % L.length]; if (!q) break; const a = k / 7 * TAU; B.fx.beam(cx + Math.cos(a) * 110, cy - 50 + Math.sin(a) * 40, q.v.x, q.v.y - 10, SETTE[k], .4, 8); Audio.sfx('bolt'); quake(B, .3 + k * .08); await B.w(80); } B.g.r.post.wave = 0; for (let i = 0; i < 3; i++) B.fx.ring(cx, cy, SETTE[i * 3], 110 + i * 26, .7, i * .08); quake(B, 1); await B.w(160);
  },
  // Oreste saluta. Accanto a lui saluta qualcun altro
  async duecavalieri(B, u, x, y) {
    const v = u.v; await charge(B, v, V.oro, .4); v.pose = 'wind'; const s = x > v.x ? 1 : -1; const altro = (px, py, fr, flip, d) => B.ghosts.push({ look: 'oreste', fr, flip, x: px, y: py, t: 0, d, tint: V.ghi, blob: 0 }); altro(v.x, v.y + 22, 'idle', v.flip, .8); B.fx.ring(v.x, v.y + 22, V.ghi, 26, .6); Audio.sfx('time'); await B.w(620);
    const x0 = v.x, y0 = v.y; B.tween(.2, k => altro(lerp(x0, x + s * 46, k), lerp(y0 + 26, y - 14, k), 'hit', s < 0, .2)); await dash(B, v, x + s * 46, y + 12, .2, V.oro); B.fx.slash(x, y - 14, V.oro, .55, 100); B.fx.slash(x, y - 14, V.ghi, -.55, 100); Audio.sfx('crit'); quake(B, 1); await B.w(280); altro(v.x, v.y - 26, 'idle', s > 0, .7); B.fx.rise(v.x, v.y - 26, V.ghi, 12, 16, .7); await B.w(120);
  },
  // Due bandiere si alzano sul campo, e nessuna delle due è vera
  async duebandiere(B, u, x, y) {
    const v = u.v; await charge(B, v, NERO, .3); v.a = 0; piume(B, v.x, v.y - 14, 30, 5); Audio.sfx('wind'); await B.w(260); for (const [dx, c] of [[-56, V.ros], [56, V.ver]]) { B.fx.beam(x + dx, y + 8, x + dx, y - 74, V.bia, .9, 3); for (let i = 0; i < 4; i++) B.fx.beam(x + dx, y - 70 + i * 6, x + dx + 30, y - 66 + i * 6, c, .9, 5); Audio.sfx('door'); await B.w(170); }
    for (let i = 0; i < 6; i++) { const a = i * 1.1; v.a = .9; v.x = x - Math.cos(a) * 54; v.y = y - Math.sin(a) * 24; dash(B, v, x + Math.cos(a) * 54, y + Math.sin(a) * 24, .07, NERO); B.fx.slash(x, y - 14, i % 2 ? V.ros : V.ver, a, 66, .03); quake(B, .3 + i * .1); await B.w(90); v.a = 0; } piume(B, x, y - 20, 90, 9); await B.w(140); v.a = 1; v.x = near(B, x, -1); v.y = y; quake(B, .9);
  },
});
Object.assign(COMBO, {
  async sinistro(B, a, b, x, y) { B.fx.burst(a.x, a.y, V.ver, 10, 30, .3, 5); B.fx.burst(b.x, b.y, V.oro, 10, 30, .3, 5); Audio.sfx('passo'); await B.w(260); dash(B, a, x - 40, y + 10, .16, V.ver); await dash(B, b, x + 44, y - 8, .16, V.oro); B.fx.slash(x, y - 14, V.ver, .6, 96); B.fx.slash(x, y - 14, V.oro, -.6, 96, .08); Audio.sfx('crit'); quake(B, 1); },
  async prismaione(B, a, b, x, y) { charge(B, b, V.ghi, .4); await charge(B, a, V.vio, .4); B.g.r.post.wave = 1; for (let i = 0; i < 7; i++) { B.fx.ring(x, y - 6, SETTE[i], 30 + i * 14, .6, i * .05); } Audio.sfx('time'); await B.w(420); B.g.r.post.wave = 0; B.fx.burst(x, y - 10, V.vio, 40, 90, .7, 6, -10); quake(B, .9); },
  async sovraccarico(B, a, b, x, y) { charge(B, a, V.fuo, .4); await charge(B, b, V.ghi, .4); const px = (a.x + x) / 2, py = y - 40; B.fx.ring(px, py, V.bia, 20, .8); B.fx.beam(a.x, a.y - 20, px, py, V.bia, .6, 9); Audio.sfx('bolt'); await B.w(200); for (let i = 0; i < 7; i++) B.fx.beam(px, py, x + (i - 3) * 13, y - 4, SETTE[i], .5, 5); quake(B, 1.1); B.fx.cracks(x, y, V.fuo, 70, .8); Audio.sfx('smash'); await B.w(140); },
  async ambulatorio(B, a, b) { charge(B, a, V.ver, .4); await charge(B, b, V.ghi, .4); B.core.units.filter(q => !q.side).forEach((q, i) => { B.fx.cross(q.v.x, q.v.y - 44, V.ver, .8, i * .08); B.fx.ring(q.v.x, q.v.y, V.ghi, 30, .7, i * .08); }); Audio.sfx('heal'); await B.w(480); },
  async nessuno(B, a, b, x, y) { B.dimT = .08; a.a = b.a = 0; piume(B, b.x, b.y - 12, 30, 4); B.fx.burst(a.x, a.y - 14, V.vio, 16, 40, .35, 5); Audio.sfx('wind'); await B.w(300); for (let i = 0; i < 6; i++) { const g = i * 1.05, v = i % 2 ? b : a; v.a = .9; v.x = x - Math.cos(g) * 48; v.y = y - Math.sin(g) * 22; dash(B, v, x + Math.cos(g) * 48, y + Math.sin(g) * 22, .07, i % 2 ? NERO : V.vio); B.fx.slash(x, y - 14, i % 2 ? V.bia : V.vio, g, 62, .02); await B.w(85); v.a = 0; } await B.w(100); a.a = b.a = 1; a.x = x - 46; b.x = x + 46; a.y = b.y = y; quake(B, .9); },
  async falsomatto(B, a, b, x, y) { await charge(B, a, V.oro, .35); B.fx.arc(a.x, a.y - 26, b.x, b.y - 26, V.bia, .25, 24); await B.w(260); b.pose = 'hit'; for (let i = 0; i < 5; i++) B.fx.arc(b.x, b.y - 24, x + (i - 2) * 26, y + (i % 2 ? 10 : -10), i % 2 ? V.ros : V.ver, .4, 60, i * .05); piume(B, x, y - 30, 80, 6); Audio.sfx('shot'); await B.w(520); for (let i = 0; i < 5; i++) B.fx.ring(x + (i - 2) * 26, y, V.oro, 18, .4); quake(B, .7); Audio.sfx('hit'); },
  async duescuole(B, a, b, x, y) { a.pose = 'idle'; B.dimT = .15; B.fx.ring(a.x, a.y, V.bia, 28, .6); await B.w(420); await dash(B, b, x - 42, y + 6, .16, V.oro); B.fx.slash(x, y - 14, V.oro, -1.1, 90); quake(B, .6); Audio.sfx('smash'); await B.w(180); await dash(B, a, x + 58, y, .06, V.bia); a.pose = 'idle'; await B.w(300); B.fx.slash(x, y - 14, V.bia, .1, 130); Audio.sfx('crit'); quake(B, 1); },
  async vecchiaguardia(B, a, b, x, y) { b.pose = a.pose = 'wind'; for (let i = 0; i < 3; i++) { B.fx.burst(a.x, a.y, V.oro, 7, 26, .3, 4); B.fx.burst(b.x, b.y, V.ghi, 7, 26, .3, 4); Audio.sfx('passo'); quake(B, .25 + i * .1); await B.w(120); } leap(B, a, x - 30, y, 110, .42, 1); await leap(B, b, x + 34, y, 90, .42); a.pose = b.pose = 'hit'; B.fx.cracks(x, y, V.oro, 80, .9); B.fx.burst(x, y, [1, .8, .5], 44, 90, .8, 6, 40); Audio.sfx('smash'); quake(B, 1.2); },
  async rotta(B, a, b, x, y) { b.a = .2; piume(B, b.x, b.y - 12, 26, 4); a.pose = 'hit'; for (let i = 0; i < 6; i++) { B.fx.arc(i % 2 ? b.x : a.x, a.y - 26, x + (Math.random() - .5) * 80, y + (Math.random() - .5) * 36, V.fuo, .4, 70, i * .07, 1); } Audio.sfx('shot'); await B.w(420); quake(B, 1); Audio.sfx('fire'); B.fx.burst(x, y - 6, V.fuo, 40, 90, .7, 7, -20); await B.w(240); b.a = 1; },
});
