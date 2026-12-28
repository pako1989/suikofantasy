// Coreografia di «Cose spaiate», capitolo 5. Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, FE = [.8, .85, .95], TE = [1, .8, .45], FU = [1, .5, .2];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Cerca il cacciavite, lo trova in mano, e avvita tutti
  async tuttofarePa(B, u) { const v = u.v; await charge(B, v, TE, .4); v.pose = 'cast'; for (const q of amici(B)) { for (let i = 0; i < 2; i++) { Audio.sfx('ok'); B.fx.slash(q.v.x, q.v.y - 18, FE, 1.2 + i, 20); await B.w(110); } B.fx.ring(q.v.x, q.v.y, TE, 26, .4); } Audio.sfx('heal'); B.g.flash(); for (const q of amici(B)) B.fx.ring(q.v.x, q.v.y, TE, 44, .6); await B.w(460); },
});
Object.assign(COMBO, {
  // Brando porta la pentola di corsa; Teo stringe il coperchio, e si abbassano tutti e due
  async coperchioPa(B, a, b, x, y) { Audio.sfx('buff'); await dash(B, b, x - 16, y + 2, .24, FU); b.pose = 'cast'; await dash(B, a, x + 14, y + 4, .2, TE); a.pose = 'atk'; for (let i = 0; i < 3; i++) { Audio.sfx('bolt'); B.fx.ring(x, y - 14, FE, 14 + i * 4, .25); await B.w(130); } a.pose = b.pose = 'hurt'; Audio.sfx('smash'); quake(B, 3); B.fx.ring(x, y, FU, 80, .5); B.fx.burst(x, y - 14, FU, 40, 150, .7, 7, 16); B.fx.burst(x, y - 14, TE, 20, 90, .6, 5, 12); B.g.flash(); await B.w(480); },
});
