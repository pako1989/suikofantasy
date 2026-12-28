// Mappe e campi di battaglia di «Una parola l'una». Hanno tutte un nome che finisce in Gf. Il paese cresce: una mappa per giorno.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props43.js';
const N = ['pinoN', 'seccoN', 'pinoN2'];
// n: quante case sono già in piedi intorno al loro stipite; p: la diciannove ha la sua porta
const paese = (n, p) => () => {
  const m = new M(38, 30, 'T'); m.rect(3, 4, 32, 22, 'n').path([[3, 16], [34, 16]], 2, '^').path([[19, 8], [19, 24]], 2, '^').blob(19, 16, 5, 3, '^').forest(N, 51, .6, 'n');
  const C = [[9, 11], [28.4, 22.6], [28.4, 11.4]]; C.forEach(([x, y], i) => m.put(i < n ? ['casaGf', x, y, { id: 'casa' + i }] : ['stipiteGf', x, y, { id: 'stipite' + i }]));
  return m.put([p ? 'portaGf' : 'stipiteGf', 14, 21, { id: 'diciannove' }], ['stipiteGf', 22.6, 23.6], ['stipiteGf', 7, 23], ['fucina', 20, 8], ['fornace', 16, 9.4, { id: 'fornace43' }], ['incudine', 17.8, 10.6, { id: 'incudine43' }], ['ceppo43Gf', 15.6, 11.4], ['chiodiGf', 23.4, 9.2, { id: 'cardini43' }], ['carroGf', 24, 13, { id: 'carro43' }], ['pozzo', 21.6, 17.6], ['macerie', 11, 24.4], ['cumulo', 32, 14], ['cumulo', 5, 13.6], ['bracere', 14.6, 13.4]).out();
};
const varco = o => ({ name: 'Varco Grigio', fuori: 'neve', theme: 'neve', env: 'neve', music: 'varco', chests: [], exits: [], ...o });
Object.assign(MAPS, {
  varco1Gf: varco({ build: paese(0) }), varco2Gf: varco({ build: paese(1) }), varco3Gf: varco({ build: paese(2) }), varco4Gf: varco({ build: paese(3, 1) }),
  lapidiGf: varco({ name: 'Le lapidi', build: () => { const m = new M(28, 20, 'T'); m.rect(3, 4, 22, 13, 'n').forest(N, 53, .6, 'n'); for (let i = 0; i < 26; i++) if (i !== 18) m.put(['lapide', 6.4 + i % 9 * 1.9, 7.6 + (i / 9 | 0) * 2.6]); return m.put(['pietra19Gf', 6.4 + 18 % 9 * 1.9, 12.8, { id: 'pietra19' }], ['cumulo', 23, 15]).out(); } }),
  festaGf: varco({ name: 'Varco Grigio, la festa', env: 'neveT', music: 'speranza', build: () => { const m = new M(30, 22, 'T'); m.rect(3, 4, 24, 15, 'n').path([[3, 12], [26, 12]], 5, '^').forest(N, 54, .6, 'n'); return m.put(['casaGf', 7.4, 9], ['casaGf', 22.6, 9], ['portaGf', 15, 8.6], ['tavolaGf', 15, 13, { id: 'tavola43' }], ['lampioneV', 11, 9.4], ['lampioneV', 19, 9.4], ['bracere', 5, 15], ['bracere', 25, 15]).out(); } }),
});
Object.assign(ARENAS, {
  nottevGf: arena('neve', 'neveT', 'n', m => m.put(['stipiteGf', 5, 3.8], ['chiodiGf', 10.6, 3.8], ['cumulo', 13.6, 3.8]), N, 'n'),
  portavGf: arena('neve', 'neve', 'n', m => m.put(['portaGf', 4, 3.8], ['casaGf', 10.4, 3.8]), N, 'n'),
});
