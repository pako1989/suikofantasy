// Arredi dei terreni negli scontri (src/data/terreni.js): l'erba alta, in due ciuffi. Bassi e senza ingombro: stanno davanti alle gambe di chi ci sta dentro.
import { PROPS, FOOT, mk } from './props.js';
import { rng } from '../util.js';
const ciuffo = (seme, w, h, C) => () => mk(w, h, p => { const r = rng(seme), n = 13; for (let i = 0; i < n; i++) { const x = 4 + i * (w - 8) / (n - 1), a = h * (.42 + r() * .42), v = (x - w / 2) * .16 + r.range(-3, 3); p.cap(x, h - 3, x + v * .5, h - 3 - a * .6, 1.5, C[i % 3], { r2: 1.1 }); p.cap(x + v * .5, h - 3 - a * .6, x + v * 1.5, h - 3 - a, 1.1, C[i % 3], { r2: .5, b: .18 }); if (i % 4 === 1) p.ell(x + v * 1.5, h - 4 - a, 1.3, 2.6, '#d8c070'); } });
Object.assign(PROPS, { erbaAlta: ciuffo(5, 34, 25, ['#4f8a3e', '#6aa34a', '#3f7438']), erbaAlta2: ciuffo(11, 34, 21, ['#5a9446', '#478038', '#78ac52']) });
Object.assign(FOOT, { erbaAlta: [0, 0], erbaAlta2: [0, 0] });
// Le cose del posto (src/data/posto.js): una casella ciascuna, basse, così chi ci sta dietro si vede
const L1 = '#8a6440', L2 = '#a47a4e', FE = '#6d7684', FE2 = '#98a2b0', OT = '#c79a4a';
Object.assign(PROPS, {
  puntelloT: () => mk(28, 42, p => { p.rect(1, 1, 26, 6, L1, { tex: .4 }); p.cap(9, 39, 13, 7, 2.8, L2); p.cap(21, 40, 16, 7, 2.2, L1); p.poly([[11, 20], [15, 24], [11, 27]], '#3a2a1c'); p.cap(5, 40, 24, 40, 1.8, '#5a4a3c'); }),
  tronchiT: () => mk(32, 28, p => { for (const [x, y] of [[8, 21], [17, 21], [25, 21], [12, 13], [21, 13], [16, 6]]) { p.ell(x, y, 5, 4.8, L1, { tex: .25 }); p.ell(x, y, 3, 2.8, '#e2bf8c', { em: .25 }); p.ell(x, y, 1.2, 1.1, '#a47a4e'); } p.cap(3, 25, 7, 8, 1, '#d9c89a'); }),
  peceT: () => mk(26, 32, p => { p.ell(13, 28, 10, 3, '#1c1820'); p.rect(4, 6, 18, 21, '#5a3f2c', { bulge: .8, tex: .3 }); p.rect(3, 10, 20, 2.4, FE); p.rect(3, 21, 20, 2.4, FE); p.ell(13, 6, 9, 3.4, '#17131a'); p.poly([[13, 13], [17, 19], [9, 19]], '#f08a3a', { em: .5 }); }),
  valvolaT: () => mk(28, 38, p => { p.cap(14, 37, 14, 18, 4, FE); p.rect(6, 33, 16, 4, FE2); p.ell(14, 13, 10, 10, '#b8402f', { bulge: .4 }); p.ell(14, 13, 6.6, 6.6, '#2a2c34'); p.cap(6, 13, 22, 13, 1.3, '#b8402f'); p.cap(14, 5, 14, 21, 1.3, '#b8402f'); p.ell(14, 13, 2.4, 2.4, OT, { em: .2 }); }),
  cordaT: () => mk(26, 44, p => { p.rect(5, 34, 16, 8, L1, { tex: .3 }); p.cap(13, 36, 13, 1, 1.5, '#e0cf9c'); p.cap(16, 34, 16, 3, 1.1, '#c4b07c'); p.cap(6, 31, 20, 27, 1.8, FE2); for (let i = 0; i < 4; i++) p.cap(9, 33 - i * 2, 18, 32 - i * 2, 1, '#e0cf9c'); }),
  reteT: () => mk(30, 40, p => { p.cap(5, 38, 5, 4, 2, L2); p.cap(25, 38, 25, 4, 2, L2); for (let i = 0; i < 5; i++) { p.cap(5, 7 + i * 6, 15, 11 + i * 6, .7, '#e8dfc4'); p.cap(15, 11 + i * 6, 25, 7 + i * 6, .7, '#e8dfc4'); } for (const x of [10, 15, 20]) p.cap(x, 9, x, 35, .6, '#cfc4a4'); p.ell(5, 4, 3, 3, '#c8453a'); p.ell(25, 4, 3, 3, '#c8453a'); }),
  specchioT: () => mk(26, 42, p => { p.rect(3, 2, 20, 36, OT, { bulge: .5, tex: .1 }); p.rect(6, 5, 14, 30, '#a8c8e0', { em: .25 }); p.poly([[8, 8], [13, 6], [9, 20]], '#e6f4ff', { em: .4 }); p.cap(18, 6, 12, 18, .7, '#2d3c50'); p.cap(12, 18, 17, 24, .7, '#2d3c50'); p.cap(12, 18, 8, 29, .7, '#2d3c50'); p.rect(2, 37, 22, 3, L1); }),
  vetroT: () => mk(26, 40, p => { p.poly([[13, 1], [19, 12], [17, 37], [9, 37], [7, 12]], '#3f7fae', { em: .15, bulge: .8 }); p.poly([[12, 6], [15, 13], [12, 31]], '#c8f0ff', { em: .4 }); p.poly([[4, 22], [8, 28], [6, 38], [1, 36]], '#6a4fb0', { em: .2 }); p.poly([[22, 20], [25, 27], [22, 38], [18, 36]], '#6a4fb0', { em: .2 }); }),
  nodoT: () => mk(28, 40, p => { const F = ['#f0e6cc', '#d8c890', '#b8c8e0']; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; p.cap(14, 20, 14 + Math.cos(a) * 12, 20 + Math.sin(a) * 18, .8, F[i % 3], { em: .3 }); } p.ell(14, 20, 6, 6.4, '#e4d6a8', { em: .3, bulge: .7 }); p.cap(9, 18, 19, 22, .9, '#9a8450'); p.cap(10, 23, 18, 16, .9, '#9a8450'); }),
});
for (const k of ['puntelloT', 'tronchiT', 'peceT', 'valvolaT', 'cordaT', 'reteT', 'specchioT', 'vetroT', 'nodoT']) FOOT[k] = [0, 0];
