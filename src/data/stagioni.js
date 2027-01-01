// Le stagioni della storia principale: quello che la storia racconta (l'inverno del capitolo 3, il disgelo del 4, la primavera del 5) si vede nei luoghi in cui si torna. Prova: test/stagioni.cjs.
// Cambiano solo terreno, luce e pochi arredi che non ingombrano: dove si cammina e dove stanno le persone resta com'era. Nelle storie a parte e nei ricordi rivissuti niente.
// Va caricato dopo la storia principale e prima di occhi.js e fili.js (main.js).
import { S } from '../state.js';
import { noise } from '../util.js';
import { MAPS } from './maps.js';
import { ENVS } from './envs.js';
import { STORY, D, F } from './story.js';
import '../art/propsW.js';
Object.assign(ENVS, {
  roccaI: { amb: [.4, .44, .62], sun: [.38, .4, .46], shadow: .22, rays: [.75, .88, 1, .3], fog: [.5, .6, .76, .2], parts: 'sospesa', grade: [.97, 1, 1.05], bloom: .75 },
  roccaD: { amb: [.45, .46, .56], sun: [.58, .5, .38], shadow: .24, rays: [1, .94, .78, .32], fog: [.46, .54, .6, .12], parts: 'polvere', grade: [1.01, 1, .99], bloom: .75 },
  grigioD: { amb: [.46, .46, .52], sun: [.52, .48, .44], clouds: .6, shadow: .26, fog: [.6, .62, .66, .16], grade: [1, 1, .99], bloom: .65, vig: .95 },
  portoI: { amb: [.4, .41, .58], sun: [.44, .38, .4], clouds: .5, shadow: .26, fog: [.5, .54, .68, .12], parts: 'neve', grade: [.99, .99, 1.04], bloom: .85 },
});
// 0 autunno (com'era), 1 inverno, 2 disgelo, 3 primavera
export const stagione = () => S.storia || !S.flags ? 0 : F('fine4') || F('cap5') ? 3 : F('cap4') ? 2 : F('cap3') ? 1 : 0;
const terra = (o, f) => ({ ...o, rows: o.rows.map((r, y) => [...r].map((c, x) => f(c, x, y, noise(x * .31 + 7, y * .31 + 3))).join('')) });
const arredi = (o, f) => ({ ...o, props: o.props.map(p => { const k = f(p[0], p[1], p[2]); return k && k !== p[0] ? [k, ...p.slice(1)] : p; }) });
// La luce e l'arredo di ogni stagione, per mappa. `t`: la casella che cambia; `a`: l'arredo che cambia, con lo stesso ingombro; `piu`: arredi senza ingombro
const fuoco = (x, y) => Math.hypot(x - 21, (y - 20) * 1.35), fuori = (x, y) => y < 12 && x > 28 || y > 25;
export const LUOGHI = {
  rocca: [null,
    { env: 'roccaI', t: (c, x, y, n) => c === '.' && fuoco(x, y) > 3.4 + n * 4 || c === 'f' && (fuori(x, y) ? n > .34 : n > .66) ? 'n' : c, a: k => k === 'cespuglio' ? 'cespuglioW' : k, piu: [['ghiaccioW', 5, 17.06], ['ghiaccioW', 36.6, 17.66], ['pupazzoW', 22.9, 29.8, { id: 'pupazzoW' }]] },
    { env: 'roccaD', t: (c, x, y, n) => c === '.' && fuoco(x, y) > 8 && n > .56 || c === 'f' && fuori(x, y) && n > .58 ? 'n' : c, piu: [['bucaneveW', 16.8, 17.2, { id: 'bucaneveW' }]] },
    { t: (c, x, y, n) => c === '.' && n > .42 ? 'g' : c }],
  varco: [null, null,
    { env: 'grigioD', t: (c, x, y, n) => c === 'n' && n > .5 ? '.' : c, a: (k, x) => k === 'pinoN2' && Math.round(x) % 2 ? 'pino2' : k === 'seccoN' ? 'seccoW' : k },
    { env: 'grigioD', t: (c, x, y, n) => c === 'n' && n > .26 ? n > .6 ? 'g' : '.' : c, a: k => k === 'pinoN2' ? 'pino2' : k === 'seccoN' ? 'fioritoW' : k === 'cumulo' ? 'cespuglio' : k }],
  portoventa: [null, { env: 'portoI' }, null, null],
};
const veste = (m, o) => { const q = LUOGHI[m][stagione()]; if (!q) return o; if (q.t) o = terra(o, q.t); if (q.a) o = arredi(o, q.a); return q.piu ? { ...o, props: [...o.props, ...q.piu] } : o; };
for (const m in LUOGHI) { const una = MAPS[m].build; MAPS[m].build = () => veste(m, una()); }
const GUARDA = {
  pupazzoW: ['Osserva', `| Un pupazzo di neve, sull'attenti. In testa ha un berretto della Compagnia.\n| Holt dice di non saperne niente. Però ogni mattina qualcuno glielo raddrizza.`],
  bucaneveW: ['Osserva', `| Tre bucaneve, in un cerchio di sassi. Un cartellino alto due dita dice: «Piano».\n| Nell'erba c'è un sentiero nuovo. Gira al largo, e lo fanno tutti.`],
};
const una = { env: STORY.env, dress: STORY.dress };
STORY.env = m => una.env?.(m) || LUOGHI[m]?.[stagione()]?.env;
STORY.dress = (m, W) => { una.dress(m, W); if (!LUOGHI[m]?.[stagione()]) return; for (const k in GUARDA) { const p = W.stage.prop(k); if (p) p.act = { l: GUARDA[k][0], piano: 1, run: C => D(C, GUARDA[k][1]) }; } };
