// Le cose divise dei fili fra le storie (src/data/fili.js): ognuna ha lo spago azzurro e il cartellino.
import { PROPS, FOOT, mk } from './props.js';
const N = '#1c1a26', C = '#efe4c8', O = '#d8a848', R = '#c23a40', A = '#4a9ad8', L = '#7a5236', S = '#4a3224', F = '#9aa2b0', B = '#5a8ac8';
const disegna = f => () => mk(34, 30, p => { p.rect(3, 22, 22, 6, L, { tex: .4, bulge: .4 }); p.rect(5, 26, 3, 4, S); p.rect(20, 26, 3, 4, S); f(p); p.cap(20, 19, 27, 15, .8, A); p.cap(27, 15, 28, 20, .8, A); p.poly([[24, 20], [32, 19], [33, 26], [25, 27]], C); p.rect(26, 22, 5, 1, N); p.rect(26, 24, 4, 1, N); });
const guanto = d => p => { p.ell(13, 15, 6, 6.500, R, { bulge: .7 }); p.ell(13 + d * 6, 15, 2.200, 3.600, R, { bulge: .6 }); p.rect(8, 19, 10, 3, '#f0e8e0'); }, carta = (a, b) => p => { p.poly(a, C, { tex: .2 }); b(p); }, riga = (p, x, y, n) => { for (let i = 0; i < n; i++) p.rect(x, y + i * 3, 11 - i % 2 * 3, 1, '#6a5a4a'); };
Object.assign(PROPS, {
  guantoSx: disegna(guanto(-1)), guantoDx: disegna(guanto(1)),
  alfiereSolo: disegna(p => { p.rect(9, 19, 10, 3, C); p.poly([[11, 19], [12, 10], [16, 10], [17, 19]], C, { bulge: .6 }); p.ell(14, 8, 3.200, 4, C, { bulge: .8 }); p.cap(14, 6, 16, 8, .7, N); p.ell(14, 3, 1.200, 1.200, C); }),
  scacchieraSola: disegna(p => { p.poly([[5, 21], [8, 11], [21, 11], [24, 21]], S); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) p.rect(8 + i * 4 - (j === 2 ? 1 : 0), 12 + j * 3, 3, 2, (i + j) % 2 ? C : '#6a4632'); p.rect(12, 8, 2, 6, N); p.ell(18, 13, 1.600, 1.300, O); }),
  piattinoSolo: disegna(p => { p.ell(14, 19, 10, 3.600, O); p.ell(14, 18.500, 9, 3, B, { bulge: .5 }); p.ell(14, 18.500, 4, 1.400, '#8ab4e4'); }),
  tazzaSola: disegna(p => { p.ell(20, 15, 3.400, 3.400, B); p.ell(20, 15, 1.800, 1.800, S); p.poly([[7, 10], [20, 10], [18, 21], [9, 21]], B, { bulge: .7 }); p.ell(13.500, 10, 6.500, 1.800, O); p.ell(13.500, 10, 5.200, 1.100, '#2a3a58'); }),
  scatolaChiusa: disegna(p => { p.rect(5, 11, 18, 11, F, { tex: .2, bulge: .6 }); p.rect(4, 8, 20, 4, '#b8c0cc', { bulge: .4 }); p.rect(12, 13, 4, 5, O); p.rect(13, 15, 2, 2, N); }),
  chiaveSola: disegna(p => { p.ell(9, 13, 4, 4, O, { bulge: .6 }); p.ell(9, 13, 1.800, 1.800, S); p.cap(12, 15, 21, 19, 1.300, O); p.cap(18, 18, 17, 21, 1, O); p.cap(21, 19, 20, 22, 1, O); }),
  bottigliaSola: disegna(p => { p.rect(9, 9, 10, 13, '#5a9a86', { bulge: .8 }); p.rect(12, 3, 4, 7, '#5a9a86', { bulge: .6 }); p.rect(12, 1, 4, 3, L); p.rect(12, 12, 4, 8, C); }),
  quadernoSolo: disegna(p => { p.poly([[4, 20], [8, 10], [22, 10], [24, 20]], '#3a5a6a', { bulge: .3 }); p.poly([[6, 19], [9, 11], [21, 11], [22, 19]], C); riga(p, 9, 13, 2); p.rect(9, 18, 11, 1, R); }),
  ricettaSopra: disegna(carta([[6, 6], [22, 6], [22, 17], [18, 15], [14, 18], [10, 15], [6, 18]], p => { riga(p, 8, 8, 3); p.ell(19, 11, 2, 2, '#d8b868'); })),
  ricettaSotto: disegna(carta([[6, 11], [10, 8], [14, 11], [18, 8], [22, 10], [22, 21], [6, 21]], p => { riga(p, 8, 13, 3); p.ell(18, 18, 2, 2, '#d8b868'); })),
  disegnoSx: disegna(carta([[4, 6], [19, 6], [17, 10], [20, 14], [17, 18], [19, 21], [4, 21]], p => { p.poly([[6, 16], [16, 16], [14, 19], [8, 19]], '#4a4a52'); p.cap(10, 16, 10, 10, .7, N); p.ell(10, 9, 1.400, 1.400, N); p.cap(10, 12, 13, 9, .6, N); })),
  disegnoDx: disegna(carta([[8, 6], [23, 6], [23, 21], [8, 21], [10, 18], [7, 14], [10, 10]], p => { p.rect(12, 17, 11, 2, '#4a4a52'); p.poly([[15, 17], [17, 11], [19, 17]], N); p.ell(17, 9.500, 1.400, 1.400, N); p.cap(17, 12, 13, 9, .6, N); })),
  campanaMuta: disegna(p => { p.poly([[6, 21], [9, 8], [19, 8], [22, 21]], O, { tex: .3, bulge: .8 }); p.ell(14, 21, 8, 1.600, N); p.rect(11, 4, 6, 4, L); }),
  batacchioSolo: disegna(p => { p.cap(8, 9, 16, 17, 1.500, F); p.ell(18, 18, 3.600, 3.600, '#6a7080', { bulge: .9 }); p.ell(8, 8, 2, 2, F); }),
  lenteSola: disegna(p => { p.ell(14, 14, 7, 7, F); p.ell(14, 14, 6, 6, '#a8d4e8', { bulge: .6 }); p.cap(10, 13, 14, 9, .9, '#ffffff'); }),
  montaturaSola: disegna(p => { p.ell(8, 15, 5, 5, F); p.ell(8, 15, 3.800, 3.800, '#a8d4e8'); p.ell(19, 15, 5, 5, F); p.ell(19, 15, 3.800, 3.800, L); p.cap(12, 14, 15, 14, .8, F); }),
  bussolaVuota: disegna(p => { p.ell(14, 15, 9, 7, O, { bulge: .5 }); p.ell(14, 15, 7, 5.200, C); for (const [x, y] of [[14, 11], [14, 19], [9, 15], [19, 15]]) p.rect(x, y, 1, 1, N); p.ell(14, 15, 1, 1, N); }),
  agoSolo: disegna(p => { p.ell(14, 18, 9, 4, '#6a3a5a', { bulge: .8 }); p.poly([[6, 18], [14, 13], [15, 16]], R); p.poly([[14, 13], [23, 11], [15, 16]], F); }),
  libroSenza: disegna(p => { p.rect(5, 12, 18, 9, '#8a3a48', { bulge: .3 }); p.rect(6, 17, 17, 3, C); p.poly([[5, 12], [8, 7], [24, 7], [23, 12]], '#a84a58'); p.ell(15, 9.500, 2.400, 1.500, O); }),
  paginaSola: disegna(carta([[7, 5], [21, 6], [21, 21], [6, 20]], p => { riga(p, 9, 8, 3); p.rect(16, 18, 3, 1, N); })),
  rulloSolo: disegna(p => { p.cap(8, 16, 20, 14, 4, O); for (const [x, y] of [[9, 14], [12, 17], [14, 13], [16, 16], [19, 12], [19, 16], [11, 13]]) p.rect(x, y, 1, 1, '#fff0b8'); p.ell(20.500, 14, 1.800, 3.600, '#8a6428'); }),
  ballerinaMuta: disegna(p => { p.rect(5, 15, 18, 7, '#6a3a5a', { bulge: .5 }); p.rect(5, 14, 18, 2, O); p.poly([[9, 11], [19, 11], [14, 7]], '#f0c0cc'); p.cap(14, 11, 14, 14, .7, C); p.ell(14, 4, 1.600, 1.700, '#f0d0b0'); p.cap(11, 3, 14, 6, .6, '#f0d0b0'); p.cap(17, 3, 14, 6, .6, '#f0d0b0'); }),
});
void FOOT;
