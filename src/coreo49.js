// Coreografia di «Scusi il ritardo». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, CACO = [1, .6, .25], CARTA = [1, .96, .86], LAMA = [.85, .92, 1];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Il vapore di una scodella: sale piano, poi scalda tutti
  async ritardoSk(B, u) { const v = u.v, L = amici(B); await charge(B, v, CARTA, .4); v.pose = 'cast'; for (let i = 0; i < 3; i++) { B.fx.petals(v.x, v.y - 14 - i * 8, CARTA, 12, 12 + i * 5, 1); Audio.sfx('passo'); await B.w(200); } Audio.sfx('heal'); for (const q of L) { B.fx.petals(q.v.x, q.v.y - 12, CACO, 26, 18, 1); B.fx.ring(q.v.x, q.v.y, CACO, 42, .6); } B.g.flash(); await B.w(480); },
});
Object.assign(COMBO, {
  // Un passo, mezzo giro, giù
  async passoSk(B, a, b, x, y) { b.pose = 'atk'; await dash(B, b, x - 24, y + 6, .2, CARTA); Audio.sfx('passo'); B.fx.petals(x - 10, y - 6, CACO, 26, 34, 1); await B.w(180); await dash(B, b, x + 24, y + 4, .16, CARTA); B.fx.petals(x + 10, y - 6, CACO, 26, 34, 1); await B.w(160); a.pose = 'atk'; await dash(B, a, x, y + 10, .1, LAMA); Audio.sfx('crit'); quake(B, 1.6); B.fx.slash(x, y - 14, LAMA, 1.4, 110); B.g.flash(); B.fx.ring(x, y, LAMA, 60, .5); await B.w(460); },
});
