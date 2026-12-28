// Mappe e campi di battaglia di «Cose spaiate», capitolo 1. Hanno tutte un nome che finisce in Cs. Nelle tre case l'id di un arredo è il posto in CASE52 (story52.js).
import { M, MAPS, ARENAS, arena } from './maps.js';
import { paese, stanza } from './maps19.js';
import '../art/props52.js';
const via = { chests: [], exits: [], doors: [], save: undefined }, P = 'ponteCs';
const ufficio = metti => new M(22, 15, '#').rect(1, 3, 20, 11, 'w').rect(7, 6, 8, 5, 'R').put(['cassetti', 3, 3.4], ['cassetti', 7, 3.4], ['cassetti', 15, 3.4], ['cassetti', 19, 3.4], ['lampadaCs', 9, 5], ['lampadaCs', 13, 5], ['cassetti', 2.6, 8.4], ['cassetti', 18.4, 8.4], ...metti).out();
const casa = (nome, mus, a, metti) => stanza(nome, 17, 12, mus, P, a, metti, 'internoN');
Object.assign(MAPS, {
  ponteCs: { name: 'Ponteluce, di notte', theme: 'terra', env: 'notte', music: 'bosco', ...via, build: () => { const b = paese(0, [['insegnaB', 17.6, 8.8]]); return { ...b, props: b.props.filter(p => !/^cartello/.test(p[0])) }; }, doors: [{ x: 14, y: 7, act: 'csLocanda' }, { x: 6, y: 12, act: 'ada' }, { x: 6.4, y: 26, act: 'mina' }, { x: 44, y: 14, act: 'ugo' }, { x: 32.5, y: 12, act: 'csMulino' }], save: [18.4, 11.4] },
  bottegaCs: casa('La bottega di Ada', 'cella', [6, 14], [['cassa', 2, 3.8, { id: 'cassa' }], ['bilanciaCs', 4.6, 6.4, { id: 'bilancia' }], ['specchioCs', 7.6, 3.4, { id: 'specchio' }], ['madiaRn', 11, 3.6, { id: 'farina' }], ['comodinoCs', 14.4, 5.4, { id: 'comodino' }], ['sacchi', 2.8, 9.4, { id: 'sacchi' }], ['barile', 14.6, 9.6], ['vaso', 13.4, 3.4], ['torcia', 5, 1.8], ['torcia', 12.8, 1.8], ['lanterna', 9.6, 6.4]]),
  casaUgoCs: casa('La casa di Ugo', 'ninna', [44, 16], [['stufa', 2.8, 3.6, { id: 'stufa' }], ['credenzaCs', 6.6, 3.6, { id: 'credenza' }], ['semiCs', 10.4, 3.6, { id: 'semi' }], ['lettoCs', 14.4, 5, { id: 'letto' }], ['tavolaCs', 4.4, 7.4, { id: 'tavola' }], ['scarpieraCs', 13.6, 9.4, { id: 'scarpiera' }], ['sacchi', 1.8, 9.8], ['torcia', 12.6, 1.8]]),
  fucinaCs: casa('La fucina di Mina', 'miniera', [6.4, 28], [['fornace', 2.8, 4.4], ['ganciCs', 6.4, 3.4, { id: 'ganci' }], ['mensolaCs', 10, 3.4, { id: 'mensola' }], ['cassapancaCs', 14, 4, { id: 'cassapanca' }], ['incudine', 4.8, 7, { id: 'incudine' }], ['secchioCs', 2.4, 9, { id: 'secchio' }], ['tavolo', 13.4, 8.4, { id: 'tavolo' }], ['sgabello', 11.6, 8.4], ['torcia', 12, 1.8]]),
  // Solo nelle scene
  soffittaCs: { name: 'La soffitta del mulino', fuori: 'prato', theme: 'interno', env: 'mattina', music: 'ninna', ...via, build: () => new M(16, 12, '#').rect(1, 3, 14, 8, 'w').put(['letto', 4, 5], ['saccoCs', 6.4, 6.2, { id: 'saccoCs' }], ['cassa', 1.8, 3.6], ['cassa', 13.8, 3.6], ['barile', 13.8, 4.8], ['libreria', 9.4, 3.2], ['botolaCs', 11.4, 9.2], ['vaso', 1.6, 9.4]).out() },
  ufficioCs: { name: 'Ufficio Cose Spaiate', fuori: 'vuoto', theme: 'interno', env: 'internoN', music: 'memoria', ...via, build: () => ufficio([['cassetti', 11, 3.4]]) },
  ufficio2Cs: { name: 'Ufficio Cose Spaiate', fuori: 'vuoto', theme: 'interno', env: 'internoN', music: 'memoria', ...via, build: () => ufficio([['cassettoCs', 11, 3.6]]) },
  locandaCs: { ...MAPS.locandaX, ...via, env: 'internoN', build: () => { const b = MAPS.locandaX.build(); return { ...b, props: b.props.map(p => p[0] === 'tavoloX' ? ['scarpaCs', p[1], p[2]] : p) }; } },
});
Object.assign(ARENAS, {
  tettiCs: arena('terra', 'notte', '.', m => m.rect(3, 6, 11, 3, ',').put(['barile', 3, 3.6], ['cassa', 4.4, 3.8], ['lampione', 12.6, 4]), ['autunno', 'albero2', 'pino'], '.'),
  ufficioCs: arena('interno', 'internoN', 'w', m => m.rect(4, 5, 8, 4, 'R').put(['cassetti', 3.6, 3.4], ['lampadaCs', 6.4, 3.4], ['cassetti', 9, 3.4], ['lampadaCs', 12.4, 3.4])),
});
