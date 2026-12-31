// Ferro dolce: una fabbra, un ottonaio con due candelieri e un mantice di nove anni. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import '../coreo74.js';
Object.assign(CHARS, {
  minaFd: { name: 'Mina', full: 'Mina', role: 'Fabbra', st: { pv: [222, 25], pe: [40, 3.2], atk: [28, 3.6], dif: [21, 2.8], mag: [15, 2], res: [17, 2.3], vel: [13, .9] }, mov: 4, rng: 1, sk: [['martelloFd', 1], ['tenagliaFd', 1], ['calorFd', 1]], ris: 'battituraFd', bio: 'Ventidue anni, tre generazioni di fuoco sulle spalle, e un grembiule che le sta largo.' },
  tobiaFd: { name: 'Tobia', full: 'Tobia', role: 'Ottonaio', st: { pv: [190, 21], pe: [52, 4.2], atk: [22, 2.9], dif: [17, 2.4], mag: [24, 3.1], res: [19, 2.6], vel: [16, 1.1] }, mov: 4, rng: 3, sk: [['candeliereFd', 1], ['lucidoFd', 1], ['cenaFd', 1]], ris: 'rintoccoFd', bio: 'L\'ottone lo gira così sottile che suona. Dice «dopo» con un sorriso già pronto.' },
  nilloFd: { name: 'Nillo', full: 'Nillo', role: 'Mantice', st: { pv: [160, 18], pe: [58, 4.6], atk: [17, 2.4], dif: [15, 2.1], mag: [22, 2.9], res: [18, 2.5], vel: [19, 1.2] }, mov: 5, rng: 2, sk: [['soffioFd', 1], ['chiodiFd', 1], ['braceFd', 1]], ris: 'trecentoFd', bio: 'Nove anni. Conta i mantici. Dopo i trecento il braccio diventa di un altro.' },
});
COMBOS.push(
  { id: 'mareaFd', pair: ['minaFd', 'nilloFd'], name: 'Ferro Bianco', pow: 3, el: 'fuoco', delay: 18, solo: 'ferro', d: 'Lui soffia, lei aspetta il colore. Un colpo solo, al momento giusto.' },
  { id: 'dueFd', pair: ['minaFd', 'tobiaFd'], name: 'Due Metalli', pow: 2.6, area: 1, delay: 20, solo: 'ferro', d: 'Ferro e ottone, uno dopo l\'altro. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  martelloFd: { name: 'Colpo Pieno', kind: 'tec', ps: 17, pow: 1.95, range: 1, delay: 8, fx: 'smash', d: 'Uno solo, dove serve. Fa perdere tempo.' },
  tenagliaFd: { name: 'Tenaglia', kind: 'tec', ps: 15, pow: 1.45, range: 2, spinge: -1, fx: 'slash', d: 'Vieni qui che ti vedo meglio. Tira il bersaglio di una casella.' },
  calorFd: { name: 'Marchio Rovente', kind: 'arte', pe: 11, pow: 1.75, range: 2, el: 'fuoco', cast: 3, fx: 'fire', d: 'Da caldo il ferro ascolta. Gli altri, di solito, gridano.' },
  battituraFd: { name: 'Tre Generazioni', kind: 'ris', pow: 4.8, range: 3, el: 'fuoco', delay: 24, fx: 'crit', d: 'Una zappa, una spada, e poi il suo. Un bersaglio solo.' },
  candeliereFd: { name: 'Candeliere', kind: 'tec', ps: 15, pow: 1.6, range: 4, slow: 1, fx: 'smash', d: 'È quello che aveva in mano. Rallenta.' },
  lucidoFd: { name: 'Lucido a Specchio', kind: 'arte', pe: 12, pow: 1.6, range: 5, area: 1, el: 'luce', cast: 3, fx: 'bolt', d: 'Il sole basso di dicembre, tutto in faccia. Colpisce un\'area.' },
  cenaFd: { name: 'Quando Ceniamo', kind: 'arte', pe: 11, target: 'ally', range: 4, heal: 1.8, cast: 3, fx: 'heal', d: 'Cucina lui. Non ha detto bene. Cura un compagno.' },
  rintoccoFd: { name: 'Ottone Sottile', kind: 'ris', pow: 4.1, range: 5, area: 1, el: 'vento', delay: 24, fx: 'wind', d: 'Un colpetto con l\'unghia, e suona tutta la valle. Colpisce un\'area.' },
  soffioFd: { name: 'Mantice', kind: 'tec', ps: 15, target: 'ally', range: 5, haste: 20, svelta: 75, fx: 'buff', d: 'Trecentoquattordici. Un compagno agisce molto prima.' },
  chiodiFd: { name: 'Chiodi Storti', kind: 'tec', ps: 16, pow: 1.4, range: 4, area: 1, fx: 'slash', d: 'I più belli se li tiene. Colpisce un\'area.' },
  braceFd: { name: 'Paletta di Brace', kind: 'arte', pe: 12, target: 'ally', range: 4, area: 1, heal: 1.45, cast: 4, fx: 'heal', d: 'Da tenere vicino, ma non in mano. Cura chi è vicino.' },
  trecentoFd: { name: 'Trecento di Fila', kind: 'ris', pow: 4, range: 4, area: 1, el: 'fuoco', delay: 20, fx: 'fire', d: 'E poi il braccio è di un altro. Colpisce un\'area.' },
  // gli altri
  morsoFd: { name: 'Morso Gelato', kind: 'tec', ps: 0, pow: 1.4, range: 1, slow: 1, fx: 'slash' }, ululatoFd: { name: 'Ululato', kind: 'arte', pe: 0, pow: 1.25, range: 5, area: 1, cast: 6, warn: 1, el: 'vento', fx: 'wind' },
  zampataFd: { name: 'Zampa di Leone', kind: 'tec', ps: 0, pow: 1.5, range: 2, spinge: 1, fx: 'smash' }, sportelloFd: { name: 'Sorriso', kind: 'arte', pe: 0, pow: 1.5, range: 6, area: 1, cast: 8, warn: 1, vap: -3, el: 'fuoco', fx: 'fire' }, rotolaFd: { name: 'In Discesa', kind: 'tec', ps: 0, pow: 1.35, range: 4, area: 1, cast: 5, warn: 1, fx: 'smash' },
  scintillaFd: { name: 'Tizzone', kind: 'arte', pe: 0, pow: 1.2, range: 5, el: 'fuoco', cast: 3, fx: 'fire' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  lupoEFd: E({ name: 'Lupo Magro', spr: 'lupo', lv: 8, pv: 320, atk: 46, dif: 14, mag: 18, res: 12, vel: 17, mov: 5, xp: 90, sk: [['morsoFd', .35]], weak: 'fuoco', nota: 'Ha fame da novembre. La valigia della signora sapeva di prosciutto.' }),
  capoEFd: E({ name: 'Lupo col Guanto', spr: 'grigio', lv: 9, pv: 620, atk: 52, dif: 17, mag: 42, res: 15, vel: 16, mov: 5, xp: 150, sk: [['ululatoFd', .3], ['morsoFd', .3]], weak: 'fuoco', nota: 'Si è preso il guanto sinistro. Non lo molla, neanche per mordere.' }),
  stufaEFd: E({ name: 'Stufa Primavera, modello 4', spr: 'stufaFd', boss: 1, gd: 6, lv: 11, pv: 1340, atk: 54, dif: 20, mag: 52, res: 14, vel: 14, mov: 3, vapore: 1, xp: 300, sk: [['zampataFd', .3], ['sportelloFd', .32], ['rotolaFd', .2]], weak: 'acqua', nota: 'Un solo pezzo di ghisa, e un sorriso. Il <b>vapore</b> sale a ogni suo turno: oltre le cinque tacche perde il turno, e il coperchio.' }),
  tizzoneEFd: E({ name: 'Tizzone', spr: 'tizzoneFd', lv: 9, pv: 230, atk: 38, dif: 10, mag: 44, res: 12, vel: 18, rng: 3, xp: 70, sk: [['scintillaFd', .5]], weak: 'acqua', nota: 'Era in fondo al sacco. Ha preso gusto alla libertà.' }),
});
Object.assign(FIGHTS, {
  lupiFd: { arena: 'valico74Fd', music: 'battaglia', noflee: 1, terra: { ghiaccio: [[4, 1], [4, 2], [5, 2], [4, 4], [5, 4]] }, foes: [['capoEFd', 7, 3], ['lupoEFd', 6, 1], ['lupoEFd', 6, 5]], fasi: [{ at: .5, sfx: 'wind', dice: [['quinziaFd', 'Non per farvi fretta. Ma mi hanno appena scelto l\'altro guanto.'], ['tobiaFd', 'Il candeliere tiene! L\'ho fatto *bene*!']] }] },
  stufaFd: { arena: 'piazza74Fd', clemente: .84, music: 'boss', noflee: 1, foes: [['stufaEFd', 7, 3], ['tizzoneEFd', 5, 1], ['tizzoneEFd', 5, 5]], fasi: [{ at: .6, sfx: 'bell', dice: [['quinziaFd', 'È ancora in garanzia! Cercate di colpirla *di lato*!'], ['minaFd', 'Non c\'è un punto dove cede! Non ce n\'è *uno*!']] }, { at: .3, sfx: 'smash', dice: [['nilloFd', 'Mina! Le sta venendo la faccia che aveva la nonna!']] }] },
});
