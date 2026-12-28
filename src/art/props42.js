// Arredi di «Dove finiscono i passi». Hanno un nome che finisce in Rn.
//   giaciglioRn (2x1) il posto vuoto · ossoRn (1x1) · ceppoRn (2x1) · piste0Rn (2x1) l'inizio di una pista · ramoRn (1x1) · stivaliRn (3x1) la fila ad asciugare · slittaRn (1x1)
//   luceRn (2x1) le torce lontane · calzaRn (1x1) il rovo · ventoRn (2x1) · rocciaTRn (4x2) la tana da fuori · foglieRn (3x1) la tana da dentro · madiaRn (2x1) · stufaRn (1x1)
import { PROPS, FOOT, mk } from './props.js';
const L = '#8a6242', S = '#523a2a', G = '#8a90a0', B = '#e8f0fa', O = '#7f97b8', P = '#8d8a96', K = '#33303c', V = '#3f6a52', R = '#b83a34', F = '#ffa23c';
const zampa = (p, x, y, r = 1) => { p.ell(x, y, 3 * r, 2.2 * r, O); for (const [a, b] of [[-3, -2.6], [-1, -4], [1.4, -4], [3.4, -2.6]]) p.ell(x + a * r, y + b * r, 1.1 * r, 1.3 * r, O); };
Object.assign(PROPS, {
  giaciglioRn: () => mk(64, 34, p => { p.ell(30, 20, 27, 11, '#c2d0e2', { bulge: -.4 }); p.ell(30, 21, 20, 7, '#a4b6ce', { bulge: -.4 }); p.ell(50, 15, 7, 5, '#a4b6ce'); p.poly([[4, 24], [22, 20], [26, 31], [6, 33]], '#7a5a44', { bulge: .4, tex: .6 }); p.cap(6, 30, 25, 28, 1, '#c89a5a'); }),
  ossoRn: () => mk(26, 18, p => { p.cap(6, 11, 19, 8, 2.2, '#f0e6d0'); for (const [x, y] of [[4, 9], [5, 13], [20, 5], [21, 10]]) p.ell(x, y, 2.8, 2.6, '#f8f0de', { bulge: .8 }); }),
  ceppoRn: () => mk(60, 30, p => { p.cap(8, 17, 50, 15, 8, S, { tex: .7 }); p.ell(51, 15, 6, 8, L); p.ell(51, 15, 3.4, 5, '#c89a6a'); p.cap(6, 10, 44, 8, 3.4, B, { bulge: .5 }); for (const x of [20, 23, 26]) p.cap(x, 20, x + 2, 26, 1, '#b8bcc8'); }),
  piste0Rn: () => mk(58, 26, p => { for (let i = 0; i < 5; i++) zampa(p, 7 + i * 11, 18 - i * 1.6 + (i % 2 ? 1 : -1)); }),
  ramoRn: () => mk(30, 50, p => { p.cap(15, 48, 14, 8, 1.8, S); for (let i = 0; i < 7; i++) { const y = 8 + i * 4, w = 4 + i * 1.5; p.cap(14, y, 14 - w, y + 5, 1.7, V); p.cap(14, y, 14 + w, y + 5, 1.7, '#4f7f62'); } p.ell(20, 34, 7, 3, B); }),
  stivaliRn: () => mk(80, 26, p => { p.cap(2, 23, 78, 23, 1.6, S); for (let i = 0; i < 6; i++) { const x = 7 + i * 13, c = ['#5a4232', '#3e3a44', '#6a4a30', '#4a3a34', '#5c4a3a', '#38323c'][i]; p.cap(x, 7, x, 18, 3, c); p.cap(x, 19, x + 5, 19.6, 2.8, c); p.rect(x - 3.4, 4, 7, 3, B); } }),
  slittaRn: () => mk(34, 40, p => { p.cap(8, 4, 8, 34, 1.8, S); p.cap(25, 4, 25, 34, 1.8, S); p.cap(8, 4, 4, 1, 1.6, S); p.cap(25, 4, 29, 1, 1.6, S); for (let i = 0; i < 4; i++) p.rect(7, 8 + i * 6.4, 20, 4.4, R, { bulge: .5 }); p.cap(11, 6, 22, 6, 1.4, '#d8c49a'); p.ell(16, 5, 2.2, 2.2, '#d8c49a'); }),
  luceRn: () => mk(70, 46, p => { for (let i = 0; i < 9; i++) p.ell(5 + i * 7.4, 24 - Math.sin(i * .8) * 6, 2, 2.6, F, { em: 1 }); p.ell(35, 40, 30, 5, B); }),
  calzaRn: () => mk(34, 36, p => { for (const [x, y] of [[3, 8], [12, 2], [24, 3], [31, 10]]) p.cap(17, 34, x, y, 1.3, S); p.cap(9, 16, 26, 20, 1, S); p.cap(22, 8, 22, 17, 2.8, R); p.cap(22, 18, 27, 19, 2.6, R); p.rect(19, 5, 6.4, 3, '#f4ead6'); }),
  ventoRn: () => mk(64, 28, p => { p.ell(30, 21, 28, 7, B, { bulge: .6 }); p.ell(42, 15, 16, 6, '#f6faff', { bulge: .6 }); for (const y of [6, 11]) p.cap(4 + y, y, 40 + y, y - 3, .9, '#ffffff'); }),
  rocciaTRn: () => mk(124, 88, p => { p.poly([[4, 84], [12, 34], [40, 8], [78, 4], [108, 26], [121, 84]], P, { bulge: .8, tex: .8 }); p.poly([[14, 34], [40, 8], [78, 4], [106, 25], [84, 20], [58, 26], [34, 24]], B, { bulge: .5 }); p.ell(62, 70, 24, 22, '#1c1a26'); p.rect(38, 72, 48, 14, '#1c1a26'); p.ell(62, 84, 34, 5, '#c2d0e2'); }),
  foglieRn: () => mk(84, 30, p => { p.ell(42, 20, 39, 9, '#6a4a30', { tex: .8 }); for (let i = 0; i < 34; i++) p.ell(8 + i * 29 % 70, 12 + i * 7 % 14, 3.6, 2, ['#a86a34', '#8a5230', '#c88a44', '#7a4a34'][i % 4], { bulge: .5 }); }),
  madiaRn: () => mk(56, 48, p => { p.rect(4, 20, 48, 24, L, { bulge: .4, tex: .6 }); p.rect(8, 23, 40, 9, '#2a201c'); p.rect(4, 5, 48, 14, S, { bulge: .4 }); p.ell(20, 30, 6, 1.4, '#efe6d4'); p.cap(9, 44, 9, 47, 2, S); p.cap(47, 44, 47, 47, 2, S); }),
  stufaRn: () => mk(36, 62, p => { p.cap(20, 0, 20, 22, 3.2, K); p.rect(5, 20, 27, 34, '#4a4654', { bulge: .7 }); p.rect(9, 32, 18, 12, F, { em: .9 }); p.rect(9, 37, 18, 1.4, K); p.rect(3, 18, 31, 4, K); p.cap(8, 54, 8, 60, 2, K); p.cap(28, 54, 28, 60, 2, K); }),
});
Object.assign(FOOT, { giaciglioRn: [2, 1], ossoRn: [1, 1], ceppoRn: [2, 1], piste0Rn: [2, 1], ramoRn: [1, 1], stivaliRn: [3, 1], slittaRn: [1, 1], luceRn: [2, 1], calzaRn: [1, 1], ventoRn: [2, 1], rocciaTRn: [4, 2], foglieRn: [3, 1], madiaRn: [2, 1], stufaRn: [1, 1] });
