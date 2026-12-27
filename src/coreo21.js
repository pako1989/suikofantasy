// Coreografie di Vinca, Samuele, Leonora e Zenobia, nella storia «Consegnare a mezzanotte». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, charge, quake } = mattoni;
const primo = (a, b, k) => a.look === k ? [a, b] : [b, a], amici = B => B.core.units.filter(q => !q.side && q.pv > 0), nemici = B => B.core.units.filter(q => q.side && q.pv > 0);
const CARTA = [.96, .9, .74], ROSSO = [1, .42, .34], OTTONE = [1, .8, .42], BRACE = [1, .6, .3];
// Lettere che volano via dal punto colpito
const lettere = (B, x, y, n = 12, d = .9, R = 60) => B.fx.add(d, k => { const a = Math.min(1, (1 - k) * 3); for (let i = 0; i < n; i++) { const q = i * 2.4, r = R * k * (.5 + (i * 29 % 50) / 100), X = x + Math.cos(q) * r, Y = y - 16 + Math.sin(q) * r * .6 - k * 34 + Math.sin(k * 9 + i) * 4; B.g.r.fx(X, Y, 5, CARTA, a); B.g.r.fx(X + 3, Y, 4, CARTA, a * .8); } }, 0, { base: y + 30 });
// Un quadrante d'orologio con le lancette che girano fino a segnare l'ora
const quadrante = (B, x, y, d = 1, R = 34) => B.fx.add(d, k => { const a = Math.min(1, k * 6, (1 - k) * 4); for (let i = 0; i < 12; i++) { const q = i * .5236; B.g.r.fx(x + Math.sin(q) * R, y - 18 - Math.cos(q) * R * .8, i % 3 ? 5 : 8, OTTONE, a * .8); } for (const [l, v] of [[R * .8, 6.283 * 3], [R * .5, 6.283]]) { const q = v * Math.min(1, k * 1.5); for (let i = 1; i < 6; i++) B.g.r.fx(x + Math.sin(q) * l * i / 6, y - 18 - Math.cos(q) * l * .8 * i / 6, 5, CARTA, a); } B.g.r.light(x, y - 18, 90, OTTONE, a * .8); }, 0, { base: y + 20 });
const cura = B => { for (const q of amici(B)) { B.fx.rise(q.v.x, q.v.y, V.ver, 14, 12, .9); B.fx.cross(q.v.x, q.v.y - 42, V.ver, .8); B.fx.ring(q.v.x, q.v.y, BRACE, 32, .6); } Audio.sfx('heal'); };
Object.assign(RIS, {
  async espressaGi(B, u, x, y) { const v = u.v; await charge(B, v, CARTA, .35); v.pose = 'cast'; Audio.sfx('wind'); lettere(B, v.x, v.y, 10, .7); await B.w(320); B.fx.beam(x, y - 130, x, y - 10, CARTA, .5, 16); await dash(B, v, x - 34, y, .13, CARTA); v.pose = 'atk'; Audio.sfx('smash'); lettere(B, x, y, 18, 1, 84); B.fx.burst(x, y - 12, ROSSO, 48, 130, .8, 7, 34); B.fx.cracks(x, y, CARTA, 54, .7); B.g.flash(); quake(B, 1.6); await B.w(420); },
  async pranzoGi(B, u) { const v = u.v; await charge(B, v, BRACE, .4); v.pose = 'cast'; Audio.sfx('buff'); for (const q of amici(B)) { B.fx.rise(q.v.x, q.v.y - 8, BRACE, 18, 16, 1.2); B.fx.beam(q.v.x, q.v.y - 90, q.v.x, q.v.y - 6, BRACE, .8, 12); await B.w(120); } await B.w(420); cura(B); await B.w(520); },
  async quintoGi(B, u) { const v = u.v, L = nemici(B); await charge(B, v, ROSSO, .5); v.pose = 'cast'; B.fx.beam(v.x, v.y - 140, v.x, v.y - 6, V.oro, 1.1, 26); Audio.sfx('time'); await B.w(640); for (const q of L) { B.fx.beam(q.v.x, q.v.y - 130, q.v.x, q.v.y - 4, ROSSO, .7, 18); B.fx.burst(q.v.x, q.v.y - 16, BRACE, 32, 110, .7, 7, 28); Audio.sfx('fire'); quake(B, .7); await B.w(130); } B.g.flash(); Audio.sfx('crit'); await B.w(380); },
  async puntualeGi(B, u) { const v = u.v, L = nemici(B); await charge(B, v, OTTONE, .4); v.pose = 'cast'; for (const q of L) quadrante(B, q.v.x, q.v.y, 1.1, 30); Audio.sfx('time'); await B.w(760); for (const q of L) { B.fx.burst(q.v.x, q.v.y - 16, OTTONE, 32, 110, .7, 7, 28); B.fx.ring(q.v.x, q.v.y, CARTA, 44, .5); } Audio.sfx('bell'); B.g.flash(); quake(B, 1.4); await B.w(420); },
});
Object.assign(COMBO, {
  async cucinaGi(B, a, b, x, y) { const [r, c] = primo(a, b, 'ragazzaX'); c.pose = 'cast'; B.fx.rise(c.x, c.y, BRACE, 16, 14, .7); Audio.sfx('buff'); await B.w(380); Audio.sfx('wind'); await dash(B, r, x - 40, y, .14, BRACE); r.pose = 'atk'; B.fx.burst(x, y - 12, BRACE, 50, 130, .9, 8, 34); lettere(B, x, y, 10, .8); Audio.sfx('fire'); B.g.flash(); quake(B, 1.4); await B.w(320); },
  async scenaGi(B, a, b, x, y) { a.pose = b.pose = 'cast'; quadrante(B, x, y, 1.1, 40); Audio.sfx('time'); await B.w(760); B.fx.beam(x, y - 130, x, y - 6, ROSSO, .5, 22); B.fx.burst(x, y - 14, OTTONE, 48, 130, .8, 7, 34); Audio.sfx('crit'); B.g.flash(); quake(B, 1.4); await B.w(320); },
  async cenaGi(B, a, b) { a.pose = b.pose = 'cast'; for (const q of amici(B)) B.fx.rise(q.v.x, q.v.y, BRACE, 14, 14, 1); Audio.sfx('buff'); await B.w(620); cura(B); await B.w(460); },
});
