// Mappe e campi di battaglia di «Scusi il ritardo». Hanno tutte un nome che finisce in Sk.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props49.js';
const AUT = ['autunno', 'pino', 'autunno'], via = { chests: [], exits: [] };
Object.assign(MAPS, {
  cortileSk: { name: 'La scuola in cima alle scale', fuori: 'prato', theme: 'terra', env: 'tramonto', music: 'brina', ...via, build: () => { const m = new M(28, 26, 'T'); m.rect(4, 4, 20, 17, '.').rect(12, 19, 4, 5, ',').blob(14, 14, 6, 3.4, ',').rect(12, 13, 5, 3, 's').forest(AUT, 49, .6, '.'); return m.put(['scuolaSk', 14, 8.4, { id: 'scuola49' }], ['scopaSk', 9.4, 11.4, { id: 'scopa' }], ['pozzo', 20.4, 11], ['secchioSk', 18.6, 12.6, { id: 'secchio' }], ['cachiSk', 7.4, 16.6, { id: 'cachi' }], ['cippoSk', 11.4, 14.6, { id: 'forma49', nofoot: 1 }], ['cancelloSk', 14, 21.6, { id: 'cancello49', nofoot: 1 }], ['roccia', 21.4, 17.4]).out(); } },
  cucinaSk: { name: 'La cucina della scuola', fuori: 'prato', theme: 'interno', env: 'interno', music: 'ninna', ...via, build: () => new M(19, 14, '#').rect(1, 3, 17, 10, 'w').put(['fuocoSk', 9, 5, { id: 'fuoco49' }], ['tavoloSk', 9, 8.4, { id: 'te' }], ['coperteSk', 3.4, 4.4, { id: 'coperta' }], ['risoSk', 15.6, 4.4, { id: 'riso' }], ['cuscinoSk', 12.6, 10.6, { id: 'forma49', nofoot: 1 }], ['rotoloSk', 6, 2.4, { nofoot: 1 }], ['barile', 1.6, 11.4], ['sacchi', 16.6, 11.4]).out() },
  salaSk: { name: 'La sala grande', fuori: 'prato', theme: 'interno', env: 'interno', music: 'memoria', ...via, build: () => new M(21, 16, '#').rect(1, 3, 19, 12, 'w').rect(8, 8, 5, 4, 'R').put(['spadeSk', 10, 2.2, { id: 'spada', nofoot: 1 }], ['rotoloSk', 14.4, 2.4, { nofoot: 1 }], ['rotoloSk', 5.6, 2.4, { nofoot: 1 }], ['lumeSk', 17.6, 5, { id: 'lume' }], ['lumeSk', 2.4, 5], ['lumeSk', 7, 4.6], ['lumeSk', 13, 4.6], ['talloneSk', 4, 11.6, { id: 'tallone', nofoot: 1 }], ['cuscinoSk', 10, 7.4, { id: 'forma49', nofoot: 1 }], ['vaso', 18.4, 12.6]).out() },
});
Object.assign(ARENAS, {
  cortileSk: arena('terra', 'tramonto', '.', m => m.blob(8, 7, 5, 3, ',').put(['cachiSk', 3.6, 4], ['secchioSk', 12.4, 4.2]), AUT, '.'),
  salaSk: arena('interno', 'internoN', 'w', m => m.put(['spadeSk', 7.4, 2.4, { nofoot: 1 }], ['lumeSk', 2.4, 4], ['lumeSk', 5.4, 3.6], ['lumeSk', 9.6, 3.6], ['lumeSk', 13, 4], ['rotoloSk', 11, 2.4, { nofoot: 1 }])),
});
