// Mappe e campi di battaglia di «Un coperto in più». Hanno tutte un nome che finisce in Cu.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props8.js';
import '../art/props27.js';
const AUT = ['autunno', 'pino', 'autunno', 'pino2', 'albero2'];
Object.assign(MAPS, {
  passoCu: { name: 'Passo Tardivo', theme: 'terra', env: 'giorno', music: 'villaggio', build: () => {
    const m = new M(46, 34, '.'); m.rect(0, 0, 46, 3, 'T').rect(0, 31, 46, 3, 'T').rect(0, 0, 2, 34, 'T').rect(44, 0, 2, 16, 'T').rect(44, 21, 2, 13, 'T');
    m.path([[3, 18], [45, 18]], 3, ',').path([[22, 18], [22, 9]], 3, ',').path([[8, 18], [8, 14]], 2, ',').path([[36, 18], [36, 13]], 2, ',').path([[10, 18], [10, 29]], 2, ',').path([[34, 18], [34, 27]], 2, ',').blob(22, 18.6, 7, 3.6, ':').forest(AUT, 27);
    m.put(['locanda', 22, 7.4], ['casa2', 8, 13], ['casa3', 36, 12], ['casa', 10, 26], ['casa2', 30.6, 26], ['casa3', 40, 26], ['pozzo', 19, 19.6], ['bancarella', 27, 21.8, { id: 'bancoCu' }], ['cestaCu', 11.2, 13.8, { id: 'cestaCu' }], ['manichinoCu', 39.2, 13, { id: 'manichinoCu' }], ['mappaCu', 13.6, 27, { id: 'mappaCu' }], ['cotognoCu', 35.4, 23.8, { id: 'cotognoCu' }], ['ciotolaCu', 26.4, 9.6, { id: 'ciotolaCu' }], ['orticaCu', 17, 9, { id: 'orticaCu' }],
      ['staccionata', 35, 26.4], ['staccionata', 35, 28], ['staccionata', 35, 29.6], ['lampione', 18.6, 10.6], ['lampione', 25.6, 15.6], ['lampione', 14, 16], ['lampione', 32, 16], ['fieno', 5, 24], ['cassa', 5.4, 14], ['barile', 28.4, 8.4], ['cespuglio', 40.4, 21], ['rosa', 29, 11], ['cartello', 41, 16], ['cassa', 29.8, 22]); return m.out(); },
    exits: [{ x: 45, y: 16, w: 1, h: 5, to: 'boscoCu', tx: 1.8, ty: 15, dir: 'right' }], doors: [{ x: 22, y: 7, to: 'trattCu', tx: 11, ty: 12, dir: 'up' }], chests: [['cu1', 3.4, 28.6, 'pozione', 3], ['cu2', 42, 5, 'tisana', 2]] },
  boscoCu: { name: 'Il bosco delle Castagne', theme: 'terra', env: 'foresta', music: 'bosco', build: () => {
    const m = new M(42, 30, 'T'), g = '.'; m.path([[0, 15], [12, 15], [21, 11], [32, 14], [38, 9]], 5, g).blob(12, 15, 6, 4, g).blob(21, 10, 6, 4.4, g).blob(33, 13, 6, 4.6, g).path([[14, 16], [16, 23]], 4, g).blob(17, 24, 6, 3.6, g).path([[31, 15], [30, 23]], 4, g).blob(31, 24, 5.4, 3.6, g).path([[0, 15], [12, 15], [21, 11], [32, 14]], 2, ',').forest(AUT, 13);
    return m.put(['ricciCu', 20.6, 7.8, { id: 'ricciCu' }], ['fungaiaCu', 14.6, 24, { id: 'fungaiaCu' }], ['arniaCu', 34.6, 11, { id: 'arniaCu' }], ['erbeCu', 33, 24.6, { id: 'erbeCu' }], ['sasso', 9, 13], ['roccia', 25.6, 8.6], ['sasso', 28.4, 25.4], ['cespuglio', 20.4, 25], ['ormeCu', 28.4, 13.8, { id: 'ormeCu', nofoot: 1 }], ['roccia', 37.6, 14.6]).out(); },
    exits: [{ x: 0, y: 12, w: 1, h: 7, to: 'passoCu', tx: 43.2, ty: 18, dir: 'left' }], chests: [['cu3', 19.6, 22.6, 'pozione2', 1], ['cu4', 37.6, 9.4, 'tisana2', 1]] },
  trattCu: { name: 'La trattoria del Passo', fuori: 'prato', theme: 'interno', env: 'interno', music: 'ninna', build: () => new M(23, 14, '#').rect(1, 3, 21, 10, 'w').rect(10, 13, 3, 1, 'w').put(['fornelliCu', 4.6, 4.2, { id: 'fornelliCu' }], ['bancone', 4.6, 7.4, { id: 'bancoRCu' }], ['libreria', 8.6, 3], ['lumeCu', 14, 2.8, { id: 'lumeCu', nofoot: 1 }], ['tavolaCu', 12, 6.6, { id: 't1' }], ['tavolaCu', 18, 6.6, { id: 't2' }], ['tavolaCu', 6, 10.8, { id: 't3' }], ['ultimaCu', 18, 10.6, { id: 'ultimaCu' }], ['sgabello', 10.2, 6.8], ['sgabello', 13.8, 6.8], ['sgabello', 16.2, 6.8], ['sgabello', 19.8, 6.8], ['sgabello', 4.2, 11], ['sgabello', 7.8, 11], ['sgabello', 19.9, 10.8], ['barile', 1.4, 3.6], ['sacchi', 1.6, 5.4], ['stufa', 20.8, 3.4], ['vaso', 14.6, 11.8]).out(), exits: [{ x: 10, y: 13, w: 3, h: 1, to: 'passoCu', tx: 22, ty: 9.2, dir: 'down' }] },
});
Object.assign(ARENAS, {
  radCu: arena('terra', 'foresta', '.', m => m.blob(8, 7, 5, 3, ',').put(['sasso', 3, 4], ['ricciCu', 12, 3.8]), AUT),
  salaCu: arena('interno', 'internoN', 'w', m => m.put(['fornelliCu', 4, 3.6], ['tavolaCu', 11, 3.7], ['stufa', 14, 3.4], ['barile', 1.6, 11.4])),
});
