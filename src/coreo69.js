// Bandiera gialla: le animazioni. Bende, un'ancora vera, una caduta di dodici metri e un pentolone.
import { Audio } from './audio.js';
import { RIS, COMBO, mattoni } from './coreo.js';
const { dash, charge, quake, near } = mattoni, GIALLO = [1, .84, .4], BENDA = [.96, .94, .88], MARE = [.45, .72, .9], FUOCO = [1, .55, .25], VERDE = [.55, .9, .65], CORDA = [.8, .66, .42];
const amici = B => B.core.units.filter(q => !q.side && !q.fermo && q.pv > 0);
Object.assign(RIS, {
  // Passa da tutti, con la lampada
  async giroQr(B, u) { const v = u.v, x0 = v.x, y0 = v.y; await charge(B, v, GIALLO, .3); for (const q of amici(B)) { if (q !== u) await dash(B, v, q.v.x - 14, q.v.y, .13, BENDA); v.pose = 'cast'; Audio.sfx('borsa'); B.fx.ring(q.v.x, q.v.y, VERDE, 30, .5); B.fx.rise(q.v.x, q.v.y - 8, BENDA, 14, 24, .8); Audio.sfx('heal'); await B.w(170); } await dash(B, v, x0, y0, .16, BENDA); await B.w(200); },
  // La fa girare tre volte, poi la lascia andare
  async ancoraQr(B, u, x, y) { const v = u.v; await charge(B, v, MARE, .4); v.pose = 'wind'; for (let i = 0; i < 3; i++) { Audio.sfx('wind'); B.fx.ring(v.x, v.y - 30, CORDA, 26 + i * 8, .3); await B.w(190 - i * 40); } v.pose = 'atk'; Audio.sfx('slash'); B.fx.slash((v.x + x) / 2, (v.y + y) / 2 - 40, CORDA, -.4, 120); await B.w(240); Audio.sfx('crit'); Audio.sfx('smash'); B.g.flash(); quake(B, 3); B.fx.burst(x, y - 8, MARE, 70, 170, 1, 8, 70); B.fx.ring(x, y, MARE, 64, .6); await B.w(420); },
  // Sparisce verso l'alto, e scende
  async coffaQr(B, u, x, y) { const v = u.v, x0 = v.x, y0 = v.y; await charge(B, v, GIALLO, .25); Audio.sfx('wind'); B.fx.rise(v.x, v.y, BENDA, 24, 90, .5); v.hidden = true; await B.w(420); Audio.sfx('fischio'); await B.w(320); v.x = x - 14; v.y = y; v.hidden = false; v.pose = 'atk'; Audio.sfx('crit'); B.g.flash(); quake(B, 2.2); B.fx.slash(x, y - 34, GIALLO, 1.5, 130); B.fx.burst(x, y - 14, BENDA, 50, 160, .8, 7, 50); await B.w(420); await dash(B, v, x0, y0, .18, GIALLO); },
  async pentoloneQr(B, u, x, y) { const v = u.v; await charge(B, v, FUOCO, .4); v.pose = 'wind'; for (let i = 0; i < 3; i++) { Audio.sfx('knock'); B.fx.rise(v.x + 12, v.y - 34, BENDA, 10, 40, .8); await B.w(150); } v.pose = 'atk'; Audio.sfx('fire'); for (let i = 0; i < 4; i++) { B.fx.burst(x + (i - 1.5) * 16, y - 10, i % 2 ? FUOCO : GIALLO, 26, 130, .8, 7, 50); await B.w(80); } Audio.sfx('smash'); B.g.flash(); quake(B, 2.4); B.fx.ring(x, y, FUOCO, 60, .6); await B.w(400); },
});
Object.assign(COMBO, {
  async corsiaQr(B, a, b) { a.pose = b.pose = 'cast'; for (const q of amici(B)) { Audio.sfx('knock'); B.fx.rise(q.v.x, q.v.y - 10, FUOCO, 8, 26, .7); await B.w(90); Audio.sfx('heal'); B.fx.ring(q.v.x, q.v.y, VERDE, 30, .5); B.fx.gather(q.v.x, q.v.y - 24, BENDA, 14, 30, .4); await B.w(150); } await B.w(300); },
  async arrembaggioQr(B, a, b, x, y) { a.pose = 'wind'; b.pose = 'wind'; Audio.sfx('slash'); B.fx.slash((a.x + b.x) / 2, Math.min(a.y, b.y) - 30, CORDA, 0, 90); await B.w(300); a.pose = 'atk'; Audio.sfx('wind'); await dash(B, b, near(B, x, -1), y, .14, GIALLO); b.pose = 'atk'; Audio.sfx('crit'); Audio.sfx('smash'); B.g.flash(); quake(B, 2.6); B.fx.slash(x, y - 20, GIALLO, .7, 120); B.fx.burst(x, y - 14, MARE, 60, 170, .9, 8, 60); await B.w(420); },
});
