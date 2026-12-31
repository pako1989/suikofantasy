// Arredi dei terreni negli scontri (src/data/terreni.js): l'erba alta, in due ciuffi. Bassi e senza ingombro: stanno davanti alle gambe di chi ci sta dentro.
import { PROPS, FOOT, mk } from './props.js';
import { rng } from '../util.js';
const ciuffo = (seme, w, h, C) => () => mk(w, h, p => { const r = rng(seme), n = 13; for (let i = 0; i < n; i++) { const x = 4 + i * (w - 8) / (n - 1), a = h * (.42 + r() * .42), v = (x - w / 2) * .16 + r.range(-3, 3); p.cap(x, h - 3, x + v * .5, h - 3 - a * .6, 1.5, C[i % 3], { r2: 1.1 }); p.cap(x + v * .5, h - 3 - a * .6, x + v * 1.5, h - 3 - a, 1.1, C[i % 3], { r2: .5, b: .18 }); if (i % 4 === 1) p.ell(x + v * 1.5, h - 4 - a, 1.3, 2.6, '#d8c070'); } });
Object.assign(PROPS, { erbaAlta: ciuffo(5, 34, 25, ['#4f8a3e', '#6aa34a', '#3f7438']), erbaAlta2: ciuffo(11, 34, 21, ['#5a9446', '#478038', '#78ac52']) });
Object.assign(FOOT, { erbaAlta: [0, 0], erbaAlta2: [0, 0] });
