// Mappe e campi di «Ferro dolce». Hanno tutti un nome che finisce in Fd. Il paese è Ponteluce, diciotto anni prima, d'inverno.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props74.js';
const via = { chests: [], exits: [], doors: [] }, PI = ['pinoN', 'pinoN2'];
const stanza = (name, W, H, env, music, ...P) => ({ name, fuori: 'neve', theme: 'interno', env, music, ...via, build: () => new M(W, H, '#').rect(1, 3, W - 2, H - 4, 'w').put(...P).out() });
// La fucina: la forgia in mezzo al muro di fondo, l'incudine davanti, il banco a sinistra
const fucina = (env, music, forgia, ...P) => stanza('La fucina di Mina', 24, 15, env, music, [forgia, 11.5, 3.8, { id: forgia === 'fornace' ? 'fuoco' : 'griglia' }], [forgia === 'fornace' ? 'incudine' : 'incudineFd', 11.5, 7, { id: 'incudine74' }], ['cassa', 1.8, 12.4], ['barile', 22, 12.6], ['sacchi', 21, 8.4], ...P);
const piazza = (env, music, ...P) => ({ name: 'Ponteluce', theme: 'neve', env, music, ...via, build: () => {
  const m = new M(46, 32, 'T'); m.rect(3, 4, 40, 25, 'n').path([[4, 18], [42, 18]], 3, ',').path([[22, 12], [22, 18]], 2, ',').rect(30, 0, 6, 32, '~').rect(29, 17, 8, 3, 'b').forest(PI, 741, .6, 'n');
  return m.put(['fucina', 8, 10], ['locanda', 21.6, 10], ['casaK2', 40.4, 8.6], ['lampioneV', 14.6, 14.4], ['lampioneV', 27.4, 15.4], ['pozzo', 17.4, 22.4], ...P).out(); } });
Object.assign(MAPS, {
  fucina74Fd: fucina('interno', 'villaggio', 'fornace', ['scatolaFd', 4, 4.4, { id: 'scatola' }], ['quadernoFd', 16.4, 4.4, { id: 'quaderno' }], ['insegnaFd', 20.2, 4.4, { id: 'insegna' }], ['bancoFd', 5, 9.4, { id: 'banco' }]),
  piazza74Fd: piazza('neve', 'villaggio', ['catenaFd', 14.4, 23, { id: 'catena' }], ['listinoFd', 26, 21.4, { id: 'listino' }], ['ruotaFd', 28.2, 12.6, { id: 'ponte' }], ['stufaPFd', 21.6, 17.4, { id: 'stufa74' }]),
  piazzaR74Fd: piazza('neve', 'villaggio', ['listinoFd', 26, 21.4], ['ruotaFd', 28.2, 12.6], ['stufaRFd', 20.4, 22]),
  mattina74Fd: piazza('mattina', 'speranza', ['ruotaFd', 28.2, 12.6], ['slittaFd', 25, 21]),
  sera74Fd: fucina('internoN', 'sera', 'fornace', ['perniFd', 4, 4.4, { id: 'perni' }], ['candelieriFd', 16.4, 4.6, { id: 'candelieri' }], ['contrattoFd', 20.2, 4.4, { id: 'contratto' }], ['panniFd', 3.4, 9.4, { id: 'vestito' }], ['sediaFd', 15, 8.4, { id: 'sedia' }]),
  buio74Fd: fucina('vetraiaN', 'triste', 'fornaceFd', ['nicchiaFd', 14.6, 4.2, { id: 'nicchia' }], ['cenereFd', 8.2, 4.8, { id: 'cenere' }], ['candelieriFd', 19, 4.6], ['bancoFd', 4, 9.4]),
  valicoFd: { name: 'Il valico', theme: 'neve', env: 'neveT', music: 'triste', ...via, build: () => { const m = new M(36, 24, 'T'); m.rect(3, 4, 30, 16, 'n').path([[0, 12], [35, 12]], 3, ',').forest(PI, 742, .6, 'n'); return m.put(['slittaFd', 21, 11.4], ['lanterna', 17.4, 9.4]).out(); } },
  cenaFd: stanza('Sopra la locanda', 16, 11, 'internoN', 'ninna', ['tavolaFd', 8, 6.4], ['libreria', 3, 3.4], ['cassa', 14, 9]),
  coda74Fd: { ...fucina('interno', 'villaggio', 'fornace', ['sediaFd', 15, 7.4], ['bancoFd', 5, 9.4], ['libreria', 18, 3.6]), fuori: 'prato' },
});
Object.assign(ARENAS, {
  valico74Fd: arena('neve', 'neveT', 'n', m => m.put(['slittaFd', 5, 3.8], ['lanterna', 11, 3.8]), PI, 'n'),
  piazza74Fd: arena('neve', 'neve', 'n', m => m.put(['listinoFd', 4, 3.8], ['pozzo', 12, 3.8]), PI, 'n'),
});
