// Coreografie di Aethelgard, Vespera e Caspian, nella storia «Il Crepuscolo delle Corone». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, leap, charge, quake, near } = mattoni;
const primo = (a, b, k) => a.look === k ? [a, b] : [b, a], amici = B => B.core.units.filter(q => !q.side && q.pv > 0), nemici = B => B.core.units.filter(q => q.side && q.pv > 0);
const CAR = [.96, .9, .72], INC = [.35, .3, .62];
// Una riga tirata col righello, da sinistra a destra
const riga = (B, x, y, L, c = INC, d = .7) => B.fx.add(d, k => { const n = Math.min(1, k * 4), a = Math.min(1, (1 - k) * 3); for (let i = 0; i <= 26 * n; i++) B.g.r.fx(x - L / 2 + L * i / 26, y, 5, c, a * .95); }, 0, { base: y + 40 });
// Due battenti di luce che si aprono
const battenti = (B, x, y, H, d = 1.1, c = V.oro) => B.fx.add(d, k => { const o = Math.min(1, k * 2.2) ** 2 * 38, a = Math.min(1, k * 5, (1 - k) * 3); for (let i = 0; i <= 16; i++) { const h = y - H * i / 16; for (const s of [-1, 1]) B.g.r.fx(x + s * o, h, 6, c, a * .8); B.g.r.fx(x, h, 5 + o * .7, V.bia, a * .22); } B.g.r.light(x, y - H / 2, 60 + o * 2, c, a * .7); }, 0, { base: y + 6 });
// Fogli che volano da un punto a un altro
const fogli = (B, x0, y0, x1, y1, n = 9, d = .5) => { for (let i = 0; i < n; i++) B.fx.arc(x0, y0 - 16, x1 + (Math.random() - .5) * 34, y1 - 10 + (Math.random() - .5) * 14, i % 3 ? CAR : V.bia, d, 30 + Math.random() * 46, i * .045); };
Object.assign(RIS, {
  // Apre una porta che non c'era, e la tiene
  async portaaperta(B, u) { const v = u.v; await charge(B, v, V.oro, .4); v.pose = 'cast'; Audio.sfx('door'); battenti(B, v.x + 24, v.y, 92, 1.4); await B.w(480); amici(B).forEach((q, i) => { B.fx.beam(v.x + 24, v.y - 34, q.v.x, q.v.y - 14, V.oro, .6, 9); B.fx.rise(q.v.x, q.v.y, V.oro, 14, 12, .9); B.fx.cross(q.v.x, q.v.y - 42, V.bia, .8, i * .1); }); Audio.sfx('heal'); await B.w(720); },
  // Riscrive la battaglia da capo: una riga su ciascuno, poi il punto
  async bellacopia(B, u) { const v = u.v, L = nemici(B); await charge(B, v, V.vio, .4); v.pose = 'cast'; B.dimT = .15; Audio.sfx('time'); for (const q of L) { fogli(B, v.x, v.y, q.v.x, q.v.y, 8, .45); await B.w(130); } await B.w(420); for (const q of L) { riga(B, q.v.x, q.v.y - 16, 64); Audio.sfx('slash'); await B.w(110); } await B.w(180); B.g.flash(); for (const q of L) { B.fx.burst(q.v.x, q.v.y - 14, CAR, 24, 90, .6, 6, 20); B.fx.ring(q.v.x, q.v.y, V.vio, 40, .4); } Audio.sfx('crit'); quake(B, 1); B.dimT = 1; await B.w(200); },
  // Uno per ciascuno. Quaranta sono tanti: si vedono i primi sei e si sente l'ultimo
  async quarantacolpi(B, u, x, y) { const v = u.v; await charge(B, v, V.fuo, .4); await dash(B, v, near(B, x, -1), y, .2, V.fuo); for (let i = 0; i < 6; i++) { v.pose = i % 2 ? 'cast' : 'hit'; B.fx.burst(x + (i % 3 - 1) * 12, y - 10, V.fuo, 10, 70, .4, 5, 40); Audio.sfx('smash'); quake(B, .3 + i * .08); await B.w(150 - i * 14); } v.pose = 'cast'; await B.w(260); await leap(B, v, near(B, x, -1), y, 80, .34, 1); v.pose = 'hit'; B.fx.cracks(x, y, V.oro, 66, .9); B.fx.burst(x, y - 8, V.oro, 40, 110, .8, 7, 40); B.g.flash(); Audio.sfx('crit'); quake(B, 1.5); await B.w(200); },
});
Object.assign(COMBO, {
  // Lei segna il punto con una croce. Lui non sbaglia le croci
  async noteamargine(B, a, b, x, y) { const [e, v] = primo(a, b, 'aethel'); v.pose = 'cast'; fogli(B, v.x, v.y, x, y, 7, .4); await B.w(360); B.fx.slash(x, y - 14, V.vio, .75, 52); await B.w(110); B.fx.slash(x, y - 14, V.vio, -.75, 52); Audio.sfx('ok'); B.fx.ring(x, y - 14, V.vio, 30, .5); await B.w(260); await dash(B, e, near(B, x, -1), y, .13, V.blu); e.pose = 'hit'; B.fx.slash(x, y - 14, V.oro, -.3, 104); B.fx.burst(x, y - 12, V.oro, 34, 100, .6, 7); Audio.sfx('crit'); quake(B, 1.2); await B.w(180); },
  // Uno tiene la porta. L'altro la toglie
  async cardini(B, a, b, x, y) { const [e, c] = primo(a, b, 'aethel'); await dash(B, e, near(B, x, -1), y, .18, V.blu); e.pose = 'cast'; Audio.sfx('door'); battenti(B, x, y, 84, .9, V.blu); await B.w(420); await leap(B, c, near(B, x, -1), y + 4, 90, .36, 1); c.pose = 'hit'; B.fx.cracks(x, y, V.fuo, 60, .8); B.fx.burst(x, y - 10, V.fuo, 36, 110, .7, 7, 30); Audio.sfx('smash'); quake(B, 1.4); await B.w(200); },
  // L'appello, scritto due volte
  async duecopie(B, a, b) { const [v, c] = primo(a, b, 'vespera'); v.pose = c.pose = 'cast'; for (const s of [0, 1]) { for (const q of amici(B)) fogli(B, s ? c.x : v.x, s ? c.y : v.y, q.v.x, q.v.y, 4, .4); Audio.sfx('ok'); await B.w(320); } for (const q of amici(B)) { B.fx.rise(q.v.x, q.v.y, V.ver, 12, 10, .8); B.fx.ring(q.v.x, q.v.y, V.oro, 34, .5); B.fx.cross(q.v.x, q.v.y - 42, V.ver, .7); } Audio.sfx('heal'); await B.w(440); },
});
