// Coreografie di «Cinque chiavi». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, ORO = [1, .84, .5], ACQUA = [.42, .74, .94], ROSSO = [.86, .34, .3], CARTA = [.94, .9, .8];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  async risaleKc(B, u) { const v = u.v; await charge(B, v, ACQUA, .4); v.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('heal'); B.fx.gather(q.v.x, q.v.y - 18, ACQUA, 26, 34, .5); B.fx.ring(q.v.x, q.v.y, ORO, 36, .5); await B.w(230); } Audio.sfx('bell'); B.g.flash(); await B.w(520); },
});
Object.assign(COMBO, {
  async crolloKc(B, a, b, x, y) { a.pose = 'atk'; await dash(B, a, x - 24, y + 4, .15, ACQUA); Audio.sfx('slash'); B.fx.slash(x, y - 14, ACQUA, 1.3, 100); await B.w(180); b.pose = 'atk'; await dash(B, b, x + 24, y + 4, .15, ORO); Audio.sfx('smash'); Audio.sfx('crit'); quake(B, 2.6); B.g.flash(); B.fx.burst(x, y - 8, ORO, 56, 160, .8, 7, 60); await B.w(480); },
  async bancoKc(B, a, b, x, y) { a.pose = 'cast'; Audio.sfx('buff'); B.fx.petals(x, y - 30, CARTA, 34, 30, 1); await B.w(320); b.pose = 'atk'; for (const s of [-1, 1, -1]) { Audio.sfx('shot'); B.fx.slash(x, y - 14, s > 0 ? ROSSO : CARTA, 1.1, 90 * s); await B.w(130); } Audio.sfx('crit'); quake(B, 2); B.g.flash(); B.fx.ring(x, y, ROSSO, 70, .6); await B.w(440); },
  async minestraKc(B, a, b) { a.pose = 'cast'; b.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('buff'); B.fx.gather(q.v.x, q.v.y - 20, ORO, 22, 30, .5); B.fx.ring(q.v.x, q.v.y, ACQUA, 36, .5); await B.w(200); } Audio.sfx('heal'); B.g.flash(); await B.w(380); },
});
