// Coreografia di «L'ultimo giro di luce». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni;
const nemici = B => B.core.units.filter(q => q.side && q.pv > 0), amici = B => B.core.units.filter(q => !q.side && !q.fermo && q.pv > 0);
const LUCE = [1, .93, .7], BIANCO = [1, 1, 1], MARE = [.4, .66, .86], SASSO = [.68, .66, .62], CARTA = [.96, .92, .82], ROSSO = [.8, .26, .2], ZUPPA = [.92, .6, .34];
// Il fascio: parte da un punto e si allarga nella direzione a
const fascio = (B, x, y, a0, a1, d, r = 230) => B.fx.add(d, k => { const a = a0 + (a1 - a0) * k, v = Math.min(1, k * 6, (1 - k) * 6); for (let i = 1; i < 26; i++) { const q = i / 26, s = 5 + q * 26; B.g.r.fx(x + Math.cos(a) * r * q, y - 20 + Math.sin(a) * r * q * .5, s, q < .3 ? BIANCO : LUCE, v * (1 - q * .7) * .5); } B.g.r.fx(x, y - 20, 24, BIANCO, v); }, 0, { base: y + 200 });
const sasso = (B, x0, y0, x1, y1, d = .3, c = SASSO) => B.fx.add(d, k => { B.g.r.fx(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k - Math.sin(k * 3.14) * 34, 8, c, 1); }, 0, { base: Math.max(y0, y1) + 60 });
const foglio = (B, x, y, d = .8) => B.fx.add(d, k => { const Y = y - 90 + 70 * Math.min(1, k * 1.8), a = Math.min(1, (1 - k) * 5); for (let j = 0; j < 7; j++) for (let i = -3; i <= 3; i++) B.g.r.fx(x + i * 5, Y - j * 5, 7, j % 2 && Math.abs(i) < 3 ? SASSO : CARTA, a); }, 0, { base: y + 70 });
const ombrello = (B, q) => { B.fx.add(.9, k => { const a = Math.min(1, k * 5, (1 - k) * 5); for (let i = -6; i <= 6; i++) B.g.r.fx(q.v.x + i * 4, q.v.y - 52 + i * i * .42, 8, i % 3 ? MARE : BIANCO, a); }, 0, { base: q.v.y + 60 }); B.fx.petals(q.v.x, q.v.y - 14, LUCE, 20, 16, 1); };
Object.assign(RIS, {
  // La luce fa un giro intero, e tocca i nemici uno alla volta
  async giroFa(B, u) { const v = u.v; await charge(B, v, LUCE, .5); v.pose = 'cast'; Audio.sfx('bell'); fascio(B, v.x, v.y, -3.14, 3.14, 1.5); await B.w(480); for (const q of nemici(B)) { Audio.sfx('bolt'); B.fx.burst(q.v.x, q.v.y - 14, LUCE, 44, 150, 1, 8, 50); B.fx.ring(q.v.x, q.v.y, BIANCO, 48, .5); await B.w(170); } Audio.sfx('crit'); B.g.flash(); quake(B, 2.2); await B.w(520); },
  // Tutti i sassi della scogliera, uno per uno
  async inventFa(B, u, x, y) { const v = u.v; await charge(B, v, SASSO, .4); v.pose = 'atk'; for (let i = 0; i < 11; i++) { sasso(B, v.x, v.y - 20, x + (i % 3 - 1) * 14, y - 10, .28); if (i % 2) Audio.sfx('ok'); await B.w(130 - i * 8); } await B.w(240); Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.8); B.fx.burst(x, y - 14, SASSO, 90, 200, 1, 8, 70); B.fx.ring(x, y, BIANCO, 66, .5); await B.w(440); },
  async considFa(B, u) { const v = u.v; await charge(B, v, CARTA, .4); v.pose = 'cast'; foglio(B, v.x, v.y - 20, 1.6); for (const q of amici(B)) { Audio.sfx('heal'); ombrello(B, q); B.fx.ring(q.v.x, q.v.y, LUCE, 32, .5); await B.w(260); } Audio.sfx('buff'); B.g.flash(); await B.w(480); },
});
Object.assign(COMBO, {
  async zioFa(B, a, b, x, y) { a.pose = 'atk'; foglio(B, x, y, 1); Audio.sfx('wind'); await B.w(420); b.pose = 'atk'; await dash(B, b, x - 22, y + 4, .16, CARTA); Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.6); B.fx.burst(x, y - 14, ROSSO, 60, 170, .9, 8, 50); B.fx.ring(x, y, ROSSO, 56, .5); await B.w(420); },
  async lenteFa(B, a, b, x, y) { a.pose = 'cast'; fascio(B, a.x, a.y, 0, Math.atan2(b.y - a.y, b.x - a.x), .5, 90); await B.w(360); b.pose = 'atk'; Audio.sfx('shot'); sasso(B, b.x, b.y - 22, x, y - 12, .32, LUCE); await B.w(320); Audio.sfx('bell'); Audio.sfx('crit'); B.g.flash(); quake(B, 2.2); B.fx.burst(x, y - 14, LUCE, 80, 180, 1, 8, 60); for (const r of [40, 64]) B.fx.ring(x, y, LUCE, r, .5); await B.w(430); },
  async zuppaFa(B, a, b) { a.pose = 'cast'; b.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('heal'); B.fx.petals(q.v.x, q.v.y - 12, ZUPPA, 24, 18, 1); ombrello(B, q); await B.w(200); } Audio.sfx('buff'); B.g.flash(); await B.w(360); },
});
