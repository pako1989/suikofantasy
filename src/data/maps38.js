// Mappe e campi di battaglia di «L'ultimo giro di luce». Hanno tutte un nome che finisce in Fa.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props38.js';
const cucina = () => new M(18, 13, '#').rect(1, 3, 16, 8, 'w').rect(6, 6, 5, 3, 'R').rect(7, 11, 3, 2, 'w').put(['registroFa', 3, 3.6, { id: 'registro' }], ['cartaFa', 6.4, 3, { id: 'carta' }], ['orologioFa', 9, 3, { id: 'orologio' }], ['finestraFa', 12, 3, { id: 'finestra' }], ['stufa', 15.4, 5.6, { id: 'stufa' }], ['scaletta', 14.6, 3.4, { id: 'scala' }], ['tavolo', 8.4, 7.4, { id: 'pentola' }], ['stivaliFa', 1.6, 6.4, { id: 'stivali' }], ['sgabello', 6.4, 8], ['sgabello', 10.8, 8], ['letto', 15.4, 9.4], ['lanterna', 13.6, 6.4], ['cassa', 1.6, 9.8]).out();
const lampada = () => new M(17, 13, '#').rect(2, 3, 13, 8, 'w').rect(1, 4, 15, 6, 'w').put(['lampadaFa', 8, 7, { id: 'lampada' }], ['lattaFa', 3, 4.6], ['lattaFa', 4, 4.4], ['cassa', 13.4, 4.6], ['sgabello', 12.4, 8.8]).out();
Object.assign(MAPS, {
  capoFa: { name: 'Capo Tacito', fuori: 'mare', theme: 'terra', env: 'tramonto', music: 'porto', chests: [], exits: [], doors: [{ x: 20, y: 9, to: 'cucinaFa', tx: 8.5, ty: 10.4, dir: 'up' }], build: () => { const m = new M(40, 28, '~'); m.blob(20, 14, 14, 9, '.').blob(20, 11, 7, 4, '.').path([[20, 10], [20, 16], [28, 18]], 3, ',').path([[20, 16], [11, 17]], 2, ','); return m.put(['faroD0', 20, 9, { id: 'faro' }], ['murettoFa', 26, 19.4, { id: 'muretto' }], ['nidoFa', 28.6, 13, { id: 'nido' }], ['lattaFa', 11, 18.4, { id: 'latta' }], ['barcaFa', 15, 20.4], ['cespuglio', 14, 10], ['cespuglio', 25.4, 10.6], ['sasso', 10.4, 13], ['roccia', 30, 16.4], ['barile', 23.4, 9.6], ['cassa', 16.4, 9.8], ['orto', 13, 13.4]).out(); } },
  cucinaFa: { name: 'La cucina del faro', fuori: 'mare', theme: 'interno', env: 'interno', music: 'porto', chests: [], exits: [{ x: 7, y: 12, w: 3, h: 1, to: 'capoFa', tx: 20, ty: 11, dir: 'down' }], build: cucina },
  lampadaFa: { name: 'La stanza della lampada', fuori: 'mare', theme: 'interno', env: 'notte', music: 'lume', chests: [], exits: [], build: lampada },
  puntaFa: { name: 'La Punta Storta', fuori: 'mare', theme: 'terra', env: 'notte', music: 'battaglia', chests: [], exits: [], build: () => new M(26, 20, '~').blob(13, 10, 9, 6, ',').put(['fuocoFa', 13, 7.4, { id: 'fuoco' }], ['roccia', 7.4, 8.4], ['roccia', 18.6, 8], ['sasso', 8.4, 13], ['sasso', 18, 13]).out() },
  scoglioFa: { name: 'Lo scoglio senza nome', fuori: 'mare', theme: 'terra', env: 'giorno', music: 'memoria', chests: [], exits: [], build: () => new M(26, 20, '~').blob(13, 10, 8.4, 6, '.').blob(13, 11, 4, 2, ',').put(['casa3', 10.6, 8], ['farettoCv', 16.4, 7.4], ['orto', 17.4, 11.4], ['barcaFa', 9, 14.4], ['sasso', 18.6, 9]).out() },
});
const mare = (env, base, metti) => ({ ...arena('terra', env, base, m => m.rect(0, 0, 16, 3, '~').rect(0, 0, 1, 14, '~').rect(15, 0, 1, 14, '~').rect(0, 12, 16, 2, '~').put(...metti)), fuori: 'mare' });
Object.assign(ARENAS, {
  capoFa: mare('tramonto', '.', [['nidoFa', 9, 3.8], ['roccia', 3, 3.8], ['cespuglio', 13, 3.8]]),
  puntaFa: mare('notte', ',', [['fuocoFa', 8, 3.8], ['roccia', 3, 3.8], ['roccia', 13, 3.8]]),
  lampadaFa: { ...arena('interno', 'notte', 'w', m => m.put(['lampadaFa', 8, 3.8], ['lattaFa', 3, 3.6], ['cassa', 13, 3.6])), fuori: 'mare' },
});
