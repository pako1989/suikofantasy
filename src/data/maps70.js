// Mappe e campi di «Non correre». Hanno tutti un nome che finisce in Nc. Nelle tre mappe di notte gira la bestia (src/caccia.js): GIRI dice dove, e NASC dove ci si nasconde.
import { M, MAPS, ARENAS, arena, largo } from './maps.js';
import '../art/props70.js';
const via = { chests: [], exits: [], doors: [] }, PI = ['pinoN', 'pinoN2'];
const NEL_BORGO = [['carroNc', 6.6, 19.8, { id: 'n1' }], ['legnaiaNc', 20.6, 16, { id: 'n2' }], ['carroNc', 26.6, 19.6, { id: 'n3' }], ['cespoNc', 37, 16.4, { id: 'n4' }], ['legnaiaNc', 36.6, 12, { id: 'n5' }]];
// Due file di steccati: per salire in paese si passa prima a sinistra, poi a destra
const FILE = (y, da, a) => Array.from({ length: Math.floor((a - da) / 2) + 1 }, (_, i) => ['steccatoNc', da + i * 2 + .5, y]);
const borgo = (nome, env, music, ...metti) => ({ name: nome, fuori: 'neve', theme: 'neve', env, music, ...via, build: () => {
  const m = new M(43, 30, 'T'); m.rect(4, 4, 35, 22, 'n').rect(19, 25, 4, 5, 'n').path([[21, 28], [21, 17], [21, 7]], 2, ',').path([[6, 18], [37, 18]], 2, ',').path([[8, 10], [36, 10]], 2, ','); m.forest(PI, 701, .6, 'n');
  return m.put(['casaK', 27, 24], ['casaK2', 13, 15.6], ['casaK', 31, 15.8], ['casaK2', 10, 8], ['casaK', 32, 8], ['casaK2', 7.4, 24], ['capanna', 21, 6], ['lanterna', 18.6, 24.6], ...FILE(21, 13, 38), ...FILE(13, 4, 31), ...metti).out(); } });
const bosco = (nome, env, music, w, h, f) => ({ name: nome, fuori: 'neve', theme: 'neve', env, music, ...via, build: () => { const m = new M(w, h, 'T'); f(m); m.forest(PI, w + h, .6, 'n'); return m.out(); } });
const SELVA = 'Selvarupe', stanza = (nome, w, h, music, ...metti) => ({ name: nome, fuori: 'neve', theme: 'interno', env: 'internoN', music, ...via, build: () => new M(w, h, '#').rect(1, 3, w - 2, h - 4, 'w').put(...metti).out() });
const GIORNO = [['carroNc', 12, 21.4], ['legnaiaNc', 31.6, 21], ['recintoNc', 24.4, 14.4, { id: 'agnello' }], ['cornoNc', 16.4, 12.6, { id: 'corno' }], ['taccheNc', 28.6, 20, { id: 'passata' }], ['ciotoleNc', 17, 20.8], ['lampioneV', 22.9, 23.6, { id: 'cancello' }]];
Object.assign(MAPS, {
  strada70Nc: bosco('La strada di Selvarupe', 'neve', 'gelo', 34, 18, m => { m.rect(0, 7, 34, 5, 'n').path([[0, 9], [33, 9]], 3, ','); m.put(['carroPn', 11, 9.4], ['lanterna', 25, 7.6]); }),
  locandaNc: stanza('La locanda di Osvalda', 26, 15, 'sera', ['piattiNc', 5, 4.6, { id: 'piatti' }], ['stufaNc', 12, 4.8], ['stivaliNc', 15.6, 4.6, { id: 'stivali' }], ['censoNc', 20, 5, { id: 'censo' }], ['tavolaNc', 7.4, 9.6], ['tavolaNc', 16.6, 10.6], ['scalaDb', 23, 4.8, { id: 'scala' }], ['lanterna', 9.4, 4.2]),
  cameraNc: stanza('La camera', 16, 11, 'ninna', ['lettoNc', 4.4, 6], ['censoNc', 12, 5], ['lanterna', 9, 4]),
  borgoNc: borgo(SELVA, 'neve', 'gelo', ['asseNc', 12.6, 19, { id: 'orma' }], ['lanaNc', 34.6, 20.6, { id: 'lana' }], ['ciotoleNc', 24.6, 14.4, { id: 'ciotole' }], ['legnaiaNc', 16.6, 12.4], ['lampioneV', 22.9, 23.6, { id: 'ponticello' }]),
  borgoANc: borgo(SELVA, 'neve', 'triste', ...GIORNO), borgoNNc: borgo(SELVA, 'neveT', 'ninna', ...NEL_BORGO, ['fieno', 25, 7.4, { id: 'fienile' }]),
  fienileNc: stanza('Il fienile', 24, 13, 'ninna', ['pagliaNc', 4, 5], ['pagliaNc', 8, 5], ['pagliaNc', 12, 5], ['pagliaNc', 16, 5], ['pagliaNc', 20, 5], ['pagliaNc', 4, 10.6], ['pagliaNc', 8, 10.6], ['pagliaNc', 16.6, 10.6], ['pagliaNc', 20.4, 10.6], ['tavolaNc', 12.6, 10.6]),
  carbonaiaNc: stanza('La carbonaia', 24, 13, 'triste', ['stufaNc', 4, 4.8], ['costumeNc', 19, 5], ['tavolaNc', 11, 10.8], ['legnaiaNc', 8.6, 4.8], ['lanterna', 14, 4.4]),
  selvaNNc: bosco('Il sentiero della carbonaia', 'neveT', 'ninna', 52, 34, m => {
    m.rect(3, 26, 9, 6, 'n').path([[8, 28], [20, 27], [22, 17], [34, 18], [36, 8], [46, 7]], 4, 'n').path([[10, 26], [10, 12], [22, 9], [36, 8]], 3, 'n').path([[21, 27], [40, 27], [42, 14], [44, 8]], 3, 'n').blob(22, 18, 5, 4, 'n').blob(42, 8, 6, 4, 'n').path([[4, 29], [22, 27], [22, 17], [35, 18], [36, 8], [45, 7]], 1, ',');
    m.put(['cespoNc', 16, 25.6, { id: 'n1' }], ['troncoNc', 24.6, 20.4, { id: 'n2' }], ['cespoNc', 10.4, 16, { id: 'n3' }], ['cespoNc', 31.6, 16.6, { id: 'n4' }], ['troncoNc', 33, 27.4, { id: 'n5' }], ['cespoNc', 38.4, 11, { id: 'n6' }], ['capanna', 44, 6, {}], ['lanterna', 41.6, 7.4, { id: 'carbonaia' }]); }),
  lagoNNc: bosco('Il bosco del lago', 'neveT', 'ninna', 54, 36, m => {
    m.rect(3, 27, 9, 6, 'n').path([[8, 30], [8, 18], [18, 16], [28, 22], [40, 20], [46, 9]], 4, 'n').path([[9, 30], [26, 30], [30, 21]], 3, 'n').path([[18, 16], [22, 7], [36, 8], [46, 9]], 3, 'n').blob(28, 20, 5, 4, 'n').blob(47, 8, 5, 4.4, 'n').rect(48, 11, 6, 10, 'i').path([[7, 31], [8, 18], [18, 16], [28, 22], [40, 20], [45, 10]], 1, ',');
    m.put(['cespoNc', 9.2, 23.8, { id: 'n1' }], ['troncoNc', 16.4, 18.4, { id: 'n2' }], ['cespoNc', 20, 29.6, { id: 'n3' }], ['cespoNc', 25.6, 18, { id: 'n4' }], ['troncoNc', 30, 9.6, { id: 'n5' }], ['troncoNc', 35, 23, { id: 'n6' }], ['cespoNc', 43.6, 14.6, { id: 'n7' }], ['lanterna', 47.6, 6.4, { id: 'lago' }]); }),
  raduraNc: bosco('Il lago', 'neveT', 'triste', 44, 26, m => { m.blob(17, 12.6, 14, 8.6, 'n').rect(26, 3, 18, 20, 'i').blob(27, 12, 3, 9, 'n'); m.put(['troncoNc', 9.4, 7.4], ['cespoNc', 21, 5.4]); }),
  nordNc: bosco('Oltre il Valico Bianco', 'albaT', 'speranza', 46, 22, m => { m.rect(0, 6, 46, 11, 'n').path([[0, 11], [45, 11]], 3, ','); m.put(['roccia', 8, 7.4], ['roccia', 38, 16]); }),
});
// Il giro della bestia, da dove si parte e dove si arriva
export const CACCE = {
  borgoNNc: { via: [21, 26, 'up'], meta: 'fienile', bestia: ['mugghioFNc', 24, 18], giro: [[21, 10], [35, 10], [35, 18], [21, 18], [8, 18], [8, 24], [8, 18], [35, 18], [35, 10]], nasc: 5 },
  selvaNNc: { via: [6, 29, 'right'], meta: 'carbonaia', bestia: ['mugghioNc', 34, 18], giro: [[34, 18], [22, 18], [20, 27], [38, 27], [41, 15], [38, 8], [36, 14]], nasc: 6 },
  lagoNNc: { via: [6, 31, 'up'], meta: 'lago', bestia: ['mugghioNc', 28, 20], giro: [[30, 21], [26, 30], [14, 30], [9, 20], [18, 16], [28, 21], [40, 20], [44, 12], [40, 20]], nasc: 7 },
};
Object.assign(ARENAS, {
  carbonaiaNc: arena('interno', 'internoN', 'w', m => m.put(['stufaNc', 3.4, 4], ['legnaiaNc', 13, 4])),
  raduraNc: arena('neve', 'neveT', 'n', m => m.put(['cespoNc', 13, 4]), PI, 'n'),
  lagoNc: largo(9, 'neve', 'neveT', 'n', m => m.rect(12, 3, 4, 9, 'i').put(['troncoNc', 4, 3.9], ['cespoNc', 9, 3.8]), PI, 'n'),
});
