// Coreografie di «Contatevi». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, LUCE = [1, .84, .5], NEVE = [.86, .94, 1], CORDA = [.82, .66, .4], PANE = [1, .72, .4];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
// La corda: un filo teso da uno all'altro
const filo = (B, x0, y0, x1, y1, d) => B.fx.add(d, k => { for (let i = 0; i <= 16; i++) { const s = i / 16; B.g.r.fx(x0 + (x1 - x0) * s, y0 + (y1 - y0) * s + Math.sin(s * 3.14) * 10 * (1 - k), 5, CORDA, Math.min(1, (1 - k) * 3)); } }, 0, { base: Math.max(y0, y1) + 60 });
Object.assign(RIS, {
  // Uno alla volta, si accende una lanterna sopra ciascuno. Poi la corda li tiene insieme
  async tuttiFl(B, u) { const v = u.v, L = amici(B); await charge(B, v, LUCE, .4); v.pose = 'cast'; let p = null; for (const q of L) { Audio.sfx('bell'); B.fx.gather(q.v.x, q.v.y - 34, LUCE, 22, 30, .5); B.fx.ring(q.v.x, q.v.y, LUCE, 34, .5); if (p) filo(B, p.x, p.y - 18, q.v.x, q.v.y - 18, 1.3); p = q.v; await B.w(320); } Audio.sfx('heal'); B.g.flash(); for (const q of L) B.fx.petals(q.v.x, q.v.y - 12, LUCE, 24, 18, 1); await B.w(480); },
});
Object.assign(COMBO, {
  async cordataFl(B, a, b, x, y) { b.pose = 'cast'; filo(B, b.x, b.y - 18, a.x, a.y - 18, .7); Audio.sfx('buff'); await B.w(320); a.pose = 'atk'; filo(B, b.x, b.y - 18, x, y - 14, .5); await dash(B, a, x - 22, y + 4, .13, CORDA); Audio.sfx('slash'); Audio.sfx('crit'); quake(B, 2.2); B.g.flash(); B.fx.slash(x, y - 14, NEVE, 1.4, 110); B.fx.burst(x, y - 12, NEVE, 50, 160, .8, 7, 60); await B.w(460); },
  async unottoFl(B, a, b, x, y) { b.pose = 'atk'; await dash(B, b, x + 24, y + 4, .16, NEVE); Audio.sfx('smash'); B.fx.burst(x, y - 12, NEVE, 40, 140, .8, 7, 50); await B.w(180); a.pose = 'atk'; await dash(B, a, x - 24, y + 4, .13, LUCE); Audio.sfx('crit'); quake(B, 2); B.g.flash(); B.fx.slash(x, y - 14, LUCE, 1.4, 110); B.fx.ring(x, y, NEVE, 70, .6); await B.w(460); },
  async rancioFl(B, a, b) { a.pose = 'cast'; b.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('heal'); B.fx.petals(q.v.x, q.v.y - 12, PANE, 24, 18, 1); B.fx.ring(q.v.x, q.v.y, PANE, 36, .5); await B.w(200); } Audio.sfx('buff'); B.g.flash(); await B.w(380); },
});
