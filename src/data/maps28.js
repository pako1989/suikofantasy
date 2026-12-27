// Mappe e campi di battaglia di «La testimone non ricorda niente». Hanno tutte un nome che finisce in Te.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props8.js';
import '../art/props28.js';
const AL = ['albero2', 'pino', 'rosa', 'autunno', 'pino2'];
// Dove stanno i posti della piazza, e dove si posa la cosa (accanto)
export const LUOGHI28 = { T: ['tavolataTe', 9, 18, 13.6, 18], F: ['fontana', 23, 21, 25.6, 21], S: ['statuaTe', 32, 14.4, 34.2, 14.4], C: ['cordaTe', 37.4, 8, 39.4, 8], A: ['arcoTe', 23, 28.6, 26.6, 28.6], O: ['ciliegioTe', 6, 9, 8.6, 9], P: ['pozzo', 15, 10, 17.2, 10], L: ['stallaTe', 40, 21.6, 36, 22] };
Object.assign(MAPS, {
  rivaTe: { name: 'Calamora, la piazza sul lago', theme: 'terra', env: 'mattina', music: 'villaggio', build: () => {
    const m = new M(46, 34, '.'); m.rect(0, 0, 46, 3, 'T').rect(0, 0, 2, 29, 'T').rect(44, 0, 2, 29, 'T').rect(0, 30, 46, 4, '~').rect(36, 29, 3, 5, 'b');
    m.path([[4, 19], [42, 19]], 3, ',').path([[23, 16], [23, 26]], 3, ',').path([[15, 18], [15, 12]], 2, ',').path([[33, 18], [33, 9]], 2, ',').path([[7, 18], [7, 11]], 2, ',').path([[37, 19], [37, 29]], 2, ',').blob(23, 18.6, 8, 4.2, ':').forest(AL, 19);
    m.put(...Object.entries(LUOGHI28).map(([k, [p, x, y]]) => [p, x, y, { id: 'posto' + k }]), ['orologioTe', 23, 15.4, { id: 'orologioTe' }], ['campanileTe', 32, 8, { id: 'torreTe' }], ['casa2', 23.6, 9], ['casa3', 40, 14], ['casa', 6, 28.6], ['casa2', 13.6, 28.6],
      ['lampione', 18, 14.4], ['lampione', 28, 20.6], ['lampione', 18.6, 25.4], ['lampione', 33, 26], ['ciliegioTe', 4, 13, { id: 'cil2' }], ['cespuglio', 10.4, 12.6], ['fieno', 41.4, 25], ['barile', 4.4, 18.6], ['cassa', 3.4, 18.6], ['rosa', 29.4, 11], ['cespuglio', 40.6, 27], ['cartello', 34.6, 28, { id: 'cartelloTe' }]); return m.out(); },
    exits: [{ x: 36, y: 33, w: 3, h: 1, to: 'moloTe', tx: 12, ty: 2.4, dir: 'down' }], chests: [['te1', 42, 17.4, 'pozione', 3], ['te2', 9.6, 5, 'tisana', 2]] },
  moloTe: { name: 'Calamora, il molo del traghetto', fuori: 'mare', theme: 'terra', env: 'mattina', music: 'porto', build: () => new M(24, 18, '~').rect(10, 0, 5, 12, 'b').rect(5, 8, 14, 5, 'b').put(['barcaTe', 13.6, 14.6, { id: 'barcaTe', nofoot: 1 }], ['bittaTe', 13.6, 12, { id: 'bittaTe' }], ['targaTe', 7.6, 9.4, { id: 'targaTe' }], ['lampione', 10.4, 5.4], ['cassa', 17.4, 9.4], ['barile', 16.4, 9.4]).out(), exits: [{ x: 10, y: 0, w: 5, h: 1, to: 'rivaTe', tx: 37, ty: 31.4, dir: 'up' }], chests: [['te3', 17.6, 11.6, 'pozione2', 1]] },
  torreTe: { name: 'La cima del campanile', fuori: 'nuvole', theme: 'interno', env: 'notte', music: 'ninna', build: () => new M(17, 13, ' ').rect(2, 3, 13, 8, 'w').put(['campanaTe', 8, 5, { id: 'campanaTe' }], ['cassa', 3.4, 4.6], ['barile', 13.4, 4.6]).out() },
});
Object.assign(ARENAS, {
  piazzaTe: arena('terra', 'notte', ':', m => m.put(['fontana', 4, 3.7], ['lampione', 11, 3.6], ['orologioTe', 8, 3.4])),
  piazzaMTe: arena('terra', 'mattina', ':', m => m.put(['fontana', 4, 3.7], ['tavolataTe', 11, 3.6])),
  ortoTe: arena('terra', 'notte', '.', m => m.blob(8, 7, 5, 3, ',').put(['ciliegioTe', 4, 3.8], ['ciliegioTe', 12, 3.8]), AL),
  arcoTe: arena('terra', 'festa', '.', m => m.blob(8, 7, 5, 3, ',').put(['arcoTe', 8, 3.6], ['lampione', 3, 3.6]), AL),
  moloATe: { ...arena('terra', 'notte', 'b', m => m.rect(0, 0, 16, 3, '~').rect(0, 0, 1, 14, '~').rect(15, 0, 1, 14, '~').rect(0, 12, 16, 2, '~').put(['lampione', 8, 3.4], ['barile', 11, 3.6])), fuori: 'mare' },
});
