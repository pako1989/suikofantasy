// Arredi de «Il mostro di Nives». In 3D restano sprite.
//   lavagnaY (0, a parete) la lavagna della scuola · tuboY (4x1) la bocca della vecchia miniera con il tubo di piombo · fontanaR (3x1) la fontana spaccata
import { PROPS, FOOT, LIGHTS, mk } from './props.js';
const LEGNO = '#8a5a3a', SCURO = '#5a3a2a', PIOMBO = '#8a90a0', SASSO = '#7a7480';
Object.assign(PROPS, {
  lavagnaY: () => mk(84, 54, p => { p.rect(1, 1, 82, 48, LEGNO, { tex: .2, bulge: .4 }); p.rect(5, 5, 74, 38, '#26443c', { tex: .12 }); for (const [x, y, w] of [[10, 11, 12], [25, 11, 4], [32, 11, 12], [47, 11, 5], [10, 20, 26], [10, 26, 32], [10, 32, 20]]) for (let i = 0; i < w; i += 2) p.rect(x + i, y + (i * 7 % 3 === 0 ? 1 : 0), 1.6, 1.6, '#d8e4dc'); p.ell(65, 28, 7, 6, '#3a5a50'); p.rect(6, 45, 74, 4, SCURO); p.rect(18, 43, 7, 2.4, '#f4f0e4'); p.rect(56, 42, 12, 4, '#c8a87a'); }, 52),
  tuboY: () => mk(112, 84, p => {
    p.shape(2, 6, 110, 78, SASSO, (x, y) => { const X = (x - 56) / 53, Y = (y - 78) / 70; return X * X + Y * Y < 1 + Math.sin(x * .5) * .05 ? [X * .8, Y * .8] : null; }, { tex: .35 }); p.poly([[34, 78], [34, 40], [46, 28], [66, 28], [78, 40], [78, 78]], '#17131c');
    p.rect(30, 34, 6, 44, LEGNO, { tex: .3, bulge: .6 }); p.rect(76, 34, 6, 44, LEGNO, { tex: .3, bulge: .6 }); p.rect(26, 28, 60, 8, LEGNO, { tex: .3, bulge: .6 });
    p.cap(56, 56, 56, 74, 5, PIOMBO, { r2: 5 }); p.cap(56, 74, 106, 77, 5, PIOMBO, { r2: 5 }); for (const x of [66, 84, 100]) p.ell(x, 71 + (x - 60) * .06, 3.6, 2, '#4a4e5c'); p.cap(74, 68, 74, 80, 1.6, '#5a3a34'); p.cap(94, 69, 94, 81, 1.6, '#5a3a34'); p.dots([[88, 81], [89, 82], [90, 82], [87, 82]], '#a8dcf0', .6);
  }, 80),
  fontanaR: () => mk(78, 60, p => { p.ell(38, 44, 33, 13, '#a89a94', { tex: .35 }); p.ell(38, 42, 27, 9.6, '#4a4450', { tex: .3 }); p.poly([[32, 22], [36, 27], [41, 20], [41, 44], [32, 44]], '#c9bab0', { bulge: .8 }); p.poly([[8, 40], [20, 32], [18, 54], [10, 52]], '#17131c'); for (const [x, y, r] of [[8, 53, 5], [17, 56, 4], [52, 40, 6], [47, 45, 4], [66, 55, 4]]) p.ell(x, y, r, r * .75, '#b8a8a0', { tex: .4 }); p.poly([[48, 34], [62, 37], [58, 43], [46, 40]], '#6ab8d8', { bulge: .4 }); }, 58),
});
Object.assign(FOOT, { lavagnaY: [0, 0], tuboY: [4, 1], fontanaR: [3, 1] });
