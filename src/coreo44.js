// Coreografia di «Manca qualcosa». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, MIELE = [1, .75, .3], FOGLIA = [.65, .8, .65], LAMA = [.85, .9, 1], CARTA = [1, .95, .85];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Due foglie a testa, poi il miele: prima un anello pallido per ciascuno, poi uno d'oro per tutti insieme
  async servitoFs(B, u) { const v = u.v, L = amici(B); await charge(B, v, MIELE, .4); v.pose = 'cast'; for (const q of L) { Audio.sfx('ok'); B.fx.ring(q.v.x, q.v.y, FOGLIA, 26, .45); B.fx.petals(q.v.x, q.v.y - 14, FOGLIA, 10, 14, .9); await B.w(240); } await B.w(160); Audio.sfx('heal'); for (const q of L) { B.fx.petals(q.v.x, q.v.y - 12, MIELE, 28, 18, 1); B.fx.ring(q.v.x, q.v.y, MIELE, 42, .6); } B.g.flash(); await B.w(480); },
});
Object.assign(COMBO, {
  async contoFs(B, a, b, x, y) { for (let i = 0; i < 3; i++) { await dash(B, a, x + (i % 2 ? 22 : -22), y + 6 - i * 6, .13, LAMA); a.pose = 'atk'; Audio.sfx('slash'); B.fx.burst(x, y - 12, LAMA, 24, 150, .5, 4, 20); } b.pose = 'atk'; await dash(B, b, x - 24, y + 8, .2, CARTA); Audio.sfx('smash'); quake(B, 2.2); B.fx.petals(x, y - 18, CARTA, 34, 30, 1.1); B.g.flash(); B.fx.ring(x, y, CARTA, 64, .5); await B.w(460); },
});
