// Mappe di «La traduttrice». Hanno tutte un nome che finisce in Tr. La dogana è sempre la stessa stanza: cambia quello che c'è sopra i mobili.
import { M, MAPS } from './maps.js';
import '../art/props50.js';
import '../art/props62.js';
const via = { chests: [], exits: [] }, PN = ['pinoN'];
const dogana = (env, music, ...P) => ({ name: 'La dogana', fuori: 'neve', theme: 'interno', env, music, ...via, build: () => new M(25, 17, '#').rect(1, 3, 23, 13, 'w').rect(12, 3, 1, 13, '^').put(['stufaFl', 7, 4.6, { id: 'stufa' }], ['lineaTr', 12, 3.4, { id: 'linea', nofoot: 1 }], ['tavoloTr', 12, 8.6, { id: 'tavolo' }], ['sediaTr', 9.2, 8.4], ['sediaTr', 14.8, 8.4], ['sgabelloTr', 12, 6.4], ['cappelloTr', 4.4, 4.6, { id: 'risata' }], ['cameraTr', 20, 4, { id: 'camera' }], ['cassa', 1.8, 14.8], ['cassa', 22.4, 14.8], ['pancaFl', 3.6, 13], ['pancaFl', 20.4, 13], ...P).out() });
const fuori = (name, env, music, ...P) => ({ name, fuori: 'neve', theme: 'neve', env, music, ...via, build: () => { const m = new M(30, 20, 'T'); m.rect(3, 4, 24, 13, 'n').rect(3, 11, 24, 2, '^').rect(15, 4, 1, 13, 's').forest(PN, 62, .6, 'n'); return m.put(['casaK', 7.4, 8, { id: 'dogana' }], ['granaioTr', 22, 8, { id: 'stalla' }], ...P).out(); } });
Object.assign(MAPS, {
  doganaTr: dogana('interno', 'memoria', ['frasarioTr', 16.4, 4.4, { id: 'frasario' }]),
  doganaSTr: dogana('internoN', 'memoria', ['finestraFl', 15.6, 2.2, { id: 'carro', nofoot: 1 }], ['copertaTr', 17, 5, { id: 'coperta' }]),
  doganaBTr: dogana('interno', 'triste', ['elencoTr', 16.4, 4.4, { id: 'elenco' }], ['salieraTr', 20.6, 9.4, { id: 'sale' }], ['carteTr', 12, 12.8, { id: 'carte', nofoot: 1 }]),
  doganaCTr: dogana('interno', 'triste', ['foglioTr', 4, 9.4, { id: 'lettera' }], ['bozzaTr', 20.6, 9.4, { id: 'bozza' }], ['finestraTr', 15.6, 2.4, { id: 'cannoni', nofoot: 1 }]),
  scuolaTr: dogana('mattina', 'speranza', ['lavagnaFl', 16.4, 4.4], ['pancaFl', 6.6, 13], ['pancaFl', 17, 13]),
  stanzaTr: { name: 'La stanza degli ospiti', fuori: 'neve', theme: 'interno', env: 'internoN', music: null, ...via, build: () => new M(15, 12, '#').rect(1, 3, 13, 8, 'w').rect(7, 3, 1, 8, '^').put(['lineaTr', 7, 2.2, { nofoot: 1 }], ['letto', 7, 6.8], ['finestraFl', 3.4, 2.2, { nofoot: 1 }], ['copertaTr', 11.4, 4.8]).out() },
  granaioTr: { name: 'La stalla', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'triste', ...via, build: () => new M(17, 13, '#').rect(1, 3, 15, 9, 'w').rect(8, 3, 1, 9, '^').put(['fienoTr', 2.6, 4.8], ['fienoTr', 5.4, 4.8], ['fienoTr', 13.6, 4.8], ['fienoTr', 13.4, 10.6], ['lanterna', 8.4, 5]).out() },
  cortileNTr: fuori('Il cortile della dogana', 'neveT', null, ['carroTr', 13.4, 15]),
  cortileTr: fuori('Il cortile della dogana', 'mattina', 'triste', ['carroTr', 13.4, 8.8], ['cannoniTr', 23.4, 15]),
  cannoniTr: fuori('Il cortile della dogana', 'neveT', null, ['cannoniTr', 15.4, 9.4], ['carroTr', 6, 14.6]),
  pratoTr: { name: 'Il Prato Alto', fuori: 'prato', theme: 'terra', env: 'mattina', music: 'speranza', ...via, build: () => { const m = new M(28, 18, 'T'); m.rect(3, 4, 22, 11, '.').rect(13, 4, 1, 11, 's').forest(['pino', 'pino2'], 63, .6); return m.put(['muccaTr', 7, 7.4], ['muccaBTr', 11.4, 12.6], ['muccaTr', 17.4, 6.4], ['muccaBTr', 21, 10], ['muccaTr', 6, 13]).out(); } },
});
