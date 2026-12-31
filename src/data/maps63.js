// Mappe di «Un Vohl a tavola». Hanno tutte un nome che finisce in Vt. La sala è sempre la stessa: cambia quello che c'è in giro.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props63.js';
const via = { chests: [], exits: [] }, V0 = { nofoot: 1 }, PN = ['pinoN'];
const sala = (env, music, ...P) => ({ name: 'Casa Vohl', fuori: 'neve', theme: 'interno', env, music, ...via, build: () => new M(24, 17, '#').rect(1, 3, 22, 13, 'w').rect(6, 7, 11, 6, 'R').put(['ritrattoVt', 3, 2.3, V0], ['ritrattoBVt', 5, 2.3, V0], ['ritrattoVt', 7, 2.3, V0], ['chiodoVt', 9, 2.3, { id: 'ritratti', nofoot: 1 }], ['vetroVt', 15.6, 2.3, V0], ['vetroVt', 18, 2.3, { id: 'finestre', nofoot: 1 }], ['vetroVt', 20.4, 2.3, V0], ['stufa', 12.6, 4], ['libreria', 1.8, 4.6], ['tavolaVt', 11.5, 10, { id: 'tavola' }], ['sediaVt', 8.9, 9.8], ['sediaVt', 14.1, 9.8], ['sediaVt', 10.2, 8], ['sediaMVt', 12.8, 8, { id: 'sedia' }], ['candelabro', 1.6, 14.6], ['candelabro', 21.4, 14.6], ...P).out() });
Object.assign(MAPS, {
  salaVt: sala('internoN', 'memoria', ['pianoVt', 20, 8, { id: 'pianoforte' }]),
  salaBVt: sala('interno', 'memoria', ['pianoVt', 20, 8, { id: 'pianoforte' }], ['cartaVt', 5, 4, { id: 'carta' }], ['stivaliVt', 20.4, 13, { id: 'stivali' }]),
  salaCVt: sala('interno', 'triste', ['pianoVt', 20, 8, { id: 'pianoforte' }], ['ordineVt', 4, 6, { id: 'ordine' }], ['cestoVt', 6, 6, { id: 'telegramma' }], ['tortaVt', 19, 12, { id: 'torta' }]),
  salaDVt: sala('internoN', 'ninna', ['pianoVt', 20, 8]),
  cameraVt: { name: 'La stanza di Kasimir', fuori: 'neve', theme: 'interno', env: 'internoN', music: null, ...via, build: () => new M(13, 11, '#').rect(1, 3, 11, 7, 'w').put(['letto', 2.6, 6.2], ['vetroVt', 5, 2.3, V0], ['libreria', 10, 4.4], ['candelabro', 7.4, 4.6]).out() },
  giardinoVt: { name: 'Il giardino di casa Vohl', fuori: 'neve', theme: 'neve', env: 'neve', music: 'triste', ...via, build: () => { const m = new M(28, 19, 'T'); m.rect(3, 4, 22, 12, 'n').forest(PN, 64, .5, 'n'); for (const x of [5, 7, 9, 19, 21, 23]) m.put(['siepeVt', x, 14.6]); return m.put(['casaVt', 14, 8]).out(); } },
  giardinoNVt: { name: 'Davanti a casa Vohl', fuori: 'neve', theme: 'neve', env: 'neveT', music: 'speranza', ...via, build: () => { const m = new M(28, 19, 'T'); m.rect(3, 4, 22, 12, 'n').forest(PN, 64, .5, 'n'); for (const x of [5, 7, 9, 19, 21, 23]) m.put(['siepeVt', x, 14.6]); return m.put(['casa2Vt', 14, 8]).out(); } },
});
Object.assign(ARENAS, { giardinoVt: { ...arena('neve', 'neve', 'n', m => m.put(['siepeVt', 3, 3.8], ['siepeVt', 8, 3.8], ['siepeVt', 12.6, 3.8]), PN, 'n'), fuori: 'neve' } });
