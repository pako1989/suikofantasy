// Mappe e campi di «Fuori programma». Hanno tutti un nome che finisce in Fp. Tre paesi della Marca, un anno prima del capitolo 3, e il tendone visto da dentro.
import { M, MAPS, ARENAS, arena, largo } from './maps.js';
import '../art/props73.js';
const via = { chests: [], exits: [], doors: [] }, AL = ['autunno', 'quercia', 'autunno'];
// Uno spiazzo ai margini del paese: il tendone in mezzo, il carro giallo a destra, le case dietro
const piazza = (name, env, music, seme, tenda, ...P) => ({ name, theme: 'terra', env, music, ...via, build: () => {
  const m = new M(46, 32, 'T'); m.rect(3, 4, 40, 25, '.').path([[23, 11], [23, 27]], 4, ',').path([[3, 24], [42, 24]], 2, ',').blob(23, 16, 8, 3, ',').forest(AL, seme, .6, '.');
  return m.put(['casa', 7.6, 9.4], [tenda, 23, 12], ['carroG', 36.4, 14.4, { id: 'carro' }], ['gongFp', 28.8, 14.4, { id: 'gong' }], ['palloni', 17.2, 13], ...P).out(); } });
// Dentro il tendone: la pista ovale, il trapezio in fondo, le panche davanti
const pista = (name, env, music, ...P) => ({ name, theme: 'marmo', env, music, ...via, build: () => { const m = new M(28, 20, '#'); for (let y = 0; y < 20; y++) for (let x = 0; x < 28; x++) if (((x - 13.5) / 12.6) ** 2 + ((y - 11) / 8.2) ** 2 <= 1) m.set(x, y, 's'); m.rect(12, 18, 4, 2, 's'); return m.put(['trapezio', 13.5, 7.6], ['corda', 10, 5.4], ['corda', 17, 5.4], ['torcia', 7, 6], ['torcia', 20.4, 6], ...P).out(); } });
const T3 = [['torcia', 28.4, 19], ['torcia', 32.6, 19], ['torcia', 30.4, 22.6]];
Object.assign(MAPS, {
  montepicchioFp: piazza('Montepicchio', 'mattina', 'festa', 7301, 'tendone', ['cartelloFp', 18.4, 17.8, { id: 'cartello73' }], ['scodelleFp', 14, 21.6, { id: 'scodelle' }], ['cordeFp', 37.6, 20.6, { id: 'corde' }], ['cannoneFp', 9.4, 14.6], ['contessaFp', 7.6, 19], ...T3),
  treFontaneFp: piazza('Tre Fontane', 'piovaP', 'sera', 7302, 'tenda1Fp', ['scodellaFp', 14, 21.6, { id: 'scodella' }], ['secchiFp', 18.2, 17, { id: 'secchi' }], ['registroFp', 37.6, 20.6, { id: 'registro73' }], ['contessaFp', 7.6, 19], ['fontana', 9.6, 14], ...T3),
  salitaFp: piazza('Salitalunga', 'tramonto', 'villaggio', 7303, 'tenda2Fp', ['rastrelloFp', 18.2, 17, { id: 'rastrello' }], ['contessaFp', 8.6, 18, { id: 'freno' }], ['fieno', 12, 12.4], ['fieno', 39.6, 21], ...T3),
  discesa73Fp: piazza('Salitalunga', 'tramonto', 'festa', 7303, 'tenda2Fp', ['contessaFp', 21, 20.6], ['fieno', 12, 12.4], ['fieno', 39.6, 21], ...T3),
  altariva73Fp: pista('Circo Serafini, Altariva', 'circo', 'ninna', ['pedanaFp', 8.4, 11.4, { id: 'orme73' }], ['bauleFp', 21, 10.6, { id: 'scarpe73' }], ['contrattoFp', 17.4, 14.6, { id: 'contratto' }], ['gradinoFp', 12.6, 15.8, { id: 'panche' }]),
  pistaFp: pista('Circo Serafini', 'circo', 'festa', ['gradinoFp', 10.9, 15.8], ['gradinoFp', 16.1, 15.8], ['palloni', 5, 9.6]),
  pistaPFp: pista('Circo Serafini, sotto la pioggia', 'circo', 'festa', ['gradinoFp', 10.9, 15.8], ['gradinoFp', 16.1, 15.8], ['secchiFp', 5.6, 10], ['secchiFp', 20.4, 9.6]),
  scarpataFp: { name: 'Sotto Salitalunga', theme: 'terra', env: 'tramonto', music: 'triste', ...via, build: () => { const m = new M(34, 24, 'T'); m.rect(3, 4, 28, 17, '.').path([[30, 5], [17, 12]], 3, ',').blob(17, 13, 7, 3, ',').forest(AL, 7304, .6, '.'); return m.put(['pagliaioFp', 17, 10], ['mezzaBFp', 14, 11.4], ['mezzaAFp', 20, 11.4], ['fieno', 9.4, 9.6]).out(); } },
  ultimaFp: pista('Circo Serafini, l\'ultima sera', 'circo', 'speranza', ['torcia', 9.4, 9.4], ['torcia', 17.6, 9.4], ['gradinoFp', 10.9, 15.8], ['gradinoFp', 16.1, 15.8]),
  fuoriFp: piazza('Circo Serafini', 'mattina', 'speranza', 7305, 'tenda5Fp', ['cartelloFp', 18.4, 17.8], ['fieno', 39.6, 21]),
  codaFp: pista('Circo Serafini', 'circo', 'festa', ['carroG', 5.6, 8.4], ['palloni', 20.4, 7], ['cassa', 22, 9.4], ['cassa', 23, 10]),
});
Object.assign(ARENAS, {
  pista73Fp: arena('marmo', 'circo', 's', m => m.put(['trapezio', 8, 4], ['gradinoFp', 3, 3.8], ['gradinoFp', 13, 3.8], ['palloni', 1.6, 11])),
  discesaFp: largo(12, 'terra', 'tramonto', '.', m => m.path([[2, 8], [17, 8]], 3, ',').put(['fieno', 16, 4]), AL),
  ultima73Fp: arena('marmo', 'circo', 's', m => m.put(['trapezio', 8, 4], ['bauleFp', 2.4, 4], ['contrattoFp', 13.6, 4], ['torcia', 5, 3.8], ['torcia', 11, 3.8])),
});
