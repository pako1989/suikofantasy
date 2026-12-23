// Coreografie del capitolo 5: il colpo finale di Ilaria e le sue combo. Stesse regole di coreo.js.
import { TAU } from './util.js';
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, charge, quake, near } = mattoni, ACC = [.62, .8, 1];
const amici = B => B.core.units.filter(q => !q.side && q.pv > 0);
Object.assign(RIS, {
  // Un colpo per ogni inverno: le ombre di Ilaria arrivano da ogni lato, lei per ultima, senza fretta
  async novantanove(B, u, x, y) {
    const v = u.v; await charge(B, v, ACC, .45); B.dimT = .1; v.a = .15; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .3, px = x + Math.cos(a) * 78, py = y + Math.sin(a) * 34; B.ghosts.push({ look: 'ilaria', fr: 'hit', flip: px > x, x: px, y: py, t: 0, d: .34, tint: i % 3 ? ACC : V.ros, blob: 0 }); B.fx.beam(px, py - 14, x - Math.cos(a) * 40, y - 14 - Math.sin(a) * 18, i % 3 ? ACC : V.bia, .24, 3); Audio.sfx('slash'); quake(B, .2 + i * .05); await B.w(85); }
    await B.w(160); v.a = 1; v.pose = 'wind'; v.x = near(B, x, -1) - 60; v.y = y; B.fx.ring(v.x, v.y, V.bia, 30, .5); await B.w(260); await dash(B, v, x + 52, y, .1, ACC); v.pose = 'idle'; await B.w(240); B.fx.slash(x, y - 14, V.bia, .2, 140); B.fx.slash(x, y - 14, V.ros, -.5, 100, .05); Audio.sfx('crit'); quake(B, 1.2);
  },
});
Object.assign(COMBO, {
  async lezionefinita(B, a, b, x, y) { a.pose = b.pose = 'wind'; B.fx.ring(a.x, a.y, V.ver, 28, .5); B.fx.ring(b.x, b.y, ACC, 28, .5); Audio.sfx('passo'); await B.w(320); dash(B, a, x + 44, y + 10, .14, V.ver); await dash(B, b, x - 44, y - 6, .14, ACC); B.fx.slash(x, y - 14, V.ver, .6, 110); B.fx.slash(x, y - 14, ACC, -.6, 110, .06); Audio.sfx('crit'); quake(B, 1); await B.w(180); B.fx.falcon(x - 120, y + 50, x + 60, y - 40, V.bia, .4, 1.3); Audio.sfx('wind'); await B.w(220); },
  async treccia(B, a, b, x, y) { charge(B, a, V.vio, .4); await charge(B, b, V.ros, .4); for (let k = 0; k < 9; k++) for (const [i, c] of [V.vio, ACC, V.ros].entries()) { const h = k * 13 - 58, w = Math.sin(k * .9 + i * 2.09) * 26; B.fx.beam(x + h, y - 16 + w, x + h + 13, y - 16 + Math.sin((k + 1) * .9 + i * 2.09) * 26, c, .8 - k * .03, 4); if (!i) await B.w(38); } Audio.sfx('time'); B.g.r.post.wave = .7; await B.w(260); B.g.r.post.wave = 0; B.fx.burst(x, y - 12, V.vio, 40, 90, .7, 6); quake(B, .9); },
  async quarantuno(B, a, b) { charge(B, a, V.ver, .45); await charge(B, b, V.oro, .45); amici(B).forEach((q, i) => { B.fx.cross(q.v.x, q.v.y - 44, V.ver, .8, i * .08); B.fx.rise(q.v.x, q.v.y, V.oro, 10, 18, .8); }); Audio.sfx('heal'); await B.w(520); },
  async allieva(B, a, b, x, y) { await charge(B, a, V.oro, .35); for (let i = -2; i < 3; i++) for (let j = -1; j < 2; j++) if ((i + j) % 2 === 0) B.fx.ring(x + i * 24, y + j * 24, i % 2 ? V.oro : ACC, 14, .7, (i + 2) * .06); Audio.sfx('ok'); await B.w(380); await dash(B, b, x - 50, y, .14, ACC); B.fx.slash(x, y - 14, ACC, 0, 130); B.fx.slash(x, y - 6, V.oro, .1, 130, .05); Audio.sfx('smash'); quake(B, 1); },
});
