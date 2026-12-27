// Coreografie del giudice, in «Il mondo dopo», capitolo 4. Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, charge, quake } = mattoni;
const nemici = B => B.core.units.filter(q => q.side && q.pv > 0);
const ORO = [1, .82, .42], ACQUA = [.4, .72, .95], SCHIUMA = [.86, .96, 1], CENERE = [.8, .78, .86];
// Un muro d'acqua che si alza alle spalle di qualcuno e poi ricade
const onda = (B, x, y, d = 1.1, w = 46, h = 84) => B.fx.add(d, k => { const a = Math.min(1, k * 5, (1 - k) * 4), H = h * Math.sin(Math.min(1, k * 1.3) * 1.9); for (let i = 0; i <= 14; i++) { const q = i / 14 * 2 - 1, X = x + q * w, Y = y - H * (1 - q * q * .35); for (let j = 0; j < 5; j++) B.g.r.fx(X + Math.sin(k * 12 + i + j) * 3, y - (y - Y) * j / 5, 8, ACQUA, a * .42); B.g.r.fx(X, Y, 6, SCHIUMA, a); } B.g.r.light(x, y - 40, 130, ACQUA, a * .8); }, 0, { base: y + 20 });
// Il martelletto, grande come una casa, che scende
const martello = (B, x, y, d = .7) => B.fx.add(d, k => { const a = Math.min(1, k * 6, (1 - k) * 5), s = Math.min(1, k * 2.4), Y = y - 120 + 104 * s * s; for (let i = -5; i <= 5; i++) for (let j = 0; j < 3; j++) B.g.r.fx(x + i * 4.4, Y + j * 7, 6, ORO, a * .7); for (let i = 0; i < 9; i++) B.g.r.fx(x + 24 + i * 5, Y + 6 - i * 3, 4.4, SCHIUMA, a * .7); B.g.r.light(x, Y + 10, 100, ORO, a); }, 0, { base: y + 24 });
// Numeri che passano: tacche di luce in fila, da una parte all'altra
const tacche = (B, x0, x1, y, c, d = .7) => B.fx.add(d, k => { for (let i = 0; i < 9; i++) { const q = i / 9; if (q > k * 1.4) continue; const X = x0 + (x1 - x0) * q, a = Math.min(1, (1 - k) * 4); for (let j = 0; j < 4; j++) B.g.r.fx(X, y - 20 - j * 5, 3.6, c, a); } }, 0, { base: y + 18 });
Object.assign(RIS, {
  async verdettoTn(B, u) { const v = u.v, L = nemici(B); await charge(B, v, ORO, .45); v.pose = 'cast'; martello(B, v.x + 24, v.y, .7); await B.w(300); Audio.sfx('smash'); quake(B, 1.2); B.fx.ring(v.x + 24, v.y, ORO, 70, .6); await B.w(380); Audio.sfx('quake'); for (const q of L) { onda(B, q.v.x, q.v.y + 8, 1.1, 40, 90); await B.w(120); } await B.w(420); Audio.sfx('ice'); B.g.flash(); for (const q of L) { B.fx.burst(q.v.x, q.v.y - 14, SCHIUMA, 34, 120, .8, 7, 30); quake(B, .7); await B.w(80); } Audio.sfx('crit'); await B.w(380); },
});
Object.assign(COMBO, {
  async contoTn(B, a, b, x, y) { a.pose = b.pose = 'cast'; Audio.sfx('time'); tacche(B, a.x, x, y, CENERE, .9); tacche(B, x + 90, x, y, ORO, .9); for (let i = 0; i < 4; i++) { Audio.sfx('passo'); B.fx.ring(x, y, i % 2 ? ORO : CENERE, 56 - i * 11, .34); await B.w(170); } Audio.sfx('bell'); B.g.flash(); quake(B, 1.5); B.fx.cracks(x, y, ORO, 56, .8); B.fx.burst(x, y - 14, CENERE, 50, 140, .9, 7, 32); await B.w(420); },
  async nauticoTn(B, a, b, x, y) { b.pose = 'cast'; martello(B, x, y, .7); await B.w(300); Audio.sfx('smash'); quake(B, .8); B.fx.ring(x, y, ORO, 50, .5); await B.w(260); onda(B, x, y + 8, .9, 44, 80); Audio.sfx('quake'); await dash(B, a, x - 40, y + 4, .16, ACQUA); a.pose = 'atk'; Audio.sfx('crit'); B.fx.burst(x, y - 14, ACQUA, 50, 150, .9, 8, 34); B.g.flash(); quake(B, 1.6); await B.w(380); },
});
void V;
