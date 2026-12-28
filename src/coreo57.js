// Coreografie di «Spade di legno». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, ORO = [1, .84, .5], FIENO = [.94, .8, .42], ROSSO = [.9, .36, .28], AZZURRO = [.4, .74, .84];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  async colazioneVq(B, u) { const v = u.v; await charge(B, v, ORO, .4); v.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('heal'); B.fx.petals(q.v.x, q.v.y - 12, ORO, 24, 18, 1); B.fx.ring(q.v.x, q.v.y, FIENO, 36, .5); await B.w(240); } Audio.sfx('bell'); B.g.flash(); await B.w(520); },
});
Object.assign(COMBO, {
  async festoneVq(B, a, b, x, y) { a.pose = 'cast'; Audio.sfx('buff'); await B.w(260); b.pose = 'atk'; await dash(B, b, x + 24, y + 4, .16, ROSSO); Audio.sfx('smash'); B.fx.burst(x, y - 12, FIENO, 50, 150, .8, 7, 50); await B.w(180); a.pose = 'atk'; await dash(B, a, x - 24, y + 4, .13, ORO); Audio.sfx('crit'); quake(B, 2); B.g.flash(); B.fx.slash(x, y - 14, ORO, 1.4, 110); B.fx.ring(x, y, ROSSO, 74, .6); await B.w(460); },
  async pontileVq(B, a, b, x, y) { a.pose = b.pose = 'atk'; await Promise.all([dash(B, a, x - 24, y + 4, .16, ROSSO), dash(B, b, x + 24, y + 4, .16, AZZURRO)]); Audio.sfx('slash'); Audio.sfx('smash'); B.fx.slash(x, y - 14, ROSSO, 1.3, 100); await B.w(160); B.fx.slash(x, y - 14, AZZURRO, 1.3, -100); Audio.sfx('crit'); quake(B, 2.4); B.g.flash(); B.fx.burst(x, y - 12, FIENO, 60, 170, .9, 7, 60); await B.w(480); },
  async greggeVq(B, a, b) { a.pose = 'cast'; b.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('buff'); B.fx.gather(q.v.x, q.v.y - 20, FIENO, 22, 30, .5); B.fx.ring(q.v.x, q.v.y, ORO, 36, .5); await B.w(200); } Audio.sfx('heal'); B.g.flash(); await B.w(380); },
});
