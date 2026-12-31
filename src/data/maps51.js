// Mappe e campi di battaglia di «E se fossi rimasto?». Hanno tutte un nome che finisce in Es.
import { M, MAPS, ARENAS, arena } from './maps.js';
import './maps6.js';
import '../art/props51.js';
const via = { chests: [], exits: [], doors: [], save: undefined }, AUT = ['autunno', 'pino', 'albero2', 'autunno'], NEVE = ['pinoN', 'pinoN2', 'pinoN', 'seccoN'];
// Luoghi che si vedono solo nelle scene: senza cartelli da leggere
const muta = k => () => { const b = MAPS[k].build(); return { ...b, props: b.props.filter(p => !/^cartello/.test(p[0])) }; };
Object.assign(MAPS, {
  ponteEs: { ...MAPS.ponteluce, ...via, build: muta('ponteluce'), env: 'fuoco', music: 'triste' },
  santuarioEs: { ...MAPS.santuario, ...via, music: 'ninna' },
  forteNEs: { ...MAPS.forteI, ...via, build: muta('forteI'), music: 'brina' },
  ufficioEs: { ...MAPS.ufficio, ...via, build: () => new M(14, 11, '#').rect(1, 3, 12, 7, 'w').rect(4, 5, 6, 4, 'R').put(['libreria', 2, 3, { id: 'credenza' }], ['libreria', 10.5, 3], ['scrivania', 6.5, 4.4, { id: 'cassettoEs' }], ['stendardoB', 4.4, 3.2], ['stendardoB', 8.7, 3.2], ['torcia', 1.2, 4], ['torcia', 11.9, 4], ['tavolaEs', 6.5, 7.6], ['cassa', 1.6, 8.6, { id: 'cassaEs' }]).out() },
  cenereEs: { name: 'Quello che resta di Ponteluce', fuori: 'prato', theme: 'terra', env: 'grigio', music: 'triste', ...via, build: () => { const m = new M(30, 24, 'T'); m.rect(4, 4, 22, 17, '.').blob(12, 12, 8, 5, ',').blob(17, 9, 5, 3, '^').blob(9, 15, 4, 2.6, '^').path([[22, 2], [22, 10], [15, 14], [15, 23]], 3, ',').rect(14, 20, 3, 4, ',').forest(AUT, 61, .6, '.'); return m.put(['muroEs', 9, 8, { id: 'gancio' }], ['travEs', 13.6, 7], ['macerie', 6, 11.4], ['travEs', 7, 17.4], ['macerie', 17.6, 7.6], ['ruotaEs', 21, 13, { id: 'ruote' }], ['gessoEs', 18.6, 11, { id: 'gesso' }], ['tumuloEs', 9.4, 13.6, { id: 'tumuli' }], ['tumuloEs', 11, 13.6], ['tumuloEs', 12.6, 13.6], ['tumuloEs', 9.4, 15.4], ['tumuloEs', 11, 15.4], ['tumuloEs', 12.6, 15.4], ['cavalloEs', 18.6, 17.4, { id: 'rientro51' }]).out(); } },
  boscoEs: { name: 'Il bosco a nord', fuori: 'prato', theme: 'terra', env: 'foresta', music: 'bosco', ...via, build: () => { const m = new M(30, 24, 'T'); m.path([[14, 23], [14, 17], [8, 13], [14, 9], [23, 10], [25, 6]], 5, '.').blob(15, 11, 7, 4, '.').blob(8, 14, 4, 3, '.').path([[14, 23], [14, 17], [9, 13], [14, 10], [23, 10]], 2, ',').forest(AUT, 62, .62, '.'); return m.put(['fumoEs', 15, 6.4, { id: 'fumo' }], ['bendaEs', 7, 12.4, { id: 'benda' }], ['ormaEs', 12, 14, { id: 'orme' }], ['ramiEs', 20.6, 8.8, { id: 'ramo' }], ['cavalloEs', 15.4, 18, { id: 'rientro51' }]).out(); } },
  cascataEs: { name: 'La cascata', fuori: 'neve', theme: 'neve', env: 'neve', music: 'brina', ...via, build: () => { const m = new M(30, 24, 'T'); m.rect(4, 4, 22, 17, 'n').blob(15, 10, 5, 2, 'i').blob(20, 13, 4, 2.6, 'i').path([[7, 20], [8, 14], [14, 13]], 2, ',').forest(NEVE, 63, .5, 'n'); return m.put(['roccEs', 15, 8, { id: 'vapore' }], ['impronteEs', 11, 11.4, { id: 'impronte' }], ['sassoEs', 6.6, 11, { id: 'disegno' }], ['ghiaccioEs', 19, 11.8, { id: 'ghiaccio' }], ['saleEs', 12.6, 16.4, { id: 'rientro51' }], ['cumulo', 24, 9], ['rocciaN', 5.6, 17]).out(); } },
});
Object.assign(ARENAS, {
  cenereEs: arena('terra', 'grigio', '.', m => m.blob(8, 7, 6, 3, ',').put(['travEs', 3.6, 4], ['macerie', 12.4, 4.2]), AUT, '.'),
  boscoEs: arena('terra', 'foresta', '.', m => m.blob(8, 7, 5, 3, ',').put(['ramiEs', 12.6, 4], ['bendaEs', 3.2, 4]), AUT, '.'),
  cascataEs: { ...arena('neve', 'neve', 'n', m => m.put(['cumulo', 3, 3.8], ['rocciaN', 12.8, 3.8]), NEVE, 'n'), fuori: 'neve' },
});
