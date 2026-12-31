// Non correre: le animazioni. Un conto fatto ad alta voce, un abete, un paio di trampoli e trentaquattro coperte.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake, near } = mattoni, ORO = [1, .84, .5], NEVE = [.9, .95, 1], VERDE = [.55, .85, .6], LEGNO = [.75, .55, .35], NERO = [.3, .26, .34], LANA = [.8, .72, .95];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo && q.pv > 0);
Object.assign(RIS, {
  // Li tocca uno per uno con la canna, da ferma
  async contoNc(B, u) { const v = u.v; await charge(B, v, ORO, .3); v.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('knock'); B.fx.ring(q.v.x, q.v.y, ORO, 26, .4); await B.w(210); } for (const q of amici(B)) { B.fx.rise(q.v.x, q.v.y - 8, VERDE, 16, 30, .8); B.fx.ring(q.v.x, q.v.y, VERDE, 34, .5); } Audio.sfx('heal'); await B.w(380); },
  // Tre colpi, un momento di silenzio, e poi viene giù
  async abeteNc(B, u, x, y) { const v = u.v; await charge(B, v, LEGNO, .35); for (let i = 0; i < 3; i++) { v.pose = 'wind'; await B.w(90); v.pose = 'atk'; Audio.sfx('hit'); B.fx.burst(v.x + 16, v.y - 18, LEGNO, 12, 90, .5, 4, 40); await B.w(130); } Audio.sfx('scricchiolio'); await B.w(420); Audio.sfx('smash'); B.g.flash(); quake(B, 3); B.fx.slash((v.x + x) / 2, (v.y + y) / 2 - 20, VERDE, 0, 150); B.fx.burst(x, y - 8, NEVE, 70, 170, 1, 8, 70); B.fx.ring(x, y, VERDE, 64, .6); await B.w(420); },
  // Sale sui trampoli, allarga le braccia, e per un momento è tutto vero
  async mascheraNc(B, u, x, y) { const v = u.v, x0 = v.x, y0 = v.y; await charge(B, v, NERO, .3); Audio.sfx('quake'); quake(B, 1.4); B.fx.rise(v.x, v.y, NERO, 40, 90, .8); await B.w(380); for (let i = 1; i < 4; i++) { Audio.sfx('passoP'); await dash(B, v, x0 + (x - 14 - x0) * i / 3, y0 + (y - y0) * i / 3, .13, NERO); await B.w(110); } v.pose = 'atk'; Audio.sfx('crit'); B.g.flash(); quake(B, 2.4); B.fx.burst(x, y - 20, NERO, 60, 170, .9, 9, 70); B.fx.slash(x, y - 34, ORO, 1.2, 120); await B.w(400); await dash(B, v, x0, y0, .18, NERO); },
  async trentaNc(B, u) { const v = u.v; await charge(B, v, LANA, .35); v.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('borsa'); B.fx.gather(q.v.x, q.v.y - 24, LANA, 18, 40, .4); await B.w(170); Audio.sfx('heal'); B.fx.ring(q.v.x, q.v.y, LANA, 32, .5); B.fx.rise(q.v.x, q.v.y - 8, ORO, 14, 24, .8); } await B.w(320); },
});
Object.assign(COMBO, {
  async alberiNc(B, a, b) { a.pose = b.pose = 'cast'; await B.w(500); for (const q of amici(B)) B.fx.rise(q.v.x, q.v.y - 10, NEVE, 14, 30, 1); Audio.sfx('heal'); await B.w(300); for (const q of amici(B)) B.fx.ring(q.v.x, q.v.y, VERDE, 30, .6); await B.w(320); },
  async gambeNc(B, a, b, x, y) { a.pose = b.pose = 'wind'; Audio.sfx('quake'); quake(B, 1.2); B.fx.rise(a.x, a.y, NERO, 40, 90, .7); await B.w(380); Audio.sfx('wind'); await Promise.all([dash(B, a, near(B, x, -1), y, .18, NERO), dash(B, b, near(B, x, -1) + 4, y - 22, .18, ORO)]); a.pose = b.pose = 'atk'; Audio.sfx('crit'); Audio.sfx('smash'); B.g.flash(); quake(B, 2.8); B.fx.burst(x, y - 14, NEVE, 60, 170, .9, 8, 60); B.fx.slash(x, y - 26, ORO, .7, 130); await B.w(420); },
});
