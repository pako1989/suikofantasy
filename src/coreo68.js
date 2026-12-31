// Il Gioco dell'Oca del Conte: le animazioni. Un metro che scatta, quattordici oche, undici anni di posta.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake, near } = mattoni, ORO = [1, .84, .4], CARTA = [.96, .93, .84], VIOLA = [.74, .56, .9], CIELO = [.5, .76, 1], ROSSO = [.9, .3, .32], ERBA = [.6, .9, .6];
const nemici = B => B.core.units.filter(q => q.side && q.pv > 0), amici = B => B.core.units.filter(q => !q.side && !q.fermo && q.pv > 0);
Object.assign(RIS, {
  // Scrive tre voci, tira la riga, e il totale cade
  async totaleOc(B, u, x, y) { const v = u.v; await charge(B, v, VIOLA, .4); v.pose = 'cast'; for (let i = 0; i < 3; i++) { Audio.sfx('knock'); B.fx.gather(x, y - 50 + i * 12, CARTA, 12, 40, .3); await B.w(170); } Audio.sfx('time'); B.fx.slash(x, y - 14, ORO, 0, 120); await B.w(320); v.pose = 'atk'; Audio.sfx('crit'); B.g.flash(); quake(B, 2.4); B.fx.burst(x, y - 16, VIOLA, 70, 180, 1, 8, 60); B.fx.ring(x, y, ORO, 62, .5); await B.w(420); },
  // Un fischio, e ne arrivano tredici
  async quattordiciOc(B, u) { const v = u.v; await charge(B, v, CIELO, .3); v.pose = 'wind'; Audio.sfx('fischietto'); await B.w(420); v.pose = 'atk'; for (let i = 0; i < 13; i++) { const q = nemici(B)[i % Math.max(1, nemici(B).length)]; if (!q) break; Audio.sfx(i % 3 ? 'wind' : 'slash'); B.fx.slash(q.v.x, q.v.y - 18 - i % 4 * 5, CARTA, i % 2 ? .5 : -.5, 60); B.fx.burst(q.v.x, q.v.y - 20, CARTA, 9, 90, .5, 4, 30); quake(B, .5); await B.w(75); } Audio.sfx('crit'); B.g.flash(); quake(B, 2.4); for (const q of nemici(B)) B.fx.ring(q.v.x, q.v.y, CIELO, 54, .5); await B.w(420); },
  // Rovescia la borsa
  async arretratiOc(B, u, x, y) { const v = u.v; await charge(B, v, CARTA, .4); v.pose = 'wind'; for (let i = 0; i < 6; i++) { Audio.sfx('borsa'); B.fx.rise(v.x + (i - 3) * 6, v.y - 30, CARTA, 8, 30, .7); await B.w(80); } await B.w(260); v.pose = 'atk'; for (let i = 0; i < 5; i++) { Audio.sfx('knock'); B.fx.burst(x + (i - 2) * 14, y - 24, CARTA, 18, 110, .7, 6, 60); quake(B, .8); await B.w(80); } Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.6); B.fx.burst(x, y - 12, ROSSO, 40, 170, .9, 7, 50); B.fx.ring(x, y, CARTA, 64, .5); await B.w(420); },
});
Object.assign(COMBO, {
  async regolaOc(B, a, b, x, y) { a.pose = 'cast'; b.pose = 'wind'; for (let i = 0; i < 3; i++) { Audio.sfx('borsa'); B.fx.gather(a.x, a.y - 26, CARTA, 12, 36, .3); await B.w(150); } Audio.sfx('fischietto'); await B.w(320); await dash(B, b, near(B, x, -1) - 8, y, .16, CIELO); b.pose = 'atk'; Audio.sfx('time'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.4); B.fx.slash(x, y - 18, ORO, .6, 110); B.fx.burst(x, y - 16, CARTA, 60, 180, 1, 8, 60); B.fx.ring(x, y, VIOLA, 60, .6); await B.w(430); },
  async consegnaOc(B, a, b) { a.pose = b.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('borsa'); B.fx.petals(q.v.x, q.v.y - 12, CARTA, 18, 18, 1); Audio.sfx('heal'); B.fx.ring(q.v.x, q.v.y, ERBA, 30, .5); await B.w(180); } await B.w(320); },
});
