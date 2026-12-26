// La canna da pesca lasciata sulla riva, con il suo secchio: chi passa può usarla. In 3D resta sprite.
import { PROPS, FOOT, mk } from './props.js';
Object.assign(PROPS, {
  canna: () => mk(54, 60, p => { p.rect(17, 38, 4, 19, '#6a4630', { bulge: .5 }); p.poly([[24, 32], [21, 32], [18, 40], [21, 41]], '#6a4630'); p.poly([[14, 32], [17, 32], [20, 40], [17, 41]], '#6a4630'); p.poly([[4, 50], [2, 47], [48, 3], [50, 4]], '#b98a4e', { bulge: .4 }); p.poly([[10, 44], [3, 51], [1, 48], [7, 41]], '#7a3440', { bulge: .4 }); p.rect(49, 4, 1, 22, '#e8ecf4'); p.ell(49.5, 28, 3, 3.4, '#d8483c', { bulge: .5 }); p.rect(48, 24, 3, 3, '#f4ecd8');
    p.poly([[44, 42], [26, 42], [28, 58], [42, 58]], '#8a94a8', { bulge: .6, tex: .1 }); p.ell(35, 42, 9, 3, '#4a86b0'); p.rect(27, 48, 16, 2, '#5c6478'); }),
});
Object.assign(FOOT, { canna: [1, 1] });
