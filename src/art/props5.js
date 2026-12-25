// Oggetti di scena del capitolo 5. Si aggiungono a quelli di props.js e successivi. I modelli 3D sono in src/tre/modelli5.js.
//   Ponteluce: torreB (6x3) la torre bianca · dardo (nessun ingombro) una freccia ferma in aria
//   casa:      tavolaA (3x1) apparecchiata per tre · lettino (2x1) · stipite (1x1) · camino (3x1)
//   torre:     portaB (3x1), portaBA (aperta, si attraversa) · portaM, portaK, portaV, portaC (2x1) le porte dei mondi · fuso (1x1) · rocchetto (1x1) · agoP (1x1) · filoO, filoR (nessun ingombro)
//   cuore:     telaioG (9x3)
//   finali:    quadratino (nessun ingombro) disegno di gesso · insegnaB (1x1)
import { PROPS, FOOT, LIGHTS, mk } from './props.js';
import { rng } from '../util.js';
const ORO = '#d8ae58', AV = '#aea69a', AV2 = '#8f8779', LEG = '#7a5236', FER = '#8a8794';
const portale = (luce, aperta) => () => mk(76, 104, p => {
  p.shape(4, 2, 72, 100, AV, (x, y) => { const u = (x - 38) / 34, v = y < 36 ? (y - 36) / 33 : 0; return u * u + v * v <= 1 ? [u * .8, v * .7] : null; }, { tex: .06 });
  p.shape(14, 12, 62, 100, aperta ? '#fff0c0' : AV2, (x, y) => { const u = (x - 38) / 23, v = y < 37 ? (y - 37) / 24 : 0; return u * u + v * v <= 1 ? [u * .3, v * .3] : null; }, { em: aperta ? .6 : .02 });
  if (!aperta) { p.rect(37, 14, 2, 86, '#a49a8c'); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) p.cap(38 + s * 4, 26 + i * 11, 38 + s * (13 + i % 3 * 2), 22 + i * 11 + i % 2 * 5, .8, luce, { em: .7 }); p.ell(38, 58, 6, 6, ORO); p.ell(38, 58, 3, 3, luce, { em: 1 }); }
  for (const x of [8, 68]) for (let i = 0; i < 5; i++) p.ell(x, 44 + i * 12, 2, 2, ORO);
});
// Una porta di casa qualunque, socchiusa su un altro mondo
const mondo = (c, luce) => () => mk(50, 78, p => { p.rect(5, 4, 40, 72, '#6a5a50', { bulge: .3, tex: .2 }); p.rect(10, 9, 30, 67, luce, { em: .85 }); p.poly([[10, 9], [30, 13], [30, 74], [10, 76]], c, { bulge: .3, tex: .25 }); for (const y of [18, 44]) p.rect(13, y, 13, 20, c, { bulge: .8, b: -.12 }); p.ell(27, 43, 1.8, 1.8, ORO); });
const fili = (c, c2, n, h) => () => mk(44, h, p => { const r = rng(n * 7); for (let i = 0; i < n; i++) { const x = 4 + r() * 36; p.cap(x, 0, x + r() * 6 - 3, h - 6 - r() * 18, .6, r() < .7 ? c : c2, { em: .5 }); } }, h - 4, 22, [0, 1]);
Object.assign(PROPS, {
  // --- Ponteluce ---
  torreB: () => mk(168, 330, p => {
    p.poly([[22, 324], [40, 60], [128, 60], [146, 324]], AV, { bulge: .95, tex: .05 }); for (let i = 0; i < 9; i++) { const y = 88 + i * 26, w = 45 + i * 4.4; p.cap(84 - w, y + 5, 84 + w, y - 6, .8, AV2); }
    p.rect(34, 52, 100, 11, AV2, { bulge: .6 }); for (const x of [40, 62, 84, 106, 128]) p.cap(x, 52, x, 26, 3, AV); p.shape(30, 0, 138, 30, AV, (x, y) => { const u = (x - 84) / 53, v = (y - 29) / 28; return u * u + v * v < 1 && y < 29 ? [u * .9, v * .8] : null; }); p.rect(30, 26, 108, 5, ORO, { bulge: .6 }); p.poly([[74, 48], [78, 33], [90, 33], [94, 48]], '#c9a044', { bulge: .9 });
    p.shape(58, 226, 110, 322, '#fff0c0', (x, y) => { const u = (x - 84) / 23, v = y < 252 ? (y - 252) / 24 : 0; return u * u + v * v <= 1 ? [u * .3, v * .3] : null; }, { em: .45 }); p.rect(83, 230, 2, 92, '#d8c89a'); for (let i = 0; i < 10; i++) for (const s of [-1, 1]) p.rect(84 + s * 38 - 9, 262 + i * 5.6, 18, 1.4, i % 3 ? ORO : AV2, { em: .5 });
  }, 322),
  dardo: () => mk(46, 18, p => { p.cap(6, 9, 38, 9, 1, LEG); p.poly([[36, 5], [45, 9], [36, 13]], '#c4cad4'); for (const s of [-1, 1]) p.poly([[3, 9 + s * 5], [11, 9], [6, 9]], '#3f9a68'); p.ell(24, 6, 1.6, 2, '#a6e0ff', { em: .8 }); }, 40),
  // --- la casa ---
  tavolaA: () => mk(92, 50, p => { p.rect(10, 26, 5, 21, LEG); p.rect(77, 26, 5, 21, LEG); p.rect(4, 14, 84, 15, '#9a6e48', { bulge: .3, tex: .3 }); p.rect(18, 14, 56, 15, '#ece2d0', { bulge: .15 }); for (const x of [26, 46, 66]) { p.ell(x, 20, 6, 3.4, '#dcd4c8'); p.ell(x, 19.4, 4, 2, '#d8a050'); p.cap(x + 7, 18, x + 9, 24, .6, FER); } p.rect(35, 10, 4, 6, '#b86a5a', { bulge: .7 }); p.cap(46, 14, 48, 3, 1, '#e8e8f0', { em: .3 }); }),
  lettino: () => mk(60, 44, p => { p.rect(3, 8, 6, 34, LEG); p.rect(50, 18, 6, 24, LEG); p.rect(6, 20, 46, 17, '#c86a78', { bulge: .4, tex: .1 }); p.ell(15, 20, 8, 5, '#f4eee4'); for (let i = 0; i < 4; i++) p.rect(23 + i * 7, 21, 3, 15, '#e8b0a8'); p.poly([[30, 40], [40, 38], [43, 42], [32, 43]], '#f2e8d2'); }),
  stipite: () => mk(24, 76, p => { p.rect(6, 2, 12, 72, '#8a6446', { bulge: .4, tex: .35 }); for (let i = 0; i < 6; i++) { p.rect(6, 62 - i * 5, 8, 1.4, '#f0e8d8', { em: .3 }); p.dots([[16, 61 - i * 5]], '#f0e8d8'); } }),
  camino: () => mk(88, 82, p => { p.rect(8, 12, 72, 68, '#8f8790', { tex: .2 }); for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) p.rect(9 + x * 12 + (y % 2) * 3, 24 + y * 9.4, 10, 8, '#a09aa4', { b: ((x * 3 + y) % 4 - 2) * .06 }); p.rect(3, 14, 82, 7, LEG, { bulge: .5, tex: .3 }); p.rect(26, 40, 36, 40, '#1e1620'); for (const [x, h] of [[34, 14], [44, 22], [53, 13]]) p.poly([[x - 6, 76], [x, 76 - h], [x + 6, 76]], '#ff9a40', { em: 1 }); p.cap(30, 77, 58, 74, 3, '#5a3a2a'); p.ell(20, 11, 4, 5, '#e8d8b0'); p.rect(56, 5, 9, 9, '#7a90b8'); }),
  // --- la torre ---
  portaB: portale('#ffd880'), portaBA: portale('#ffd880', 1), portaM: mondo('#7a5a44', '#ffdca0'), portaK: mondo('#8f3a40', '#ffb090'), portaV: mondo('#3a7a58', '#b8f0c8'), portaC: mondo('#4a5a80', '#c8d8ff'),
  fuso: () => mk(34, 104, p => { p.cap(17, 2, 17, 98, 2, ORO); p.shape(4, 14, 30, 84, '#b89a58', (x, y) => { const v = (y - 49) / 35, w = 12 * Math.sqrt(Math.max(0, 1 - v * v)); return Math.abs(x - 17) <= w ? [(x - 17) / (w || 1), Math.sin(y * 1.6) * .5] : null; }, { em: .3 }); p.ell(17, 90, 13, 4.4, AV2); p.ell(17, 99, 9, 3, AV); }),
  rocchetto: () => mk(36, 40, p => { p.ell(18, 34, 15, 4.6, AV2); p.shape(6, 8, 30, 34, '#d86a70', (x, y) => Math.abs(x - 18) <= 10 ? [(x - 18) / 10, Math.sin(y * 1.7) * .5] : null); p.ell(18, 7, 15, 4.6, AV); p.ell(18, 7, 4, 1.6, '#5a4a40'); p.cap(28, 30, 34, 38, .7, '#d86a70'); }),
  agoP: () => mk(26, 128, p => { p.poly([[9, 122], [11, 14], [16, 14], [14, 124]], '#a4aabc', { bulge: .9 }); p.ell(13.5, 12, 5.4, 10, '#a4aabc'); p.ell(13.5, 11, 2.2, 6, '#3a3450'); p.cap(14, 10, 24, 40, .7, '#ffd880', { em: .8 }); }),
  filoO: fili('#ffd880', '#fff4d0', 7, 170), filoR: fili('#e87a80', '#ffd880', 6, 150),
  telaioG: () => mk(270, 250, p => {
    const r = rng(12); for (let i = 0; i < 46; i++) { const x = 42 + i * 4.1; p.cap(x, 34, 135 + (x - 135) * .82, 214, .6, i % 5 ? '#c89c50' : '#b0585c', { em: .3 }); } for (let i = 0; i < 9; i++) p.rect(58, 160 + i * 5.6, 154, 3.4, ['#c85a68', '#e8c070', '#6a90c0', '#ece2d0'][i % 4], { bulge: .4, em: .25 });
    for (const s of [-1, 1]) { const x = 135 + s * 112; p.poly([[x - 11, 246], [x - 8, 14], [x + 8, 14], [x + 11, 246]], AV, { bulge: .9, tex: .06 }); for (let i = 0; i < 6; i++) p.rect(x - 10, 36 + i * 36, 20, 4, ORO, { bulge: .7 }); p.ell(x, 12, 14, 11, ORO); p.ell(x, 12, 6, 5, '#fff0c0', { em: 1 }); }
    p.rect(18, 26, 234, 13, AV, { bulge: .8 }); p.rect(24, 210, 222, 12, AV2, { bulge: .8 }); for (let i = 0; i < 12; i++) p.ell(36 + i * 18, 32, 3.6, 3.6, ORO); p.cap(135, 0, 135, 26, 2.4, '#b89a6a'); void r;
  }, 242),
  funeC: () => mk(16, 150, p => { for (let i = 0; i < 24; i++) p.cap(8 + (i % 2 ? 1.2 : -1.2), i * 5.6, 8 + (i % 2 ? -1.2 : 1.2), i * 5.6 + 5, 1.6, i % 2 ? '#c8a878' : '#a8865a'); p.ell(8, 138, 5, 6, '#c8a878'); p.cap(5, 142, 3, 149, .8, '#a8865a'); p.cap(10, 142, 12, 149, .8, '#a8865a'); }, 160),
  // --- i finali ---
  quadratino: () => mk(26, 20, p => { p.poly([[4, 5], [21, 3], [23, 16], [5, 17]], '#c8a83c', { em: .05, tex: .4 }); for (const [a, b, c, d] of [[4, 5, 21, 3], [21, 3, 23, 16], [23, 16, 5, 17], [5, 17, 4, 5]]) p.cap(a, b, c, d, .7, '#fffaf0', { em: .4 }); }, 12, 13, [0, 1]),
  cappotto: () => mk(34, 20, p => { p.poly([[3, 15], [8, 6], [17, 4], [27, 7], [31, 15], [22, 18], [10, 18]], '#2a2638', { bulge: .7, tex: .2 }); p.poly([[12, 6], [17, 4], [22, 6], [17, 11]], '#3a3450'); p.cap(17, 9, 16, 17, .7, '#b8a878'); p.cap(5, 14, 11, 9, 2, '#332e44'); p.dots([[18, 12], [18, 15]], '#b8a878'); }, 14),
  insegnaB: () => mk(52, 62, p => { p.cap(8, 6, 8, 58, 2.4, LEG); p.cap(8, 9, 46, 9, 1.8, LEG); p.rect(14, 14, 34, 24, '#c89a5c', { bulge: .4, tex: .3 }); p.ell(31, 28, 8, 5, '#5a4030'); p.cap(24, 23, 38, 23, 1, '#5a4030'); for (const x of [27, 31, 35]) p.cap(x, 20, x + 1, 16, .6, '#f4eee4'); }),
});
for (const [k, v] of Object.entries({ torreB: [6, 3], dardo: [0, 0], tavolaA: [3, 1], lettino: [2, 1], stipite: [1, 1], camino: [3, 1], portaB: [3, 1], portaBA: [0, 0], portaM: [2, 1], portaK: [2, 1], portaV: [2, 1], portaC: [2, 1], fuso: [1, 1], rocchetto: [1, 1], agoP: [1, 1], filoO: [0, 0], filoR: [0, 0], telaioG: [9, 3], funeC: [0, 0], quadratino: [0, 0], cappotto: [0, 0], insegnaB: [1, 1] })) FOOT[k] = v;
Object.assign(LIGHTS, { torreB: [[1, .85, .55], 170, .45, 60], camino: [[1, .6, .3], 130, 1.1, 20], portaB: [[1, .8, .45], 90, .35, 50], portaBA: [[1, .84, .5], 140, .6, 50], portaM: [[1, .8, .5], 80, .8, 36], portaK: [[1, .55, .4], 80, .8, 36], portaV: [[.6, 1, .7], 80, .8, 36], portaC: [[.65, .8, 1], 80, .8, 36], fuso: [[1, .8, .45], 80, .3, 50], filoO: [[1, .85, .5], 90, .3, 70], filoR: [[1, .5, .5], 80, .3, 70], telaioG: [[1, .8, .5], 240, .5, 120], quadratino: [[1, .9, .4], 40, .5, 4] });
