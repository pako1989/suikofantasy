// Coreografie di Tore, Marisol e Quirino, nella storia «Sette giorni a Borgo Sale». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, leap, charge, quake, near } = mattoni;
const primo = (a, b, k) => a.look === k ? [a, b] : [b, a], amici = B => B.core.units.filter(q => !q.side && q.pv > 0), nemici = B => B.core.units.filter(q => q.side && q.pv > 0);
const CAR = [.96, .9, .72], SAL = [.93, .97, 1], MAR = [.3, .75, .85];
const lettere = (B, x0, y0, x1, y1, n = 9, d = .5) => { for (let i = 0; i < n; i++) B.fx.arc(x0, y0 - 16, x1 + (Math.random() - .5) * 40, y1 - 10 + (Math.random() - .5) * 16, i % 4 ? CAR : V.ros, d, 30 + Math.random() * 50, i * .04); };
// Una paratia di luce che scende dall'alto
const paratia = (B, x, y, W, d = 1.1) => B.fx.add(d, k => { const h = 70 * Math.min(1, k * 3), a = Math.min(1, (1 - k) * 3); for (let j = 0; j < 5; j++) for (let i = 0; i <= 12; i++) B.g.r.fx(x - W / 2 + W * i / 12, y - 70 + h - j * 14, 6, j % 2 ? MAR : V.oro, a * .7); B.g.r.light(x, y - 30, 90, MAR, a * .7); }, 0, { base: y + 6 });
// Una manopola che gira
const manopola = (B, x, y, R, d = .9) => B.fx.add(d, k => { const a = Math.min(1, k * 5, (1 - k) * 3), g = k * k * 9; for (let i = 0; i < 28; i++) { const t = i / 28 * 6.283; B.g.r.fx(x + Math.cos(t) * R, y + Math.sin(t) * R, 5, V.oro, a * .8); } for (let s = 0; s < 6; s++) for (let j = 1; j < 6; j++) { const t = g + s * 1.047; B.g.r.fx(x + Math.cos(t) * R * j / 5, y + Math.sin(t) * R * j / 5, 4, V.bia, a * .7); } }, 0, { base: y + 60 });
Object.assign(RIS, {
  // La borsa intera, poi il timbro
  async recapito(B, u, x, y) { const v = u.v; await charge(B, v, V.blu, .4); v.pose = 'cast'; Audio.sfx('wind'); for (let i = 0; i < 3; i++) { lettere(B, v.x, v.y, x, y, 10, .42); await B.w(170); } await B.w(260); await dash(B, v, near(B, x, -1), y, .14, V.blu); await leap(B, v, near(B, x, -1), y, 70, .3, 1); v.pose = 'hit'; B.fx.ring(x, y - 10, V.ros, 50, .5); B.fx.burst(x, y - 10, CAR, 42, 120, .8, 7, 26); B.fx.cracks(x, y, V.ros, 58, .8); B.g.flash(); Audio.sfx('crit'); quake(B, 1.4); await B.w(200); },
  // Una stagione di sale, dall'alto, su tutti
  async montagnasale(B, u) { const v = u.v, L = nemici(B); await charge(B, v, SAL, .4); v.pose = 'hit'; Audio.sfx('wind'); for (const q of L) for (let i = 0; i < 16; i++) B.fx.arc(v.x, v.y - 20, q.v.x + (Math.random() - .5) * 50, q.v.y - 4, i % 3 ? SAL : V.bia, .55, 90 + Math.random() * 50, i * .02); await B.w(620); for (const q of L) { B.fx.burst(q.v.x, q.v.y - 12, SAL, 34, 100, .7, 7, 40); B.fx.cracks(q.v.x, q.v.y, SAL, 50, .8); Audio.sfx('smash'); quake(B, .8); await B.w(120); } B.g.flash(); Audio.sfx('crit'); quake(B, 1.2); await B.w(200); },
  // Le paratie scendono davanti ai compagni
  async chiudetutto(B, u) { const v = u.v; await charge(B, v, MAR, .4); v.pose = 'cast'; manopola(B, v.x, v.y - 62, 24, 1); Audio.sfx('door'); await B.w(620); for (const q of amici(B)) { paratia(B, q.v.x + 14, q.v.y, 30); Audio.sfx('smash'); quake(B, .4); await B.w(130); } for (const q of amici(B)) { B.fx.rise(q.v.x, q.v.y, V.ver, 14, 12, .9); B.fx.cross(q.v.x, q.v.y - 42, V.ver, .8); } Audio.sfx('heal'); await B.w(620); },
});
Object.assign(COMBO, {
  async saleQ(B, a, b, x, y) { const [t, m] = primo(a, b, 'tore'); m.pose = 'hit'; Audio.sfx('wind'); for (let i = 0; i < 22; i++) B.fx.arc(m.x, m.y - 20, x + (Math.random() - .5) * 40, y - 10, i % 3 ? SAL : V.bia, .5, 80, i * .015); await B.w(420); await leap(B, t, near(B, x, -1), y, 96, .36, 1); t.pose = 'hit'; B.fx.ring(x, y - 8, V.ros, 44, .5); B.fx.burst(x, y - 10, SAL, 44, 120, .7, 7, 34); B.g.flash(); Audio.sfx('crit'); quake(B, 1.3); await B.w(200); },
  async settimaQ(B, a, b, x, y) { const [t, q] = primo(a, b, 'tore'); t.pose = q.pose = 'cast'; manopola(B, x, y - 30, 34, 1.1); Audio.sfx('door'); await B.w(700); await dash(B, t, near(B, x, -1), y + 4, .13, V.blu); B.fx.slash(x, y - 14, V.oro, -.4, 90); await dash(B, q, near(B, x, 1), y - 2, .16, MAR); B.fx.burst(x, y - 12, V.oro, 40, 110, .7, 7, 30); B.fx.cracks(x, y, MAR, 60, .8); Audio.sfx('smash'); quake(B, 1.4); await B.w(200); },
  async chiusaQ(B, a, b) { a.pose = b.pose = 'cast'; for (let k = 0; k < 3; k++) { for (const q of amici(B)) B.fx.ring(q.v.x, q.v.y, k % 2 ? V.oro : MAR, 26 + k * 10, .5); Audio.sfx('ok'); await B.w([300, 180, 340][k]); } for (const q of amici(B)) { B.fx.rise(q.v.x, q.v.y, V.ver, 12, 10, .8); B.fx.cross(q.v.x, q.v.y - 42, V.ver, .7); } Audio.sfx('heal'); await B.w(440); },
});
