// Coreografia di «Mentono tutti». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, LUME = [1, .8, .44], CARTA = [.95, .93, .86], ROSSO = [.72, .22, .28], CUOIO = [.74, .52, .34];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Undici finestre che si accendono una alla volta intorno ai compagni, a tempo di tamburo
  async undiciSl(B, u) { const v = u.v, L = amici(B); await charge(B, v, CUOIO, .4); v.pose = 'cast'; for (let i = 0; i < 11; i++) { const q = L[i % L.length].v, a = i * 2.3; Audio.sfx(i % 4 ? 'passo' : 'hit'); B.fx.ring(v.x, v.y, CUOIO, 20 + i * 2, .25); B.fx.ring(q.x + Math.cos(a) * 44, q.y - 10 + Math.sin(a) * 24, LUME, 9, 1.1); await B.w(85); } Audio.sfx('heal'); for (const q of L) { B.fx.petals(q.v.x, q.v.y - 12, LUME, 28, 18, 1); B.fx.ring(q.v.x, q.v.y, LUME, 36, .6); } Audio.sfx('buff'); B.g.flash(); await B.w(460); },
});
Object.assign(COMBO, {
  async verbaleSl(B, a, b, x, y) { b.pose = 'cast'; for (let i = 0; i < 4; i++) { Audio.sfx('hit'); B.fx.ring(b.x, b.y - 8, CUOIO, 22 + i * 6, .3); B.fx.ring(x, y, CARTA, 60 - i * 12, .4); await B.w(130); } a.pose = 'atk'; await dash(B, a, x - 24, y + 4, .14, ROSSO); Audio.sfx('ice'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.4); B.fx.burst(x, y - 14, CARTA, 90, 190, 1, 8, 60); B.fx.ring(x, y, ROSSO, 62, .5); await B.w(430); },
});
