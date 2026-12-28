// Coreografia di «Cose spaiate», capitolo 2. Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, ORO = [1, .85, .4], CROSTA = [.9, .62, .32], FARINA = [1, .97, .9];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Quattro colpi di tamburo: a ogni colpo si alza qualcuno, all'ultimo tutti
  async svegliaDl(B, u) { const v = u.v, L = amici(B); await charge(B, v, ORO, .4); v.pose = 'cast'; for (let i = 0; i < 4; i++) { Audio.sfx('smash'); B.fx.ring(v.x, v.y, i === 3 ? ORO : FARINA, 34 + i * 26, .5); quake(B, .5 + i * .3); const q = L[i % L.length]; B.fx.burst(q.v.x, q.v.y - 18, CROSTA, 14, 80, .4, 4, 10); await B.w(i === 2 ? 420 : 240); } Audio.sfx('heal'); for (const q of L) { B.fx.petals(q.v.x, q.v.y - 16, ORO, 20, 22, 1); B.fx.ring(q.v.x, q.v.y, ORO, 40, .6); } B.g.flash(); await B.w(480); },
});
Object.assign(COMBO, {
  // Due tagli dritti, uno a testa; il terzo, storto, insieme
  async stortoDl(B, a, b, x, y) { a.pose = b.pose = 'wind'; Audio.sfx('buff'); await B.w(240); await dash(B, a, x - 22, y + 2, .18, CROSTA); a.pose = 'atk'; Audio.sfx('slash'); B.fx.slash(x - 10, y - 14, FARINA, 0, 80); await B.w(200); await dash(B, b, x + 22, y + 2, .18, FARINA); b.pose = 'atk'; Audio.sfx('slash'); B.fx.slash(x + 10, y - 14, FARINA, 0, 80); await B.w(300); Audio.sfx('smash'); quake(B, 2.4); B.fx.slash(x, y - 14, ORO, .9, 120); B.fx.burst(x, y - 14, FARINA, 34, 120, .7, 6, 16); B.fx.ring(x, y, CROSTA, 66, .5); B.g.flash(); await B.w(460); },
});
