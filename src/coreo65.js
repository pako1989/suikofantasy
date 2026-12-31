// Buonasera a tutti e tre: le animazioni delle tre facce di Lucilla.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake, near } = mattoni, VIOLA = [.86, .5, .78], FUOCO = [1, .72, .36], ORO = [1, .86, .46], CIELO = [.6, .74, 1];
Object.assign(RIS, {
  // Un inchino lungo. Poi il ventaglio, tre volte, senza scomporsi
  async ricevimentoCn(B, u, x, y) { const v = u.v; await charge(B, v, VIOLA, .4); v.pose = 'cast'; await B.w(360); await dash(B, v, near(B, x, -1) - 8, y, .16, VIOLA); for (let i = 0; i < 3; i++) { v.pose = i % 2 ? 'wind' : 'atk'; Audio.sfx('slash'); B.fx.slash(x, y - 14 - i * 5, VIOLA, i % 2 ? -1.1 : 1.1, 80 + i * 10); quake(B, .3); await B.w(170); } Audio.sfx('wind'); B.fx.burst(x, y - 12, VIOLA, 40, 120, .7, 7, 40); quake(B, 1.2); await B.w(320); },
  // Le candele si accendono in fila, sempre più in fretta, e l'ultima è sotto i piedi del nemico
  async ottantottoCn(B, u, x, y) { const v = u.v; await charge(B, v, FUOCO, .4); v.pose = 'cast'; for (let i = 0; i < 8; i++) { const k = (i + 1) / 9, X = v.x + (x - v.x) * k, Y = v.y + (y - v.y) * k; Audio.sfx('fire'); B.fx.burst(X, Y - 6, FUOCO, 8, 30, .5, 4, 14); await B.w(150 - i * 13); } Audio.sfx('crit'); B.fx.ring(x, y, FUOCO, 60, .6); B.fx.burst(x, y - 12, FUOCO, 60, 160, .9, 8, 60); quake(B, 1.7); await B.w(380); },
  // Alza un pennello: il soffitto scende
  async soffittoCn(B, u, x, y) { const v = u.v; await charge(B, v, CIELO, .4); v.pose = 'cast'; for (let i = 0; i < 6; i++) { const X = x + [-30, 24, -10, 34, -24, 6][i]; Audio.sfx('vetro'); B.fx.gather(X, y - 60, ORO, 8, 20, .3); await B.w(90); B.fx.burst(X, y - 6, ORO, 12, 60, .5, 5, 20); quake(B, .2); } Audio.sfx('smash'); B.fx.burst(x, y - 10, CIELO, 50, 130, .8, 7, 50); quake(B, 1.4); await B.w(340); },
});
Object.assign(COMBO, {
  async cambiofacciaCn(B, a, b, x, y) { a.pose = 'cast'; Audio.sfx('wind'); B.fx.burst(a.x, a.y - 16, VIOLA, 24, 60, .5, 6, 20); await B.w(380); b.pose = 'cast'; Audio.sfx('fire'); B.fx.gather(b.x, b.y - 18, FUOCO, 24, 34, .4); await B.w(320); a.pose = b.pose = 'atk'; await Promise.all([dash(B, a, x - 24, y + 4, .15, VIOLA), dash(B, b, x + 24, y + 4, .15, FUOCO)]); Audio.sfx('crit'); B.fx.slash(x, y - 14, VIOLA, 1.3, 100); B.fx.burst(x, y - 12, FUOCO, 60, 160, .8, 7, 55); quake(B, 1.9); await B.w(420); },
});
