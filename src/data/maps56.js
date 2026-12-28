// Mappe e campi di battaglia di «Cose spaiate», capitolo 5: la locanda di Brando, com'è quel giorno. Hanno un nome che finisce in Pa.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props56.js';
import '../art/props19.js';
import '../art/props52.js';
const via = { chests: [], exits: [], doors: [], foes: [] };
Object.assign(MAPS, {
  locPa: { name: 'Da Brando', fuori: 'prato', theme: 'interno', env: 'interno', music: 'villaggio', ...via, save: [23.4, 12.4], build: () => new M(28, 15, '#').rect(1, 3, 26, 11, 'w').put(['barile', 1.4, 3.6, { id: 'barile' }], ['bancone', 4, 4.6], ['cartelliniPa', 7.4, 3.4, { id: 'cartellini' }], ['stufa', 10, 3.4], ['mensolaPa', 12.2, 3.2, { id: 'busta' }], ['barattoliX', 14.4, 3.4], ['portaCs', 17.2, 3.8, { id: 'porta' }], ['quadroPa1', 19.4, 3.4, { id: 'quadro' }], ['finestrellaPa', 21.4, 2, { nofoot: 1 }], ['libreria', 22, 3.2], ['finestraPa', 25, 3.2, { id: 'finestra' }], ['torcia', 8.7, 1.8], ['torcia', 15.9, 1.8], ['vaso', 26, 13], ['vaso', 1.4, 13]).out() },
});
Object.assign(ARENAS, {
  locPa: arena('interno', 'internoN', 'w', m => m.put(['bancone', 3.4, 3.6], ['stufa', 7, 3.4], ['barattoliX', 11, 3.4], ['barile', 13.8, 3.6])),
});
