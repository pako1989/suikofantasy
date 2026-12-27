// Mappe e campi di battaglia de «Il mondo dopo», capitolo 5. Hanno tutte un nome che finisce in Ap.
// La piana ha sei posti vuoti (POSTI): che cosa ci sorge lo decide chi gioca, e lo rimette a posto STORY.dress.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props24.js';
export const POSTI = { riva: [9, 23], colle: [36.4, 9], bosco: [37.4, 21.4], campana: [13.6, 9.4], frutteto: [23, 28], strada: [25, 10] };
export const CREPE = { ponte: [8.4, 15.4], bosco: [40.4, 16], campo: [27, 21.6] };
Object.assign(MAPS, {
  pianaAp: { name: 'La piana sotto Ponteluce', theme: 'terra', env: 'mattina', music: 'villaggio', build: () => {
    const m = new M(48, 34, 'T'); m.blob(24, 17, 19, 13, '.').rect(5, 13, 8, 14, '.').rect(0, 0, 5, 34, '~').blob(4, 17, 3, 9, '~').blob(36, 9, 6, 3.4, '.').blob(38, 20, 5, 4, '.').rect(16, 26, 14, 6, '.');
    m.path([[7, 14], [18, 14], [30, 13], [43, 15]], 2, ',').path([[22, 14], [22, 20], [23, 26]], 2, ',').blob(22, 19, 4, 2.6, ',').blob(16, 27, 3, 2, 'g').blob(33, 26, 3, 2, 'g'); m.forest(['autunno', 'albero', 'albero2', 'pino'], 31, .72);
    m.put(...Object.entries(POSTI).map(([k, [x, y]]) => ['lottoAp', x, y, { id: 'lotto_' + k }]), ['falo', 22, 18.4, { id: 'faloAp' }], ['campanaAp', 17.8, 7.4], ['meloAp', 18, 27.4], ['meloAp', 28, 28.8], ['meloAp', 27.4, 25.8], ['roccia', 32, 7.4], ['roccia', 41, 9.6], ['sasso', 39.4, 12], ['cartello', 20.4, 12.6], ['cartello', 31, 11.8], ['fagottiAp', 17.6, 17.4], ['fagottiAp', 26.6, 17], ['pentolaAp', 24.4, 18.6, { id: 'pentolaAp' }], ['relittoUd', 7.6, 18.4], ['fieno', 33, 24.6], ['cespuglio', 12.4, 18.6], ['lampione', 19.6, 21.6], ['lampione', 30.4, 15.8]);
    return m.out(); }, exits: [], chests: [['ap1', 42, 23, 'mestolinoAp', 1], ['ap2', 14.4, 27.2, 'pozione3', 3], ['ap3', 38, 13.6, 'tisana3', 3]], save: [20, 16.6] },
});
Object.assign(ARENAS, {
  pianaAp: arena('terra', 'notte', '.', m => m.rect(0, 0, 3, 2, 'g').put(['fagottiAp', 2, 3.4], ['lampione', 13.6, 4.4], ['fagottiAp', 13, 11.8]), ['autunno', 'albero2', 'pino']),
  rivaAp: { ...arena('terra', 'notte', '.', m => m.rect(0, 0, 16, 3, '~').put(['relittoUd', 3, 3.6], ['lampione', 13.4, 4])), fuori: 'mare' },
  vuotoAp: arena('terra', 'sogno', '.', m => m.put(['tavolataAp', 4, 3.8], ['tavolataAp', 11.6, 3.8], ['crepaAp', 13.4, 11.6], ['crepaAp', 2.4, 11.8]), ['secco', 'pino']),
});
