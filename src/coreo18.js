// Coreografie di Tilla, Osmano e Quinto, nella storia «Ladri di ricordi». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, charge, quake } = mattoni;
const primo = (a, b, k) => a.look === k ? [a, b] : [b, a], amici = B => B.core.units.filter(q => !q.side && q.pv > 0), nemici = B => B.core.units.filter(q => q.side && q.pv > 0);
const LUNA = [1, .92, .66], PIUMA = [.94, .96, 1], VIOLA = [.66, .56, 1];
// Piume che scendono piano, dondolando
const piume = (B, x, y, n = 12, d = 1.2, R = 44) => B.fx.add(d, k => { const a = Math.min(1, k * 5, (1 - k) * 3); for (let i = 0; i < n; i++) { const X = x + ((i * 37 % 100) / 50 - 1) * R + Math.sin(k * 7 + i) * 7, Y = y - 70 + k * 62 + (i * 23 % 30); B.g.r.fx(X, Y, 6, PIUMA, a * .85); B.g.r.fx(X + 3, Y + 1, 3.4, PIUMA, a * .7); } }, 0, { base: y + 30 });
// Una serratura di luce che si apre sul bersaglio
const toppa = (B, x, y, t = 0, d = .7) => B.fx.add(d, k => { const a = Math.min(1, k * 6, (1 - k) * 4), s = 1 + k * .5; for (let i = 0; i < 12; i++) { const q = i * .5236 + k * 6; B.g.r.fx(x + Math.cos(q) * 24 * s, y - 20 + Math.sin(q) * 24 * s, 7, VIOLA, a * .7); } B.g.r.fx(x, y - 26, 13, LUNA, a); for (let i = 0; i < 4; i++) B.g.r.fx(x, y - 18 + i * 5, 7 + i, LUNA, a * .9); B.g.r.light(x, y - 20, 90, LUNA, a * .8); }, t, { base: y + 20 });
const cura = B => { for (const q of amici(B)) { B.fx.rise(q.v.x, q.v.y, V.ver, 14, 12, .9); B.fx.cross(q.v.x, q.v.y - 42, V.ver, .8); B.fx.ring(q.v.x, q.v.y, LUNA, 32, .6); } Audio.sfx('heal'); };
Object.assign(RIS, {
  async passepartout(B, u, x, y) { const v = u.v; await charge(B, v, VIOLA, .4); v.pose = 'cast'; for (const [i, dx, dy] of [[0, -40, -26], [1, 38, -20], [2, -30, 30], [3, 34, 28]]) { toppa(B, x + dx, y + dy, i * .05, .9); Audio.sfx('door'); await B.w(120); } await B.w(240); await dash(B, v, x - 46, y, .16, VIOLA); v.pose = 'atk'; toppa(B, x, y, 0, .8); Audio.sfx('slash'); await B.w(260); B.fx.burst(x, y - 14, LUNA, 46, 130, .8, 7, 34); B.fx.cracks(x, y, VIOLA, 50, .7); B.g.flash(); Audio.sfx('crit'); quake(B, 1.4); await B.w(280); },
  async granninna(B, u) { const v = u.v; await charge(B, v, LUNA, .4); v.pose = 'cast'; Audio.sfx('time'); for (const q of amici(B)) { piume(B, q.v.x, q.v.y, 14, 1.3); B.fx.beam(q.v.x, q.v.y - 96, q.v.x, q.v.y - 6, LUNA, .9, 14); } await B.w(900); cura(B); await B.w(560); },
  async ordineW(B, u) { const v = u.v, L = nemici(B); await charge(B, v, V.oro, .5); v.pose = 'cast'; B.fx.beam(v.x + 12, v.y - 100, v.x + 12, v.y - 26, LUNA, .7, 10); Audio.sfx('buff'); await B.w(520); for (const q of L) { await dash(B, v, q.v.x - 36, q.v.y, .1, V.oro); v.pose = 'atk'; Audio.sfx('slash'); B.fx.burst(q.v.x, q.v.y - 16, LUNA, 26, 100, .6, 6, 24); B.fx.ring(q.v.x, q.v.y, V.oro, 42, .5); quake(B, .7); await B.w(110); } B.g.flash(); Audio.sfx('crit'); await B.w(300); },
});
Object.assign(COMBO, {
  async bottegaW(B, a, b, x, y) { const [t, o] = primo(a, b, 'tilla'); o.pose = 'cast'; Audio.sfx('wind'); piume(B, x, y, 16, 1.1, 50); await B.w(460); await dash(B, t, x - 40, y, .14, VIOLA); t.pose = 'atk'; toppa(B, x, y, 0, .5); Audio.sfx('door'); await B.w(260); B.fx.burst(x, y - 10, PIUMA, 50, 120, .9, 8, 30); Audio.sfx('smash'); B.g.flash(); quake(B, 1.4); await B.w(260); },
  async guardiaW(B, a, b, x, y) { const [t, q] = primo(a, b, 'tilla'); t.pose = q.pose = 'cast'; toppa(B, x, y, 0, 1); Audio.sfx('door'); await B.w(420); await Promise.all([dash(B, t, x - 44, y - 12, .13, VIOLA), dash(B, q, x - 44, y + 16, .13, V.oro)]); t.pose = q.pose = 'atk'; Audio.sfx('slash'); B.fx.burst(x, y - 12, LUNA, 46, 130, .8, 7, 34); B.g.flash(); Audio.sfx('crit'); quake(B, 1.4); await B.w(280); },
  async ninnaW(B, a, b) { const [o, q] = primo(a, b, 'osmano'); o.pose = q.pose = 'cast'; for (const z of amici(B)) piume(B, z.v.x, z.v.y, 9, 1.1, 34); Audio.sfx('buff'); await B.w(720); cura(B); await B.w(460); },
});
