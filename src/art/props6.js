// Lettere e pagine da raccogliere, e la cesta della Rocca. Si aggiungono a quelli di props.js; in 3D restano sprite.
//   foglio (nessun ingombro) un foglio ripiegato con un sigillo · cesta (1x1) cesta di vimini piena di carte
import { PROPS, FOOT, LIGHTS, mk } from './props.js';
Object.assign(PROPS, {
  foglio: () => mk(26, 24, p => { p.poly([[4, 8], [19, 4], [23, 17], [8, 21]], '#e2cfa0', { em: .35 }); p.poly([[3, 6], [18, 3], [21, 14], [6, 18]], '#fff4d6', { em: .55, bulge: .2 }); for (let i = 0; i < 3; i++) p.cap(7 + i * .8, 8.4 + i * 2.8, 16 + i * .8, 6.4 + i * 2.8, .5, '#8a6f4a'); p.ell(18, 14.6, 2.6, 2.6, '#c8433a', { em: .4 }); }),
  cesta: () => mk(36, 34, p => { for (const [x, y, a] of [[8, 5, '#f4e8cc'], [15, 2, '#fff6e0'], [21, 5, '#e6d6b0']]) p.poly([[x, y], [x + 9, y + 2], [x + 8, y + 16], [x - 1, y + 14]], a, { bulge: .2 }); p.cap(12, 8, 12, 13, .5, '#8a6f4a'); p.cap(19, 6, 22, 7, .5, '#8a6f4a'); p.shape(3, 15, 33, 32, '#b07a44', (x, y) => { const w = 14.5 - (y - 15) * .16; return Math.abs(x - 18) <= w ? [(x - 18) / w, Math.sin(y * 1.8 + Math.floor(x / 4) * 3.14) * .5] : null; }); p.rect(2, 14, 32, 3.4, '#c99256', { bulge: .7 }); }),
});
FOOT.foglio = [0, 0]; LIGHTS.foglio = [[1, .86, .52], 42, .8, 8];
