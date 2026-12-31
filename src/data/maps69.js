// Mappe e campi di «Bandiera gialla». Hanno tutti un nome che finisce in Qr.
import { M, MAPS, ARENAS, largo } from './maps.js';
import '../art/props69.js';
const via = { chests: [], exits: [], doors: [] }, NAVE = 'La Fiduciosa';
// La nave all'ancora, e il molo a destra, dall'altra parte dell'acqua
const ponte = (env, music, ...metti) => ({ name: NAVE, fuori: 'mare', theme: 'citta', env, music, ...via, build: () => {
  const m = new M(46, 20, '~'); m.rect(4, 6, 20, 8, 'w').rect(24, 7, 2, 6, 'w').rect(26, 8, 1, 4, 'w').rect(35, 2, 11, 17, 'm'); for (let x = 4; x < 24; x += 2) m.put(['murata', x + .5, 5.4], ['murata', x + .5, 13.6]);
  return m.put(['maestra', 14, 9.6], ['timone', 5.6, 9], ['barile', 23, 6.6], ['cassa', 4.6, 12.4], ['lanterna', 9, 13], ['lanterna', 24.6, 8], ['casaK', 41, 6], ['casaK2', 42, 13], ['lampioneV', 36.4, 6.4], ['lampioneV', 36.4, 14], ['barile', 37.6, 16.4], ...metti).out(); } });
const SCOPERTA = [['bandieraQr', 18.4, 7, { id: 'bandiera' }], ['registroQr', 9.6, 6.8, { id: 'registro' }], ['cassettaQr', 21, 6.8, { id: 'cassetta' }], ['botolaD', 11.4, 11.6, { id: 'botola', nofoot: 1 }]];
const NOTTE = [['bandieraQr', 18.4, 7, { id: 'bandiera' }], ['gallettaQr', 9.6, 6.8, { id: 'galletta' }], ['registroQr', 21, 6.8, { id: 'provvida' }], ['lanciaQr', 8.4, 12.8, { id: 'lancia' }], ['cordaQr', 25, 10.4, { id: 'corda' }], ['botolaD', 13.4, 12, { nofoot: 1 }]];
const sotto = (nome, fuori, ...metti) => ({ name: nome, fuori, theme: 'interno', env: 'internoN', music: 'ninna', ...via, build: () => new M(26, 13, '#').rect(1, 3, 24, 9, 'w').put(['cuccettaQr', 3.4, 4.6, { id: 'c1' }], ['cuccettaQr', 8, 4.6, { id: 'c2' }], ['cuccettaQr', 3.4, 9.8, { id: 'c3' }], ['cuccettaQr', 8, 9.8, { id: 'c4' }], ['stufa', 11.6, 4.2], ...metti).out() });
const molo = (env, music, ...metti) => ({ name: 'Calaferma', fuori: 'mare', theme: 'neve', env, music, ...via, build: () => new M(34, 24, '~').rect(6, 4, 28, 16, 'n').rect(6, 9, 28, 4, 'm').put(['casaK', 14, 6.6], ['casaK2', 21, 6.6], ['casaK', 28.4, 6.6], ['casaK2', 30, 17.6], ['lampioneV', 10, 8.4], ['lampioneV', 24.6, 8.4], ['barile', 7, 7], ['cassa', 8.4, 6.6], ...metti).out() });
Object.assign(MAPS, {
  ponteQr: ponte('grigio', 'triste', ...SCOPERTA), ponteNQr: ponte('neveT', 'ninna', ...NOTTE), ponteAQr: ponte('albaT', 'triste', ...NOTTE),
  sottoQr: sotto('Sotto coperta', 'mare', ['lumeQr', 13.4, 9.6, { id: 'lume' }], ['termoQr', 6, 7.6, { id: 'termometro' }], ['vassoioQr', 17, 6.4, { id: 'vassoio' }], ['gabbianoQr', 22, 9.6, { id: 'gabbiano' }], ['calderone', 20.6, 4.8], ['barile', 23.6, 4.6], ['sacchi', 23, 6.6], ['lanterna', 15, 4]),
  corsiaTQr: sotto('La scuola di Calaferma', 'neve', ['lumeQr', 13.4, 9.6], ['cuccettaQr', 17, 4.6], ['cuccettaQr', 21.6, 4.6], ['cuccettaQr', 17, 9.8], ['cuccettaQr', 21.6, 9.8]),
  stivaQr: { name: 'La stiva', fuori: 'mare', theme: 'interno', env: 'internoN', music: 'miniera', ...via, build: () => new M(30, 14, '#').rect(1, 3, 28, 10, 'w').put(['sacchiQr', 3.6, 5], ['sacchiQr', 7.6, 5], ['sacchiQr', 11.6, 5], ['sacchiQr', 3.6, 11.4], ['sacchiQr', 8, 11.6], ['saccoQr', 9.6, 7.6, { id: 'sacco' }], ['trappolaQr', 14.6, 6, { id: 'topi' }], ['campanaQr', 17.4, 5.2, { id: 'campana' }], ['bottaQr', 14.4, 11.4, { id: 'botte' }], ['amacaD', 22, 4.8, { id: 'castello' }], ['amacaD', 26, 4.8], ['amacaD', 22, 11.6], ['amacaD', 26, 11.6], ['lanterna', 12.6, 9], ['lanterna', 20, 7.6]).out() },
  moloCQr: molo('grigio', 'triste'), moloQr: molo('grigio', 'triste', ['campanaQr', 11.6, 14.6], ['carrettoQr', 18, 15]), moloNQr: molo('neveT', 'ninna', ['sediaQr', 12.4, 12]), moloGQr: molo('albaT', 'speranza', ['campanaQr', 11.6, 14.6], ['gallettaQr', 18, 15.4]),
});
const campo = env => largo(9, 'citta', env, 'w', m => m.put(['maestra', 8, 3.9], ['murata', 2.5, 3.4], ['murata', 4.5, 3.4], ['murata', 6.5, 3.4], ['murata', 10.5, 3.4], ['murata', 12.5, 3.4], ['lanterna', 3, 4], ['barile', 13.4, 4.2]));
Object.assign(ARENAS, { ponteNQr: campo('neveT'), ponteAQr: campo('albaT') });
