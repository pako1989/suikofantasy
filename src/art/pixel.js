// Pennello a pixel: forme con volume (normali) ombreggiate a tinte piatte.
import { ramp, hash2, clamp, hex } from '../util.js';
const LX = -.48, LY = -.62, LZ = .62;
export class Pix {
  constructor(w, h) { this.w = w; this.h = h; this.c = new Uint8ClampedArray(w * h * 4); this.n = new Uint8ClampedArray(w * h * 4); this.id = new Uint8Array(w * h); this.part = 0; this.oy = 0; this.ox = 0; }
  // Scrive un pixel con normale e emissione
  put(x, y, col, nx = 0, ny = 0, em = 0) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = (y * this.w + x) * 4, C = this.c, N = this.n;
    C[i] = col[0]; C[i + 1] = col[1]; C[i + 2] = col[2]; C[i + 3] = 255; N[i] = 128 + nx * 120; N[i + 1] = 128 + ny * 120; N[i + 2] = em * 255; N[i + 3] = 255; this.id[y * this.w + x] = this.part;
  }
  tone(r, nx, ny, x, y, o) {
    const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)); let t = nx * LX + ny * LY + nz * LZ + (o.b || 0);
    if (o.tex) t += (hash2(x * 3 + 1, y * 5 + 2) - .5) * o.tex; if (o.k) t += o.k(x + .5 - this.ox, y + .5 - this.oy); else t += ((x + y) & 1) * .025;
    return r[t < .02 ? 0 : t < .4 ? 1 : t < .82 ? 2 : t < .97 ? 3 : 4];
  }
  // f(x,y) restituisce [nx,ny] se il punto è dentro la forma
  shape(x0, y0, x1, y1, col, f, o = {}) {
    this.part++; const r = ramp(col); x0 = Math.floor(x0 + this.ox); x1 = Math.ceil(x1 + this.ox); y0 = Math.floor(y0 + this.oy); y1 = Math.ceil(y1 + this.oy);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      if (o.under && this.alpha(x, y)) continue; if (o.over && !this.alpha(x, y)) continue;
      const n = f(x + .5 - this.ox, y + .5 - this.oy); if (n) this.put(x, y, o.em ? r[2 + (hash2(x, y) > .7 ? 1 : 0)] : this.tone(r, n[0], n[1], x, y, o), n[0], n[1], o.em || 0);
    } return this;
  }
  alpha(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h && this.c[(y * this.w + x) * 4 + 3] > 0; }
  ell(cx, cy, rx, ry, col, o = {}) { return this.shape(cx - rx, cy - ry, cx + rx, cy + ry, col, (x, y) => { const a = (x - cx) / rx, b = (y - cy) / ry; return a * a + b * b <= 1 && (!o.clip || o.clip(x, y)) ? [a * .9, b * .9] : null; }, o); }
  cap(x1, y1, x2, y2, r, col, o = {}) {
    const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1e-6, r2 = o.r2 ?? r, m = Math.max(r, r2);
    return this.shape(Math.min(x1, x2) - m, Math.min(y1, y2) - m, Math.max(x1, x2) + m, Math.max(y1, y2) + m, col, (x, y) => { const t = clamp(((x - x1) * dx + (y - y1) * dy) / L), R = r + (r2 - r) * t, a = (x - x1 - dx * t) / R, b = (y - y1 - dy * t) / R; return a * a + b * b <= 1 ? [a * .85, b * .85] : null; }, o);
  }
  // Poligono con bombatura orizzontale
  poly(p, col, o = {}) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const mx = (x0 + x1) / 2, hw = (x1 - x0) / 2 || 1, bul = o.bulge ?? .7, ny = o.ny ?? 0, nx = o.nx ?? 0;
    return this.shape(x0, y0, x1, y1, col, (x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c ? [nx + (x - mx) / hw * bul, ny] : null; }, o);
  }
  rect(x, y, w, h, col, o = {}) { const bul = o.bulge || 0, nx = o.nx || 0, ny = o.ny || 0; return this.shape(x, y, x + w - 1, y + h - 1, col, (X, Y) => X < x || Y < y || X > x + w || Y > y + h ? null : [nx + ((X - x) / w * 2 - 1) * bul, ny], o); }
  dot(x, y, col, em = 0) { const c = typeof col === 'string' ? hex(col) : col; this.put(Math.floor(x + this.ox), Math.floor(y + this.oy), c, 0, 0, em); return this; }
  dots(list, col, em) { for (const [x, y] of list) this.dot(x, y, col, em); return this; }
  shade(f) { const { w, h, c } = this; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; if (c[i + 3]) { const k = f(x, y); c[i] *= k; c[i + 1] *= k; c[i + 2] *= k; } } return this; }
  // Contorno scuro della sagoma e linee interne tra parti diverse
  outline(k = .3, inner = .72) {
    const { w, h, c, n, id } = this, src = c.slice(); const A = (x, y) => x >= 0 && y >= 0 && x < w && y < h && src[(y * w + x) * 4 + 3];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (!src[i + 3]) { let j = -1; if (A(x, y + 1)) j = i + w * 4; else if (A(x, y - 1)) j = i - w * 4; else if (A(x + 1, y)) j = i + 4; else if (A(x - 1, y)) j = i - 4; if (j >= 0) { c[i] = src[j] * k * .8; c[i + 1] = src[j + 1] * k * .75; c[i + 2] = src[j + 2] * k + 14; c[i + 3] = 255; n[i] = n[j]; n[i + 1] = n[j + 1]; n[i + 2] = 0; n[i + 3] = 255; } }
      else if (inner < 1 && n[i + 2] < 100 && y > 0 && A(x, y - 1) && id[y * w + x] < id[(y - 1) * w + x] && !(this.liscio?.has(id[y * w + x]) && this.liscio.has(id[(y - 1) * w + x]))) { c[i] *= inner; c[i + 1] *= inner; c[i + 2] *= inner * 1.04; }
    } return this;
  }
}
// Raccoglie gli sprite in un'unica texture
export class Atlas {
  constructor(size = 2048) { this.s = this.sh = size; this.q = []; this.m = new Map(); this.dirty = true; }
  add(name, p, ax = p.w / 2, ay = p.h) {
    // ritaglia i margini vuoti per risparmiare spazio
    let x0 = p.w, y0 = p.h, x1 = 0, y1 = 0; for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) if (p.c[(y * p.w + x) * 4 + 3]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const e = { x: 0, y: 0, w: x1 - x0 + 1, h: y1 - y0 + 1, ax: ax - x0, ay: ay - y0 }; this.m.set(name, e); this.q.push([e, p, x0, y0, name]); return e;
  }
  // Dispone gli sprite dal più alto al più basso: le file restano piene e la larghezza è fissa, l'altezza (sh) cresce quanto serve
  chiudi() {
    const s = this.s; let X = 1, Y = 1, rh = 0; this.q.sort((a, b) => b[0].h - a[0].h);
    for (const [e] of this.q) { const { w, h } = e; if (X + w + 1 > s) { X = 1; Y += rh + 1; rh = 0; } e.x = X; e.y = Y; X += w + 1; rh = Math.max(rh, h); }
    this.usato = Y + rh; const H = this.sh = Math.ceil((this.usato + 1) / 256) * 256; if (H > 4096) throw new Error('atlante pieno'); this.c = new Uint8Array(s * H * 4); this.n = new Uint8Array(s * H * 4);
    for (const [e, p, x0, y0] of this.q) { const { x: X, y: Y, w, h } = e; for (let y = 0; y < h; y++) { const o = ((Y + y) * s + X) * 4, i = ((y + y0) * p.w + x0) * 4; this.c.set(p.c.subarray(i, i + w * 4), o); this.n.set(p.n.subarray(i, i + w * 4), o); } }
    this.q = [];
  }
  get(n) { return this.m.get(n); }
  // --- le figure delle persone, classiche o anime: si disegnano la prima volta che servono, in una zona che si allunga sotto agli altri ---
  // disegna(nome) dà { p, ax, ay, k } oppure niente; k = quanti punti della figura fanno un pixel del mondo. sali(x, y, w, h) porta la zona nella scheda video.
  seconda(disegna) {
    this.disegna = disegna; this.base ||= this.sh; const s = this.s, H = Math.min(4096, this.base + 1792); if (H !== this.sh) { const n = s * H * 4, c = new Uint8Array(n), r = new Uint8Array(n), t = s * this.base * 4; c.set(this.c.subarray(0, t)); r.set(this.n.subarray(0, t)); this.c = c; this.n = r; this.sh = H; } this.svuota();
  }
  svuota() { this.v = new Map(); this.vx = 1; this.vy = (this.usato || 0) + 2; this.vh = 0; this.pieno = false; }
  // All'inizio di ogni fotogramma: se la zona è quasi piena si ricomincia da capo, così non si riempie a metà di un disegno
  frame() { if (this.pieno || this.vy > this.sh - 320) this.svuota(); }
  // Come get, ma disegna le figure che mancano
  vivo(n) {
    if (!this.disegna) return this.m.get(n); let e = this.v.get(n); if (e) return e; const d = this.pieno ? null : this.disegna(n); if (!d) { e = this.m.get(n); if (e && !this.pieno) this.v.set(n, e); return e; }
    const { p, k } = d, s = this.s; let x0 = p.w, y0 = p.h, x1 = 0, y1 = 0; for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) if (p.c[(y * p.w + x) * 4 + 3]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const w = x1 - x0 + 1, h = y1 - y0 + 1; if (this.vx + w + 1 > s) { this.vx = 1; this.vy += this.vh + 1; this.vh = 0; } if (this.vy + h + 1 > this.sh) { this.pieno = true; return this.m.get(n); }
    const X = this.vx, Y = this.vy, W = Math.min(w + 1, s - X), V = new Uint8Array(W * 4); for (let y = 0; y <= h; y++) { const o = ((Y + y) * s + X) * 4, i = ((y + y0) * p.w + x0) * 4; this.c.set(V, o); this.n.set(V, o); if (y < h) { this.c.set(p.c.subarray(i, i + w * 4), o); this.n.set(p.n.subarray(i, i + w * 4), o); } }
    this.vx += w + 1; this.vh = Math.max(this.vh, h); this.sali?.(X, Y, W, h + 1); e = k === 1 ? { x: X, y: Y, w, h, ax: d.ax - x0, ay: d.ay - y0 } : { x: X, y: Y, tw: w, th: h, w: w / k, h: h / k, ax: (d.ax - x0) / k, ay: (d.ay - y0) / k }; this.v.set(n, e); return e;
  }
}
