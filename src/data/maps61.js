// Mappe e campi di battaglia di «La versione ufficiale». Hanno tutte un nome che finisce in Vu.
// Ogni campo c'è due volte con le stesse pietre: con la L è quello del libro.
import { M, MAPS, ARENAS, largo, muro } from './maps.js';
import '../art/props61.js';
const AL = ['albero', 'albero2', 'albero3', 'autunno'], via = { chests: [], exits: [] };
const colle = (name, env, music, mulino, ...P) => ({ name, theme: 'terra', env, music, ...via, build: () => { const m = new M(28, 20, 'T'); m.rect(3, 4, 22, 13, '.').blob(14, 12, 7, 3, ','); return m.forest(AL, 61, .55).put([mulino, 14, 6.6], ...P).out(); } });
const archivio = (env, ...P) => ({ name: 'L\'Archivio di Montefosco', fuori: 'prato', theme: 'interno', env, music: 'villaggio', ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').put(...[2.6, 4.8, 7, 9.2, 11.4, 13.6, 15.8, 18].map(x => ['libreria', x, 4.4]), ['scrittoioVu', 10.4, 9, { id: 'scrivania61' }], ['sgabello', 8, 8.4], ['usciereFl', 10.4, 13.4, { nofoot: 1 }], ...P).out() });
const mulino = env => ({ name: 'Dentro il mulino', fuori: 'prato', theme: 'interno', env, music: 'varco', ...via, build: () => new M(23, 15, '#').rect(1, 3, 21, 11, 'w').put(['macinaPo', 6, 5], ['sacchi', 9.4, 4.4], ['sacchi', 3, 12], ['sacchi', 12, 4.4], ['sacchi', 14.6, 4.6], ['sacchi', 19.4, 6], ['barile', 20, 12.4], ['falo', 3.4, 7.4], ['falo', 17.4, 4.6], ['falo', 7.4, 13]).out() });
Object.assign(MAPS, {
  archivioVu: archivio('interno', ['registroVu', 4.4, 9, { id: 'infermeria' }], ['dispensaVu', 16.4, 8.4, { id: 'dispensa' }], ['cartelleVu', 3.4, 12.4, { id: 'locanda' }]),
  archivioNVu: archivio('internoN', ['leggioH', 14.6, 9.4, { id: 'leggio' }], ['registroVu', 7.4, 11.4, { id: 'registro' }]),
  piazzaVu: { name: 'Montefosco', theme: 'terra', env: 'giorno', music: 'villaggio', ...via, build: () => { const m = new M(30, 21, 'T'); m.rect(3, 4, 24, 14, '.').rect(8, 8, 14, 8, 's').path([[14, 17], [14, 20]], 3, ','); return m.forest(AL, 62, .55).put(['casa', 5.4, 6.6], ['casa3', 23.6, 6.6], ['casa2', 11.6, 6.4, { id: 'osteria61' }], ['statuaVu', 16.8, 10.4, { id: 'statua' }], ['lapideVu', 21.4, 10.6, { id: 'lapide' }], ['scalpelliVu', 8.8, 13.4, { id: 'scalpelli' }], ['bandierinaOb', 14.8, 7.8], ['bandierinaOb', 19.4, 7.8], ['lampione', 22.4, 14.6], ['lampione', 7, 9.4]).out(); } },
  osteriaVu: { name: '«Ai Quaranta»', fuori: 'prato', theme: 'interno', env: 'internoN', music: 'villaggio', ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').put(['bancone', 5, 5.4], ['stufa', 17.6, 4.8], ['tavoloCarteVu', 10.8, 8.6], ['tavolo', 4.4, 11.4], ['tavolo', 16.6, 12], ['barile', 1.8, 5], ['torcia', 10.4, 3], ['usciereFl', 10.4, 13.4, { nofoot: 1 }]).out() },
  collinaVu: colle('La collina del mulino', 'giorno', 'villaggio', 'rovinaVu', ['tomba', 20.4, 10, { id: 'tomba' }], ['libroVu', 8.4, 10.4, { id: 'pagina' }], ['contiVu', 17.4, 13.2, { id: 'conti' }]),
  collinaTVu: colle('La collina del mulino', 'tramonto', 'memoria', 'rovinaVu', ['fossaVu', 20.4, 10], ['quadernoVu', 16.4, 10.4, { id: 'quaderno' }], ['foglioVu', 9, 12.8, { id: 'ordine' }]),
  // la stessa collina, trent'anni prima: nel libro e com'era
  colleLVu: colle('Montefosco, capitolo primo', 'mattina', 'guerra', 'mulinoVu'), colleVu: colle('Montefosco, 3 novembre', 'pioggiaLt', 'triste', 'mulinoVu'),
  mulinoLVu: mulino('internoN'), mulinoVu: mulino('fuoco'),
  albaLVu: colle('Montefosco, capitolo terzo', 'alba', 'guerra', 'mulinoVu'), pratoVu: colle('Montefosco, prima dell\'alba', 'pioggiaLt', 'memoria', 'rovinaVu', ['coperteVu', 9, 12.6], ['coperteVu', 18.4, 13], ['coperteVu', 17.4, 9.6]),
  albaVu: colle('Montefosco, 4 novembre', 'mattina', 'memoria', 'rovinaVu', ['pentolaVu', 12.4, 9.2], ['coperteVu', 8.4, 13.4], ['coperteVu', 7.6, 9.6]),
});
const colleA = env => largo(14, 'terra', env, '.', m => m.blob(10, 8, 7, 3, ',').put(['mulinoVu', 17.4, 3.6], ...muro('sasso', [[5, 1], [8, 4], [10, 1]])), AL);
const albaA = env => largo(13, 'terra', env, '.', m => m.blob(9, 8, 6, 3, ',').put(['cespuglio', 3.4, 3.6], ...muro('sasso', [[5, 4], [8, 1]])), AL);
const mulinoA = env => ({ theme: 'interno', env, fuori: 'prato', build: () => new M(20, 14, '#').rect(1, 3, 18, 9, 'w').put(['macinaPo', 10, 3.8], ['barile', 1.8, 4], ...muro('sacchi', [[4, 0], [4, 5], [8, 0], [8, 5]])).out() });
Object.assign(ARENAS, { colleLVu: colleA('mattina'), colleVu: colleA('pioggiaLt'), mulinoLVu: mulinoA('internoN'), mulinoVu: mulinoA('fuoco'), albaLVu: albaA('alba'), albaVu: albaA('mattina') });
