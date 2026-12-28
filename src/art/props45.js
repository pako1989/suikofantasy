// Quello che gli ospiti posano in tavola in «Venerdì da Brando». Hanno un nome che finisce in Vn.
// Ognuno è disegnato in cima a un foglio alto: il piede sta davanti alla tavola, così l'oggetto resta sopra il piano.
import { PROPS, FOOT, mk } from './props.js';
const L = '#a87848', S = '#4a3428', W = '#f2ead8', O = '#e0b050', G = '#6a7078', su = f => () => mk(28, 44, f);
Object.assign(PROPS, {
  ficoVn: su(p => { p.ell(14, 9, 5, 6, '#6a4a7a', { bulge: .9 }); p.rect(13, 0, 2, 4, '#6a8a4a'); }),
  nodoVn: su(p => { p.ell(14, 9, 8, 5, L, { bulge: .6 }); p.ell(14, 9, 4, 2.4, S); p.cap(6, 12, 2, 15, 1, L); p.cap(21, 12, 26, 14, 1, L); }),
  mappaVn: su(p => { p.poly([[3, 6], [24, 3], [26, 13], [4, 15]], '#e8d8a8', { bulge: .3 }); for (const [x, y] of [[8, 9], [13, 8], [18, 8]]) p.rect(x, y, 3, 2.4, '#a8503a'); p.ell(21, 11, 1.6, 1.6, '#5a8a4a'); }),
  paneVn: su(p => { p.ell(14, 9, 11, 6.4, '#c88a48', { bulge: .9, tex: .4 }); for (const x of [9, 14, 19]) p.cap(x - 1, 6, x + 1, 11, .8, '#f0d098'); }),
  bustaVn: su(p => { p.poly([[4, 4], [24, 4], [24, 15], [4, 15]], W, { bulge: .3 }); p.cap(4, 5, 14, 11, .7, '#b0a088'); p.cap(24, 5, 14, 11, .7, '#b0a088'); p.ell(14, 11, 2, 2, '#b8443a'); }),
  calzaVn: su(p => { p.rect(9, 1, 7, 10, '#b8543a', { bulge: .6 }); p.ell(16, 13, 7, 3.6, '#b8543a', { bulge: .6 }); p.rect(9, 1, 7, 2.4, W); }),
  ramoVn: su(p => { p.cap(4, 14, 24, 5, 1.4, '#5a463c'); p.cap(13, 10, 17, 3, 1, '#5a463c'); for (const [x, y] of [[8, 11], [17, 3], [19, 6], [24, 5], [12, 9]]) p.ell(x, y, 1.6, 1.6, '#c8d890'); for (const [x, y] of [[21, 9], [23, 11], [19, 11], [20, 13], [22, 13]]) p.ell(x, y, 1.6, 1.6, '#fff4ee'); p.rect(20.4, 10.6, 1.6, 1.6, O); }),
  quadernoVn: su(p => { p.poly([[3, 5], [13, 7], [13, 16], [3, 14]], W, { bulge: .3 }); p.poly([[14, 7], [25, 4], [25, 13], [14, 16]], '#e8dcc0', { bulge: .3 }); for (let i = 0; i < 3; i++) { p.cap(5, 8 + i * 2, 11, 9 + i * 2, .6, S); p.cap(16, 9.4 + i * 2, 23, 7.6 + i * 2, .6, ['#4a5a8a', '#8a3a3a', '#4a6a4a'][i]); } }),
  battenteVn: su(p => { p.ell(14, 4, 4, 3.4, G, { bulge: .7 }); p.cap(14, 5, 14, 11, 2.6, '#828a94', { bulge: .6 }); p.ell(14, 12, 4.4, 3.4, '#828a94', { bulge: .8 }); for (const x of [11, 13, 15, 17]) p.cap(x, 13, x, 16, .9, G); }),
  listelloVn: su(p => { p.cap(4, 13, 24, 6, 2.6, '#c83a34', { b: .5 }); p.ell(4, 13, 2, 2, O); }),
  cuscinoVn: () => mk(34, 24, p => { p.ell(17, 14, 15, 8, '#8a9ac0', { bulge: .9, tex: .3 }); p.ell(17, 13, 3, 2, '#c8d0e8'); }),
  ossoVn: su(p => { p.cap(8, 11, 20, 8, 2, W, { b: .5 }); for (const [x, y] of [[6, 9], [7, 13], [21, 5.6], [22, 10]]) p.ell(x, y, 2.6, 2.6, W, { bulge: .6 }); }),
  cardineVn: su(p => { p.rect(5, 4, 8, 11, G, { bulge: .5 }); p.poly([[14, 3], [23, 5], [22, 15], [14, 14]], '#828a94', { bulge: .5 }); p.cap(13.4, 3, 13.4, 15, 1.4, '#3a4048'); }),
  chiodiVn: su(p => { for (let i = 0; i < 6; i++) { p.cap(5 + i * 3.6, 6, 5 + i * 3.6 + (i === 4 ? 3 : 0), 14, .9, '#9aa2ac'); p.ell(5 + i * 3.6, 5, 1.7, 1.1, G); } }),
  bicchiereVn: su(p => { p.rect(10, 4, 8, 11, '#a8c0c8', { bulge: .7 }); p.rect(11, 8, 6, 6, '#7a2a3a', { bulge: .5 }); }),
  vasettoVn: su(p => { p.rect(9, 8, 10, 8, '#9a9088', { bulge: .7 }); for (const [x, y] of [[9, 4], [14, 1], [19, 4]]) p.cap(14, 9, x, y, 1.2, '#7a9a5a'); }),
  scodellaVn: su(p => { p.ell(14, 11, 9, 5, W, { bulge: .8 }); p.ell(14, 8, 9, 3, '#c8b898'); p.ell(14, 8, 7, 2, '#8a7a68'); }),
  manigliaVn: su(p => { p.rect(6, 4, 5, 12, O, { bulge: .7 }); p.cap(9, 9, 23, 9, 2, O, { b: .6 }); }),
  tazzeVn: su(p => { for (const x of [8, 20]) { p.rect(x - 5, 6, 8, 9, W, { bulge: .7 }); p.ell(x - 1, 6, 4, 1.4, '#8a5a3a'); p.cap(x + 4, 8, x + 4, 12, 1, W); } }),
  torreVn: su(p => { p.rect(9, 12, 11, 4, L, { bulge: .5 }); p.rect(10.5, 5, 8, 8, '#c89a62', { bulge: .7 }); for (const x of [9, 13, 17]) p.rect(x, 1, 3, 4, '#c89a62', { bulge: .4 }); p.rect(9, 4, 11, 2, L); }),
  banderuolaVn: su(p => { p.rect(7, 13, 14, 3, S, { bulge: .5 }); p.cap(14, 13, 16, 3, 1, G); p.cap(7, 9, 24, 2, 1.3, O, { b: .5 }); p.poly([[21, 0], [27, 1], [23, 6]], O); p.cap(7, 9, 4, 7, 1, O); }),
  compitoVn: su(p => { p.poly([[5, 2], [22, 3], [24, 15], [4, 14]], W, { bulge: .2 }); for (const y of [6, 8.4, 10.8]) p.cap(7, y, 19, y + .6, .5, '#8a8478'); p.cap(17, 4, 21, 5, .9, '#c83a34'); }),
});
Object.assign(PROPS, {
  sassoVn: su(p => { p.ell(14, 11, 7, 4.4, '#8a94a0', { bulge: .8 }); p.ell(12, 9.6, 2.6, 1.2, '#b0bac4'); }),
  registroVn: su(p => { p.poly([[5, 3], [22, 2], [24, 14], [6, 16]], '#3a5a7a', { bulge: .4 }); p.poly([[7, 4.4], [21, 3.4], [22.4, 13], [8, 14.6]], W); for (let i = 0; i < 4; i++) { p.cap(9, 6.4 + i * 2, 15, 6 + i * 2, .6, S); p.ell(19, 5.8 + i * 2, .9, .8, '#c83a34'); } }),
  listaVn: su(p => { p.poly([[3, 3], [11, 5], [11, 15], [3, 13]], W, { bulge: .2 }); p.poly([[11, 5], [18, 3], [18, 13], [11, 15]], '#dccfa8', { bulge: .2 }); p.poly([[18, 3], [26, 5], [26, 15], [18, 13]], W, { bulge: .2 }); for (const x of [5, 13, 20]) for (let i = 0; i < 3; i++) p.cap(x, 6.6 + i * 2.2, x + 3.4, 6.8 + i * 2.2, .6, S); }),
});
FOOT.cuscinoVn = [0, 0];
