// Mappe e campi di battaglia di «La carovana». Hanno tutte un nome che finisce in Cv.
// Tre posti esistono due volte: asciutti, e poi sott'acqua (…ACv). Lì ci sono cinque lingue di sabbia, numerate da 1 a 5: a ogni salita dell'acqua sparisce quella col numero più basso.
import { M, MAPS, ARENAS, arena } from './maps.js';
import { S } from '../state.js';
import '../art/props8.js';
import '../art/props29.js';
const BORDO = ['duneCv', 'scoglioCv', 'duneCv', 'scoglio2Cv', 'duneCv'];
// Un pezzo di deserto: bordo di dune e scogli, in mezzo la sabbia
const secco = (w, h, seme, fa, metti) => () => { const m = new M(w, h, 'T'); m.blob(w / 2, h / 2, w * .45, h * .42, 's'); fa(m); m.forest(BORDO, seme, .5, 's'); return m.put(...metti).out(); };
// Le punte dell'isola: dove finisce ogni lingua di sabbia
export const PUNTE = { W: [6, 17], NW: [9, 7.6], N: [20, 5.6], NE: [31, 7.6], E: [34, 17] };
export const NUMERI = { ultimaACv: { N: 5, E: 4, NW: 3, W: 2, NE: 1 }, boaACv: { N: 5, W: 4, NE: 3, E: 2, NW: 1 }, relittoACv: { N: 5, NW: 4, E: 3, NE: 2, W: 1 } };
export const livello = () => S.flags.acquaCv || 0;
const isola = (id, segno) => () => {
  const m = new M(41, 30, '~'), n = NUMERI[id], L = livello(), metti = []; m.blob(20, 17, 6, 3.8, 's');
  for (const [k, [x, y]] of Object.entries(PUNTE)) { if (n[k] <= L) continue; m.path([[20, 17], [Math.round(x), Math.round(y) + (k === 'N' ? 2 : 0)]], n[k] + 1, 's').blob(x, y, k === 'N' ? 5.4 : 3, k === 'N' ? 2.8 : 2.1, 's'); if (n[k] === L + 1) m.blob(x, y, 1.8, 1.1, ','); metti.push(k === 'N' ? [...segno, x, y - .8, { id: 'segnoCv' }] : [['coralloCv', 'corallo2Cv', 'scoglio2Cv'][n[k] % 3], x + (x < 20 ? -2 : 2), y - .6]); }
  return m.put(...metti, ['otriCv', 17.4, 15.4, { id: 'otriCv' }], ['lanterna', 24, 15]).out();
};
const bagnata = (name, id, segno) => ({ name, theme: 'sabbia', env: 'mareaCv', music: 'malanotte', build: isola(id, segno) });
Object.assign(MAPS, {
  ultimaCv: { name: 'Ultimacqua', theme: 'sabbia', env: 'desertoCv', music: 'mietitore', chests: [['cv1', 36, 14, 'pozione', 3], ['cv2', 6.6, 19, 'tisana', 2]], build: secco(43, 30, 11, m => m.path([[7, 18], [36, 18]], 3, ',').path([[21, 18], [21, 10]], 3, ',').blob(21, 13, 5, 2.6, ',')
    , [['pozzoCv', 21, 11.4, { id: 'pozzoCv' }], ['tendaCv', 11, 10.4], ['tendaCv', 31, 10], ['tendaCv', 15, 7.6], ['barcaCv', 10, 23, { id: 'barcaCv' }], ['ruoteCv', 33.4, 21.6, { id: 'ruoteCv' }], ['ancoraCv', 26.6, 9.6], ['otriCv', 24.4, 11.2], ['cassa', 18, 10.4], ['coralloCv', 6.6, 14], ['corallo2Cv', 37, 18.6], ['targhettaCv', 17, 20.6, { id: 'targhettaCv' }], ['scoglio2Cv', 26, 24], ['falo', 14.6, 13, { id: 'faloCv' }], ['conchigliaCv', 22.6, 24.6]]) },
  boaCv: { name: 'La Boa', theme: 'sabbia', env: 'desertoCv', music: 'mietitore', chests: [['cv3', 33.6, 16, 'pozione2', 1]], build: secco(39, 28, 23, m => m.path([[8, 17], [31, 17]], 3, ',').blob(19, 12, 5, 3, ',')
    , [['boaCv', 19, 11.4, { id: 'boaCv' }], ['pozzoCv', 25.6, 12, { id: 'pozzoCv' }], ['tendaCv', 11, 10], ['ossaCv', 29, 8.6, { id: 'ossaCv' }], ['coralloCv', 7.6, 13], ['corallo2Cv', 31.4, 19.6], ['otriCv', 28, 12.4], ['scoglioCv', 14.4, 21.4], ['ossa2Cv', 23.6, 21], ['falo', 13.4, 13.6, { id: 'faloCv' }], ['staccionata', 7.6, 20.4], ['staccionata', 9.2, 20.4]]) },
  relittoCv: { name: 'Il Relitto', theme: 'sabbia', env: 'desertoCv', music: 'rovine', chests: [['cv4', 34.4, 13, 'pozione2', 2], ['cv5', 7, 13, 'conchCv', 1]], build: secco(42, 28, 37, m => m.path([[8, 18], [34, 18]], 3, ',').blob(22, 13, 9, 3, ',')
    , [['relittoCv', 22, 11.6, { id: 'relittoCv' }], ['ancoraCv', 31.4, 14, { id: 'ancoraCv' }], ['corallo2Cv', 13, 13.4, { id: 'fossiliCv' }], ['coralloCv', 14.8, 12.8], ['cassa', 28.6, 13], ['barile', 29.8, 13], ['ossa2Cv', 26, 21.4], ['scoglioCv', 12.6, 21.8], ['falo', 26.6, 15.6, { id: 'faloCv' }], ['duna2Cv', 18, 22]]) },
  stradaCv: { name: 'Il Mare Secco, di notte', theme: 'sabbia', env: 'desertoNCv', music: 'legame', build: secco(33, 24, 41, () => {}, [['falo', 16, 12.6, { id: 'faloCv' }], ['ossaCv', 22.6, 7.6], ['coralloCv', 8.4, 9.6], ['otriCv', 12, 10], ['scoglio2Cv', 23.4, 15.6]]) },
  fondoCv: { name: 'Il Fondo', theme: 'sabbia', env: 'desertoNCv', music: 'varco', build: secco(39, 28, 53, m => { m.blob(19, 14, 12, 6.4, ','); if (S.flags.fondoPieno) m.blob(22, 11, 9, 5, '~'); }, [['ossaCv', 28, 8.8], ['coralloCv', 12, 9.8], ['coralloCv', 26.4, 12.4], ['corallo2Cv', 10.6, 13], ['coralloCv', 9, 18], ['corallo2Cv', 29.4, 17.4], ['ancoraCv', 14, 19.6], ['scoglioCv', 30, 13.4], ['conchigliaCv', 23, 19.6]]) },
  ultimaACv: bagnata('Ultimacqua, di notte', 'ultimaACv', ['tendaCv']), boaACv: bagnata('La Boa, di notte', 'boaACv', ['boaCv']), relittoACv: bagnata('Il Relitto, di notte', 'relittoACv', ['relittoCv']),
  guscioCv: { name: 'Sul guscio di Zia', fuori: 'mare', theme: 'sabbia', env: 'mareaCv', music: 'malanotte', build: () => new M(21, 15, '~').blob(10, 7.5, 6.8, 3.9, 'b').put(['testaCv', 18.6, 8.6, { nofoot: 1 }], ['otriCv', 6, 5.6], ['cassa', 7.4, 5.4], ['lampione', 14, 5.8], ['barile', 13, 5.6]).out() },
  faroCv: { name: 'Il faro in secco', fuori: 'mare', theme: 'sabbia', env: 'mareaCv', music: 'lume', build: () => new M(31, 24, '~').blob(15, 13, 10, 7, 's').blob(15, 12, 5, 3, ',').put(['farettoCv', 15, 9.4, { id: 'farettoCv' }], ['barcaCv', 7.6, 14.6], ['scoglioCv', 22, 9.6], ['corallo2Cv', 22.6, 15.6], ['otriCv', 18.4, 9.2]).out() },
  lampadaCv: { name: 'La stanza della lampada', fuori: 'mare', theme: 'interno', env: 'notte', music: 'lume', build: () => new M(19, 14, ' ').rect(3, 3, 13, 9, 'w').put(['lampadaCv', 9, 6.4, { id: 'lampadaCv' }], ['letto', 4, 5.4], ['tavolo', 13.6, 5.4], ['letterineCv', 13.6, 7, { id: 'letterineCv' }], ['cassa', 4, 9.6]).out() },
});
const mare = (env, base, metti) => ({ ...arena('sabbia', env, base, m => m.rect(0, 0, 16, 3, '~').rect(0, 0, 1, 14, '~').rect(15, 0, 1, 14, '~').rect(0, 12, 16, 2, '~').put(...metti)), fuori: 'mare' });
Object.assign(ARENAS, {
  desertoCv: arena('sabbia', 'desertoCv', 's', m => m.blob(8, 7, 5, 3, ',').put(['ossa2Cv', 3, 3.8], ['coralloCv', 12.6, 3.8]), BORDO, 's'),
  relittoCv: arena('sabbia', 'desertoCv', 's', m => m.blob(8, 7, 6, 3, ',').put(['relittoCv', 8, 3.4], ['barile', 13, 3.8]), BORDO, 's'),
  fondoCv: arena('sabbia', 'desertoNCv', ',', m => m.put(['coralloCv', 4, 3.8], ['ossaCv', 10, 3.4], ['corallo2Cv', 13, 3.9]), BORDO, 's'),
  isolaCv: mare('mareaCv', 's', [['coralloCv', 3, 3.8], ['scoglio2Cv', 13, 3.8], ['lanterna', 8, 3.8]]),
  faroCv: mare('mareaCv', 's', [['farettoCv', 4, 3.6], ['scoglioCv', 12, 3.8]]),
  lampadaCv: { ...arena('interno', 'notte', 'w', m => m.rect(0, 0, 16, 3, ' ').rect(0, 0, 1, 14, ' ').rect(15, 0, 1, 14, ' ').rect(0, 12, 16, 2, ' ').put(['lampadaCv', 4, 4], ['cassa', 12, 3.8])), fuori: 'mare' },
});
