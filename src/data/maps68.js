// Mappe e campi del «Gioco dell'Oca del Conte». Hanno tutti un nome che finisce in Oc. Una casella, un luogo.
import { M, MAPS, ARENAS } from './maps.js';
import { ENVS } from './envs.js';
import '../art/props68.js';
const via = { chests: [], exits: [], doors: [] }, fila = (k, y, ...X) => X.map(x => [k, x, y]);
// La stazione dove piove all'insù; la locanda a testa in giù; il mare di carta; la città di sedie
ENVS.pioggiaSuOc = { amb: [.36, .36, .56], sun: [.3, .26, .44], shadow: .16, fog: [.36, .36, .54, .2], parts: 'pioggiaSu', grade: [1, .97, 1.08], bloom: 1.1 };
ENVS.locandaOc = { amb: [.4, .3, .38], sun: [.12, .08, .12], fog: [.1, .06, .16, .1], parts: 'polvere', grade: [1.08, 1, .96], bloom: 1.1 };
ENVS.cartaOc = { amb: [.6, .58, .64], sun: [.5, .46, .4], shadow: .2, fog: [.86, .84, .88, .12], parts: 'sospesa', grade: [1.04, 1.01, .96], bloom: .7 };
ENVS.sedieOc = { amb: [.5, .4, .54], sun: [.84, .52, .4], shadow: .4, fog: [.7, .46, .56, .14], parts: 'polvere', grade: [1.06, .97, 1.02], bloom: .8 };
// Il pavimento dipinto: una strada che gira su sé stessa, a caselle chiare e scure
const giro = m => { let x = 4, y = 14, k = 0; const va = (dx, dy, n) => { for (let i = 0; i < n; i++) { m.rect(x, y, 2, 1, k++ % 2 ? 'R' : 's'); x += dx * 2; y += dy; } }; va(1, 0, 10); va(0, -1, 8); va(-1, 0, 9); va(0, 1, 5); va(1, 0, 7); va(0, -1, 2); va(-1, 0, 4); return m; };
const salone = () => giro(new M(30, 18, '#').rect(1, 3, 28, 14, 'k'));
const stazione = (...metti) => () => new M(34, 18, ' ').rect(2, 5, 30, 9, 'm').put(['pensilinaOc', 11, 8.4], ['pensilinaOc', 25, 8.4], ['tabelloneOc', 17.6, 8.4, { id: 'tabellone' }], ['ombrelloOc', 21.6, 10.6, { id: 'ombrello' }], ['ombrelloOc', 7, 12.4], ['ombrelloOc', 27.6, 12.6], ['valigiaOc', 13.8, 10.4, { id: 'valigia' }], ['casella6Oc', 4, 9.4], ['lampione', 5, 7.8], ['lampione', 30, 7.8], ...metti).out();
const locanda = (...metti) => () => new M(32, 22, ' ').rect(4, 8, 12, 9, 'w').rect(18, 10, 10, 8, 'w').rect(15, 13, 4, 2, 'b').rect(9, 4, 4, 5, 'w').put(['lettoOc', 7, 10.4, { id: 'letto' }], ['tavoloSuOc', 13.4, 10.4], ['scarpeOc', 21, 12], ['lampadarioOc', 22.6, 14.6, { id: 'lampadario' }], ['lettoOc', 26, 12.4], ['orologioOc', 9.6, 5.4, { id: 'orologio' }], ['scalaOc', 26, 16.4, { id: 'scala' }], ['casella19Oc', 5, 15.6], ['lampadarioOc', 10.4, 13.4], ...metti).out();
const mare = (...metti) => () => new M(34, 22, ' ').blob(16, 11, 13, 7, 'n').rect(8, 8, 17, 7, 'n').put(...fila('ondaOc', 3.4, 5, 11, 17, 23, 29), ...fila('ondaOc', 1.6, 8, 14, 20, 26), ...fila('ondaOc', 20.6, 3, 9, 15, 21, 27), ...fila('ondaOc', 5.6, 2, 31), ...fila('ondaOc', 9, 0.6, 32.6), ...fila('ondaOc', 13, 1, 32), ...fila('ondaOc', 17, 2.6, 31), ['barchettaOc', 11.4, 13.6, { id: 'barchetta' }], ['barchettaOc', 22.6, 14.2], ['secchioOc', 16.6, 8.4, { id: 'secchio' }], ['cartelloOc', 12, 8.6, { id: 'regolamento' }], ['casella31Oc', 10, 11], ['barcaOc', 22, 10.4], ...metti).out();
const sedie = (...metti) => () => new M(36, 24, 'm').rect(0, 0, 36, 24, 'm').put(['casaOc', 7, 8.4, { id: 'casa' }], ['casaOc', 13.6, 7.4], ['casaOc', 28, 8.4], ['campanileOc', 18.6, 7], ['poltronaOc', 23, 9, { id: 'poltrona' }], ['sgabelloOc', 11.4, 12.6, { id: 'sgabello' }], ['casella42Oc', 16, 12], ...fila('sediaOc', 12.4, 5, 7), ...fila('sediaBOc', 15.6, 6, 8), ...fila('sediaROc', 12.4, 26.4), ...fila('sediaOc', 15.6, 27.4, 29.4), ['casaOc', 6, 21], ['casaOc', 29, 21], ['sediaBOc', 12, 19.6], ['sediaROc', 14, 20], ['sediaOc', 22, 20], ['sediaBOc', 24, 19.6], ['sediaOc', 21.4, 14.6, { id: 'cartellino' }], ['sediaROc', 31.4, 12], ...metti).out();
const cucina = (env, music, ...metti) => ({ name: 'Una cucina', fuori: 'lastrico', theme: 'interno', env, music, ...via, build: () => new M(18, 14, '#').rect(1, 3, 16, 10, 'w').rect(5, 7, 8, 4, 'R').put(['fornelliOc', 4, 4.6, { id: 'pentola' }], ['calendarioOc', 7.4, 2.4, { id: 'calendario', nofoot: 1 }], ['finestra', 10.6, 2.2, { nofoot: 1 }], ['tavolaOc', 9, 8.8, { id: 'piatti' }], ['portaOc', 15, 4.2], ['vaso', 2, 11.6], ...metti).out() });
Object.assign(MAPS, {
  villaOc: { name: 'Villa Quondam', fuori: 'prato', theme: 'marmo', env: 'mattina', music: 'villaggio', ...via, build: () => salone().put(['registroOc', 21, 4.8, { id: 'registro' }], ['ritrattoOc', 14.6, 2.5, { id: 'ritratto', nofoot: 1 }], ['vetrataOc', 6.4, 2.7, { id: 'vetrata', nofoot: 1 }], ['vetrataOc', 24.6, 2.7, { nofoot: 1 }], ['casella1Oc', 4, 15.4, { id: 'uno' }], ['candelabro', 10.4, 4], ['candelabro', 18.6, 4], ['vasoV', 27.6, 15.6]).out() },
  salaOc: { name: 'Tutte le caselle', fuori: 'vuoto', theme: 'marmo', env: 'specchiB', music: 'triste', ...via, build: () => giro(new M(30, 18, ' ').rect(1, 3, 28, 14, 'k')).put(['casella58Oc', 8, 6.4]).out() },
  sala63Oc: { name: 'Casella 63', fuori: 'nuvole', theme: 'avorio', env: 'galleria', music: 'memoria', ...via, build: () => new M(26, 18, ' ').rect(4, 4, 18, 11, 'k').put(['sgabelloOc', 13.6, 8.5], ['casella63Oc', 10.4, 7.2]).out() },
  stazioneOc: { name: 'Casella 6, la stazione', fuori: 'nuvole', theme: 'citta', env: 'pioggiaSuOc', music: 'memoria', ...via, build: stazione(['trenoOc', 40, 40]) },
  stazioneTOc: { name: 'Casella 6, la stazione', fuori: 'nuvole', theme: 'citta', env: 'pioggiaSuOc', music: 'memoria', ...via, build: stazione(['trenoOc', 17, 16.4]) },
  stazioneFOc: { name: 'Casella 6, la stazione', fuori: 'nuvole', theme: 'citta', env: 'pioggiaLt', music: 'speranza', ...via, build: stazione(['trenoOc', 17, 16.4]) },
  locandaOc: { name: 'Casella 19, la locanda', fuori: 'vuoto', theme: 'interno', env: 'locandaOc', music: 'ninna', ...via, build: locanda() },
  mareOc: { name: 'Casella 31, il pozzo', fuori: 'nuvole', theme: 'neve', env: 'cartaOc', music: 'soffitta', ...via, build: mare() },
  sedieOc: { name: 'Casella 42, la città di sedie', fuori: 'lastrico', theme: 'citta', env: 'sedieOc', music: 'triste', ...via, build: sedie() },
  scaleOc: { name: 'Casella 58', fuori: 'lastrico', theme: 'interno', env: 'interno', music: 'memoria', ...via, build: () => new M(16, 13, '#').rect(1, 3, 14, 9, 'k').put(['portaOc', 8, 4.2], ['casella58Oc', 5.4, 4.6], ['vaso', 11.4, 4.4]).out() },
  cucinaOc: cucina('interno', 'ninna'), cucinaVOc: cucina('mattina', 'speranza'),
  paeseOc: { name: 'Pieve Quondam', fuori: 'prato', theme: 'terra', env: 'notte', music: 'speranza', ...via, build: () => { const m = new M(34, 24, '.'); m.rect(0, 0, 34, 4, 'T').rect(0, 0, 2, 24, 'T').rect(32, 0, 2, 24, 'T').rect(0, 21, 34, 3, 'T').rect(4, 11, 26, 7, ':'); m.forest(['albero', 'albero3', 'pino'], 91); return m.put(['casa3', 8, 10.4], ['casaA', 17, 10.4], ['casaA2', 26, 10.4], ['lampione', 12.4, 12], ['lampione', 21.6, 12], ['panchinaOc', 17, 13]).out(); } },
});
const campo = (fuori, theme, env, tile, metti) => ({ theme, env, fuori, build: () => new M(16, 14, ' ').rect(0, 3, 16, 10, tile).put(...metti).out() });
Object.assign(ARENAS, {
  stazioneOc: campo('nuvole', 'citta', 'pioggiaSuOc', 'm', [['ombrelloOc', 2.6, 4], ['pensilinaOc', 8, 3.8], ['ombrelloOc', 13.4, 4], ['valigiaOc', 14, 11.6]]),
  sedieOc: campo('lastrico', 'citta', 'sedieOc', 'm', [['casaOc', 4, 3.9], ['campanileOc', 8.4, 3.6], ['casaOc', 12.6, 3.9], ['sediaBOc', 1.6, 11.6], ['sediaOc', 14, 11.8]]),
  salaOc: campo('vuoto', 'marmo', 'specchiB', 'k', [['casella58Oc', 3, 3.8], ['casella63Oc', 13, 3.8]]),
});
