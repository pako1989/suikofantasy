// Ritratti disegnati a tratti vettoriali partendo dalla stessa scheda aspetto degli sprite.
import { ramp, css, hashStr, rng } from '../util.js';
import { LOOKS } from '../data/looks.js';
const W = 360, H = 400, INK = '#2a1a2e';
class Pen {
  constructor(g) { this.g = g; }
  // Riempie una sagoma con sfumatura, ombra a mezzaluna e contorno
  form(path, col, o = {}) {
    const g = this.g, r = ramp(col), p = typeof path === 'string' ? new Path2D(path) : path; const y0 = o.y0 ?? 60, y1 = o.y1 ?? 400;
    const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, css(o.lit ? r[3] : r[2])); gr.addColorStop(1, css(o.lit ? r[2] : r[2].map((v, i) => v * .86 + r[1][i] * .14))); g.fillStyle = gr; g.fill(p);
    if (o.shade !== 0) { g.save(); g.clip(p); const s = new Path2D(); s.rect(-50, -50, W + 100, H + 100); s.addPath(p, new DOMMatrix().translate(o.sx ?? -14, o.sy ?? -10)); g.fillStyle = css(r[1], o.sa ?? .75); g.fill(s, 'evenodd'); if (o.rim !== 0) { const q = new Path2D(); q.rect(-50, -50, W + 100, H + 100); q.addPath(p, new DOMMatrix().translate(4, 4)); g.fillStyle = css(r[4], .55); g.fill(q, 'evenodd'); } g.restore(); }
    if (o.line !== 0) { g.strokeStyle = o.ink || css(r[0].map(v => v * .55)); g.lineWidth = o.line || 2.6; g.lineJoin = 'round'; g.stroke(p); } return p;
  }
  line(d, col = INK, w = 3) { const g = this.g; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(new Path2D(d)); }
  fill(d, col) { this.g.fillStyle = col; this.g.fill(new Path2D(d)); }
  ell(x, y, a, b, col, rot = 0) { const g = this.g; g.fillStyle = col; g.beginPath(); g.ellipse(x, y, a, b, rot, 0, 7); g.fill(); }
  // Ciocca: spina curva che si assottiglia
  lock(x0, y0, cx, cy, x1, y1, w, col, o = {}) {
    const L = [], R = [], n = 14; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t, x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1, dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy), l = Math.hypot(dx, dy) || 1, k = w * (o.dark ? 1 : Math.min(1, .25 + t * 4.2)) * Math.pow(1 - t, .62) * (.72 + .5 * Math.sin(Math.min(1, t * 1.9 + .25) * 3.14)); L.push([x - dy / l * k, y + dx / l * k]); R.unshift([x + dy / l * k, y - dx / l * k]); }
    const p = new Path2D(); [...L, ...R].forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); const g = this.g, r = ramp(col);
    const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, css(o.dark ? r[1] : r[2])); gr.addColorStop(.42, css(o.dark ? r[1] : r[3], 1)); gr.addColorStop(.62, css(o.dark ? r[1] : r[2])); gr.addColorStop(1, css(r[1])); g.fillStyle = gr; g.fill(p);
    g.strokeStyle = css(r[0].map(v => v * .6), .9); g.lineWidth = 2; g.lineJoin = 'round'; g.beginPath(); const s = Math.floor(L.length * .12); L.slice(s).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); R.slice(0, R.length - s).forEach(([x, y]) => g.lineTo(x, y)); g.stroke();
    if (w > 11) { g.strokeStyle = css(r[0], .4); g.lineWidth = 1.4; g.beginPath(); g.moveTo(x0 * .7 + x1 * .3, y0 * .7 + y1 * .3); g.quadraticCurveTo(cx, cy, x1 * .9 + x0 * .1, y1 * .9 + y0 * .1); g.stroke(); }
  }
}
// Espressioni: apertura occhi, sopracciglia [interno, esterno], bocca
const EX = { n: [1, 0, 0, 'n'], f: [.86, -3, -1, 'sorriso'], r: [0, -5, -1, 'riso'], a: [.8, 9, -5, 'dura'], t: [.72, -8, 4, 'giu'], s: [1.18, -10, -7, 'o'], d: [.88, 6, -3, 'ferma'], c: [0, 0, 1, 'n'], g: [.8, 5, -7, 'ghigno'] };
export function drawPortrait(name, ex = 'n', cv = document.createElement('canvas'), scale = 1) {
  const L = LOOKS[name]; cv.width = W * scale; cv.height = H * scale; const g = cv.getContext('2d'); g.scale(scale, scale); const p = new Pen(g), E = EX[ex] || EX.n;
  if (L.robot) { robot(p, L, ex); finish(g); return cv; }
  const fem = L.fem, kid = L.child && !L.old, wide = L.wide || 1, big = wide > 1.12; const oy = kid ? 34 : 0; g.translate(0, oy);
  const hw = (kid ? 65 : big ? 66 : fem ? 62 : 62), chin = kid ? 214 : fem ? 221 : big ? 236 : 228, X = 180, hc = L.hair, sk = ramp(L.skin);
  const st = L.style, r = rng(hashStr(name));
  const M = f => { f(1); f(-1); }; // lati speculari
  const mx = (s, x) => X + s * x;
  // capelli dietro
  const back = (d) => p.form(d, hc, { sa: .9, y0: 40, y1: 380 });
  if (st === 'long' || st === 'longwild') { back(`M${X - 78} 130 C${X - 92} 40 ${X + 92} 40 ${X + 78} 130 C${X + 92} 220 ${X + 112} 300 ${X + 100} 400 L${X - 100} 400 C${X - 112} 300 ${X - 92} 220 ${X - 78} 130Z`); M(s => { p.lock(mx(s, 70), 190, mx(s, 98), 280, mx(s, 116), 396, 20, hc, { dark: 1 }); }); }
  if (st === 'bob') back(`M${X - 74} 130 C${X - 88} 40 ${X + 88} 40 ${X + 74} 130 C${X + 86} 180 ${X + 86} 230 ${X + 66} 252 L${X - 66} 252 C${X - 86} 230 ${X - 86} 180 ${X - 74} 130Z`);
  if (st === 'ponytail') { p.lock(X + 40, 70, X + 150, 120, X + 118, 330, 34, hc); p.lock(X + 46, 78, X + 128, 170, X + 88, 300, 20, hc, { dark: 1 }); }
  if (st === 'bun') p.form(`M${X - 34} 58 C${X - 44} 10 ${X + 44} 10 ${X + 34} 58 Z`, hc, { y0: 10, y1: 70 });
  if (st === 'spiky') { for (const [a, b, c, d] of [[-54, 96, -120, 70], [-44, 70, -96, 22], [54, 96, 120, 76], [44, 70, 100, 26], [-60, 130, -112, 128], [60, 130, 114, 134], [-58, 156, -98, 182], [58, 156, 98, 184]]) p.lock(X + a, b, X + a * 1.4, b - 14, X + c, d, 26, hc, { dark: 1 }); p.ell(X, 100, 62, 62, css(ramp(hc)[1])); }
  // mantello e cappuccio dietro
  if (L.cape) p.form(`M${X - 70} 262 C${X - 150} 280 ${X - 170} 340 ${X - 178} 402 L${X + 178} 402 C${X + 170} 340 ${X + 150} 280 ${X + 70} 262Z`, L.cape, { y0: 250 });
  if (st === 'hood') p.form(`M${X - 86} 150 C${X - 104} 20 ${X + 104} 20 ${X + 86} 150 C${X + 96} 220 ${X + 90} 262 ${X + 70} 280 L${X - 70} 280 C${X - 90} 262 ${X - 96} 220 ${X - 86} 150Z`, L.hood || hc, { y0: 30, y1: 280 });
  // collo e busto
  const nw = fem || kid ? 19 : big ? 34 : 25; p.form(`M${X - nw} 205 L${X - nw - 3} 268 L${X + nw + 3} 268 L${X + nw} 205Z`, L.skin, { sx: 0, sy: -44, rim: 0, y0: 180, y1: 300 });
  const sw = (kid ? 84 : fem ? 96 : 116) * (big ? 1.16 : 1), sy = big ? 262 : 268;
  p.form(`M${X - nw - 8} 252 C${X - 50} 268 ${X - sw + 8} ${sy + 4} ${X - sw} ${sy + 42} C${X - sw - 12} 350 ${X - sw - 14} 380 ${X - sw - 14} 402 L${X + sw + 14} 402 C${X + sw + 14} 380 ${X + sw + 12} 350 ${X + sw} ${sy + 42} C${X + sw - 8} ${sy + 4} ${X + 50} 268 ${X + nw + 8} 252 C${X + 12} 282 ${X - 12} 282 ${X - nw - 8} 252Z`, L.coat, { y0: 250, sx: -20, sy: -6 });
  M(s => p.line(`M${mx(s, sw - 24)} 330 C${mx(s, sw - 20)} 360 ${mx(s, sw - 26)} 380 ${mx(s, sw - 24)} 402`, css(ramp(L.coat)[0], .8), 2.4));
  if (L.shirt || L.trim || fem) p.form(`M${X - nw - 4} 256 L${X} 338 L${X + nw + 4} 256 C${X + 12} 280 ${X - 12} 280 ${X - nw - 4} 256Z`, L.shirt || (fem ? '#efe6dc' : L.coat), { y0: 250, y1: 340, rim: 0 });
  if (L.trim) { M(s => p.form(`M${mx(s, nw + 6)} 246 L${mx(s, nw + 34)} 262 L${mx(s, 30)} 330 L${mx(s, 2)} 344 Z`, L.coat, { y0: 240, y1: 350, sx: -6, sy: -4 })); M(s => p.line(`M${mx(s, nw + 31)} 266 L${mx(s, 29)} 327 L${mx(s, 3)} 341`, L.trim, 4.4)); p.line(`M${X} 344 L${X} 402`, L.trim, 5); for (const y of [362, 388]) M(s => p.ell(mx(s, 16), y, 4.4, 4.4, '#f0cf78')); }
  if (L.apron) p.form(`M${X - 48} 292 L${X + 48} 292 L${X + 62} 402 L${X - 62} 402Z`, L.apron, { y0: 280 });
  if (L.sash) p.form(`M${X - sw + 20} 268 L${X - sw + 54} 262 L${X + 74} 402 L${X + 26} 402Z`, L.sash, { y0: 260 });
  if (L.pads) M(s => { p.form(`M${mx(s, sw - 56)} 270 C${mx(s, sw - 20)} 244 ${mx(s, sw + 26)} 262 ${mx(s, sw + 26)} 322 C${mx(s, sw)} 312 ${mx(s, sw - 34)} 314 ${mx(s, sw - 56)} 322Z`, L.pads, { y0: 245, y1: 330 }); p.line(`M${mx(s, sw - 46)} 306 C${mx(s, sw - 20)} 298 ${mx(s, sw + 4)} 298 ${mx(s, sw + 18)} 306`, css(ramp(L.pads)[4], .8), 3); });
  if (L.cape) M(s => p.form(`M${mx(s, 34)} 262 C${mx(s, 80)} 262 ${mx(s, sw)} 270 ${mx(s, sw + 22)} 300 L${mx(s, sw + 34)} 402 L${mx(s, sw - 10)} 402 C${mx(s, sw - 14)} 320 ${mx(s, 80)} 290 ${mx(s, 34)} 262Z`, L.cape, { y0: 255 }));
  if (L.robe && !L.trim) p.line(`M${X} 330 L${X} 402`, css(ramp(L.coat)[0]), 3);
  if (L.scarf) { p.form(`M${X - 48} 246 C${X - 20} 272 ${X + 20} 272 ${X + 48} 246 C${X + 66} 262 ${X + 60} 288 ${X + 44} 294 C${X + 10} 312 ${X - 20} 310 ${X - 46} 292 C${X - 62} 284 ${X - 64} 260 ${X - 48} 246Z`, L.scarf, { y0: 240, y1: 310 }); p.form(`M${X + 22} 292 L${X + 54} 286 L${X + 74} 372 L${X + 52} 366 L${X + 40} 380Z`, L.scarf, { y0: 280, y1: 390 }); p.line(`M${X - 40} 268 C${X - 10} 288 ${X + 20} 286 ${X + 46} 268`, css(ramp(L.scarf)[0], .7), 2); }
  if (st === 'braid') for (let i = 0; i < 6; i++) p.form(`M${X + 62 - i * 3} ${212 + i * 28} c26 -8 34 16 12 34 c-24 8 -38 -12 -12 -34Z`, hc, { y0: 200, y1: 390 }), i === 5 && p.form(`M${X + 44} 384 l26 2 l-2 12 l-26 -2Z`, L.ribbon || '#c23b4a', { rim: 0 });
  // orecchie e viso
  if (st !== 'hood' && st !== 'helmet') M(s => p.form(`M${mx(s, hw - 4)} 152 C${mx(s, hw + 15)} 142 ${mx(s, hw + 14)} 184 ${mx(s, hw - 4)} 188Z`, L.skin, { rim: 0, line: 2.2 }));
  const face = `M${X - hw} 130 C${X - hw - 2} 60 ${X + hw + 2} 60 ${X + hw} 130 C${X + hw + 1} 168 ${X + hw - 6} 190 ${X + hw * .62} ${chin - 18} C${X + 20} ${chin + 2} ${X + 10} ${chin + 3} ${X} ${chin + 3} C${X - 10} ${chin + 3} ${X - 20} ${chin + 2} ${X - hw * .62} ${chin - 18} C${X - hw + 6} 190 ${X - hw - 1} 168 ${X - hw} 130Z`;
  p.form(face, L.skin, { y0: 90, y1: 250, sx: -9, sy: -5, sa: .5, rim: 0, lit: 1 });
  g.save(); g.clip(new Path2D(face)); p.fill(`M${X - 80} 60 L${X + 80} 60 L${X + 80} 134 C${X + 40} 150 ${X - 40} 150 ${X - 80} 134Z`, css(sk[1], .42)); if (L.blush !== 0) M(s => { const q = g.createRadialGradient(mx(s, 33), 194, 1, mx(s, 33), 194, 18); q.addColorStop(0, `rgba(235,110,100,${ex === 'f' || ex === 'r' || kid ? .42 : .22})`); q.addColorStop(1, 'rgba(235,110,100,0)'); g.fillStyle = q; g.fillRect(0, 160, W, 60); }); g.restore();
  if (L.mask) { p.form(`M${X - hw + 4} 122 C${X - 40} 96 ${X + 40} 96 ${X + hw - 4} 122 C${X + hw} 180 ${X + 32} 226 ${X} 236 C${X - 32} 226 ${X - hw} 180 ${X - hw + 4} 122Z`, L.mask, { y0: 90, y1: 240 }); M(s => p.fill(`M${mx(s, 14)} 166 C${mx(s, 24)} 154 ${mx(s, 40)} 156 ${mx(s, 44)} 166 C${mx(s, 36)} 174 ${mx(s, 22)} 174 ${mx(s, 14)} 166Z`, '#1a1420')); p.line(`M${X} 106 L${X} 150 M${X - 30} 184 L${X - 30} 206`, '#b8a070', 3); p.line(`M${X - 12} 206 L${X + 12} 206`, '#1a1420', 2.4); }
  else {
    // occhi
    const ey = 168, ew = fem || kid ? 20.5 : 17.5, eh = (fem || kid ? 19 : 14.5) * (E[0] || 1), ir = ramp(L.eye || '#555555');
    if (L.blind) { p.form(`M${X - hw - 1} 152 C${X - 30} 160 ${X + 30} 160 ${X + hw + 1} 152 L${X + hw} 184 C${X + 30} 190 ${X - 30} 190 ${X - hw} 184Z`, '#e9e2d2', { y0: 150, y1: 190, sx: 0, sy: -6 }); }
    else M(s => {
      const x = mx(s, 32);
      if (L.patch && s > 0) { p.fill(`M${x - 22} 150 L${x + 24} 152 L${x + 14} 192 L${x - 14} 190Z`, '#231c28'); p.line(`M${X - hw} 132 L${x + 26} 158`, '#231c28', 5); return; }
      if (!E[0]) { const up = ex === 'r'; p.line(`M${x - ew} ${ey + (up ? 6 : 0)} Q${x} ${ey + (up ? -8 : 10)} ${x + ew} ${ey + (up ? 6 : 0)}`, INK, 4); if (fem) p.line(`M${x + s * ew} ${ey + 3} l${s * 6} ${up ? 2 : -3}`, INK, 3); }
      else {
        const sh = `M${x - s * (ew - 2)} ${ey + 3} C${x - s * (ew - 5)} ${ey - eh} ${x + s * 7} ${ey - eh - 3} ${x + s * (ew + 2)} ${ey - 3} C${x + s * (ew - 1)} ${ey + eh * .7} ${x + s * 4} ${ey + eh * .92} ${x - s * 4} ${ey + eh * .86} C${x - s * 10} ${ey + eh * .8} ${x - s * (ew - 3)} ${ey + 8} ${x - s * (ew - 2)} ${ey + 3}Z`;
        g.save(); const q = new Path2D(sh); g.fillStyle = '#fbf8fa'; g.fill(q); g.clip(q); const ix = x - s * 1, iy = ey - .5, ia = fem || kid ? 12.6 : 10.4, ib = fem || kid ? 16.4 : 13; const gr = g.createLinearGradient(0, iy - ib, 0, iy + ib); gr.addColorStop(0, css(ir[0])); gr.addColorStop(.5, css(ir[2])); gr.addColorStop(1, css(ir[4])); g.fillStyle = gr; g.beginPath(); g.ellipse(ix, iy, ia, ib, 0, 0, 7); g.fill(); g.strokeStyle = css(ir[0].map(v => v * .5)); g.lineWidth = 1.6; g.stroke(); p.ell(ix, iy, 3.8, 5, '#140e1c'); p.fill(`M${x - 24} ${ey - 24} L${x + 24} ${ey - 24} L${x + 24} ${ey - eh * .42} L${x - 24} ${ey - eh * .42}Z`, 'rgba(60,40,80,.32)'); p.ell(ix - 4.2, iy - 6, 4.2, 5, '#fff'); p.ell(ix + 4.6, iy + 6.4, 2.5, 2.7, 'rgba(255,255,255,.85)'); g.restore();
        p.line(`M${x - s * (ew - 1)} ${ey + 1} C${x - s * (ew - 5)} ${ey - eh} ${x + s * 7} ${ey - eh - 3} ${x + s * (ew + 2)} ${ey - 3}`, INK, fem ? 4.6 : 4); if (fem) p.line(`M${x + s * (ew + 1)} ${ey - 4} l${s * 6} -4 M${x + s * (ew - 2)} ${ey - 9} l${s * 5} -5`, INK, 2.6); p.line(`M${x - s * 5} ${ey + eh * .88} C${x + s * 2} ${ey + eh * .98} ${x + s * 9} ${ey + eh * .7} ${x + s * (ew - 1)} ${ey + 4}`, css(sk[0].map(v => v * .7), .8), 1.6); p.line(`M${x - s * 9} ${ey - eh - 5} C${x} ${ey - eh - 9} ${x + s * 9} ${ey - eh - 7} ${x + s * 15} ${ey - eh - 2}`, css(sk[1], .9), 1.6);
      }
      if (ex === 't') p.ell(x + s * 10, ey + 20, 2.4, 4, 'rgba(180,225,255,.85)');
    });
    // sopracciglia
    const bc = css(ramp(L.beard || (st === 'bald' ? '#6a5040' : hc))[0].map(v => v * .8)); M(s => p.line(`M${mx(s, 16)} ${142 + E[1]} Q${mx(s, 33)} ${133 + (E[1] + E[2]) / 2} ${mx(s, 51)} ${141 + E[2]}`, bc, fem || kid ? 3.6 : big ? 7 : 5));
    p.line(fem || kid ? `M${X + 1} 192 l3 5 l-5 1` : `M${X + 4} 178 C${X + 10} 192 ${X + 9} 198 ${X - 3} 199`, css(sk[0], .85), 2.2); if (L.old) { M(s => p.line(`M${mx(s, 20)} 200 Q${mx(s, 30)} 208 ${mx(s, 30)} 218`, css(sk[0], .5), 2)); p.line(`M${X - 24} 114 Q${X} 109 ${X + 24} 114`, css(sk[0], .4), 2); }
    if (L.scar) p.line(name === 'ilaria' ? `M${X + 40} 178 L${X + 26} 206` : `M${X + 20} 128 L${X + 38} 206`, '#c0685c', 3.4);
    if (L.beard) { const b = chin + 14; p.form(`M${X - hw + 2} 172 C${X - hw + 8} 196 ${X - 30} 196 ${X - 16} 203 C${X - 8} 206 ${X + 8} 206 ${X + 16} 203 C${X + 30} 196 ${X + hw - 8} 196 ${X + hw - 2} 172 C${X + hw + 4} 210 ${X + 36} ${b} ${X} ${b + 4} C${X - 36} ${b} ${X - hw - 4} 210 ${X - hw + 2} 172Z`, L.beard, { y0: 170, y1: 250 }); for (let i = 0; i < 9; i++) p.lock(X - 40 + i * 10, 218, X - 40 + i * 10, 234, X - 32 + i * 8, b + 9 - Math.abs(i - 4) * 4, 7, L.beard); }
    const my = kid ? 204 : fem ? 209 : 212, mc = L.beard ? '#3a1a1c' : css(sk[0].map(v => v * .72)); const m = E[3];
    if (m === 'n') p.line(`M${X - 9} ${my} Q${X} ${my + 2} ${X + 9} ${my}`, mc, 2.8); if (m === 'ferma') p.line(`M${X - 11} ${my + 1} L${X + 10} ${my - 1}`, mc, 3); if (m === 'sorriso') { p.line(`M${X - 13} ${my - 3} Q${X} ${my + 8} ${X + 14} ${my - 4}`, mc, 3); } if (m === 'ghigno') p.line(`M${X - 10} ${my + 1} Q${X + 6} ${my + 4} ${X + 16} ${my - 6}`, mc, 3.2); if (m === 'giu') p.line(`M${X - 10} ${my + 3} Q${X} ${my - 4} ${X + 10} ${my + 3}`, mc, 2.8);
    if (m === 'riso' || m === 'o' || m === 'dura') { const q = m === 'riso' ? `M${X - 15} ${my - 6} Q${X} ${my - 2} ${X + 15} ${my - 6} Q${X + 10} ${my + 13} ${X} ${my + 13} Q${X - 10} ${my + 13} ${X - 15} ${my - 6}Z` : m === 'o' ? `M${X - 7} ${my + 1} C${X - 7} ${my - 9} ${X + 7} ${my - 9} ${X + 7} ${my + 1} C${X + 7} ${my + 11} ${X - 7} ${my + 11} ${X - 7} ${my + 1}Z` : `M${X - 14} ${my + 5} Q${X} ${my - 9} ${X + 14} ${my + 5} Q${X} ${my + 9} ${X - 14} ${my + 5}Z`; p.fill(q, '#6a2430'); g.save(); g.clip(new Path2D(q)); if (m !== 'o') p.fill(`M${X - 20} ${my - 12} h40 v9 h-40Z`, '#fff'); p.ell(X, my + 13, 8, 6, '#d8606a'); g.restore(); p.line(q, mc, 2.2); }
    if (L.glasses) { M(s => p.line(`M${mx(s, 11)} 158 h${s * 36} v22 q${s * -4} 12 ${s * -18} 12 q${s * -16} 0 ${s * -18} -14Z`, '#7a5a3a', 3.4)); p.line(`M${X - 11} 164 Q${X} 158 ${X + 11} 164`, '#7a5a3a', 3.4); }
  }
  // capelli davanti
  const cap = (h0 = 118, hl = h0 + 12) => p.form(`M${X - hw - 9} 160 C${X - hw - 26} 14 ${X + hw + 26} 14 ${X + hw + 9} 160 C${X + hw + 2} 140 ${X + hw - 4} ${hl + 14} ${X + 34} ${hl - 6} C${X + 12} ${hl - 14} ${X - 12} ${hl - 14} ${X - 34} ${hl - 6} C${X - hw + 4} ${hl + 14} ${X - hw - 2} 140 ${X - hw - 9} 160Z`, hc, { y0: 40, y1: 170, sa: .55 });
  const lk = (a, b, c, d, e, f, w) => p.lock(X + a, b, X + c, d, X + e, f, w, hc);
  const shine = () => { g.save(); g.globalAlpha = .4; M(s => p.line(`M${mx(s, 12)} 74 Q${mx(s, 38)} 78 ${mx(s, 54)} 98`, css(ramp(hc)[4]), 6)); g.restore(); };
  if (st === 'spiky') { cap(112); for (const a of [[-30, 74, -44, 40, -66, 8, 24], [2, 70, 0, 28, 10, 0, 26], [34, 74, 50, 38, 78, 12, 24]]) lk(...a); shine(); for (const a of [[-48, 88, -68, 124, -58, 172, 17], [48, 88, 68, 124, 60, 176, 17], [-26, 82, -52, 112, -40, 150, 17], [24, 82, 46, 108, 42, 146, 17], [8, 78, -20, 112, -12, 154, 19], [-4, 80, 16, 110, 16, 142, 14]]) lk(...a); }
  else if (st === 'short') { cap(108); shine(); for (const a of [[-16, 58, -66, 84, -62, 142, 23], [16, 58, 62, 80, 63, 142, 23], [-6, 56, -42, 90, -34, 134, 20], [14, 56, 4, 92, -8, 136, 20], [16, 56, 40, 92, 26, 134, 17]]) lk(...a); }
  else if (st === 'slick') { cap(98); shine(); for (const a of [[20, 64, -48, 44, -66, 146, 22], [18, 62, 66, 50, 68, 150, 22], [20, 70, -22, 74, -50, 128, 16], [20, 72, 44, 98, 34, 146, 11]]) lk(...a); }
  else if (st === 'bob') { cap(112); shine(); for (const a of [[-52, 96, -84, 180, -58, 252, 20], [52, 96, 84, 180, 58, 252, 20], [-34, 82, -56, 116, -46, 158, 17], [32, 82, 56, 114, 48, 156, 17], [-10, 78, -26, 116, -14, 152, 18], [12, 78, 26, 112, 20, 148, 15]]) lk(...a); }
  else if (st === 'long' || st === 'longwild') { cap(112); shine(); for (const a of [[-54, 94, -92, 200, -84, 326, 19], [54, 94, 92, 200, 84, 326, 19], [-34, 80, -58, 118, -48, 164, 16], [34, 80, 58, 118, 48, 164, 16], [-14, 76, -28, 112, -20, 150, 15], [14, 76, 26, 112, 18, 150, 15], [0, 76, 2, 110, -2, 142, 11]]) lk(...a); }
  else if (st === 'ponytail') { cap(108); shine(); p.form(`M${X + 40} 62 l28 -8 l6 22 l-26 10Z`, L.ribbon || '#d8a640', { rim: 0 }); for (const a of [[-30, 70, -86, 110, -62, 200, 19], [30, 70, 80, 104, 64, 188, 17], [-6, 62, -48, 100, -42, 156, 19], [4, 62, 44, 96, 40, 150, 18], [-4, 60, -18, 104, -8, 150, 17]]) lk(...a); }
  else if (st === 'bun') { cap(104); shine(); for (const a of [[0, 58, -62, 72, -64, 172, 20], [0, 58, 62, 72, 64, 172, 20], [-4, 58, -30, 84, -44, 138, 17], [4, 58, 30, 84, 44, 138, 17]]) lk(...a); }
  else if (st === 'braid') { cap(108); shine(); for (const a of [[-30, 70, -82, 104, -63, 200, 19], [30, 70, 80, 100, 66, 206, 19], [-14, 60, -56, 96, -46, 154, 19], [-10, 60, 34, 82, 40, 152, 21], [-12, 60, 4, 98, 14, 148, 15]]) lk(...a); }
  else if (st === 'hood') { p.form(`M${X - 88} 180 C${X - 110} 14 ${X + 110} 14 ${X + 88} 180 C${X + 86} 236 ${X + 70} 262 ${X + 52} 280 C${X + 72} 200 ${X + 74} 90 ${X} 86 C${X - 74} 90 ${X - 72} 200 ${X - 52} 280 C${X - 70} 262 ${X - 86} 236 ${X - 88} 180Z`, L.hood || hc, { y0: 30, y1: 280 }); if (!L.nohair) for (const a of [[-20, 92, -44, 110, -38, 148, 13], [16, 92, 40, 110, 36, 144, 12]]) lk(...a); }
  else if (st === 'helmet') { const c = L.helm; p.form(`M${X} 40 C${X + 6} 0 ${X + 60} -6 ${X + 88} 26 C${X + 60} 24 ${X + 40} 40 ${X + 22} 54Z`, L.plume, { y0: 0, y1: 60 }); p.form(`M${X - hw - 14} 206 C${X - hw - 32} 24 ${X + hw + 32} 24 ${X + hw + 14} 206 L${X + hw - 8} 218 C${X + hw - 2} 170 ${X + hw - 6} 140 ${X + hw - 14} 134 L${X - hw + 14} 134 C${X - hw + 6} 140 ${X - hw + 2} 170 ${X - hw + 8} 218Z`, c, { y0: 40, y1: 220 }); p.form(`M${X - hw + 2} 120 Q${X} 108 ${X + hw - 2} 120 L${X + hw - 4} 137 Q${X} 126 ${X - hw + 4} 137Z`, c, { y0: 90, y1: 150 }); p.line(`M${X} 42 L${X} 114`, css(ramp(c)[4]), 5); }
  // accessori
  if (L.goggles) { p.form(`M${X - hw - 12} 96 Q${X} 74 ${X + hw + 12} 96 L${X + hw + 12} 112 Q${X} 90 ${X - hw - 12} 112Z`, '#5a3f30', { rim: 0 }); M(s => { p.ell(mx(s, 28), 94, 24, 20, '#8a6a3a'); p.ell(mx(s, 28), 94, 18, 14.5, '#2f7f86'); p.ell(mx(s, 28) - 5, 89, 8, 5.5, '#a8fff0'); }); }
  if (L.gem) { p.line(`M${X - 50} 104 Q${X} 124 ${X + 50} 104`, '#c9a44e', 3); p.form(`M${X} 108 l10 13 l-10 17 l-10 -17Z`, L.gem, { y0: 100, y1: 140 }); const q = g.createRadialGradient(X, 122, 2, X, 122, 30); q.addColorStop(0, 'rgba(141,240,255,.7)'); q.addColorStop(1, 'rgba(141,240,255,0)'); g.fillStyle = q; g.fillRect(X - 34, 88, 68, 68); }
  if (L.hat === 'fascia') p.form(`M${X - hw - 10} 104 Q${X} 80 ${X + hw + 10} 104 L${X + hw + 9} 128 Q${X} 104 ${X - hw - 9} 128Z`, L.hatc, { y0: 80, y1: 130 });
  if (L.hat === 'paglia') { p.form(`M${X - 66} 100 C${X - 62} 20 ${X + 62} 20 ${X + 66} 100Z`, '#e2c274', { y0: 20, y1: 110 }); p.form(`M${X - 66} 82 L${X + 66} 82 L${X + 68} 102 L${X - 68} 102Z`, '#a8443a', { rim: 0 }); p.form(`M${X - 126} 112 C${X - 60} 78 ${X + 60} 78 ${X + 126} 112 C${X + 60} 128 ${X - 60} 128 ${X - 126} 112Z`, '#d9b765', { y0: 80, y1: 130 }); }
  if (L.hat === 'cuoco') { p.form(`M${X - 58} 92 C${X - 112} 50 ${X - 70} 0 ${X - 30} 18 C${X - 10} -8 ${X + 30} -8 ${X + 38} 18 C${X + 90} 4 ${X + 104} 60 ${X + 58} 92Z`, '#f4efe4', { y0: 0, y1: 100 }); p.form(`M${X - 62} 84 L${X + 62} 84 L${X + 64} 112 L${X - 64} 112Z`, '#e6dfd0', { y0: 80, y1: 115 }); }
  finish(g); return cv;
}
function finish(g) {
  g.setTransform(1, 0, 0, 1, 0, 0); const w = g.canvas.width, h = g.canvas.height; g.globalCompositeOperation = 'source-atop'; let q = g.createRadialGradient(w * .28, h * .12, 10, w * .28, h * .12, h * .95); q.addColorStop(0, 'rgba(255,236,190,.26)'); q.addColorStop(.45, 'rgba(255,220,190,.03)'); q.addColorStop(1, 'rgba(48,22,92,.34)'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
}
function robot(p, L, ex) {
  const X = 180, c = L.hair, m = f => { f(1); f(-1); }; p.form(`M60 402 L70 300 C90 262 270 262 290 300 L300 402Z`, L.coat, { y0: 250 }); m(s => p.form(`M${X + s * 88} 276 C${X + s * 150} 262 ${X + s * 172} 320 ${X + s * 160} 360 L${X + s * 104} 350Z`, L.pads, { y0: 260, y1: 370 })); p.form(`M150 230 h60 v44 h-60Z`, '#5a5f70', {}); for (const y of [240, 252, 264]) p.line(`M150 ${y} h60`, '#2f3240', 2);
  p.form(`M130 326 h100 v62 h-100Z`, '#6a7080', { y0: 310 }); p.ell(180, 357, 20, 20, '#23232f'); p.ell(180, 357, 14, 14, '#ffb347'); p.ell(176, 352, 6, 6, '#ffe9b0');
  p.line('M180 62 L180 30', '#7a7f90', 7); p.ell(180, 24, 12, 12, '#ffb347'); p.ell(177, 20, 4, 4, '#fff4d0'); p.form('M86 96 C90 56 270 56 274 96 L282 204 C276 244 84 244 78 204Z', c, { y0: 60, y1: 240 }); m(s => p.form(`M${X + s * 98} 128 h${s * 22} v44 h${s * -20}Z`, '#7a7f90', {}));
  p.form('M104 118 h152 q12 0 12 14 v44 q0 14 -12 14 h-152 q-12 0 -12 -14 v-44 q0 -14 12 -14Z', '#23232f', { rim: 0 }); const e = L.eye; m(s => { const x = X + s * 40; const g = p.g; g.shadowColor = e; g.shadowBlur = 16; if (ex === 'f' || ex === 'r') p.line(`M${x - 18} 162 Q${x} 134 ${x + 18} 162`, e, 9); else if (ex === 'a' || ex === 'd') p.fill(`M${x - 20} ${s > 0 ? 142 : 134} L${x + 20} ${s > 0 ? 134 : 142} L${x + 18} 172 L${x - 18} 172Z`, e); else if (ex === 't') p.line(`M${x - 18} 148 Q${x} 168 ${x + 18} 148`, e, 9); else p.fill(`M${x - 18} 134 h36 v${ex === 's' ? 42 : 34} h-36Z`, e); g.shadowBlur = 0; });
  for (const [x, y] of [[98, 104], [262, 104], [96, 216], [264, 216]]) p.ell(x, y, 5, 5, '#e8c98a'); p.line('M150 214 h60', '#4a3324', 5); p.line('M106 206 q14 8 26 0', '#7a5030', 3);
}
const cache = new Map();
export function portraitURL(n, ex = 'n') { const k = n + ex; if (!cache.has(k)) { cache.set(k, drawPortrait(n, ex).toDataURL('image/webp', .9)); if (cache.size > 60) cache.delete(cache.keys().next().value); } return cache.get(k); }
