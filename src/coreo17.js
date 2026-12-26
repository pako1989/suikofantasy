// Coreografie di Ademaro, Nilde e del contabile, nella storia «La banda dei fantasmi». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, charge, quake } = mattoni;
const primo = (a, b, k) => a.look === k ? [a, b] : [b, a], amici = B => B.core.units.filter(q => !q.side && q.pv > 0), nemici = B => B.core.units.filter(q => q.side && q.pv > 0);
const CARTA = [1, .95, .82], INK = [.3, .26, .34], SALE = [.9, .96, 1];
// Un lumino che sale e resta sospeso
const lumino = (B, x, y, t, d = 1.1) => B.fx.add(d, k => { const a = Math.min(1, k * 5, (1 - k) * 4), Y = y - 26 - k * 22, s = 1 + Math.sin(k * 60 + x) * .15; B.g.r.fx(x, Y, 14 * s, V.fuo, a * .5); B.g.r.fx(x, Y, 6, V.oro, a); B.g.r.light(x, Y, 60, V.fuo, a * .7); }, t, { base: y + 6 });
// Fogli che girano intorno a un punto e si posano
const fogli = (B, x, y, n = 14, d = 1.1, R = 46) => B.fx.add(d, k => { const a = Math.min(1, k * 6, (1 - k) * 4); for (let i = 0; i < n; i++) { const t = i / n * 6.283 + k * 7, r = R * (1 - k * .6), X = x + Math.cos(t) * r, Y = y - 20 + Math.sin(t) * r * .4 - Math.sin(k * 3.14) * 16; B.g.r.fx(X, Y, 7, CARTA, a * .9); B.g.r.fx(X + 2, Y + 1, 2.4, INK, a * .8); } }, 0, { base: y + 30 });
const sale = (B, v, x, y, t) => { for (let i = 0; i < 7; i++) B.fx.arc(v.x + 10, v.y - 24, x + (i * 17 % 30) - 15, y - 8 - (i * 11 % 16), SALE, .28, 16 + i * 3, t + i * .012); };
const cura = B => { for (const q of amici(B)) { B.fx.rise(q.v.x, q.v.y, V.ver, 14, 12, .9); B.fx.cross(q.v.x, q.v.y - 42, V.ver, .8); B.fx.ring(q.v.x, q.v.y, CARTA, 32, .6); } Audio.sfx('heal'); };
Object.assign(RIS, {
  async ultimosaluto(B, u) { const v = u.v, L = nemici(B); await charge(B, v, V.fuo, .4); v.pose = 'cast'; for (let i = 0; i < 9; i++) lumino(B, v.x + 20 + i * 26, v.y - 34 + (i * 29 % 66), i * .06); Audio.sfx('fire'); await B.w(820); for (const q of L) { B.fx.beam(q.v.x, q.v.y - 90, q.v.x, q.v.y - 8, V.oro, .35, 12); B.fx.burst(q.v.x, q.v.y - 14, V.fuo, 30, 90, .7, 6, 24); B.fx.ring(q.v.x, q.v.y, V.oro, 40, .5); Audio.sfx('crit'); quake(B, .8); await B.w(130); } B.g.flash(); await B.w(320); },
  async attaccapanni(B, u, x, y) { const v = u.v; await charge(B, v, V.oro, .3); v.pose = 'cast'; for (const [i, dx, dy] of [[0, -50, -40], [1, 46, 34], [2, -34, 38], [3, 40, -44]]) { sale(B, v, x + dx, y + dy, 0); Audio.sfx('shot'); await B.w(170); B.fx.burst(x + dx, y + dy - 8, SALE, 12, 50, .4, 4, 14); void i; } await B.w(260); sale(B, v, x, y, 0); sale(B, v, x, y, .06); Audio.sfx('shot'); await B.w(300); B.fx.burst(x, y - 12, SALE, 46, 130, .8, 7, 34); B.fx.cracks(x, y, V.oro, 50, .7); B.g.flash(); Audio.sfx('crit'); quake(B, 1.4); await B.w(260); },
  async bilancio(B, u) { const v = u.v; await charge(B, v, CARTA, .4); v.pose = 'cast'; Audio.sfx('wind'); for (const q of amici(B)) fogli(B, q.v.x, q.v.y, 12, 1.1); await B.w(860); cura(B); await B.w(560); },
});
Object.assign(COMBO, {
  async dittaR(B, a, b, x, y) { const [d, n] = primo(a, b, 'ademaro'); d.pose = n.pose = 'cast'; sale(B, n, x + 54, y + 10, 0); Audio.sfx('shot'); await B.w(420); lumino(B, x, y - 10, 0, 1); Audio.sfx('fire'); B.fx.ring(x, y, V.oro, 44, .5); await B.w(380); sale(B, n, x, y, 0); sale(B, n, x, y, .05); Audio.sfx('shot'); await B.w(290); B.fx.burst(x, y - 12, SALE, 40, 120, .7, 7, 30); B.g.flash(); Audio.sfx('crit'); quake(B, 1.3); await B.w(240); },
  async quadraR(B, a, b) { const [d, c] = primo(a, b, 'ademaro'); d.pose = c.pose = 'cast'; for (const [i, q] of amici(B).entries()) { lumino(B, q.v.x, q.v.y, i * .08, 1.1); fogli(B, q.v.x, q.v.y, 8, 1, 34); } Audio.sfx('buff'); await B.w(720); cura(B); await B.w(460); },
  async famigliaR(B, a, b, x, y) { const [n, c] = primo(a, b, 'nilde'); c.pose = 'cast'; fogli(B, x, y, 18, 1.1, 60); Audio.sfx('time'); await B.w(620); await dash(B, n, n.x + 18, n.y, .12, V.oro); n.pose = 'cast'; sale(B, n, x, y, 0); B.fx.beam(n.x + 10, n.y - 24, x, y - 14, V.oro, .3, 7); Audio.sfx('shot'); await B.w(260); B.fx.burst(x, y - 12, CARTA, 46, 130, .8, 7, 36); B.g.flash(); Audio.sfx('crit'); quake(B, 1.4); await B.w(260); },
});
