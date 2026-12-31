// Mappe e campi di «Mezza tacca». Hanno tutti un nome che finisce in Mt. Il paese è Ponteluce, sessantacinque anni prima, d'inverno: il fiume passa nello stesso posto.
import { M, MAPS, ARENAS, arena, largo } from './maps.js';
import '../art/props72.js';
const via = { chests: [], exits: [], doors: [] }, PI = ['pinoN', 'pinoN2'];
// Da sinistra: casa di Orso, la locanda, il fiume col ponte, e di là il mulino
const paese = (env, music, ...P) => ({ name: 'Ponteluce', theme: 'neve', env, music, ...via, build: () => {
  const m = new M(46, 32, 'T'); m.rect(3, 4, 40, 25, 'n').path([[4, 18], [42, 18]], 3, ',').path([[22, 12], [22, 18]], 2, ',').rect(30, 0, 6, 32, '~').rect(29, 17, 8, 3, 'b').forest(PI, 721, .6, 'n');
  return m.put(['casaK2', 8, 8], ['casaK', 22, 10.4], ['casaK2', 40.4, 8.6], ['lampioneV', 27.4, 15.4], ['lampioneV', 38.6, 15.4], ['pozzo', 17.4, 21.8], ...P).out(); } });
const stanza = (name, W, H, env, music, ...P) => ({ name, fuori: 'neve', theme: 'interno', env, music, ...via, build: () => new M(W, H, '#').rect(1, 3, W - 2, H - 4, 'w').put(...P).out() });
// Il ponte visto da vicino: x 10-29 è il fiume. `rotto` toglie l'arco di mezzo
const ponte = (name, env, music, rotto, ...P) => ({ name, theme: 'neve', env, music, ...via, build: () => { const m = new M(40, 22, 'T'); m.rect(3, 3, 34, 16, 'n').rect(10, 0, 20, 22, '~').rect(9, 9, 22, 4, 'b').path([[0, 11], [8, 11]], 3, ',').path([[31, 11], [39, 11]], 3, ','); if (rotto) m.rect(18, 9, 5, 4, '~'); m.forest(PI, 722, .6, 'n'); return m.put(['lampioneV', 7, 8], ['lampioneV', 33, 8], ...P).out(); } });
const LOC = () => MAPS.locanda.build();
Object.assign(MAPS, {
  paese72Mt: paese('neve', 'villaggio', ['pareteMt', 8, 13.4, { id: 'corte' }], ['tagliaMt', 11.2, 13.4, { id: 'taglio' }], ['polvereMt', 13.4, 14.2, { id: 'polvere' }], ['davanzaleMt', 11.8, 8.8, { id: 'coltello' }], ['pancaMt', 8.6, 16.4, { id: 'panca' }], ['stesoMt', 7, 22.6], ['tinozzaMt', 11.4, 22.8], ['insegnaMt', 25.4, 12.6]),
  notte72Mt: paese('neveT', 'ninna', ['pareteMt', 8, 13.4, { id: 'muro' }], ['tagliaMt', 11.2, 13.4], ['candelaMt', 13.2, 14], ['stesoMt', 7, 22.6], ['tinozzaMt', 11.4, 22.8], ['cuneoMt', 26.8, 22.4, { id: 'cuneo' }], ['lanterna', 28, 20.8, { id: 'lanterna72' }], ['pancaMt', 26, 15.2, { id: 'panca' }]),
  fienileMt: stanza('Il fienile di Canuto', 28, 16, 'internoN', 'sera', ['tavoloMt', 20.4, 5, { id: 'ordineV' }], ['bendeMt', 5.4, 5.2, { id: 'bende' }], ['portaMt', 12.4, 4.6, { id: 'fila72' }], ['cestaMt', 16.4, 8.6, { id: 'cesta' }], ['fieno', 2.6, 13], ['fieno', 25, 13], ['tendardoV', 24.6, 4.4], ['lanterna', 17, 4.6], ['lanterna', 8.4, 6.4], ['lanterna', 23, 5.4], ['barile', 26, 5]),
  mulinoKMt: stanza('Il mulino di Canuto', 28, 16, 'internoN', 'sera', ['macinaMt', 13.4, 6.4, { id: 'mola' }], ['stivaliMt', 5.6, 5, { id: 'stivali' }], ['chiodoMt', 20.4, 5, { id: 'ordineK' }], ['cestaMt', 17, 9.4, { id: 'cesta' }], ['tendardoK', 24.6, 4.4], ['lanterna', 9, 4.6], ['lanterna', 18.6, 4.6], ['lanterna', 23, 8], ['cassa', 26, 13.2], ['barile', 2.2, 13]),
  cucinaMt: stanza('Casa Orso', 17, 12, 'internoN', 'sera', ['stufa', 12.6, 3.6], ['tavolo', 8, 7.4], ['sgabello', 6, 7.4], ['sgabello', 10, 7.4], ['libreria', 4, 3.4], ['candelaMt', 14.4, 9.6], ['cestaMt', 2.6, 9.4]),
  fiumeMt: { name: 'Il lavatoio', theme: 'neve', env: 'mattina', music: 'mattina', ...via, build: () => { const m = new M(34, 22, 'T'); m.rect(3, 4, 28, 15, 'n').rect(3, 4, 28, 4, '~').blob(16, 13, 9, 4, ',').forest(PI, 723, .6, 'n'); return m.put(['tinozzaMt', 13, 9.6], ['tinozzaMt', 19.4, 9.6], ['stesoMt', 8, 12.6], ['cestaMt', 16.4, 9.8]).out(); } },
  locandaMt: { name: 'Il Ponte Storto', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'villaggio', ...via, build: LOC },
  consiglioMt: ponte('Il ponte, di notte', 'neveT', 'ninna', 0, ['lanterna', 20, 8.6]),
  ponteAMt: ponte('Il ponte, all\'alba', 'alba', 'speranza', 0),
  ponteRMt: ponte('Il ponte, quel che ne resta', 'mattina', 'triste', 1),
  codaMt: { name: 'Locanda del Ponte Storto', fuori: 'prato', theme: 'interno', env: 'interno', music: 'villaggio', ...via, build: LOC },
});
Object.assign(ARENAS, {
  riva72Mt: arena('neve', 'mattina', 'n', m => m.put(['tinozzaMt', 4, 3.8], ['stesoMt', 11, 3.8]), PI, 'n'),
  rissa72Mt: arena('interno', 'internoN', 'w', m => m.put(['bancone', 4, 3.8], ['barile', 11, 3.8], ['sgabello', 13, 10.6])),
  ponte72Mt: largo(11, 'neve', 'alba', 'n', m => { m.rect(3, 3, 12, 9, '~').rect(2, 6, 14, 4, 'b'); }, PI, 'n'),
});
