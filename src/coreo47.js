// Coreografia di «Sotto la terza asse». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, ORO = [1, .82, .45], CALCE = [.95, .92, .84], LEGNO = [.8, .56, .34], VERDE = [.6, .9, .5], FUOCO = [1, .55, .25];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  // Quattro colpi sotto i piedi, uno per muro, e poi reggono tutti insieme
  async inPiediAs(B, u) { const v = u.v; await charge(B, v, ORO, .45); v.pose = 'cast'; for (const [x, y] of [[-46, -8], [46, -8], [-46, 34], [46, 34]]) { Audio.sfx('knock'); B.fx.burst(v.x + x, v.y + y, CALCE, 10, 90, .5, 3, 30); B.fx.ring(v.x + x, v.y + y, LEGNO, 20, .5); await B.w(170); } Audio.sfx('heal'); quake(B, 1); for (const q of amici(B)) { B.fx.ring(q.v.x, q.v.y, ORO, 46, .7); B.fx.petals(q.v.x, q.v.y - 14, CALCE, 22, 18, 1); } B.g.flash(); await B.w(500); },
});
Object.assign(COMBO, {
  async nozzeAs(B, a, b, x, y) { b.pose = 'cast'; Audio.sfx('wind'); B.fx.petals(x, y - 60, CALCE, 40, 40, 1.4); await B.w(420); a.pose = 'atk'; await dash(B, a, x - 24, y, .18, LEGNO); Audio.sfx('smash'); quake(B, 2); B.fx.burst(x, y - 14, FUOCO, 26, 160, .6, 4, 30); B.g.flash(); B.fx.ring(x, y, ORO, 74, .6); await B.w(480); },
  async cortileAs(B, a, b, x, y) { a.pose = 'cast'; Audio.sfx('knock'); B.fx.ring(a.x, a.y, CALCE, 30, .4); await B.w(260); b.pose = 'atk'; await dash(B, b, x - 22, y + 4, .13, CALCE); for (let i = 0; i < 5; i++) { Audio.sfx('hit'); B.fx.burst(x + (i % 2 ? 9 : -9), y - 10 - i * 4, CALCE, 8, 110, .4, 3, 20); await B.w(95); } await dash(B, a, x + 22, y, .16, FUOCO); a.pose = 'atk'; Audio.sfx('smash'); quake(B, 2); B.g.flash(); B.fx.petals(x, y - 24, CALCE, 30, 30, 1.2); await B.w(460); },
  async scalaAs(B, a, b, x, y) { b.pose = 'atk'; for (let i = 0; i < 6; i++) { Audio.sfx('shot'); B.fx.burst(x + Math.sin(i * 2.4) * 34, y + Math.cos(i * 2.4) * 16 - 8, LEGNO, 8, 90, .4, 3, 30); await B.w(90); } a.pose = 'atk'; await dash(B, a, x - 24, y, .2, VERDE); Audio.sfx('bell'); quake(B, 1.8); B.fx.ring(x, y, VERDE, 80, .7); B.g.flash(); B.fx.burst(x, y - 12, VERDE, 24, 150, .6, 4, 20); await B.w(460); },
  async muroAs(B, a, b, x, y) { a.pose = 'cast'; b.pose = 'atk'; for (const [dx, dy] of [[-30, 10], [30, 10], [-30, -14], [30, -14]]) { Audio.sfx('knock'); B.fx.burst(x + dx, y + dy, CALCE, 8, 60, .5, 3, 20); await B.w(110); } await dash(B, a, x - 26, y, .18, ORO); a.pose = 'atk'; Audio.sfx('crollo'); quake(B, 2.8); B.g.flash(); B.fx.burst(x, y - 12, CALCE, 40, 190, .8, 5, 40); B.fx.ring(x, y, LEGNO, 84, .7); await B.w(520); },
  async tavolaAs(B, a, b) { b.pose = 'cast'; a.pose = 'cast'; Audio.sfx('cast'); await charge(B, b, VERDE, .4); for (const q of amici(B)) { Audio.sfx('buff'); B.fx.ring(q.v.x, q.v.y, VERDE, 34, .5); B.fx.petals(q.v.x, q.v.y - 14, VERDE, 14, 14, 1); await B.w(110); } Audio.sfx('heal'); B.g.flash(); await B.w(460); },
});
