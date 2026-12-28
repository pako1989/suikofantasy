// Arredi di «Il conto, per favore». Hanno tutti un nome che finisce in Bu.
//   tavoloBu, stortoBu (2x1) · muroBu (2x1) il conto dei piatti rotti, a parete · barattoloBu (1x1) · davanzaleBu (2x1) la pentola sulla medaglia · vasoBu (1x1) · scarpinaBu (1x1) · sediaBu (1x1) la sedia sulla strada
//   letteraBu (1x1) · panniBu (3x1) la vicina e il bucato · giaccaBu (2x1) · borsaBu (1x1) · paloBu (1x1) · uscioBu (2x1) lo zerbino
import { PROPS, FOOT, mk } from './props.js';
const L = '#9a6a42', S = '#5a3c28', W = '#f0e8d8', O = '#d8a83a', R = '#a8483a', K = '#3a3444';
const gambe = (p, h) => { for (const [x, y] of h) p.cap(x, y, x, y + 14, 2, S); };
Object.assign(PROPS, {
  tavoloBu: () => mk(56, 40, p => { gambe(p, [[7, 20], [49, 20]]); p.rect(2, 8, 52, 14, L, { bulge: .4, tex: .4 }); p.ell(18, 13, 6, 3, W, { bulge: .4 }); p.ell(38, 15, 6, 3, W, { bulge: .4 }); p.ell(28, 11, 3, 3, O, { em: .3 }); }),
  stortoBu: () => mk(56, 42, p => { gambe(p, [[7, 24], [49, 17]]); p.poly([[2, 15], [54, 5], [54, 18], [2, 28]], '#b07a4a', { bulge: .4, tex: .5 }); p.ell(20, 17, 6, 3, W, { bulge: .4 }); p.ell(39, 13, 3, 3, O, { em: .3 }); }),
  muroBu: () => mk(56, 44, p => { p.rect(2, 4, 52, 34, '#2e3a36', { bulge: .3 }); p.rect(2, 36, 52, 4, S); for (let i = 0; i < 9; i++) p.cap(9 + i * 4 + (i > 4 ? 3 : 0), 12, 9 + i * 4 + (i > 4 ? 3 : 0), 22, .8, W); p.cap(7, 21, 27, 12, .8, W); }),
  barattoloBu: () => mk(26, 32, p => { p.rect(3, 8, 20, 22, '#c8d4d8', { bulge: .7 }); p.rect(5, 14, 16, 14, W, { tex: .4 }); p.rect(4, 4, 18, 6, S, { bulge: .5 }); p.poly([[8, 12], [15, 10], [17, 18], [10, 20]], O); }),
  davanzaleBu: () => mk(56, 40, p => { p.rect(1, 24, 54, 12, '#b8aa94', { bulge: .4, tex: .5 }); p.ell(28, 24, 13, 4, O, { bulge: .4 }); p.ell(28, 15, 14, 9, K, { bulge: .9 }); p.cap(10, 13, 46, 13, 2, '#5a5464'); p.ell(28, 9, 9, 3, '#6a6474', { bulge: .5 }); }),
  vasoBu: () => mk(28, 40, p => { p.rect(1, 28, 26, 9, S, { bulge: .4 }); p.ell(14, 19, 9, 11, '#6a9aa8', { bulge: .8 }); p.rect(8, 16, 12, 6, W); for (const x of [8, 13, 18]) p.rect(x, 3, 4, 9, W, { bulge: .3 }); }),
  scarpinaBu: () => mk(24, 40, p => { p.rect(8, 2, 8, 36, S, { tex: .5 }); p.cap(12, 7, 12, 15, .8, W); p.ell(12, 20, 6, 4, R, { bulge: .7 }); p.ell(17, 21, 3, 3, '#241a18'); }),
  sediaBu: () => mk(26, 38, p => { p.cap(5, 35, 5, 4, 1.6, L); p.cap(21, 35, 21, 4, 1.6, L); p.rect(4, 6, 18, 9, L, { bulge: .3 }); p.rect(3, 20, 20, 7, '#d8b868', { tex: .8, bulge: .5 }); }),
  letteraBu: () => mk(30, 30, p => { p.cap(6, 27, 6, 14, 1.5, S); p.cap(24, 27, 24, 14, 1.5, S); p.rect(2, 9, 26, 8, L, { bulge: .4 }); p.poly([[7, 9], [21, 8], [23, 14], [8, 15]], W); p.ell(18, 10, 4, 3, '#8a8a90', { bulge: .8 }); }),
  panniBu: () => mk(86, 54, p => { p.cap(4, 52, 4, 6, 2, S); p.cap(82, 52, 82, 6, 2, S); p.cap(4, 10, 82, 10, .8, W); for (const [x, w, h, c] of [[10, 18, 26, W], [32, 14, 20, '#8aa0c0'], [50, 26, 24, '#e0b8a0']]) p.rect(x, 10, w, h, c, { bulge: .3, tex: .2 }); }),
  giaccaBu: () => mk(58, 56, p => { p.cap(4, 54, 4, 6, 2, S); p.cap(54, 54, 54, 6, 2, S); p.cap(4, 9, 54, 9, .8, W); p.poly([[18, 10], [40, 10], [50, 26], [43, 29], [39, 21], [39, 44], [19, 44], [19, 21], [15, 29], [8, 26]], '#7a4434', { bulge: .5, tex: .4 }); p.cap(29, 11, 29, 43, 1, O); p.ell(23, 19, 3, 3, O, { bulge: .5 }); }),
  borsaBu: () => mk(32, 28, p => { p.ell(16, 18, 14, 9, '#6a5a3a', { bulge: .8, tex: .4 }); p.cap(8, 11, 24, 11, 1.5, S); p.poly([[19, 6], [27, 4], [28, 14], [21, 15]], W); }),
  paloBu: () => mk(26, 60, p => { p.rect(8, 3, 11, 54, L, { bulge: .7, tex: .7 }); p.rect(7, 26, 13, 8, '#d8b080', { tex: 1 }); p.rect(9, 28, 9, 4, S, { tex: .8 }); }),
  uscioBu: () => mk(44, 18, p => { p.rect(3, 4, 38, 11, '#8a6a4a', { tex: .9 }); p.rect(6, 7, 32, 5, '#a88a5a', { tex: .8 }); }),
});
Object.assign(FOOT, { tavoloBu: [2, 1], stortoBu: [2, 1], muroBu: [2, 1], barattoloBu: [1, 1], davanzaleBu: [2, 1], vasoBu: [1, 1], scarpinaBu: [1, 1], sediaBu: [1, 1], letteraBu: [1, 1], panniBu: [3, 1], giaccaBu: [2, 1], borsaBu: [1, 1], paloBu: [1, 1], uscioBu: [2, 1] });
