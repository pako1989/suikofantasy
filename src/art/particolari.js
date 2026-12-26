// I piccoli particolari a terra: ciuffi, fiori, sassi, muschio fra le pietre, pozzanghere, crepe, foglie.
// Si dipingono dentro il terreno quando si prepara, una volta sola: non pesano mentre si gioca, non fermano il passo e valgono in 2D, in 3D e nelle arene.
// Per aggiungerne uno: una funzione in DISEGNI e la sua riga in DOVE, con quanto è frequente.
import { T, hash2, noise, ramp } from '../util.js';
const FIORI = ['#f2e58c', '#ea94b2', '#f2f0fa', '#94a8f2', '#f0a05c'].map(c => ramp(c)), VERDE = ramp('#5c8f46'), VERDEF = ramp('#7a9a8c'), MUSCHIO = ramp('#5f7c48'), SASSO = ramp('#8f8a92'), FOGLIA = ['#c8743a', '#d8a040', '#a84a34'].map(c => ramp(c)), FERRO = ramp('#5a5866'), PAGLIA = ramp('#c2a45c');
const ell = (x, y, a, b) => x * x / (a * a) + y * y / (b * b);
// Ogni disegno riceve p(dx, dy, colore, luce, rilievo, bagliore), un generatore r() e il tema. Un colore nullo cambia solo la luce di quello che c'è sotto
const macchia = (p, a, b, k, irr = .35, s = 0) => { for (let y = -b - 2; y <= b + 2; y++) for (let x = -a - 2; x <= a + 2; x++) if (ell(x, y, a, b) < 1 - irr + noise(x / 4 + s, y / 3 + s) * irr * 2) p(x, y, null, k); };
const sasso = (p, x, y, a, b, r, c = SASSO) => { for (let i = -a - 1; i <= a + 1; i++) p(x + i + 1, y + b + 1, null, .62); for (let j = -b; j <= b; j++) for (let i = -a; i <= a; i++) if (ell(i, j, a + .4, b + .4) <= 1) p(x + i, y + j, c[j < -b * .3 ? 3 : j > b * .4 ? 1 : 2], 1, 3 - j); };
const DISEGNI = {
  ciuffo: (p, r, th) => { const V = th === 'bianca' ? VERDEF : VERDE, n = 6 + r() * 5 | 0; macchia(p, 8, 2, .9, .4, r() * 40); for (let i = 0; i < n; i++) { const x = (i / (n - 1) - .5) * 15, h = 3 + r() * 7, pie = (i / (n - 1) - .5) * 5 + r() - .5; for (let k = 0; k <= h; k++) p(Math.round(x + pie * k / h), 1 - k, V[k < h * .3 ? 2 : k < h * .75 ? 3 : 4], 1, 2); } },
  fiori: (p, r, th) => { const V = th === 'bianca' ? VERDEF : VERDE, C = FIORI[r() * FIORI.length | 0], n = 4 + r() * 4 | 0; macchia(p, 9, 6, .86, .35, r() * 40); for (let i = 0; i < n; i++) { const x = Math.round((r() - .5) * 17), y = Math.round((r() - .5) * 11); p(x, y + 2, V[1]); p(x, y + 3, V[1]); p(x - 1, y + 3, V[3]); p(x + 1, y + 2, V[3]); for (const [a, b] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) p(x + a, y + b, C[b < 0 ? 4 : 3], 1, 3); p(x, y, C === FIORI[0] ? FIORI[4][2] : FIORI[0][3], 1, 3); } },
  sassi: (p, r) => { const n = 2 + r() * 3 | 0; for (let i = 0; i < n; i++) sasso(p, Math.round((r() - .5) * 17), Math.round((r() - .5) * 11), i ? 1 + r() * 2 | 0 : 3, i ? 1 : 2, r); },
  foglie: (p, r) => { const n = 5 + r() * 5 | 0; for (let i = 0; i < n; i++) { const x = Math.round((r() - .5) * 20), y = Math.round((r() - .5) * 15), C = FOGLIA[r() * 3 | 0], v = r() < .5 ? 1 : -1; p(x + 1, y + 1, null, .75); p(x, y, C[3], 1, 1); p(x + v, y, C[2], 1, 1); p(x + v, y - 1, C[3], 1, 1); } },
  // Fra una pietra e l'altra: colora solo le fughe, e un alone leggero attorno
  muschio: (p, r) => { const s = r() * 40; for (let y = -9; y <= 9; y++) for (let x = -11; x <= 11; x++) { const e = ell(x, y, 11, 8) + (noise(x / 4 + s, y / 4) - .5) * .9; if (e < .8) p(x, y, MUSCHIO[hash2(x + s | 0, y) > .6 ? 3 : 2], 1, 1.5, 0, e < .12 ? 1.1 : .1); } },
  pozza: (p, r) => { const s = r() * 40, a = 9 + r() * 5, b = 4 + r() * 3; for (let y = -9; y <= 9; y++) for (let x = -15; x <= 15; x++) { const e = ell(x, y, a, b) + (noise(x / 5 + s, y / 4 + s) - .5) * .7; if (e < 1.12 && e >= .92) p(x, y, null, .72); else if (e < .92) { const l = noise((x + y * 1.4) / 7 + s, y / 5); p(x, y, l > .68 ? [136, 152, 176] : l > .52 ? [92, 100, 126] : [72, 76, 100], 1, -1); } } },
  crepa: (p, r) => { let x = -10, y = (r() - .5) * 8, d = r() - .5; while (x < 10) { p(Math.round(x), Math.round(y), null, .5, -1); p(Math.round(x), Math.round(y) + 1, null, 1.14); if (r() < .18) { let a = x, b = y; const v = r() < .5 ? -1 : 1; for (let i = 0; i < 5; i++) { a += .6; b += v * .8; p(Math.round(a), Math.round(b), null, .58, -1); } } d += (r() - .5) * .7; d = Math.max(-.9, Math.min(.9, d)); x += .8; y += d; } },
  tombino: p => { for (let y = -6; y <= 6; y++) for (let x = -8; x <= 8; x++) { const o = Math.abs(x) > 6 || Math.abs(y) > 4, f = !o && (x + 9) % 3 === 0; p(x, y, o ? FERRO[y < -4 ? 4 : 2] : f ? [16, 14, 24] : FERRO[1], 1, o ? 2 : 0); } },
  detriti: (p, r) => { macchia(p, 10, 5, .82, .4, r() * 40); const n = 5 + r() * 5 | 0; for (let i = 0; i < n; i++) sasso(p, Math.round((r() - .5) * 18), Math.round((r() - .5) * 9), r() * 2.4 | 0, r() * 1.6 | 0, r); },
  paglia: (p, r) => { for (let i = 0; i < 13; i++) { const x = (r() - .5) * 17, y = (r() - .5) * 10, a = r() * 3.14, l = 3 + r() * 4; for (let k = 0; k < l; k++) p(Math.round(x + Math.cos(a) * k), Math.round(y + Math.sin(a) * k * .6), PAGLIA[k > l - 2 ? 4 : 2], 1, 1); } },
  funghi: (p, r) => { const n = 2 + r() * 2 | 0; for (let i = 0; i < n; i++) { const x = Math.round((r() - .5) * 14), y = Math.round((r() - .5) * 8), g = r() < .5 ? 2 : 1; p(x + 1, y + 2, null, .6); p(x, y + 1, [238, 226, 204]); p(x, y + 2, [206, 190, 170]); for (let a = -g; a <= g; a++) { p(x + a, y, [168, 58, 46], 1, 3); if (Math.abs(a) < g) p(x + a, y - 1, [204, 84, 62], 1, 4); } p(x, y - 1, [246, 232, 214], 1, 4); } },
  schegge: (p, r) => { macchia(p, 7, 4, .8, .3, r() * 40); for (let i = 0; i < 4; i++) { const x = Math.round((r() - .5) * 11), y = Math.round((r() - .5) * 5), h = 2 + r() * 4 | 0; for (let k = 0; k <= h; k++) { p(x, y - k, [120, 206, 232], 1, 3, .5); if (k < h - 1) p(x + 1, y - k, [66, 124, 176], 1, 2, .3); } } },
  orme: (p, r) => { const v = r() < .5 ? 1 : -1; for (let i = 0; i < 4; i++) { const x = -9 + i * 6, y = v * (i - 1.5) * 3 + (i % 2 ? 2 : -2); for (const [a, b] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 0], [3, 1]]) p(x + a, y + b, null, a > 2 ? .84 : .74, -2); p(x, y + 2, null, 1.08); } },
  rametti: (p, r) => { for (let i = 0; i < 3; i++) { const x = (r() - .5) * 12, y = (r() - .5) * 8, a = r() * 6.28, l = 6 + r() * 5; for (let k = 0; k < l; k++) { const X = Math.round(x + Math.cos(a) * k), Y = Math.round(y + Math.sin(a) * k * .55); p(X, Y + 1, null, .8); p(X, Y, [96, 72, 62], 1, 2); if (k === (l / 2 | 0)) p(X + 1, Y - 1, [116, 88, 74], 1, 2); } } },
  olio: (p, r) => macchia(p, 9, 5, .7, .5, r() * 40),
};
// Terreno → elenco di [disegno, probabilità per casella, dove]. dove: 'muro' accanto a una parete, 'acqua' accanto all'acqua, 'orlo' dove il terreno cambia. temi: solo in quei luoghi
const ERBA = [['ciuffo', .085], ['fiori', .035], ['sassi', .015], ['foglie', .012], ['ciuffo', .2, 'muro'], ['funghi', .05, 'muro'], ['ciuffo', .16, 'acqua']], CITTA = [['muschio', .3, 'acqua'], ['pozza', .13, 'acqua'], ['muschio', .22, 'muro'], ['detriti', .06, 'muro'], ['foglie', .022], ['pozza', .014], ['crepa', .03], ['tombino', .007], ['muschio', .02]], TERRA = [['sassi', .05], ['ciuffo', .1, 'orlo'], ['foglie', .02], ['crepa', .02], ['detriti', .1, 'muro']];
const DOVE = {
  '.': ERBA, g: ERBA, ',': TERRA, s: [['sassi', .04], ['ciuffo', .06, 'orlo'], ['paglia', .02]], ':': [['muschio', .07], ['ciuffo', .1, 'orlo'], ['foglie', .02], ['crepa', .02], ['muschio', .25, 'muro']],
  m: CITTA, r: [['detriti', .22, 'muro'], ['crepa', .06], ['muschio', .07, 'muro'], ['paglia', .035, 0, 'cella'], ['pozza', .02, 0, 'cella'], ['sassi', .015], ['schegge', .05, 'muro', 'rovina']], q: [['crepa', .03]],
  f: [['sassi', .055], ['detriti', .25, 'muro'], ['crepa', .03], ['schegge', .07, 'muro', 'roccia'], ['pozza', .06, 'acqua'], ['ciuffo', .05, 'acqua']], n: [['orme', .02], ['rametti', .022], ['sassi', .025], ['ciuffo', .05, 'orlo']],
  v: [['crepa', .035], ['olio', .03], ['tombino', .012], ['detriti', .16, 'muro'], ['orme', .02], ['pozza', .008]],
};
export function particolari(rows, theme, { W, H, C, Z, E }) {
  if (theme === 'interno') return; const h = rows.length, w = rows[0].length, at = (x, y) => rows[y]?.[x] ?? '#', ACC = [[0, -1], [-1, 0], [1, 0], [0, 1]];
  for (let ty = 0; ty < h; ty++) for (let tx = 0; tx < w; tx++) {
    const c = at(tx, ty), L = DOVE[c]; if (!L) continue; const v = ACC.map(([a, b]) => at(tx + a, ty + b)), pos = { muro: v.slice(0, 3).includes('#'), acqua: v.includes('~'), orlo: v.some(q => q !== c && !'#~ b'.includes(q)) };
    let k = hash2(tx * 3 + 11, ty * 5 + 29), quale = null; for (const [d, prob, dove, tema] of L) { if (dove && !pos[dove] || tema && tema !== theme) continue; if ((k -= prob) < 0) { quale = d; break; } } if (!quale) continue;
    let n = 0; const r = () => hash2(tx * 7 + ty * 131 + n++ * 17, ty * 3 + n * 5), cx = tx * T + 8 + (r() * 8 | 0), cy = ty * T + 8 + (r() * 8 | 0);
    DISEGNI[quale]((dx, dy, col, luce = 1, z = 0, em = 0, parte = 1.1) => {
      const x = cx + dx, y = cy + dy; if (x < 0 || y < 0 || x >= W || y >= H || at(x / T | 0, y / T | 0) !== c) return; const i = y * W + x, j = i * 4; if (C[j + 3] < 255 || parte < 1 && Z[i] > parte) return;
      if (col) { for (let q = 0; q < 3; q++) C[j + q] = col[q] * luce; E[i] = em * 255; } else for (let q = 0; q < 3; q++) C[j + q] *= luce; if (z) Z[i] = z < 0 ? Z[i] + z : Math.max(Z[i], Z[i] * .4 + z);
    }, r, theme);
  }
}
