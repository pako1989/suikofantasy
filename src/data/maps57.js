// Mappe e campi di battaglia di «Spade di legno». Hanno tutte un nome che finisce in Vq.
import { M, MAPS, ARENAS, largo, muro } from './maps.js';
import '../art/props57.js';
const AL = ['albero', 'albero2', 'albero3', 'autunno'], via = { chests: [], exits: [] };
const base = (seed, w = 28, h = 20) => { const m = new M(w, h, 'T'); m.rect(3, 4, w - 6, h - 7, '.'); return { m, fine: (...P) => m.forest(AL, seed, .55).put(...P).out() }; };
const campo = (name, env, music, ...P) => ({ name, theme: 'terra', env, music, ...via, build: () => { const { m, fine } = base(57); m.blob(14, 11, 5, 3, ':'); return fine(...P); } });
const BALLE = [['fieno', 5, 6.4], ['fieno', 22.6, 7]];
const prato = env => ({ name: 'Prato di Mezzo', theme: 'terra', env, music: 'festa', ...via, build: () => { const { m, fine } = base(58, 30, 20); m.blob(15, 11, 8, 3, ','); return fine(['flagVq', 6, 8], ['flagLVq', 23, 8], ['fieno', 9, 6.6], ['fieno', 20, 6.6], ['fieno', 6, 14], ['fieno', 23, 14]); } });
const ponte = (env, music, ...P) => ({ name: 'Il ponte', theme: 'terra', env, music, ...via, build: () => { const m = new M(34, 20, '.'); m.rect(0, 0, 34, 3, 'T').rect(0, 17, 34, 3, 'T').rect(9, 3, 16, 14, '~').rect(9, 0, 16, 3, '~').rect(9, 17, 16, 3, '~').rect(8, 8, 18, 4, 'b').path([[0, 10], [8, 10]], 3, ',').path([[25, 10], [33, 10]], 3, ',').forest(AL, 59); return m.put(['flagVq', 6, 6], ['flagLVq', 27, 6], ...P).out(); } });
const bosco = (n, ...P) => ({ name: 'Il bosco', theme: 'terra', env: 'foresta', music: 'bosco', ...via, build: () => { const { m, fine } = base(60 + n, 26, 18); m.path([[3, 10], [22, 10]], 3, ','); return fine(...P); } });
Object.assign(MAPS, {
  bottegaVq: { name: 'La bottega di Berta', fuori: 'prato', theme: 'interno', env: 'interno', music: 'villaggio', ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').put(['rastrelloVq', 5, 4.6, { id: 'rastrello' }], ['quadroVq', 10.4, 2.4, { id: 'quadro', nofoot: 1 }], ['regoleVq', 15.4, 4.4, { id: 'regole' }], ['bancoVq', 10.4, 7.6], ['barile', 1.8, 12.4], ['cassa', 18.6, 4.4], ['flagVq', 18.4, 12], ['usciereFl', 10.4, 13.4, { id: 'esce57', nofoot: 1 }]).out() },
  pratoVq: prato('mattina'), prato2Vq: prato('tramonto'), prato7Vq: prato('mattina'),
  campoVq: campo('Il campo di Valdiqua', 'tramonto', 'villaggio', ['falo', 14, 11, { id: 'fuoco57' }], ['tenda', 6.6, 8], ['tenda', 10.4, 6.6], ['mucchioVq', 17.4, 9.4, { id: 'mucchio' }], ['borsaVq', 20, 12.6, { id: 'borsa' }], ['tamburoVq', 9.4, 13.4, { id: 'tamburo' }], ['carroVq', 21.6, 6.8], ...BALLE.slice(0, 1)),
  campoMVq: campo('Il campo di Valdiqua', 'mattina', 'varco', ['falo', 14, 11], ['tenda', 6.6, 8], ['tenda', 10.4, 6.6], ['cassaVq', 17.8, 8.6, { id: 'cassa' }], ['chiaveVq', 9.2, 13.2, { id: 'chiave' }], ['cartello', 22, 11, { id: 'sentiero57' }]),
  campoNVq: campo('Il campo, tutti insieme', 'notte', 'memoria', ['falo', 9, 9.6], ['tavolataVq', 15.4, 12.4, { id: 'tavolata' }], ['cassaVq', 19.4, 8, { id: 'ferro' }], ['tendaR', 6, 7], ['tenda', 22.4, 13.4]),
  notteVq: { ...prato('notte'), music: 'varco' },
  bosco1Vq: bosco(1, ['cespuglio', 8, 7], ['roccia', 18, 13]), bosco2Vq: bosco(2, ['lapide', 14, 8], ['cespuglio', 8, 13]), bosco3Vq: bosco(3, ['falo', 14, 8.6], ['barile', 17, 8], ['sacchi', 10.4, 7.8]),
  raduraVq: { name: 'La segheria vecchia', theme: 'terra', env: 'foresta', music: 'varco', ...via, build: () => { const { m, fine } = base(64); m.blob(14, 12, 7, 3, ','); return fine(['casa2', 19, 8], ['catastaVq', 8, 8], ['catastaVq', 23, 14]); } },
  segheriaVq: { name: 'Dentro la segheria', fuori: 'prato', theme: 'interno', env: 'internoN', music: 'memoria', ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').put(['rastrelloVq', 5, 4.6], ['rastrelloVq', 16, 4.6], ['bancoVq', 10.6, 6.4], ['catastaVq', 3.4, 12], ['barile', 18.4, 12], ['torcia', 10.4, 3]).out() },
  fiumeVq: { ...ponte('notte', 'memoria'), name: 'La riva' }, ponteVq: ponte('tramonto', 'varco'), ponte7Vq: ponte('grigio', 'memoria', ['cancello', 16.500, 8.4, { nofoot: 1 }]),
});
const bordo = [...Array.from({ length: 13 }, (_, i) => ['parapettoVq', 3.5 + i, 5.8]), ...Array.from({ length: 13 }, (_, i) => ['parapettoVq', 3.5 + i, 10.2])].filter(([, x]) => x > 5.6 && x < 13.6);
Object.assign(ARENAS, {
  pratoVq: largo(14, 'terra', 'mattina', '.', m => m.blob(10, 8, 8, 3, ',').put(['flagLVq', 17, 3.8], ['flagVq', 2.6, 3.8], ...muro('fieno', [[5, 1], [5, 4], [9, 2], [9, 5]])), AL),
  notteVq: largo(14, 'terra', 'notte', '.', m => m.blob(9, 8, 6, 3, ',').put(['tenda', 3.4, 3.4], ['carroVq', 14, 3.6], ...muro('cespuglio', [[3, 1], [3, 4], [8, 0], [8, 3], [10, 5]])), AL),
  segheriaVq: largo(13, 'terra', 'foresta', ',', m => m.put(['casa2', 14, 3], ...muro('sasso', [[5, 0], [5, 2], [8, 4], [8, 5]])), AL),
  ponteVq: largo(13, 'terra', 'tramonto', '.', m => { m.rect(6, 0, 8, 14, '~').rect(6, 6, 8, 4, 'b'); m.put(...bordo, ['flagVq', 3, 3.8], ['flagLVq', 17, 3.8]); }, AL),
});
