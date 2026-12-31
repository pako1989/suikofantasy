// Il primo nome: le animazioni di Holt giovane e della sergente Loris.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake, near } = mattoni, FERRO = [.62, .72, .9], LUCE = [1, .84, .5], TERRA = [.8, .66, .46];
Object.assign(RIS, {
  // Pianta i piedi (uno fa male), aspetta, e la porta la chiude lui
  async ultimaguardiaPn(B, u, x, y) { const v = u.v; await charge(B, v, FERRO, .4); v.x = near(B, x, -1) - 40; v.y = y; for (let i = 0; i < 3; i++) { v.pose = i % 2 ? 'wind' : 'idle'; v.x += 12; Audio.sfx('passo'); quake(B, .15); await B.w(190); } v.pose = 'atk'; Audio.sfx('smash'); B.fx.cracks(x, y, FERRO, 60, .9); B.fx.burst(x, y - 10, LUCE, 34, 80, .6, 7, 30); quake(B, 1.2); await B.w(260); },
  // Un colpo di bastone per terra, e uno al lupo
  async congedoPn(B, u, x, y) { const v = u.v; await charge(B, v, LUCE, .4); v.pose = 'cast'; Audio.sfx('knock'); B.fx.ring(v.x, v.y, LUCE, 40, .5); await B.w(300); v.pose = 'atk'; await dash(B, v, near(B, x, -1) - 6, y, .14, TERRA); Audio.sfx('crit'); B.fx.slash(x, y - 14, LUCE, 1.4, 100); B.fx.burst(x, y - 10, TERRA, 40, 110, .7, 7, 40); quake(B, 1.6); await B.w(380); },
});
Object.assign(COMBO, {
  async duelanternePn(B, a, b, x, y) { a.pose = 'cast'; b.pose = 'cast'; Audio.sfx('fire'); B.fx.gather(a.x, a.y - 20, LUCE, 24, 34, .5); B.fx.gather(b.x, b.y - 20, LUCE, 24, 34, .5); await B.w(420); a.pose = b.pose = 'atk'; await Promise.all([dash(B, a, x - 24, y + 4, .16, FERRO), dash(B, b, x + 24, y + 4, .16, LUCE)]); Audio.sfx('smash'); B.fx.slash(x, y - 14, LUCE, 1.3, 100); B.fx.burst(x, y - 12, LUCE, 50, 150, .8, 7, 50); quake(B, 2); await B.w(460); },
});
