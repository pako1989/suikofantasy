// Braccia in alto: le animazioni. Vapore, ferro, e una curva fatta a piedi.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake, near } = mattoni, VAPORE = [.94, .94, .96], FUOCO = [1, .64, .28], RAME = [.86, .48, .28], CIELO = [.5, .82, 1], ORO = [1, .84, .4], ERBA = [.6, .9, .6];
const nemici = B => B.core.units.filter(q => q.side && q.pv > 0), amici = B => B.core.units.filter(q => !q.side && !q.fermo && q.pv > 0);
Object.assign(RIS, {
  // Un quarto di giro: prima il fischio, poi tutto il vapore del campo
  async aperturaGg(B, u, x, y) { const v = u.v; await charge(B, v, VAPORE, .4); await dash(B, v, near(B, x, -1) - 10, y, .18, VAPORE); v.pose = 'wind'; Audio.sfx('scricchiolio'); await B.w(320); v.pose = 'atk'; Audio.sfx('fischio'); for (let i = 0; i < 6; i++) { B.fx.rise(x + (i - 2.5) * 13, y - 8, VAPORE, 12, 22, .8); quake(B, .4); await B.w(80); } Audio.sfx('crit'); B.g.flash(); quake(B, 2.2); B.fx.burst(x, y - 24, VAPORE, 80, 190, 1.1, 9, 80); B.fx.ring(x, y, CIELO, 60, .6); await B.w(420); },
  // Le alza, e per un momento non succede niente
  async bracciaGg(B, u) { const v = u.v; await charge(B, v, RAME, .5); v.pose = 'wind'; for (let i = 0; i < 3; i++) { B.fx.ring(v.x, v.y - 60, ORO, 24 + i * 10, .5); Audio.sfx('ulula'); await B.w(240); } await B.w(260); v.pose = 'atk'; Audio.sfx('quake'); Audio.sfx('smash'); B.g.flash(); quake(B, 3); for (const q of nemici(B)) { B.fx.burst(q.v.x, q.v.y - 6, RAME, 44, 170, 1, 8, 50); B.fx.ring(q.v.x, q.v.y, VAPORE, 52, .6); } await B.w(460); },
  // Tre colpi piccoli e uno no
  async padronaGg(B, u, x, y) { const v = u.v; await charge(B, v, ORO, .4); await dash(B, v, near(B, x, -1) - 8, y, .22, ORO); for (let i = 0; i < 3; i++) { v.pose = i % 2 ? 'wind' : 'atk'; Audio.sfx('knock'); B.fx.burst(x, y - 14, ORO, 14, 70, .4, 5, 24); quake(B, .5); await B.w(150); } v.pose = 'wind'; await B.w(340); v.pose = 'atk'; Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.8); B.fx.burst(x, y - 10, FUOCO, 70, 190, 1, 8, 60); B.fx.ring(x, y, ORO, 64, .5); await B.w(420); },
  // Zigzag, frenata, fulmine
  async saettaGg(B, u, x, y) { const v = u.v, x0 = v.x, y0 = v.y; await charge(B, v, CIELO, .3); for (const [k, s] of [[.3, -22], [.55, 24], [.8, -14]]) { Audio.sfx('wind'); await dash(B, v, x0 + (x - x0) * k, y0 + (y - y0) * k + s, .1, CIELO); } v.pose = 'atk'; Audio.sfx('bolt'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.2); B.fx.slash(x, y - 20, ORO, .8, 110); B.fx.burst(x, y - 16, CIELO, 60, 190, .8, 7, 60); B.fx.ring(x, y, ORO, 54, .5); await B.w(420); },
});
Object.assign(COMBO, {
  async caldaiaGg(B, a, b, x, y) { const e = a.cre ? b : a, c = a.cre ? a : b; e.pose = 'atk'; for (let i = 0; i < 4; i++) { Audio.sfx('knock'); B.fx.gather(c.x, c.y - 34, FUOCO, 16, 40, .3); await B.w(130); } c.pose = 'wind'; B.fx.ring(c.x, c.y - 34, FUOCO, 44, .4); Audio.sfx('fire'); await B.w(260); c.pose = 'atk'; await dash(B, c, x - 30, y + 2, .2, FUOCO); Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.8); B.fx.burst(x, y - 16, FUOCO, 84, 200, 1.1, 9, 80); B.fx.rise(x, y, VAPORE, 30, 40, 1); await B.w(440); },
  async casaGg(B, a, b) { a.pose = b.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('heal'); B.fx.petals(q.v.x, q.v.y - 10, ORO, 22, 18, 1); B.fx.ring(q.v.x, q.v.y, ERBA, 30, .5); await B.w(180); } await B.w(320); },
});
