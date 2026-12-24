// L'ultimo treno per il Nord: mappe e arene. Il treno è una mappa sola: bagagliaio, prima classe, ristorante, terza classe, macchina.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props8.js';
const MAI = 'mai', chiusa = (e, no) => ({ ...e, need: MAI, no }), NEVE = ['pinoN', 'pinoN2', 'pinoN3', 'pinoN', 'seccoN'];
// I vagoni: prima e ultima colonna di pavimento. Da sinistra (coda) a destra (testa)
export const VAGONI = { bagagli: [2, 17], prima: [20, 37], risto: [40, 57], terza: [60, 77], macchina: [80, 90] };
const F = (...X) => X.map(x => ['finestraT', x, 3.2, { nofoot: 1 }]);
const gola = rotto => { const m = new M(34, 22, 'T'); m.rect(0, 4, 34, 13, 'n').rect(20, 0, 10, 22, '~').rect(0, 9, 34, 2, 'u'); if (rotto) m.rect(20, 9, 10, 2, '~').rect(20, 8, 2, 1, 'b').rect(20, 11, 1, 1, 'b').rect(29, 8, 1, 1, 'b'); else m.rect(20, 8, 10, 1, 'b').rect(20, 11, 10, 1, 'b'); m.forest(NEVE, 12, .62, 'n'); m.put(['locoT', 15, 10], ['vagoneT', 6.6, 10], ['vagoneT2', -1, 10], ['cumulo', 17, 14.6], ['rocciaN', 31.6, 14], ['rocciaN', 32, 6]); return m.out(); };
// Un anno dopo la stazione non ha più né treno né binari
const stazione = treno => { const m = new M(44, 24, 'T'); m.rect(0, 5, 44, 15, 'n'); if (treno) m.rect(0, 8, 44, 2, 'u'); m.rect(2, 11, 40, 5, 'v').forest(NEVE, 21, .62, 'n'); if (treno) m.put(['locoT', 35, 9], ['vagoneT3', 26.6, 9], ['vagoneT', 18.6, 9], ['vagoneT2', 10.6, 9], ['vagoneT3', 2.6, 9]); m.put(['caselloF', 9, 17.4], ['cartelloT', 21, 16.4], ['lampione', 15, 15.6], ['lampione', 28, 15.6], ['lampione', 38, 15.6], ['panca', 18, 15.8], ['casseT', 5, 12.8], ['cassa', 6.8, 13.6], ['barile', 33, 15.8], ['carrelloT', 32, 18], ['cumulo', 24.6, 17.8], ['cumulo', 3, 18], ['bracere', 24, 13.8]); return m.out(); };
Object.assign(MAPS, {
  stazioneT: { name: 'Stazione di Valfredda', theme: 'neve', env: 'neveT', music: 'brina', build: () => stazione(1),
    exits: [], doors: [{ x: 26, y: 10, act: 'sali' }], chests: [['mt1', 40.4, 14.6, 'pozione', 2]], save: [12.6, 14.6] },
  stazioneT2: { name: 'Stazione di Valfredda', theme: 'neve', env: 'albaT', music: 'villaggio', build: () => stazione(0), exits: [] },
  trenoT: { name: 'L\'ultimo treno', theme: 'interno', env: 'trenoT', music: 'lume', build: () => {
    const m = new M(93, 13, '#'); for (const [a, b] of Object.values(VAGONI)) m.rect(a, 4, b - a + 1, 6, 'w'); for (const x of [18, 38, 58, 78]) m.rect(x, 6, 2, 2, 'b'); m.rect(20, 6, 18, 2, 'R').rect(41, 5, 16, 4, 'k').rect(80, 4, 11, 6, 'b').rect(84, 10, 3, 2, 'b');
    m.put(...F(5, 12, 23, 28, 33, 43, 48, 53, 63, 68, 73));
    m.put(['casseT', 3.6, 4.6, { id: 'casse' }], ['casseT', 8, 4.6], ['bauleT', 13.4, 4.6, { id: 'baule' }], ['cassa', 16, 4.4], ['cassa', 3, 9], ['barile', 7, 9], ['bauleT', 10.6, 9], ['lanterna', 16.6, 8.6], ['orologioT', 8.6, 3.2, { nofoot: 1 }]);
    m.put(['divanoT', 22.6, 4.6, { id: 'divano1' }], ['divanoT', 33.6, 4.6, { id: 'divano2' }], ['letto', 36.4, 5.4, { id: 'cuccetta' }], ['tavoloT', 28, 4.8, { id: 'te' }], ['divanoT', 25, 9], ['divanoT', 32, 9], ['candelabro', 20.4, 4.4], ['vasoV', 37, 9]);
    m.put(['bancone', 42, 4.6, { id: 'cucina' }], ['tavoloT', 47, 4.8], ['tavoloT', 51.6, 4.8], ['tavoloT', 45, 9], ['tavoloT', 50, 9], ['tavoloT', 54.6, 9], ['sgabello', 48.6, 4.8], ['sgabello', 53.2, 4.8], ['sgabello', 43.6, 9], ['sgabello', 51.6, 9], ['orologioT', 50.4, 3.1, { nofoot: 1, id: 'orologio' }], ['stufa', 56, 4.4]);
    m.put(['panchineT', 62, 4.6], ['panchineT', 66.4, 4.6], ['panchineT', 72.6, 4.6], ['panchineT', 63, 9], ['panchineT', 68, 9, { id: 'panca3' }], ['panchineT', 74, 9], ['stufa', 76, 4.4, { id: 'stufa' }], ['retinaT', 66.4, 2.6, { nofoot: 1, id: 'retina' }], ['retinaT', 72.6, 2.6, { nofoot: 1 }]);
    m.put(['caldaiaT1', 88.4, 4.8, { id: 'caldaia' }], ['leveT', 84.6, 4.6, { id: 'leve' }], ['carboneT', 81, 4.8, { id: 'carbone' }], ['carboneT', 81, 9], ['barile', 90, 9]); return m.out(); },
    exits: [chiusa({ x: 84, y: 11, w: 3, h: 1, to: 'neveT', tx: 12, ty: 13, dir: 'down' }, 'Fuori c\'è solo neve. E io ho dei passeggeri.')], chests: [['tt1', 15, 9, 'tisana', 2], ['tt2', 57, 9, 'pozione', 3]], save: [70.4, 5] },
  neveT: { name: 'La linea, chilometro ottantuno', theme: 'neve', env: 'neveT', music: 'brina', build: () => { const m = new M(74, 24, 'T'); m.rect(0, 6, 62, 9, 'n').rect(0, 9, 74, 2, 'u').blob(24, 15, 8, 4, 'n').blob(37, 6, 7, 4, 'n').blob(48, 15, 7, 4, 'n').blob(54, 6, 6, 3.4, 'n').blob(24, 16, 4, 2, 'i').rect(62, 0, 9, 24, '~').rect(62, 9, 9, 2, 'u').rect(62, 8, 9, 1, 'b').rect(62, 11, 9, 1, 'b').rect(71, 6, 3, 9, 'n').forest(NEVE, 31, .62, 'n'); m.put(['locoT', 9, 10], ['vagoneT', .6, 10], ['segnaleT1', 57, 7.6, { id: 'segnale' }], ['caselloF', 51, 5.4], ['cumulo', 18, 7], ['cumulo', 29, 13], ['cumulo', 43, 7.4], ['rocciaN', 34, 13.4], ['rocciaN', 20.6, 13], ['cartelloT', 46.4, 5.8], ['lanterna', 27, 8, { id: 'lan1' }], ['lanterna', 39, 11.8, { id: 'lan2' }]); return m.out(); },
    exits: [chiusa({ x: 61, y: 6, w: 1, h: 9, to: 'ponteT', tx: 2, ty: 9, dir: 'right' }, 'Il ponte scricchiola. Nessuno ci mette piede finché non so perché.')], doors: [{ x: 51, y: 5, act: 'casello' }], chests: [['nt1', 25, 17, 'pozione2', 1], ['nt2', 37, 4.4, 'guantiT', 1], ['nt3', 49, 17, 'tisana', 2]], foes: [['lupiT1', 21, 9], ['lupiT2', 32, 8], ['lupiT3', 43, 11]], save: [16, 13] },
  caselloT: { name: 'Casello Nove', theme: 'interno', env: 'internoN', music: 'ninna', build: () => { const m = new M(16, 12, '#'); m.rect(1, 4, 14, 6, 'w').rect(6, 10, 3, 2, 'w'); m.put(['stufa', 3, 4.4], ['finestraT', 6, 3.2, { nofoot: 1 }], ['finestraT', 10.6, 3.2, { nofoot: 1 }], ['pagliericcio', 11.6, 6.4], ['tavolo', 6, 6.6, { id: 'tavolo' }], ['lanterna', 9, 4.4], ['cassa', 14, 9], ['orologioT', 8.4, 3.1, { nofoot: 1 }], ['leveT', 13, 4.6, { id: 'filo' }]); return m.out(); }, exits: [{ x: 6, y: 11, w: 3, h: 1, to: 'neveT', tx: 51, ty: 7.4, dir: 'down' }] },
  ponteT: { name: 'Il Ponte del Corvo', theme: 'neve', env: 'albaT', music: 'brina', build: () => gola(false), exits: [] },
  ponteT2: { name: 'Il Ponte del Corvo', theme: 'neve', env: 'albaT', music: 'speranza', build: () => gola(true), exits: [] },
});
Object.assign(ARENAS, {
  neveT: arena('neve', 'neveT', 'n', m => m.put(['cumulo', 12.6, 10.6], ['rocciaN', 2.6, 4], ['lanterna', 8, 3.4]), NEVE, 'n'),
  trenoT: arena('interno', 'trenoT', 'w', m => m.put(['finestraT', 4, 2.2, { nofoot: 1 }], ['finestraT', 8, 2.2, { nofoot: 1 }], ['finestraT', 12, 2.2, { nofoot: 1 }], ['divanoT', 4, 3.6], ['divanoT', 11.4, 3.6], ['tavoloT', 3, 11.4], ['tavoloT', 12.4, 11.4])),
  bagagliT: arena('interno', 'trenoT', 'w', m => m.put(['casseT', 3, 3.6], ['casseT', 7, 3.6], ['casseT', 12, 3.6], ['finestraT', 9.6, 2.2, { nofoot: 1 }], ['cassa', 1.6, 11.4], ['barile', 14, 11.4])),
});
