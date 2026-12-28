// Mappe e campi di battaglia di «Cose spaiate», capitolo 4: l'ufficio dietro la porta azzurra. Hanno un nome che finisce in Uf.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props55.js';
import '../art/props52.js';
const via = { chests: [], exits: [], doors: [], foes: [] }, dentro = { fuori: 'vuoto', theme: 'interno', env: 'internoN', music: 'memoria', ...via };
Object.assign(MAPS, {
  salaUf: { name: 'Ufficio Cose Spaiate', ...dentro, save: [6.6, 12.6], build: () => new M(22, 15, '#').rect(1, 3, 20, 11, 'w').rect(8, 7, 7, 4, 'R').put(['cassetti', 2.8, 3.4], ['quadroUf', 5.6, 3.6, { id: 'quadro' }], ['porticinaUf', 7.7, 3.6], ['banconeUf', 11, 4.6, { id: 'grata' }], ['lampadaCs', 14.4, 4.8, { id: 'lampada' }], ['guantiUf', 16.2, 3.6, { id: 'guanti' }], ['cassettoCs', 19.2, 3.8, { id: 'non' }], ['portaCs', 2.2, 7.4, { id: 'porta' }], ['numeriUf', 4.6, 7, { id: 'numeri' }], ['spagoUf', 18.8, 7.2, { id: 'spago' }], ['tavolaUf', 3.4, 11.6, { id: 'tavola' }], ['sedieUf', 9.2, 13], ['sedieUf', 13.2, 13], ['sediaUf', 18.4, 11.4, { id: 'sedia0' }]).out() },
  retroUf: { name: 'Dietro la grata', ...dentro, music: 'ninna', build: () => new M(17, 12, '#').rect(1, 3, 15, 8, 'w').rect(5, 6, 7, 4, 'R').put(['cassetti', 3.4, 3.4], ['scrivaniaUf', 9, 5.6, { id: 'scrivania' }], ['stufaUf', 13.4, 4.2], ['lanterna', 6.2, 3.8], ['pilaUf', 14, 8.4]).out() },
  fiumeUf: { name: 'Altra riva', theme: 'neve', env: 'treluciD', music: 'brina', ...via, build: () => { const m = new M(26, 18, 'T'); m.rect(2, 3, 22, 12, 'n').rect(0, 7, 26, 3, '~').forest(['pinoN', 'pinoN2', 'pinoN3', 'seccoN'], 23, .5, 'n'); return m.put(['cumulo', 8, 5.4], ['cumulo', 18.6, 12.4], ['cassa', 16.4, 5.2], ['lanterna', 10, 11.8]).out(); } },
});
Object.assign(ARENAS, {
  salaUf: arena('interno', 'internoN', 'w', m => m.rect(4, 5, 8, 4, 'R').put(['cassetti', 3.4, 3.4], ['banconeUf', 8, 3.4], ['cassetti', 12.6, 3.4])),
});
