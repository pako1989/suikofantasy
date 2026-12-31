// Arredi di «Un Vohl a tavola». Hanno tutti un nome che finisce in Vt.
//   tavolaVt (4x2) la tavola apparecchiata · sediaVt · sediaMVt quella della madre, col cuscino · ritrattoVt (0) · chiodoVt (0) il ritratto di Kasimir · vetroVt (0) la finestra · pianoVt (3x1) · cartaVt (0) la carta con gli spilli · stivaliVt · ordineVt (2x1) la scrivania · cestoVt il cestino col telegramma · tortaVt (2x1)
//   casaVt (10x3) la casa dalle ventidue finestre, casa2Vt con due luci · siepeVt · portaVt (0)
import { PROPS, FOOT, LIGHTS, mk } from './props.js';
const L = '#6a4636', S = '#3e2a24', P = '#efe6d0', G = '#8a90a0', N = '#1c1a22', O = '#c9a44e', R = '#7a2432', B = '#f4f2ec';
const mobile = f => () => mk(38, 34, p => { p.rect(3, 16, 4, 16, S); p.rect(31, 16, 4, 16, S); p.rect(1, 12, 36, 7, L, { bulge: .4, tex: .5 }); f(p); });
const quadro = (c, h) => () => mk(24, 32, p => { p.rect(1, 1, 22, 30, O, { bulge: .3 }); p.rect(4, 4, 16, 24, '#2c2430'); p.rect(8, 15, 8, 13, c, { bulge: .3 }); p.ell(12, 11, 3.4, 4, '#eccab0'); p.poly([[8.4, 10], [9, 6], [15, 6], [15.6, 10], [12, 8]], h); });
const vetro = c => () => mk(26, 34, p => { p.rect(1, 1, 24, 32, S, { bulge: .3 }); p.rect(4, 4, 18, 26, c); p.rect(12, 4, 2, 26, S); p.rect(4, 15, 18, 2, S); });
const sedia = c => () => mk(20, 34, p => { p.rect(3, 1, 14, 16, S, { bulge: .3 }); p.rect(6, 4, 8, 10, c); p.rect(2, 17, 16, 5, c, { bulge: .4 }); p.rect(3, 22, 3, 11, S); p.rect(14, 22, 3, 11, S); });
const casa = n => () => mk(164, 116, p => { p.rect(4, 30, 156, 85, '#8a7f86', { bulge: .1, tex: .4 }); p.poly([[0, 33], [14, 6], [150, 6], [164, 33]], '#4a4454', { bulge: .3, tex: .6 }); p.poly([[10, 14], [14, 6], [150, 6], [154, 14]], B); for (let j = 0; j < 2; j++) for (let i = 0; i < 11; i++) if (!(j && (i === 5))) { const x = 11 + i * 13.4, y = 40 + j * 34; p.rect(x, y, 9, 18, S); p.rect(x + 1.4, y + 1.4, 6.2, 15, j === 0 && (i === 7 || (n > 1 && i === 2)) ? '#ffd88a' : '#2a3654'); } p.rect(72, 76, 20, 39, S); p.rect(75, 79, 14, 36, R, { tex: .5 }); p.ell(86, 98, 1.6, 1.6, O); p.rect(66, 110, 32, 6, '#a8a2ac'); });
Object.assign(PROPS, {
  tavolaVt: () => mk(76, 44, p => { for (const x of [5, 67]) p.rect(x, 26, 4, 17, S); p.rect(1, 11, 74, 18, B, { bulge: .2 }); p.rect(1, 27, 74, 5, '#d4cfc4'); for (const [x, y] of [[10, 20], [27, 15], [48, 15], [66, 20]]) { p.ell(x, y, 5, 2.8, '#d8dce6', { bulge: .5 }); p.ell(x, y, 3, 1.6, B); } p.rect(36, 6, 4, 12, O); p.rect(37, 1, 2, 6, P); p.ell(38, 19, 5, 2, O, { bulge: .6 }); }),
  sediaVt: sedia(R), sediaMVt: sedia('#7a8fb8'),
  ritrattoVt: quadro('#6a2430', '#8a7a6a'), ritrattoBVt: quadro('#34405a', '#c8b88a'), chiodoVt: quadro('#8f2f3a', '#d9c37e'),
  vetroVt: vetro('#2a3654'),
  pianoVt: () => mk(58, 48, p => { p.rect(2, 2, 54, 44, '#2e2028', { bulge: .3, tex: .4 }); p.rect(5, 5, 48, 14, '#3e2c36'); p.rect(1, 23, 56, 8, '#4a3440', { bulge: .5 }); p.ell(29, 27, 1.6, 1.6, O); p.rect(8, 31, 4, 15, S); p.rect(46, 31, 4, 15, S); p.rect(26, 10, 6, 1.4, O); }),
  cartaVt: () => mk(56, 38, p => { p.rect(1, 1, 54, 36, S, { bulge: .3 }); p.rect(4, 4, 48, 30, '#e0d2ae'); p.poly([[8, 28], [18, 9], [24, 17], [32, 7], [46, 28]], '#c0ac84'); p.poly([[10, 31], [26, 26], [48, 31]], '#a8b890'); for (let i = 0; i < 24; i++) p.rect(14 + i % 8 * 3.6, 26 + (i / 8 | 0) * 2.4, 1.4, 1.4, '#c8302c'); }),
  stivaliVt: () => mk(24, 24, p => { for (const x of [3, 13]) { p.rect(x, 2, 6, 17, N, { bulge: .8 }); p.ell(x + 5, 19, 5, 3, N, { bulge: .8 }); p.rect(x, 13, 6, 2, G); } p.ell(9, 22, 6, 1.6, '#b8c8dc'); p.ell(19, 22, 4, 1.4, '#b8c8dc'); }),
  ordineVt: mobile(p => { p.poly([[10, 7], [25, 6], [26, 17], [11, 18]], P); for (let i = 0; i < 3; i++) p.rect(13, 8.6 + i * 2.6, 10, 1, G); p.ell(22, 16, 2, 1.6, R); p.rect(29, 7, 2, 7, N); p.poly([[29, 7], [33, 1], [31, 8]], B); }),
  cestoVt: () => mk(20, 22, p => { p.poly([[2, 6], [18, 6], [15, 21], [5, 21]], '#a8824e', { bulge: .5, tex: .8 }); p.poly([[6, 7], [8, 1], [15, 2], [14, 8]], P); p.rect(9, 3.4, 4, 1, G); }),
  tortaVt: mobile(p => { p.ell(19, 14, 11, 4, '#d8dce6'); p.ell(19, 11, 9, 4.4, '#c88a44', { bulge: .7, tex: .6 }); p.poly([[19, 11], [28, 10], [26, 14]], '#e8c884'); p.rect(4, 14, 7, 4, P); }),
  siepeVt: () => mk(30, 28, p => { p.ell(15, 18, 14, 10, '#3e5a44', { bulge: .6, tex: .9 }); p.ell(8, 11, 7, 6, '#4a6a50', { bulge: .6, tex: .9 }); p.ell(21, 9, 7, 6, '#446248', { bulge: .6, tex: .9 }); p.ell(15, 8, 12, 4, B, { bulge: .5 }); }),
  casaVt: casa(1), casa2Vt: casa(2),
});
Object.assign(FOOT, { tavolaVt: [4, 2], sediaVt: [1, 1], sediaMVt: [1, 1], ritrattoVt: [0, 0], ritrattoBVt: [0, 0], chiodoVt: [0, 0], vetroVt: [0, 0], pianoVt: [3, 1], cartaVt: [0, 0], stivaliVt: [1, 1], ordineVt: [2, 1], cestoVt: [1, 1], tortaVt: [2, 1], siepeVt: [2, 1], casaVt: [10, 3], casa2Vt: [10, 3] });
Object.assign(LIGHTS, { tavolaVt: [[1, .82, .5], 100, 1, 34] });
