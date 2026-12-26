// Mappe e campi di battaglia di «Il torneo delle lame spuntate». Hanno tutte un nome che finisce in J.
import { M, MAPS, ARENAS, arena } from './maps.js';
import './maps3.js';
import './maps7.js';
import './maps10.js';
Object.assign(MAPS, {
  piazzaJ: { name: 'Montelama, il campo delle tende', theme: 'forte', env: 'giorno', music: 'festa', build: () => { const m = new M(46, 34, '.'); m.rect(0, 0, 46, 7, '#').rect(0, 0, 2, 34, '#').rect(44, 0, 2, 34, '#').rect(0, 32, 46, 2, '#').blob(23, 14, 9, 5, 's').path([[23, 7], [23, 30]], 4, ':').path([[5, 22], [41, 22]], 3, ':').path([[35, 11], [35, 22]], 2, ':');
    m.rect(0, 0, 46, 7, '#').rect(22, 6, 2, 1, ':');
    m.put(['cancello', 22.5, 7], ['stendardoV', 19, 7.4], ['stendardoB', 26, 7.4], ['stendardoB', 16, 7.4], ['stendardoV', 29, 7.4], ['fucina', 35, 10], ['bancone', 27.6, 13.4, { id: 'banco' }], ['cartello', 18.6, 12.4], ['bancarella', 11, 13], ['bancarella', 6, 16.6], ['sacchi', 8.4, 13.4], ['barile', 16.8, 16.6], ['tendaR', 7, 21], ['tendaVe', 13.4, 27], ['tenda', 30, 28, { id: 'tendaL' }], ['tendaR', 38.6, 27], ['tendaVe', 39.4, 18], ['falo', 33.6, 29.4], ['falo', 17.6, 28.6], ['cassa', 27.4, 29.4], ['fieno', 41, 22], ['fieno', 41.4, 13], ['corda', 14, 18.4, { nofoot: 1 }], ['corda', 30.4, 18.4, { nofoot: 1 }], ['palloni', 31, 13.6], ['panca', 10, 17.6], ['barile', 32.4, 14.4], ['manifesto', 13.4, 8]); return m.out(); },
    exits: [], doors: [{ x: 22.5, y: 5, act: 'arenaJ' }, { x: 35, y: 10, act: 'armeriaJ' }], chests: [['jp1', 4, 30, 'pozione', 2], ['jp2', 42, 30, 'fasciaJ', 1]], save: [26.4, 25] },
  arenaJ: { name: 'La Grande Arena', theme: 'forte', env: 'giorno', music: 'festa', build: () => { const m = new M(32, 26, '#'); m.blob(16, 14, 13, 8, 's').rect(14, 4, 4, 5, 's'); m.put(['stendardoB', 10, 7.6], ['stendardoV', 22, 7.6], ['cancello', 16, 5], ['torcia', 12.6, 6.4], ['torcia', 19, 6.4], ['corda', 10, 9, { nofoot: 1 }], ['corda', 22, 9, { nofoot: 1 }]); return m.out(); }, exits: [] },
  armeriaJ: { name: 'L\'armeria del torneo', fuori: 'prato', theme: 'interno', env: 'internoN', music: 'memoria', build: () => new M(19, 13, '#').rect(1, 3, 17, 9, 'w').rect(8, 12, 3, 1, 'w').put(['martelli', 3.4, 3.4], ['martelli', 14.4, 3.4], ['stendardoB', 6.4, 3.2], ['stendardoV', 11.4, 3.2], ['incudine', 4, 6.6], ['cassa', 15.8, 9.8], ['cassa', 16.4, 9], ['barile', 2, 9.8], ['libreria', 9, 3.4], ['torcia', 1.6, 4], ['torcia', 16.8, 4], ['botolaD', 13.6, 7, { id: 'botolaJ' }]).out(), exits: [{ x: 8, y: 12, w: 3, h: 1, to: 'piazzaJ', tx: 35, ty: 12, dir: 'down' }], chests: [['ja1', 2, 5.4, 'pietraJ', 1]] },
  sottoJ: { name: 'Sotto l\'arena', theme: 'cella', env: 'miniera', music: 'miniera', build: () => { const m = new M(40, 26, '#'); m.rect(3, 4, 8, 7, 'r').rect(6, 10, 3, 8, 'r').rect(3, 17, 22, 5, 'r').rect(14, 7, 3, 11, 'r').rect(14, 5, 14, 5, 'r').rect(24, 9, 3, 4, 'r').rect(22, 12, 14, 9, 'r'); m.put(['scaletta', 5, 4.8, { id: 'suJ' }], ['torcia', 9, 3.8], ['torcia', 20, 4.6], ['torcia', 12, 16.6], ['torcia', 27, 11.8], ['torcia', 34, 11.8], ['barile', 4, 20.4], ['cassa', 26, 5.6], ['cassa', 20, 20.6], ['fornace', 33, 13.6], ['incudine', 30, 15.4, { id: 'molaJ' }], ['pagliericcio', 34.4, 18.4], ['sacchi', 28, 19.6]); return m.out(); },
    exits: [], foes: [['sotJ1', 7, 18.6], ['sotJ2', 15, 12], ['sotJ1', 21, 7]], chests: [['js1', 22, 18, 'pozione', 2], ['js2', 26.4, 7.4, 'tisana', 2]], save: [8.6, 7] },
});
Object.assign(ARENAS, {
  arenaJ: arena('forte', 'giorno', 's', m => m.put(['stendardoB', 3, 3.6], ['stendardoV', 6.4, 3.6], ['stendardoB', 9.6, 3.6], ['stendardoV', 12.8, 3.6], ['fieno', 1.8, 11.4], ['barile', 14, 11.4])),
  sottoJ: arena('cella', 'miniera', 'r', m => m.put(['torcia', 3, 3.4], ['torcia', 12.6, 3.4], ['barile', 1.8, 11.2], ['cassa', 13.8, 11.2])),
});
