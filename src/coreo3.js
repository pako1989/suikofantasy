// Coreografie del capitolo 3: colpi finali e combo dei nuovi compagni. Stesse regole di coreo.js.
import { TAU, lerp } from './util.js';
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { V, dash, leap, rise, fall, charge, quake, near } = mattoni;
const ROSA = [1, .6, .74];
Object.assign(RIS, {
  // Dragan fischia: la nave passa sopra il campo e scarica la fiancata
  async malanotte(B, u, x, y) {
    const v = u.v; await charge(B, v, V.fuo, .35); Audio.sfx('wind'); const cy = B.cam0.y - 84; B.tween(1.5, k => { const X = lerp(x - 260, x + 200, k); for (let i = 0; i < 16; i++) B.g.r.fx(X - 60 + i * 8, cy + Math.sin(i / 15 * Math.PI) * 13, 17, [.22, .3, .42], .55); for (let i = 0; i < 6; i++) B.g.r.fx(X - 44 + i * 17, cy + 4, 7, V.oro, .75); B.g.r.fx(X, cy - 34, 62, [.4, .3, .5], .32); });
    await B.w(520); for (let i = 0; i < 8; i++) B.fx.arc(x - 70 + i * 16, cy + 10, x + (Math.random() - .5) * 96, y + (Math.random() - .5) * 44, V.fuo, .32, 8, i * .07, 1); for (let i = 0; i < 4; i++) { Audio.sfx('shot'); quake(B, .5 + i * .15); await B.w(150); } quake(B, 1.2); B.fx.cracks(x, y, V.fuo, 76, .9);
  },
  // Saya si inchina. Il taglio si vede solo dopo
  async domanda(B, u, x, y) { const v = u.v; v.pose = 'idle'; B.dimT = .1; B.fx.ring(v.x, v.y, V.bia, 30, .7); await B.w(620); const s = x > v.x ? 1 : -1; await dash(B, v, x + s * 62, y, .06, V.bia); v.pose = 'idle'; Audio.sfx('time'); B.fx.petals(x, y - 10, ROSA, 60, 16, 1.2); await B.w(560); for (const a of [-.35, .35]) B.fx.slash(x, y - 14, V.bia, a, 130); Audio.sfx('crit'); quake(B, 1); },
  // Selene legge la sentenza, poi la lancia cade dall'alto
  async ultimaparola(B, u, x, y) { const v = u.v; await charge(B, v, V.ghi, .4); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; B.fx.beam(x + Math.cos(a) * 58, y - 70 + Math.sin(a) * 10, x + Math.cos(a) * 58, y + Math.sin(a) * 26, V.ghi, .7 - i * .06, 4); Audio.sfx('ice'); await B.w(75); } B.fx.beam(x, y - 150, x, y - 4, V.bia, .4, 14); Audio.sfx('smash'); quake(B, 1.1); B.fx.burst(x, y - 8, V.ghi, 40, 90, .7, 6, 30); await B.w(160); },
  // Amalia: riflettori, inchino, sipario
  async sipario(B, u) { const v = u.v; B.dimT = .12; v.pose = 'cast'; B.fx.beam(v.x, v.y - 140, v.x, v.y, V.oro, 1.1, 16); Audio.sfx('buff'); await B.w(460); const L = B.core.units.filter(q => q.side && q.pv > 0); for (const q of L) { B.fx.beam(q.v.x, q.v.y - 140, q.v.x, q.v.y, ROSA, .7, 12); Audio.sfx('ok'); await B.w(120); } B.fx.petals(B.cam0.x, B.cam0.y, [1, .3, .4], 130, 22, .9); B.fx.rain(B.cam0.x, B.cam0.y, 130, 60, ROSA, 40, .8); quake(B, .8); Audio.sfx('fire'); await B.w(380); },
  // Milo salta, e dall'altra parte qualcuno lo prende
  async senzarete(B, u, x, y) {
    const v = u.v; await charge(B, v, V.oro, .3); await leap(B, v, x - 56, y - 6, 110, .34, 1);
    for (let i = 0; i < 4; i++) { const s = i % 2 ? -1 : 1; B.ghosts.push({ look: 'mela', fr: 'hit', flip: s > 0, x: x + s * 62, y: y - 4, z: 30, t: 0, d: .5, tint: V.vio, blob: 0 }); B.fx.ring(x + s * 62, y - 34, V.vio, 18, .3); await leap(B, v, x + s * 50, y - 4, 54 - i * 8, .17); B.fx.slash(x, y - 14, i % 2 ? V.vio : V.oro, s * .6, 70); quake(B, .3 + i * .15); }
    await fall(B, v, near(B, x, -1), y, 140, .2, V.oro); B.fx.petals(x, y, V.oro, 46, 14, .8); quake(B, 1);
  },
});
Object.assign(COMBO, {
  async discesa(B, a, b, x, y) { b.pose = 'hit'; B.fx.arc(b.x, b.y - 18, a.x, a.y - 30, V.oro, .2, 20); Audio.sfx('shot'); await B.w(180); await rise(B, a, 160, .3); B.fx.beam(x, y - 150, x, y, V.ver, .3, 8); await fall(B, a, near(B, x, -1), y, 180, .22, V.ver); quake(B, 1.1); B.fx.burst(x, y - 6, V.ver, 30, 80, .6, 6, 20); },
  async respiro(B, a, b, x, y) { B.dimT = .12; a.pose = b.pose = 'idle'; await B.w(420); dash(B, a, x + 50, y - 18, .08, V.blu); await dash(B, b, x + 50, y + 18, .08, V.bia); await B.w(260); B.fx.slash(x, y - 14, V.blu, .5, 100); B.fx.slash(x, y - 14, V.bia, -.5, 100); Audio.sfx('crit'); quake(B, .9); },
  async applauso(B, a, b) { a.pose = b.pose = 'cast'; B.fx.beam((a.x + b.x) / 2, B.cam0.y - 130, (a.x + b.x) / 2, a.y, V.oro, .9, 14); Audio.sfx('buff'); await B.w(420); B.fx.rain(B.cam0.x - 40, B.cam0.y, 100, 60, ROSA, 34, .9); for (const q of B.core.units.filter(q => !q.side)) B.fx.cross(q.v.x, q.v.y - 44, V.ver, .6, .2); Audio.sfx('heal'); await B.w(520); },
  async colpostato(B, a, b, x, y) { a.pose = b.pose = 'cast'; for (let i = 0; i < 5; i++) { const q = i / 5 * TAU; B.fx.beam(x + Math.cos(q) * 54, y - 100, x + Math.cos(q) * 54, y + Math.sin(q) * 26, i % 2 ? ROSA : V.oro, .4, 8); Audio.sfx('hit'); await B.w(80); } B.fx.ring(x, y, V.oro, 90, .5); quake(B, .9); },
  async volteggio(B, a, b, x, y) { const [br, mi] = a.look === 'brando' ? [a, b] : [b, a]; await dash(B, mi, br.x + 12, br.y, .12, V.oro); br.pose = 'wind'; await B.w(160); br.pose = 'hit'; Audio.sfx('smash'); quake(B, .5); await leap(B, mi, x, y, 130, .5, 4); quake(B, 1); B.fx.burst(x, y - 6, V.oro, 34, 80, .6, 6, 30); },
  async casavohl(B, a, b, x, y) { a.pose = b.pose = 'wind'; await B.w(240); const x0 = a.x; dash(B, b, x + 46, y + 14, .13, V.ghi); await B.w(60); await dash(B, a, x + 46, y - 14, .14, V.fuo); for (let i = 0; i < 7; i++) { B.fx.burst(lerp(x0, x, i / 6), y - 14, V.fuo, 7, 20, .5, 7, -20); B.fx.burst(lerp(x0, x, i / 6), y + 14, V.ghi, 7, 20, .5, 7, -20); } B.fx.slash(x, y - 14, V.bia, 0, 110); quake(B, 1); },
  async ferroest(B, a, b, x, y) { const [g, s] = a.look === 'goran' ? [a, b] : [b, a]; await dash(B, s, g.x + 14, g.y, .13); g.pose = 'hit'; Audio.sfx('hit'); B.fx.burst(s.x, s.y - 14, V.fuo, 26, 50, .4, 5, 30); await B.w(240); await dash(B, s, x + 50, y, .07, V.fuo); await B.w(200); B.fx.slash(x, y - 14, V.fuo, -.3, 110); quake(B, .9); },
  async fiancata(B, a, b, x, y) { a.pose = b.pose = 'hit'; for (let i = 0; i < 12; i++) { const s = i % 2 ? a : b; B.fx.arc(s.x + 10, s.y - 22, x + (Math.random() - .5) * 120, y + (Math.random() - .5) * 60, V.fuo, .36, 40, i * .045, 1); } for (let i = 0; i < 4; i++) { Audio.sfx('shot'); quake(B, .5); await B.w(150); } },
  async girotondo(B, a, b, x, y) { b.pose = a.pose = 'cast'; Audio.sfx('time'); const L = ['ione', 'milo', 'mela']; for (let i = 0; i < 18; i++) { const q = i / 18 * TAU * 2; B.ghosts.push({ look: L[i % 3], fr: 'side1', flip: Math.sin(q) > 0, x: x + Math.cos(q) * 46, y: y + Math.sin(q) * 24, z: 0, t: -.04 * i, d: .5, tint: i % 3 === 2 ? V.vio : V.oro, blob: 0 }); } B.fx.ring(x, y, V.vio, 60, 1); await B.w(900); quake(B, .7); },
  async flambe(B, a, b, x, y) { const [f, d] = a.look === 'fosco' ? [a, b] : [b, a]; d.pose = 'hit'; B.fx.arc(d.x, d.y - 20, x, y - 30, V.oro, .35, 50); Audio.sfx('chest'); await B.w(340); await dash(B, f, x + 44, y, .1, V.fuo); B.fx.slash(x, y - 14, V.fuo, .4, 90); B.fx.burst(x, y - 10, V.fuo, 46, 80, .8, 10, -26); Audio.sfx('fire'); quake(B, .9); },
  async cacciamuta(B, a, b, x, y) { B.dimT = .14; B.fx.rain(x, y, 90, 50, V.ghi, 30, .9); await B.w(320); dash(B, a, x - 50, y + 14, .09, V.ghi); await dash(B, b, x + 50, y - 10, .09, V.bia); for (let i = 0; i < 4; i++) B.fx.slash(x, y - 14, i % 2 ? V.ghi : V.bia, i * .75, 74, i * .05); quake(B, .8); await B.w(200); },
});
