// Cuoce il terreno di una mappa in una sola immagine, con bordi organici e rilievo.
import { T, ramp, noise, fbm, hash2, clamp } from '../util.js';
import { particolari } from './particolari.js';
const STRUCT = new Set(['#', ' ', 'w', 'b', 'r', 'R', 'S', 'q', 'k', 'u']);
export const BLOCK = new Set(['#', ' ', '~', 'L', 'c']);
const THEMES = {
  roccia: { wall: ramp('#7d7078'), top: ramp('#3d3844') }, terra: { wall: ramp('#94745a'), top: ramp('#5a8a4c') }, forte: { wall: ramp('#98949f'), top: ramp('#7d7a88') }, rovina: { wall: ramp('#c2bdae'), top: ramp('#57606e') }, interno: { wall: ramp('#c9ad84'), top: ramp('#33262a') },
  neve: { wall: ramp('#7c8398'), top: ramp('#cfdcec') }, citta: { wall: ramp('#c9a58c'), top: ramp('#6a5a6e') }, cella: { wall: ramp('#7f7a86'), top: ramp('#2c2a36') },
  ferro: { wall: ramp('#6c6a78'), top: ramp('#3a3a46') }, marmo: { wall: ramp('#d8b8b4'), top: ramp('#5a4256') }, cielo: { wall: ramp('#8a5a40'), top: ramp('#9ab4d8') },
  avorio: { wall: ramp('#d8d0c4'), top: ramp('#8a8296'), pal: { ruin: '#d4cabc', stair: '#ece4d4', cave: '#a89cb0', dirt: '#c0b4a8' } }, bianca: { wall: ramp('#94745a'), top: ramp('#9aa898'), pal: { grass: '#a4b89c', dirt: '#c0b0a4' } },
  sabbia: { wall: ramp('#c49a62'), top: ramp('#d2b076'), pal: { sand: '#d8b67c', dirt: '#b48a54', grass: '#9c9a5c', plank: '#8a6a48' } },
  vetro: { wall: ramp('#5f7fa6'), top: ramp('#2c3f5e'), pal: { grass: '#5f9fae', dirt: '#7d8fae', cave: '#5d6f96', ruin: '#8fb0c8', stair: '#9cc0d8' } },
};
const PAL = { grass: ramp('#6c9a50'), dirt: ramp('#b08e64'), sand: ramp('#d6bf8c'), stone: ramp('#9a96a0'), cave: ramp('#6a6270'), ruin: ramp('#a9a89f'), wood: ramp('#a3744a'), plank: ramp('#96714c'), ash: ramp('#4e464c'), carpet: ramp('#9a3440'), stair: ramp('#a39fa8'), tile: ramp('#8f8a94'), snow: ramp('#b4c4dc'), ice: ramp('#7fb0cc'), sett: ramp('#9a918c'), cloud: ramp('#8ea8d0'), marb: ramp('#a8a2b4'), marbD: ramp('#6a5a78'), iron: ramp('#6e6c78') };
export function bakeTerrain(rows, theme = 'terra', tones = {}) {
  const h = rows.length, w = rows[0].length, W = w * T, H = h * T, C = new Uint8ClampedArray(W * H * 4), N = new Uint8ClampedArray(W * H * 4), Z = new Float32Array(W * H), E = new Uint8Array(W * H);
  const th = THEMES[theme], P = { ...PAL }; for (const k in th.pal) P[k] = ramp(th.pal[k]); for (const k in tones) P[k] = ramp(tones[k]);
  const at = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? '#' : rows[y][x]; const wallish = c => c === '#';
  // Caselle circondate da terreno uguale: il bordo irregolare non le tocca, si salta il calcolo
  const piena = rows.map((r, y) => [...r].map((c, x) => { for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const q = at(x + i, y + j); if (q !== c && !STRUCT.has(q)) return false; } return true; }));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, tx = x / T | 0, ty = y / T | 0, raw = at(tx, ty), fx = x % T, fy = y % T; let c = raw, edge = 0;
    if (!STRUCT.has(raw) && !piena[ty][tx]) { const jx = (noise(x / 11, y / 11) - .5) * 17, jy = (noise(x / 11 + 50, y / 11 + 9) - .5) * 17; const g = (X, Y) => { const q = at(Math.floor((X + jx) / T), Math.floor((Y + jy) / T)); return STRUCT.has(q) ? raw : q; }; c = g(x, y); if (g(x, y - 3) !== c) edge = 1; else if (g(x, y + 2) !== c) edge = 2; }
    let col, z = 0, k = 1, em = 0, a = 255; const n = fbm(x / 26, y / 26), hs = hash2(x, y);
    const q = (r, t) => r[t < .3 ? 1 : t < .62 ? 2 : t < .8 ? 3 : 4];
    if (c === '~' || c === 'L') { a = edge === 1 ? 190 : 0; if (edge === 2) { a = 235; col = P.sand[3]; } else col = P.dirt[0]; z = -2; }
    else if (c === '#') {
      const d = !wallish(at(tx, ty + 1)) && at(tx, ty + 1) !== ' ' ? 0 : !wallish(at(tx, ty + 2)) && at(tx, ty + 2) !== ' ' && wallish(at(tx, ty + 1)) ? 1 : -1;
      if (d >= 0 && ty + d + 1 < h) {
        const vy = (1 - d) * T + fy; const single = !wallish(at(tx, ty - 1 + d)) && d === 0; let t;
        if (['forte', 'rovina', 'citta', 'cella', 'ferro', 'marmo'].includes(theme)) { const rh = theme !== 'rovina' ? 8 : 12, bw = theme !== 'rovina' ? 16 : 24, row = vy / rh | 0, bx = (x + (row & 1) * bw / 2) % bw, by = vy % rh; const mort = bx < 1 || by < 1; const v = hash2((x + (row & 1) * bw / 2) / bw | 0, row + ty * 7); t = mort ? .1 : .38 + v * .32 + (by < 2 ? .15 : 0) + (hs - .5) * .1; z = mort ? 0 : 1.6; if (theme === 'rovina' && !mort && v > .86 && by > 5 && by < 8) { em = .8; col = ramp('#62e8d4')[2]; } }
        else if (theme === 'interno') { t = .55 + (hs - .5) * .06; z = 1; if (vy > 36) { col = P.wood[(x % 12) < 1 ? 0 : 1]; } else if (vy < 5 || (vy > 33 && vy < 37)) col = P.wood[2]; }
        else { const s = noise(x / 7, vy / 13 + tx) * .6 + noise(x / 3.2, vy / 4) * .4; t = s; z = s * 5; if (vy % 15 < 2 && s < .5) t -= .25; }
        if (!col) col = th.wall[t < .28 ? 0 : t < .48 ? 1 : t < .7 ? 2 : 3]; k = 1.05 - vy / 48 * .42; if ((single ? fy : vy) < 3) { col = theme === 'interno' ? th.wall[3] : th.top[3]; k = 1.05; z = 3; }
      } else { const t = theme === 'terra' ? n : .3 + n * .5; col = theme === 'terra' ? q(P.grass, n * .8 + hs * .25) : th.top[t < .5 ? 0 : t < .72 ? 1 : 2]; k = theme === 'terra' ? .8 : .62; z = n * 3; for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1]]) if (!wallish(at(tx + ox, ty + oy)) && at(tx + ox, ty + oy) !== ' ') { const e = ox < 0 ? fx : ox > 0 ? T - 1 - fx : fy; if (e < 3) { k = 1.05; z = 2; } } }
    } else if (c === ' ') { col = [6, 6, 10]; }
    else if (c === '.' || c === 'g') { const tuft = hash2(x, (y / 3 | 0)) > .93; let t = n * .82 + (hs - .5) * .16 + .02 + (tuft ? .2 : 0); col = q(P.grass, t); z = n * 6 + (tuft ? 1.5 : 0) + hs * .5; if (hash2(x >> 1, y >> 1) > (c === 'g' ? .955 : .9965)) { col = [[240, 230, 150], [235, 150, 180], [240, 240, 250], [150, 170, 245]][(hash2(x >> 3, y >> 3) * 4) | 0]; } if (edge === 2) k = .72; }
    else if (c === ',' || c === 's' || c === '^') { const r = c === ',' ? P.dirt : c === 's' ? P.sand : P.ash; let t = n * .8 + (hs - .5) * .2 + .08; if (hash2(x >> 1, y >> 1) > .985) { t += .3; z = 2; } col = q(r, t); z += n * 5 + hs * .4; if (edge === 1) k = .74; if (c === '^' && hash2(x, y) > .9975) { em = .9; col = [255, 120, 50]; } }
    else if (c === ':' ) { const wx = x + (noise(x / 9, y / 9) - .5) * 5, wy = y + (noise(x / 9 + 7, y / 9) - .5) * 5, row = wy / 10 | 0, ox = wx + (row & 1) * 8, cx = ox / 16 | 0, bx = ox % 16, by = wy % 10; const m = bx < 1.4 || by < 1.4; const v = hash2(cx, row); col = m ? P.stone[0] : q(P.stone, .2 + v * .45 + hs * .1 + (by < 3 ? .1 : 0)); z = m ? 0 : 2 + v; if (m) k = .85; if (edge === 1) k *= .75; }
    else if (c === 'n') { let t = .34 + n * .5 + (hs - .5) * .07; const rip = noise(x / 17 + y / 31, y / 6); if (rip > .68) t += .12; if (rip < .25) t -= .1; col = q(P.snow, t); z = n * 7 + rip * 2.2; if (hash2(x >> 1, y >> 1) > .9975) { em = .55; col = [255, 255, 255]; } if (edge === 2) k = .82; }
    else if (c === 'i') { const cr = Math.abs(noise(x / 13, y / 13) - .5), sh = noise((x + y) / 30, (x - y) / 9); col = cr < .012 ? [225, 242, 252] : q(P.ice, .3 + sh * .45); z = .4 + sh * .4; if (edge === 1) k = .74; if (sh > .74) k = 1.12; }
    else if (c === 'm') { const row = y / 8 | 0, ox = x + (row & 1) * 6, cx = ox / 12 | 0, bx = ox % 12, by = y % 8, m = bx < 1 || by < 1, v = hash2(cx, row); col = m ? P.sett[0] : q(P.sett, .26 + v * .4 + hs * .08); z = m ? 0 : 1.7 + v * .8; if (edge === 1) k = .78; }
    else if (c === 'c') { const a = fbm(x / 40, y / 22), b = noise(x / 9, y / 7) * .16; col = q(P.cloud, a * 1.1 + b); z = a * 16; if (a + b > .66) k = 1.12; }
    else if (c === 'k') { const v = hash2(tx, ty), on = (tx + ty) & 1, vein = Math.abs(noise(x / 10 + v * 30, y / 10) - .5) < .022, m = fx < 1 || fy < 1; col = m ? P.marbD[0] : q(on ? P.marb : P.marbD, .34 + n * .3 + (vein ? .24 : 0)); z = m ? 0 : .8; if ((fx + fy) % 24 < 2 && !m) k = 1.08; }
    else if (c === 'v') { const row = y / 10 | 0, ox = x + (row & 1) * 8, cx = ox / 16 | 0, bx = ox % 16, by = y % 10, m = bx < 1.3 || by < 1.3, v = hash2(cx, row), s = noise(x / 13, y / 9); if (s + n * .3 > .72) { col = q(P.snow, .3 + n * .4); z = 2.6; } else { col = m ? P.iron[0] : q(P.iron, .24 + v * .42 + hs * .08); z = m ? 0 : 1.6 + v * .7; } if (edge === 1) k = .78; }
    else if (c === 'f') { const t = n * .75 + (hs - .5) * .2 + noise(x / 5, y / 5) * .18; col = q(P.cave, t); z = n * 9 + noise(x / 5, y / 5) * 3; if (hash2(x >> 1, y >> 1) > .99) { k = 1.25; } }
    else if (c === 'r' || c === 'q') { const s = 24, bx = x % s, by = y % s, m = bx < 1 || by < 1, v = hash2(tx, ty), crack = Math.abs(noise(x / 9 + v * 40, y / 9) - .5) < .02 && v > .55; col = m || crack ? P.ruin[0] : q(P.ruin, .28 + v * .22 + n * .22 + (hs - .5) * .08); z = m || crack ? 0 : 1.6 + (v > .8 ? .8 : 0); if (c === 'q' && (Math.abs(bx - 12) < 1 || Math.abs(by - 12) < 1)) { em = .8; col = [98, 232, 212]; } if (v > .82 && Math.max(Math.abs(bx - 12), Math.abs(by - 12)) === 7) col = P.ruin[1]; }
    else if (c === 'w') { const row = y / 8 | 0, m = y % 8 < 1, v = hash2(row, (x + row * 37) / 40 | 0), j = (x + row * 37) % 40 < 1; col = m || j ? P.wood[0] : q(P.wood, .3 + v * .3 + noise(x / 14, y / 1.6) * .22); z = m || j ? 0 : 1.2; }
    else if (c === 'b') { const col0 = x / 6 | 0, m = x % 6 < 1, v = hash2(col0, ty); const rail = (!'b'.includes(at(tx, ty - 1)) && fy < 4) || (!'b'.includes(at(tx, ty + 1)) && fy > 19); col = rail ? P.plank[3] : m ? P.plank[0] : q(P.plank, .3 + v * .3 + noise(x / 2, y / 12) * .2); z = rail ? 3 : m ? 0 : 1.2; if (rail && x % 12 < 3) k = .8; }
    else if (c === 'R') { const L = at(tx - 1, ty) !== 'R' && fx < 3, Rr = at(tx + 1, ty) !== 'R' && fx > 20, U = at(tx, ty - 1) !== 'R' && fy < 3, D = at(tx, ty + 1) !== 'R' && fy > 20; col = L || Rr || U || D ? [214, 172, 84] : q(P.carpet, .35 + ((x + y) % 8 < 2 ? .12 : 0) + hs * .1); z = .5; }
    // Binari: due file di caselle 'u', una sopra l'altra; traversine e due rotaie sulla neve battuta
    else if (c === 'u') { const su = at(tx, ty - 1) !== 'u', gy = su ? fy : fy + T, tr = x % 16 < 7 && gy > 5 && gy < 43, ro = Math.abs(gy - 13) < 2 || Math.abs(gy - 35) < 2; if (ro) { col = gy === 12 || gy === 34 ? [206, 214, 230] : [104, 104, 122]; z = 4; k = 1.05; } else if (tr) { col = P.plank[hash2(x / 16 | 0, 3) > .5 ? 0 : 1]; z = 2; if (n + noise(x / 7, y / 5) * .5 > .82) col = P.snow[2]; } else { const t = .22 + n * .5 + (hs - .5) * .16; col = q(P.snow, t); z = n * 4; k = .93; } }
    else if (c === 'S') { const s = fy % 8; col = P.stair[s < 1 ? 4 : s < 5 ? 2 : 1]; z = s < 1 ? 2 : 0; k = 1 - fy / T * .12; }
    if (!wallish(c) && c !== ' ') { if (wallish(at(tx, ty - 1)) && fy < 11) k *= .58 + fy / 11 * .42; if (wallish(at(tx - 1, ty)) && fx < 6) k *= .74 + fx / 6 * .26; if (wallish(at(tx + 1, ty)) && fx > 17) k *= .74 + (T - fx) / 7 * .26; }
    C[i * 4] = col[0] * k; C[i * 4 + 1] = col[1] * k; C[i * 4 + 2] = col[2] * k; C[i * 4 + 3] = a; Z[i] = z; E[i] = em * 255;
  }
  particolari(rows, theme, { W, H, C, Z, E });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, zx = Z[i] - Z[i + (x < W - 1 ? 1 : 0)], zy = Z[i] - Z[i + (y < H - 1 ? W : 0)]; let nx = clamp(-(-zx) * .26, -.8, .8), ny = clamp(zy * .26, -.8, .8); const wall = rows[y / T | 0][x / T | 0] === '#'; if (wall) { ny += .32; } N[i * 4] = 128 + nx * 120; N[i * 4 + 1] = 128 + clamp(ny, -1, 1) * 120; N[i * 4 + 2] = E[i]; N[i * 4 + 3] = C[i * 4 + 3]; }
  // alpha premoltiplicato gestito nello shader: qui i pixel d'acqua restano trasparenti
  return { w, h, W, H, C, N };
}
