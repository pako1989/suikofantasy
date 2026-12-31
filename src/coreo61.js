// Coreografie di «La versione ufficiale». Stesse regole di coreo.js: quelle del libro esagerano, quelle vere no.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, SOLE = [1, .88, .5], ROSSO = [.94, .34, .34], ZUPPA = [.92, .66, .36], PIOGGIA = [.5, .72, .86], LANA = [.66, .78, .8];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo);
Object.assign(RIS, {
  async gloriaVu(B, u, x, y) { const v = u.v; Audio.sfx('buff'); await charge(B, v, SOLE, .5); for (let i = 0; i < 3; i++) { Audio.sfx('bell'); B.fx.ring(v.x, v.y - 10, SOLE, 40 + i * 26, .5); await B.w(150); } v.pose = 'atk'; await dash(B, v, x - 26, y + 4, .14, SOLE); Audio.sfx('crit'); quake(B, 3); B.g.flash(); B.fx.burst(x, y - 14, SOLE, 80, 200, 1, 8, 70); B.fx.ring(x, y, ROSSO, 100, .7); await B.w(520); },
  async minestraVu(B, u) { const v = u.v; v.pose = 'cast'; Audio.sfx('fire'); B.fx.gather(v.x, v.y - 14, ZUPPA, 30, 40, .6); await B.w(420); for (const q of amici(B)) { Audio.sfx('heal'); B.fx.petals(q.v.x, q.v.y - 14, ZUPPA, 20, 16, 1); B.fx.ring(q.v.x, q.v.y, LANA, 34, .5); await B.w(230); } await B.w(420); },
});
Object.assign(COMBO, {
  async paginaVu(B, a, b, x, y) { a.pose = b.pose = 'cast'; Audio.sfx('buff'); B.fx.gather(x, y - 20, SOLE, 50, 80, .6); await B.w(420); a.pose = b.pose = 'atk'; await Promise.all([dash(B, a, x - 26, y + 4, .15, ROSSO), dash(B, b, x + 26, y + 4, .15, SOLE)]); Audio.sfx('crit'); quake(B, 3); B.g.flash(); B.fx.burst(x, y - 14, SOLE, 90, 190, 1, 8, 70); B.fx.ring(x, y, ROSSO, 96, .7); await B.w(480); },
  async dueVu(B, a, b, x, y) { b.pose = 'cast'; Audio.sfx('shot'); B.fx.burst(x, y - 12, ROSSO, 30, 90, .5, 5, 40); await B.w(280); a.pose = 'atk'; await dash(B, a, x - 24, y + 4, .13, SOLE); Audio.sfx('smash'); quake(B, 2.6); B.g.flash(); B.fx.slash(x, y - 14, SOLE, 1.6, 120); B.fx.ring(x, y, SOLE, 80, .6); await B.w(460); },
  async rancioVu(B, a, b) { a.pose = b.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('buff'); B.fx.gather(q.v.x, q.v.y - 18, ZUPPA, 20, 30, .5); B.fx.ring(q.v.x, q.v.y, LANA, 34, .5); await B.w(210); } Audio.sfx('heal'); await B.w(420); },
  async saluteVu(B, a, b, x, y) { b.pose = 'cast'; Audio.sfx('wind'); B.fx.gather(b.x, b.y - 24, PIOGGIA, 26, 34, .5); await B.w(520); B.fx.burst(x, y - 12, PIOGGIA, 50, 150, .8, 6, 50); a.pose = 'atk'; await dash(B, a, x - 24, y + 4, .15, ROSSO); Audio.sfx('smash'); quake(B, 2); B.fx.slash(x, y - 14, LANA, 1.4, 100); await B.w(460); },
  async sbarraVu(B, a, b, x, y) { a.pose = b.pose = 'atk'; await Promise.all([dash(B, a, x - 26, y + 4, .16, ZUPPA), dash(B, b, x + 26, y + 4, .16, PIOGGIA)]); Audio.sfx('knock'); await B.w(180); Audio.sfx('smash'); quake(B, 2.6); B.g.flash(); B.fx.slash(x, y - 14, ZUPPA, 1.3, 100); B.fx.slash(x, y - 14, PIOGGIA, 1.3, -100); B.fx.burst(x, y - 10, LANA, 50, 150, .8, 6, 50); await B.w(480); },
});
