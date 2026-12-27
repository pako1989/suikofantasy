// Mappe e campi di battaglia di «Non aprite a nessuno». Hanno tutte un nome che finisce in Mu. Le figure si posano dal centro, sulla riga in basso.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props36.js';
const PI = ['pino', 'pino2'], via = { exits: [] };
const muro = y => [3.5, 9.5, 15.5].map(x => ['muroMu', x, y]).concat([24.5, 30.5, 36.5].map(x => ['muroMu', x, y]));
Object.assign(MAPS, {
  cortileMu: { name: 'Forte Zero', theme: 'neve', env: 'neve', music: 'brina', save: [23.6, 16.6], exits: [], doors: [{ x: 9, y: 17, to: 'stanzoneMu', tx: 11, ty: 12, dir: 'up' }], chests: [['mu1', 33, 19.4, 'pozione', 3], ['mu2', 3.6, 22.4, 'tisana', 2]], build: () => {
    const m = new M(40, 27, 'T'); m.rect(1, 6, 38, 18, 'n').path([[20, 7], [20, 23]], 3, ',').path([[9, 19], [32, 19]], 2, ','); 
    m.forest(PI, 81, .6, 'n'); return m.put(...muro(6), ['portoneMu', 20, 6, { id: 'cancello' }], ['muroMu', 20, 3, { nofoot: 1 }], ['scalaMu', 11, 8, { id: 'ponente' }], ['scalaMu', 29, 8, { id: 'levante' }], ['campanaMu', 24, 9, { id: 'campana' }], ['lanternaAMu', 14, 8.4], ['lanternaMu', 26.4, 8.4, { id: 'lanterne' }], ['parapettoMu', 32.6, 8.6, { id: 'parapetto' }], ['casaK', 9, 17], ['legnaMu', 14, 17.4], ['slittaMu', 26, 21.4], ['braciereMu', 22.6, 7.6], ['bacheMu', 16.4, 8.6, { id: 'bacheca' }], ['neveMu', 34, 13], ['cumulo', 5, 13], ['cumulo', 30, 23], ['cassa', 35, 17], ['cassa', 36, 18.4], ['falo0', 28, 14]).out(); } },
  stanzoneMu: { name: 'Lo stanzone', theme: 'interno', env: 'internoN', music: 'cella', exits: [{ x: 10, y: 14, w: 3, h: 1, to: 'cortileMu', tx: 9, ty: 18.6, dir: 'down' }], chests: [['mu3', 21, 11.4, 'chiodoMu', 1]], build: () => new M(24, 15, '#').rect(1, 3, 22, 11, 'w').rect(10, 14, 3, 1, 'w').put(['brandaMu', 2.6, 4.4, { id: 'brande' }], ['brandaMu', 5.8, 4.4], ['brandaMu', 2.6, 6.4], ['brandaMu', 5.8, 6.4], ['brandaMu', 2.6, 8.4], ['brandaMu', 5.8, 8.4], ['stufaMu', 12, 4.6, { id: 'stufa' }], ['tavolaMu', 12, 8.6, { id: 'tavola' }], ['brandaMu', 18, 4.4], ['brandaMu', 21, 4.4], ['brandaMu', 18, 6.4], ['brandaMu', 21, 6.4], ['legnaMu', 15, 4.6], ['cassa', 2, 12.4], ['lanternaAMu', 8.4, 3.8], ['lanternaAMu', 15.8, 9.6]).out() },
  torreMu: { name: 'La torre', theme: 'neve', env: 'neveT', music: 'cella', fuori: 'nuvole', ...via, build: () => new M(24, 16, ' ').rect(1, 5, 22, 8, 'n').put(['parapettoMu', 4, 5.4], ['parapettoMu', 7, 5.4], ['parapettoMu', 10, 5.4], ['parapettoMu', 13, 5.4], ['parapettoMu', 16, 5.4], ['parapettoMu', 19, 5.4], ['lanternaAMu', 11.5, 6.6], ['cassa', 3, 11.4], ['neveMu', 20, 11.6]).out() },
  finaleMu: { name: 'Una casa, a sud', theme: 'interno', env: 'internoN', music: 'ninna', ...via, build: () => new M(15, 12, '#').rect(1, 3, 13, 8, 'w').put(['tavolaMu', 4, 6], ['legnaMu', 11, 4.6], ['stufaMu', 8, 4.6], ['lanternaAMu', 12.6, 8.6], ['cassa', 2, 9.4]).out() },
  fuoriMu: { name: 'Fuori', theme: 'neve', env: 'freddoT', music: 'brina', ...via, build: () => { const m = new M(40, 24, 'T'); m.rect(1, 6, 38, 17, 'n').forest(PI, 81, .6, 'n'); return m.put(...muro(6), ['portoneMu', 20, 6, { id: 'cancello' }], ['braciereMu', 22.8, 7.6], ['cumulo', 6, 12], ['cumulo', 34, 11], ['cumulo', 9, 20], ['neveMu', 31, 18], ['neveMu', 5, 17]).out(); } },
});
Object.assign(ARENAS, {
  torriMu: { ...arena('neve', 'neveT', 'n', m => m.put(['parapettoMu', 2.6, 3.8], ['parapettoMu', 5.6, 3.8], ['lanternaAMu', 8, 3.8], ['parapettoMu', 10.4, 3.8], ['parapettoMu', 13.4, 3.8])), fuori: 'nuvole' },
  cancelloMu: arena('neve', 'freddoT', 'n', m => m.put(['muroMu', 3, 3.8], ['portoneMu', 7.5, 3.8], ['muroMu', 12, 3.8]), PI, 'n'),
  fuoriMu: arena('neve', 'freddoT', 'n', m => m.put(['neveMu', 2.6, 3.8], ['cumulo', 7, 3.8], ['neveMu', 12.6, 3.8]), PI, 'n'),
});
