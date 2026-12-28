// Coreografia di «E se fossi rimasto?». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, ROSSO = [1, .45, .4], BLU = [.5, .7, 1], ORO = [1, .86, .5];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Arrossisce: un cerchio caldo che si allarga su tutti
  async rossoEs(B, u) { const v = u.v; await charge(B, v, ROSSO, .5); v.pose = 'cast'; for (let i = 0; i < 3; i++) { B.fx.ring(v.x, v.y - 14, ROSSO, 16 + i * 14, .5); Audio.sfx('passo'); await B.w(170); } Audio.sfx('heal'); for (const q of amici(B)) { B.fx.petals(q.v.x, q.v.y - 12, ORO, 24, 16, 1); B.fx.ring(q.v.x, q.v.y, ROSSO, 40, .6); } B.g.flash(); await B.w(460); },
});
Object.assign(COMBO, {
  // Da due lati, poi si scambiano di posto come il re e la torre
  async arroccoEs(B, a, b, x, y) { a.pose = b.pose = 'atk'; await Promise.all([dash(B, a, x + 26, y + 6, .16, ORO), dash(B, b, x - 26, y + 4, .16, BLU)]); Audio.sfx('slash'); B.fx.slash(x, y - 12, ORO, 1.2, 40); B.fx.slash(x, y - 12, BLU, 1.2, 140); await B.w(240); await Promise.all([dash(B, a, x - 26, y + 4, .1, ORO), dash(B, b, x + 26, y + 6, .1, BLU)]); Audio.sfx('crit'); quake(B, 1.6); B.fx.slash(x, y - 14, ORO, 1.5, 100); B.g.flash(); B.fx.ring(x, y, BLU, 60, .5); await B.w(460); },
});
