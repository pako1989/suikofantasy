// Effetti di luce temporanei: scintille, anelli, scie
import { TAU } from './util.js';
export class Fx {
  constructor(r) { this.r = r; this.l = []; }
  add(d, f, delay = 0) { this.l.push({ t: -delay, d, f }); }
  update(dt) { for (const e of this.l) e.t += dt; this.l = this.l.filter(e => e.t < e.d); }
  draw() { for (const e of this.l) if (e.t >= 0) e.f(e.t / e.d, e.t); }
  burst(x, y, c, n = 14, v = 60, life = .5, s = 5, g = 0, delay = 0) { const P = Array.from({ length: n }, () => [Math.random() * TAU, .35 + Math.random() * .65, .6 + Math.random() * .6]); this.add(life, k => { const e = 1 - (1 - k) ** 2; for (const [a, q, z] of P) this.r.fx(x + Math.cos(a) * v * q * e, y + Math.sin(a) * v * q * e * .8 + g * k * k, s * z * (1 - k * .7), c, 1 - k); }, delay); }
  ring(x, y, c, R = 40, life = .45, delay = 0) { this.add(life, k => { const n = 26, e = 1 - (1 - k) ** 3; for (let i = 0; i < n; i++) { const a = i / n * TAU; this.r.fx(x + Math.cos(a) * R * e, y + Math.sin(a) * R * e * .6, 5 * (1 - k) + 1.5, c, (1 - k) * .7); } }, delay); }
  slash(x, y, c, rot = -.7, len = 34, delay = 0) { this.add(.24, k => { const o = (k - .5) * len * 1.3; for (let i = 0; i < 3; i++) this.r.fx(x + Math.cos(rot) * o * (1 - i * .2), y + Math.sin(rot) * o * (1 - i * .2), len * (1 - k * .5), i ? c : [1, 1, 1], (1 - k) * (i ? .8 : 1), rot); this.r.light(x, y, 90, c, 1.6 * (1 - k)); }, delay); }
  rise(x, y, c, n = 16, w = 14, life = .9) { const P = Array.from({ length: n }, () => [(Math.random() - .5) * 2 * w, Math.random() * .45, .5 + Math.random()]); this.add(life, k => { for (const [o, d, s] of P) { const q = (k - d) / (1 - d); if (q > 0 && q < 1) this.r.fx(x + o, y - q * 42 * s, 4.5 * (1 - q) + 1, c, Math.sin(q * 3.14)); } this.r.light(x, y - 12, 80, c, 1.2 * Math.sin(k * 3.14)); }); }
  // Effetto completo per tipo di colpo
  play(type, x, y, area = 0) {
    const R = 14 + area * 24, L = (c, i = 2, d = .5) => this.add(d, k => this.r.light(x, y - 10, 90 + R * 1.6, c, i * (1 - k)));
    if (type === 'slash') { this.slash(x, y - 16, [.7, .85, 1], -.75, 30 + area * 16); this.slash(x, y - 14, [1, .8, .55], .5, 24 + area * 14, .07); this.burst(x, y - 14, [1, .9, .6], 12, 40 + R, .35, 4); if (area) this.ring(x, y, [.7, .85, 1], R); }
    if (type === 'smash') { this.ring(x, y, [1, .7, .35], R + 10); this.burst(x, y - 4, [1, .66, .3], 24, 40 + R, .6, 6, 26); L([1, .65, .3]); }
    if (type === 'shot') { this.burst(x, y - 16, [1, .95, .7], 14, 44, .3, 5); this.slash(x, y - 16, [1, .85, .5], 0, 26); }
    if (type === 'wind') { for (let j = 0; j < 3; j++) this.add(.6, k => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + k * 9 + j * 2, q = R * (.3 + k * .8) * (1 - j * .2); this.r.fx(x + Math.cos(a) * q, y - 10 - j * 9 + Math.sin(a) * q * .5, 11, [.45, 1, .75], (1 - k) * .55, a + 1.57); } }, j * .06); L([.4, 1, .7], 1.5, .7); }
    if (type === 'fire') { this.burst(x, y - 8, [1, .45, .12], 34, 34 + R, .75, 12, -24); this.burst(x, y - 8, [1, .8, .35], 18, 24 + R * .7, .5, 8, -14); this.ring(x, y, [1, .5, .2], R + 8); L([1, .5, .2], 3, .8); }
    if (type === 'ice') { for (let i = 0; i < 5; i++) this.slash(x + (i - 2) * 7, y - 18, [.5, .85, 1], 1.45 + i * .05, 34, i * .05); this.burst(x, y - 10, [.6, .9, 1], 20, 40 + R * .5, .6, 4.5, 30, .2); L([.5, .8, 1], 2, .7); }
    if (type === 'bolt') { for (let j = 0; j < 4; j++) { const X = x + (Math.random() - .5) * R * 1.4, P = Array.from({ length: 8 }, () => (Math.random() - .5) * 16); this.add(.16, k => { for (let i = 0; i < 7; i++) { const x0 = X + P[i] * (1 - i / 7), x1 = X + P[i + 1] * (1 - (i + 1) / 7), y0 = y - 92 + i * 13; this.r.fx((x0 + x1) / 2, y0 + 6, 12, [.6, .8, 1], 1 - k * .5, Math.atan2(13, x1 - x0)); } }, j * .08); } this.burst(x, y - 6, [.6, .8, 1], 20, 40 + R * .7, .45, 5); L([.6, .75, 1], 3, .5); }
    if (type === 'time') { for (let j = 0; j < 3; j++) this.ring(x, y - 6, j & 1 ? [.45, .95, 1] : [.75, .45, 1], R + 14, .6, j * .11); this.add(.8, k => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU - 1.57; if (k * 14 > i) this.r.fx(x + Math.cos(a) * (R + 6), y - 8 + Math.sin(a) * (R + 6) * .7, 7, [.85, .7, 1], 1 - k); } this.r.fx(x, y - 8, (R + 4) * 1.1, [.9, .95, 1], (1 - k) * .8, k * 6.28 - 1.57); }); L([.7, .5, 1], 2.4, .9); }
    if (type === 'heal') { this.rise(x, y, [.45, 1, .6], 18, 12 + R * .6); this.ring(x, y, [.5, 1, .7], R + 6, .6); } if (type === 'buff') { this.rise(x, y, [1, .82, .4], 16, 12 + R * .5, .7); } if (type === 'poison') { this.burst(x, y - 8, [.6, .9, .25], 26, 20 + R, .9, 10, -14); L([.6, .9, .3], 1.2, .8); }
  }
}
export const FXSFX = { slash: 'slash', smash: 'smash', shot: 'shot', wind: 'wind', fire: 'fire', ice: 'ice', bolt: 'bolt', time: 'time', heal: 'heal', buff: 'buff', poison: 'poison' };
