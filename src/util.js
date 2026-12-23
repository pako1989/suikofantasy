// Funzioni di base condivise: numeri casuali, rumore, colori, attese.
export const TAU = Math.PI * 2;
export const T = 24; // lato di una casella in pixel d'arte
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };

export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  const f = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.range = (a, b) => a + f() * (b - a);
  f.int = (a, b) => Math.floor(a + f() * (b - a + 1));
  f.pick = a => a[Math.floor(f() * a.length)];
  return f;
}
export const hashStr = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };

const h2 = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
export const hash2 = h2;
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  const a = h2(xi, yi), b = h2(xi + 1, yi), c = h2(xi, yi + 1), d = h2(xi + 1, yi + 1);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}
export const fbm = (x, y) => noise(x, y) * .57 + noise(x * 2.1 + 9, y * 2.1 + 4) * .29 + noise(x * 4.3 + 2, y * 4.3 + 7) * .14;

export const hex = c => { c = c.replace('#', ''); return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; };
export function rgb2hsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m;
  if (!d) return [0, 0, l];
  const s = l > .5 ? d / (2 - M - m) : d / (M + m);
  const h = M === r ? (g - b) / d + (g < b ? 6 : 0) : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}
export function hsl2rgb([h, s, l]) {
  h = (h % 1 + 1) % 1; if (!s) return [l * 255, l * 255, l * 255];
  const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = t => { t = (t % 1 + 1) % 1; return 255 * (t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p); };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)];
}
// Rampa di 5 toni: le ombre virano verso il blu, le luci verso il giallo.
const rampCache = new Map();
export function ramp(c) {
  if (Array.isArray(c)) return c;
  let r = rampCache.get(c); if (r) return r;
  const [h, s, l] = rgb2hsl(hex(c));
  const toward = (a, b, t) => { let d = ((b - a) % 1 + 1.5) % 1 - .5; return a + d * t; };
  r = [-.62, -.36, 0, .24, .5].map(k => {
    const nh = toward(h, k < 0 ? .7 : .14, Math.abs(k) * (s < .08 ? .9 : .22));
    const nl = k < 0 ? l * (1 + k * .95) : l + (1 - l) * k * .62;
    return hsl2rgb([nh, clamp(s * (k < 0 ? (l > .62 ? .62 : .95) : 1 - k * .25) + (s < .08 && k < 0 ? .1 : 0)), clamp(nl)]).map(v => Math.round(v));
  });
  rampCache.set(c, r); return r;
}
export const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
export const wait = ms => new Promise(r => setTimeout(r, ms));
