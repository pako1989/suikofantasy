// Arredi degli incarichi della storia principale.
//   cippoB (1x1) la pietra di confine, tonda, con una scritta che gira · picconiB (2x1) la rastrelliera dei picconi
import { PROPS, FOOT, mk } from './props.js';
Object.assign(PROPS, {
  cippoB: () => mk(26, 34, p => { p.rect(4, 11, 18, 20, '#9a968e', { bulge: .8, tex: .35 }); p.ell(13, 10, 9, 6, '#b4b0a6', { tex: .25 }); p.ell(13, 10, 5.4, 3.2, '#8a867e', { tex: .2 }); for (let i = 0; i < 6; i++) p.rect(5 + i * 2.8, 18 + (i % 2), 1.6, 2, '#5e5a56'); for (const [x, y, r] of [[6, 28, 3.4], [20, 26, 3], [5, 14, 2.2], [17, 30, 2.6]]) p.ell(x, y, r, r * .7, '#6e8a4a', { tex: .5 }); }),
  picconiB: () => mk(64, 50, p => { for (const x of [3, 57]) p.rect(x, 14, 4, 34, '#5e4230', { bulge: .6, tex: .2 }); p.rect(1, 38, 62, 4, '#6e4c34', { bulge: .5, tex: .2 }); for (let i = 0; i < 4; i++) { const x = 13 + i * 11; p.cap(x, 10, x, 46, 1.3, '#c09a68'); p.cap(x - 4.3, 13.6, x - 1, 9.4, 1.1, '#6c7688', { r2: 1.7 }); p.cap(x + 1, 9.4, x + 4.3, 13.6, 1.5, '#8d98aa', { r2: 1.1 }); p.ell(x, 9.4, 1.9, 2.2, '#565e70'); } p.rect(1, 22, 62, 4, '#80593c', { bulge: .5, tex: .2 }); for (let i = 0; i < 11; i++) p.rect(8 + i * 4.4, 23, 1, 2.4, '#f4ecdc'); p.cap(55, 6, 51, 47, 1.5, '#d8b482'); }),
});
Object.assign(FOOT, { cippoB: [1, 1], picconiB: [2, 1] });
