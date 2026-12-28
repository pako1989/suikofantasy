// Mappe e campi di battaglia di «Guado Secco». Hanno tutte un nome che finisce in Mp.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props40.js';
const N = ['pinoN', 'pinoN2'], INT = o => ({ ...o, fuori: 'neve' });
Object.assign(MAPS, {
  tavMp: { name: 'Al Secco', fuori: 'neve', theme: 'interno', env: 'interno', music: 'villaggio', chests: [], exits: [], build: () => new M(22, 16, '#').rect(1, 3, 20, 12, 'w').rect(9, 14, 3, 1, 'w').rect(8, 9, 6, 4, 'R').put(['caminoMp', 10.4, 3.6, { id: 'camino' }], ['lavagnaMp', 15, 3.6, { id: 'lavagna' }], ['scalaMp', 6.4, 4.2, { id: 'scala' }], ['bancone', 18, 5.4], ['barile', 1.8, 3.8], ['barile', 2.8, 3.6], ['cassa', 20, 8],
    ['tavolo40Mp', 7.4, 8.8], ['tavolo40Mp', 14.4, 8.8], ['tavolo40Mp', 4, 12], ['tavolo40Mp', 17.6, 12], ['gattoMp', 12.6, 4.8, { id: 'gatto' }], ['sgabello', 2, 12.4], ['sgabello', 19.6, 12.4], ['uscioMp', 10, 14, { id: 'esci', nofoot: 1 }]).out() },
  bivioMp: { name: 'Il bivio', fuori: 'neve', theme: 'neve', env: 'neveT', music: 'sogno', chests: [], exits: [], build: () => { const m = new M(26, 18, 'T'); m.rect(3, 4, 20, 10, 'n').path([[3, 9], [13, 9], [22, 6]], 2, '^').path([[13, 9], [22, 12]], 2, '^').forest(N, 40, .6, 'n'); return m.put(['bivioMp0', 13, 7.6, { id: 'cartello' }], ['rocciaN', 6, 5.6], ['cumulo', 17, 9], ['staccionata', 7, 12.6]).out(); } },
  tendaMp: { name: 'La tenda delle carte', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'cella', chests: [], exits: [], build: () => new M(16, 13, '#').rect(1, 3, 14, 9, 'w').rect(4, 5, 8, 5, 'R').put(['banco40Mp', 7.6, 6.2, { id: 'mappa' }], ['lente40Mp', 3, 5, { id: 'lente' }], ['tazzeMp', 12.4, 5, { id: 'tazza' }], ['rotoliMp', 12, 9.6, { id: 'paesi' }], ['barile', 1.8, 3.8], ['cassa', 13.8, 3.8], ['cassa', 2.4, 10.4]).out() },
  mulinoMp: { name: 'Il mulino', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'lume', chests: [], exits: [], build: () => new M(20, 14, '#').rect(1, 3, 18, 10, 'w').put(['macinaMp', 4.4, 6], ['banco40Mp', 10, 6], ['rotoliMp', 16.4, 4.6], ['sacchi', 17, 9], ['sacchi', 2.4, 10.4], ['tazzeMp', 13.4, 4.6], ['barile', 7.4, 3.8]).out() },
  guadoMp: { name: 'Fra i due guadi', fuori: 'neve', theme: 'neve', env: 'neve', music: 'cella', chests: [], exits: [], build: () => { const m = new M(28, 18, 'T'); m.rect(3, 4, 22, 11, 'n').path([[14, 4], [13, 9], [15, 15]], 3, '~').forest(N, 41, .6, 'n'); return m.put(['cumulo', 8, 6], ['rocciaN', 20, 6], ['cumulo', 9.6, 12.8], ['cumulo', 19, 12.6]).out(); } },
});
Object.assign(ARENAS, {
  bivioMp: arena('neve', 'neveT', 'n', m => m.put(['bivioMp0', 8, 3.8], ['rocciaN', 3, 3.8], ['cumulo', 12.8, 3.8]), N, 'n'),
  mulinoMp: INT(arena('interno', 'internoN', 'w', m => m.put(['macinaMp', 3, 4], ['rotoliMp', 8, 3.8], ['sacchi', 13, 3.8]))),
});
