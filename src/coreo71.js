// Sette giorni di polvere: le animazioni. Una ruota lanciata, due muli, un sorpasso e un caffè per tutti.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake, near } = mattoni, ORO = [1, .84, .5], POLV = [.86, .72, .5], VERDE = [.6, .85, .5], ROSSO = [.9, .35, .4], CAFFE = [.5, .32, .2], LILLA = [.8, .66, .95];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo && q.pv > 0);
Object.assign(RIS, {
  // Una ruota intera, fatta partire con un colpo solo: attraversa il campo, e torna quasi
  async ruotaSg(B, u, x, y) { const v = u.v; await charge(B, v, ORO, .35); v.pose = 'wind'; await B.w(140); v.pose = 'atk'; Audio.sfx('knock'); for (let i = 1; i < 7; i++) { const X = v.x + (x - v.x) * i / 6, Y = v.y + (y - v.y) * i / 6; B.fx.ring(X, Y - 10, ORO, 22, .25); B.fx.burst(X - 8, Y, POLV, 9, 60, .6, 5, 20); Audio.sfx('legno'); await B.w(75); } Audio.sfx('smash'); B.g.flash(); quake(B, 3); B.fx.burst(x, y - 8, POLV, 70, 170, 1, 9, 60); B.fx.ring(x, y, ORO, 62, .6); await B.w(420); },
  // Si fa da parte, fischia, e passano loro
  async muliSg(B, u, x, y) { const v = u.v; await charge(B, v, POLV, .3); v.pose = 'cast'; Audio.sfx('fischio'); await B.w(380); for (const k of [-14, 14]) { for (let i = 0; i < 5; i++) { Audio.sfx('passoP'); B.fx.burst(v.x + (x - v.x) * i / 4, v.y + k + (y - v.y) * i / 4, POLV, 14, 80, .6, 7, 30); quake(B, .6); await B.w(70); } Audio.sfx('smash'); quake(B, 2.2); B.fx.burst(x, y - 12, POLV, 40, 150, .8, 8, 60); } B.g.flash(); await B.w(380); },
  async ottavaSg(B, u, x, y) { const v = u.v, x0 = v.x, y0 = v.y; await charge(B, v, ROSSO, .35); for (let i = 0; i < 7; i++) { B.fx.ring(v.x, v.y, i % 2 ? ROSSO : ORO, 20 + i * 5, .3); await B.w(45); } Audio.sfx('wind'); await dash(B, v, x + 34, y, .16, ROSSO); v.pose = 'atk'; Audio.sfx('crit'); B.g.flash(); quake(B, 2.6); B.fx.slash(x, y - 18, ROSSO, .2, 150); B.fx.slash(x, y - 18, ORO, -.5, 120); B.fx.burst(x, y - 12, POLV, 50, 170, .9, 8, 60); await B.w(420); await dash(B, v, x0, y0, .2, ROSSO); },
  async calmaSg(B, u) { const v = u.v; await charge(B, v, LILLA, .4); v.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('borsa'); B.fx.rise(q.v.x + 8, q.v.y - 16, CAFFE, 14, 20, 1); await B.w(200); Audio.sfx('heal'); B.fx.ring(q.v.x, q.v.y, LILLA, 32, .5); B.fx.rise(q.v.x, q.v.y - 8, ORO, 14, 24, .8); } await B.w(340); },
});
Object.assign(COMBO, {
  async affiancoSg(B, a, b, x, y) { a.pose = b.pose = 'wind'; Audio.sfx('fischio'); await B.w(300); Audio.sfx('wind'); await Promise.all([dash(B, a, near(B, x, -1), y - 10, .2, ORO), dash(B, b, near(B, x, -1) + 4, y + 12, .2, ROSSO)]); a.pose = b.pose = 'atk'; Audio.sfx('crit'); Audio.sfx('smash'); B.g.flash(); quake(B, 2.8); B.fx.burst(x, y - 14, POLV, 70, 180, 1, 9, 60); B.fx.slash(x, y - 20, ORO, .5, 130); B.fx.slash(x, y - 20, ROSSO, -.5, 130); await B.w(420); },
  async sostaSg(B, a, b) { a.pose = b.pose = 'cast'; Audio.sfx('borsa'); await B.w(400); for (const q of amici(B)) B.fx.rise(q.v.x, q.v.y - 10, CAFFE, 14, 26, 1); Audio.sfx('heal'); await B.w(300); for (const q of amici(B)) B.fx.ring(q.v.x, q.v.y, VERDE, 30, .6); await B.w(320); },
});
