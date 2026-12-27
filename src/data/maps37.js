// Mappe e campi di battaglia di «Trenta sere»: una discarica, e basta. Hanno tutte un nome che finisce in Lt.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props37.js';
const monti = [['rottamiLt', 3, 4.4], ['rottamiLt', 6.4, 3.8], ['rottamiLt', 10, 4.2], ['rottamiLt', 22, 4], ['rottamiLt', 25.4, 4.6], ['rottamiLt', 3, 9], ['rottamiLt', 3.4, 13], ['rottamiLt', 26, 9], ['rottamiLt', 4, 17.6], ['rottamiLt', 25.8, 17.4]];
Object.assign(MAPS, {
  discaLt: { name: 'La discarica', theme: 'terra', env: 'notte', music: 'cella', exits: [], chests: [], build: () => { const m = new M(30, 21, 'T'); m.rect(1, 3, 28, 16, ',').forest(['pino', 'pino2'], 81, .6, ','); return m.put(...monti, ['pressaLt', 16, 4.6, { id: 'pressa' }], ['lavatriceLt', 8.6, 13.4, { id: 'lavatrice' }], ['murettoLt', 19.4, 14.4, { id: 'piatto' }], ['cucciaLt', 22.6, 12, { id: 'cuccia' }], ['registroLt', 19.6, 6.4, { id: 'registro' }], ['pozzaLt', 9, 9, { id: 'pozza', nofoot: 1 }], ['scatolaLt', 14.6, 10.4, { id: 'scatola' }], ['lampioneLt', 11, 8.2], ['lampioneLt', 23.6, 14.6], ['cassa', 12.6, 11.4, { id: 'posto' }], ['tendaLt', 21, 17.4, { id: 'teloLt' }]).out(); } },
});
Object.assign(ARENAS, {
  discaLt: arena('terra', 'notte', ',', m => m.put(['rottamiLt', 3, 3.8], ['lavatriceLt', 7, 3.8], ['rottamiLt', 12, 3.8]), ['pino', 'pino2'], ','),
  nastroLt: arena('terra', 'notte', ',', m => m.put(['rottamiLt', 2.6, 3.8], ['lampioneLt', 6, 3.8], ['rottamiLt', 9.4, 3.8], ['lampioneLt', 13, 3.8]), ['pino', 'pino2'], ','),
});
