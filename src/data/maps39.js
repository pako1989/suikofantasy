// Mappe e campi di battaglia di «Il conto, per favore». Hanno tutte un nome che finisce in Bu.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props39.js';
const T = 'tavoloBu', loc = () => new M(22, 16, '#').rect(1, 3, 20, 12, 'w').rect(9, 14, 3, 1, 'w').put(['muroBu', 10.4, 3, { id: 'muro' }], ['bancone', 4.6, 5, { id: 'banco' }], ['stufa', 1.8, 3.8, { id: 'stufa' }], ['barattoloBu', 7.4, 4.2, { id: 'barattolo' }], ['libreria', 19.4, 3.4], ['barile', 14, 3.8], ['barile', 15, 3.6],
  [T, 4, 8.4], [T, 8.4, 8.4], [T, 13, 8.4], [T, 17.6, 8.4], [T, 4, 11.4], [T, 17.6, 11.4], ['stortoBu', 17.4, 5.8, { id: 'storto' }], ['sgabello', 6.2, 8.8], ['sgabello', 15.2, 8.6], ['sgabello', 6, 11.6], ['sgabello', 15.4, 11.8], ['vaso', 1.4, 13.4], ['vaso', 20, 13.4], ['uscioBu', 10, 14, { id: 'esci', nofoot: 1 }]).out();
const casa = (name, env, metti) => ({ name, fuori: 'prato', theme: 'terra', env, music: 'triste', chests: [], exits: [{ x: 12, y: 18, w: 4, h: 1, to: 'locBu', tx: 10, ty: 12.4, dir: 'up' }], build: () => { const m = new M(28, 19, 'T'); m.rect(4, 4, 20, 13, '.').rect(12, 16, 4, 3, ',').path([[14, 17], [14, 9]], 2, ',').forest(['quercia', 'pino'], 39, .6, '.'); return m.put(...metti, ['uscioBu', 13.5, 8.6, { id: 'uscio', nofoot: 1 }]).out(); } });
Object.assign(MAPS, {
  locBu: { name: 'Da Brando e basta', fuori: 'prato', theme: 'interno', env: 'interno', music: 'villaggio', chests: [], exits: [], build: loc },
  casaABu: casa('Il forno di Amalia', 'giorno', [['fornoOb', 13.4, 7.4], ['davanzaleBu', 9.2, 9.6, { id: 'medaglia' }], ['vasoBu', 18.4, 8.4, { id: 'vaso' }], ['scarpinaBu', 17, 11.2, { id: 'scarpina' }], ['barile', 20.6, 8.6], ['cassa', 7, 12], ['orto', 20, 13.4]]),
  casaGBu: casa('La strada di Gervaso', 'tramonto', [['casa2', 13.4, 7.4], ['sediaBu', 16.6, 9.8, { id: 'sedia' }], ['letteraBu', 10, 9.8, { id: 'lettera' }], ['panniBu', 20, 12.6, { id: 'vicina' }], ['cespuglio', 6.6, 9], ['orto', 7.6, 13], ['barile', 18.4, 7.6]]),
  casaDBu: casa('Il cortile di Dario', 'giorno', [['casa3', 13.4, 7.4], ['giaccaBu', 8, 10, { id: 'giacca' }], ['borsaBu', 16.8, 9, { id: 'borsa' }], ['paloBu', 20, 12, { id: 'palo' }], ['cassa', 19, 8], ['barile', 20.2, 8], ['sasso', 7, 14]]),
  stradaBu: { name: 'La strada di casa', fuori: 'prato', theme: 'terra', env: 'tramonto', music: 'villaggio', chests: [], exits: [], build: () => { const m = new M(26, 18, 'T'); m.rect(3, 4, 20, 10, '.').path([[3, 9], [23, 9]], 3, ',').forest(['quercia', 'pino'], 40, .6, '.'); return m.put(['staccionata', 8, 6], ['cespuglio', 18, 6.4], ['sasso', 7, 12.4], ['roccia', 20, 12.4]).out(); } },
});
Object.assign(ARENAS, {
  locBu: arena('interno', 'interno', 'w', m => m.put(['muroBu', 8, 3.6], ['tavoloBu', 3, 3.8], ['stortoBu', 12.4, 3.8])),
  stradaBu: arena('terra', 'tramonto', '.', m => m.put(['staccionata', 4, 3.8], ['cespuglio', 9, 3.8], ['roccia', 13, 3.8]), ['quercia', 'pino'], '.'),
});
