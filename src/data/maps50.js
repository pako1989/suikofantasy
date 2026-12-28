// Mappe e campi di battaglia di «Contatevi». Hanno tutte un nome che finisce in Fl.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props50.js';
const N = ['pinoN'], via = { chests: [], exits: [] }, INT = a => ({ ...a, fuori: 'neve' });
const cippo = env => ({ name: 'Passo Croce', fuori: 'nuvole', theme: 'neve', env, music: 'speranza', ...via, build: () => new M(26, 18, ' ').rect(3, 4, 20, 11, 'n').rect(1, 8, 24, 4, 'n').path([[1, 10], [24, 10]], 2, '^').put(['cippoFl', 13, 7.6], ['sassiFl', 8, 7], ['sassiFl', 18, 7.2], ['cumulo', 5, 13], ['rocciaN', 21, 13.4]).out() });
const paese = (env, music, ...P) => ({ name: 'Croce di Sotto', fuori: 'neve', theme: 'neve', env, music, ...via, build: () => { const m = new M(28, 20, 'T'); m.rect(3, 4, 22, 13, 'n').path([[3, 12], [24, 12]], 4, '^').forest(N, 52, .6, 'n'); return m.put(['casaK', 7, 8], ['casaK', 21, 8], ...P).out(); } });
Object.assign(MAPS, {
  casermaFl: { name: 'La caserma di Passo Croce', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'brina', ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').rect(7, 6, 7, 5, 'R').put(['stufaFl', 10.4, 4.6], ['finestraFl', 15, 2.2, { id: 'finestra', nofoot: 1 }], ['registroFl', 5, 4.8, { id: 'registro' }], ['foglioFl', 17.6, 8.4, { id: 'dispaccio' }], ['brandaFl', 2.6, 7.4], ['brandaFl', 2.6, 9.4], ['brandaFl', 2.6, 11.4], ['cassa', 18.6, 4.4], ['frasarioFl', 7.4, 11.6, { id: 'frasario' }], ['usciereFl', 10.4, 13.4, { id: 'fila50', nofoot: 1 }]).out() },
  crestaFl: { name: 'La cresta', fuori: 'nuvole', theme: 'neve', env: 'neveT', music: 'varco', ...via, build: () => new M(32, 16, ' ').rect(0, 6, 32, 5, 'n').rect(6, 5, 8, 7, 'n').rect(17, 5, 7, 7, 'n').put(['cumulo', 7, 6], ['sassiFl', 22, 6], ['cumulo', 28, 7]).out() },
  grottaFl: { name: 'La grotta', fuori: 'neve', theme: 'neve', env: 'neve', music: 'memoria', ...via, build: () => { const m = new M(26, 20, 'T'); m.rect(3, 4, 20, 13, 'n').blob(12, 9, 4.6, 2.6, '^').forest(N, 53, .5, 'n'); return m.put(['antroFl', 12, 6.4], ['falo', 12.4, 9], ['tombaFl', 5.6, 8.4, { id: 'tomba' }], ['segnaleFl', 20.4, 7.6, { id: 'cartello' }], ['teloFl', 8, 12.6, { id: 'bastone' }], ['bordoFl', 17.4, 5.6, { id: 'lanterne' }], ['cordaFl', 20, 12.4, { id: 'fila50' }]).out(); } },
  lagoFl: { name: 'Il lago', fuori: 'nuvole', theme: 'neve', env: 'neveT', music: 'brina', ...via, build: () => new M(32, 18, ' ').rect(0, 3, 32, 13, 'n').blob(16, 9, 14, 5.4, 'i').put(['crepaFl', 9, 6], ['crepaFl', 24, 12.6], ['cumulo', 3, 5], ['cumulo', 29, 14]).out() },
  cantonieraFl: { name: 'La casa cantoniera', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'cella', ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').rect(7, 7, 7, 4, 'R').put(['stufaFl', 4, 4.6], ['scrittaFl', 9, 2.4, { id: 'muro', nofoot: 1 }], ['festaFl', 10.4, 8.6, { id: 'bicchieri' }], ['foglioFl', 17.6, 5, { id: 'lettera' }], ['pancaFl', 3.4, 9.4, { id: 'posta' }], ['cassa', 1.8, 12.6], ['sacchi', 18.4, 12], ['finestraFl', 14.6, 2.2, { nofoot: 1 }], ['usciereFl', 10.4, 13.4, { id: 'fila50', nofoot: 1 }]).out() },
  sogliaFl: { name: 'Davanti alla cantoniera', fuori: 'neve', theme: 'neve', env: 'neveT', music: 'varco', ...via, build: () => { const m = new M(28, 18, 'T'); m.rect(3, 4, 22, 11, 'n').blob(14, 10, 6, 3, '^').forest(N, 54, .6, 'n'); return m.put(['casaK', 7, 7.6], ['cumulo', 21, 6], ['cumulo', 9, 13.4]).out(); } },
  canaloneFl: { name: 'Il canalone', fuori: 'nuvole', theme: 'neve', env: 'neveT', music: 'triste', ...via, build: () => new M(26, 16, ' ').rect(3, 4, 20, 7, 'n').put(['ciglioFl', 13, 10.8, { nofoot: 1 }], ['rocciaN', 6, 6], ['cumulo', 20, 6.4]).out() },
  prato50Fl: { name: 'Il prato', fuori: 'neve', theme: 'neve', env: 'neveT', music: 'varco', ...via, build: () => { const m = new M(28, 18, 'T'); m.rect(3, 4, 22, 11, 'n').forest(N, 55, .5, 'n'); return m.put(['cumulo', 7, 6], ['cumulo', 21, 13], ['rocciaN', 20, 6]).out(); } },
  paeseFl: paese('alba', 'festa', ['strisceFl', 14, 7.4, { nofoot: 1 }], ['festaFl', 9, 11], ['festaFl', 19.6, 14.6]),
  monumentoFl: paese('neve', 'triste', ['statuaFl', 14, 8.4]),
  cippoFl: cippo('mattina'), cippoNFl: cippo('neveT'),
  scuolaFl: { name: 'La scuola serale', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'speranza', ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').put(['stufaFl', 4, 4.6], ['lavagnaFl', 10.4, 3.4], ['vetroFl', 14.6, 2.2, { nofoot: 1 }], ['pancaFl', 6.6, 8], ['pancaFl', 14, 8], ['pancaFl', 6.6, 11.4], ['pancaFl', 14, 11.4]).out() },
});
Object.assign(ARENAS, {
  crestaFl: { ...arena('neve', 'neveT', 'n', m => m.put(['cumulo', 3, 3.8], ['sassiFl', 12.6, 3.8])), fuori: 'nuvole' },
  lagoFl: { ...arena('neve', 'neveT', 'n', m => m.blob(8, 7, 7, 4, 'i').put(['crepaFl', 3.4, 3.9], ['cumulo', 12.8, 3.8])), fuori: 'nuvole' },
  pratoFl: INT(arena('neve', 'neveT', 'n', m => m.put(['cumulo', 3, 3.8], ['rocciaN', 12.6, 3.8]), N, 'n')),
});
