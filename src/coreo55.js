// Coreografia di «Cose spaiate», capitolo 4. Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, AZZ = [.5, .75, 1], TE = [1, .8, .45], CARTA = [1, .97, .9];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Chiama i numeri: a ognuno si accende una lampadina sopra la testa
  async apertoUf(B, u) { const v = u.v; await charge(B, v, AZZ, .4); v.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('bell'); B.fx.ring(q.v.x, q.v.y - 30, AZZ, 18, .5); B.fx.petals(q.v.x, q.v.y - 16, TE, 16, 20, 1); await B.w(300); } Audio.sfx('heal'); B.g.flash(); for (const q of amici(B)) B.fx.ring(q.v.x, q.v.y, TE, 44, .6); await B.w(460); },
});
Object.assign(COMBO, {
  // Vera sceglie il foglio giusto fra tanti; Dora ci salta sopra e timbra
  async praticaCUf(B, a, b, x, y) { a.pose = 'cast'; Audio.sfx('buff'); await charge(B, a, AZZ, .35); for (let i = 0; i < 4; i++) { Audio.sfx('ok'); B.fx.slash(x - 30 + i * 20, y - 34, CARTA, 1.4, 26); await B.w(120); } B.fx.ring(x, y - 14, AZZ, 26, .6); await B.w(200); await dash(B, b, x - 14, y + 2, .2, TE); b.pose = 'atk'; Audio.sfx('smash'); quake(B, 2.6); B.fx.ring(x, y, TE, 70, .5); B.fx.burst(x, y - 14, CARTA, 36, 130, .7, 6, 16); B.g.flash(); await B.w(460); },
});
