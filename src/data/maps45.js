// La mappa di «Venerdì da Brando»: la locanda di maps39.js coi tavoli in fila. Il nome finisce in Vn.
import { M, MAPS } from './maps.js';
import '../art/props39.js';
import '../art/props45.js';
const T = 'tavoloBu';
Object.assign(MAPS, {
  locVn: { name: 'Da Brando e basta', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'villaggio', chests: [], exits: [], build: () => new M(22, 16, '#').rect(1, 3, 20, 12, 'w').rect(9, 14, 3, 1, 'w').put(['muroBu', 10.4, 3, { id: 'muro' }], ['bancone', 4.6, 5, { id: 'banco' }], ['stufa', 1.8, 3.8, { id: 'stufa' }], ['barattoloBu', 7.4, 4.2], ['libreria', 19.4, 3.4], ['barile', 14, 3.8], ['barile', 15, 3.6],
    [T, 7.8, 9.2], [T, 10.1, 9.2], ['stortoBu', 12.4, 9.2], [T, 17.6, 6.4], ['vaso', 1.4, 13.4], ['vaso', 20, 13.4], ['uscioBu', 10, 14, { nofoot: 1 }]).out() },
});
