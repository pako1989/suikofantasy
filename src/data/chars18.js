// Ladri di ricordi: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  tilla: { name: 'Tilla', full: 'Tilla Sarti', role: 'Scassinatrice', st: { pv: [122, 15], pe: [60, 5], atk: [27, 3.5], dif: [13, 1.8], mag: [15, 1.9], res: [13, 1.8], vel: [17, 1.1] }, mov: 5, rng: 1, sk: [['grimaldello', 1], ['duegiri', 1], ['doppiofondo', 5]], ris: 'passepartout', bio: 'Apre qualsiasi cosa. Porta al collo una chiave che non apre niente. Non ha mai sognato, che lei sappia.' },
  osmano: { name: 'Osmano', full: 'Osmano Bua', role: 'Materassaio', st: { pv: [158, 20], pe: [72, 7], atk: [23, 2.9], dif: [17, 2.3], mag: [19, 2.4], res: [15, 2], vel: [10, .6] }, mov: 3, rng: 1, sk: [['ninnaW', 1], ['rimbocca', 1], ['materassata', 5]], ris: 'granninna', bio: 'Vende materassi e non dorme da undici anni. La sua ninna nanna funziona su tutti, tranne che su di lui.' },
  quinto: { name: 'Quinto', full: 'Quinto, cavaliere', role: 'Cavaliere', st: { pv: [130, 16], pe: [64, 6], atk: [25, 3.3], dif: [16, 2.1], mag: [18, 2.4], res: [15, 2], vel: [13, .8] }, mov: 4, rng: 1, sk: [['altola', 1], ['carica', 1], ['parolaW', 5]], ris: 'ordineW', bio: 'Esiste soltanto nei sogni. Ha una corona di cartone, una spada di legno e un ordine importantissimo, che al momento non ricorda.' },
});
COMBOS.push(
  { id: 'bottegaW', pair: ['tilla', 'osmano'], name: 'Si Provano', pow: 2.7, area: 1, delay: 15, d: 'Lui mette il materasso. Lei fa in modo che ci cadano sopra. Colpisce un\'area.' },
  { id: 'guardiaW', pair: ['tilla', 'quinto'], name: 'Facciamo la Guardia', pow: 2.8, area: 1, el: 'vento', d: 'Una chiave e una spada di legno. Non serve altro. Colpisce un\'area.' },
  { id: 'ninnaW', pair: ['osmano', 'quinto'], name: 'Sulle Spalle', heal: .4, buff: 'scudo', all: 1, d: 'Da lassù si vede tutto, e non fa paura niente. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  grimaldello: { name: 'Grimaldello', kind: 'tec', ps: 20, pow: 1.55, range: 1, delay: 12, fx: 'slash', d: 'Ogni cosa ha un punto in cui cede. Fa perdere tempo al bersaglio.' },
  duegiri: { name: 'Due Mandate', kind: 'tec', ps: 25, pow: 1.4, range: 4, slow: 1, fx: 'shot', d: 'Chiude a chiave un nemico, nel suo posto. Lo rallenta.' },
  doppiofondo: { name: 'Doppio Fondo', kind: 'tec', ps: 38, pow: 1.95, range: 4, dash: 1, delay: 15, fx: 'slash', d: 'Sparisce da una parte, esce dall\'altra.' },
  passepartout: { name: 'Passepartout', kind: 'ris', pow: 3.7, range: 4, area: 1, delay: 25, fx: 'slash', d: 'Tutte le serrature, tutte insieme. Colpisce un\'area.' },
  ninnaW: { name: 'Ninna Nanna', kind: 'arte', pe: 11, heal: 2, range: 5, target: 'ally', cast: 7, fx: 'heal', d: 'Una strofa sola, pianissimo. Cura un compagno.' },
  rimbocca: { name: 'Rimboccare', kind: 'arte', pe: 12, range: 5, target: 'ally', buff: 'scudo', cast: 5, fx: 'buff', d: 'Coperta fin sotto il mento. Aumenta la difesa di un compagno.' },
  materassata: { name: 'Materassata', kind: 'tec', ps: 35, pow: 1.7, range: 2, area: 1, delay: 15, fx: 'smash', d: 'Lana di prima tosatura, matrimoniale. Colpisce un\'area.' },
  granninna: { name: 'La Canzone Intera', kind: 'ris', target: 'allies', healPct: .6, revive: 1, buff: 'scudo', fx: 'heal', d: 'Di solito dormono tutti alla seconda strofa. Questa volta arriva in fondo. Cura e rialza chi è a terra.' },
  altola: { name: 'Altolà!', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si mette davanti e chiede la parola d\'ordine. I nemici se la prendono con lui.' },
  carica: { name: 'Carica del Cavaliere', kind: 'tec', ps: 28, pow: 1.65, range: 3, dash: 1, fx: 'slash', d: 'Il cavallo è immaginario. L\'urto no.' },
  parolaW: { name: 'Parola d\'Ordine', kind: 'arte', pe: 18, pow: 1.6, range: 5, area: 1, el: 'vento', cast: 8, fx: 'wind', d: 'La grida così forte che i sogni gli credono. Colpisce un\'area.' },
  ordineW: { name: 'Importantissimo', kind: 'ris', target: 'foes', pow: 2.5, el: 'vento', delay: 18, fx: 'wind', d: 'Per un momento la spada di legno è una spada. Colpisce tutti i nemici.' },
  // nemici
  nienteW: { name: 'Non Pensarci', kind: 'arte', pe: 0, pow: 1.3, range: 5, cast: 7, slow: 1, fx: 'bolt' }, soffocaW: { name: 'Morbido', kind: 'tec', ps: 0, pow: 1.3, range: 1, delay: 10, fx: 'smash' },
  lenzuolaW: { name: 'Lenzuola Pulite', kind: 'arte', pe: 0, pow: 1.55, range: 8, area: 1, cast: 14, warn: 1, fx: 'wind' }, passeraW: { name: 'Passerà', kind: 'arte', pe: 0, pow: 1.4, range: 7, slow: 1, cast: 8, el: 'tempo', fx: 'bolt' },
  biancoW: { name: 'Notte Serena', kind: 'arte', pe: 0, pow: 1.8, range: 9, area: 2, cast: 18, warn: 1, el: 'tempo', delay: 8, fx: 'smash' }, abbraccioW: { name: 'Abbraccio Pesante', kind: 'tec', ps: 0, pow: 1.5, range: 1, delay: 8, fx: 'smash' },
});
Object.assign(ITEMS, { luminoW: { name: 'Lumino da Notte', slot: 'acc', mod: { res: 4, dif: 2 }, price: 0, d: 'Resistenza +4, Difesa +2. Non fa molta luce. Quanta basta.' } });
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  quiW: E({ name: 'Quieta', spr: 'quietaW', fly: 1, lv: 3, pv: 86, atk: 22, dif: 10, mag: 19, res: 10, vel: 12, xp: 40, gold: 6, sk: [['soffocaW', .25], ['nienteW', .25]], weak: 'vento', drop: ['pozione', .45], nota: 'Non fa male. Fa niente. Dopo un po\' ci si dimentica di difendersi.' }),
  graW: E({ name: 'Grande Quieta', spr: 'quietaW', fly: 1, lv: 5, pv: 170, atk: 27, dif: 13, mag: 24, res: 13, vel: 11, xp: 80, gold: 14, sk: [['nienteW', .35], ['soffocaW', .2]], weak: 'vento', drop: ['tisana', .5] }),
  quieteW: E({ name: 'La Quiete', spr: 'quieteW', boss: 1, lv: 9, pv: 1420, atk: 44, dif: 20, mag: 34, res: 18, vel: 11, xp: 300, gold: 0, sk: [['lenzuolaW', .3], ['passeraW', .22], ['abbraccioW', .22]], weak: 'vento', nota: 'Tutto quello che una città ha smesso di sentire, in un posto solo. Ha una voce gentilissima.' }),
});
Object.assign(FIGHTS, {
  onda1W: { arena: 'sognoAW', lieve: .85, foes: [['quiW', 6, 2], ['quiW', 7, 4]] },
  onda2W: { arena: 'sognoBW', lieve: .85, foes: [['quiW', 6, 1], ['quiW', 7, 3], ['quiW', 6, 5]] },
  onda3W: { arena: 'sognoCW', lieve: .9, foes: [['graW', 6, 2], ['quiW', 7, 4]] },
  paneW: { arena: 'sognoAW', lieve: .85, foes: [['quiW', 6, 1], ['quiW', 7, 3], ['quiW', 6, 5]], noflee: 1 },
  scuolaW: { arena: 'sognoBW', lieve: .88, foes: [['quiW', 6, 1], ['graW', 7, 3], ['quiW', 6, 5]], noflee: 1, meta: { k: 'resisti', titolo: 'Fino alla campanella', turni: 11, almeno: 3, arrivi: [['quiW', 8, 1], ['quiW', 8, 4]], spiega: 'Mancano cinque minuti alla fine dell\'ora, e i banchi vuoti continuano ad alzarsi. Basta che <b>qualcuno resti in piedi</b> fino alla campanella.' } },
  filoW: { arena: 'sognoCW', lieve: .9, foes: [['quiW', 6, 1], ['quiW', 6, 5], ['graW', 7, 3]], noflee: 1, meta: { k: 'proteggi', titolo: 'Proteggi Berenice', chi: 'bereniceW', nome: 'Berenice', x: 0, y: 1, pv: .75, perso: 'Berenice si è addormentata del tutto.', spiega: 'Le Quieti vogliono riaddormentare Berenice, e <b>non deve cadere</b>. Chi si difende accanto a lei la ripara. Le cure funzionano anche su di lei.' } },
  quieteW: { arena: 'sognoDW', lieve: 1.13, clemente: 1.07, foes: [['quieteW', 6, 3]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'wind', dice: [['osmano', 'È morbida. Ho sonno. Tilla, io ho *sonno*.'], ['tilla', 'Proprio adesso?!'], ['quinto', 'Signor Osmano! La visuale! Mi serve la visuale!']], foes: [['quiW', 8, 1]] },
    { at: .33, sfx: 'quake', dice: [['quinto', 'Di qui non si passa. È un ordine.'], ['tilla', 'Quinto... tossisce ancora. La sento.'], ['quinto', 'Allora siamo in tempo, mia signora.']], sk: [['biancoW', .3], ['lenzuolaW', .28], ['abbraccioW', .2]] }] },
});
