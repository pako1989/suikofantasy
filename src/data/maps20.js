// Mappe e campi di battaglia de «Il mondo dopo», capitolo 2. Hanno tutte un nome che finisce in H.
import { M, MAPS, ARENAS, arena } from './maps.js';
import { paese, stanza } from './maps19.js';
import '../art/props20.js';
const ponte = (o, x0, x1) => { o.rows = o.rows.map((r, y) => y > 21 && y < 25 ? r.slice(0, x0) + 'b'.repeat(x1 - x0 + 1) + r.slice(x1 + 1) : r); return o; };
// L'altra sponda finisce: oltre un certo punto non c'è più niente
const resto = (x, y) => ((x - 24) / 20.6) ** 2 + ((y - 18.6) / 15.4) ** 2 + Math.sin(x * 1.7) * .05 + Math.cos(y * 2.3) * .05 < 1;
const finita = o => { o.rows = o.rows.map((r, y) => [...r].map((c, x) => resto(x, y) ? c : ' ').join('')); o.props = o.props.filter(([, x, y]) => [-1.6, 0, 1.6].every(d => resto(x + d, y) && resto(x + d, y - 1.4))); return o; };
Object.assign(MAPS, {
  spondaH: { name: 'Ponteluce, questa sponda', theme: 'terra', env: 'grigio', music: 'villaggio', build: () => ponte(paese(0, [['insegnaB', 17.6, 8.8], ['casa2', 17.6, 31], ['funeH', 21.2, 26.4, { id: 'funeH' }], ['catenaH', 23, 24, { id: 'catenaH' }], ['sgabello', 17.4, 24.8], ['cestinoX', 16.2, 24.9]]), 22, 26),
    exits: [], doors: [{ x: 14, y: 7, to: 'locandaH', tx: 11, ty: 10.6, dir: 'up' }, { x: 6, y: 12, act: 'bottegaX' }, { x: 6.4, y: 26, act: 'fucinaX' }, { x: 17.6, y: 31, act: 'casa23' }], chests: [['ha1', 45.4, 28.8, 'pozione3', 3], ['ha2', 23, 5, 'tisana3', 2]], save: [18.4, 11.4] },
  locandaH: { ...stanza('Da Brando', 23, 13, 'villaggio', 'spondaH', [14, 9], [['bancone', 5, 4.6], ['barile', 1.4, 3.6], ['stufa', 9, 3.4], ['barattoliX', 15, 3.4], ['torcia', 11.6, 1.8], ['libreria', 20.6, 3.2], ['tavoloX', 11, 7.4], ['tavolo', 4, 8.4], ['sgabello', 2.3, 8.2], ['sgabello', 5.8, 8.6], ['tavolo', 18.6, 8.4], ['sgabello', 16.8, 8.6], ['sgabello', 20.4, 8.2], ['vaso', 1.4, 11], ['barile', 12.4, 3.6, { id: 'olioH' }]]) },
  dirittaH: { name: 'Ponteluce, l\'altra sponda', fuori: 'nuvole', theme: 'terra', env: 'brinaS', music: 'sogno', build: () => finita(ponte(paese(1, [['insegnaB', 17.6, 8.8], ['funeH', 30.4, 26.8, { id: 'funeH' }], ['catenaH', 27, 24, { id: 'catenaH' }], ['garittaH', 36.6, 21.6, { id: 'garittaH' }], ['alboH', 20.4, 15.6, { id: 'alboH' }], ['manifesto', 12.2, 13.4]]), 25, 30)),
    exits: [], doors: [], foes: [['macchieH', 12, 23], ['macchieH', 38, 12]], chests: [['hb1', 33.4, 29.4, 'pozione3', 2], ['hb2', 9.6, 18.4, 'bussolaH', 1]], save: [33.4, 19.4] },
  mezzoH: { name: 'L\'Anagrafe, in mezzo al fiume', fuori: 'mare', theme: 'terra', env: 'tramonto', music: 'varco', build: () => new M(34, 20, '~').rect(0, 11, 34, 4, 'b').rect(11, 8, 12, 9, 'b').put(['anagrafeH', 16.5, 9.6, { id: 'anagrafeH' }], ['lampione', 11.4, 15.6], ['lampione', 21.6, 15.6], ['barile', 21.8, 9.4], ['cassa', 11.4, 9.4]).out() },
  anagrafeH: stanza('L\'Anagrafe', 25, 16, 'varco', 'mezzoH', [16.5, 11.4], [['libreria', 3, 3.4], ['libreria', 6.4, 3.4], ['libreria', 9.8, 3.4], ['libreria', 14.4, 3.4], ['libreria', 17.8, 3.4], ['libreria', 21.2, 3.4], ['leggioH', 12, 7.4, { id: 'leggioH' }], ['libreria', 3, 8.6], ['libreria', 21.2, 8.6], ['torcia', 8, 1.8], ['torcia', 16.2, 1.8], ['foglio', 7.4, 10.4], ['foglio', 16.8, 9.6], ['vaso', 1.4, 13.4], ['vaso', 22.8, 13.4]], 'internoN'),
});
Object.assign(ARENAS, {
  riveH: { ...arena('terra', 'grigio', 'b', m => m.rect(0, 0, 16, 3, '~').rect(0, 12, 16, 2, '~').put(['barile', 3.4, 3.6], ['lampione', 12, 3.4])), fuori: 'mare' },
  nullaH: { ...arena('terra', 'brinaS', '.', m => m.rect(0, 0, 16, 2, ' ').rect(0, 13, 16, 1, ' ').put(['cespuglio', 2.4, 3.6], ['lampione', 13, 3.4])), fuori: 'nuvole' },
  registroH: arena('interno', 'internoN', 'w', m => m.put(['libreria', 2.6, 3.4], ['libreria', 5.8, 3.4], ['libreria', 10, 3.4], ['libreria', 13.2, 3.4], ['torcia', 7.9, 2.6])),
});
