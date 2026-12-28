// Mappe e campi di battaglia di «Manca qualcosa». Hanno tutte un nome che finisce in Fs.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props44.js';
const AUT = ['autunno', 'pino', 'autunno', 'albero2'], via = { chests: [], exits: [] };
Object.assign(MAPS, {
  cucinaFs: { name: 'La cucina di Ersilia', fuori: 'prato', theme: 'interno', env: 'interno', music: 'ninna', ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').put(['teresaFs', 10, 4.2, { id: 'teresa' }], ['ritrattoFs', 5.2, 2.2, { id: 'ritratto', nofoot: 1 }], ['finestraFs', 15, 2.2, { id: 'finestra', nofoot: 1 }], ['dispensaFs', 17.4, 4, { id: 'dispensa' }], ['tagliereFs', 5.4, 5, { id: 'tagliere' }], ['grattugiaFs', 2.6, 4.4, { id: 'grattugia' }], ['tavolaFs', 10, 9.4, { id: 'tavola44' }], ['sacchi', 1.8, 12.4], ['barile', 18.6, 12.6], ['vaso', 18.6, 7]).out() },
  cortileFs: { name: 'Il cortile e la vigna', fuori: 'prato', theme: 'terra', env: 'tramonto', music: 'villaggio', ...via, build: () => { const m = new M(28, 24, 'T'); m.rect(3, 4, 22, 16, '.').path([[14, 10], [14, 19]], 3, ',').blob(14, 13, 5, 2.6, ',').forest(AUT, 61, .6, '.'); return m.put(['casa', 14, 9.4, { id: 'casaF44' }], ['botteFs', 8.4, 11, { id: 'botte' }], ['arniaFs', 20.6, 12.4, { id: 'arnia' }], ['spagoFs', 19.4, 9.6, { id: 'spago' }], ['vignaFs', 7.4, 15.4], ['vignaFs', 7.4, 17.8], ['vignaFs', 20.8, 16], ['vignaFs', 20.8, 18.4], ['pozzo', 17.6, 14], ['cassa', 10.6, 9.6]).out(); } },
  cantinaFs: { name: 'La cantina', theme: 'cella', env: 'cella', music: 'cella', ...via, build: () => new M(19, 15, '#').rect(1, 3, 17, 11, 'k').put(['conserveFs', 4, 4, { id: 'bottiglia' }], ['taccheFs', 9.4, 2.2, { id: 'tacche', nofoot: 1 }], ['rutaFs', 15.4, 4.4, { id: 'vaso44' }], ['radiceFs', 13.8, 10, { id: 'radice44' }], ['botteFs', 3.4, 8], ['botteFs', 3.4, 11], ['lanterna', 7, 4], ['scalaFs', 12, 4, { id: 'scala44' }], ['barile', 17, 12.6]).out() },
});
Object.assign(ARENAS, {
  cortileFs: arena('terra', 'notte', '.', m => m.put(['vignaFs', 3.6, 3.9], ['casa', 8.6, 3.6], ['arniaFs', 13, 4]), AUT, '.'),
  cantinaFs: arena('cella', 'cella', 'k', m => m.put(['conserveFs', 4, 3.7], ['botteFs', 8.4, 3.8], ['lanterna', 11.4, 3.7])),
});
