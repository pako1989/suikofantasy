// Coreografie di Holt, compagno nella storia «La Capitana». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, leap, charge, quake, near } = mattoni, FERRO = [.62, .72, .9];
const primo = (a, b, k) => a.look === k ? [a, b] : [b, a], amici = B => B.core.units.filter(q => !q.side && q.pv > 0);
Object.assign(RIS, {
  // Cammina, non corre. Una fila di scudi si chiude dietro di lui, poi la porta sbatte
  async ultimaguardia(B, u, x, y) {
    const v = u.v; await charge(B, v, FERRO, .4); B.dimT = .2; v.x = near(B, x, -1) - 46; v.y = y; for (let i = 0; i < 4; i++) { v.pose = i % 2 ? 'wind' : 'idle'; v.x += 11; Audio.sfx('passo'); quake(B, .15 + i * .08); await B.w(170); }
    for (let i = -2; i < 3; i++) { B.ghosts.push({ look: 'holt', fr: 'cast', flip: false, x: v.x - 12, y: y + i * 17, t: -.05 * Math.abs(i), d: .9, tint: FERRO, blob: 0 }); B.fx.beam(v.x + 8, y + i * 17 - 34, v.x + 8, y + i * 17, FERRO, .7, 6); } Audio.sfx('door'); await B.w(420);
    v.pose = 'hit'; B.dimT = 1; Audio.sfx('smash'); B.fx.cracks(x, y, V.oro, 70, .9); B.fx.burst(x, y - 10, FERRO, 36, 80, .6, 7, 30); quake(B, 1.3); await B.w(160);
  },
});
Object.assign(COMBO, {
  async portaefinestra(B, a, b, x, y) { const [i, h] = primo(a, b, 'ilaria'); h.pose = 'wind'; await dash(B, h, near(B, x, -1), y, .2, FERRO); h.pose = 'cast'; for (const k of [-14, 0, 14]) B.fx.beam(h.x + 8, y + k - 30, h.x + 8, y + k, FERRO, .7, 5); Audio.sfx('door'); await B.w(220); i.x = x + 70; i.y = y - 40; B.fx.ring(i.x, i.y, V.blu, 24, .4); await B.w(140); await dash(B, i, x - 30, y + 12, .11, V.blu); B.fx.slash(x, y - 14, V.bia, -.5, 120); h.pose = 'hit'; Audio.sfx('crit'); quake(B, 1); },
  async visitamedica(B, a, b) { const [n, h] = primo(a, b, 'nives'); h.pose = 'cast'; await charge(B, n, V.ver, .4); amici(B).forEach((q, i) => { B.fx.cross(q.v.x, q.v.y - 44, V.ver, .75, i * .12); B.fx.beam(q.v.x + 12, q.v.y - 34, q.v.x + 12, q.v.y, FERRO, .9, 5); }); Audio.sfx('heal'); await B.w(560); },
  async ordinecontrordine(B, a, b, x, y) { const [o, h] = primo(a, b, 'ottavia'); o.pose = 'cast'; for (const [dx, dy] of [[-46, -24], [46, 20], [0, 0]]) { B.fx.beam(o.x, o.y - 20, x + dx, y + dy, V.oro, .3, 4); B.fx.ring(x + dx, y + dy, V.oro, 22, .5); Audio.sfx('ok'); await B.w(210); } await leap(B, h, near(B, x, -1), y, 34, .34); h.pose = 'hit'; Audio.sfx('smash'); B.fx.cracks(x, y, V.oro, 60, .8); quake(B, 1); },
});
