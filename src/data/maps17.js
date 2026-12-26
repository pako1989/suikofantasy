// Mappe e campi di battaglia de «La banda dei fantasmi». Hanno tutte un nome che finisce in R.
import { M, MAPS, ARENAS, arena } from './maps.js';
import './maps3.js';
import './maps7.js';
import './maps8.js';
import './maps10.js';
import '../art/props17.js';
const stanza = (name, w, h, mus, a, metti, env = 'internoN') => ({ name, fuori: 'prato', theme: 'interno', env, music: mus, build: () => { const c = (w - 3) / 2 | 0; return new M(w, h, '#').rect(1, 3, w - 2, h - 4, 'w').rect(c, h - 1, 3, 1, 'w').put(...metti).out(); }, exits: [{ x: (w - 3) / 2 | 0, y: h - 1, w: 3, h: 1, to: 'viaR', tx: a[0], ty: a[1], dir: 'down' }] });
Object.assign(MAPS, {
  viaR: { name: 'Fumogrigio, via dei Lumi', theme: 'terra', env: 'notte', music: 'ninna', build: () => { const m = new M(44, 26, '.'); m.rect(0, 0, 44, 5, 'T').rect(0, 0, 2, 26, 'T').rect(42, 0, 2, 26, 'T').rect(0, 23, 44, 3, 'T').rect(2, 12, 40, 6, 's').rect(28, 0, 4, 13, 's').rect(27, 4, 6, 8, 's');
    m.forest(['pino', 'albero2'], 23); m.put(['casa3', 20, 11], ['casaA', 7.6, 11], ['casaA2', 37, 11], ['casa2', 13.6, 10.4], ['cancelloR', 29.5, 6], ['lampione', 11, 13], ['lampione', 25, 13], ['lampione', 34, 13], ['lampione', 17.4, 18.4], ['lampione', 31, 18.4], ['lampione', 4.4, 18.4], ['panca', 21, 19], ['barile', 10.4, 12.4], ['cassa', 33.4, 12], ['cassa', 34, 19.6], ['cartello', 26.4, 12.4], ['manifesto', 16.6, 12], ['cespuglio', 9, 20.6], ['cespuglio', 26, 20.4], ['staccionata', 12, 20.4], ['staccionata', 13.1, 20.4], ['staccionata', 14.2, 20.4], ['lapide', 26, 7.4], ['lapide', 33.8, 7.4]); return m.out(); },
    exits: [{ x: 28, y: 0, w: 4, h: 2, to: 'cimiteroR', tx: 17.5, ty: 23, dir: 'up' }], doors: [{ x: 20, y: 11, act: 'ufficioR' }, { x: 37, y: 11, act: 'casaR' }, { x: 7.6, y: 11, act: 'soffittaR' }], chests: [['vr1', 40, 20.6, 'pozione', 2], ['vr2', 3.4, 20.6, 'tisana', 2]], save: [23, 16] },
  ufficioR: stanza('Ditta Requie', 17, 12, 'teatro', [20, 13.4], [['bachecaR', 5, 3, { id: 'bachecaR' }], ['scrivania', 11.4, 5.6, { id: 'scrivaniaR' }], ['poltronaR', 13.6, 4.4, { id: 'sediaR' }], ['libreria', 14.6, 3.2], ['tavolo', 4, 8, { id: 'teR' }], ['sgabello', 2.4, 8.2], ['sgabello', 5.8, 8.2], ['stufa', 1.8, 3.8], ['torcia', 8.4, 3.4], ['cassa', 14.6, 9.4], ['pilaR', 13.2, 9.6]]),
  casaR: stanza('Casa Musetta, terzo piano', 19, 13, 'memoria', [37, 13.4], [['pianoR', 9, 5.2, { id: 'pianoR' }], ['sgabello', 9, 6.6, { nofoot: 1 }], ['manifesto', 4.6, 3.4, { id: 'locandinaR' }], ['tavolo', 14.4, 6.4], ['foglio', 13.8, 8.4, { id: 'spartitoR' }], ['libreria', 15, 3.4], ['torcia', 6.6, 3.6], ['torcia', 12.2, 3.6], ['vaso', 2, 10.4], ['poltronaR', 3, 7.4], ['poltronaR', 15.6, 9.6]]),
  soffittaR: stanza('Casa Bombarda, la soffitta', 21, 13, 'miniera', [7.6, 13.4], [['bauleT', 15, 5.4, { id: 'bauleR' }], ['cassa', 3, 4.6], ['cassa', 4, 4.4], ['cassa', 17.6, 9.6], ['barile', 2, 7.6], ['foglio', 17.6, 5.4, { id: 'bricioleR' }], ['pagliericcio', 11.4, 4.6, { id: 'copertaR' }], ['stendardoB', 7, 3.4], ['libreria', 18, 3.4], ['torcia', 9, 3.6], ['martelli', 14, 3.2], ['sacchi', 2.6, 10]]),
  cimiteroR: { name: 'Il cimitero di Fumogrigio', theme: 'terra', env: 'notte', music: 'triste', build: () => { const m = new M(36, 26, '.'); m.rect(0, 0, 36, 4, '#').rect(0, 0, 2, 26, '#').rect(34, 0, 2, 26, '#').rect(0, 24, 15, 2, '#').rect(21, 24, 15, 2, '#').path([[17.5, 25], [17.5, 7]], 3, ',').path([[6, 14], [30, 14]], 2, ',');
    m.put(['cancelloR', 17.5, 24.4]); for (const y of [8, 11, 17.4, 20.4]) for (const x of [5.4, 8.6, 11.8, 23.2, 26.4, 29.6]) if (!(y === 8 && x > 28) && !(y === 20.4 && x > 26)) m.put([(x * 10 + y | 0) % 3 ? 'lapide' : 'tomba', x, y]);
    m.put(['lapide', 29.6, 8, { id: 'almaR' }], ['foglio', 27.9, 8.8, { id: 'fioriR', nofoot: 1 }], ['tomba', 5.4, 5.4, { id: 'ercoleR' }], ['tavolo', 28.4, 20.6, { id: 'registroR' }], ['lampione', 14.6, 15.8], ['lampione', 20.6, 12], ['lampione', 31, 19.4], ['pino', 13, 5.6], ['pino', 21.6, 5.6], ['secco', 32, 5.6], ['secco', 3.6, 15.6]); return m.out(); },
    exits: [{ x: 15, y: 25, w: 6, h: 1, to: 'viaR', tx: 29.5, ty: 7.4, dir: 'down' }], chests: [['cr1', 32, 22.4, 'pozione', 2], ['cr2', 4, 22.4, 'occhialiR', 1]], save: [14.2, 21.6] },
  cantinaR: { name: 'La cantina della ditta', theme: 'cella', env: 'miniera', music: 'miniera', build: () => { const m = new M(24, 18, '#'); m.rect(3, 4, 18, 11, 'r'); m.put(['torcia', 5, 3.8], ['torcia', 18, 3.8], ['pilaR', 4.6, 5.4], ['pilaR', 18.8, 5.4], ['pilaR', 4.4, 13.4], ['pilaR', 19, 13.4], ['pilaR', 8, 4.8], ['pilaR', 15.4, 4.8]); return m.out(); }, exits: [] },
});
Object.assign(ARENAS, {
  casaR: arena('interno', 'internoN', 'w', m => m.put(['pianoR', 7.4, 3.6], ['torcia', 4, 3.4], ['torcia', 11.6, 3.4], ['vaso', 1.8, 11.2], ['poltronaR', 13.6, 11.2])),
  soffittaR: arena('interno', 'internoN', 'w', m => m.put(['cassa', 2, 3.6], ['bauleT', 5, 3.6], ['stendardoB', 8.4, 3.6], ['martelli', 12, 3.4], ['sacchi', 13.4, 11.2])),
  cimiteroR: arena('terra', 'notte', '.', m => m.put(['lapide', 2.6, 3.6], ['tomba', 5.4, 3.6], ['lapide', 8.4, 3.6], ['lapide', 11, 3.6], ['tomba', 13.6, 3.6], ['lampione', 1.8, 11.4])),
  cantinaR: arena('cella', 'miniera', 'r', m => m.put(['pilaR', 2.4, 3.6], ['torcia', 5, 3.4], ['pilaR', 7.6, 3.6], ['torcia', 10.4, 3.4], ['pilaR', 13, 3.6], ['pilaR', 13.4, 11.2])),
});
