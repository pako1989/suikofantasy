// E se fossi rimasto?: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import './chars5.js';
Object.assign(CHARS, {
  arenEs: { ...CHARS.aren, name: 'Aren', role: 'Esploratore', sk: [['fendente', 1], ['raffica', 1], ['picchiata', 1], ['richiamo', 1]], ris: 'cielo', bio: 'È rimasto. La divisa è sulla sedia, piegata. Lui ha freddo e non lo dice.' },
  ilariaEs: { ...CHARS.ilaria, name: 'Ilaria', role: 'Capitana di Forte Falco', sk: [['falcata', 1], ['ranghi', 1]], ris: 'novantanove', bio: 'Per una volta combatte dalla stessa parte. Continua a guardare se lui è ancora lì.' },
  darioEs: { name: 'Dario', full: 'Dario', role: 'Esploratore in seconda', st: { pv: [130, 16], pe: [40, 4], atk: [22, 3], dif: [17, 2.3], mag: [14, 1.8], res: [13, 1.8], vel: [12, .7] }, mov: 4, rng: 1, sk: [['altolaEs', 1], ['zuccheroEs', 1]], ris: 'rossoEs', bio: 'Dice sempre quello che vede. È una dote rara, e un problema.' },
});
COMBOS.push({ id: 'arroccoEs', pair: ['arenEs', 'ilariaEs'], name: 'Arrocco', pow: 3.1, area: 1, delay: 16, d: 'Lui a destra, lei a sinistra, e poi si scambiano. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  rossoEs: { name: 'Diventa Rosso', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Prova a mentire, e lo capiscono tutti. Però nessuno ha più paura. Cura e protegge il gruppo, e rialza chi è a terra.' },
  altolaEs: { name: 'Altolà', kind: 'tec', ps: 15, pow: 1.5, range: 1, spinge: 1, delay: 8, fx: 'smash', d: 'Con lo scudo e con molta educazione. Sposta di una casella e fa perdere tempo.' },
  zuccheroEs: { name: 'Zucchero in Tasca', kind: 'arte', pe: 12, target: 'ally', range: 3, heal: 1.6, cast: 3, el: 'luce', fx: 'heal', d: 'Lo tiene per i cavalli. Cura una persona.' },
  // nemici
  saccoEs: { name: 'Sacco in Testa', kind: 'tec', ps: 0, pow: 1.25, range: 1, slow: 1, fx: 'smash' }, sassoEs: { name: 'Sassata', kind: 'tec', ps: 0, pow: 1.05, range: 4, fx: 'shot' },
  frenaEs: { name: 'Colpo Trattenuto', kind: 'tec', ps: 0, pow: 1.25, range: 1, spinge: 1, delay: 8, fx: 'smash' }, buioEs: { name: 'Lampada Coperta', kind: 'tec', ps: 0, target: 'self', area: 0, buff: 'scudo', fx: 'buff' }, crepaEs: { name: 'Non Darmi Ragione', kind: 'tec', ps: 0, pow: 1.6, range: 3, area: 1, cast: 8, warn: 1, el: 'terra', fx: 'quake' },
  elasticoEs: { name: 'Elastico', kind: 'tec', ps: 0, pow: 1.3, range: 4, spinge: -1, fx: 'slash' }, scrupoloEs: { name: 'Ultimo Scrupolo', kind: 'tec', ps: 0, pow: 1.8, range: 7, area: 1, cast: 9, warn: 1, el: 'fuoco', fx: 'fire' }, protocolloEs: { name: 'A Verbale', kind: 'tec', ps: 0, pow: 1.1, range: 5, slow: 1, delay: 8, fx: 'shot' }, piccaEs: { name: 'Punta in Avanti', kind: 'tec', ps: 0, pow: 1.3, range: 2, fx: 'slash' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  sciacalloEs: E({ name: 'Sciacallo', look: 'sciacalloEs', lv: 7, pv: 120, atk: 28, dif: 12, mag: 8, res: 9, vel: 12, xp: 90, sk: [['saccoEs', .3], ['sassoEs', .2]], weak: 'vento', drop: ['pozione', .4], nota: 'Dice che non è rubare, se non c\'è più nessuno. Lo dice molto spesso.' }),
  brandoEs: E({ name: 'Brando', look: 'brandoEs', boss: 1, gd: 6, lv: 9, pv: 620, atk: 40, dif: 18, mag: 14, res: 12, vel: 9, mov: 3, xp: 260, sk: [['frenaEs', .3], ['crepaEs', .2], ['buioEs', .12]], weak: 'vento', nota: 'Colpisce sempre un dito più in là di dove potrebbe.' }),
  drusiEs: E({ name: 'Commissario Drusi', look: 'drusiEs', boss: 1, gd: 6, lv: 11, pv: 640, atk: 44, dif: 19, mag: 30, res: 19, vel: 15, rng: 2, xp: 320, sk: [['elasticoEs', .25], ['scrupoloEs', .22], ['protocolloEs', .18]], weak: 'terra', nota: 'Scrive tutto. Quello che non scrive lo fa scrivere a un altro.' }),
  guardiaEs: E({ name: 'Guardia della Capitale', look: 'guardiaEs', lv: 9, pv: 165, atk: 34, dif: 17, mag: 10, res: 12, vel: 11, rng: 2, xp: 110, sk: [['piccaEs', .3]], weak: 'fuoco', drop: ['tisana', .3], nota: 'È venuta per la paga e per i cavalli. Soprattutto per i cavalli.' }),
});
const FASI = [{ at: .6, sfx: 'cut', dice: [['drusiEs', 'Capitana, a verbale risulterà tradimento.'], ['ilariaEs', 'Scriva grande. Ha una brutta vista.']] }, { at: .3, sfx: 'cut', dice: [['arenEs', 'Il fianco!'], ['ilariaEs', 'Lo so. L\'ho lasciato a te.']] }];
Object.assign(FIGHTS, {
  sciacalliEs: { arena: 'cenereEs', noflee: 1, foes: [['sciacalloEs', 6, 2], ['sciacalloEs', 7, 4]] },
  brandoEs: { arena: 'boscoEs', noflee: 1, until: .3, clemente: 1.27, music: 'duello', foes: [['brandoEs', 6, 3]], fasi: [{ at: .7, sfx: 'smash', dice: [['brandoEs', 'Scansati! Te l\'ho insegnato io, a scansarti!'], ['arenEs', 'No. Tu mi hai insegnato le cipolle.']] }] },
  commEs: { arena: 'cascataEs', noflee: 1, clemente: 1.15, music: 'boss', foes: [['drusiEs', 7, 3], ['guardiaEs', 5, 2]], fasi: FASI },
  commDueEs: { arena: 'cascataEs', noflee: 1, clemente: .95, music: 'boss', foes: [['drusiEs', 7, 3], ['guardiaEs', 5, 2], ['guardiaEs', 5, 4]], fasi: FASI },
  commTreEs: { arena: 'cascataEs', noflee: 1, music: 'boss', lieve: .94, clemente: .9, foes: [['drusiEs', 7, 3], ['guardiaEs', 5, 2], ['guardiaEs', 5, 4], ['guardiaEs', 7, 5]], fasi: FASI },
});
