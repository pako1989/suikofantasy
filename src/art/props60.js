// Arredi di «A orecchio». Hanno tutti un nome che finisce in Ao.
//   pendoloAo · uscioAo la porta di casa · letteraAo il tavolo con un foglio (medaglioneAo: col medaglione) · tazzeAo il ripiano · cestoAo i ferri da maglia · siepeAo · cancelloAo · cassettaAo delle lettere · stivaliAo · gallinaAo
//   fornoCAo il forno chiuso · avvisoAo · barrieraAo · chiodoAo la tazza sul parapetto · tazzaAo · palettoAo (palettoEAo: quello di Elia) · filogAo il filo di lana, come lo si immagina · filoAo com'è davvero
import { PROPS, FOOT, LIGHTS, mk } from './props.js';
const L = '#8f6a48', S = '#54402f', P = '#9a94a0', G = '#8a90a0', N = '#1a1820', C = '#f0e8d4', R = '#c8302c';
const tavolo = f => () => mk(48, 36, p => { p.rect(4, 16, 4, 19, S); p.rect(40, 16, 4, 19, S); p.rect(1, 11, 46, 8, L, { bulge: .4, tex: .5 }); f(p); });
const paletto = f => () => mk(20, 30, p => { p.ell(10, 27, 9, 2.6, '#5a4634'); p.rect(8, 4, 4, 23, L, { tex: .5 }); p.rect(3, 9, 14, 3.4, L, { tex: .5 }); f?.(p); });
const filo = c => () => mk(34, 10, p => { p.poly([[0, 1.5], [9, 5], [17, 6.4], [25, 5], [34, 1.5], [34, 3.4], [25, 7], [17, 8.4], [9, 7], [0, 3.4]], c); });
const muro = (p, w, h) => { p.rect(0, 0, w, h, '#b8ac98', { bulge: .2, tex: .5 }); for (let y = 0; y < h; y += 9) p.rect(0, y, w, 1, '#9a8e7c'); };
Object.assign(PROPS, {
  pendoloAo: () => mk(24, 58, p => { p.rect(3, 6, 18, 51, S, { bulge: .5, tex: .5 }); p.poly([[2, 8], [12, 0], [22, 8]], L, { bulge: .4 }); p.ell(12, 16, 6.4, 6.4, C, { bulge: .3 }); p.rect(11.4, 12, 1.2, 5, N); p.rect(12, 15.4, 4, 1.2, N); p.rect(7, 26, 10, 24, N); p.rect(11.4, 26, 1.2, 14, '#d8b45c'); p.ell(12, 42, 3.4, 3.4, '#e8c060', { bulge: .8 }); }),
  uscioAo: () => mk(38, 14, p => { p.rect(1, 1, 36, 12, S, { bulge: .3 }); p.rect(4, 3, 30, 9, L, { tex: .7 }); p.ell(29, 7, 1.8, 1.8, '#d8b45c'); }),
  letteraAo: tavolo(p => { p.poly([[13, 8], [31, 7], [33, 14], [15, 15]], C); p.rect(18, 9.6, 11, 1, G); p.rect(18, 12, 9, 1, G); p.poly([[31, 7], [33, 14], [30, 11]], '#6a5236'); }),
  medaglioneAo: tavolo(p => { p.ell(24, 11, 6, 4.4, '#7a7e8a', { bulge: .9 }); p.ell(24, 11, 3, 2.2, '#5a5e6a'); }),
  tazzeAo: () => mk(40, 30, p => { p.rect(1, 17, 38, 4, L, { bulge: .5, tex: .5 }); p.rect(5, 21, 3, 7, S); p.rect(32, 21, 3, 7, S); for (const [x, c] of [[8, '#e8dcc0'], [23, '#a8bccc']]) { p.rect(x, 7, 10, 10, c, { bulge: .8 }); p.ell(x + 11, 12, 2.4, 3, c); p.ell(x + 11, 12, 1, 1.6, S); } p.poly([[23, 7], [27, 7], [25, 10]], S); }),
  cestoAo: () => mk(34, 32, p => { p.poly([[3, 15], [31, 15], [27, 31], [7, 31]], '#b08a50', { bulge: .7, tex: .8 }); p.ell(17, 13, 12, 9, R, { bulge: .9 }); for (const i of [0, 1, 2]) p.rect(9 + i * 5, 8 + i, 7, 1, '#8a1c1c'); p.cap(5, 2, 20, 14, 1, C); p.cap(29, 1, 15, 15, 1, C); }),
  siepeAo: () => mk(24, 30, p => { p.ell(12, 18, 11, 11, '#3e6a44', { bulge: .6, tex: .9 }); p.ell(7, 11, 6, 6, '#4f7f52', { bulge: .6, tex: .9 }); p.ell(16, 9, 6, 6, '#4a784e', { bulge: .6, tex: .9 }); }),
  cancelloAo: () => mk(20, 38, p => { p.rect(2, 2, 4, 35, S, { tex: .5 }); p.rect(14, 5, 4, 32, L, { tex: .5 }); for (const y of [10, 19, 28]) p.rect(5, y, 11, 3, L, { tex: .5 }); }),
  cassettaAo: () => mk(20, 34, p => { p.rect(8, 14, 4, 19, S); p.rect(1, 2, 18, 13, '#6a7a5a', { bulge: .5 }); p.rect(4, 6, 12, 1.8, N); p.poly([[5, 6], [9, 9], [15, 6], [12, 10], [7, 10]], '#c8ccd0'); }),
  stivaliAo: () => mk(24, 20, p => { for (const x of [3, 13]) { p.rect(x, 3, 6, 13, '#5a4030', { bulge: .6 }); p.ell(x + 5, 16, 5, 2.8, '#5a4030', { bulge: .6 }); p.ell(x + 4, 18, 5, 1.6, '#8a6a44'); } }),
  gallinaAo: () => mk(20, 18, p => { p.ell(10, 10, 7, 5.4, '#e8dcc8', { bulge: .8 }); p.poly([[3, 9], [0, 3], [6, 6]], '#d8c8a8'); p.ell(16, 6, 3, 3, '#e8dcc8', { bulge: .8 }); p.rect(15, 1.6, 3, 2, R); p.poly([[18, 6], [20, 7], [18, 8]], '#e8a040'); p.rect(8, 15, 1, 3, '#e8a040'); p.rect(12, 15, 1, 3, '#e8a040'); }),
  fornoCAo: () => mk(78, 74, p => { muro(p, 78, 74); p.poly([[0, 22], [39, 0], [78, 22]], '#7a4a3c', { bulge: .3, tex: .7 }); p.rect(27, 34, 24, 39, S, { tex: .6 }); p.poly([[20, 42], [57, 52], [56, 58], [19, 48]], L, { tex: .7 }); p.poly([[20, 64], [57, 54], [58, 60], [21, 70]], L, { tex: .7 }); p.poly([[33, 28], [45, 38], [43, 40], [31, 30]], C); p.poly([[45, 28], [47, 30], [35, 40], [33, 38]], C); }),
  avvisoAo: () => mk(24, 42, p => { p.rect(10, 4, 4, 37, S, { tex: .5 }); p.rect(2, 5, 20, 19, C, { bulge: .1 }); for (let i = 0; i < 5; i++) p.rect(5, 8 + i * 3, 14 - i % 2 * 4, 1, '#6a6070'); }),
  barrieraAo: () => mk(20, 62, p => { p.rect(8, 2, 4, 58, S, { tex: .5 }); p.poly([[3, 12], [17, 40], [14, 43], [1, 15]], L, { tex: .6 }); p.poly([[17, 12], [19, 15], [6, 43], [3, 40]], L, { tex: .6 }); p.poly([[7, 50], [13, 50], [16, 60], [4, 60]], '#c8b48a'); }),
  chiodoAo: () => mk(28, 24, p => { p.rect(0, 13, 28, 4, L, { tex: .6 }); p.rect(4, 13, 3, 11, S); p.rect(21, 13, 3, 11, S); p.rect(9, 4, 9, 9, '#a8bccc', { bulge: .8 }); p.ell(19, 8, 2, 2.6, '#a8bccc'); p.rect(3, 8, 1.6, 6, G); }),
  tazzaAo: () => mk(14, 14, p => { p.rect(1, 4, 9, 9, '#a8bccc', { bulge: .8 }); p.ell(11, 8, 2, 2.6, '#a8bccc'); }),
  palettoAo: paletto(), palettoEAo: paletto(p => { p.cap(6, 11, 10, 18, .6, C); p.cap(14, 11, 10, 18, .6, C); p.ell(10, 20, 3.4, 3.4, '#7a7e8a', { bulge: .9 }); p.poly([[14, 25], [20, 24], [20, 28], [15, 28]], C); }),
  filoAo: filo(R), filogAo: filo('#a8a4b0'),
});
Object.assign(FOOT, { pendoloAo: [1, 1], uscioAo: [0, 0], letteraAo: [3, 1], medaglioneAo: [3, 1], tazzeAo: [2, 1], cestoAo: [2, 1], siepeAo: [1, 1], cancelloAo: [1, 1], cassettaAo: [1, 1], stivaliAo: [1, 1], gallinaAo: [1, 1], fornoCAo: [5, 2], avvisoAo: [1, 1], barrieraAo: [1, 1], chiodoAo: [1, 1], tazzaAo: [0, 0], palettoAo: [1, 1], palettoEAo: [1, 1], filoAo: [0, 0], filogAo: [0, 0] });
