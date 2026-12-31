// Mappe e campi di battaglia di «Le seconde scelte». Hanno tutte un nome che finisce in Sz.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props59.js';
const via = { chests: [], exits: [] }, AL = ['albero', 'albero2', 'albero3'];
const stanza = (name, env, music, ...P) => ({ name, fuori: 'lastrico', theme: 'interno', env, music, ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').rect(6, 7, 9, 4, 'R').put(...P).out() });
const citta = (name, env, music, seed, f, ...P) => ({ name, theme: 'terra', env, music, ...via, build: () => { const m = new M(28, 20, 'T'); m.rect(3, 4, 22, 13, ':'); f?.(m); return m.forest(AL, seed, .5).put(...P).out(); } });
const MURA = [['muraSz', 5.6, 6], ['muraSz', 9.6, 6], ['muraSz', 18.4, 6], ['muraSz', 22.4, 6]];
const porta = (env, music, ...P) => citta('La Porta Bassa', env, music, 61, null, ...MURA, ['portoneSz', 14, 6.2, { id: 'sportello59' }], ...P);
const PIAZZA = [['fornoSz', 6.4, 7], ['casa2', 21.8, 7], ['casa3', 11, 6.4]];
const sala = (env, ...P) => stanza('Il guardaroba', env, 'memoria', ['ritrattiSz', 10.4, 2.5, { id: 'ritratti', nofoot: 1 }], ['bauleSz', 4.4, 5, { id: 'fodera' }], ['finestroneSz', 10.4, 13.2, { id: 'balcone59' }], ...P);
const balcone = env => ({ name: 'Il balcone', fuori: 'lastrico', theme: 'marmo', env, music: 'speranza', ...via, build: () => new M(24, 16, ':').rect(4, 5, 16, 6, 'S').put(...[5.4, 8, 10.6, 13.2, 15.8, 18.4].map(x => ['balaustraSz', x, 10.8]), ['stendardoB', 6, 5.2, { nofoot: 1 }], ['stendardoB', 18, 5.2, { nofoot: 1 }]).out() });
Object.assign(MAPS, {
  lavatoioSz: citta('Il lavatoio', 'mattina', 'villaggio', 62, null, ['vascaSz', 9, 9.4], ['stesaSz', 17.6, 7.4], ['stesaSz', 8, 6], ['casa', 22, 13], ['barile', 5, 12]),
  guardSz: sala('interno', ['caminoSz', 16, 4.6, { id: 'camino' }], ['maniSz', 2.4, 9], ['maniSz', 2.4, 11.4], ['maniSz', 18.4, 9], ['maniSz', 18.4, 11.4]),
  guardNSz: sala('tramonto', ['caminoSz', 16, 4.6], ['maniDSz', 2.4, 8.4], ['maniDSz', 2.4, 11.4], ['maniDSz', 18.4, 8.4], ['maniDSz', 18.4, 11.4]),
  guardSSz: sala('tramonto', ['caminoSz', 16, 4.6], ['maniASz', 7.4, 6.6], ['maniSz', 2.4, 9], ['maniSz', 18.4, 11.4]),
  balconeSz: balcone('mattina'), balconeFSz: { ...balcone('mattina'), build: () => { const o = balcone('mattina').build(); o.props.push(['stesaSz', 15.4, 7.4]); return o; } },
  portaSz: porta('mattina', 'varco'),
  piazzaSz: citta('Montecalvo', 'festa', 'sera', 63, null, ...PIAZZA, ['lavagnaSz', 9.4, 9, { id: 'razioni' }], ['statuaSz', 14.6, 9.6, { id: 'statua' }], ['feritoiaSz', 17.8, 6, { id: 'mura' }], ['fontana', 8.4, 13.4], ['goraSz', 21.4, 14.4, { id: 'gora59' }], ['panca', 19.4, 10.4], ['lampione', 11.6, 11.4], ['lampione', 18, 14]),
  piazzaVSz: citta('Montecalvo', 'giorno', 'triste', 63, null, ...PIAZZA, ['lavagnaSz', 9.4, 9], ['statuaSz', 14.6, 9.6], ['fontana', 6.4, 14.4], ['panca', 21, 10.4]),
  piazzaFSz: citta('Montecalvo', 'mattina', 'speranza', 63, null, ...PIAZZA, ['lavagnaSz', 14.6, 9.6], ['fontana', 6.4, 14.4], ['panca', 21, 10.4]),
  mulinoSz: citta('Il mulino vecchio', 'notte', 'varco', 64, m => m.rect(3, 4, 22, 3, '~'), ['mulino', 21.4, 9.6], ['cespuglio', 6, 8.4], ['cespuglio', 9.4, 8], ['cespuglio', 13.6, 8.2]),
  campoSz: citta('Il campo del Corvo', 'notte', 'varco', 65, m => m.blob(14, 11, 8, 4, '.'), ['tendaSz', 13.6, 7, { id: 'spallina' }], ['tenda', 6, 8], ['tenda', 22, 8.4], ['falo', 9.4, 11.4], ['pentolaSz', 11, 10.4, { id: 'zuppa' }], ['pagheSz', 17.6, 9, { id: 'paghe' }], ['bombardaSz', 19.6, 14.6, { id: 'bomba59' }], ['barile', 4.4, 13], ['barile', 5.4, 13.6]),
  criptaSz: { name: 'La cripta', fuori: 'grotta', theme: 'rovina', env: 'cella', music: 'memoria', ...via, build: () => new M(23, 15, '#').rect(1, 3, 21, 11, 'r').put(['lapide', 7, 5], ['lapide', 9.6, 5, { id: 'tombe' }], ['lapide', 12.2, 5], ['lapide', 14.8, 5], ['leggioSz', 4, 8.4, { id: 'registro' }], ['schedarioSz', 18.6, 5.4, { id: 'noemi' }], ['torcia', 2, 4], ['torcia', 20.6, 4], ['candelabro', 6, 11.6], ['candelabro', 16, 11.6], ['scaletta', 20, 10.6, { id: 'scala59' }]).out() },
  portaGSz: porta('giorno', 'varco', ['catenaSz', 18, 8.4, { id: 'catena' }], ['ditaliSz', 8, 11.4, { id: 'ditali' }], ['barile', 4.6, 9], ['cassa', 23, 9]),
  bastioneSz: { ...balcone('giorno'), name: 'Le mura', fuori: 'prato', build: () => new M(26, 16, '.').rect(3, 5, 20, 6, 's').put(...[4.6, 7.2, 9.8, 12.4, 15, 17.6, 20.2].map(x => ['merloSz', x, 10.8])).out() },
  fuoriSz: { ...citta('Davanti al portone', 'giorno', 'varco', 66, m => m.rect(3, 6, 22, 11, '.').path([[14, 6], [14, 17]], 4, ',')), build: () => { const m = new M(28, 20, 'T'); m.rect(3, 4, 22, 13, '.').path([[14, 6], [14, 17]], 4, ','); return m.forest(AL, 66, .5).put(...MURA, ['portoneSz', 14, 6.2]).out(); } },
});
Object.assign(ARENAS, {
  portaSz: arena('terra', 'mattina', ':', m => m.put(['muraSz', 3.6, 3.8], ['portoneSz', 8, 4], ['muraSz', 12.4, 3.8]), AL),
  rondaSz: arena('terra', 'notte', '.', m => m.put(['cespuglio', 3, 3.8], ['mulino', 11, 3.6], ['cespuglio', 6.4, 3.8]), AL),
  campoSz: arena('terra', 'notte', '.', m => m.put(['tenda', 3.4, 3.6], ['bombardaSz', 9, 3.9], ['barile', 13, 3.8]), AL),
  fuoriSz: arena('terra', 'giorno', '.', m => m.put(['muraSz', 3.6, 3.8], ['portoneSz', 8, 4], ['muraSz', 12.4, 3.8]), AL),
});
