// Mappe e campi di battaglia di «Mentono tutti». Hanno tutte un nome che finisce in Sl.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props41.js';
const AL = ['albero', 'pino', 'albero2', 'pino'], via = { chests: [], exits: [] };
Object.assign(MAPS, {
  pietraSl: { name: 'Pietralenta', theme: 'terra', env: 'mattina', music: 'villaggio', ...via, build: () => {
    const m = new M(36, 32, 'T'); m.blob(18, 15.4, 15.4, 10.6, '.').rect(6, 14, 24, 11, '.').path([[18, 25], [18, 11]], 2, ',').path([[7, 15], [29, 15]], 2, ',').path([[27, 15], [27, 12]], 2, ',').blob(18, 15.4, 4.6, 2.8, 'k'); m.forest(AL, 41, .62, '.');
    return m.put(['locanda', 10.4, 11, { id: 'locandaS' }], ['mestoloSl', 14.8, 11, { id: 'fiato' }], ['campanaSl', 19.4, 10, { id: 'campana' }], ['casa2', 26, 11.4, { id: 'casaF' }], ['uscioSl', 26, 12.2, { id: 'filomena', nofoot: 1 }], ['panniSl', 30.4, 14, { id: 'calza' }], ['bucaSl', 14, 13.8, { id: 'buca' }], ['casa', 9.6, 20.4, { id: 'scuolaS' }], ['lavagnaSl', 13.4, 20.8, { id: 'lavagna' }], ['casa3', 25.6, 20.4, { id: 'fornoS' }], ['registroSl', 22, 20.4, { id: 'forno' }], ['pollaioSl', 30.2, 18.8, { id: 'pollaio' }], ['sentieroSl', 22.8, 8.4, { id: 'sentiero' }], ['pozzo', 20.6, 14.4], ['lampione', 15.4, 18.4], ['catastaSl', 6.4, 13.6], ['staccionata', 12, 24.4], ['staccionata', 24, 24.4]).out(); } },
  cucinaSl: { name: 'La cucina di Filomena', fuori: 'prato', theme: 'interno', env: 'interno', music: 'ninna', ...via, build: () => new M(17, 14, '#').rect(1, 3, 15, 10, 'w').put(['tavoloSl', 8.4, 8.6], ['stufa', 13.6, 3.8], ['libreria', 3, 3], ['vaso', 5, 3.6], ['cassa', 14.6, 11.6]).out() },
  rifugioSl: { name: 'Il rifugio', theme: 'terra', env: 'notte', music: 'brina', ...via, build: () => { const m = new M(26, 19, 'T'); m.blob(13, 10, 9.4, 5.6, '.').path([[13, 18], [13, 9]], 2, ','); m.forest(['pino', 'albero', 'pino', 'albero2'], 42, .6, '.'); return m.put(['capanna', 13, 7.4, { id: 'capannaS' }], ['catastaSl', 17.4, 7.6], ['lanterna', 10, 7.6]).out(); } },
});
Object.assign(ARENAS, {
  sentieroSl: arena('terra', 'notte', '.', m => m.put(['catastaSl', 4, 3.9], ['sasso', 8, 3.8], ['lanterna', 12, 3.8]), AL, '.'),
  piazzaSl: arena('terra', 'mattina', '.', m => m.blob(8, 7.4, 4.6, 2.6, 'k').put(['bucaSl', 3.4, 4], ['campanaSl', 8, 3.9], ['pozzo', 12.6, 4]), AL, '.'),
});
