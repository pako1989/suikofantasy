// Sette giorni di polvere: una ruotaia col mazzuolo, un cugino che parla ai muli, una campionessa e una vecchia col caffè. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import '../coreo71.js';
Object.assign(CHARS, {
  odiliaSg: { name: 'Odilia', full: 'Odilia Bellandi', role: 'Ruotaia', st: { pv: [196, 22], pe: [38, 3.1], atk: [26, 3.4], dif: [19, 2.7], mag: [15, 2], res: [16, 2.2], vel: [14, .9] }, mov: 4, rng: 1, sk: [['mozzoSg', 1], ['raggiSg', 1], ['rimettiSg', 1]], ris: 'ruotaSg', bio: 'Le ruote le fa. Guidare, dice, è solo stare a guardare se girano.' },
  morenoSg: { name: 'Moreno', full: 'Moreno Bellandi', role: 'Mulattiere', st: { pv: [208, 23], pe: [36, 2.9], atk: [24, 3.1], dif: [18, 2.5], mag: [14, 1.9], res: [17, 2.3], vel: [13, .9] }, mov: 4, rng: 2, sk: [['redineSg', 1], ['ginaSg', 1], ['biadaSg', 1]], ris: 'muliSg', bio: 'Traduce dal mulo. Con le persone, dice, si perde sempre qualcosa.' },
  amnerisSg: { name: 'Amneris', full: 'Amneris Sauro', role: 'Campionessa', st: { pv: [166, 19], pe: [44, 3.6], atk: [28, 3.6], dif: [15, 2.1], mag: [18, 2.4], res: [15, 2.1], vel: [19, 1.3] }, mov: 6, rng: 1, sk: [['sorpassoSg', 1], ['polveroneSg', 1], ['staccoSg', 1]], ris: 'ottavaSg', bio: 'Sette vittorie di fila. Le coppe le usa per le cipolle.' },
  vespinaSg: { name: 'Vespina', full: 'Vespina', role: 'Merciaia', st: { pv: [150, 17], pe: [58, 4.8], atk: [15, 2], dif: [14, 2], mag: [26, 3.3], res: [20, 2.7], vel: [12, .8] }, mov: 4, rng: 3, sk: [['caffeSg', 1], ['bottoniSg', 1], ['tortaSg', 1]], ris: 'calmaSg', bio: 'Ventidue corse, ventidue volte ultima. Ci vuole costanza.' },
});
COMBOS.push(
  { id: 'affiancoSg', pair: ['odiliaSg', 'amnerisSg'], name: 'Ruota a Ruota', pow: 3, area: 1, delay: 18, solo: 'polvere', d: 'Fianco a fianco, e nessuna delle due frena. Colpisce un\'area e fa perdere tempo.' },
  { id: 'sostaSg', pair: ['morenoSg', 'vespinaSg'], name: 'Sosta Caffè', heal: .32, buff: 'scudo', all: 1, solo: 'polvere', d: 'Biada per chi ne vuole. Cura e protegge il gruppo.' });
Object.assign(SKILLS, {
  mozzoSg: { name: 'Mazzuolo', kind: 'tec', ps: 16, pow: 1.8, range: 1, delay: 8, fx: 'smash', d: 'Come si mette un mozzo: un colpo, ma giusto. Fa perdere tempo.' },
  raggiSg: { name: 'Ruota che Scappa', kind: 'tec', ps: 18, pow: 1.5, range: 4, spinge: 1, fx: 'smash', d: 'Una ruota lasciata andare in discesa. Sposta di una casella.' },
  rimettiSg: { name: 'Rimessa a Nuovo', kind: 'arte', pe: 11, target: 'ally', range: 3, heal: 1.8, cast: 3, fx: 'heal', d: 'Un quarto d\'ora di lavoro, fatto in fretta. Cura un compagno.' },
  ruotaSg: { name: 'Uno e Sessanta', kind: 'ris', pow: 4.3, range: 4, area: 1, el: 'terra', delay: 22, fx: 'smash', d: 'La larghezza di un carro, e tutto il suo peso. Colpisce un\'area.' },
  redineSg: { name: 'Redini Corte', kind: 'tec', ps: 16, pow: 1.55, range: 2, slow: 1, fx: 'slash', d: 'Una frustata alle caviglie, senza cattiveria. Rallenta.' },
  ginaSg: { name: 'L\'Opinione di Gina', kind: 'tec', ps: 18, pow: 1.75, range: 2, spinge: 2, fx: 'smash', d: 'Gina si volta e dice la sua, coi piedi. Sposta di due caselle.' },
  biadaSg: { name: 'Su, Bello', kind: 'tec', ps: 16, target: 'ally', range: 4, haste: 22, svelta: 70, fx: 'buff', d: 'Funziona coi muli, e funziona anche con la gente. Un compagno agisce molto prima.' },
  muliSg: { name: 'Gina e Pina', kind: 'ris', pow: 4.2, range: 4, area: 1, el: 'terra', delay: 26, fx: 'smash', d: 'Partono insieme. Non succede quasi mai. Colpisce un\'area.' },
  sorpassoSg: { name: 'Sorpasso', kind: 'tec', ps: 15, pow: 1.7, range: 2, fx: 'slash', svelta: 85, d: 'Dove c\'era un varco di un palmo. Costa poco tempo.' },
  polveroneSg: { name: 'Mangia la Polvere', kind: 'arte', pe: 12, pow: 1.5, range: 4, area: 1, el: 'vento', slow: 1, cast: 3, fx: 'wind', d: 'È quello che vedono gli altri, da sette anni. Colpisce un\'area e rallenta.' },
  staccoSg: { name: 'Staccare Tutti', kind: 'tec', ps: 18, pow: 1.9, range: 1, delay: 10, fx: 'crit', d: 'All\'ultima curva, quando gli altri frenano. Fa perdere tempo.' },
  ottavaSg: { name: 'L\'Ottava', kind: 'ris', pow: 4.8, range: 5, el: 'vento', delay: 20, fx: 'crit', d: 'La vittoria che non ha ancora deciso se vuole. Un colpo solo.' },
  caffeSg: { name: 'Caffè Bollente', kind: 'arte', pe: 11, pow: 1.7, range: 4, el: 'fuoco', cast: 3, fx: 'fire', d: 'Tirato con tutta la caffettiera. È un peccato, ma è un\'emergenza.' },
  bottoniSg: { name: 'Bottoni per Terra', kind: 'arte', pe: 12, pow: 1.5, range: 4, area: 1, el: 'terra', slow: 1, cast: 4, fx: 'bolt', d: 'Tremila bottoni spaiati. Colpisce un\'area e rallenta.' },
  tortaSg: { name: 'Una Fetta di Torta', kind: 'arte', pe: 12, target: 'ally', range: 4, area: 1, heal: 1.7, cast: 4, fx: 'heal', d: 'Avanza sempre. Cura chi è vicino.' },
  calmaSg: { name: 'Non Agitarsi', kind: 'ris', target: 'allies', healPct: .55, buff: 'scudo', fx: 'heal', d: 'Il segreto per arrivare in fondo. Cura e protegge il gruppo.' },
  // gli altri
  limaSg: { name: 'Lima', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 8, fx: 'slash' }, spallaSg: { name: 'Spallata', kind: 'tec', ps: 0, pow: 1.45, range: 1, spinge: 1, fx: 'smash' }, pianoBSg: { name: 'Piano B', kind: 'tec', ps: 0, pow: 1.6, range: 2, warn: 1, cast: 8, area: 1, fx: 'smash' },
  coltelloSg: { name: 'Coltello Nuovo', kind: 'tec', ps: 0, pow: 1.4, range: 1, fx: 'slash' }, sassataSg: { name: 'Sassata', kind: 'tec', ps: 0, pow: 1.25, range: 5, fx: 'smash' },
  multaSg: { name: 'Contravvenzione', kind: 'arte', pe: 0, pow: 1.45, range: 6, slow: 1, cast: 5, el: 'vento', fx: 'bolt' }, bolloSg: { name: 'Carta Bollata', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 10, warn: 1, el: 'fuoco', fx: 'fire' }, stoccoSg: { name: 'A Norma di Legge', kind: 'tec', ps: 0, pow: 1.55, range: 1, delay: 8, fx: 'slash' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  zannoneESg: E({ name: 'Zannone', look: 'zannoneSg', lv: 8, pv: 520, atk: 48, dif: 17, mag: 12, res: 12, vel: 12, xp: 110, sk: [['spallaSg', .3], ['pianoBSg', .2]], weak: 'vento', nota: 'Bara da undici anni. È arrivato quinto, al massimo.' }),
  zannettoESg: E({ name: 'Zannetto', look: 'zannettoSg', lv: 8, pv: 330, atk: 43, dif: 14, mag: 12, res: 12, vel: 18, mov: 5, xp: 100, sk: [['limaSg', .4]], weak: 'terra', nota: 'Una volta ha limato le ruote del proprio carro. Al buio, dice, sono tutte uguali.' }),
  banditoESg: E({ name: 'Bandito con gli stivali', look: 'bandito71Sg', lv: 9, pv: 300, atk: 47, dif: 16, mag: 14, res: 13, vel: 14, xp: 95, sk: [['coltelloSg', .35]], weak: 'terra', nota: 'Fazzoletto sul viso, e stivali da trenta corone. Marciano a tempo.' }),
  fiondaESg: E({ name: 'Bandito con la fionda', look: 'bandito71Sg', lv: 9, pv: 250, atk: 44, dif: 13, mag: 14, res: 13, vel: 15, rng: 5, xp: 95, sk: [['sassataSg', .4]], weak: 'fuoco', nota: 'Prima di tirare chiede il permesso a qualcuno.' }),
  renierESg: E({ name: 'Ispettore Renier', look: 'renierSg', boss: 1, gd: 6, lv: 11, pv: 1500, atk: 72, dif: 21, mag: 60, res: 18, vel: 16, rng: 2, xp: 320, sk: [['multaSg', .26], ['bolloSg', .24], ['stoccoSg', .24]], weak: 'terra', nota: 'Non è cattivo: è in regola. Ha una carta per ogni cosa, e le ha firmate lui.' }),
  guardiaESg: E({ name: 'Uomo della Compagnia', look: 'guardiaSg', lv: 9, pv: 290, atk: 45, dif: 17, mag: 14, res: 13, vel: 13, rng: 2, xp: 95, sk: [['coltelloSg', .25], ['sassataSg', .15]], weak: 'vento', nota: 'Uno di loro zoppica. Ha uno stivale solo, e fa finta di niente.' }),
});
Object.assign(FIGHTS, {
  zanniSg: { arena: 'campo71Sg', music: 'battaglia', noflee: 1, foes: [['zannoneESg', 6, 2], ['zannettoESg', 7, 4]], fasi: [{ at: .5, sfx: 'legno', dice: [['zannettoESg', 'Fratello! Il piano B non funziona!'], ['zannoneESg', 'Era il piano A, il piano B!']] }] },
  sellaSg: { arena: 'sella71Sg', music: 'battaglia', noflee: 1, foes: [['banditoESg', 6, 1], ['banditoESg', 6, 4], ['fiondaESg', 9, 2], ['fiondaESg', 9, 4]] },
  renierSg: { arena: 'campo71Sg', clemente: 1.06, music: 'boss', noflee: 1, foes: [['renierESg', 7, 3], ['guardiaESg', 6, 1], ['guardiaESg', 6, 5]], fasi: [{ at: .6, sfx: 'borsa', dice: [['renierESg', 'State ostacolando un funzionario! Ho il modulo!'], ['vespinaSg', 'Che ora è, Cavaliere?']] }, { at: .3, sfx: 'bolt', dice: [['renierESg', 'Quel grano ha un *padrone*!'], ['odiliaSg', 'La strada no!']] }] },
});
