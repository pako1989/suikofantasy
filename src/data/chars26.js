// La regina ha tre battute: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  ginepraSp: { name: 'Ginepra', full: 'Ginepra, tuttofare', role: 'Macchinista, trovarobe, regina', st: { pv: [120, 15], pe: [56, 5], atk: [24, 3.2], dif: [14, 2], mag: [12, 1.6], res: [14, 1.9], vel: [16, .9] }, mov: 5, rng: 1, sk: [['martellataSp', 1], ['sacchettoSp', 1], ['cordaSp', 5], ['quintaSp', 8]], ris: 'calataSp', bio: 'Ha vent\'anni e li ha passati sotto un palco. Sa che ogni miracolo ha una corda, e di solito l\'ha annodata lei.' },
  taddeoSp: { name: 'Taddeo', full: 'Taddeo Bracci', role: 'Capocomico, tragico, padre', st: { pv: [138, 16], pe: [80, 7], atk: [18, 2.4], dif: [16, 2.2], mag: [21, 2.8], res: [18, 2.4], vel: [10, .6] }, mov: 3, rng: 1, sk: [['schiaffoSp', 1], ['monologoSp', 1], ['tonanteSp', 5], ['bisSp', 8]], ris: 'applausiSp', bio: 'Recita da trentotto anni e deve soldi da trentanove. Quando entra in scena respira a fondo: è l\'unico momento della giornata in cui non mente.' },
  lapoSp: { name: 'Lapo', full: 'Lapo Bracci', role: 'Primo attor giovane', st: { pv: [112, 14], pe: [50, 4.6], atk: [25, 3.4], dif: [12, 1.8], mag: [10, 1.3], res: [12, 1.7], vel: [18, 1] }, mov: 5, rng: 1, sk: [['stoccataSp', 1], ['fintaSp', 1], ['svieneSp', 5], ['mantelloSp', 8]], ris: 'morteSp', bio: 'Bellissimo, bravissimo, terrorizzato. Ha imparato la scherma per non doversi battere mai.' },
});
COMBOS.push(
  { id: 'cambioSp', pair: ['ginepraSp', 'taddeoSp'], name: 'Cambio di Scena', pow: 2.8, area: 1, el: 'terra', delay: 18, d: 'Lui annuncia una foresta. Lei la fa cadere. Colpisce un\'area.' },
  { id: 'presaSp', pair: ['ginepraSp', 'lapoSp'], name: 'Presa al Volo', pow: 3, area: 0, el: 'vento', delay: 20, d: 'Una corda, un salto, e la fiducia che il nodo tenga.' },
  { id: 'famigliaSp', pair: ['taddeoSp', 'lapoSp'], name: 'Il Duello dei Bracci', pow: 2.6, area: 1, el: 'fuoco', delay: 16, d: 'Litigano con le spade da quando Lapo aveva sei anni. Chi sta in mezzo se ne pente.' });
Object.assign(SKILLS, {
  martellataSp: { name: 'Martellata di Scena', kind: 'tec', ps: 18, pow: 1.55, range: 1, delay: 14, fx: 'smash', d: 'Il martello è vero. È l\'unica cosa vera sul palco. Fa perdere tempo.' },
  sacchettoSp: { name: 'Sacchetto di Sabbia', kind: 'tec', ps: 22, pow: 1.6, range: 5, el: 'terra', fx: 'smash', d: 'Cade dall\'alto, dove serve. Colpisce da lontano.' },
  cordaSp: { name: 'La Corda Sbagliata', kind: 'tec', ps: 26, pow: 1.3, range: 4, area: 1, slow: 1, el: 'vento', fx: 'wind', d: 'Tira quella rossa. No, l\'altra. Colpisce un\'area e rallenta.' },
  quintaSp: { name: 'Dietro la Quinta', kind: 'arte', pe: 15, target: 'ally', range: 5, area: 1, heal: 1.4, buff: 'scudo', cast: 6, fx: 'buff', d: 'Un fondale davanti ai compagni: li ripara, e riprendono fiato.' },
  calataSp: { name: 'Cala la Luna', kind: 'ris', pow: 3.6, range: 5, area: 1, el: 'terra', delay: 22, fx: 'smash', d: 'La luna di cartone pesa quaranta chili. Il cartone è solo davanti.' },
  schiaffoSp: { name: 'Schiaffo della Farsa', kind: 'tec', ps: 16, pow: 1.45, range: 1, delay: 16, fx: 'slash', d: 'Rumore: enorme. Dolore: anche. Fa perdere tempo.' },
  monologoSp: { name: 'Breve Monologo', kind: 'arte', pe: 13, heal: 1.75, range: 5, area: 1, target: 'ally', cast: 6, fx: 'heal', d: 'Breve per lui. Intanto gli altri si riposano. Cura in un\'area.' },
  tonanteSp: { name: 'Voce Tonante', kind: 'arte', pe: 14, pow: 1.6, range: 5, area: 1, el: 'vento', cast: 7, fx: 'wind', d: 'Arriva all\'ultima fila. E la sposta. Colpisce un\'area.' },
  bisSp: { name: 'Bis!', kind: 'arte', pe: 14, target: 'ally', range: 5, area: 1, buff: 'furia', haste: 20, cast: 4, fx: 'buff', d: 'Rinforza i compagni vicini e li fa rientrare in scena prima.' },
  applausiSp: { name: 'Applausi, Prego', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'furia', fx: 'heal', d: 'Nessun attore resta a terra mentre la gente applaude. Cura tutti e rialza chi è caduto.' },
  stoccataSp: { name: 'Stoccata al Cuore', kind: 'tec', ps: 18, pow: 1.65, range: 1, delay: 8, fx: 'slash', d: 'Provata mille volte. Si ferma a un dito. Di solito.' },
  fintaSp: { name: 'Finta, Finta, Vera', kind: 'tec', ps: 24, pow: 1.9, hits: 3, range: 1, el: 'fuoco', fx: 'slash', d: 'Tre colpi. Solo l\'ultimo lo sorprende. Anche lui.' },
  svieneSp: { name: 'Svenimento', kind: 'tec', ps: 14, target: 'self', buff: 'scudo', haste: 26, fx: 'buff', d: 'Cade benissimo. Da terra è più difficile colpirlo, e si rialza presto.' },
  mantelloSp: { name: 'Giro di Mantello', kind: 'tec', ps: 28, pow: 1.5, range: 1, area: 1, el: 'vento', fx: 'wind', d: 'Per far vedere la fodera. Colpisce chi sta intorno.' },
  morteSp: { name: 'Morte in Cinque Minuti', kind: 'ris', target: 'foes', pow: 2.4, el: 'fuoco', delay: 18, fx: 'fire', d: 'Muore, si rialza, perdona qualcuno, muore meglio. Colpisce tutti i nemici.' },
  // nemici
  fumataSp: { name: 'Fiammata di Carta', kind: 'arte', pe: 0, pow: 1.35, range: 5, area: 1, cast: 10, warn: 1, el: 'fuoco', fx: 'fire' }, pestoneSp: { name: 'Otto Stivali', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 8, fx: 'smash' },
  lamaveraSp: { name: 'Lama Vera', kind: 'tec', ps: 0, pow: 1.55, range: 1, fx: 'slash' }, alabardaSp: { name: 'Colpo d\'Asta', kind: 'tec', ps: 0, pow: 1.45, range: 2, delay: 10, fx: 'slash' },
  manonaSp: { name: 'Mano del Re', kind: 'tec', ps: 0, pow: 1.6, range: 2, delay: 14, fx: 'smash' }, fondaleSp: { name: 'Cade il Fondale', kind: 'arte', pe: 0, pow: 1.5, range: 8, area: 1, cast: 11, warn: 1, el: 'terra', fx: 'quake' }, siparioSp: { name: 'Sipario', kind: 'arte', pe: 0, pow: 1.75, range: 9, area: 2, cast: 17, warn: 1, el: 'vento', slow: 1, fx: 'wind' },
});
Object.assign(ITEMS, { guantoSp: { name: 'Guanto di Scena', slot: 'acc', mod: { dif: 4, vel: 2, pv: 22 }, price: 0, d: 'Difesa +4, Velocità +2, PV +22. È di Berengaria. L\'altro lo sta cercando.' } });
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  dragoSp: E({ name: 'Drago di Cartapesta', spr: 'dragoSp', big: 1, lv: 8, pv: 900, atk: 37, dif: 18, mag: 32, res: 16, vel: 13, mov: 3, rng: 1, gd: 5, xp: 260, gold: 30, sk: [['fumataSp', .3], ['pestoneSp', .3]], weak: 'terra', nota: 'Dentro ci sono Gino e Pino. Hanno promesso di fare piano. Hanno anche promesso di fare sul serio.' }),
  congiuratoSp: E({ name: 'Congiurato', look: 'congiuratoSp', lv: 9, pv: 420, atk: 44, dif: 19, mag: 16, res: 17, vel: 17, mov: 5, xp: 130, gold: 24, sk: [['lamaveraSp', .35]], weak: 'fuoco', drop: ['pozione', .5], nota: 'Cammina male, saluta peggio. Ma la spada non è di scena.' }),
  guardiaSp: E({ name: 'Guardia del Castello', look: 'guardiaSp', lv: 9, pv: 250, atk: 43, dif: 24, mag: 14, res: 17, vel: 13, rng: 2, xp: 96, gold: 26, sk: [['alabardaSp', .35]], weak: 'terra', drop: ['tisana', .4] }),
  reSp: E({ name: 'Il Re di Legno', spr: 'reSp', big: 1, boss: 1, gd: 7, lv: 11, pv: 2150, atk: 55, dif: 26, mag: 51, res: 24, vel: 14, rng: 2, xp: 720, gold: 0, sk: [['manonaSp', .3], ['fondaleSp', .3]], weak: 'fuoco', nota: 'Una macchina di scena vecchia di un secolo. Qualcuno ha cambiato le corde, e tolto i freni.' }),
});
const APPLAUSO = 'Qui non conta vincere: <b>conta piacere</b>. Ogni mossa riempie la barra degli applausi. Combo e Risonanza valgono di più. Ma il pubblico ricorda le ultime tre mosse del gruppo: ripeterle lo annoia. Allo scadere dei vostri turni cala il sipario, comunque vada.';
const DRAGO = { arena: 'palcoSp', lieve: .9, foes: [['dragoSp', 6, 2]], noflee: 1, music: 'teatro', meta: { k: 'applauso', titolo: 'Applausi', turni: 14, spiega: APPLAUSO } };
Object.assign(FIGHTS, {
  dragoSp: DRAGO,
  dragoFumoSp: { ...DRAGO, foes: [['dragoSp', 6, 2, { atk: 32, mag: 27 }]] }, // con il fumo il drago ci vede poco
  congiuraSp: { arena: 'palco2Sp', foes: [['congiuratoSp', 6, 1], ['congiuratoSp', 6, 4]], noflee: 1, music: 'lama', meta: { k: 'applauso', titolo: 'Applausi', turni: 12, spiega: APPLAUSO } },
  sottoSp: { arena: 'sottoSp', clemente: .94, foes: [['guardiaSp', 6, 1], ['guardiaSp', 7, 3], ['guardiaSp', 6, 5]], noflee: 1 },
  reSp: { arena: 'tronoSp', clemente: .85, foes: [['reSp', 6, 3]], music: 'boss', noflee: 1, fasi: [
    { at: .62, sfx: 'quake', dice: [['lapoSp', 'La gente applaude! Credono che sia finto!'], ['taddeoSp', 'E tu non dirglielo!']], buff: 'furia' },
    { at: .3, sfx: 'smash', dice: [['celsoSp', '«Il re di legno perde un braccio. La regina non indietreggia.»'], ['ginepraSp', 'C\'è scritto davvero?'], ['celsoSp', 'A-adesso sì.']], sk: [['siparioSp', .3], ['fondaleSp', .25], ['manonaSp', .25]] }] },
});
// Con la botola pronta la macchina ci finisce dentro con un piede: parte più bassa e più debole
FIGHTS.reBotolaSp = { ...FIGHTS.reSp, foes: [['reSp', 6, 3, { pv: 1850, vel: 13, nota: 'Una macchina di scena vecchia di un secolo. Ha messo un piede nella botola, e non gli è piaciuto.' }]] };
