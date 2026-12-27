// Mappe e campi di battaglia de «Il mondo dopo». Hanno tutte un nome che finisce in X.
import { S } from '../state.js';
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props19.js';
// Ponteluce un anno dopo: il ponte ricostruito fa una curva che nessuno ha voluto togliere. Nel mondo di Dora è dritto
const STORTO = { 23: 0, 24: -1, 25: -1, 26: 0, 27: 1, 28: 1 };
export const paese = (dritto, extra = []) => {
  const o = MAPS.ponteluce.build(), R = o.rows.map(r => [...r]), due = !dritto && S.flags.dueponti;
  if (!dritto) for (const x in STORTO) { for (let y = 15; y < 22; y++) R[y][x] = '~'; for (let y = 17; y < 20; y++) R[y + STORTO[x]][x] = 'b'; }
  if (due) for (let x = 22; x < 32; x++) for (let y = 22; y < 25; y++) R[y][x] = 'b';
  for (let y = 20; y < 36; y++) for (let x = 30; x < 33; x++) R[y][x] = ',';
  const via = (k, x, y) => /^lapide/.test(k) || x > 28.6 && x < 33.6 && y > 24 || k === 'rosa' && x < 30 && y > 20 || due && x > 20 && x < 33 && y > 21 && y < 25;
  o.props = o.props.filter(([k, x, y]) => !via(k, x, y)).map(p => p[0] === 'barile' && p[1] === 18.6 ? ['barile', 18.6, 8, { id: 'botteX' }] : p[0] === 'bancarella' && p[1] > 15 ? ['bancarella', 18.4, 21.8, { id: 'bancoX' }] : p[0] === 'fieno' && p[1] === 43 ? ['fieno', 43, 30.4, { id: 'fienoX' }] : p[0] === 'pozzo' ? ['pozzo', 14, 18.6, { id: 'pozzoX' }] : p[0] === 'cassa' && p[2] === 13 ? ['cassa', 9.6, 13, { id: 'cassaX' }] : p[0] === 'cespuglio' && p[1] === 34 ? ['cespuglio', 34, 9, { id: 'cespoX' }] : p);
  for (const q of [...o.wood]) { const [x, y] = q.split(',').map(Number); if (x > 28 && x < 34 && y > 24) o.wood.delete(q); }
  o.rows = R.map(r => r.join('')); o.props.push(...extra); return o;
};
export const stanza = (name, w, h, mus, to, a, metti, env = 'interno') => ({ name, fuori: 'prato', theme: 'interno', env, music: mus, build: () => { const c = (w - 3) / 2 | 0; return new M(w, h, '#').rect(1, 3, w - 2, h - 4, 'w').rect(c, h - 1, 3, 1, 'w').put(...metti).out(); }, exits: [{ x: (w - 3) / 2 | 0, y: h - 1, w: 3, h: 1, to, tx: a[0], ty: a[1], dir: 'down' }] });
Object.assign(MAPS, {
  ponteX: { name: 'Ponteluce, un anno dopo', theme: 'terra', env: 'giorno', music: 'villaggio', build: () => paese(0, [['insegnaB', 17.6, 8.8], ['casa2', 19.6, 30], ['manifesto', 17.2, 13.6, { id: 'locandinaX' }], ['scarpaX', 21.6, 22.2, { id: 'scarpaX' }], ['cestinoX', 34.2, 21.6, { id: 'cestinoX' }]]),
    exits: [{ x: 30, y: 35, w: 3, h: 1, to: 'ansaX', tx: 13.5, ty: 1.8, dir: 'down' }], doors: [{ x: 14, y: 7, to: 'locandaX', tx: 11, ty: 10.6, dir: 'up' }, { x: 6, y: 12, act: 'bottegaX' }, { x: 6.4, y: 26, act: 'fucinaX' }, { x: 19.6, y: 30, act: 'casa23' }], chests: [['xp1', 45.4, 28.8, 'pozione3', 3], ['xp2', 23, 5, 'tisana3', 2]], save: [18.4, 11.4] },
  // Il mondo di Dora
  ponteDX: { name: 'Ponteluce, Festa del Ponte Dritto', theme: 'terra', env: 'festa', music: 'festa', build: () => paese(1, [['insegnaB', 17.6, 8.8]]), exits: [], doors: [] },
  locandaX: stanza('Da Brando', 23, 13, 'villaggio', 'ponteX', [14, 9], [['bancone', 5, 4.6], ['barile', 1.4, 3.6], ['stufa', 9, 3.4], ['barattoliX', 15, 3.4, { id: 'barattoliX' }], ['torcia', 11.6, 1.8], ['libreria', 20.6, 3.2], ['tavoloX', 11, 7.4], ['tavolo', 4, 8.4], ['sgabello', 2.3, 8.2], ['sgabello', 5.8, 8.6], ['tavolo', 18.6, 8.4], ['sgabello', 16.8, 8.6], ['sgabello', 20.4, 8.2], ['vaso', 1.4, 11], ['vaso', 21, 11]]),
  casaX: stanza('La casa numero ventitré', 15, 11, 'ninna', 'ponteX', [19.6, 31.6], [['disegnoX', 7, 3.1, { id: 'disegnoX' }], ['letto', 2.6, 5], ['libreria', 11.6, 3.2], ['tavolo', 11, 6.6], ['sgabello', 9.2, 6.4], ['poltronaR', 12.8, 6.4], ['stufa', 4.6, 3.4], ['foglio', 9.4, 3.8, { id: 'stipiteX' }], ['vaso', 1.4, 9]]),
  ansaX: { name: 'La strada dell\'Ansa', theme: 'terra', env: 'grigio', music: 'bosco', build: () => { const m = new M(46, 32, 'T'), via = [[13.5, 0], [13.5, 10], [17, 18], [26, 24], [40, 26], [45, 26]]; m.path(via, 5, '.').blob(14, 9, 6, 4, '.').blob(9, 19, 6, 4, '.').path([[15, 17], [9, 19]], 4, '.').blob(27, 24, 7, 4, '.').blob(38, 26, 6, 4, '.').path(via, 2, ',').blob(9, 19, 3, 2, 'g'); m.path([[22, 0], [22, 7], [27, 13], [36, 18], [46, 20]], 5, '~'); m.forest(['autunno', 'albero2', 'pino', 'autunno', 'secco'], 19);
    m.put(['cartello', 16.4, 4], ['roccia', 9.4, 9], ['cestinoX', 6.4, 18.6], ['mucchioX', 24, 26.4], ['bilanciaX', 36, 23.6, { id: 'bilanciaX' }], ['sasso', 32, 27], ['lampione', 30.6, 22.4], ['barile', 21.4, 22.2]); return m.out(); },
    exits: [{ x: 11, y: 0, w: 5, h: 1, to: 'ponteX', tx: 31, ty: 33.4, dir: 'up' }, { x: 45, y: 24, w: 1, h: 5, to: 'moloX', tx: 2.4, ty: 13, dir: 'right' }], foes: [['ansa1X', 15, 13], ['ansa2X', 21, 21], ['ansa1X', 9, 20]], chests: [['xa1', 5.6, 20.6, 'fioccoX', 1], ['xa2', 28, 26.6, 'pozione3', 2], ['xa3', 8.6, 7.4, 'tisana3', 2]], save: [28.4, 22] },
  moloX: { name: 'L\'Ansa, il molo delle cose perse', fuori: 'mare', theme: 'terra', env: 'tramonto', music: 'porto', build: () => { const m = new M(34, 24, '~'); m.rect(0, 9, 7, 8, '.').blob(3, 13, 5, 6, '.').rect(0, 12, 8, 3, ',').rect(6, 11, 22, 5, 'b').rect(12, 5, 5, 6, 'b').rect(19, 16, 6, 4, 'b').rect(24, 8, 8, 8, 'b'); m.put(...[['barcaX', 27.6, 10], ['mucchioX', 14, 6.6], ['mucchioX', 21.6, 18], ['cassa', 9, 11.4], ['barile', 10, 11.4], ['lampione', 18.4, 11.4], ['lampione', 7.6, 15.4], ['cestinoX', 24.4, 18.6], ['scarpaX', 12.4, 9.4]]).put(['cucchiaiX', 15.4, 8.6, { id: 'cucchiaiX' }]); return m.out(); },
    exits: [{ x: 0, y: 11, w: 1, h: 5, to: 'ansaX', tx: 43.4, ty: 26, dir: 'left' }], doors: [{ x: 27.6, y: 10, to: 'barcaX', tx: 7, ty: 8.6, dir: 'up' }], chests: [['xm1', 30.6, 14.4, 'pozione3', 3]], save: [20.4, 13.4] },
  barcaX: stanza('Ambulatorio Kosel', 15, 11, 'villaggio', 'moloX', [27.6, 11.6], [['letto', 11.6, 5], ['bancone', 4, 4.6], ['libreria', 7.6, 3.2], ['tavolo', 3, 7.6], ['foglio', 5.4, 7.6, { id: 'quadernoX' }], ['torcia', 9.8, 3.4], ['vaso', 13, 9]]),
});
Object.assign(ARENAS, {
  rivaX: arena('terra', 'tramonto', '.', m => { m.rect(9, 0, 7, 3, '~'); m.put(['reteX', 4, 3.4], ['cespuglio', 1.6, 11.4], ['lampione', 13.4, 11.4]); }, 1),
  ansaX: arena('terra', 'grigio', '.', m => m.put(['roccia', 2.4, 3.6], ['sasso', 13, 11.4]), 1),
  moloX: { ...arena('terra', 'tramonto', 'b', m => m.rect(0, 0, 16, 3, '~').rect(0, 0, 1, 14, '~').rect(15, 0, 1, 14, '~').rect(0, 12, 16, 2, '~').put(['mucchioX', 3.4, 3.6], ['lampione', 8, 3.4], ['barile', 11, 3.6], ['cassa', 13, 3.6])), fuori: 'mare' },
});
