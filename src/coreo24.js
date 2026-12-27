// Coreografie della Pesatrice e dei due osti, in «Il mondo dopo», capitolo 5. Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, leap, charge, quake } = mattoni;
const nemici = B => B.core.units.filter(q => q.side && q.pv > 0), amici = B => B.core.units.filter(q => !q.side && !q.fermo && q.pv > 0);
const ORO = [1, .82, .42], VENTO = [.7, .95, .86], FUOCO = [1, .55, .25], CREMA = [1, .93, .78];
// Il piatto di una bilancia sotto i piedi di qualcuno, che sale e ricade
const piatto = (B, x, y, h, d = 1, c = ORO) => B.fx.add(d, k => { const a = Math.min(1, k * 6, (1 - k) * 5), Y = y - h * Math.sin(Math.min(1, k * 1.15) * 3.1); for (let i = 0; i < 22; i++) { const q = i / 22 * 6.283; B.g.r.fx(x + Math.cos(q) * 34, Y + Math.sin(q) * 11, 4.6, c, a); } for (const s of [-1, 0, 1]) for (let j = 0; j < 7; j++) B.g.r.fx(x + s * 34 * (1 - j / 7), Y - j * 11, 2.6, c, a * .7); B.g.r.light(x, Y, 90, c, a); }, 0, { base: y + 18 });
// Un mestolo di luce che gira su se stesso lungo un arco
const mestolo = (B, a, x, y, d = .6) => { const x0 = a.x, y0 = a.y - 20; return B.fx.add(d, k => { const X = x0 + (x - x0) * k, Y = y0 + (y - 16 - y0) * k - Math.sin(k * 3.14) * 70, r = k * 22; for (let j = 0; j < 9; j++) B.g.r.fx(X + Math.cos(r) * (j - 3) * 4, Y + Math.sin(r) * (j - 3) * 4, j < 2 ? 8 : 3.6, j < 2 ? FUOCO : ORO, 1); B.g.r.light(X, Y, 70, FUOCO, 1); }, 0, { base: y + 20 }); };
Object.assign(RIS, {
  async patteAp(B, u) { const v = u.v, L = nemici(B); await charge(B, v, ORO, .45); v.pose = 'cast'; Audio.sfx('bell'); piatto(B, v.x, v.y, 14, 1.6); await B.w(260); for (const q of L) { piatto(B, q.v.x, q.v.y, 74, 1.2, VENTO); B.tween(1.05, k => { q.v.z = k < .87 ? 66 * Math.sin(k * 1.15 * 3.1416) : 0; }); await B.w(110); } Audio.sfx('wind'); await B.w(980); Audio.sfx('smash'); B.g.flash(); quake(B, 1.6); for (const q of L) { B.fx.ring(q.v.x, q.v.y, ORO, 50, .5); B.fx.burst(q.v.x, q.v.y - 10, VENTO, 34, 120, .8, 7, 30); } Audio.sfx('crit'); await B.w(420); },
});
Object.assign(COMBO, {
  async mestoloAp(B, a, b, x, y) { a.pose = 'atk'; Audio.sfx('passo'); mestolo(B, a, x, y, .55); await B.w(500); for (let i = 0; i < 3; i++) { Audio.sfx('hit'); B.fx.ring(x, y - 10, ORO, 24 + i * 12, .3); quake(B, .4 + i * .3); await B.w(190); } await dash(B, b, x - 36, y + 4, .16, FUOCO); b.pose = 'atk'; Audio.sfx('crit'); Audio.sfx('fire'); B.g.flash(); quake(B, 1.7); B.fx.burst(x, y - 16, FUOCO, 60, 150, 1, 8, 36); B.fx.burst(x, y - 16, CREMA, 24, 90, .8, 6, 26); await B.w(420); },
  async ostiAp(B, a, b) { a.pose = b.pose = 'cast'; Audio.sfx('no'); B.emote?.(a, '!'); await B.w(240); Audio.sfx('no'); B.emote?.(b, '!'); await B.w(280); Audio.sfx('heal'); for (const q of amici(B)) { B.fx.ring(q.v.x, q.v.y, CREMA, 36, .6); B.fx.gather(q.v.x, q.v.y - 14, ORO, 22, 40, .6); await B.w(130); } Audio.sfx('buff'); await B.w(460); },
  async contrappesoAp(B, a, b, x, y) { b.pose = 'cast'; Audio.sfx('bell'); piatto(B, a.x + 40, a.y, 6, 1.4); piatto(B, x, y, 90, 1.3, VENTO); await B.w(240); await leap(B, a, a.x + 40, a.y, 70, .36); Audio.sfx('smash'); quake(B, .8); Audio.sfx('wind'); await B.w(620); B.fx.burst(x, y - 10, VENTO, 60, 150, .9, 8, 36); B.fx.ring(x, y, ORO, 66, .6); Audio.sfx('crit'); B.g.flash(); quake(B, 1.6); await B.w(420); },
});
