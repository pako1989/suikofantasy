// Mappe e campi di battaglia di «Cose spaiate», capitolo 2. Hanno tutte un nome che finisce in Dl.
// Il paese è uno solo, disegnato una volta: la metà di là è la stessa mappa vista allo specchio (specchio), con cose diverse sopra.
import { M, MAPS, ARENAS, arena } from './maps.js';
import { stanza } from './maps19.js';
import '../art/props53.js';
const W = 30, via = { chests: [], exits: [], save: undefined }, CAMPI = ['albero', 'albero2', 'cespuglio', 'autunno'];
export const di = x => W - 1 - x;
const specchio = (o, w) => ({ rows: o.rows.map(r => [...r].reverse().join('')), props: o.props.map(([k, x, ...a]) => [k, w - 1 - x, ...a]), wood: new Set([...o.wood].map(q => { const [x, y] = q.split(','); return `${w - 1 - x},${y}`; })) });
const paese = metti => { const m = new M(W, 24, 'T'); m.rect(3, 4, 25, 17, '.').blob(14, 13, 8, 5, ':').path([[14, 13], [27, 17]], 3, ',').path([[23, 12], [23, 16]], 2, ',').path([[6, 9], [14, 13]], 2, ',').path([[4, 18], [14, 14]], 2, ',').blob(5, 13, 1.8, 1.4, 'g').blob(20, 19, 2.6, 1.2, 'g').forest(CAMPI, 53, .5, '.'); for (const y of [6, 9, 12, 15, 21]) m.put(['muroDl', 26.5, y]); return m.put(['cancelloDl', 26.5, 18, { id: 'cancelloDl' }], ['postaDl', 23, 11], ['casa2', 6, 8], ['casa', 13.4, 7], ['casa3', 9.4, 20.4], ['lampione', 17, 11], ['lampione', 21, 17.6], ...metti).out(); };
const posta = metti => ({ w: 17, metti: [['scaffaleDl', 3, 3.8], ['scaffaleDl', 5.6, 3.8], ['registroDl', 10, 6.4, { id: 'registroDl' }], ['grataDl', 15, 4.4, { id: 'grataDl' }], ['lanterna', 8, 3.8], ['torcia', 12, 1.8], ['sgabello', 13, 7.6], ['cassa', 1.8, 9.6], ...metti] });
const QUA = posta([['vaso', 2, 6.4]]), stanzaDi = o => ({ ...o, build: () => specchio(o.build(), 17) });
const forno = [['fornoDl', 4, 4.8], ['scaffaleDl', 8, 3.8], ['tavolo', 11.6, 7.4], ['sgabello', 9.8, 7.4], ['sgabello', 13.4, 7.4], ['sacchi', 14.4, 4.2], ['sacchi', 1.8, 9.4], ['lanterna', 12.4, 3.8], ['torcia', 10, 1.8]];
const mezzo = metti => new M(18, 13, '#').rect(1, 3, 16, 8, 's').put(['grataDl', 2, 4.4, { id: 'grataA' }], ['grataDl', 15, 4.4, { id: 'grataB' }], ['cassa', 5, 3.6], ['scaffaleDl', 12, 3.8], ['lanterna', 6.4, 3.6], ...metti).out();
Object.assign(MAPS, {
  quaDl: { name: 'Dirimpetto, di qua', fuori: 'prato', theme: 'terra', env: 'mattina', music: 'villaggio', ...via, build: () => paese([['pozzo', 16, 9, { id: 'pozzo' }], ['gazzaDl', 4.4, 16.6, { id: 'gazza' }], ['gattoDl', 15, 18.6, { id: 'gatto' }], ['carroDl', 9.6, 11, { id: 'carro' }], ['bucaDl', 19.6, 12, { id: 'buca' }], ['staccionata', 5, 19.6], ['fieno', 18, 6.6]]), doors: [{ x: 23, y: 11, to: 'postaQuaDl', tx: 8, ty: 8.6, dir: 'up' }], save: [18.6, 15.6] },
  daDl: { name: 'Dirimpetto, di là', fuori: 'prato', theme: 'terra', env: 'giorno', music: 'speranza', ...via, build: () => specchio(paese([['pozzo', 16, 9], ['calzeDl', 6, 8.5, { id: 'calzeDl' }], ['recintoDl', 9.6, 15.4, { id: 'recintoDl' }], ['bancarella', 17.4, 6.8], ['barile', 19.6, 11.6], ['sacchi', 15.6, 7]]), W), doors: [{ x: di(23), y: 11, to: 'postaDaDl', tx: 8, ty: 8.6, dir: 'up' }], save: [di(18.6), 15.6] },
  postaQuaDl: stanza('L\'ufficio postale, di qua', QUA.w, 12, 'cella', 'quaDl', [23, 13], QUA.metti, 'internoN'),
  postaDaDl: stanzaDi(stanza('L\'ufficio postale, di là', 17, 12, 'memoria', 'daDl', [di(23), 13], posta([]).metti, 'interno')),
  // Solo nelle scene
  fornoDl: { name: 'Il forno di Tobia', fuori: 'prato', theme: 'interno', env: 'interno', music: 'villaggio', ...via, build: () => new M(17, 12, '#').rect(1, 3, 15, 8, 'w').put(...forno).out() },
  mezzoDl: { name: 'Dentro il muro', fuori: 'prato', theme: 'forte', env: 'internoN', music: 'miniera', ...via, build: () => mezzo([]) },
  dueDl: { name: 'L\'ufficio postale', fuori: 'prato', theme: 'interno', env: 'interno', music: 'speranza', ...via, build: () => new M(22, 13, '#').rect(1, 3, 20, 9, 'w').put(['scaffaleDl', 3, 3.8], ['scaffaleDl', 18, 3.8], ['registroDl', 9.2, 6.4], ['registroDl', 12.4, 6.6], ['grataDl', 15.4, 4], ['lanterna', 6, 3.8], ['torcia', 11, 1.8], ['vaso', 19.6, 10]).out() },
  locandaDl: { ...MAPS.locandaX, ...via, env: 'internoN' },
});
Object.assign(ARENAS, {
  piazzaDl: arena('terra', 'giorno', ':', m => m.put(['muroDl', 3, 4], ['muroDl', 5, 4], ['muroDl', 7, 4], ['muroDl', 9, 4], ['muroDl', 11, 4], ['muroDl', 13, 4]), CAMPI, '.'),
  mezzoDl: arena('forte', 'internoN', 's', m => m.put(['grataDl', 2.6, 4], ['scaffaleDl', 7, 3.6], ['grataDl', 13, 4], ['lanterna', 10, 3.6])),
});
