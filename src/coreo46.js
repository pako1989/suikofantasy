// Coreografia di «Pareggio». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, ORO = [1, .82, .4], VERDE = [.6, .9, .55], LAMA = [.85, .9, 1], ROSSO = [1, .4, .35];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Una casella per volta: un anello sotto ciascuno, in fila, poi tutti insieme dall'altra parte
  async pareggioOt(B, u) { const v = u.v, L = amici(B); await charge(B, v, ORO, .4); v.pose = 'cast'; for (const [i, q] of L.entries()) { for (let k = 0; k < 3; k++) { Audio.sfx('passo'); B.fx.ring(q.v.x - 40 + k * 20, q.v.y + (i % 2 ? 4 : -4), VERDE, 14, .4); await B.w(110); } } await B.w(180); Audio.sfx('heal'); for (const q of L) { B.fx.petals(q.v.x, q.v.y - 12, ORO, 26, 18, 1); B.fx.ring(q.v.x, q.v.y, ORO, 44, .6); } B.g.flash(); await B.w(480); },
});
Object.assign(COMBO, {
  async attaccoOt(B, a, b, x, y) { a.pose = 'cast'; Audio.sfx('cast'); for (let i = 0; i < 4; i++) B.fx.ring(x, y, ROSSO, 60 - i * 13, .5); await B.w(320); b.pose = 'atk'; await dash(B, b, x - 26, y + 6, .16, LAMA); Audio.sfx('slash'); B.fx.burst(x, y - 12, LAMA, 24, 150, .5, 4, 20); await dash(B, b, x - 30, y + 30, .14, LAMA); await dash(B, a, x - 22, y - 2, .16, ORO); a.pose = 'atk'; Audio.sfx('smash'); quake(B, 2.2); B.fx.petals(x, y - 18, ORO, 34, 30, 1.1); B.g.flash(); B.fx.ring(x, y, ORO, 64, .5); await B.w(460); },
});
