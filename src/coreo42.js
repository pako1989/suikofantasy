// Coreografia di «Dove finiscono i passi». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, NEVE = [.92, .97, 1], PELO = [.68, .72, .82], BRACE = [1, .74, .4];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Sedici cerchi di fiato, uno per inverno, che si stringono intorno a chi ha freddo
  async sediciRn(B, u) { const v = u.v, L = amici(B); await charge(B, v, PELO, .4); v.pose = 'cast'; Audio.sfx('wind'); for (let i = 0; i < 16; i++) { const q = L[i % L.length].v; B.fx.ring(q.x, q.y, i % 2 ? NEVE : PELO, 70 - i * 3, .4); if (i % 4 === 0) Audio.sfx('passo'); await B.w(62); } Audio.sfx('heal'); for (const q of L) { B.fx.petals(q.v.x, q.v.y - 12, BRACE, 28, 18, 1); B.fx.ring(q.v.x, q.v.y, BRACE, 36, .6); } Audio.sfx('buff'); B.g.flash(); await B.w(460); },
});
Object.assign(COMBO, {
  async trazaRn(B, a, b, x, y) { Audio.sfx('wind'); B.fx.petals(x, y - 10, NEVE, 40, 20, 1); await B.w(200); a.pose = b.pose = 'atk'; await Promise.all([dash(B, b, x + 26, y - 8, .16, PELO), dash(B, a, x - 26, y + 8, .16, NEVE)]); Audio.sfx('slash'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.4); B.fx.burst(x, y - 14, NEVE, 90, 190, 1, 8, 60); B.fx.ring(x, y, PELO, 62, .5); await B.w(430); },
});
