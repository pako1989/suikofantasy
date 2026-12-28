// Coreografia di «A primavera». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, MELA = [1, .5, .4], ERBA = [.6, .85, .45], FIORE = [1, .95, .9], ORO = [1, .85, .4], POLVERE = [.8, .7, .55];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Una mela a testa, che arriva dall'alto; poi la primavera intorno a tutti
  async biadaDb(B, u) { const v = u.v, L = amici(B); await charge(B, v, ERBA, .4); v.pose = 'cast'; for (const q of L) { Audio.sfx('passo'); B.fx.beam(q.v.x, q.v.y - 90, q.v.x, q.v.y - 20, MELA, .25, 5); B.fx.burst(q.v.x, q.v.y - 18, MELA, 14, 80, .4, 4, 10); await B.w(230); } Audio.sfx('heal'); for (let i = 0; i < 3; i++) for (const q of L) B.fx.petals(q.v.x + (i - 1) * 16, q.v.y - 16, i % 2 ? FIORE : ERBA, 12, 20, 1); for (const q of L) B.fx.ring(q.v.x, q.v.y, ORO, 40, .6); B.g.flash(); await B.w(520); },
});
Object.assign(COMBO, {
  // Prima lei, poi lui: arrivano insieme per la prima volta
  async conCavalloDb(B, a, b, x, y) { const O = a.cre ? b : a, P = a.cre ? a : b; O.pose = 'wind'; Audio.sfx('buff'); B.fx.ring(O.x, O.y, ORO, 34, .4); await B.w(260); for (let i = 0; i < 4; i++) { B.fx.burst(P.x + (x - P.x) * i / 4, P.y + 4, POLVERE, 12, 60, .5, 5, 12); Audio.sfx('passo'); await B.w(90); } await Promise.all([dash(B, P, x - 20, y + 8, .22, POLVERE), dash(B, O, x + 20, y - 4, .22, ORO)]); O.pose = P.pose = 'atk'; Audio.sfx('smash'); quake(B, 2.4); B.fx.slash(x, y - 14, ORO, .5, 110); B.fx.petals(x, y - 16, FIORE, 36, 34, 1.1); B.fx.ring(x, y, POLVERE, 66, .5); B.g.flash(); await B.w(460); },
});
