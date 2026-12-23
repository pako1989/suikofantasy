// Personaggi: "bambole" disegnate dal codice a partire da una scheda aspetto.
import { Pix } from './pixel.js';
const W = 64, H = 56, CX = 32, FY = 51;
// Pose: gambe [dxL,dyL,dxR,dyR], braccia, sobbalzo
const WALK = [{ l: 0, a: 0, b: 0 }, { l: 1, a: 1, b: 1 }, { l: 0, a: 0, b: 0 }, { l: -1, a: -1, b: 1 }];
function weapon(p, k, x, y, ang, col = '#c9d4e2') {
  if (!k) return; const s = Math.sin(ang), c = Math.cos(ang), at = (d, o = 0) => [x + c * d - s * o, y + s * d + c * o]; const line = (a, b, r, cc, o) => { const [x1, y1] = at(a), [x2, y2] = at(b); p.cap(x1, y1, x2, y2, r, cc, o); };
  if (k === 'spada') { line(-3, 1, 1, '#5a3b2a'); line(2, 14, 1.35, col, { r2: .7, b: .2 }); const [a, b] = at(1.6, -3), [d, e] = at(1.6, 3); p.cap(a, b, d, e, .9, '#d8a640'); }
  if (k === 'pugnali') { line(-1, 1, 1, '#3b2a3a'); line(2, 8, 1.1, col, { r2: .6, b: .2 }); }
  if (k === 'martello') { line(-6, 13, 1.1, '#6b4a2e'); const [a, b] = at(14, -5), [d, e] = at(14, 5); p.cap(a, b, d, e, 4, '#8d97a8'); const [f, g] = at(14, 0); p.ell(f, g, 1.6, 1.6, '#ffb03a', { em: .7 }); }
  if (k === 'lancia') { line(-12, 17, .95, '#7a4b38'); line(17, 24, 1.8, col, { r2: .5, b: .2 }); const [a, b] = at(16); p.ell(a, b, 2, 2, '#c23b4a'); }
  if (k === 'bastone') { line(-9, 11, .95, '#e6dcc4'); const [a, b] = at(13); p.ell(a, b, 2.6, 2.6, col, { em: .9 }); }
  if (k === 'balestra') { line(-2, 7, 1.2, '#6b4a2e'); const [a, b] = at(6, -5), [d, e] = at(6, 5); p.cap(a, b, d, e, .9, col); }
  if (k === 'falce') { line(-12, 15, 1, '#3a3346'); const [a, b] = at(15, 0), [d, e] = at(9, -11); p.cap(a, b, d, e, 1.8, col, { r2: .6, b: .2 }); }
  if (k === 'chiave') { line(-4, 9, 1.2, '#a9743a'); const [a, b] = at(10); p.ell(a, b, 3, 3, '#c98f45'); }
}
export function drawChar(L, dir, pose = {}) {
  const p = new Pix(W, H), big = L.size || 1, hS = L.child ? 1 : 0; const { l = 0, a = 0, b = 0, act } = pose;
  const side = dir === 'side', up = dir === 'up'; const lean = pose.lean || 0; const Y = -b + (L.child ? 4 : 0) + (pose.dy || 0), tall = L.tall || 0;
  const hy = FY - 33 + Y - tall, ty = FY - 21 + Y - tall * .5, hx = CX + (side ? 1 : 0) + lean * 1.6, tx = CX + lean; // testa e busto
  const skin = L.skin, wide = (L.wide || 1);
  const coat = L.coat, pants = L.pants || '#3b3f55', boots = L.boots || '#4a3328', hair = L.hair, bw = 6 * wide;
  // mantello dietro
  if (L.cape && !up) p.poly([[tx - bw - 1, ty - 5], [tx + bw + (side ? -5 : 1), ty - 5], [tx + bw + (side ? -5 : 2) - l, FY - 6], [tx - bw - 3 - (side ? 3 + Math.abs(l) * 2 : 0), FY - 6 + (l ? 1 : 0)]], L.cape, { bulge: .5 });
  if (['long', 'ponytail', 'longwild'].includes(L.style) && !up) {
    if (L.style === 'ponytail') { if (side) p.cap(hx - 6, hy - 2, hx - 11 - l, hy + 13, 2.8, hair, { r2: 1.4 }); else p.cap(hx + 5, hy - 5, hx + 9 + l, hy + 9, 2.6, hair, { r2: 1.3 }); }
    else p.poly([[hx - 8 - (side ? 1 : 0), hy - 2], [hx + (side ? 2 : 8), hy - 2], [hx + (side ? 0 : 8.5) - l * .5, hy + 17], [hx - 9 - (side ? 1.5 : 0) - l * .5, hy + 17]], hair, { bulge: .6, tex: .25 });
  }
  if (act === 'back') weapon(p, L.weapon, tx - 5, ty - 1, pose.w ?? -2.2, L.wcol);
  // gambe
  const legTop = ty + 6, legs = side ? [[tx - .8, -l * 4.2], [tx + .8, l * 4.2]] : [[tx - 3.1 * wide, 0], [tx + 3.1 * wide, 0]];
  if (!L.robe) legs.forEach(([x, d], i) => { const lift = side ? (d < 0 ? 1 : 0) : (l && (i ? l > 0 : l < 0) ? 2.4 : 0); p.cap(x, legTop, x + d, FY - 5 - lift, 2.5 * wide, i || !side ? pants : pants, { r2: 2.2 * wide, b: i || !side ? 0 : -.25 }); p.cap(x + d, FY - 4.5 - lift, x + d + (side ? 1.6 : 0), FY - 2 - lift, 2.5 * wide, boots); });
  // braccio lontano
  const armR = 2.15 * wide, sl = L.sleeve || coat, sh = ty - 3.5;
  const hand = (x, y) => p.ell(x, y, 1.9, 1.9, L.glove || skin);
  const armPose = pose.arms;
  if (side) { const d = -l * 4; const f = armPose ? armPose[1] : [d + 1, 8.5]; p.cap(tx + 1, sh, tx + 1 + f[0], sh + f[1], armR, sl, { b: -.25 }); hand(tx + 1 + f[0], sh + f[1] + 1); }
  // busto
  p.poly([[tx - bw, ty - 6], [tx + bw, ty - 6], [tx + bw - .8, ty + 7], [tx - bw + .8, ty + 7]], coat, { bulge: .8 }); p.ell(tx, ty - 4.4, bw, 3, coat);
  if (L.robe) p.poly([[tx - bw + .5, ty + 3], [tx + bw - .5, ty + 3], [tx + bw + 2.5 + (side ? l : 0), FY - 2], [tx - bw - 2.5 + (side ? l : 0), FY - 2]], L.robe, { bulge: .8 });
  else if (L.skirt) p.poly([[tx - bw + .5, ty + 4], [tx + bw - .5, ty + 4], [tx + bw + 2, ty + 12], [tx - bw - 2, ty + 12]], L.skirt, { bulge: .8 });
  else if (L.tail) { p.poly([[tx - bw + .4, ty + 5], [tx + bw - .4, ty + 5], [tx + bw + 1, ty + 12], [tx + (side ? -1 : 1.2), ty + 11], [tx, ty + 7], [tx - (side ? 3 : 1.2), ty + 11], [tx - bw - 1, ty + 12]], coat, { bulge: .8 }); }
  if (L.trim && !up) { if (side) p.rect(tx + bw - 2.4, ty - 5, 1.4, 12, L.trim, { b: .1 }); else { p.rect(tx - 1, ty - 5, 2, 12, L.trim, { b: .1 }); } }
  if (L.shirt && !up && !side) p.poly([[tx - 2.6, ty - 6], [tx + 2.6, ty - 6], [tx, ty + 1]], L.shirt, { bulge: .2 });
  if (L.apron && !up) p.poly([[tx - (side ? 0 : 4), ty - 2], [tx + 5, ty - 2], [tx + 5.5, ty + 11], [tx - (side ? 0 : 5), ty + 11]], L.apron, { bulge: .5 });
  p.rect(tx - bw + .5, ty + 3, bw * 2 - 1, 2, L.belt || '#4a2f22', { bulge: .6 }); if (!up) p.dot(tx + (side ? 3 : 0), ty + 4, '#f0c860').dot(tx + (side ? 3 : 0) - 1, ty + 4, '#c98f35');
  if (L.sash) p.poly([[tx - bw, ty - 5], [tx - bw + 3, ty - 6], [tx + bw, ty + 2], [tx + bw - 1, ty + 4]], L.sash, { bulge: .3 });
  // braccia vicine
  const pads = (x) => L.pads && p.ell(x, sh - .6, 3.4 * wide, 2.7, L.pads);
  if (side) { const d = l * 4; const f = armPose ? armPose[0] : [d - .5, 8.5]; const wpn = act === 'front'; const ax = tx - 1.2, hx2 = ax + f[0], hy2 = sh + f[1]; if (wpn) weapon(p, L.weapon, hx2, hy2 + 1, pose.w, L.wcol); p.cap(ax, sh, hx2, hy2, armR, sl); hand(hx2, hy2 + 1); pads(ax); }
  else for (const s of [-1, 1]) { const f = armPose ? armPose[s < 0 ? 0 : 1] : [0, 8.5 - (l * s > 0 ? 2 : 0)]; const x = tx + s * (bw + .7); p.cap(x, sh, x + s * .7 + f[0] * s, sh + f[1], armR, sl); hand(x + s * .7 + f[0] * s, sh + f[1] + 1); pads(x); }
  if (L.scarf) { p.ell(tx, ty - 6.5, 5.2, 2.5, L.scarf); if (side || up) p.cap(tx - 4, ty - 6, tx - 10 - Math.abs(l), ty - 3 + l, 1.7, L.scarf, { r2: 1.2 }); else p.cap(tx + 3, ty - 5, tx + 4 + l * .5, ty + 2, 1.6, L.scarf); }
  if (L.cape && up) p.poly([[tx - bw - .5, ty - 6], [tx + bw + .5, ty - 6], [tx + bw + 2.5 - l, FY - 6], [tx - bw - 2.5 - l, FY - 6]], L.cape, { bulge: .6 });
  // testa
  const R = L.child ? 7.6 : 7.4, ry = 7;
  if (L.robot) { robotHead(p, hx, hy, dir, L); p.outline(); return p; }
  p.cap(hx - (side ? 1 : 0), hy + 5, tx, ty - 6, 2, skin, { b: -.35 });
  p.ell(hx, hy, R, ry, skin, { b: .34, flat: 1 });
  if (!up) { if (!side) for (const s of [-1, 1]) p.ell(hx + s * 7.1, hy + 1.6, 1.2, 1.7, skin, { b: -.2 }); }
  if (!up) face(p, hx, hy, side, L, pose.eyes);
  if (L.beard && !up) { p.shape(hx - 7, hy + 2, hx + 7, hy + 9, L.beard, (x, y) => { const A = (x - hx) / 6.8, B = (y - hy - 1.5) / 6.6; return A * A + B * B <= 1 && y > hy + 3.6 && (!side || x > hx - 3) ? [A * .8, B * .8] : null; }, { tex: .3 }); p.dots([[hx - 1 + (side ? 4 : 0), hy + 5], [hx + (side ? 4 : 0), hy + 5]], '#5a2f2a'); }
  hairDo(p, hx, hy, dir, L, l);
  extras(p, hx, hy, dir, L);
  if (pose.act === 'over') weapon(p, L.weapon, tx + 7, ty - 9, pose.w, L.wcol);
  if (L.tail2) p.cap(tx - 6, ty + 6, tx - 13, ty + 2, 1.5, L.tail2);
  p.outline(); return p;
}
function face(p, x, y, side, L, eyes) {
  const e = L.eye || '#3b5a8a', dk = '#2a1c2c', w = '#ffffff';
  const open = eyes !== 'closed';
  const E = (cx, inner) => { if (open) { p.dots([[cx, y + 1], [cx + 1, y + 1]], dk); p.dots([[cx, y + 2], [cx + 1, y + 2], [cx, y + 3], [cx + 1, y + 3]], e); p.dot(cx + inner, y + 2, w); p.dot(cx + (inner ? 0 : 1), y + 2, dk); } else p.dots([[cx, y + 3], [cx + 1, y + 3], [cx + (inner ? 2 : -1), y + 2]], dk); };
  if (side) { E(x + 3, 1); if (L.blush !== 0) p.dot(x + 3, y + 5, '#e8958a'); }
  else { E(x - 5, 0); E(x + 3, 1); if (L.blush !== 0) p.dots([[x - 5, y + 5], [x + 4, y + 5]], '#ea9a8c'); p.dots([[x - 1, y + 5], [x, y + 5]], '#b5695f'); }
  if (L.baffi) p.dots(side ? [[x + 3, y + 5], [x + 4, y + 5], [x + 5, y + 5], [x + 6, y + 4], [x + 2, y + 5]] : [[x - 4, y + 4], [x - 3, y + 5], [x - 2, y + 5], [x - 1, y + 4], [x, y + 4], [x + 1, y + 5], [x + 2, y + 5], [x + 3, y + 4]], L.baffi);
  if (L.paint) p.dots(side ? [[x + 1, y + 5], [x + 2, y + 5], [x + 3, y + 5]] : [[x - 6, y + 5], [x - 5, y + 5], [x - 4, y + 5], [x + 3, y + 5], [x + 4, y + 5], [x + 5, y + 5]], L.paint);
  if (L.scar) p.dots([[x + (side ? 4 : 5), y], [x + (side ? 4 : 5), y + 4]], '#b0524a');
  if (L.blind) p.rect(x - 7, y + 1, 14, 3, '#e9e2d2', { bulge: .7 });
  if (L.patch) { p.rect(x + (side ? 2 : 2), y + 1, 4, 3, '#2a2430'); p.rect(x - 6, y, 12, 1, '#2a2430'); }
}
function hairDo(p, x, y, dir, L, l) {
  const h = L.hair, st = L.style, side = dir === 'side', up = dir === 'up', o = { tex: .3 }; if (st === 'bald') return;
  const cap = (k = 0) => p.shape(x - 9, y - 9, x + 9, y + 8, h, (X, Y) => { const a = (X - x + (side ? .8 : 0)) / 8.4, b = (Y - y + .6) / 7.9; if (a * a + b * b > 1) return null; if (up) return [a * .85, b * .8]; const fr = side ? (X > x + 1.2 ? -2.2 + (X - x) * .12 + k : 6) : -2.4 + Math.abs(X - x) * .1 + (Math.abs(X - x) > 5.6 ? 6 : 0) + k; return Y - y < fr ? [a * .85, b * .8] : null; }, o);
  const tuft = (a, b, c, d, r = 2.4, r2 = .6) => p.cap(x + a, y + b, x + c, y + d, r, h, { r2, ...o });
  const m = side ? 1 : 0;
  if (st === 'hood') { const c = L.hood || h; p.shape(x - 10, y - 10, x + 10, y + 8, c, (X, Y) => { const a = (X - x) / 9.2, b = (Y - y) / 9; if (a * a + b * b > 1) return null; if (!up) { const q = (X - x - (side ? 3.5 : 0)) / (side ? 6 : 6.2), w = (Y - y - 1.6) / 5.6; if (q * q + w * w < 1) return null; } return [a * .85, b * .8]; }); if (!up && !L.nohair) { tuft(-3 + m * 3, -4, -5 + m * 5, 0, 1.6); tuft(2 + m, -4, 4 + m, -1, 1.6); } return; }
  if (st === 'helmet') { const c = L.helm || '#8a94a8'; p.shape(x - 9, y - 9, x + 9, y + 8, c, (X, Y) => { const a = (X - x) / 8.6, b = (Y - y) / 8.4; if (a * a + b * b > 1) return null; if (!up) { if (side ? X > x + 1 && Y > y - .5 && Y < y + 7 : Math.abs(X - x) < 5.6 && Y > y - .5) return null; } return [a * .85, b * .8]; }); if (!up) p.rect(x - (side ? -1 : 6), y - 1.5, side ? 8 : 12, 1.4, c, { b: -.3 }); p.cap(x - (side ? 3 : 0), y - 9, x - (side ? 7 : 0), y - (side ? 6 : 6), 1.6, L.plume || '#b8323e'); return; }
  if (st === 'spiky') { cap(); tuft(-5, -5, -10, -8); tuft(-2, -7, -5, -12); tuft(2, -7, 2, -13); tuft(5, -5, 9, -10); if (up || side) { tuft(-6, -1, -11, -2); tuft(-5, 3, -9, 5); if (up) { tuft(6, -1, 10, -2); tuft(4, 3, 6, 7); tuft(-1, 4, -2, 8); } } else { tuft(-7, -1, -9, 3, 1.8); tuft(7, -1, 9, 3, 1.8); } if (!up) { tuft(-2 + m * 3, -5, -4 + m * 7, 0, 2.2); tuft(2 + m * 2, -5, 3 + m * 4, 0, 2.2); if (!side) tuft(-5, -4, -6, 1, 1.6); } }
  else if (st === 'short') { cap(.6); if (!up) { tuft(-1 + m * 2, -6, 4 + m * 2, -2, 2.4, 1); tuft(-3, -5, -6 + m, -1, 2, .8); } }
  else if (st === 'slick') { cap(-1.4); tuft(-4, -6, 5, -6, 2.4, 1.6); if (side) tuft(-6, 0, -9, 4, 2.4, .8); if (up) { tuft(-3, 4, -3, 8, 2, .8); tuft(3, 4, 3, 8, 2, .8); } }
  else if (st === 'bob') { cap(.7); if (side) p.ell(x - 4, y + 3.4, 4.6, 5, h, o); else if (up) p.ell(x, y + 3.4, 8.6, 5, h, o); else { tuft(-7.4, 0, -6.6, 7, 2.2, 1.5); tuft(7.4, 0, 6.6, 7, 2.2, 1.5); } if (!up) { tuft(-3 + m * 4, -5, -5 + m * 9, -.8, 2.1, 1); tuft(1 + m, -5, 1 + m * 2, -.8, 2.1, 1); if (!side) tuft(4, -5, 5, -.8, 2, 1); } }
  else if (st === 'long' || st === 'longwild') { cap(.4); if (up) p.poly([[x - 8.2, y], [x + 8.2, y], [x + 8 - l, y + 18], [x - 8 - l, y + 18]], h, { bulge: .7, tex: .3 }); else if (side) { tuft(-4, 1, -5, 12, 4.4, 3.4); tuft(3, -5, 6.6, -1, 2, .8); } else { tuft(-7.2, -1, -8, 12, 2.2, 1.4); tuft(7.2, -1, 8, 12, 2.2, 1.4); tuft(-3, -5, -5, -.5, 2, .8); tuft(3, -5, 5, -.5, 2, .8); tuft(0, -5, -1, -1, 1.8, .7); } if (st === 'longwild') { tuft(-4, -7, -8, -11, 2); tuft(4, -7, 8, -10, 2); } }
  else if (st === 'ponytail') { cap(.3); if (up) { tuft(0, -4, 3 + l, 12, 3.2, 1.4); } else { tuft(-3 + m * 3, -5, -6 + m * 11, -.5, 2.1, .8); tuft(2 + m, -5, 5 + m, -1, 2.1, .8); } p.ell(x + (side ? -7 : up ? 0 : 5), y - 5, 1.6, 1.6, L.ribbon || '#d8a640'); }
  else if (st === 'bun') { cap(.2); p.ell(x - (side ? 7 : 0), y - (side ? 5 : 8.5), 3.4, 3.2, h, o); if (!up) tuft(-2 + m * 3, -5, -5 + m * 10, -1, 1.8, .8); }
  else if (st === 'braid') { cap(.4); const bx = side ? -5 : up ? 0 : 7; for (let i = 0; i < 5; i++) p.ell(x + bx - (side ? i * .7 : 0), y + 4 + i * 3, 2.3 - i * .2, 2, h, o); p.ell(x + bx - (side ? 3.4 : 0), y + 18, 1.3, 1.3, L.ribbon || '#c23b4a'); if (!up) { tuft(-3 + m * 4, -5, -5 + m * 10, -.6, 2, .8); tuft(2 + m, -5, 5, -1, 2, .8); } }
  else cap();
}
function extras(p, x, y, dir, L) {
  const side = dir === 'side', up = dir === 'up';
  if (L.goggles) { p.rect(x - 8, y - 4.5, 16, 2, '#4a3328', { bulge: .7 }); if (!up) { if (!side) p.ell(x - 3.4, y - 3.8, 2.7, 2.3, '#8ff0e0', { em: .35 }); p.ell(x + 3.6, y - 3.8, 2.7, 2.3, '#8ff0e0', { em: .35 }); } }
  if (L.glasses && !up) { const g = '#e8eef8'; if (!side) p.dots([[x - 6, y + 1], [x - 6, y + 2], [x - 6, y + 3], [x - 3, y + 2], [x - 5, y + 4], [x - 4, y + 4], [x - 2, y + 2], [x + 1, y + 2]], g); p.dots([[x + 2, y + 2], [x + 5, y + 1], [x + 5, y + 2], [x + 5, y + 3], [x + 3, y + 4], [x + 4, y + 4]], g); }
  if (L.hat === 'paglia') { p.ell(x, y - 4.5, 11.5, 3, '#d9b765'); p.ell(x, y - 7, 6, 4, '#e2c274'); p.rect(x - 6, y - 6, 12, 1.6, '#a8443a', { bulge: .7 }); }
  if (L.hat === 'cuoco') { p.rect(x - 6, y - 10, 12, 6, '#eee8dc', { bulge: .7 }); p.ell(x, y - 11, 7.4, 3.6, '#f7f2e8'); }
  if (L.hat === 'basco') { p.shape(x - 11, y - 12, x + 11, y - 2, L.hatc, (X, Y) => { const a = (X - x + 1.4) / 9.4, b = (Y - y + 6.4 - (X - x) * .12) / 3.8; return a * a + b * b <= 1 ? [a * .8, b * .8] : null; }); p.cap(x - 2, y - 10, x - 3, y - 12, .8, L.hatc); if (!up) p.ell(x + (side ? 5 : 5.4), y - 5.4, 1.3, 1.3, '#f0c860'); }
  if (L.hat === 'ufficiale') { p.ell(x, y - 7, 9.6, 3.8, L.hatc || '#2c3350'); p.rect(x - 7.5, y - 5.5, 15, 2.4, '#1c2036', { bulge: .7 }); if (!up) p.ell(x + (side ? 5 : 0), y - 7, 1.5, 1.6, '#f0c860'); }
  if (L.hat === 'fascia') { p.rect(x - 8, y - 4.4, 16, 2.2, L.hatc || '#c23b4a', { bulge: .7 }); if (side || up) p.cap(x - 7, y - 3, x - 11, y + 1, 1.2, L.hatc || '#c23b4a'); }
  if (L.gem && !up) { p.ell(x + (side ? 5.6 : 0), y - 3, 1.3, 1.5, L.gem, { em: 1 }); }
  if (L.mask && !up) { p.shape(x - 8, y - 5, x + 8, y + 8, L.mask, (X, Y) => { const a = (X - x - (side ? 2 : 0)) / 6.4, b = (Y - y - 1) / 6; return a * a + b * b <= 1 ? [a * .8, b * .8] : null; }); p.dots(side ? [[x + 4, y + 2], [x + 5, y + 2]] : [[x - 4, y + 2], [x - 3, y + 2], [x + 2, y + 2], [x + 3, y + 2]], '#1a1420'); if (L.becco) side ? p.cap(x + 7, y + 3, x + 12, y + 7, 2.4, L.becco, { r2: .7 }) : p.cap(x, y + 4, x, y + 10, 2.2, L.becco, { r2: .7 }); }
}
function robotHead(p, x, y, dir, L) {
  const c = L.hair, side = dir === 'side', up = dir === 'up'; p.rect(x - 3, y + 4, 6, 4, '#4a4a58', { bulge: .8 });
  p.shape(x - 9, y - 7, x + 9, y + 6, c, (X, Y) => { const a = Math.abs(X - x) / 9, b = Math.abs(Y - y + .5) / 6.6; return a ** 4 + b ** 4 <= 1 ? [(X - x) / 9 * .8, (Y - y) / 6.6 * .7] : null; });
  p.cap(x, y - 7, x, y - 11, .8, '#7a7f90'); p.ell(x, y - 12, 1.8, 1.8, '#ffb347', { em: 1 });
  if (!up) { p.rect(x - (side ? 0 : 6.5), y - 2.5, side ? 8.5 : 13, 4.5, '#23232f'); const e = '#7df5e6'; if (!side) p.rect(x - 5, y - 1.5, 3, 2.5, e, { em: 1 }); p.rect(x + 2, y - 1.5, 3, 2.5, e, { em: 1 }); } p.dots([[x - 7, y + 3], [x + 6, y + 3]], '#e0c080');
}
// Fotogrammi usati dal gioco
export function charFrames(L) {
  const out = {}; for (const d of ['down', 'up', 'side']) { const [s, a, , b] = WALK; out[d + '0'] = drawChar(L, d, s); out[d + '1'] = drawChar(L, d, a); out[d + '2'] = drawChar(L, d, b); }
  const P = (k, o) => { out[k] = drawChar(L, 'side', o); };
  P('idle', { act: 'front', w: -.9, arms: [[4, 5], [6, 4]], lean: .5, l: .5 }); P('idle2', { act: 'front', w: -.8, arms: [[4, 6], [6, 5]], lean: .5, l: .5, b: -1 });
  P('wind', { act: 'back', w: -2.4, arms: [[-6, -4], [3, 5]], lean: -2, l: .7 }); P('hit', { act: 'front', w: .35, arms: [[8, 3], [-3, 6]], lean: 3, l: 1 });
  P('cast', { arms: [[6, -7], [7, -5]], eyes: 'closed', b: 1 }); P('hurt', { arms: [[-3, 5], [-1, 7]], lean: -3, l: .5, eyes: 'closed' });
  out.sit = drawChar(L, 'down', { dy: 3, eyes: 'closed' }); return out;
}
export const CHAR_AX = CX, CHAR_AY = FY;
