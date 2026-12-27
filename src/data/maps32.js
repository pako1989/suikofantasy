// Mappe e campi di battaglia di «Traslochi celesti». Hanno tutte un nome che finisce in Tc.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props32.js';
const via = { exits: [] };

Object.assign(MAPS, {
  villaTc: { name: 'La villa', theme: 'terra', env: 'giorno', music: 'festa', ...via, build: () => { const m = new M(36, 24, 'T'); m.blob(18, 14, 16, 8, '.').rect(4, 6, 28, 13, '.').path([[18, 8], [18, 20]], 3, 's').path([[18, 16], [30, 16]], 2, 's'); m.forest(['albero', 'albero2', 'albero'], 44, .62, '.'); return m.put(['villaTc', 14, 7.4], ['palloneTc', 27, 13.4, { id: 'pallone' }], ['cespuglio', 8, 9], ['cespuglio', 21, 9], ['fioriTc', 10, 11], ['statua', 6, 12], ['lampione', 15.4, 11], ['lampione', 20.6, 11], ['pianoTc', 22.4, 13.2], ['armadioTc', 24.4, 17.6], ['servizioTc', 21, 18], ['divanoTc', 12.4, 17.4]).out(); } },
  bordoTc: { name: 'A bordo', fuori: 'nuvole', theme: 'interno', env: 'volo', music: 'festa', ...via, build: () => new M(26, 15, ' ').rect(3, 4, 20, 8, 'w').put(['bruciatoreTc', 12.6, 6.4, { id: 'bruciatore' }], ['lanterna', 3.4, 4.8], ['lanterna', 21.8, 4.8], ['sacchi', 21.6, 10.4], ['cassa', 3.4, 10.6]).out(), save: [16.4, 9.8] },
  mulinelloTc: { name: 'Mulinello', theme: 'terra', env: 'giorno', music: 'villaggio', ...via, chests: [['tc1', 4.6, 20, 'pozione', 3], ['tc2', 33.4, 17.4, 'cordaVTc', 1]], save: [15.4, 15], build: () => {
    const m = new M(41, 27, 'T'); m.blob(20, 15, 18.4, 10, '.').path([[6, 17], [35, 17]], 3, ',').path([[20, 17], [20, 9]], 2, ',').path([[31, 17], [31, 10]], 2, ',').blob(20, 16, 4.4, 3, 'k'); m.forest(['albero', 'albero2', 'albero'], 41, .62, '.');
    return m.put(['mulino', 31, 9.6, { id: 'mulinoS' }], ['casa', 11, 11.4], ['casa3', 20, 9], ['casa2', 8, 21], ['locanda', 25.4, 22.6], ['pozzo', 22.6, 14.6], ['palloneTc', 6.4, 15.6, { id: 'palloneS' }], ['fieno', 34.4, 13], ['fieno', 35.6, 14.4], ['sacchi', 28.4, 11], ['bancarella', 15, 13], ['staccionata', 33.4, 19.6], ['fioriTc', 13, 19.4], ['fioriTc', 28, 18.6]).out(); } },
  monteTc: { name: 'Monte Zitto', theme: 'terra', env: 'bianca', music: 'memoria', ...via, chests: [['tc3', 27, 18.4, 'grembTc', 1]], save: [12, 16], build: () => {
    const m = new M(38, 24, 'T'); m.blob(19, 14, 16.4, 8.6, '.').rect(11, 10, 14, 7, 's').path([[7, 17], [18, 15]], 2, 's').rect(27, 11, 5, 5, ','); m.forest(['pino', 'pino2', 'pino'], 42, .62, '.');
    return m.put(['monasteroTc', 18, 9.6, { id: 'monastero' }], ['palloneTc', 6.6, 16, { id: 'palloneS' }], ['pozzo', 24.6, 12.6], ['cavoliTc', 28, 12], ['cavoliTc', 30.6, 12], ['cavoliTc', 28, 14.2], ['erbaTc', 30.8, 14.6, { id: 'erba' }], ['panca', 14, 13], ['lanterna', 14.4, 10.2], ['lanterna', 21.6, 10.2]).out(); } },
  pratoTc: { name: 'Il Prato', theme: 'terra', env: 'mattina', music: 'speranza', ...via, save: [13, 16.4], build: () => {
    const m = new M(36, 24, 'T'); m.blob(18, 13.6, 16, 9.4, '.').blob(18, 14, 9, 4, 'g').path([[8, 17], [19, 11]], 2, ','); m.forest(['albero', 'pino', 'albero2'], 43, .62, '.');
    return m.put(['casettaTc', 19.4, 9.6, { id: 'casetta' }], ['palloneTc', 6.6, 16.4, { id: 'palloneS' }], ['fioriTc', 14, 12.4], ['fioriTc', 24, 11], ['fioriTc', 22, 17], ['staccionata', 15.4, 9.6], ['staccionata', 24, 9.4], ['albero', 28, 12.4]).out(); } },
});
Object.assign(ARENAS, {
  villaTc: arena('terra', 'giorno', '.', m => m.put(['cespuglio', 2.6, 3.8], ['armadioTc', 5, 3.9], ['pianoTc', 8.6, 3.9], ['statua', 12.6, 3.8])),
  pratoTc: arena('terra', 'mattina', '.', m => m.put(['fioriTc', 3, 3.8], ['casettaTc', 7.4, 3.6], ['fioriTc', 11, 3.9], ['fioriTc', 13.4, 11.6])),
  mulinoTc: arena('terra', 'giorno', '.', m => m.put(['mulino', 4.4, 3.8], ['fieno', 9, 3.8], ['sacchi', 11.4, 3.8], ['fioriTc', 13.4, 11.6])),
  ortoTc: arena('terra', 'bianca', '.', m => m.rect(1, 3, 14, 2, ',').put(['cavoliTc', 3, 3.8], ['cavoliTc', 6.4, 3.8], ['erbaTc', 9, 3.8], ['cavoliTc', 12, 3.8])),
  cieloTc: { theme: 'interno', env: 'volo', fuori: 'nuvole', build: () => new M(16, 14, ' ').rect(0, 3, 16, 9, 'w').put(['lanterna', 1.4, 3.6], ['bruciatoreTc', 4.4, 3.9], ['sacchi', 9.6, 3.9], ['cassa', 11.4, 3.8], ['lanterna', 14, 3.6]).out() },
});
