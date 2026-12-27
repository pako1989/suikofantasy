// Coreografie dell'altro Aren e di Loredana, in «Il mondo dopo», capitolo 2. Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, charge, quake } = mattoni;
const amici = B => B.core.units.filter(q => !q.side && q.pv > 0), nemici = B => B.core.units.filter(q => q.side && q.pv > 0);
const LUCE = [1, .92, .7], NEBBIA = [.78, .84, 1], FIUME = [.4, .72, 1], SPUMA = [.88, .96, 1], CORDA = [.92, .8, .52];
// Una corda tesa fra due punti, che si allunga e ondeggia
const cima = (B, x0, y0, x1, y1, d = .6) => B.fx.add(d, k => { const g = Math.min(1, k * 4), a = Math.min(1, (1 - k) * 4); for (let i = 0; i <= 26; i++) { const q = i / 26 * g; B.g.r.fx(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q - Math.sin(q * 3.1416) * 18 + Math.sin(q * 12 + k * 20) * 2, 3.6, CORDA, a); } }, 0, { base: Math.max(y0, y1) + 20 });
// Un'onda che attraversa il campo, da sinistra a destra
const onda = (B, x, y, d = .8, R = 60) => B.fx.add(d, k => { const a = Math.min(1, k * 6, (1 - k) * 3), X = x - R + k * R * 2; for (let i = 0; i < 14; i++) { const h = Math.sin(i / 13 * 3.1416) * 26; B.g.r.fx(X - i * 2.4, y - h + (i % 3) * 3, 10, FIUME, a * .7); B.g.r.fx(X - i * 2.4 + 5, y - h - 5, 5, SPUMA, a * .8); } B.g.r.light(X, y - 14, 90, FIUME, a * .7); }, 0, { base: y + 24 });
// Un cerchio di lucine che si contano una a una, come a nascondino
const conta = (B, x, y, d = 1, n = 10) => B.fx.add(d, k => { const a = Math.min(1, (1 - k) * 5); for (let i = 0; i < n * k * 1.4 && i < n; i++) { const q = i / n * 6.283 - 1.57; B.g.r.fx(x + Math.cos(q) * 34, y - 12 + Math.sin(q) * 18, 7, LUCE, a); } }, 0, { base: y + 26 });
Object.assign(RIS, {
  async tuttiH(B, u) { const v = u.v, L = nemici(B); await charge(B, v, NEBBIA, .4); v.pose = 'cast'; conta(B, v.x, v.y, 1); Audio.sfx('time'); await B.w(760); for (const q of L) { await dash(B, v, q.v.x - 36, q.v.y, .1, NEBBIA); v.pose = 'atk'; Audio.sfx('slash'); B.fx.burst(q.v.x, q.v.y - 16, LUCE, 28, 110, .6, 6, 24); B.fx.ring(q.v.x, q.v.y, NEBBIA, 42, .5); quake(B, .7); await B.w(110); } B.g.flash(); Audio.sfx('crit'); await B.w(300); },
  async riportoH(B, u) { const v = u.v; await charge(B, v, FIUME, .4); v.pose = 'cast'; for (const q of amici(B)) if (q !== u) cima(B, v.x, v.y - 24, q.v.x, q.v.y - 20, .9); Audio.sfx('wind'); await B.w(520); for (const q of amici(B)) { onda(B, q.v.x, q.v.y, .7, 40); B.fx.rise(q.v.x, q.v.y, V.ver, 14, 12, .9); B.fx.cross(q.v.x, q.v.y - 42, V.ver, .8); B.fx.ring(q.v.x, q.v.y, SPUMA, 34, .6); } Audio.sfx('heal'); await B.w(640); },
});
Object.assign(COMBO, {
  async cordaH(B, a, b, x, y) { const l = b, r = a; l.pose = 'cast'; cima(B, l.x, l.y - 24, x, y - 14, .8); Audio.sfx('shot'); await B.w(420); await dash(B, r, x - 40, y, .13, CORDA); r.pose = 'atk'; Audio.sfx('slash'); onda(B, x, y, .7, 70); await B.w(260); B.fx.burst(x, y - 12, SPUMA, 50, 130, .8, 8, 32); B.fx.ring(x, y, FIUME, 60, .6); Audio.sfx('smash'); B.g.flash(); quake(B, 1.4); await B.w(280); },
  async dueH(B, a, b, x, y) { const p = a, q = b; p.pose = q.pose = 'cast'; conta(B, x, y, .6, 8); Audio.sfx('time'); await B.w(380); for (const s of [1, -1]) { await Promise.all([dash(B, p, x - 44 * s, y - 10, .12, LUCE), dash(B, q, x + 44 * s, y + 12, .12, NEBBIA)]); p.pose = q.pose = 'atk'; Audio.sfx('slash'); B.fx.burst(x, y - 14, s > 0 ? LUCE : NEBBIA, 30, 110, .6, 6, 26); quake(B, .8); await B.w(150); } B.fx.ring(x, y, LUCE, 56, .6); B.g.flash(); Audio.sfx('crit'); quake(B, 1.4); await B.w(280); },
});
