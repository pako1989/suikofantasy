// Coreografia di «Il conto, per favore». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, FUOCO = [1, .62, .28], PIATTO = [.95, .95, .9], BRODO = [1, .84, .45], LEGNO = [.72, .5, .3], ORO = [1, .86, .5];
// Un oggetto lanciato: parte da (x0, y0), fa un arco e arriva
const lancio = (B, x0, y0, x1, y1, t, c, n = 1) => B.fx.add(t, k => { for (let i = 0; i < 4 * n; i++) { const q = Math.max(0, k - i * .02), s = i % n - (n - 1) / 2; B.g.r.fx(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q - Math.sin(q * 3.14) * 34 + s * 12, 9 - Math.floor(i / n) * 1.6, 1, c, .9); } }, 0, { base: Math.max(y0, y1) + 60 });
const amici = B => B.core.units.filter(q => !q.side && !q.fermo && q.pv > 0);
Object.assign(RIS, {
  // Primo, secondo e coraggio: un piatto fumante per ciascuno
  async servizioBu(B, u) { const v = u.v; await charge(B, v, BRODO, .4); v.pose = 'cast'; for (const q of amici(B)) { lancio(B, v.x, v.y - 20, q.v.x, q.v.y - 12, .28, PIATTO); await B.w(280); Audio.sfx('heal'); B.fx.petals(q.v.x, q.v.y - 12, BRODO, 26, 18, 1); B.fx.ring(q.v.x, q.v.y, BRODO, 32, .5); } Audio.sfx('buff'); B.g.flash(); await B.w(440); },
  // La borsa si rovescia: martello, stivali, il foglio. Poi il colpo
  async dentroBu(B, u, x, y) { const v = u.v; await charge(B, v, ORO, .5); v.pose = 'wind'; for (let i = 0; i < 4; i++) { Audio.sfx('passo'); lancio(B, v.x, v.y - 20, x + (i - 1.5) * 16, y - 6, .3, i % 2 ? LEGNO : PIATTO); await B.w(150); } v.pose = 'atk'; await dash(B, v, x - 22, y + 4, .16, LEGNO); Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.8); B.fx.burst(x, y - 14, ORO, 80, 190, 1, 8, 60); B.fx.ring(x, y, PIATTO, 66, .5); await B.w(440); },
});
Object.assign(COMBO, {
  async cucinaBu(B, a, b, x, y) { a.pose = 'atk'; Audio.sfx('fire'); B.fx.burst(a.x, a.y - 24, FUOCO, 40, 90, .7, 7, 50); await B.w(340); lancio(B, a.x, a.y - 24, b.x, b.y - 22, .26, FUOCO); await B.w(270); b.pose = 'atk'; Audio.sfx('shot'); lancio(B, b.x, b.y - 22, x, y - 10, .32, FUOCO, 3); await B.w(320); Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.4); B.fx.burst(x, y - 14, FUOCO, 90, 190, 1, 8, 60); B.fx.ring(x, y, BRODO, 62, .5); await B.w(430); },
  async martelliBu(B, a, b, x, y) { b.pose = 'atk'; await dash(B, b, x + 22, y + 4, .16, LEGNO); Audio.sfx('hit'); quake(B, 1); B.fx.burst(x, y - 10, LEGNO, 30, 110, .7, 6, 50); await B.w(240); a.pose = 'atk'; await dash(B, a, x - 22, y + 4, .16, ORO); Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 3); B.fx.burst(x, y - 14, ORO, 90, 200, 1, 8, 60); B.fx.ring(x, y, PIATTO, 70, .5); await B.w(440); },
});
