// Mappe di «A orecchio». Hanno tutte un nome che finisce in Ao. La casa ha una mappa sua; corte, piazza e ponte sono lo stesso paese, aperto un pezzo alla volta.
import { M, MAPS } from './maps.js';
import './maps2.js';
import '../art/props59.js';
import '../art/props60.js';
const via = { chests: [], exits: [] }, AL = ['albero', 'albero2', 'albero3'];
const casa = (env, music, ...P) => ({ name: 'La casa vicino alla torre', fuori: 'prato', theme: 'interno', env, music, ...via, build: () => new M(19, 14, '#').rect(1, 3, 17, 10, 'w').rect(6, 7, 6, 4, 'R').put(['letto', 2.4, 6.4, { id: 'letto60' }], ['pendoloAo', 14.4, 3.8, { id: 'pendolo' }], ['caminoSz', 9, 4.4, { id: 'camino' }], ['scaletta', 17, 5.4], ['sgabello', 6.6, 9.4], ['vaso', 1.4, 12], ['uscioAo', 9, 12, { id: 'porta60', nofoot: 1 }], ...P).out() });
// Il paese: la casa a sinistra, il cancello, la piazza con la fontana, il ponte sul fiume, e quello che c'è di là
const FILO = [[7.4, 9.6], [9.4, 9.6], [12.6, 9.6], [14.6, 9.6], [16.4, 9.6], [20.6, 9.8], [22.6, 9.8], [24.6, 9.8], [26.6, 9.8]];
const paese = (name, env, music, fin, filo, ...P) => ({ name, theme: 'terra', env, music, ...via, build: () => {
  const m = new M(42, 21, 'T'); m.rect(3, 4, 36, 13, '.').path([[6, 10], [38, 10]], 3, ',').blob(18, 10, 6, 4, ':').rect(26, 0, 5, 21, '~').rect(25, 9, 7, 3, 'b').forest(AL, 60, .55);
  for (const y of [4.6, 5.8, 7, 8.2, 12, 13.2, 14.4, 15.6]) m.put(['siepeAo', 11, y]);
  return m.put(['casa', 5.6, 8, { id: 'casa60' }], ['fornoCAo', 16, 6.4, { id: 'bottega' }], ['casa2', 22, 7], ['casa3', 36, 7.6], ['fontana', 18.4, 10.4, { id: 'fontana' }], ['avvisoAo', 23.4, 12.4, { id: 'avviso' }], ['pozzo', 21, 15.4], ...FILO.slice(0, fin).map(([x, y]) => [filo, x, y, { nofoot: 1 }]), ...P).out(); } });
const CORTE = [['stesaSz', 6.4, 13.6], ['cassettaAo', 9.8, 8, { id: 'cassetta' }], ['stivaliAo', 7.8, 8.4, { id: 'stivali' }], ['gallinaAo', 4.6, 11.8], ['gallinaAo', 4, 14.8]], CHIUSO = [['cancelloAo', 11, 9.4, { id: 'cancello60' }], ['cancelloAo', 11, 10.6, { id: 'cancello61' }]], BARRIERA = [['barrieraAo', 24.6, 9.2, { id: 'barriera' }], ['barrieraAo', 24.6, 11.4]];
const LA = [['palettoAo', 33.4, 13], ['palettoAo', 35, 13], ['palettoAo', 36.6, 13], ['palettoAo', 34.2, 14.8], ['palettoAo', 35.8, 14.8], ['palettoAo', 32.6, 14.8], ['palettoEAo', 34.2, 11.4, { id: 'elia60' }]];
Object.assign(MAPS, {
  casaAo: casa('interno', 'memoria', ['letteraAo', 9, 8.6, { id: 'lettera' }], ['tazzeAo', 12, 3.8]),
  casaNAo: casa('internoN', null, ['letteraAo', 9, 8.6], ['tazzeAo', 12, 3.8]),
  casaFAo: casa('internoN', 'memoria', ['medaglioneAo', 9, 8.6, { id: 'medaglione' }], ['tazzeAo', 12, 3.8, { id: 'tazze' }], ['cestoAo', 14.6, 9.4, { id: 'ferri' }]),
  corteAo: paese('La corte', 'mattina', 'mattina', 2, 'filogAo', ...CORTE, ...CHIUSO, ['filogAo', 9.6, 9.6, { id: 'filo' }]),
  corteNAo: paese('La corte, di notte', 'notte', null, 2, 'filogAo', ...CORTE.slice(0, 2), ...CHIUSO),
  piazzaAo: paese('Ponteluce', 'giorno', 'triste', 2, 'filogAo', ...CORTE, ...BARRIERA, ['cancelloAo', 11, 9, { id: 'cancello60' }]),
  piazzaNAo: paese('Ponteluce, di notte', 'notte', null, 5, 'filogAo', ...CORTE.slice(0, 2), ...BARRIERA, ['tazzaAo', 17.4, 11.2, { nofoot: 1 }]),
  ponteAo: paese('Il ponte', 'notte', null, 9, 'filogAo', ...CORTE.slice(0, 2), ['barrieraAo', 24.6, 8.4, { id: 'barriera' }], ['chiodoAo', 28, 9, { id: 'chiodo60' }], ...LA),
  paeseLAo: paese('Ponteluce', 'mattina', 'speranza', 9, 'filoAo', ...CORTE, ['chiodoAo', 28, 9], ...LA),
});
