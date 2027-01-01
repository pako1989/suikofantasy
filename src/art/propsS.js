// Arredi degli schizzi (data/schizzi.js): tre sassi in fila sopra una scatola sepolta, e la scatola tirata fuori.
import { PROPS, FOOT, mk } from './props.js';
Object.assign(PROPS, {
  sassiS: () => mk(30, 14, p => { p.ell(15, 11, 13, 2.6, '#3a3430'); p.ell(7, 9, 4, 3, '#a39c94', { bulge: .8, tex: .3 }); p.ell(15, 8.4, 4.6, 3.6, '#b4ada2', { bulge: .8, tex: .3 }); p.ell(23, 9, 3.8, 2.8, '#958e88', { bulge: .8, tex: .3 }); }),
  scatolaS: () => mk(32, 24, p => { p.ell(16, 21, 14, 2.6, '#2a2630'); p.poly([[3, 4], [25, 2], [28, 9], [5, 11]], '#6f8a96', { bulge: .4 }); p.rect(4, 11, 24, 10, '#8fa9b2', { bulge: .5, tex: .2 }); p.rect(4, 11, 24, 2, '#4a3a34'); p.cap(7, 16.5, 25, 16.5, .8, '#4a78b8'); p.ell(16, 16.5, 1.8, 1.6, '#4a78b8'); }),
});
Object.assign(FOOT, { sassiS: [0, 0], scatolaS: [1, 1] });
