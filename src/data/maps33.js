// Mappe e campi di battaglia di «Pronto, chi parla?». Hanno tutte un nome che finisce in Lz.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props33.js';

Object.assign(MAPS, {
  centraleLz: { name: 'La centrale', theme: 'interno', env: 'internoN', music: 'memoria', exits: [{ x: 7, y: 11, w: 3, h: 1, to: 'paeseLz', tx: 12, ty: 10, dir: 'down' }], build: () => new M(18, 12, '#').rect(1, 3, 16, 8, 'w').rect(7, 11, 3, 1, 'w').put(['quadroLz', 8.6, 4.2, { id: 'quadro' }], ['stufa', 15.4, 3.6], ['libreria', 2.8, 3.4], ['sgabello', 8.6, 5.8], ['tavolo', 13.4, 8.6], ['cassa', 1.6, 9.8], ['lanterna', 5, 3.4], ['lanterna', 12.2, 3.4]).out() },
  paeseLz: { name: 'Passo Cornice', theme: 'terra', env: 'giorno', music: 'villaggio', save: [18.6, 15.4], chests: [['lz1', 18, 21.4, 'pozione', 3], ['lz2', 34.2, 6.6, 'cuffiaLz', 1]], exits: [{ x: 17, y: 0, w: 5, h: 1, to: 'altaLz', tx: 7, ty: 24.4, dir: 'up' }], build: () => {
    const m = new M(38, 26, 'T'); m.blob(19, 14, 17.4, 10, '.').path([[19, 0], [19, 21]], 3, 's').path([[6, 16], [32, 16]], 3, 's').path([[30, 16], [33, 7]], 2, ',').blob(19, 16, 5, 3, 's'); m.forest(['pino', 'albero', 'pino2'], 51, .62, '.');
    return m.put(['centraleELz', 12, 8.4, { id: 'centraleS' }], ['locanda', 27, 10.4], ['casa2', 7, 13], ['casa3', 10.6, 21], ['casa', 28.6, 21.4], ['pozzo', 21.4, 14.6], ['paloLz', 16.4, 6.4], ['paloLz', 16.4, 12.6], ['paloLz', 22.4, 19.8], ['sacchi', 13.6, 20.6], ['staccionata', 33, 12.6], ['fieno', 34, 14], ['lampione', 16.2, 17.8], ['lampione', 23.8, 13.4], ['bancarella', 7.6, 17.8]).out(); } },
  altaLz: { name: 'La strada alta', theme: 'terra', env: 'grigio', music: 'varco', save: [13.4, 17.4], chests: [['lz3', 23.4, 16.4, 'scarponeLz', 1], ['lz4', 4.6, 11.4, 'tisana', 2]], exits: [{ x: 4, y: 25, w: 6, h: 1, to: 'paeseLz', tx: 19, ty: 2.4, dir: 'down' }], build: () => {
    const m = new M(36, 26, 'T'); m.path([[7, 25], [7, 20], [16, 18], [18, 11], [28, 8]], 4, '.').blob(14, 18, 6, 4, '.').blob(24, 17, 4, 3, '.').blob(7, 12, 4.4, 3.4, '.').path([[9, 17], [7, 12]], 3, '.').path([[18, 17], [24, 17]], 3, '.').blob(27, 8, 7, 4.6, '.').path([[7, 25], [7, 20], [16, 18], [18, 11], [27, 9]], 2, ','); m.forest(['pino', 'pino2', 'pino'], 52, .6, '.');
    return m.put(['paloLz', 10, 22], ['paloLz', 15, 15.4], ['paloVLz', 20.4, 9.4, { id: 'palo27' }], ['portaLz', 28, 7.6, { id: 'portaR' }], ['caminoLz', 31, 7], ['macerie', 25.6, 6.4], ['macerie', 30.6, 10.6], ['roccia', 23.6, 11.4], ['roccia', 12.4, 14], ['roccia', 5, 14.6], ['sasso', 26, 15.4]).out(); } },
});
Object.assign(ARENAS, {
  paloLz: arena('terra', 'grigio', '.', m => m.put(['paloVLz', 3, 3.8], ['roccia', 7, 3.8], ['sasso', 11, 3.8], ['pino', 14, 3.8])),
  casaLz: arena('terra', 'grigio', '.', m => m.put(['caminoLz', 3.4, 3.8], ['portaLz', 7, 3.7], ['macerie', 11.4, 3.8])),
  viaLz: arena('terra', 'notte', 's', m => m.put(['lampione', 2.4, 3.7], ['paloLz', 6, 3.7], ['bancarella', 10, 3.8], ['lampione', 13.6, 3.7])),
  montagnaLz: arena('terra', 'notte', '.', m => m.put(['paloVLz', 4, 3.8], ['roccia', 9, 3.8], ['portaLz', 12.4, 3.7])),
});
