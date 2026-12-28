// Coreografia di «Guado Secco». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, CARTA = [.95, .92, .82], INK = [.24, .24, .42], LUME = [1, .78, .4], NEVE = [.86, .93, 1], LEGNO = [.66, .46, .3];
// Una riga tracciata sul campo, da un punto all'altro
const riga = (B, x0, y0, x1, y1, t, c) => B.fx.add(t, k => { for (let i = 0; i < 9; i++) { const q = Math.min(1, k * 1.4) * i / 8; B.g.r.fx(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q, 6, 1, c, .9 * (1 - k * .5)); } }, 0, { base: Math.max(y0, y1) + 60 });
Object.assign(RIS, {
  // Sei case disegnate intorno ai compagni, una luce per finestra
  async vignaMp(B, u) { const v = u.v; await charge(B, v, CARTA, .5); v.pose = 'cast'; const L = B.core.units.filter(q => !q.side && !q.fermo); for (let i = 0; i < 6; i++) { const q = L[i % L.length].v, x = q.x + (i % 3 - 1) * 46, y = q.y - 18 + (i > 2 ? 34 : 0); riga(B, x - 13, y, x, y - 16, .9, CARTA); riga(B, x, y - 16, x + 13, y, .9, CARTA); riga(B, x - 13, y, x + 13, y, .9, CARTA); Audio.sfx('passo'); B.fx.ring(x, y - 4, LUME, 12, .7); await B.w(120); } Audio.sfx('heal'); for (const q of L) { B.fx.petals(q.v.x, q.v.y - 12, LUME, 26, 18, 1); B.fx.ring(q.v.x, q.v.y, LUME, 34, .6); } Audio.sfx('buff'); B.g.flash(); await B.w(460); },
});
Object.assign(COMBO, {
  async fontiMp(B, a, b, x, y) { b.pose = 'cast'; Audio.sfx('time'); for (let i = 0; i < 4; i++) { riga(B, b.x, b.y - 20, x + (i - 1.5) * 34, y + (i % 2 ? 12 : -16), .8, INK); await B.w(90); } await B.w(200); a.pose = 'atk'; await dash(B, a, x - 24, y + 4, .14, LEGNO); Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.6); B.fx.burst(x, y - 14, NEVE, 80, 190, 1, 8, 60); B.fx.ring(x, y, INK, 66, .5); B.fx.ring(x, y, CARTA, 46, .5); await B.w(430); },
});
