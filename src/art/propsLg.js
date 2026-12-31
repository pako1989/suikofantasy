// Arredi dei racconti al falò (src/data/leggende.js). Hanno tutti un nome che finisce in Lg.
//   balenaLg (10x3) la balena grande come una nave · balenonaLg (15x5) quella grande come una città · fuocoLg un fuoco piccolo · ossoLg un osso · fagottoLg qualcuno in fasce · orataLg (2x1) la cassa d'oro · portaLg (2x1) la porta col cartello · paniLg (2x1) i pani in fila
import { PROPS, FOOT, LIGHTS, mk } from './props.js';
const B = '#5a7a9c', C = '#d8e4ee', S = '#3c5676', O = '#e6bc58', L = '#7a5236', N = '#4a3226', P = '#efe6d0';
// Il corpo della balena: schiena, pancia chiara a righe, pinna, coda e un occhio solo, quello da questa parte
const corpo = (p, w, h, y) => {
  p.poly([[w * .84, y + h * .42], [w * .9, y + h * .1], [w * .985, y - h * .06], [w * .95, y + h * .2], [w * .995, y + h * .46], [w * .9, y + h * .44]], S, { bulge: .6 });
  p.ell(w * .46, y + h * .5, w * .45, h * .46, B, { bulge: 1 }); p.ell(w * .36, y + h * .72, w * .33, h * .22, C, { bulge: .6 }); for (let i = 0; i < 9; i++) p.rect(w * (.1 + i * .055), y + h * .68, 1.2, h * .2, '#a9bccf');
  p.poly([[w * .42, y + h * .66], [w * .54, y + h * .7], [w * .5, y + h * 1.02], [w * .43, y + h * .92]], S, { bulge: .6 });
  p.ell(w * .16, y + h * .46, h * .062, h * .062, '#f6f2e4'); p.ell(w * .158, y + h * .47, h * .042, h * .046, '#1c2434'); p.ell(w * .15, y + h * .445, h * .014, h * .014, '#ffffff'); p.rect(w * .03, y + h * .6, w * .2, 1.4, S);
};
Object.assign(PROPS, {
  balenaLg: () => mk(168, 70, p => corpo(p, 168, 64, 4)),
  balenonaLg: () => mk(250, 132, p => { corpo(p, 250, 96, 34); for (const [x, y, h, c] of [[70, 32, 14, '#c86a4a'], [86, 28, 18, '#d8a05a'], [104, 26, 22, '#b85a5a'], [124, 26, 16, '#c86a4a'], [140, 28, 20, '#d8a05a']]) { p.rect(x, y - h + 12, 12, h, P, { bulge: .2 }); p.poly([[x - 2, y - h + 12], [x + 6, y - h + 4], [x + 14, y - h + 12]], c); p.rect(x + 4, y - h + 17, 3, 4, O); } for (const x of [64, 100, 120, 156]) { p.rect(x, 22, 1.4, 16, N); p.ell(x + .7, 21, 2.4, 2.4, '#ffe08a'); } }),
  fuocoLg: () => mk(24, 24, p => { p.rect(3, 18, 18, 3.4, N, { bulge: .6 }); p.rect(7, 16, 10, 3, L, { bulge: .6 }); p.poly([[6, 18], [9, 7], [12, 12], [14, 3], [18, 18]], '#ff9a3c'); p.poly([[9, 18], [12, 10], [15, 18]], '#ffe08a'); }),
  ossoLg: () => mk(20, 12, p => { p.rect(4, 5, 12, 3, P, { bulge: .6 }); for (const [x, y] of [[4, 4], [4, 8], [16, 4], [16, 8]]) p.ell(x, y, 2.2, 2, P, { bulge: .8 }); }),
  fagottoLg: () => mk(22, 18, p => { p.ell(11, 11, 9, 6, '#b08a5a', { bulge: .9 }); p.ell(6, 8.6, 3.6, 3.4, '#e8bc9a', { bulge: .8 }); p.ell(5.4, 6.4, 3.6, 2, '#5a3a2a'); }),
  orataLg: () => mk(38, 32, p => { p.rect(2, 13, 34, 17, L, { bulge: .3, tex: .6 }); p.rect(2, 13, 34, 3, N); p.rect(17, 18, 4, 6, O); for (let i = 0; i < 9; i++) p.ell(6 + i * 3.4, 11 - (i * 5 % 4), 3, 2, O, { bulge: .7 }); }),
  portaLg: () => mk(40, 54, p => { p.rect(5, 6, 30, 46, N, { bulge: .2 }); p.rect(8, 9, 24, 43, L, { bulge: .3, tex: .7 }); p.rect(19.4, 9, 1.2, 43, N); p.ell(28, 32, 1.8, 1.8, O); p.rect(10, 15, 20, 11, P); for (let i = 0; i < 3; i++) p.rect(12, 17 + i * 3, 16 - i * 4, 1, '#5a4a3a'); }),
  paniLg: () => mk(38, 26, p => { p.rect(2, 14, 34, 5, L, { bulge: .3 }); p.rect(4, 19, 3, 6, N); p.rect(31, 19, 3, 6, N); for (let i = 0; i < 4; i++) { p.ell(7 + i * 8, 11, 4.4, 3.4, '#c88a48', { bulge: .9 }); p.rect(5 + i * 8, 9.6, 4, 1, '#e8bc80'); } }),
});
Object.assign(FOOT, { balenaLg: [0, 0], balenonaLg: [0, 0], fuocoLg: [1, 1], ossoLg: [0, 0], fagottoLg: [1, 1], orataLg: [2, 1], portaLg: [2, 1], paniLg: [2, 1] });
Object.assign(LIGHTS, { fuocoLg: [[1, .62, .3], 110, 1.1, 8], balenonaLg: [[1, .85, .5], 120, .8, 90] });
