// Le stagioni della Rocca (src/data/stagioni.js). Nomi in W.
//   ghiaccioW la cascata mezza gelata · cespuglioW cespuglio con la neve · pupazzoW il pupazzo di neve · bucaneveW i primi fiori nel cerchio di sassi · seccoW, fioritoW l'albero spoglio senza neve, e con le gemme
import { PROPS, FOOT, mk } from './props.js';
const N = '#e6eefa', A = '#a8cdea', B = '#7fb0cc', G = '#827d8a';
const spoglio = (c, n) => mk(56, 74, p => { const t = '#5a4a44', L = [[28, 44, 12, 24], [28, 40, 42, 18], [28, 36, 26, 8], [16, 29, 6, 26], [38, 25, 50, 22]]; p.cap(28, 40, 28, 68, 4, t, { r2: 5.4, tex: .4 }); for (const [a, b, x, y] of L) p.cap(a, b, x, y, 2.4, t, { r2: .8 }); for (let i = 0; i < n; i++) { const [a, b, x, y] = L[i % 5], k = .45 + (i * 7 % 11) / 19; p.ell(a + (x - a) * k + (i * 5 % 7 - 3) * 1.2, b + (y - b) * k + (i * 3 % 7 - 4) * 1.1, 2.1, 1.7, c, { bulge: .5 }); } }, 70);
Object.assign(PROPS, {
  seccoW: () => spoglio('#8a7a5a', 6), fioritoW: () => spoglio('#8fc06a', 40),
  ghiaccioW: () => mk(76, 120, p => {
    for (const [x, l, r, c] of [[6, 104, 5, A], [14, 84, 5, N], [22, 58, 4, A], [30, 34, 3.4, N], [46, 30, 3.4, A], [54, 62, 4, N], [62, 92, 5, A], [70, 106, 4.6, N]]) { p.cap(x, 3, x + (x < 38 ? 1 : -1), l, r, c, { r2: .8, em: .12, tex: .25 }); p.cap(x - 1.2, 6, x - 1, l * .7, 1, '#ffffff', { r2: .5, em: .25 }); }
    for (const [x, y, a, b] of [[10, 111, 11, 6], [26, 114, 9, 4], [52, 114, 9, 4], [66, 111, 11, 6]]) p.ell(x, y, a, b, N, { tex: .2, bulge: .6 }); p.ell(38, 116, 12, 2.4, B, { em: .15 });
  }, 117, 20),
  cespuglioW: () => mk(38, 28, p => { for (const [x, y, r] of [[11, 17, 9], [26, 17, 9], [19, 12, 10]]) p.ell(x, y, r, r * .85, '#4a7a58', { tex: .6 }); for (const [x, y, a] of [[11, 11.5, 7], [26, 11.5, 7], [19, 6, 7.6]]) p.ell(x, y, a, 3.6, N, { bulge: .6 }); }),
  pupazzoW: () => mk(34, 52, p => { p.ell(17, 41, 12, 9.6, N, { bulge: .7 }); p.ell(17, 27, 9, 8, '#eef4fc', { bulge: .7 }); p.cap(8, 27, 1, 19, 1.1, '#5a4030'); p.cap(26, 27, 31, 15, 1.1, '#5a4030'); p.cap(31, 15, 27, 11, .9, '#5a4030'); p.ell(17, 15.6, 6.8, 6.4, '#f4f8ff', { bulge: .7 }); p.rect(10, 20, 14, 3, '#c8483f'); p.rect(20, 22, 3, 8, '#c8483f'); p.rect(9.6, 7.6, 15, 3, '#3a4a6e'); p.rect(11.6, 3, 11, 5, '#465a84', { bulge: .4 }); p.rect(15.6, 4.4, 3, 2.6, '#e8d08a'); p.dot(14.4, 14.6, '#2a2426'); p.dot(19.6, 14.6, '#2a2426'); p.cap(17, 17, 22, 18, 1.2, '#e07a3a', { r2: .4 }); for (const y of [25, 29]) p.dot(16.6, y, '#4a4652'); }, 50, 12),
  bucaneveW: () => mk(40, 26, p => { for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; p.ell(20 + Math.cos(a) * 16, 17 + Math.sin(a) * 6.4, 2.6, 2, G, { bulge: .6 }); } for (const [x, y] of [[14, 17], [20, 19], [26, 16.6]]) { p.cap(x, y, x, y - 8, .9, '#5a9450'); p.cap(x, y - 8, x + 2.4, y - 8.6, .8, '#5a9450'); p.ell(x + 3, y - 6, 1.9, 2.6, '#f8faff', { em: .2 }); p.cap(x - 2.6, y - 4, x, y, .8, '#6aa85a'); } }, 24),
});
Object.assign(FOOT, { ghiaccioW: [0, 0], bucaneveW: [0, 0] });
