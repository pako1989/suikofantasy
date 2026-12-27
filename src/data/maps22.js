// Mappe e campi di battaglia de «Il mondo dopo», capitolo 3. Hanno tutte un nome che finisce in Ud.
import { M, MAPS, ARENAS, arena } from './maps.js';
import { stanza } from './maps19.js';
import '../art/props22.js';
const chiusa = m => ({ ...m, exits: [] }), neve = m => ({ ...chiusa(m), fuori: 'neve' });
Object.assign(MAPS, {
  // Il fiume si è alzato in piedi: in mezzo, l'aula
  lettoUd: { name: 'Il letto del fiume', fuori: 'mare', theme: 'terra', env: 'mattina', music: 'varco', build: () => { const m = new M(46, 22, '~'); m.path([[0, 11], [9, 10], [18, 11], [27, 11], [36, 10], [43, 11]], 8, 's').blob(24, 11, 11, 6, 's').blob(8, 10, 5, 5, 's').blob(40, 11, 4.4, 5, 's').path([[0, 11], [12, 11], [24, 12]], 3, ':').blob(24, 12, 5, 2.4, ':');
    m.put(['pilaUd', 17.6, 7.4], ['pilaUd', 31, 7.4], ['bancoUd', 24, 8], ['portinaUd', 34.4, 7.6, { id: 'portinaUd' }], ['sgabello', 28.6, 10.6], ['relittoUd', 5.4, 7.4], ['relittoUd', 38.6, 14], ['relittoUd', 13, 14.4], ['mucchioX', 11, 7.2], ['scarpaX', 9, 13.2], ['scarpaX', 9.9, 13.7], ['scarpaX', 8.2, 13.9], ['reteX', 41.4, 8.4], ['barile', 36.6, 14.6], ['cassa', 20, 15.2], ['roccia', 28.4, 15.6], ['sasso', 15.4, 15.6], ['sasso', 33, 13.6], ['cestinoX', 13.4, 7]); return m.out(); },
    exits: [{ x: 0, y: 8, w: 1, h: 7, to: 'locandaUd', tx: 11, ty: 10.6, dir: 'up' }], foes: [['cifreUd', 6, 12], ['cifreUd', 40, 12]], chests: [['ub1', 42.4, 12.6, 'pozione3', 3], ['ub2', 3.4, 9, 'tisana3', 2], ['ub3', 36.4, 8.4, 'gessettoUd', 1]], save: [21, 14] },
  locandaUd: stanza('Da Brando', 23, 13, 'villaggio', 'lettoUd', [2.2, 11], [['bancone', 5, 4.6], ['barile', 1.4, 3.6], ['stufa', 9, 3.4], ['barattoliX', 15, 3.4], ['torcia', 11.6, 1.8], ['libreria', 20.6, 3.2], ['tavoloX', 11, 7.4], ['seggioUd', 14.4, 7.6, { id: 'seggioUd' }], ['tavolo', 4, 8.4], ['sgabello', 2.3, 8.2], ['sgabello', 5.8, 8.6], ['postiUd', 18.6, 8.4, { id: 'postiUd' }], ['sgabello', 16.8, 8.6], ['vaso', 1.4, 11]]),
  // I ricordi: nessuna uscita, si esce solo quando finiscono
  locandaNUd: neve(stanza('Da Brando, una sera di neve', 21, 13, 'ninna', 'lettoUd', [2, 11], [['bancone', 4, 4.6], ['stufa', 9, 3.4], ['tavolo', 11.6, 5.2, { id: 'tStufa' }], ['tavoloX', 14.6, 9.4, { id: 'tStorto' }], ['seggioUd', 17.8, 9.4, { id: 'seggioUd' }], ['tavolo', 5.4, 9.8, { id: 'tPorta' }], ['tavolo', 17.4, 5.2, { id: 'tAngolo' }], ['torcia', 7, 1.8], ['torcia', 14, 1.8], ['libreria', 15, 3.2], ['barile', 1.4, 3.6], ['vaso', 1.4, 11], ['vaso', 18.8, 11]], 'internoN')),
  lettiUd: chiusa(stanza('Il fienile dei Morandi, in marzo', 21, 12, 'ninna', 'lettoUd', [2, 11], [['malatoUd', 3.4, 5.4, { id: 'letto0' }], ['malatoUd', 7.8, 5.4, { id: 'letto1' }], ['malatoUd', 12.2, 5.4, { id: 'letto2' }], ['malatoUd', 16.6, 5.4, { id: 'letto3' }], ['tinozzaX', 9.8, 9], ['fieno', 2.6, 9.6], ['sgabello', 14.6, 5.4], ['barile', 18.8, 9.4], ['torcia', 5.6, 1.8], ['torcia', 14.4, 1.8]], 'internoN')),
  cimaUd: { ...MAPS.torre, name: 'La torre', exits: [], build: () => { const o = MAPS.torre.build(); o.props = [...o.props, ['funeC', 13.4, 7.6, { id: 'funeUd' }]]; return o; } },
});
const acqua = (m, ...p) => m.rect(0, 0, 16, 3, '~').rect(0, 12, 16, 2, '~').put(...p);
Object.assign(ARENAS, {
  lettoUd: { ...arena('terra', 'mattina', 's', m => acqua(m, ['relittoUd', 3.4, 3.6], ['mucchioX', 12, 3.6], ['sasso', 7.6, 3.4])), fuori: 'mare' },
  numeroUd: { ...arena('terra', 'tramonto', 's', m => acqua(m, ['pilaUd', 3, 3.8], ['pilaUd', 12.6, 3.8], ['roccia', 7.8, 3.4])), fuori: 'mare' },
});
