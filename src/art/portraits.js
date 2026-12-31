// Ritratti disegnati a tratti vettoriali partendo dalla stessa scheda aspetto degli sprite.
// Metodo: poche masse leggibili, linea spessa solo sulla sagoma, luce calda da sinistra in alto,
// ombre portate (frangia sul viso, mento sul collo) e controluce freddo a destra.
import { abito } from '../abiti.js';
import { ramp, css, hashStr, rng } from '../util.js';
import { LOOKS } from '../data/looks.js';
import { ANIME } from '../data/ritratti.js';
import { PALPEBRE } from '../data/palpebre.js';
import { opts } from '../state.js';
const W = 360, H = 400, INK = '#2b1a30', X = 180;
const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), sides = f => { f(-1); f(1); }, big0 = () => { const p = new Path2D(); p.rect(-80, -80, W + 160, H + 160); return p; };
class Pen {
  constructor(g) { this.g = g; }
  // Riempie una sagoma: sfumatura, ombra a destra, luce sul bordo sinistro, contorno
  form(path, col, o = {}) {
    const g = this.g, r = ramp(col), p = typeof path === 'string' ? new Path2D(path) : path, y0 = o.y0 ?? 60, y1 = o.y1 ?? 400;
    if (o.line !== 0) { g.strokeStyle = o.ink || css(mix(r[0], [30, 14, 40], .55)); g.lineWidth = (o.line || 2.6) * 1.7; g.lineJoin = 'round'; g.stroke(p); }
    const gr = g.createLinearGradient(X - 90, y0, X + 60, y1); gr.addColorStop(0, css(mix(r[3], r[2], o.lit ? .1 : .45))); gr.addColorStop(.55, css(r[2])); gr.addColorStop(1, css(mix(r[2], r[1], o.lit ? .25 : .7))); g.fillStyle = gr; g.fill(p);
    g.save(); g.clip(p);
    if (o.shade !== 0) { const s = big0(); s.addPath(p, new DOMMatrix().translate(o.sx ?? -16, o.sy ?? -8)); g.fillStyle = css(r[1], o.sa ?? .62); g.fill(s, 'evenodd'); }
    if (o.rim !== 0) { let q = big0(); q.addPath(p, new DOMMatrix().translate(3.5, 4)); g.fillStyle = css(mix(r[4], [255, 244, 214], .3), .6); g.fill(q, 'evenodd'); q = big0(); q.addPath(p, new DOMMatrix().translate(-2.6, 1)); g.fillStyle = 'rgba(150,170,255,.34)'; g.fill(q, 'evenodd'); }
    g.restore(); return p;
  }
  line(d, col = INK, w = 3) { const g = this.g; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(typeof d === 'string' ? new Path2D(d) : d); }
  fill(d, col) { this.g.fillStyle = col; this.g.fill(typeof d === 'string' ? new Path2D(d) : d); }
  ell(x, y, a, b, col, rot = 0) { const g = this.g; g.fillStyle = col; g.beginPath(); g.ellipse(x, y, a, b, rot, 0, 7); g.fill(); }
  glow(x, y, r, col, a) { const g = this.g, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
  // Tratto di pennello: curva cubica con spessore variabile
  brush(P, w, col, prof = t => Math.sin(Math.PI * Math.min(1, t * .9 + .08))) { this.fill(ribbon(P, w, prof).p, col); }
  // Piega di stoffa: pennellata scura con un filo di luce accanto
  fold(P, col, w = 5, a = .55) { const r = ramp(col); this.brush(P, w, css(r[0], a)); this.brush(P.map((v, i) => i % 2 ? v : v - w * .9), w * .45, css(r[4], a * .55)); }
  // Massa di capelli: sagoma unica con contorno spesso, poi ogni ciocca con ombra, solco e riflesso
  hair(base, locks, col, o = {}) {
    const g = this.g, r = ramp(col), all = new Path2D(); for (const b of base) all.addPath(new Path2D(b)); const L = locks.map(a => ribbon(a.length > 7 ? a.slice(0, 8) : [a[0], a[1], a[0] + (a[2] - a[0]) * .67, a[1] + (a[3] - a[1]) * .67, a[4] + (a[2] - a[4]) * .67, a[5] + (a[3] - a[5]) * .67, a[4], a[5]], a.length > 7 ? a[8] : a[6], CIOCCA)); for (const l of L) all.addPath(l.p);
    const dk = o.dark ? 1 : 0, ink = css(mix(r[0], [30, 14, 40], .5)); g.strokeStyle = ink; g.lineWidth = 5.4; g.lineJoin = 'round'; g.stroke(all);
    const y0 = o.y0 ?? 30, y1 = o.y1 ?? 220, tone = (k) => css(mix(r[dk ? 1 : 2], r[dk ? 0 : 1], k)); const gr = g.createLinearGradient(X - 70, y0, X + 50, y1); gr.addColorStop(0, css(mix(r[dk ? 2 : 3], r[2], dk ? .5 : .25))); gr.addColorStop(.5, tone(0)); gr.addColorStop(1, tone(.75)); g.fillStyle = gr; for (const b of base) g.fill(new Path2D(b));
    for (const l of L) {
      g.fillStyle = gr; g.fill(l.p); g.save(); g.clip(l.p); const s = big0(); s.addPath(l.p, new DOMMatrix().translate(-l.w * .42, -l.w * .12)); g.fillStyle = css(r[dk ? 0 : 1], .55); g.fill(s, 'evenodd');
      const e = l.P[7]; const q = g.createLinearGradient(l.P[0], l.P[1], l.P[6], e); q.addColorStop(0, css(r[1], 0)); q.addColorStop(.55, css(r[1], 0)); q.addColorStop(1, css(mix(r[1], r[0], .5), .6)); g.fillStyle = q; g.fill(l.p); g.restore();
      const n = l.L.length, f = Math.floor(n * .3), edge = E => { g.beginPath(); E.slice(f).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }; g.strokeStyle = css(mix(r[0], [30, 14, 40], .3), .72); g.lineWidth = 1.7; edge(l.L); g.strokeStyle = css(mix(r[0], [30, 14, 40], .3), .5); edge(l.R);
      if (l.w > 9 && o.shine !== 0) { const S = sub(l.P, .3, .62); this.brush(S.map((v, i) => i % 2 ? v : v - l.w * .22), l.w * .2, css(mix(r[4], [255, 255, 255], .25), dk ? .18 : .55)); this.brush(sub(l.P, .12, .9).map((v, i) => i % 2 ? v : v + l.w * .2), 1, css(r[0], .4)); }
    }
    return all;
  }
}
const CIOCCA = t => Math.min(1, .3 + Math.sqrt(t) * 1.7) * Math.pow(1 - t, .7) * (1 + .42 * Math.sin(Math.PI * t)); // radice stretta, pancia, punta
const bez = (P, t) => { const u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t; return [a * P[0] + b * P[2] + c * P[4] + d * P[6], a * P[1] + b * P[3] + c * P[5] + d * P[7]]; };
const sub = (P, a, b) => { const p0 = bez(P, a), p3 = bez(P, b), p1 = bez(P, a + (b - a) / 3), p2 = bez(P, a + (b - a) * 2 / 3); return [...p0, (-5 * p0[0] + 18 * p1[0] - 9 * p2[0] + 2 * p3[0]) / 6, (-5 * p0[1] + 18 * p1[1] - 9 * p2[1] + 2 * p3[1]) / 6, (2 * p0[0] - 9 * p1[0] + 18 * p2[0] - 5 * p3[0]) / 6, (2 * p0[1] - 9 * p1[1] + 18 * p2[1] - 5 * p3[1]) / 6, ...p3]; };
function ribbon(P, w, prof) { const L = [], R = [], n = 22; for (let i = 0; i <= n; i++) { const t = i / n, [x, y] = bez(P, t), [x1, y1] = bez(P, Math.min(1, t + .02)), [x0, y0] = bez(P, Math.max(0, t - .02)), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, k = w * Math.max(0, prof(t)); L.push([x - dy / l * k, y + dx / l * k]); R.push([x + dy / l * k, y - dx / l * k]); } const p = new Path2D(); [...L, ...[...R].reverse()].forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return { p, L, R, P, w }; }
// Espressioni: apertura occhi, sopracciglia [interno, esterno], bocca, inclinazione del capo
const EX = { n: [1, 0, 0, 'n', 0], f: [.9, -3, -1, 'sorriso', -2.5], r: [0, -6, -1, 'riso', -4], a: [.84, 9, -6, 'dura', 2], t: [.74, -8, 4, 'giu', 3.5], s: [1.16, -11, -8, 'o', -1], d: [.88, 7, -4, 'ferma', 1], c: [0, 0, 1, 'n', 2.5], g: [.82, 4, -8, 'ghigno', -4] };
// Acconciature: [base], [ciocche dietro], [ciocche davanti]. Ciocca: x0 y0, controllo, punta, spessore (x dal centro del viso)
const cap = (hw, h) => `M${X - hw - 7} 166 C${X - hw - 24} 16 ${X + hw + 24} 16 ${X + hw + 7} 166 C${X + hw + 4} 146 ${X + hw - 2} ${h + 22} ${X + 36} ${h} C${X + 12} ${h - 10} ${X - 12} ${h - 10} ${X - 36} ${h} C${X - hw + 2} ${h + 22} ${X - hw - 4} 146 ${X - hw - 7} 166Z`;
const HAIR = {
  spiky: { h: 108, back: [[-40, 120, -92, 110, -128, 146, 26], [40, 120, 92, 112, 126, 152, 26], [-40, 92, -94, 66, -124, 84, 28], [40, 92, 96, 70, 126, 92, 28], [-38, 150, -78, 168, -96, 200, 20], [38, 150, 78, 168, 94, 204, 20]], front: [[-34, 86, -66, 44, -104, 34, 27], [38, 86, 70, 48, 106, 42, 27], [-12, 78, -30, 36, -56, 14, 26], [20, 80, 40, 36, 68, 18, 26], [4, 78, 2, 36, 12, 10, 24], [50, 84, 78, 116, 64, 178, 17], [-50, 84, -80, 116, -66, 180, 17], [30, 76, 62, 104, 46, 154, 19], [-34, 76, -68, 104, -50, 156, 20], [14, 70, 34, 104, 20, 150, 19], [-12, 70, -46, 104, -26, 158, 23], [2, 70, -10, 106, 2, 140, 13]] },
  short: { h: 104, back: [[-44, 120, -74, 150, -66, 196, 16], [44, 120, 74, 150, 66, 196, 16]], front: [[34, 62, 82, 82, 70, 160, 21], [-34, 62, -84, 82, -70, 160, 21], [16, 52, 66, 76, 50, 134, 22], [-26, 54, -70, 86, -48, 142, 21], [8, 50, 40, 90, 24, 132, 19], [-4, 50, -46, 86, -18, 138, 22]] },
  slick: { h: 96, back: [[-46, 120, -76, 160, -66, 206, 16], [46, 120, 76, 160, 66, 206, 16]], front: [[22, 64, 84, 52, 76, 168, 22], [16, 62, -66, 34, -74, 166, 25], [22, 62, -30, 52, -58, 132, 20], [24, 62, 70, 74, 54, 128, 14], [22, 64, 10, 84, -20, 116, 13], [24, 66, 34, 96, 8, 146, 8]] },
  bob: { h: 108, body: `M${X - 72} 130 C${X - 92} 30 ${X + 92} 30 ${X + 72} 130 C${X + 90} 180 ${X + 92} 226 ${X + 74} 252 L${X - 74} 252 C${X - 92} 226 ${X - 90} 180 ${X - 72} 130Z`, back: [[-58, 170, -88, 220, -58, 268, 24], [58, 170, 88, 220, 58, 268, 24], [-34, 190, -50, 236, -30, 262, 20], [34, 190, 50, 236, 30, 262, 20]], front: [[58, 84, 96, 160, 72, 250, 17], [-58, 84, -96, 160, -72, 252, 17], [36, 70, 80, 104, 62, 166, 17], [-34, 68, -80, 104, -61, 168, 18], [14, 58, 48, 98, 32, 152, 21], [-10, 58, -48, 98, -28, 156, 22], [4, 58, 12, 100, 2, 148, 17]] },
  long: { h: 108, body: `M${X - 74} 130 C${X - 96} 28 ${X + 96} 28 ${X + 74} 130 C${X + 92} 220 ${X + 112} 300 ${X + 108} 402 L${X - 108} 402 C${X - 112} 300 ${X - 92} 220 ${X - 74} 130Z`, back: [[-60, 160, -112, 280, -104, 420, 26], [60, 160, 112, 280, 106, 420, 26], [-40, 190, -76, 300, -66, 430, 24], [40, 190, 76, 300, 68, 430, 24]], front: [[58, 82, 102, 180, 88, 350, 17], [-58, 82, -102, 180, -90, 356, 17], [36, 68, 82, 104, 63, 184, 16], [-36, 68, -82, 104, -63, 186, 16], [16, 58, 50, 96, 32, 156, 19], [-14, 58, -50, 96, -32, 158, 20], [2, 58, -8, 100, 4, 146, 16]] },
  ponytail: { h: 104, back: [[34, 66, 150, 40, 124, 330, 36], [40, 70, 118, 100, 92, 352, 26], [44, 76, 176, 120, 146, 270, 18], [-44, 130, -70, 170, -60, 208, 14]], front: [[38, 64, 88, 96, 66, 196, 18], [-36, 64, -92, 100, -66, 210, 20], [18, 54, 66, 86, 48, 154, 20], [-20, 54, -74, 90, -48, 162, 22], [6, 52, 30, 96, 22, 142, 17], [0, 52, -40, 90, -14, 156, 21]] },
  bun: { h: 100, back: [], front: [[8, 52, 84, 58, 68, 184, 22], [-8, 52, -84, 58, -68, 184, 22], [6, 52, 52, 74, 50, 138, 19], [-6, 52, -52, 74, -50, 138, 19]] },
  braid: { h: 104, back: [[-50, 130, -80, 190, -64, 240, 18], [50, 130, 80, 190, 64, 240, 18]], front: [[36, 66, 92, 100, 66, 214, 18], [-38, 64, -92, 100, -66, 210, 19], [16, 52, 64, 82, 52, 158, 21], [-22, 52, -74, 90, -52, 164, 21], [-8, 50, 34, 82, 26, 144, 18], [-12, 50, -38, 96, -18, 150, 18]] },
};
HAIR.longwild = { ...HAIR.long, back: [...HAIR.long.back, [-44, 100, -96, 96, -114, 142, 22], [44, 100, 98, 100, 114, 150, 22], [-46, 140, -106, 170, -122, 236, 20], [46, 140, 106, 174, 122, 244, 20]], front: [...HAIR.long.front, [-18, 62, -44, 34, -74, 30, 17], [16, 62, 40, 32, 70, 30, 17], [0, 60, 6, 30, -8, 12, 15]] };
export function drawPortrait(name, ex = 'n', cv = document.createElement('canvas'), scale = 1) {
  const L = LOOKS[name] || { skin: '#f0c09a', hair: '#7b4a2c', style: 'spiky', eye: '#3f9c8c', coat: '#2f5f8f', weapon: 'spada' }; cv.width = W * scale; cv.height = H * scale; const g = cv.getContext('2d'); g.scale(scale, scale); const p = new Pen(g), E = EX[ex] || EX.n;
  if (L.robot) { robot(p, L, ex); finish(g); return cv; }
  const fem = L.fem, kid = L.child && !L.old, soft = fem || kid, big = (L.wide || 1) > 1.12; g.translate(0, kid ? 34 : 0);
  const hw = kid ? 65 : big ? 65 : 61, chin = kid ? 218 : fem ? 229 : big ? 238 : 234, hc = L.hair, sk = ramp(L.skin), st = L.style, HS = HAIR[st], r = rng(hashStr(name)); void r;
  const shSkin = mix(mix(sk[1], [205, 96, 88], .24), sk[2], .15), skinA = a => css(shSkin, a), off = a => a.map(l => l.map((v, i) => i % 2 === 0 && i < l.length - 1 ? v + X : v));
  const tilt = f => { g.save(); g.translate(X, 250); g.rotate((E[4] + (L.mask ? 0 : -1.2)) * Math.PI / 180); g.translate(-X, -250); f(); g.restore(); };
  // --- dietro
  tilt(() => {
    if (HS && st !== 'bun') p.hair(HS.body ? [HS.body] : [`M${X - 64} 130 C${X - 74} 60 ${X + 74} 60 ${X + 64} 130 L${X + 54} 196 L${X - 54} 196Z`], off(HS.back), hc, { dark: 1, y1: HS.body ? 380 : 220 });
    if (st === 'bun') p.hair([`M${X - 32} 60 C${X - 50} 4 ${X + 50} 4 ${X + 32} 60Z`], off([[-26, 50, -30, 14, 16, 12, 15], [28, 52, 34, 20, -8, 22, 15]]), hc, { y0: 6, y1: 80 });
  });
  if (L.cape) p.form(`M${X - 70} 262 C${X - 150} 276 ${X - 172} 336 ${X - 180} 404 L${X + 180} 404 C${X + 172} 336 ${X + 150} 276 ${X + 70} 262Z`, L.cape, { y0: 250 });
  if (st === 'hood') tilt(() => p.form(`M${X - 86} 150 C${X - 106} 16 ${X + 106} 16 ${X + 86} 150 C${X + 98} 220 ${X + 92} 264 ${X + 70} 284 L${X - 70} 284 C${X - 92} 264 ${X - 98} 220 ${X - 86} 150Z`, mix(ramp(L.hood || hc)[1], ramp(L.hood || hc)[0], .4).reduce((a, v) => a + Math.round(v).toString(16).padStart(2, '0'), '#'), { y0: 30, y1: 280, rim: 0 }));
  // --- collo e busto
  const nw = kid ? 18 : fem ? 21 : big ? 34 : 27; const neck = p.form(`M${X - nw} 200 C${X - nw} 234 ${X - nw - 2} 248 ${X - nw - 12} 262 L${X - 14} 292 L${X + 14} 292 L${X + nw + 12} 262 C${X + nw + 2} 248 ${X + nw} 234 ${X + nw} 200Z`, L.skin, { sa: .3, rim: 0, y0: 180, y1: 300 });
  g.save(); g.clip(neck); p.fill(`M${X - 60} 190 L${X + 60} 190 L${X + 60} ${chin + 10} C${X + 24} ${chin + 34} ${X - 14} ${chin + 30} ${X - 60} ${chin + 2}Z`, skinA(soft ? .55 : .8)); if (!soft) p.line(`M${X - 9} 262 Q${X - 7} 250 ${X - 12} 240`, skinA(.6), 2); g.restore();
  const sw = (kid ? 82 : fem ? 99 : 114) * (big ? 1.17 : 1), sy = big ? 262 : 269, wa = fem ? 14 : 2; const cr = ramp(L.coat);
  p.form(`M${X - nw - 9} 252 C${X - 46} 268 ${X - sw + 10} ${sy + 2} ${X - sw} ${sy + 38} C${X - sw - 10} 350 ${X - sw - 12} 380 ${X - sw - 12 + wa} 404 L${X + sw + 12 - wa} 404 C${X + sw + 12} 380 ${X + sw + 10} 350 ${X + sw} ${sy + 38} C${X + sw - 10} ${sy + 2} ${X + 46} 268 ${X + nw + 9} 252 C${X + 12} 280 ${X - 12} 280 ${X - nw - 9} 252Z`, L.coat, { y0: 250, sx: -22, sy: -5 });
  sides(s => { const a = x => X + s * x; p.fold([a(sw - 27), 322, a(sw - 22), 350, a(sw - 32), 376, a(sw - 26), 408], L.coat, 4.5, .75); p.fold([a(sw - 6), 312, a(sw - 22), 322, a(sw - 34), 326, a(sw - 48), 322], L.coat, 4, .45); p.fold([a(42), 402, a(52), 376, a(50), 356, a(62), 336], L.coat, 5, .4); p.fold([a(sw - 16), 372, a(sw - 4), 366, a(sw + 2), 362, a(sw + 8), 352], L.coat, 3.4, .4); });
  if (L.shirt || L.trim || fem) p.form(`M${X - nw - 6} 256 L${X} 340 L${X + nw + 6} 256 C${X + 12} 278 ${X - 12} 278 ${X - nw - 6} 256Z`, L.shirt || (fem ? '#efe6dc' : L.coat), { y0: 250, y1: 340, rim: 0 });
  if (L.trim) {
    sides(s => { const a = x => X + s * x; p.form(`M${a(nw + 4)} 240 C${a(nw + 18)} 244 ${a(nw + 30)} 252 ${a(nw + 38)} 266 C${a(nw + 22)} 292 ${a(30)} 318 ${a(2)} 348 C${a(8)} 318 ${a(nw + 2)} 284 ${a(nw + 4)} 240Z`, L.coat, { y0: 236, y1: 350, sx: -5, sy: -4 }); const d = `M${a(nw + 34)} 268 C${a(nw + 20)} 292 ${a(28)} 316 ${a(4)} 340`; p.line(d, css(ramp(L.trim)[0], .8), 6.4); p.line(d, L.trim, 4); });
    p.line(`M${X} 347 L${X} 404`, css(ramp(L.trim)[0], .8), 6.4); p.line(`M${X} 347 L${X} 404`, L.trim, 3.8); for (const y of [366, 392]) sides(s => { p.ell(X + s * 17, y + 1, 5.4, 5.4, css(ramp('#c9973a')[0])); p.ell(X + s * 17, y, 4.2, 4.2, '#eebf5e'); p.ell(X + s * 17 - 1.3, y - 1.4, 1.5, 1.5, '#fff6d8'); });
  } else if (!L.apron && !L.sash) { p.line(`M${X - nw - 8} 254 C${X - 14} 284 ${X + 14} 284 ${X + nw + 8} 254`, css(cr[0], .9), 5); p.line(`M${X - nw - 10} 258 C${X - 14} 290 ${X + 14} 290 ${X + nw + 10} 258`, css(cr[3], .55), 2.4); if (big || L.pads) { p.line(`M${X} 288 L${X} 404`, css(cr[0], .55), 3); for (const y of [310, 338, 366, 394]) p.line(`M${X - 9} ${y - 5} L${X + 9} ${y + 5} M${X + 9} ${y - 5} L${X - 9} ${y + 5}`, css(mix(cr[4], [230, 200, 150], .5), .7), 2.6); } }
  if (L.apron) { p.form(`M${X - 46} 296 L${X + 46} 296 L${X + 62} 404 L${X - 62} 404Z`, L.apron, { y0: 280 }); sides(s => p.line(`M${X + s * 44} 298 L${X + s * (nw + 6)} 256`, css(ramp(L.apron)[2]), 7)); p.fold([X - 20, 404, X - 14, 376, X - 20, 350, X - 8, 322], L.apron, 4, .4); }
  if (L.sash) { p.form(`M${X - sw + 14} 274 C${X - sw + 26} 264 ${X - sw + 40} 262 ${X - sw + 52} 264 C${X - 10} 318 ${X + 44} 360 ${X + 78} 404 L${X + 30} 404 C${X - 4} 360 ${X - 40} 318 ${X - sw + 14} 274Z`, L.sash, { y0: 260 }); p.fold([X - 46, 296, X - 14, 330, X + 14, 358, X + 48, 400], L.sash, 2.6, .5); }
  if (L.pads) sides(s => { const a = x => X + s * x, c = L.pads, k = ramp(c); for (const [d, y] of [[14, 20], [0, 0]]) p.form(`M${a(sw - 56)} ${272 + y} C${a(sw - 22)} ${240 + y} ${a(sw + 22 + d * .3)} ${254 + y} ${a(sw + 27 + d * .4)} ${322 + y * .9} C${a(sw)} ${311 + y} ${a(sw - 34)} ${312 + y} ${a(sw - 58)} ${324 + y * .6}Z`, c, { y0: 240, y1: 340, sa: .8 }); p.brush([a(sw - 44), 278, a(sw - 26), 262, a(sw - 4), 262, a(sw + 10), 280], 4.4, css(mix(k[4], [255, 255, 255], .5), s < 0 ? .85 : .4)); p.line(`M${a(sw - 48)} 311 C${a(sw - 24)} 301 ${a(sw)} 300 ${a(sw + 18)} 309`, css(k[0], .55), 2.2); for (const q of [-40, -14, 10]) { p.ell(a(sw + q), 306 + Math.abs(q + 14) * .06, 3, 3, css(k[0])); p.ell(a(sw + q) - .8, 305 + Math.abs(q + 14) * .06, 1.7, 1.7, css(k[4])); } });
  if (L.cape) sides(s => { const a = x => X + s * x; p.form(`M${a(30)} 256 C${a(80)} 256 ${a(sw)} 266 ${a(sw + 22)} 300 L${a(sw + 36)} 404 L${a(sw - 12)} 404 C${a(sw - 16)} 326 ${a(78)} 290 ${a(30)} 256Z`, L.cape, { y0: 250 }); p.fold([a(sw - 4), 402, a(sw - 4), 360, a(sw - 16), 320, a(74), 280], L.cape, 5, .6); p.fold([a(sw + 16), 402, a(sw + 14), 360, a(sw + 6), 326, a(sw - 16), 296], L.cape, 5, .5); });
  if (L.cape && !L.mask) sides(s => { p.ell(X + s * 40, 268, 9, 9, '#5a3a1a'); p.ell(X + s * 40, 267, 7.4, 7.4, '#e0b050'); p.ell(X + s * 40 - 2, 264.6, 2.6, 2.6, '#fff3cc'); });
  if (L.robe && !L.trim) p.line(`M${X} 330 L${X} 404`, css(cr[0]), 3);
  if (L.scarf) {
    const c = L.scarf; p.form(`M${X + 14} 286 C${X + 30} 280 ${X + 44} 280 ${X + 56} 286 C${X + 58} 320 ${X + 70} 352 ${X + 80} 384 L${X + 62} 376 L${X + 50} 392 L${X + 40} 374 C${X + 34} 340 ${X + 22} 312 ${X + 14} 286Z`, c, { y0: 280, y1: 390 }); p.fold([X + 38, 292, X + 44, 320, X + 48, 344, X + 58, 372], c, 3.4, .6);
    p.form(`M${X - 46} 238 C${X - 24} 258 ${X + 24} 258 ${X + 46} 238 C${X + 72} 254 ${X + 68} 286 ${X + 46} 296 C${X + 14} 314 ${X - 22} 312 ${X - 48} 294 C${X - 70} 284 ${X - 70} 254 ${X - 46} 238Z`, c, { y0: 236, y1: 312 }); p.fold([X - 54, 262, X - 24, 290, X + 18, 292, X + 54, 266], c, 4.4, .75); p.fold([X - 40, 286, X - 14, 304, X + 12, 304, X + 36, 292], c, 3, .5); p.fold([X - 44, 248, X - 20, 268, X + 16, 270, X + 40, 252], c, 3, .5);
  }
  if (st === 'braid') { for (let i = 5; i >= 0; i--) { const x = X + 62 - i * 3, y = 206 + i * 29; p.form(`M${x - 2} ${y} C${x + 24} ${y - 8} ${x + 34} ${y + 16} ${x + 10} ${y + 40} C${x - 18} ${y + 38} ${x - 24} ${y + 12} ${x - 2} ${y}Z`, hc, { y0: 190, y1: 390, sx: -8 }); p.line(`M${x + 16} ${y + 6} Q${x + 14} ${y + 22} ${x + 2} ${y + 32}`, css(ramp(hc)[0], .5), 1.8); } p.form(`M${X + 42} 384 l28 2 l-2 13 l-28 -2Z`, L.ribbon || '#c23b4a', { rim: 0 }); }
  tilt(() => testa(p, L, { ex, E, fem, kid, soft, big, hw, chin, hc, sk, st, HS, shSkin, skinA, off, name }));
  finish(g); return cv;
}
function testa(p, L, { ex, E, fem, kid, soft, big, hw, chin, hc, sk, st, HS, shSkin, skinA, off, name }) {
  const g = p.g, inkS = css(mix(sk[0], [90, 24, 40], .45));
  if (st !== 'hood' && st !== 'helmet') sides(s => { const a = x => X + s * x; p.form(`M${a(hw - 5)} 152 C${a(hw + 14)} 138 ${a(hw + 16)} 178 ${a(hw + 3)} 192 C${a(hw - 1)} 194 ${a(hw - 4)} 190 ${a(hw - 5)} 186Z`, L.skin, { rim: 0, line: 2, y0: 120, y1: 230, sa: .3 }); p.line(`M${a(hw + 1)} 160 Q${a(hw + 9)} 158 ${a(hw + 4)} 176`, skinA(.9), 2.2); });
  const jw = kid ? .74 : fem ? .7 : big ? .86 : .8, jy = kid ? 20 : fem ? 21 : 22, cw = kid ? 15 : fem ? 14 : 17; /* mandibola: larghezza, altezza; mento */ const face = `M${X - hw} 130 C${X - hw - 2} 56 ${X + hw + 2} 56 ${X + hw} 130 C${X + hw + 1} 170 ${X + hw - 2} 192 ${X + hw * jw} ${chin - jy} C${X + hw * (jw - .16)} ${chin - 7} ${X + cw + 4} ${chin + 4} ${X} ${chin + 4} C${X - cw - 4} ${chin + 4} ${X - hw * (jw - .16)} ${chin - 7} ${X - hw * jw} ${chin - jy} C${X - hw + 2} 192 ${X - hw - 1} 170 ${X - hw} 130Z`, F = new Path2D(face);
  p.form(F, L.skin, { y0: 90, y1: 280, shade: 0, rim: 0, lit: 1 });
  // ciocche davanti: servono prima come ombra portata sul viso
  const front = HS ? off(HS.front) : st === 'hood' && !L.nohair ? off([[-18, 90, -52, 108, -42, 156, 15], [14, 90, 46, 108, 40, 152, 14], [-4, 90, -22, 112, -14, 142, 13]]) : [];
  g.save(); g.clip(F); p.fill(`M${X + hw + 4} 110 C${X + hw - 12} 150 ${X + hw - 10} 186 ${X + 26} ${chin + 8} L${X + 90} ${chin + 8} L${X + 90} 110Z`, skinA(soft && !L.old ? .24 : .42)); const sh = new Path2D(); for (const l of front) sh.addPath(ribbon([l[0], l[1], l[0] + (l[2] - l[0]) * .67, l[1] + (l[3] - l[1]) * .67, l[4] + (l[2] - l[4]) * .67, l[5] + (l[3] - l[5]) * .67, l[4], l[5]], l[6], CIOCCA).p, new DOMMatrix().translate(5, 9)); if (HS || L.hat) sh.addPath(new Path2D(cap(hw, HS ? HS.h + 8 : 112)), new DOMMatrix().translate(0, 6)); if (st === 'hood' || st === 'helmet') sh.addPath(new Path2D(`M0 40 H360 V136 Q${X} 124 0 136Z`)); g.fillStyle = skinA(soft && !L.old ? .46 : .62); g.fill(sh);
  if (L.blush !== 0) sides(s => p.glow(X + s * 35, 196, 22, '238,104,98', ex === 'f' || ex === 'r' || kid ? .5 : fem ? .42 : .2)); p.glow(X - 24, 150, 60, '255,240,205', .22); g.restore();
  if (L.mask) {
    p.form(`M${X - hw + 2} 120 C${X - 42} 92 ${X + 42} 92 ${X + hw - 2} 120 C${X + hw + 2} 180 ${X + 32} 228 ${X} 240 C${X - 32} 228 ${X - hw - 2} 180 ${X - hw + 2} 120Z`, L.mask, { y0: 90, y1: 250 }); sides(s => { const a = x => X + s * x; p.fill(`M${a(12)} 168 C${a(22)} 151 ${a(42)} 152 ${a(48)} 164 C${a(38)} 178 ${a(22)} 178 ${a(12)} 168Z`, '#100b18'); p.brush([a(12), 160, a(24), 144, a(40), 144, a(50), 156], 2.4, '#b39a68'); p.brush([a(18), 186, a(26), 196, a(26), 208, a(20), 218], 1.6, 'rgba(120,96,70,.55)'); });
    if (L.becco) { p.form(`M${X - 24} 172 C${X - 12} 160 ${X + 12} 160 ${X + 24} 172 C${X + 20} 212 ${X + 6} 246 ${X - 8} 262 C${X - 16} 238 ${X - 26} 204 ${X - 24} 172Z`, L.becco, { y0: 158, y1: 264 }); p.brush([X - 1, 168, X + 3, 196, X - 1, 226, X - 7, 254], 1.8, 'rgba(255,240,205,.55)'); sides(s => p.ell(X + s * 11, 186, 2.6, 4, '#2a1f22')); }
    p.line(`M${X} 104 L${X} 152`, '#b39a68', 3); p.line(`M${X - 7} 112 L${X + 7} 112 M${X - 5} 122 L${X + 5} 122`, '#b39a68', 2); p.line(`M${X - 13} 210 Q${X} 213 ${X + 13} 210`, '#2b1a30', 2.6); p.line(`M${X + 30} 118 L${X + 22} 134 L${X + 28} 144`, 'rgba(90,70,60,.7)', 1.8);
  } else {
    occhi(p, L, { ex, E, fem, kid, soft, hw, sk, skinA });
    // naso
    if (soft) { p.brush([X + 1, 190, X + 6, 194, X + 5, 199, X - 3, 199], 2, skinA(1)); p.ell(X - 2, 189, 2, 2.6, 'rgba(255,250,235,.75)'); } else { p.fill(`M${X + 2} 172 C${X + 9} 184 ${X + 12} 194 ${X + 8} 198 C${X + 2} 202 ${X - 6} 201 ${X - 8} 198 C${X - 2} 199 ${X + 2} 197 ${X + 2} 172Z`, skinA(.85)); p.brush([X - 8, 198, X - 3, 202, X + 4, 202, X + 9, 197], 1.8, inkS); p.ell(X - 2, 189, 2.6, 5, 'rgba(255,248,230,.55)'); }
    if (L.old) { sides(s => { p.brush([X + s * 18, 202, X + s * 27, 208, X + s * 30, 214, X + s * 28, 222], 1.7, skinA(1)); p.brush([X + s * 24, 190, X + s * 32, 195, X + s * 42, 194, X + s * 50, 188], 1.4, skinA(.9)); }); p.brush([X - 28, 122, X - 10, 117, X + 10, 117, X + 28, 122], 1.6, skinA(1)); }
    if (L.scar) { const q = name === 'ilaria' ? [X + 48, 180, X + 42, 190, X + 34, 200, X + 28, 208] : [X + 18, 128, X + 26, 152, X + 36, 184, X + 42, 206]; p.brush(q, 3.2, css(mix(sk[1], [190, 60, 60], .5))); p.brush(q.map((v, i) => i % 2 ? v : v - 1.5), 1.1, css(sk[4], .8)); }
    const my = kid ? 207 : fem ? 213 : 216;
    if (L.baffi) { const r = ramp(L.baffi); sides(s => { p.brush([X + s, my - 10, X + s * 14, my - 14, X + s * 26, my - 4, X + s * 40, my - 12], 6, css(mix(r[0], [30, 14, 40], .4))); p.brush([X + s, my - 10.5, X + s * 14, my - 14, X + s * 26, my - 5, X + s * 38, my - 12], 4.4, css(r[2])); p.brush([X + s * 4, my - 12, X + s * 14, my - 15, X + s * 24, my - 8, X + s * 32, my - 10], 1.2, css(r[4], .7)); }); }
    if (L.paint) sides(s => { for (const k of [0, 1]) p.brush([X + s * 20, 193 + k * 9, X + s * 32, 191 + k * 9, X + s * 42, 189 + k * 8, X + s * 54, 182 + k * 8], 3 - k * .7, css(ramp(L.paint)[2], .85)); });
    if (L.beard) barba(p, L, { hw, chin, my });
    bocca(p, L, { m: E[3], my, soft, fem, inkS, skinA });
    if (L.glasses) { sides(s => { const d = `M${X + s * 12} 160 C${X + s * 14} 152 ${X + s * 50} 150 ${X + s * 52} 160 C${X + s * 54} 186 ${X + s * 42} 194 ${X + s * 32} 194 C${X + s * 20} 194 ${X + s * 11} 184 ${X + s * 12} 160Z`; p.fill(d, 'rgba(200,230,255,.16)'); p.line(d, '#5a3a24', 4.2); p.line(d, '#c08a4a', 1.8); p.line(`M${X + s * 32 - 12} 180 L${X + s * 32 - 2} 160`, 'rgba(255,255,255,.55)', 3); }); p.line(`M${X - 12} 164 Q${X} 157 ${X + 12} 164`, '#8a5a30', 3.4); }
  }
  // --- capelli, cappucci, elmi
  if (HS) p.hair([cap(hw, HS.h)], front, hc, { y1: st === 'long' || st === 'longwild' ? 340 : 210 });
  if (st === 'ponytail') { p.form(`M${X + 38} 56 l30 -6 l6 24 l-28 8Z`, L.ribbon || '#d8a640', { y0: 40, y1: 90 }); }
  if (st === 'hood') { if (front.length) p.hair([], front, hc, {}); const h = L.hood || hc; p.form(`M${X - 88} 180 C${X - 112} 10 ${X + 112} 10 ${X + 88} 180 C${X + 88} 238 ${X + 72} 266 ${X + 50} 286 C${X + 70} 210 ${X + 74} 84 ${X} 84 C${X - 74} 84 ${X - 70} 210 ${X - 50} 286 C${X - 72} 266 ${X - 88} 238 ${X - 88} 180Z`, h, { y0: 20, y1: 280 }); sides(s => { p.fold([X + s * 74, 250, X + s * 86, 200, X + s * 84, 130, X + s * 52, 76], h, 4, .5); }); p.fold([X, 80, X + 2, 74, X + 3, 68, X, 60], h, 3, .5); }
  if (st === 'helmet') {
    const c = L.helm, k = ramp(c); p.hair([], off([[0, 48, 30, -30, 104, 22, 20], [2, 50, 40, -2, 92, 44, 13]]), L.plume, { y0: -10, y1: 60 }); p.form(`M${X - hw - 13} 206 C${X - hw - 32} 20 ${X + hw + 32} 20 ${X + hw + 13} 206 L${X + hw - 7} 222 C${X + hw - 1} 172 ${X + hw - 5} 142 ${X + hw - 13} 134 L${X - hw + 13} 134 C${X - hw + 5} 142 ${X - hw + 1} 172 ${X - hw + 7} 222Z`, c, { y0: 30, y1: 240, sa: .8 }); p.form(`M${X - hw - 2} 116 Q${X} 100 ${X + hw + 2} 116 L${X + hw} 137 Q${X} 124 ${X - hw} 137Z`, c, { y0: 90, y1: 150 });
    p.brush([X - 48, 100, X - 46, 74, X - 34, 62, X - 16, 58], 5, css(mix(k[4], [255, 255, 255], .6), .8)); p.form(`M${X - 6} 40 L${X + 6} 40 L${X + 5} 112 L${X - 5} 112Z`, c, { y0: 30, y1: 110 }); for (const x of [-46, -16, 16, 46]) { p.ell(X + x, 122 + Math.abs(x) * .06, 3.4, 3.4, css(k[0])); p.ell(X + x - .8, 121 + Math.abs(x) * .06, 1.9, 1.9, css(k[4])); }
  }
  // --- accessori
  if (L.goggles) { p.form(`M${X - hw - 13} 92 Q${X} 66 ${X + hw + 13} 92 L${X + hw + 12} 110 Q${X} 84 ${X - hw - 12} 110Z`, '#5a3f30', { y0: 70, y1: 110 }); sides(s => { const x = X + s * 29; p.ell(x, 88, 26, 22, '#3a2418'); p.ell(x, 87, 24, 20, '#b98a48'); p.ell(x - 2, 85, 21, 17, '#e0b468'); p.ell(x, 88, 18, 14.5, '#174a54'); p.ell(x + 1, 91, 15, 11, '#2f98a0'); p.brush([x - 13, 90, x - 12, 80, x - 4, 77, x + 5, 78], 3, '#d6fff8'); }); p.line(`M${X - 6} 88 h12`, '#3a2418', 5); }
  if (L.gem) { p.line(`M${X - 56} 100 Q${X} 126 ${X + 56} 100`, '#7a5a20', 4.4); p.line(`M${X - 56} 99 Q${X} 125 ${X + 56} 99`, '#f0cf78', 2.4); p.glow(X, 124, 36, '141,240,255', .65); p.form(`M${X} 107 l11 14 l-11 19 l-11 -19Z`, L.gem, { y0: 100, y1: 145, rim: 0, sx: -7, sy: 0 }); p.fill(`M${X - 1} 111 l-7 10 l7 4Z`, 'rgba(255,255,255,.85)'); }
  if (L.hat === 'fascia') { p.form(`M${X - hw - 12} 102 Q${X} 76 ${X + hw + 12} 102 L${X + hw + 11} 128 Q${X} 102 ${X - hw - 11} 128Z`, L.hatc, { y0: 80, y1: 130 }); p.fold([X - 60, 112, X - 24, 94, X + 24, 94, X + 60, 112], L.hatc, 3, .5); }
  if (L.hat === 'basco') { const c = L.hatc, k = ramp(c); p.form(`M${X - hw - 5} 100 C${X - 70} 60 ${X - 40} 44 ${X + 6} 44 C${X + 40} 44 ${X + 62} 60 ${X + hw + 6} 92 C${X + 40} 74 ${X - 30} 76 ${X - hw - 5} 100Z`, c, { y0: 40, y1: 104 }); p.form(`M${X - hw - 6} 96 C${X - hw - 58} 74 ${X - 78} 14 ${X - 10} 12 C${X + 50} 8 ${X + 92} 40 ${X + hw + 8} 86 C${X + 44} 58 ${X - 26} 62 ${X - hw - 6} 96Z`, c, { y0: 8, y1: 100, sa: .7 }); p.fold([X - 88, 66, X - 50, 38, X - 6, 34, X + 40, 46], c, 5, .5); p.fold([X - 60, 34, X - 30, 22, X + 6, 22, X + 34, 30], c, 3.4, .4); p.brush([X - 12, 14, X - 14, 6, X - 18, 0, X - 24, -2], 4, css(k[1])); p.ell(X + 46, 66, 10, 10, '#6a4418'); p.ell(X + 46, 65, 8, 8, '#eebf5e'); p.ell(X + 43.4, 62.4, 2.6, 2.6, '#fff6d8'); }
  if (L.hat === 'ufficiale') {
    p.form(`M${X - hw - 6} 78 C${X - hw - 34} 40 ${X - 60} 12 ${X} 12 C${X + 60} 12 ${X + hw + 34} 40 ${X + hw + 6} 78 C${X + 40} 62 ${X - 40} 62 ${X - hw - 6} 78Z`, L.hatc, { y0: 12, y1: 80 }); p.form(`M${X - hw - 6} 74 C${X - 40} 58 ${X + 40} 58 ${X + hw + 6} 74 L${X + hw + 4} 92 C${X + 40} 76 ${X - 40} 76 ${X - hw - 4} 92Z`, '#3a2436', { y0: 60, y1: 92 }); p.form(`M${X} 44 L${X + 9} 56 L${X} 72 L${X - 9} 56Z`, '#f0c860', { y0: 44, y1: 72 });
  }
  if (L.hat === 'paglia') { const c = '#e2c274'; p.form(`M${X - 66} 100 C${X - 62} 16 ${X + 62} 16 ${X + 66} 100Z`, c, { y0: 20, y1: 110 }); p.form(`M${X - 66} 80 Q${X} 70 ${X + 66} 80 L${X + 68} 102 L${X - 68} 102Z`, '#a8443a', { y0: 70, y1: 110 }); p.form(`M${X - 134} 116 C${X - 60} 76 ${X + 60} 76 ${X + 134} 116 C${X + 60} 134 ${X - 60} 134 ${X - 134} 116Z`, c, { y0: 80, y1: 140 }); for (let i = -5; i < 6; i++) p.line(`M${X + i * 12} 92 L${X + i * 21} ${126 - Math.abs(i) * 1.6}`, 'rgba(120,80,30,.35)', 1.6); }
  if (L.hat === 'ali') { for (const d of [-1, 1]) p.form(`M${X + d * 62} 112 L${X + d * 84} 70 L${X + d * 132} 6 L${X + d * 122} 62 L${X + d * 128} 84 L${X + d * 104} 102 L${X + d * 82} 128Z`, L.hatc || '#f4f6fa', { y0: 4, y1: 128 }); p.form(`M${X - 74} 104 Q${X - 60} 50 ${X} 44 Q${X + 60} 50 ${X + 74} 104 Q${X} 78 ${X - 74} 104Z`, '#c8d0dc', { y0: 44, y1: 104 }); p.fold([X - 66, 96, X, 72, X + 66, 96], '#8ab0d8', 3.4, .7); }
  if (L.hat === 'corona') { p.form(`M${X - 66} 96 L${X - 84} 24 L${X - 40} 56 L${X - 14} 4 L${X + 16} 52 L${X + 60} 12 L${X + 74} 96 Q${X} 74 ${X - 66} 96Z`, '#f0c848', { y0: 4, y1: 100 }); p.fold([X - 62, 86, X, 64, X + 70, 86], '#c8963a', 3.4, .6); }
  if (L.hat === 'cuoco') { p.form(`M${X - 58} 92 C${X - 112} 50 ${X - 70} 0 ${X - 30} 18 C${X - 10} -8 ${X + 30} -8 ${X + 38} 18 C${X + 90} 4 ${X + 104} 60 ${X + 58} 92Z`, '#f4efe4', { y0: 0, y1: 110 }); for (const x of [-26, 4, 32]) p.fold([X + x, 88, X + x - 6, 66, X + x + 4, 50, X + x - 4, 32], '#d8d0c4', 3.4, .5); p.form(`M${X - 62} 84 Q${X} 74 ${X + 62} 84 L${X + 64} 112 Q${X} 100 ${X - 64} 112Z`, '#e6dfd0', { y0: 80, y1: 115 }); }
}
function occhi(p, L, { ex, E, fem, kid, soft, hw, sk, skinA }) {
  const g = p.g, ey = 170, ew = kid ? 20.5 : fem ? 19.5 : 18.5, eh = (kid ? 19.5 : fem ? 18 : 14.5) * (E[0] || 1), ir = ramp(L.eye || '#555555'), hb = ramp(L.beard || (L.style === 'bald' ? '#6a5040' : L.hair)), bc = css(mix(hb[0], [40, 20, 30], .35));
  if (L.blind) { p.form(`M${X - hw - 2} 150 C${X - 30} 159 ${X + 30} 159 ${X + hw + 2} 150 L${X + hw + 1} 186 C${X + 30} 193 ${X - 30} 193 ${X - hw - 1} 186Z`, '#e9e2d2', { y0: 150, y1: 200, sy: -5 }); p.fold([X - 56, 170, X - 20, 178, X + 20, 176, X + 56, 166], '#c9bfae', 3, .6); p.fold([X - 50, 182, X - 20, 187, X + 10, 186, X + 40, 180], '#c9bfae', 2.4, .5); }
  else sides(s => {
    const x = X + s * 32, a = v => x + s * v; // a(-) verso il naso, a(+) verso la tempia
    if (L.patch && s > 0) { p.line(`M${X - hw} 128 L${x + 28} 156`, '#1c1522', 5.4); p.form(`M${x - 23} 150 C${x - 8} 144 ${x + 12} 146 ${x + 26} 153 C${x + 24} 178 ${x + 12} 194 ${x} 194 C${x - 14} 192 ${x - 22} 172 ${x - 23} 150Z`, '#352a3a', { y0: 140, y1: 200 }); return; }
    if (!E[0]) { const u = ex === 'r'; p.brush(u ? [a(-ew), ey + 7, a(-8), ey - 10, a(10), ey - 11, a(ew + 3), ey + 6] : [a(-ew), ey - 1, a(-8), ey + 10, a(10), ey + 11, a(ew + 3), ey - 1], 3.4, INK); if (fem) p.brush([a(ew - 2), ey + (u ? 0 : 5), a(ew + 3), ey + (u ? 0 : 6), a(ew + 7), ey + (u ? 1 : 5), a(ew + 10), ey + (u ? -1 : 2)], 1.6, INK); return; }
    const top = [a(-ew + 1), ey + 4, a(-ew + 6), ey - eh - 2, a(8), ey - eh - 5, a(ew + 2), ey - 4], q = new Path2D(`M${top[0]} ${top[1]} C${top.slice(2).join(' ')} C${a(ew)} ${ey + eh * .62} ${a(7)} ${ey + eh * .98} ${a(-3)} ${ey + eh * .92} C${a(-11)} ${ey + eh * .86} ${a(-ew + 2)} ${ey + 11} ${top[0]} ${top[1]}Z`);
    g.save(); const wg = g.createLinearGradient(0, ey - eh, 0, ey + eh); wg.addColorStop(0, '#c9c3dc'); wg.addColorStop(.45, '#fbf7fb'); g.fillStyle = wg; g.fill(q); g.clip(q);
    const ix = x + (L.mask ? 0 : -1.5), iy = ey + (ex === 's' ? 0 : .5), ia = kid ? 13.4 : fem ? 12.2 : 11, ib = kid ? 17 : fem ? 16 : 13.4, gr = g.createLinearGradient(0, iy - ib, 0, iy + ib); gr.addColorStop(0, css(mix(ir[0], [24, 12, 40], .5))); gr.addColorStop(.42, css(ir[1])); gr.addColorStop(.72, css(ir[3])); gr.addColorStop(1, css(ir[4])); p.ell(ix, iy, ia, ib, css(mix(ir[0], [20, 10, 34], .6))); g.fillStyle = gr; g.beginPath(); g.ellipse(ix, iy, ia - 1.7, ib - 1.7, 0, 0, 7); g.fill();
    p.ell(ix, iy, soft ? 4.6 : 3.9, soft ? 6.2 : 5, '#150c20'); for (let i = 0; i < 7; i++) { const t = .5 + i * .36; p.line(`M${ix + Math.cos(t) * 6} ${iy + Math.sin(t) * 7.4} L${ix + Math.cos(t) * (ia - 3)} ${iy + Math.sin(t) * (ib - 3)}`, css(mix(ir[4], [255, 255, 255], .4), .5), 1.2); } p.ell(ix, iy + ib * .66, ia * .55, ib * .2, css(mix(ir[4], [255, 255, 255], .5), .6));
    const lid = new Path2D(`M${a(-ew - 4)} ${ey - 40} L${a(ew + 8)} ${ey - 40} L${a(ew + 8)} ${ey - 2} C${a(8)} ${ey - eh + 4} ${a(-ew + 6)} ${ey - eh + 6} ${a(-ew - 4)} ${ey + 6}Z`); p.fill(lid, 'rgba(48,26,72,.42)'); p.ell(ix - 4.6, iy - ib * .4, soft ? 4.6 : 3.5, soft ? 5.6 : 4.2, '#fff', .2); p.ell(ix + 5, iy + ib * .42, 2.4, 2.8, 'rgba(255,255,255,.9)'); g.restore();
    p.brush(top, fem ? 3.9 : soft ? 3.4 : 3, INK, t => Math.min(1, .12 + t * 2.6) * (.42 + .66 * Math.sin(Math.PI * Math.min(1, .16 + t * .6))) * (t > .9 ? (1 - t) * 7 + .3 : 1)); if (fem) { p.brush([a(ew - 4), ey - 10, a(ew + 2), ey - 13, a(ew + 6), ey - 16, a(ew + 10), ey - 20], 2, INK); p.brush([a(ew), ey - 4, a(ew + 4), ey - 6, a(ew + 8), ey - 8, a(ew + 12), ey - 12], 2, INK); }
    if (soft) p.brush([a(8), ey + eh * .93, a(12), ey + eh * .82, a(16), ey + eh * .55, a(ew), ey + 4], .9, css(mix(sk[0], [80, 24, 40], .5), .6)); else p.brush([a(-2), ey + eh * .95, a(6), ey + eh * 1.02, a(13), ey + eh * .8, a(ew), ey + 4], 1.1, css(mix(sk[0], [80, 24, 40], .5), .85)); p.brush([a(-ew + 8), ey - eh - 6, a(-4), ey - eh - 13, a(10), ey - eh - 12, a(ew), ey - eh * .8 - 4], soft ? .9 : 1.2, skinA(soft ? .7 : 1));
    if (ex === 't') { p.ell(a(8), ey + eh + 6, 3, 5, 'rgba(190,230,255,.95)'); p.ell(a(8) - 1, ey + eh + 4, 1, 1.8, '#fff'); }
  });
  const th = soft ? 2.7 : L.wide > 1.12 ? 5 : 3.9; sides(s => { if (L.patch && s > 0) return; const a = v => X + s * v, i = E[1], o = E[2]; p.brush([a(15), 145 + i, a(26), 137 + i * .8, a(40), 134 + o * .8, a(54), 144 + o], th, bc, t => t < .12 ? .62 + t * 3 : Math.pow(1 - t, .6) * 1.08); });
  if (ex === 'a') sides(s => p.brush([X + s * 7, 150, X + s * 5, 146, X + s * 5, 142, X + s * 8, 137], 1.3, skinA(1)));
}
function barba(p, L, { hw, chin, my }) {
  const b = chin + 16, c = L.beard, r = ramp(c); const f = p.form(`M${X - hw + 1} 170 C${X - hw + 10} 196 ${X - 34} 198 ${X - 18} 202 C${X - 8} 199 ${X + 8} 199 ${X + 18} 202 C${X + 34} 198 ${X + hw - 10} 196 ${X + hw - 1} 170 C${X + hw + 6} 212 ${X + 38} ${b} ${X} ${b + 8} C${X - 38} ${b} ${X - hw - 6} 212 ${X - hw + 1} 170Z`, c, { y0: 170, y1: 260, sa: .5 }); p.g.save(); p.g.clip(f);
  for (let i = -6; i <= 6; i++) p.brush([X + i * 9, 200 + Math.abs(i) * -2, X + i * 9.4, 216, X + i * 7.6, 232, X + i * 5.4, b + 8 - Math.abs(i) * 3], 2, css(i % 2 ? r[0] : r[3], .55)); p.g.restore();
  sides(s => p.brush([X + s * 2, my - 9, X + s * 14, my - 13, X + s * 24, my - 6, X + s * 30, my + 6], 5, css(r[1]))); sides(s => p.brush([X + s * 3, my - 10, X + s * 13, my - 14, X + s * 21, my - 9, X + s * 26, my - 2], 1.4, css(r[4], .6)));
}
function bocca(p, L, { m, my, soft, fem, inkS, skinA }) {
  const g = p.g, c = L.beard ? '#3a1518' : inkS, lip = (y, w = 7) => { if (!L.beard) p.brush([X - w * (soft ? .6 : 1), y, X - 2, y + 2.2, X + 3, y + 2.2, X + w * (soft ? .6 : 1), y], soft ? 1.1 : 1.8, skinA(soft ? .55 : .9)); };
  if (m === 'n') { if (soft) p.brush([X - 10, my - 1.4, X - 4, my + 2.6, X + 4, my + 2.6, X + 10, my - 1.8], 1.6, c); else p.brush([X - 11, my, X - 4, my + 2.4, X + 4, my + 2.4, X + 11, my - .6], 1.8, c); lip(my + 8); }
  if (m === 'ferma') { p.brush([X - 12, my + 1.5, X - 4, my, X + 4, my, X + 12, my + .6], 2, c); lip(my + 8); }
  if (m === 'sorriso') { p.brush([X - 16, my - 5, X - 7, my + 5, X + 7, my + 5, X + 16, my - 5], 2.2, c); sides(s => p.ell(X + s * 17.5, my - 6, 1.5, 1.5, skinA(1))); lip(my + 10, 6); }
  if (m === 'ghigno') { p.brush([X - 11, my + 2, X, my + 4, X + 10, my + 1, X + 18, my - 8], 2.2, c); p.brush([X + 18, my - 12, X + 21, my - 9, X + 21, my - 6, X + 19, my - 3], 1.2, skinA(1)); lip(my + 9, 6); }
  if (m === 'giu') { p.brush([X - 12, my + 4, X - 5, my - 2, X + 5, my - 2, X + 12, my + 4], 2, c); lip(my + 10, 5); }
  if (m === 'riso' || m === 'o' || m === 'dura') {
    const d = m === 'riso' ? `M${X - 18} ${my - 7} Q${X} ${my - 1} ${X + 18} ${my - 7} C${X + 16} ${my + 10} ${X + 8} ${my + 15} ${X} ${my + 15} C${X - 8} ${my + 15} ${X - 16} ${my + 10} ${X - 18} ${my - 7}Z` : m === 'o' ? `M${X - 7.5} ${my + 1} C${X - 7.5} ${my - 9} ${X + 7.5} ${my - 9} ${X + 7.5} ${my + 1} C${X + 7.5} ${my + 11} ${X - 7.5} ${my + 11} ${X - 7.5} ${my + 1}Z` : `M${X - 15} ${my + 6} C${X - 12} ${my - 5} ${X - 5} ${my - 7} ${X} ${my - 6} C${X + 5} ${my - 7} ${X + 12} ${my - 5} ${X + 15} ${my + 6} C${X + 8} ${my + 9} ${X - 8} ${my + 9} ${X - 15} ${my + 6}Z`;
    const q = new Path2D(d); p.fill(q, '#571a2a'); g.save(); g.clip(q); if (m !== 'o') p.fill(`M${X - 22} ${my - 14} H${X + 22} V${my - 1} Q${X} ${my + 3} ${X - 22} ${my - 1}Z`, '#fffaf4'); if (m === 'dura') p.fill(`M${X - 22} ${my + 5} H${X + 22} V${my + 14} H${X - 22}Z`, '#f3e8e4'); p.ell(X, my + 14, 9, 7, '#e0616e'); g.restore(); p.line(q, c, 2.4); lip(my + 20, 5);
  }
  if (fem && !L.old && (m === 'n' || m === 'sorriso' || m === 'ferma')) p.ell(X, my + 5, 5, 1.8, 'rgba(222,96,104,.38)');
}
function finish(g) {
  g.setTransform(1, 0, 0, 1, 0, 0); const w = g.canvas.width, h = g.canvas.height; g.globalCompositeOperation = 'source-atop'; let q = g.createRadialGradient(w * .26, h * .1, 10, w * .26, h * .1, h * .98); q.addColorStop(0, 'rgba(255,238,196,.22)'); q.addColorStop(.5, 'rgba(255,220,190,0)'); q.addColorStop(1, 'rgba(44,20,96,.36)'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
}
function robot(p, L, ex) {
  const c = L.hair, m = f => { f(1); f(-1); }; p.form(`M60 402 L70 300 C90 262 270 262 290 300 L300 402Z`, L.coat, { y0: 250 }); m(s => p.form(`M${X + s * 88} 276 C${X + s * 150} 262 ${X + s * 172} 320 ${X + s * 160} 360 L${X + s * 104} 350Z`, L.pads, { y0: 260, y1: 370 })); p.form(`M150 230 h60 v44 h-60Z`, '#5a5f70', {}); for (const y of [240, 252, 264]) p.line(`M150 ${y} h60`, '#2f3240', 2);
  p.form(`M130 326 h100 v62 h-100Z`, '#6a7080', { y0: 310 }); p.ell(180, 357, 20, 20, '#23232f'); p.ell(180, 357, 14, 14, '#ffb347'); p.ell(176, 352, 6, 6, '#ffe9b0');
  p.line('M180 62 L180 30', '#7a7f90', 7); p.ell(180, 24, 12, 12, '#ffb347'); p.ell(177, 20, 4, 4, '#fff4d0'); p.form('M86 96 C90 56 270 56 274 96 L282 204 C276 244 84 244 78 204Z', c, { y0: 60, y1: 240 }); m(s => p.form(`M${X + s * 98} 128 h${s * 22} v44 h${s * -20}Z`, '#7a7f90', {}));
  p.form('M104 118 h152 q12 0 12 14 v44 q0 14 -12 14 h-152 q-12 0 -12 -14 v-44 q0 -14 12 -14Z', '#23232f', { rim: 0 }); const e = L.eye; m(s => { const x = X + s * 40; const g = p.g; g.shadowColor = e; g.shadowBlur = 16; if (ex === 'f' || ex === 'r') p.line(`M${x - 18} 162 Q${x} 134 ${x + 18} 162`, e, 9); else if (ex === 'a' || ex === 'd') p.fill(`M${x - 20} ${s > 0 ? 142 : 134} L${x + 20} ${s > 0 ? 134 : 142} L${x + 18} 172 L${x - 18} 172Z`, e); else if (ex === 't') p.line(`M${x - 18} 148 Q${x} 168 ${x + 18} 148`, e, 9); else p.fill(`M${x - 18} 134 h36 v${ex === 's' ? 42 : 34} h-36Z`, e); g.shadowBlur = 0; });
  for (const [x, y] of [[98, 104], [262, 104], [96, 216], [264, 216]]) p.ell(x, y, 5, 5, '#e8c98a'); p.line('M150 214 h60', '#4a3324', 5); p.line('M106 206 q14 8 26 0', '#7a5030', 3);
}
const cache = new Map();
// Ritratti anime, scelti nelle Opzioni: chi non ne ha uno, o se il file non arriva, resta con quello disegnato qui
const UMORI = { f: 'sorriso', r: 'sorriso', g: 'sorriso', t: 'triste', s: 'sorpreso', a: 'arrabbiato', c: 'chiusi' }, pronti = new Set();
function anime(n, ex) {
  const L = opts.ritratti ? ANIME[n] : null; if (!L) return null; const via = u => `ritratti/${n}${u ? '_' + u : ''}.webp`;
  if (!pronti.has(n)) { pronti.add(n); for (const u of L) new Image().src = via(u); }
  return via(L.includes(UMORI[ex]) ? UMORI[ex] : '');
}
addEventListener('error', e => { const m = e.target.tagName === 'IMG' && /ritratti\/([A-Za-z0-9]+)(?:_[a-z]+)?\.webp$/.exec(e.target.src); if (!m) return; if (e.target.className === 'pal') e.target.remove(); else e.target.src = disegnato(m[1]); }, true);
// Ciglia: la fascia degli occhi della versione a occhi chiusi, da mostrare per un istante sopra qualunque espressione. A occhi già chiusi o sgranati, niente
export function ciglia(url) {
  const m = /^ritratti\/([A-Za-z0-9]+)(?:_([a-z]+))?\.webp$/.exec(url), P = m && PALPEBRE[m[1]]; if (!P || m[2] === 'chiusi' || m[2] === 'sorpreso') return null;
  return { src: `ritratti/${m[1]}_chiusi.webp`, stile: ['--xa', '--xb', '--ya', '--yb'].map((k, i) => `${k}:${(P[i] / (i < 2 ? 6 : 7)).toFixed(2)}%`).join(';') };
}
export const portraitURL = (n, ex = 'n') => { n = abito(n); return anime(n, ex) || disegnato(n, ex); };
// Chi non è una persona porta con sé il suo ritratto (`ritratto` in LOOKS)
function disegnato(n, ex = 'n') { if (LOOKS[n]?.ritratto) return LOOKS[n].ritratto(ex); const k = n + ex; if (!cache.has(k)) { cache.set(k, drawPortrait(n, ex, undefined, 2).toDataURL('image/webp', .9)); if (cache.size > 60) cache.delete(cache.keys().next().value); } return cache.get(k); }
// Ritratti piccoli per gli elenchi del Diario: restano in memoria tutti
const mini = new Map();
export function miniatura(n) { const a = anime(n, 'n'); if (a) return a; if (LOOKS[n]?.ritratto) return disegnato(n); if (!mini.has(n)) mini.set(n, drawPortrait(n, 'n', undefined, .6).toDataURL('image/webp', .85)); return mini.get(n); }
