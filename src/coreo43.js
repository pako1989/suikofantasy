// Coreografia di «Una parola l'una». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, FERRO = [.75, .8, .9], BRACE = [1, .62, .25], ORO = [1, .85, .5];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Quattro colpi, come i cardini di una porta. Il quinto è il chiavistello, e arriva la luce da dentro
  async tieneGf(B, u) { const v = u.v, L = amici(B); await charge(B, v, BRACE, .4); v.pose = 'atk'; for (let i = 0; i < 4; i++) { Audio.sfx('hit'); quake(B, .7); const q = L[i % L.length].v; B.fx.ring(q.x, q.y, FERRO, 30 + i * 9, .35); B.fx.burst(v.x + 12, v.y - 14, BRACE, 22, 120, .5, 4, 40); await B.w(230); } Audio.sfx('door'); await B.w(180); Audio.sfx('heal'); for (const q of L) { B.fx.petals(q.v.x, q.v.y - 12, ORO, 30, 18, 1); B.fx.ring(q.v.x, q.v.y, ORO, 40, .6); } B.g.flash(); await B.w(460); },
});
Object.assign(COMBO, {
  async ferroCaldoGf(B, a, b, x, y) { await dash(B, b, x - 24, y + 8, .18, FERRO); b.pose = 'atk'; Audio.sfx('hit'); B.fx.ring(x, y, FERRO, 26, .4); await B.w(260); a.pose = 'atk'; await dash(B, a, x + 24, y - 8, .2, BRACE); for (let i = 0; i < 3; i++) { Audio.sfx(i < 2 ? 'hit' : 'smash'); quake(B, .8 + i * .8); B.fx.burst(x, y - 14, BRACE, 40 + i * 30, 160, .8, 6, 60); await B.w(190); } Audio.sfx('crit'); B.g.flash(); B.fx.ring(x, y, BRACE, 66, .5); await B.w(420); },
});
