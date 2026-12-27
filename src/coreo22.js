// Coreografie del terzo Aren, in «Il mondo dopo», capitolo 3. Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, charge, quake } = mattoni;
const amici = B => B.core.units.filter(q => !q.side && q.pv > 0), nemici = B => B.core.units.filter(q => q.side && q.pv > 0);
const LUCE = [1, .92, .7], CENERE = [.8, .78, .86], OTTONE = [1, .78, .38], LINO = [1, .98, .9];
// Una campana di luce che scende, dondola una volta e si spegne
const campana = (B, x, y, d = 1.2, R = 34) => B.fx.add(d, k => { const a = Math.min(1, k * 5, (1 - k) * 4), o = Math.sin(k * 9) * 10 * (1 - k), Y = y - 104 + Math.min(1, k * 3) * 26; for (let i = 0; i <= 12; i++) { const q = i / 12, w = R * (.35 + .65 * q * q); for (const s of [-1, 1]) B.g.r.fx(x + o * q + s * w, Y + q * 40, 6, OTTONE, a * .8); } for (let i = -5; i <= 5; i++) B.g.r.fx(x + o + i * R / 5, Y + 42, 5, LUCE, a); B.g.r.fx(x + o * 1.7, Y + 50, 9, LUCE, a); B.g.r.light(x, Y + 40, 130, OTTONE, a); }, 0, { base: y + 26 });
// Una benda che gira attorno a qualcuno, dal basso in alto
const benda = (B, x, y, d = .8) => B.fx.add(d, k => { const a = Math.min(1, (1 - k) * 4); for (let i = 0; i < 26; i++) { const q = i / 26 * Math.min(1, k * 1.6), w = q * 18; B.g.r.fx(x + Math.cos(w) * 15, y - q * 42 + Math.sin(w) * 4, 4.4, LINO, a); } }, 0, { base: y + 20 });
Object.assign(RIS, {
  async dirittoUd(B, u) { const v = u.v, L = nemici(B); await charge(B, v, CENERE, .45); v.pose = 'cast'; campana(B, v.x, v.y, 1.5); Audio.sfx('time'); await B.w(620); Audio.sfx('bell'); B.g.flash(); quake(B, 1.2); for (let i = 1; i < 4; i++) B.fx.ring(v.x, v.y - 60, i % 2 ? OTTONE : LUCE, 60 * i, .7); await B.w(240); for (const q of L) { B.fx.beam(q.v.x, q.v.y - 130, q.v.x, q.v.y - 6, OTTONE, .6, 16); B.fx.burst(q.v.x, q.v.y - 16, LUCE, 30, 110, .7, 7, 28); quake(B, .6); await B.w(110); } Audio.sfx('crit'); await B.w(380); },
});
Object.assign(COMBO, {
  async treUd(B, a, b, x, y) { a.pose = b.pose = 'cast'; B.fx.ring(x, y, LUCE, 50, .6); Audio.sfx('time'); await B.w(320); for (const [p, s, c] of [[a, -1, LUCE], [b, 1, CENERE]]) { await dash(B, p, x + 42 * s, y + 6 * s, .13, c); p.pose = 'atk'; Audio.sfx('slash'); B.fx.burst(x, y - 14, c, 30, 110, .6, 6, 26); quake(B, .7); await B.w(210); } await Promise.all([dash(B, a, x + 40, y - 8, .12, LUCE), dash(B, b, x - 40, y + 8, .12, CENERE)]); a.pose = b.pose = 'atk'; Audio.sfx('bell'); B.fx.cracks(x, y, OTTONE, 54, .7); B.fx.burst(x, y - 14, OTTONE, 54, 140, .9, 8, 34); B.g.flash(); quake(B, 1.6); await B.w(320); },
  async bendaUd(B, a, b) { a.pose = b.pose = 'cast'; Audio.sfx('buff'); for (const q of amici(B)) { benda(B, q.v.x, q.v.y, 1); await B.w(90); } await B.w(620); for (const q of amici(B)) { B.fx.rise(q.v.x, q.v.y, V.ver, 14, 12, .9); B.fx.cross(q.v.x, q.v.y - 42, V.ver, .8); B.fx.ring(q.v.x, q.v.y, LINO, 32, .6); } Audio.sfx('heal'); await B.w(620); },
});
