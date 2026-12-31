// Coreografie di «Le seconde scelte». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, ORO = [1, .84, .4], ACQUA = [.5, .78, .96], VIOLA = [.72, .46, .95], BIANCO = [.94, .96, 1], ROSSO = [.9, .36, .26];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  async albaSz(B, u) { const v = u.v; await charge(B, v, ORO, .4); v.pose = 'cast'; const L = [BIANCO, ORO, ROSSO, VIOLA]; let i = 0; for (const q of amici(B)) { Audio.sfx('bell'); B.fx.gather(q.v.x, q.v.y - 18, L[i++ % 4], 28, 34, .5); B.fx.ring(q.v.x, q.v.y, ORO, 38, .5); await B.w(230); } Audio.sfx('heal'); B.g.flash(); B.fx.petals(v.x, v.y - 40, BIANCO, 30, 46, 1); await B.w(520); },
});
Object.assign(COMBO, {
  async lenzuoloSz(B, a, b, x, y) { a.pose = 'cast'; Audio.sfx('wind'); B.fx.petals(x, y - 26, BIANCO, 40, 30, 1); B.fx.ring(x, y, ACQUA, 60, .5); await B.w(360); b.pose = 'atk'; await dash(B, b, x + 22, y + 4, .15, ORO); for (let i = 0; i < 3; i++) { Audio.sfx('hit'); B.fx.burst(x, y - 12, BIANCO, 16, 90, .4, 5); quake(B, 1); await B.w(130); } Audio.sfx('smash'); quake(B, 2.6); B.g.flash(); B.fx.burst(x, y - 8, ACQUA, 54, 160, .8, 7, 60); await B.w(460); },
  async cavalloSz(B, a, b, x, y) { a.pose = 'cast'; Audio.sfx('buff'); B.fx.rise(a.x, a.y, BIANCO, 14, 12, .5); await B.w(260); b.pose = 'atk'; await dash(B, b, x - 60, y - 22, .14, ROSSO); Audio.sfx('no'); await B.w(200); await dash(B, b, x + 14, y + 4, .16, ROSSO); Audio.sfx('smash'); Audio.sfx('crit'); quake(B, 2.8); B.g.flash(); B.fx.burst(x, y - 10, ROSSO, 60, 170, .8, 7, 60); await B.w(480); },
  async cortinaSz(B, a, b, x, y) { b.pose = 'cast'; Audio.sfx('fire'); B.fx.burst(x, y - 6, VIOLA, 46, 70, 1, 9, 40); await B.w(380); a.pose = 'atk'; await dash(B, a, x - 20, y + 4, .15, ROSSO); Audio.sfx('slash'); B.fx.slash(x, y - 14, ORO, 1.4, 100); quake(B, 2.2); B.g.flash(); B.fx.ring(x, y, VIOLA, 80, .6); await B.w(460); },
  async nebbiaSz(B, a, b, x, y) { b.pose = 'cast'; Audio.sfx('fire'); B.fx.burst(x, y - 6, VIOLA, 46, 70, 1, 9, 40); await B.w(320); a.pose = 'atk'; await dash(B, a, x + 20, y + 4, .16, ORO); Audio.sfx('quake'); B.fx.ring(x, y, ORO, 90, .6); Audio.sfx('smash'); quake(B, 3); B.g.flash(); B.fx.burst(x, y - 8, ORO, 50, 150, .8, 7, 60); await B.w(460); },
});
