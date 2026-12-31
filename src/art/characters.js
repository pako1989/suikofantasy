// Personaggi: "bambole" disegnate dal codice a partire da una scheda aspetto.
import { Pix } from './pixel.js';
import { ramp } from '../util.js';
const W = 64, H = 56, CX = 32, FY = 51;
// Pose: gambe [dxL,dyL,dxR,dyR], braccia, sobbalzo
const WALK = [{ l: 0, a: 0, b: 0 }, { l: 1, a: 1, b: 1 }, { l: 0, a: 0, b: 0 }, { l: -1, a: -1, b: 1 }];
export function weapon(p, k, x, y, ang, col = '#c9d4e2') {
  if (!k) return; const s = Math.sin(ang), c = Math.cos(ang), at = (d, o = 0) => [x + c * d - s * o, y + s * d + c * o]; const line = (a, b, r, cc, o) => { const [x1, y1] = at(a), [x2, y2] = at(b); p.cap(x1, y1, x2, y2, r, cc, o); };
  if (k === 'spada') { line(-3, 1, 1, '#5a3b2a'); line(2, 14, 1.35, col, { r2: .7, b: .2 }); const [a, b] = at(1.6, -3), [d, e] = at(1.6, 3); p.cap(a, b, d, e, .9, '#d8a640'); }
  if (k === 'pugnali') { line(-1, 1, 1, '#3b2a3a'); line(2, 8, 1.1, col, { r2: .6, b: .2 }); }
  if (k === 'martello') { line(-6, 13, 1.1, '#6b4a2e'); const [a, b] = at(14, -5), [d, e] = at(14, 5); p.cap(a, b, d, e, 4, '#8d97a8'); const [f, g] = at(14, 0); p.ell(f, g, 1.6, 1.6, '#ffb03a', { em: .7 }); }
  if (k === 'lancia') { line(-12, 17, .95, '#7a4b38'); line(17, 24, 1.8, col, { r2: .5, b: .2 }); const [a, b] = at(16); p.ell(a, b, 2, 2, '#c23b4a'); }
  if (k === 'bastone') { line(-9, 11, .95, '#e6dcc4'); const [a, b] = at(13); p.ell(a, b, 2.6, 2.6, col, { em: .9 }); }
  if (k === 'balestra') { line(-2, 7, 1.2, '#6b4a2e'); const [a, b] = at(6, -5), [d, e] = at(6, 5); p.cap(a, b, d, e, .9, col); }
  if (k === 'falce') { line(-12, 15, 1, '#3a3346'); const [a, b] = at(15, 0), [d, e] = at(9, -11); p.cap(a, b, d, e, 1.8, col, { r2: .6, b: .2 }); }
  if (k === 'libro') { const [a, b] = at(5, -4), [d, e] = at(5, 4), [f, g] = at(12, 4), [h, i] = at(12, -4); p.poly([[a, b], [d, e], [f, g], [h, i]], col === '#c9d4e2' ? '#7a3a34' : col, { bulge: .4 }); const [m, n] = at(11.4, -3.4), [q, r] = at(11.4, 3.4); p.cap(m, n, q, r, .9, '#f4ecd8'); }
  if (k === 'chiave') { line(-4, 9, 1.2, '#a9743a'); const [a, b] = at(10); p.ell(a, b, 3, 3, '#c98f45'); }
}
// Pieghe della stoffa: righe d'ombra verticali, larghe w pixel, che seguono il movimento
const pieghe = (cx, w = 4, k = .3, m = 0) => (x, y) => { const u = (((x - cx + m * y * .04) / w) % 1 + 1) % 1; return u < .26 ? -k : u > .62 && u < .86 ? k * .45 : 0; };
// Gambe incrociate di chi è seduto per terra: y altezza delle anche, f terra, u scala (1 classici, 2 anime), r spessore
export function siedi(p, L, x, y, f, u, r, panca) {
  for (let i = Math.floor(y) * p.w; i < p.w * p.h; i++) { p.c[i * 4 + 3] = 0; p.n[i * 4 + 3] = 0; }
  const cal = L.pants || '#3b3f55', sti = L.boots || '#4a3328', veste = L.robe || L.skirt, w = L.wide || 1, g = ((u > 1 ? 5.6 : 6.8) + 2.4 * w) * u; if (L.cape) p.ell(x, panca ? y : f - 2.6 * u, g + 2 * u, 3 * u, L.cape, { b: -.15 });
  if (panca) { // gambe giù dal sedile
    const v = veste || cal; for (const s of [-1, 1]) { const a = x + s * (veste ? 2.8 : 4 + w * .4) * u; p.cap(a, y + 1.6 * u, a - s * .5 * u, f - 3 * u, r * .8, v, { b: -.34 }); p.cap(a - s * .5 * u, f - 3.2 * u, a - s * .5 * u, f - 2 * u, r * .9, sti, { b: -.12 }); p.cap(a - s * .4 * u, f - 1.2 * u, a + s * .5 * u, f - 1.1 * u, r, sti); if (!veste) p.cap(x + s * 2.4 * u, y - 1 * u, a, y + 1.6 * u, r * 1.3, v, { b: .16 }); }
    if (veste) { p.poly([[x - 6 * u, y + 1 * u], [x + 6 * u, y + 1 * u], [x + 5.6 * u, f - 2.4 * u], [x - 5.6 * u, f - 2.4 * u]], veste, { bulge: .6, b: -.24, k: pieghe(x, 4 * u, .28) }); p.poly([[x - 4 * u, y - 2 * u], [x + 4 * u, y - 2 * u], [x + 6.4 * u, y + 1 * u], [x + 5.8 * u, y + 2.6 * u], [x - 5.8 * u, y + 2.6 * u], [x - 6.4 * u, y + 1 * u]], veste, { bulge: .4, b: .14 }); }
    if (L.apron) p.poly([[x - 4 * u, y - 2 * u], [x + 4 * u, y - 2 * u], [x + 5 * u, y + 5 * u], [x - 5 * u, y + 5 * u]], L.apron, { bulge: .45 }); return;
  }
  if (veste) { for (const s of [-1, 1]) p.cap(x + s * 2.4 * u, f - 1.4 * u, x + s * 4.6 * u, f - 1.2 * u, r * .8, sti); p.poly([[x - 4 * u, y - 1.6 * u], [x + 4 * u, y - 1.6 * u], [x + g, f - 4 * u], [x + g + u, f - 1.6 * u], [x + 3 * u, f - 2 * u], [x, f - 1.2 * u], [x - 3 * u, f - 2 * u], [x - g - u, f - 1.6 * u], [x - g, f - 4 * u]], veste, { bulge: .6, k: pieghe(x, 4 * u, .28) }); }
  else {
    for (const s of [-1, 1]) p.cap(x + s * 2.6 * u, y, x + s * g, f - 2.8 * u, r * 1.1, cal, { b: s > 0 ? -.1 : .04 });
    for (const s of [1, -1]) { p.cap(x + s * g, f - 2.4 * u, x - s * 1.4 * u, f - 1.5 * u, r, cal, { b: -.14 }); p.cap(x - s * 1.8 * u, f - 1.5 * u, x - s * 4.6 * u, f - 1.3 * u, r * .95, sti, { r2: r * .75 }); }
  }
  if (L.apron) p.poly([[x - 4 * u, y - 2 * u], [x + 4 * u, y - 2 * u], [x + 5.4 * u, f - 3 * u], [x, f - 1.8 * u], [x - 5.4 * u, f - 3 * u]], L.apron, { bulge: .45 });
}
// La coperta a quadri sulle spalle dell'automa spento
export const coperta = (p, x, y, f, u) => { const q = (X, Y) => (Math.floor(X / (3 * u)) % 2 ? -.2 : 0) + (Math.floor(Y / (3 * u)) % 2 ? -.2 : .08); for (const s of [-1, 1]) p.poly([[x + s * 1 * u, y], [x + s * 6 * u, y], [x + s * 10.5 * u, y + 4 * u], [x + s * 11.4 * u, f - 1.6 * u], [x + s * 6.4 * u, f - .6 * u], [x + s * 4.6 * u, y + 5 * u]], '#b04a44', { bulge: .5, b: .05, k: q }); };
const scuro = c => ramp(c)[1], chiaro = c => ramp(c)[3];
export function drawChar(L, dir, pose = {}) {
  const p = new Pix(W, H); const { l = 0, b = 0, act } = pose;
  const side = dir === 'side', up = dir === 'up', giu = !side && !up; const lean = pose.lean || 0; const Y = -b + (L.child ? 4 : 0) + (pose.siede ? (pose.panca ? 7 : 10) + (L.tall || 0) * .5 - (L.child ? 4 : 0) : pose.dy || 0), tall = L.tall || 0;
  const hy = FY - 33 + Y - tall, ty = FY - 21 + Y - tall * .5, hx = CX + (side ? 1 : 0) + lean * 1.6, tx = CX + lean; // testa e busto
  const skin = L.skin, wide = L.wide || 1, fem = L.fem && !L.old, pants = L.pants || '#3b3f55', boots = L.boots || '#4a3328', hair = L.hair, coat = L.coat;
  const bw = (side ? 4.5 : fem ? 5.2 : 5.9) * wide, vita = bw - (side ? .5 : fem ? 1.5 : wide > 1.1 ? .2 : .9), sh = ty - 3.6, armR = (fem ? 1.75 : 2) * wide, orlo = L.trim || null;
  const treccia = (x, y, n = 5) => { for (let i = 0; i < n; i++) { p.ell(x, y + i * 3, 2.4 - i * .18, 2, hair); p.dot(x - 1, y + i * 3 - 1, ramp(hair)[4]); } p.ell(x, y + n * 3 - .6, 1.4, 1.2, L.ribbon || '#c23b4a'); p.cap(x, y + n * 3 + 1, x, y + n * 3 + 2.4, 1.1, hair, { r2: .5 }); };
  const mantello = () => {
    const f = FY - 5, k = pieghe(tx, 4.6, .34, l * 3);
    const q = up ? [[tx - bw - .8, ty - 5.5], [tx - 3, ty - 7], [tx + 3, ty - 7], [tx + bw + .8, ty - 5.5], [tx + bw + 3 - l, f], [tx + 2 - l, f + 1], [tx - bw - 3 - l, f]]
      : side ? [[tx - 4.5, ty - 6], [tx + 2, ty - 6], [tx + 1 - l, f - 1], [tx - 5, f + .6], [tx - 9 - Math.abs(l) * 3 - Math.max(0, lean), f - (l ? 2 : 0)], [tx - 6.5 - Math.abs(l), ty + 4]]
        : [[tx - bw - 1.6, ty - 5], [tx + bw + 1.6, ty - 5], [tx + bw + 3.4 - l, f], [tx - bw - 3.4 - l, f]];
    p.poly(q, L.cape, { bulge: .5, k }); if (orlo && !giu) p.poly(up ? [[tx - bw - 3 - l, f - 2], [tx + 2 - l, f - 1], [tx + bw + 3 - l, f - 2], [tx + bw + 3 - l, f], [tx + 2 - l, f + 1], [tx - bw - 3 - l, f]].map(([x, y]) => [x, y]) : [[tx - 9 - Math.abs(l) * 3 - Math.max(0, lean), f - 1.6 - (l ? 2 : 0)], [tx - 5, f - 1], [tx + 1 - l, f - 2.6], [tx + 1 - l, f - 1], [tx - 5, f + .6], [tx - 9 - Math.abs(l) * 3 - Math.max(0, lean), f - (l ? 2 : 0)]], orlo, { bulge: .5 });
  };
  if (L.cape && !up) mantello();
  // capelli dietro il corpo
  if (!up && !L.robot) {
    if (L.style === 'ponytail') { const k = ciocche(hx - 6, hy - 6); if (side) { p.cap(hx - 6, hy - 4, hx - 10 - Math.abs(l), hy + 4, 2.6, hair, { r2: 3, k }); p.cap(hx - 10 - Math.abs(l), hy + 4, hx - 9 - Math.abs(l) * 2.4, hy + 14, 2.9, hair, { r2: .7, k }); } else { p.cap(hx + 6, hy - 4, hx + 9.5, hy + 3, 2.2, hair, { r2: 2.5, k }); p.cap(hx + 9.5, hy + 3, hx + 8 + l, hy + 13, 2.4, hair, { r2: .6, k }); } }
    if (L.style === 'long' || L.style === 'longwild') { const k = ciocche(hx, hy - 9), m = l * .8; p.poly(side ? [[hx - 7.6, hy - 2], [hx + 1, hy - 2], [hx + .5, hy + 13], [hx - 2, hy + 18], [hx - 4.5 - Math.abs(m), hy + 16], [hx - 7 - Math.abs(m), hy + 19], [hx - 9.4 - Math.abs(m) * 2, hy + 14]] : [[hx - 7.6, hy - 2], [hx + 7.6, hy - 2], [hx + 9.4 - m, hy + 13], [hx + 7 - m, hy + 18], [hx + 5, hy + 15], [hx - 5, hy + 15], [hx - 7 - m, hy + 18], [hx - 9.4 - m, hy + 13]], hair, { bulge: .6, k, b: -.08 }); }
  }
  if (act === 'back') weapon(p, L.weapon, tx - 5, ty - 1, pose.w ?? -2.2, L.wcol);
  // gambe: coscia, polpaccio e stivale con risvolto
  const legTop = ty + 5.5, gr = (fem ? 2 : 2.25) * wide, suola = FY - 1.6 - Math.max(0, gr - 2.25);
  const gamba = (x, kx, fx, lift, bb) => {
    const ky = (legTop + suola) / 2 - lift * .6, fy = suola - 2.6 - lift; p.cap(x, legTop, kx, ky, gr + .2, pants, { b: bb }); p.cap(kx, ky, fx, fy, gr, pants, { b: bb, r2: gr * .85 });
    p.cap(fx - (fx - kx) * .35, fy - 2.2, fx, fy, gr + .25, boots, { b: bb }); p.cap(fx, suola - lift - .4, fx + (side ? 2.1 : 0), suola - lift + (side && lift ? .6 : 0) - .1, gr * .9, boots, { b: bb, r2: gr * .75 });
    if (!side) p.rect(fx - gr + .2, FY - 3 - lift, gr * 2 - .4, 2.6, boots, { bulge: .6, b: bb });
    if (!bb) { const c = chiaro(boots); for (let i = -1; i <= 1; i++) p.dot(fx - (fx - kx) * .35 + i, fy - 3.6, c); }
  };
  if (!L.robe) {
    if (side) { const s = l < 0 ? -1 : 1, q = Math.abs(l), av = [tx + .8, tx + .8 + 3 * q, tx + .8 + 4.6 * q, 0], di = [tx - .6, tx - .6 + 1.2 * q, tx - .6 - 4.6 * q, 1.8 * q]; const [lontana, vicina] = s > 0 ? [di, av] : [av, di]; gamba(...lontana, -.3); gamba(...vicina, 0); }
    else for (const s of [-1, 1]) { const su = l && l * s > 0 ? 2.6 : 0, x = tx + s * (2.9 * wide + (l ? .1 : .2)); gamba(x, x + s * .1, x + s * (l ? -.3 : .2), su, s > 0 ? -.12 : 0); }
  } else for (const s of [-1, 1]) p.cap(tx + s * 2.6 + (side ? l * s * 3 : 0), FY - 3, tx + s * 2.6 + (side ? 2 + l * s * 3 : 0), FY - 2.2 - (l * s > 0 ? 1 : 0), 1.8, boots);
  // braccia: spalla, gomito, polsino e mano
  const sl = L.sleeve || coat, polso = L.glove || (orlo && !L.apron ? orlo : null), armPose = pose.arms;
  const braccio = (x, fx, fy, bb = 0, s = 1) => {
    const X = x + fx, Yy = sh + fy, dx = X - x, dy = Yy - sh, n = Math.hypot(dx, dy) || 1, g = side ? -1 : s * .9, ex = x + dx * .5 + dy / n * g * .9, ey = sh + dy * .5 - dx / n * g * .9;
    p.cap(x, sh, ex, ey, armR + .25, sl, { b: bb }); p.cap(ex, ey, X, Yy, armR, sl, { b: bb, r2: armR * .9 }); if (polso) p.cap(X - dx / n * .6, Yy - dy / n * .6, X, Yy, armR * .95, polso, { b: bb }); p.ell(X + dx / n * 1.4, Yy + dy / n * 1.4, 1.6, 1.6, L.glove || skin, { b: bb });
  };
  if (side) { const f = armPose ? armPose[1] : [l ? -l * 4.4 : 1.2, l ? 7 : 7.8]; braccio(tx + 1.4, f[0], f[1], -.28); }
  // busto con spalle, vita e fianchi
  p.poly([[tx - bw, ty - 5], [tx - bw + 1.6, ty - 6.6], [tx + bw - 1.6, ty - 6.6], [tx + bw, ty - 5], [tx + bw - .3, ty - 1], [tx + vita, ty + 3], [tx + bw - .4, ty + 7], [tx - bw + .4, ty + 7], [tx - vita, ty + 3], [tx - bw + .3, ty - 1]], coat, { bulge: .75 });
  const kg = pieghe(tx, 4, .3, l * 3);
  if (L.robe) { const o = side ? l * 1.4 : 0, r = [[tx - vita - .2, ty + 3], [tx + vita + .2, ty + 3], [tx + bw + 1, ty + 10], [tx + bw + 2.6 + o, FY - 2.4], [tx - bw - 2.6 + o - (side ? 1 : 0), FY - 2.4], [tx - bw - 1, ty + 10]]; p.poly(r, L.robe, { bulge: .7, k: kg }); if (orlo) { p.rect(tx - bw - 2.4 + o - (side ? 1 : 0), FY - 4, bw * 2 + 4.8 + (side ? 1 : 0), 1.2, orlo, { bulge: .7 }); if (giu) p.rect(tx - .9, ty + 5, 1.8, FY - 5 - ty - 4, orlo, { b: -.05 }); } }
  else if (L.skirt) { const o = side ? l : 0, f = ty + 11.6; p.poly([[tx - vita - .2, ty + 3.4], [tx + vita + .2, ty + 3.4], [tx + bw + 2.2 + o, f], [tx + bw * .3 + o, f + 1], [tx - bw - 2.2 + o, f]], L.skirt, { bulge: .7, k: pieghe(tx, 3.4, .32, l * 3) }); for (let i = -bw - 1; i <= bw + 1; i++) p.dot(tx + i + o, f - 1, chiaro(L.skirt)); }
  else if (L.tail) {
    const f = ty + 12, o = Math.abs(l); if (side) p.poly([[tx - vita, ty + 4], [tx + vita, ty + 4], [tx + vita + 1.4 + o, ty + 10], [tx + 1, ty + 10.4], [tx - 2, f + 1], [tx - bw - 2 - o * 2, f + .6 - o]], coat, { bulge: .7, k: kg });
    else p.poly(up ? [[tx - vita, ty + 4], [tx + vita, ty + 4], [tx + bw + 1.6, f], [tx + .8, f + 1], [tx, ty + 8], [tx - .8, f + 1], [tx - bw - 1.6, f]] : [[tx - vita, ty + 4], [tx + vita, ty + 4], [tx + bw + 1.8, f], [tx + 2.4, f + .4], [tx + .3, ty + 5], [tx - .3, ty + 5], [tx - 2.4, f + .4], [tx - bw - 1.8, f]], coat, { bulge: .75, k: kg });
    if (orlo) { const c = ramp(orlo)[2], d = ramp(orlo)[1]; if (giu) for (let i = 0; i < 7; i++) { p.dot(tx - .8 - i * .32, ty + 5.5 + i, c); p.dot(tx + .2 + i * .32, ty + 5.5 + i, d); } if (side) for (let i = 0; i < 6; i++) p.dot(tx + vita - .6 + i * .2 * (1 + o), ty + 5 + i, c); }
  } else p.poly([[tx - vita, ty + 4], [tx + vita, ty + 4], [tx + bw, ty + 8.4], [tx, ty + 9], [tx - bw, ty + 8.4]], coat, { bulge: .75, b: -.08 });
  // davanti della giacca: camicia, risvolti, bottoni
  if (giu) {
    if (L.shirt) { p.poly([[tx - 2.8, ty - 7], [tx + 2.8, ty - 7], [tx, ty + 1]], L.shirt, { bulge: .3 }); if (L.cravatta) { p.rect(tx - 1, ty - 5, 2, 2, L.cravatta); p.rect(tx - 1, ty - 3, 2, 4, L.cravatta, { b: -.15 }); } }
    if (orlo) { const c = ramp(orlo)[2], d = ramp(orlo)[1]; if (L.shirt || L.tail) for (let i = 0; i < 6; i++) { p.dot(tx - 4 + i * .6, ty - 6 + i * 1.2, c); p.dot(tx + 3 - i * .6, ty - 6 + i * 1.2, d); p.dot(tx - 4 + i * .6, ty - 5 + i * 1.2, c); p.dot(tx + 3 - i * .6, ty - 5 + i * 1.2, d); } else p.rect(tx - 1, ty - 6, 2, 9, orlo, { b: .06 }); }
    else for (let i = 0; i < 3; i++) p.dot(tx, ty - 4 + i * 3, scuro(coat));
    if (!L.apron && !L.sash) p.dots([[tx - bw + 1.6, ty - 1], [tx - bw + 2.6, ty - 1]], scuro(coat));
  } else if (side) { if (orlo) for (let i = 0; i < 9; i++) p.dot(tx + bw - 1.6 - (i > 6 ? .8 : 0), ty - 6 + i, ramp(orlo)[i > 5 ? 1 : 2]); }
  else for (let i = 0; i < 7; i++) p.dot(tx - .5, ty - 4 + i, scuro(coat));
  if (L.apron) { if (!up) { p.poly([[tx - (side ? -.6 : 3.4), ty - 3], [tx + (side ? bw + .2 : 3.4), ty - 3], [tx + (side ? bw + .8 : 4.6), ty + 3], [tx + (side ? bw + 1.4 : 5) + (side ? l : 0), ty + 12], [tx - (side ? 0 : 5), ty + 12]], L.apron, { bulge: .5, k: pieghe(tx, 5, .16) }); p.dots([[tx - (side ? 1 : 4), ty - 4], [tx - (side ? 1 : 4), ty - 5], [tx + (side ? 2 : 3), ty - 4], [tx + (side ? 2 : 3), ty - 5]], scuro(L.apron)); } else { p.dots([[tx - 3, ty - 5], [tx - 2, ty - 3], [tx - 1, ty - 1], [tx + 2, ty - 5], [tx + 1, ty - 3], [tx, ty - 1]], L.apron); } }
  p.rect(tx - vita - .2, ty + 2.6, vita * 2 + .4, 2, L.belt || '#4a2f22', { bulge: .6 }); if (!up) { const x = tx + (side ? 2 : 0); p.dots([[x - 1, ty + 3], [x, ty + 3]], '#f0c860').dots([[x - 1, ty + 4], [x, ty + 4]], '#c98f35'); }
  if (!L.robe && !L.apron && !up) p.rect(tx - (side ? 2.6 : vita - .4), ty + 4.4, 2.6, 2.4, '#6a4630', { b: .05 });
  if (L.sash) { p.poly(up ? [[tx + bw, ty - 5], [tx + bw - 3, ty - 6.4], [tx - vita, ty + 1], [tx - vita, ty + 4]] : [[tx - bw, ty - 5], [tx - bw + 3, ty - 6.4], [tx + vita, ty + 1], [tx + vita, ty + 4]], L.sash, { bulge: .35 }); if (!up) p.cap(tx + vita - .6, ty + 3.6, tx + vita + .2 - (side ? 6 : 0), ty + 8, 1.2, L.sash, { r2: .9, b: -.08 }); }
  if (L.cape && up) mantello(); if (pose.siede) siedi(p, L, tx, ty + 5.5, FY, 1, (fem ? 2 : 2.25) * (.5 + wide * .5), pose.panca);
  // braccia vicine
  const pads = x => { if (!L.pads) return; p.ell(x, sh - .4, 3 * wide, 2.7, L.pads); p.rect(x - 2.4 * wide, sh + 1.2, 4.8 * wide, .9, L.pads, { b: -.35 }); p.dot(x - 1, sh - 2, ramp(L.pads)[4]); };
  if (side) { const f = armPose ? armPose[0] : [l ? l * 4.4 : -.8, l ? 7 : 8], ax = tx - 1.2; if (act === 'front') weapon(p, L.weapon, ax + f[0] + 1, sh + f[1] + 1, pose.w, L.wcol); braccio(ax, f[0], f[1]); pads(ax); }
  else for (const s of [-1, 1]) { const f = armPose ? armPose[s < 0 ? 0 : 1] : [l ? (l * s > 0 ? -.4 : .9) : .9, 8 - (l * s < 0 ? 0 : l ? 2 : 0)], x = tx + s * (bw + .5); braccio(x, f[0] * s, f[1], s > 0 ? -.1 : 0, s); pads(x); }
  // collo, colletto e sciarpa
  if (!L.robot) p.cap(hx - (side ? .6 : 0), hy + 5, tx, ty - 6, 1.9, skin, { b: -.4 });
  if (L.cape) { p.poly([[tx - bw + .6, ty - 5], [tx - 3.4, ty - 7.8], [tx + 3.4, ty - 7.8], [tx + bw - .6, ty - 5], [tx + (side ? 1 : 3), ty - 4.4], [tx, ty - (up ? 4 : 6)], [tx - 3, ty - 4.4]], L.cape, { bulge: .5, b: .06 }); if (giu && !L.mask) p.dots([[tx - 4, ty - 5], [tx + 3, ty - 5]], '#f0c860'); }
  else if (!L.scarf && !L.robe) { const c = L.collo || (L.shirt && !up ? L.shirt : coat); p.poly([[tx - 3.6, ty - 5], [tx - 3, ty - 7.8], [tx + 3, ty - 7.8], [tx + 3.6, ty - 5]], c, { bulge: .6, b: .08 }); if (giu && !L.collo) p.dots([[tx - 1, ty - 7], [tx, ty - 7]], scuro(skin)); }
  if (pose.spento) coperta(p, tx, ty - 7, FY - 2, 1);
  if (L.robot) { robotHead(p, hx + (pose.spento ? 1 : 0), hy + (pose.spento ? 3 : 0), dir, L, pose.spento); p.outline(); return p; }
  if (L.scarf) { const m = Math.abs(l); if (!giu) { p.cap(tx - 3.4, ty - 6, tx - 8 - m, ty - 5 + l, 1.6, L.scarf, { r2: 1.8 }); p.cap(tx - 8 - m, ty - 5 + l, tx - 12 - m * 1.6, ty - 2 - l, 1.7, L.scarf, { r2: 1, b: -.1 }); } else { p.cap(tx + 3, ty - 5, tx + 4 + l * .6, ty - .4, 1.7, L.scarf); p.cap(tx + 4 + l * .6, ty - .4, tx + 3.4 + l, ty + 3.6, 1.7, L.scarf, { r2: 1.4, b: -.08 }); p.dots([[tx + 2, ty + 4], [tx + 4, ty + 4]], ramp(L.scarf)[3]); } p.ell(tx, ty - 6.4, 5.4, 2.6, L.scarf); for (let i = -3; i <= 3; i++) p.dot(tx + i, ty - 6 + (Math.abs(i) < 2 ? 1 : 0), scuro(L.scarf)); }
  // testa: fronte tonda e mento affusolato, di lato naso e mascella
  const R = L.child ? 7.2 : 7, mento = L.beard || wide > 1.1 ? [6.6, 6, 4.8] : fem || L.child ? [6.4, 5, 3] : [6.5, 5.5, 3.8];
  const lato = [6.2, 5.8, 5.8, 6.6, 5.8, 5.8, 4.6];
  p.shape(hx - 8, hy - 8, hx + 9, hy + 7, skin, (x, y) => { const a = x - hx, d = y - hy; if (d > 6.6) return null; if (side) { const f = d < 0 ? Math.max(0, 1 - Math.abs(d / 7.6) ** 2.6) ** (1 / 2.2) * 6.4 : lato[Math.floor(d)] ?? 4, r = d < 3 ? 6.8 * Math.max(0, 1 - Math.abs(d / 7.8) ** 2.6) ** (1 / 2.2) : 6 - (d - 3) * 1.7; return a <= f && a >= -r ? [a / 26 - .16, d / 14 - .08] : null; } const w = d < 2 ? R * Math.max(0, 1 - Math.abs((d - 1) / 8.6) ** 2.6) ** (1 / 2.2) : d < 4 ? R : mento[Math.floor(d) - 4]; return Math.abs(a) <= w ? [a / 17 - .05, d / 13 - .04] : null; }, { b: .2 });
  if (giu) for (const s of [-1, 1]) p.ell(hx + s * 7, hy + 2, 1.1, 1.7, skin, { b: -.12 });
  if (!up) face(p, hx, hy, side, L, pose.eyes);
  if (L.beard && !up) barba(p, hx, hy, side, L);
  hairDo(p, hx, hy, dir, L, l);
  if (L.style === 'braid') { if (side) treccia(hx - 5 - Math.abs(l) * .6, hy + 5); else if (up) treccia(hx + l * .5, hy + 6); else treccia(hx + 7 + l * .4, hy + 5); }
  if (side && ORECCHIO.has(L.style)) { p.ell(hx - 1.4, hy + 2, 1.4, 1.9, skin, { b: -.05 }); p.dot(hx - 2, hy + 2, scuro(skin)); }
  extras(p, hx, hy, dir, L);
  if (act === 'over') weapon(p, L.weapon, tx + 7, ty - 9, pose.w, L.wcol);
  if (L.tail2) p.cap(tx - 6, ty + 6, tx - 13, ty + 2, 1.5, L.tail2);
  p.outline(); return p;
}
function barba(p, x, y, side, L) {
  const k = (X, Y) => ((Math.floor(X) + Math.floor(Y * .5)) % 3 ? 0 : -.22);
  p.shape(x - 7.4, y + 1, x + 7.6, y + 10, L.beard, (X, Y) => { const a = X - x, d = Y - y; if (side) return a > -2.4 && a < 6.2 - Math.max(0, d - 5) * .9 && d > (a < 1.4 ? 1.6 : a < 3 ? 3.4 : 4) && d < 8.6 - Math.abs(a - 3) * .3 ? [a / 9, d / 10] : null; const w = d < 5 ? 7 : 7 - (d - 5) * 1.35; return Math.abs(a) < w && d < 9 && d > (Math.abs(a) > 5.2 ? 1.8 : Math.abs(a) > 3.6 ? 3.6 : 4) ? [a / 9, (d - 3) / 9] : null; }, { k });
  p.dots(side ? [[x + 4, y + 5], [x + 5, y + 5]] : [[x - 2, y + 5], [x - 1, y + 5], [x, y + 5], [x + 1, y + 5]], ramp(L.skin)[0]);
}
function face(p, x, y, side, L, eyes) {
  const iride = ramp(L.eye || '#3b5a8a'), dk = '#2a1c2c', w = '#ffffff', ciglio = ramp(L.style === 'bald' || L.old ? '#6a5a5a' : L.hair)[0], fem = L.fem;
  const chiusi = eyes === 'closed';
  // occhio di due pixel: palpebra scura, pupilla e iride chiara, luce in alto e bianco verso l'esterno
  const E = (cx, fuori) => {
    const in_ = fuori > 0 ? cx : cx + 1, est = fuori > 0 ? cx + 1 : cx;
    if (chiusi) { p.dots([[cx, y + 3], [cx + 1, y + 3], [est + fuori, y + 2]], dk); return; }
    p.dots([[cx, y + 1], [cx + 1, y + 1]], dk); p.dot(in_, y + 2, iride[0]); p.dot(est, y + 2, w); p.dot(in_, y + 3, iride[2]); p.dot(est, y + 3, iride[3]);
    if (side) p.dot(in_ - 1, y + 2, w); else p.dots([[est + fuori, y + 2], [est + fuori, y + 3]], '#f4eeee'); if (fem) p.dot(est + fuori, y + 1, dk);
    p.dots([[cx, y - 1], [cx + 1, y - 1]], ciglio);
  };
  if (side) { E(x + 3, 1); p.dot(x + 6, y + 3, ramp(L.skin)[3]); p.dot(x + 5, y + 5, '#a85a55'); if (L.blush !== 0) p.dots([[x + 1, y + 4], [x + 2, y + 4]], '#ea9f8e'); }
  else { E(x - 4, -1); E(x + 2, 1); if (L.blush !== 0) p.dots([[x - 6, y + 4], [x - 5, y + 4], [x + 4, y + 4], [x + 5, y + 4]], ramp(L.skin)[2].map((v, i) => v * .72 + [238, 140, 130][i] * .28)); p.dots([[x - 1, y + 5], [x, y + 5]], fem ? '#c25a5c' : '#a0605a'); }
  if (L.baffi) p.dots(side ? [[x + 3, y + 5], [x + 4, y + 4], [x + 5, y + 4], [x + 6, y + 4], [x + 2, y + 4]] : [[x - 4, y + 4], [x - 3, y + 5], [x - 2, y + 4], [x - 1, y + 4], [x, y + 4], [x + 1, y + 4], [x + 2, y + 5], [x + 3, y + 4]], L.baffi);
  if (L.paint) p.dots(side ? [[x + 2, y + 4], [x + 3, y + 4], [x + 4, y + 5]] : [[x - 6, y + 4], [x - 5, y + 4], [x - 4, y + 5], [x + 3, y + 5], [x + 4, y + 4], [x + 5, y + 4]], L.paint);
  if (L.scar) p.dots(side ? [[x + 3, y + 3], [x + 2, y + 4]] : [[x + 5, y + 4], [x + 4, y + 5]], '#b0524a');
  if (L.blind) { p.rect(x - 7, y + 1, 14, 3, '#e9e2d2', { bulge: .7 }); }
  if (L.patch) { p.rect(x + (side ? 2 : 1), y + 1, 4, 3, '#2a2430'); p.dots(side ? [[x + 2, y], [x + 1, y - 1], [x, y - 1]] : [[x + 1, y], [x, y - 1], [x - 1, y - 1], [x - 2, y - 2], [x - 3, y - 2]], '#2a2430'); }
}
// Capelli: ciocche che scendono dalla cima della testa, con la fascia lucida tipica dell'animazione
const ciocche = (cx, cy, luce = 0) => (x, y) => { const q = Math.atan2(x - cx, y - cy) * 4.6 + 20, u = q % 1, n = Math.floor(q), d = Math.hypot(x - cx, y - cy); let t = d > 6 && u < 4.4 / d ? -.34 : 0; if (luce && d > luce + (n % 2) && d < luce + 2.1 + (n % 2) && Math.abs(x - cx + 1) < 5.4) t += .36; return t; };
const ORECCHIO = new Set(['short', 'slick', 'bun', 'ponytail', 'bald']);
// Attaccatura della frangia, colonna per colonna da sinistra a destra: di fronte e di lato (verso destra)
const FRANGIA = {
  spiky: [[6, 5, 3, 0, -1, -2, 0, 1, -1, -3, -1, 1, 0, -2, -1, 1, 4, 6], [6, 7, 7, 6, 7, 5, 6, 4, 2, 0, -1, 1, 0, -2, 1, 0, 1, 2]],
  short: [[3, 3, 2, 0, -2, -3, -2, -1, -1, -2, -3, -4, -3, -2, -1, 1, 3, 3], [3, 4, 5, 6, 5, 5, 4, 0, 0, 2, 0, -2, -3, -2, -1, -2, -2, 0]],
  slick: [[2, 2, 0, -3, -4, -5, -5, -5, -5, -4, -5, -5, -5, -4, -3, 0, 2, 2], [4, 5, 6, 7, 6, 6, 5, 0, 0, 2, -1, -3, -4, -5, -5, -4, -4, -3]],
  bob: [[7, 7, 6, 2, 0, -1, -1, 0, 0, -1, -2, -2, -1, 0, 1, 4, 7, 7], [6, 7, 7, 7, 7, 7, 7, 7, 6, 4, 1, 0, -1, 0, -1, 0, 1, 2]],
  long: [[9, 9, 6, 1, -1, -2, -3, -4, -5, -4, -3, -2, -2, -1, 1, 5, 9, 9], [9, 9, 9, 9, 9, 9, 9, 9, 8, 6, 2, 0, -2, -3, -3, -2, 0, 1]],
  longwild: [[9, 9, 7, 2, -1, 0, 1, -1, -3, -1, 1, 0, -2, 0, 1, 6, 9, 9], [9, 9, 9, 9, 9, 9, 9, 8, 7, 4, 1, 1, -1, -2, 0, 0, 1, 2]],
  ponytail: [[5, 5, 4, 2, 1, 0, -1, -2, -3, -4, -4, -3, -2, -1, 0, 3, 5, 5], [2, 3, 4, 4, 4, 3, 2, 0, 0, 4, 3, 0, -1, -2, -1, 0, 1, 1]],
  bun: [[4, 4, 3, -1, -2, -3, -4, -5, -4, -3, -2, -1, -1, 0, 1, 3, 4, 4], [2, 3, 4, 4, 4, 3, 2, 0, 0, 3, 2, -1, -2, -2, -1, 0, 0, 1]],
  braid: [[6, 6, 4, 1, -1, -1, 0, 0, -2, -3, -2, -1, 0, -1, 0, 4, 7, 7], [6, 7, 8, 8, 8, 8, 7, 6, 5, 4, 1, 0, -1, -2, -1, 0, 1, 1]],
};
function hairDo(p, x, y, dir, L, l) {
  const h = L.hair, st = L.style, side = dir === 'side', up = dir === 'up'; if (st === 'bald') { if (up || side) for (let i = 0; i < (side ? 4 : 12); i++) for (let j = 3; j < 6; j++) if (side || j < 5 || (i > 1 && i < 10)) p.dot(x - 6 + i, y + j, ramp(L.beard || h)[j === 5 ? 1 : 2]); return; }
  const cx = x + (side ? -1 : 1), cima = y - 9.5, k = ciocche(cx, cima, 4.6), o = { k };
  const F = FRANGIA[st] || FRANGIA.short, rasa = st === 'slick';
  const punta = (a, b, c, d, r = 2.4, r2 = .5) => p.cap(x + a, y + b, x + c, y + d, r, h, { r2, k: ciocche(x + a, y + b - 6) });
  const calotta = () => p.shape(x - 9, y - 9, x + 9, y + 10, h, (X, Y) => { const a = (X - x + (side ? .7 : 0)), d = Y - y, w = 8 * Math.max(0, 1 - Math.abs((d + .4) / (d < 0 ? 8.2 : 13)) ** 2.7) ** (1 / 2.3); if (Math.abs(a) > w) return null; const n = [a / 9.4, d < 0 ? d / 10 : d / 22]; if (up) return d < ({ short: 5, slick: 6, bun: 4.6, ponytail: 4.6, spiky: 6 }[st] || 8.6) - Math.abs(a) * .12 ? n : null; const c = F[side ? 1 : 0][Math.floor(X - x) + 9]; return c !== undefined && d < c ? n : null; }, o);
  if (st === 'hood') { const c = L.hood || h; p.shape(x - 10, y - 11, x + 10, y + 8, c, (X, Y) => { const d = Y - y, s = side ? (d < -4 ? (d + 4) * .35 : 0) : 0, a = (X - x - s) / 9, b = d / (d < 0 ? 9.6 : 9); if (a * a + b * b > 1) return null; if (!up) { const q = (X - x - (side ? 3.6 : 0)) / (side ? 5.8 : 6.1), w = (Y - y - 1.4) / 6; if (q * q + w * w < 1) return null; } return [a * .85, b * .8]; }, { k: (X, Y) => (up || side) && Math.abs(X - x + (side ? 4 : 0)) < .6 && Y < y + 2 ? -.3 : 0 }); if (!up) { if (!L.nohair) { punta(-3 + (side ? 4 : 0), -4, -5 + (side ? 6 : 0), 0, 1.8); punta(2 + (side ? 2 : 0), -4, 4 + (side ? 2 : 0), -.6, 1.7); punta(side ? 4 : 0, -4.6, side ? 4 : -1, -1.6, 1.4); } } return; }
  if (st === 'helmet') { const c = L.helm || '#8a94a8'; p.shape(x - 9, y - 9, x + 9, y + 8, c, (X, Y) => { const a = (X - x) / 8.4, b = (Y - y) / 8.6; if (a * a + b * b > 1) return null; if (!up) { if (side ? X > x + 1 && Y > y - 1 : Math.abs(X - x) < 5.6 && Y > y - 1) return null; } else if (Y > y + 6) return null; return [a * .85, b * .8]; }); if (!up) { const d = ramp(c); for (let i = side ? 0 : -6; i <= (side ? 8 : 5); i++) { p.dot(x + i, y - 2, d[4]); p.dot(x + i, y - 1, d[1]); } if (!side) p.dots([[x - 1, y], [x, y], [x - 1, y + 1], [x, y + 1]], d[2]); else p.dots([[x - 1, y + 3], [x, y + 3]], d[4]); } else for (let i = -6; i < 6; i++) p.dot(x + i, y + 4, ramp(c)[1]); const pl = L.plume || '#b8323e'; if (side) { p.cap(x + 2, y - 9.4, x - 5, y - 8.4, 1.7, pl, { r2: 2 }); p.cap(x - 5, y - 8.4, x - 9.6, y - 3, 1.9, pl, { r2: .7 }); } else p.cap(x, y - 11, x, y - (up ? 2 : 6.6), 1.6, pl, { r2: up ? 1 : 1.2 }); return; }
  if (st === 'spiky') {
    // punte grandi e poche, spinte all'indietro
    if (side) { punta(-4, -3, -11, -5.6, 3); punta(-5, 1, -10.6, 1.6, 2.6); punta(-4, 4, -8.6, 7, 2.3); punta(-2, -6, -7, -11, 2.9); punta(2, -6, 0, -12, 2.7); calotta(); punta(4, -6, 6.4, -10.4, 2.3); punta(5, -4, 9, -5.4, 1.9); }
    else { punta(-4.6, -3, -10.4, -6.4, 3.2); punta(5, -3, 10.4, -5, 3); punta(-6, 1, -9.4, 1.6, 2.6); punta(6, 1, 9.6, 2.6, 2.4); punta(-2.6, -6, -6.4, -11, 3); punta(3, -6, 6.4, -10.8, 3); punta(0, -6, .2, -12.6, 2.8); calotta(); if (up) { punta(-4, 3, -5.6, 7.4, 2.3); punta(0, 3, -.4, 8.6, 2.4); punta(4, 3, 5.2, 7, 2.3); } }
    return;
  }
  if (st === 'longwild') { punta(-4, -6, -7.4, -11, 2.4); punta(3.4, -6, 6.6, -10.4, 2.3); punta(0, -7, -1, -11.4, 2.2); if (!side) { punta(-6, 0, -10.4, 3, 2.2); punta(6, 0, 10.4, 3.4, 2.2); } else punta(-5, 0, -11, 3, 2.5); }
  if (st === 'bun') { const a = side ? -6.4 : up ? 0 : 1, b = side ? -6.4 : -8.6; p.ell(x + a, y + b, 3.6, 3.3, h, { k: (X, Y) => Math.abs(Math.hypot(X - x - a, Y - y - b) - 2) < .5 ? -.3 : 0 }); p.rect(x + a - 2 + (side ? 1 : 0), y + b + 2.4, 4, 1, L.ribbon || L.trim || '#d8a640', { bulge: .6 }); }
  calotta();
  if (st === 'short') { if (!up) { punta(side ? 3 : 1, -6.4, side ? 7 : 5.4, -7.8, 1.7); punta(-2, -7, 1.6, -9, 1.7); } else { punta(-3, 2, -3.6, 5.8, 1.8); punta(3, 2, 3, 5.6, 1.8); } }
  else if (rasa) { if (side) punta(-5, 2, -8.6, 7, 2.3); if (up) { punta(-3, 4, -3.4, 8, 2.1); punta(3, 4, 2.6, 8, 2.1); punta(0, 4, 0, 9, 2.1); } }
  else if (st === 'bob') { if (side) { punta(-4.6, 4, -5.6, 6.6, 2.8, 1.6); punta(-1.2, 4, -.2, 7, 2.3, .8); } else if (up) p.shape(x - 9, y + 3, x + 9, y + 8, h, (X, Y) => { const a = X - x, d = Y - y; return Math.abs(a) < 8.4 - Math.max(0, d - 6) && d < 7.8 - (Math.floor(X) % 3 ? 0 : .9) ? [a / 9.4, d / 22] : null; }, o); else { punta(-7.2, 1, -6.8, 6.4, 1.9, 1.1); punta(7.2, 1, 6.8, 6.4, 1.9, 1.1); } }
  else if (st === 'long' || st === 'longwild') { if (up) { const m = l * .8; p.poly([[x - 8, y - 1], [x + 8, y - 1], [x + 9 - m, y + 13], [x + 6.6 - m, y + 18], [x + 4 - m, y + 15.6], [x + .6 - m, y + 19], [x - 3 - m, y + 15.6], [x - 6.6 - m, y + 18.4], [x - 9 - m, y + 13]], h, { bulge: .6, k: ciocche(x + 1, y - 22) }); } else if (!side) { punta(-7.2, 2, -7.6, 13, 1.9, .8); punta(7.2, 2, 7.6, 13, 1.9, .8); } else punta(-1.4, 3, -.6, 13, 2.1, .8); }
  else if (st === 'ponytail') { const f = L.ribbon || '#d8a640'; if (up) { p.cap(x, y - 4, x + l, y + 5, 2.7, h, { r2: 3.1, k }); p.cap(x + l, y + 5, x + 1 + l * 1.6, y + 15, 3, h, { r2: .7, k: ciocche(x, y - 8) }); p.ell(x, y - 4.6, 2.2, 1.6, f); } else if (side) p.ell(x - 6.6, y - 4.6, 1.7, 2.1, f); else p.ell(x + 6.4, y - 5.4, 1.8, 1.7, f); }
  else if (st === 'braid' && !up && !side) punta(-7, 2, -7.2, 8, 1.6, .7);
}
function extras(p, x, y, dir, L) {
  const side = dir === 'side', up = dir === 'up';
  if (L.goggles) { p.rect(x - 8, y - 4.5, 16, 2, '#4a3328', { bulge: .7 }); if (!up) { if (!side) p.ell(x - 3.4, y - 3.8, 2.7, 2.3, '#8ff0e0', { em: .35 }); p.ell(x + 3.6, y - 3.8, 2.7, 2.3, '#8ff0e0', { em: .35 }); } }
  if (L.glasses && !up) { const g = '#e8eef8'; if (!side) p.dots([[x - 6, y + 2], [x - 6, y + 3], [x - 5, y + 4], [x - 4, y + 4], [x - 3, y + 4], [x - 2, y + 2], [x - 1, y + 2], [x, y + 2], [x + 1, y + 2], [x + 5, y + 2], [x + 5, y + 3], [x + 2, y + 4], [x + 3, y + 4], [x + 4, y + 4]], g); else p.dots([[x + 1, y + 2], [x + 5, y + 2], [x + 5, y + 3], [x + 2, y + 4], [x + 3, y + 4], [x + 4, y + 4], [x, y + 2]], g); }
  if (L.hat === 'paglia') { p.ell(x, y - 4.5, 11.5, 3, '#d9b765'); p.ell(x, y - 7, 6, 4, '#e2c274'); p.rect(x - 6, y - 6, 12, 1.6, '#a8443a', { bulge: .7 }); }
  if (L.hat === 'ali') { for (const d of [-1, 1]) p.poly([[x + d * 5, y - 1], [x + d * 9, y - 5], [x + d * 13, y - 12], [x + d * 12, y - 5], [x + d * 8, y + 1]], L.hatc || '#f4f6fa', { bulge: .5 }); p.poly([[x - 7, y - 2.6], [x - 5, y - 7], [x + 5, y - 7], [x + 7, y - 2.6]], '#c8d0dc', { bulge: .5 }); if (!up) p.dot(x, y - 5, '#4682be'); }
  if (L.hat === 'corona') { p.poly([[x - 7, y - 4], [x - 8, y - 11], [x - 4, y - 7.6], [x, y - 12.4], [x + 4, y - 7.6], [x + 8, y - 11], [x + 7, y - 4]], '#f0c848', { bulge: .5 }); if (!up) p.dots([[x - 4, y - 6], [x + 4, y - 6]], '#c8463c'); p.dot(x, y - 7, '#4682be'); }
  if (L.hat === 'tocco') { p.poly([[x - 6.6, y - 4], [x - 7.6, y - 12], [x + 7.6, y - 12.6], [x + 6.6, y - 4]], L.hatc, { bulge: .6 }); p.rect(x - 7, y - 5.6, 14, 1.8, '#1c1b22', { bulge: .6 }); }
  if (L.hat === 'cuoco') { p.rect(x - 6, y - 10, 12, 6, '#eee8dc', { bulge: .7 }); p.ell(x, y - 11, 7.4, 3.6, '#f7f2e8'); }
  if (L.hat === 'basco') { p.shape(x - 11, y - 12, x + 11, y - 2, L.hatc, (X, Y) => { const a = (X - x + 1.4) / 9.4, b = (Y - y + 6.4 - (X - x) * .12) / 3.8; return a * a + b * b <= 1 ? [a * .8, b * .8] : null; }); p.cap(x - 2, y - 10, x - 3, y - 12, .8, L.hatc); if (!up) p.ell(x + (side ? 5 : 5.4), y - 5.4, 1.3, 1.3, '#f0c860'); }
  if (L.hat === 'ufficiale') { p.ell(x, y - 7, 9.6, 3.8, L.hatc || '#2c3350'); p.rect(x - 7.5, y - 5.5, 15, 2.4, '#1c2036', { bulge: .7 }); if (!up) p.ell(x + (side ? 5 : 0), y - 7, 1.5, 1.6, '#f0c860'); }
  if (L.hat === 'fascia') { p.rect(x - 8, y - 4.4, 16, 2.2, L.hatc || '#c23b4a', { bulge: .7 }); if (side || up) p.cap(x - 7, y - 3, x - 11, y + 1, 1.2, L.hatc || '#c23b4a'); }
  if (L.gem && !up) { p.ell(x + (side ? 5.6 : 0), y - 3, 1.3, 1.5, L.gem, { em: 1 }); }
  if (L.mask && !up) { p.shape(x - 8, y - 5, x + 8, y + 8, L.mask, (X, Y) => { const a = (X - x - (side ? 2 : 0)) / 6.4, b = (Y - y - 1) / 6; return a * a + b * b <= 1 ? [a * .8, b * .8] : null; }); p.dots(side ? [[x + 4, y + 2], [x + 5, y + 2]] : [[x - 4, y + 2], [x - 3, y + 2], [x + 2, y + 2], [x + 3, y + 2]], '#1a1420'); if (L.becco) side ? p.cap(x + 7, y + 3, x + 12, y + 7, 2.4, L.becco, { r2: .7 }) : p.cap(x, y + 4, x, y + 10, 2.2, L.becco, { r2: .7 }); }
}
function robotHead(p, x, y, dir, L, spento) {
  const c = L.hair, side = dir === 'side', up = dir === 'up'; p.rect(x - 3, y + 4, 6, 4, '#4a4a58', { bulge: .8 });
  p.shape(x - 9, y - 7, x + 9, y + 6, c, (X, Y) => { const a = Math.abs(X - x) / 9, b = Math.abs(Y - y + .5) / 6.6; return a ** 4 + b ** 4 <= 1 ? [(X - x) / 9 * .8, (Y - y) / 6.6 * .7] : null; });
  p.cap(x, y - 7, x, y - 11, .8, '#7a7f90'); p.ell(x, y - 12, 1.8, 1.8, spento ? '#6a5a4a' : '#ffb347', { em: spento ? 0 : 1 });
  if (!up) { p.rect(x - (side ? 0 : 6.5), y - 2.5, side ? 8.5 : 13, 4.5, '#23232f'); if (spento) return; const e = '#7df5e6'; if (!side) p.rect(x - 5, y - 1.5, 3, 2.5, e, { em: 1 }); p.rect(x + 2, y - 1.5, 3, 2.5, e, { em: 1 }); } p.dots([[x - 7, y + 3], [x + 6, y + 3]], '#e0c080');
}
// Fotogrammi usati dal gioco
const POSE = {
  idle: { act: 'front', w: -.9, arms: [[4, 5], [6, 4]], lean: .5, l: .5 }, idle2: { act: 'front', w: -.8, arms: [[4, 6], [6, 5]], lean: .5, l: .5, b: -1 },
  wind: { act: 'back', w: -2.4, arms: [[-6, -4], [3, 5]], lean: -2, l: .7 }, hit: { act: 'front', w: .35, arms: [[8, 3], [-3, 6]], lean: 3, l: 1 },
  cast: { arms: [[9, -3], [9, -.5]], eyes: 'closed', b: 1 }, hurt: { arms: [[-3, 5], [-1, 7]], lean: -3, l: .5, eyes: 'closed' },
};
const SEDUTO = { sit: { siede: 1 }, sitc: { siede: 1, eyes: 'closed' }, panca: { siede: 1, panca: 1 }, pancac: { siede: 1, panca: 1, eyes: 'closed' } };
// Una sola posa, disegnata quando serve; niente se la posa non esiste
export function charFrame(L, n) {
  if (POSE[n]) return drawChar(L, 'side', POSE[n]); if (SEDUTO[n]) return drawChar(L, 'down', SEDUTO[n]); if (n === 'spento') return L.robot ? drawChar(L, 'down', { siede: 1, spento: 1 }) : null;
  const m = /^(down|up|side)([0-3])$/.exec(n); if (!m || n === 'up3') return null; return drawChar(L, m[1], [WALK[0], WALK[1], WALK[3], { eyes: 'closed' }][m[2]]);
}
export const CHAR_AX = CX, CHAR_AY = FY;
