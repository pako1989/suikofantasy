// Mappe e campi di battaglia di «Consegnare a mezzanotte»: una villa sola, chiusa. Hanno tutte un nome che finisce in Gi.
import { M, MAPS, ARENAS, arena } from './maps.js';
import './maps17.js';
import '../art/props21.js';
// Una stanza con i passaggi nei muri: su, giù, sinistra e destra portano dove dice V. [verso, mappa, x, y d'arrivo, direzione]
const stanza = (name, w, h, mus, V, metti, o = {}) => {
  const c = (w - 3) / 2 | 0, r = 7, Q = { su: [c, 0, 3, 3], giu: [c, h - 1, 3, 1], sin: [0, r, 1, 3], des: [w - 1, r, 1, 3] }, U = { su: [c, 1, 3, 1], giu: Q.giu, sin: Q.sin, des: Q.des };
  return { name, fuori: 'nuvole', theme: 'interno', env: 'internoN', music: mus, build: () => { const m = new M(w, h, '#').rect(1, 3, w - 2, h - 4, o.suolo || 'w'); for (const [v] of V) m.rect(...Q[v], o.suolo || 'w'); return m.put(...metti).out(); }, exits: V.map(([v, to, tx, ty, dir]) => ({ x: U[v][0], y: U[v][1], w: U[v][2], h: U[v][3], to, tx, ty, dir })), ...o.d };
};
const A = 'atrioGi', Z = 'salaGi', K = 'cucinaGi', U = 'studioGi', S = 'serraGi', T = 'terrazzaGi';
Object.assign(MAPS, {
  terrazzaGi: { name: 'La terrazza', fuori: 'nuvole', theme: 'terra', env: 'notte', music: 'ninna', build: () => { const m = new M(31, 20, ' '); m.blob(15, 11, 13, 8, '.').rect(3, 8, 25, 8, '.').rect(12, 0, 7, 9, '.').rect(13, 0, 5, 14, 's').rect(6, 10, 19, 4, 's'); return m.put(['alianteGi', 7.6, 13.4, { id: 'alianteGi' }], ['cabinaGi', 24, 10.4, { id: 'cabinaGi' }], ['lampione', 11.6, 6], ['lampione', 18.4, 6], ['lampione', 21, 15], ['vaso', 12.2, 9], ['vaso', 17.8, 9], ['panca', 15, 15.6], ['cespuglio', 5, 9], ['cespuglio', 10, 16.4], ['pino', 25.6, 14.6]).out(); },
    exits: [{ x: 13, y: 0, w: 5, h: 1, to: A, tx: 12, ty: 12.6, dir: 'up' }], chests: [['gi1', 18.6, 16.4, 'pozione', 2]], save: [15, 11.6] },
  atrioGi: stanza('Villa Quarzi, l\'atrio', 25, 15, 'memoria', [['su', U, 11, 11.6, 'up'], ['giu', T, 15, 2.6, 'down'], ['sin', Z, 22.4, 7.6, 'left'], ['des', S, 2, 7.6, 'right']], [['ritrattoGi', 7, 3.4, { id: 'ritrattoGi' }], ['torcia', 9.4, 1.8], ['torcia', 15, 1.8], ['libreria', 18, 3.4], ['libreria', 21, 3.4], ['poltronaR', 3, 5], ['vaso', 1.6, 12], ['vaso', 22.6, 12], ['panca', 4.6, 11.6], ['cassetti', 19.6, 11.4], ['ficusGi', 9.4, 12]], { d: { save: [15.6, 9.4] } }),
  salaGi: stanza('La sala da pranzo', 25, 14, 'memoria', [['des', A, 2, 7.6, 'right'], ['su', K, 9, 9.6, 'up']], [['tavolataGi', 12, 8, { id: 'tavolataGi' }], ['sgabello', 9.4, 9.2], ['sgabello', 14.6, 9.2], ['sgabello', 9.4, 6.4], ['sgabello', 14.6, 6.4], ['ficusGi', 19, 4.4, { id: 'ficusGi' }], ['torcia', 8, 1.8], ['torcia', 16.4, 1.8], ['stufa', 4, 3.4], ['libreria', 21.4, 3.4], ['vaso', 1.6, 11], ['poltronaR', 3.4, 10.4], ['stendardoB', 6.2, 3.4]]),
  cucinaGi: stanza('La cucina', 19, 12, 'villaggio', [['giu', Z, 12, 4, 'down']], [['stufa', 5, 3.4], ['bancone', 12.6, 4.6], ['barile', 1.6, 4], ['barile', 1.6, 5.2], ['cassa', 16.6, 8.6, { id: 'dispensaGi' }], ['tavolo', 4.4, 7.6, { id: 'ricetteGi' }], ['sgabello', 2.8, 8], ['torcia', 8, 1.8], ['sacchi', 16.4, 5.4]], { d: { chests: [['gi2', 14, 8.8, 'tisana', 2]] } }),
  studioGi: stanza('Lo studio degli orologi', 23, 14, 'telaio', [['giu', A, 12, 4, 'down']], [['pendolaGi', 11, 4, { id: 'pendolaGi' }], ['scrivania', 5, 6, { id: 'scrivaniaGi' }], ['ingranaggiGi', 18, 6, { id: 'ingranaggiGi' }], ['libreria', 4, 3.4], ['libreria', 18, 3.4], ['torcia', 7.8, 1.8], ['torcia', 14.4, 1.8], ['poltronaR', 11, 6.2, { id: 'poltronaGi', nofoot: 1 }], ['foglio', 14, 8.4, { id: 'ciuffoGi' }], ['cassetti', 20, 10.6], ['vaso', 1.6, 11]]),
  serraGi: stanza('La serra', 23, 14, 'bosco', [['sin', A, 22, 7.6, 'left']], [['limoneGi', 16, 6, { id: 'limoneGi' }], ['targaGi', 18.6, 7, { id: 'targaGi' }], ['ficusGi', 4, 4.4], ['ficusGi', 7, 4.4], ['rosa', 11, 5.2], ['cespuglio', 5, 11], ['cespuglio', 9, 11.4], ['cespuglio', 20.6, 4.6], ['barile', 13, 4], ['lampione', 9.4, 6.4], ['lampione', 20.6, 10]], { suolo: 'g', d: { chests: [['gi3', 13.6, 11.4, 'pozione', 3]] } }),
});
Object.assign(ARENAS, {
  atrioGi: { ...arena('interno', 'internoN', 'w', m => m.put(['ritrattoGi', 3, 3.2], ['torcia', 5.6, 2.8], ['libreria', 8.4, 3.4], ['torcia', 11, 2.8], ['vaso', 13.6, 3.6], ['ficusGi', 1.8, 11.4])), fuori: 'nuvole' },
  studioGi: { ...arena('interno', 'internoN', 'w', m => m.put(['libreria', 3, 3.4], ['torcia', 5.4, 2.8], ['ingranaggiGi', 8, 3.6], ['torcia', 10.6, 2.8], ['libreria', 13, 3.4])), fuori: 'nuvole' },
  serraGi: { ...arena('interno', 'internoN', 'g', m => m.put(['limoneGi', 3, 3.8], ['cespuglio', 6, 3.6], ['lampione', 8.6, 3.4], ['ficusGi', 11, 3.6], ['cespuglio', 13.4, 3.6])), fuori: 'nuvole' },
});
