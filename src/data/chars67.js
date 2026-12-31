// Braccia in alto: chi combatte, i giganti, e la regola del vapore (battle-core.js: `vapore`, `vap`, `soffia`).
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import '../coreo67.js';
Object.assign(CHARS, {
  egleGg: { name: 'Egle', full: 'Egle Fornari', role: 'Fuochista', st: { pv: [150, 17], pe: [52, 4.4], atk: [21, 2.8], dif: [16, 2.2], mag: [20, 2.7], res: [17, 2.3], vel: [16, 1.1] }, mov: 4, rng: 1, sk: [['palataGg', 1], ['troppoGg', 1], ['secchioGg', 1]], ris: 'aperturaGg', bio: 'Disegnava caldaie. Adesso le riempie. Dice che si dorme meglio.' },
  costanteGg: { name: 'Costante', full: 'Costante', role: 'Gigante', st: { pv: [236, 27], pe: [20, 1], atk: [27, 3.5], dif: [22, 2.9], mag: [12, 1.4], res: [17, 2.2], vel: [11, .8] }, mov: 3, rng: 1, vapore: 2, sk: [['maglioGg', 1], ['spintaGg', 1], ['sfogoGg', 1], ['reggiGg', 1]], ris: 'bracciaGg', bio: 'Tre metri di ferro. Capisce una parola sola, e nessuno sa chi gliel\'ha insegnata.' },
  brigidaGg: { name: 'Brigida', full: 'Brigida Ferralba', role: 'Padrona della fonderia', st: { pv: [176, 20], pe: [48, 4], atk: [24, 3.1], dif: [19, 2.6], mag: [18, 2.4], res: [17, 2.3], vel: [10, .8] }, mov: 3, rng: 1, sk: [['martelloGg', 1], ['toppaGg', 1]], ris: 'padronaGg', bio: 'Sessantun anni, quattro generazioni di fonditori, un debito solo. Grosso.' },
  corinnaGg: { name: 'Corinna', full: 'Corinna Saetta', role: 'Pilota di Fulmine', st: { pv: [150, 17], pe: [46, 4], atk: [25, 3.3], dif: [15, 2.1], mag: [18, 2.4], res: [15, 2.1], vel: [19, 1.3] }, mov: 5, rng: 1, sk: [['chiaveGg', 1], ['curvaGg', 1]], ris: 'saettaGg', bio: 'Saetta è il nome d\'arte. Quello vero è Pecorella, e non si dice.' },
});
COMBOS.push(
  { id: 'caldaiaGg', pair: ['egleGg', 'costanteGg'], name: 'Tutta la Pala', pow: 3, area: 1, el: 'fuoco', delay: 16, solo: 'giganti', d: 'Lei butta dentro il carbone, la pala e un guanto. Lui ringrazia a modo suo. Colpisce un\'area.' },
  { id: 'casaGg', pair: ['egleGg', 'brigidaGg'], name: 'Pausa Pranzo', heal: .32, buff: 'scudo', all: 1, solo: 'giganti', d: 'Pane, frittata, tre minuti. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  palataGg: { name: 'Una Palata', kind: 'tec', ps: 10, target: 'ally', range: 4, soffia: 2, haste: 8, svelta: 80, fx: 'buff', d: 'Due tacche di vapore a un gigante amico, che agisce prima. Se ne ha già quattro, salta la valvola.' },
  troppoGg: { name: 'Una Palata di Troppo', kind: 'tec', ps: 16, pow: .9, range: 4, soffia: 2, fx: 'shot', d: 'Il carbone, nella caldaia degli altri. Due tacche in più: con quattro o cinque salta la valvola, con meno picchia più forte.' },
  secchioGg: { name: 'Secchiata', kind: 'arte', pe: 9, pow: 1.4, range: 4, el: 'acqua', cast: 3, soffia: -2, fx: 'ice', d: 'Acqua del pozzo, in piena caldaia. Toglie due tacche di vapore.' },
  aperturaGg: { name: 'Valvola Aperta', kind: 'ris', pow: 4.2, range: 4, area: 1, el: 'vento', delay: 26, fx: 'wind', d: 'Un quarto di giro, contrario. Colpisce un\'area.' },
  maglioGg: { name: 'Maglio', kind: 'tec', ps: 8, vap: -1, pow: 1.65, range: 1, fx: 'smash', d: 'Il lavoro di sempre, su un\'altra incudine.' },
  spintaGg: { name: 'Permesso', kind: 'tec', ps: 14, vap: -2, pow: 1.95, range: 1, delay: 12, el: 'terra', spinge: 1, fx: 'smash', d: 'Deve passare. Allontana di una casella e fa perdere tempo.' },
  sfogoGg: { name: 'Sfogo', kind: 'tec', ps: 18, vap: -3, pow: 1.85, range: 2, area: 1, el: 'fuoco', fx: 'fire', d: 'Tutto quello che ha dentro, fuori. Colpisce un\'area.' },
  reggiGg: { name: 'Reggi!', kind: 'tec', ps: 10, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'L\'unica parola che capisce. Alza le braccia, e i colpi vanno tutti a lui.' },
  bracciaGg: { name: 'Braccia in Alto', kind: 'ris', target: 'foes', pow: 3, el: 'terra', delay: 26, fx: 'quake', d: 'Le alza. Poi le abbassa. Colpisce tutti e fa perdere tempo.' },
  martelloGg: { name: 'Martello di Famiglia', kind: 'tec', ps: 18, pow: 1.75, range: 1, delay: 12, el: 'terra', fx: 'smash', d: 'Quattro generazioni, lo stesso manico. Più o meno. Fa perdere tempo.' },
  toppaGg: { name: 'Toppa e Bullone', kind: 'arte', pe: 12, target: 'ally', range: 4, heal: 1.8, buff: 'scudo', cast: 4, fx: 'heal', d: 'Va bene per le caldaie e per le persone. Cura e protegge.' },
  padronaGg: { name: 'Qui Comando Io', kind: 'ris', pow: 4.3, range: 2, area: 1, el: 'terra', delay: 28, fx: 'smash', d: 'Non alza la voce. Alza il martello. Colpisce un\'area.' },
  chiaveGg: { name: 'Chiave del Ventidue', kind: 'tec', ps: 16, pow: 1.7, range: 1, delay: 14, fx: 'smash', d: 'Stringe tutto. Anche le conversazioni. Fa perdere tempo.' },
  curvaGg: { name: 'Curva Stretta', kind: 'arte', pe: 11, pow: 1.65, range: 4, area: 1, el: 'vento', cast: 4, fx: 'wind', d: 'Fa la curva a piedi, ma col rumore giusto. Colpisce un\'area.' },
  saettaGg: { name: 'Saetta', kind: 'ris', pow: 4.3, range: 4, el: 'vento', delay: 24, fx: 'bolt', d: 'Era sui manifesti. Adesso è qui.' },
  // i giganti degli altri
  gonnaGg: { name: 'Giro di Gonna', kind: 'tec', ps: 0, vap: -2, pow: 1.3, range: 1, area: 1, fx: 'slash' }, inchinoGg: { name: 'Inchino', kind: 'tec', ps: 0, vap: -1, pow: 1.35, range: 2, fx: 'smash' },
  scattoGg: { name: 'Scatto', kind: 'tec', ps: 0, vap: -1, pow: 1.4, range: 4, dash: 1, fx: 'smash' }, tuonoGg: { name: 'Tuono', kind: 'tec', ps: 0, vap: -3, pow: 1.55, range: 4, area: 1, delay: 6, el: 'vento', fx: 'bolt' },
  pressaGg: { name: 'Pressa', kind: 'tec', ps: 0, vap: -2, pow: 1.5, range: 1, delay: 8, fx: 'smash' }, pistoneGg: { name: 'Pistone', kind: 'tec', ps: 0, vap: -1, pow: 1.3, range: 2, spinge: 1, fx: 'smash' }, passoGg: { name: 'Passo Pesante', kind: 'arte', pe: 0, pow: 1.45, range: 9, area: 1, cast: 10, warn: 1, el: 'terra', fx: 'quake' },
});
const E = o => ({ mov: 3, rng: 1, gold: 0, big: 1, boss: 1, ...o });
Object.assign(ENEMIES, {
  baronessaGg: E({ name: 'Baronessa', spr: 'baronessaGg', gd: 4, lv: 8, pv: 1050, atk: 88, dif: 16, mag: 40, res: 14, vel: 14, vapore: 1, xp: 160, sk: [['gonnaGg', .4], ['inchinoGg', .35]], weak: 'acqua', nota: 'Il cappello è vero. Il <b>vapore</b> sale a ogni suo turno: oltre le cinque tacche salta la valvola, e perde il turno.' }),
  fulmineGg: E({ name: 'Fulmine', spr: 'fulmineGg', gd: 5, lv: 9, pv: 1350, atk: 78, dif: 17, mag: 60, res: 15, vel: 17, mov: 5, vapore: 2, xp: 220, sk: [['scattoGg', .4], ['tuonoGg', .35]], weak: 'terra', nota: 'Consuma vapore a ogni <b>Scatto</b>. Quando ne ha tre tacche arriva il <b>Tuono</b>.' }),
  primoGg: E({ name: 'Primo', spr: 'primoGg', gd: 6, lv: 11, pv: 1950, atk: 102, dif: 20, mag: 92, res: 18, vel: 15, vapore: 3, xp: 400, sk: [['pressaGg', .34], ['pistoneGg', .3], ['passoGg', .22]], weak: 'acqua', nota: 'Le cuciture sono tutte dritte, e lucide. Sotto la vernice bianca c\'è del ferro più vecchio.' }),
});
const palio = (id, o) => ({ arena: 'palioGg', music: 'boss', noflee: 1, foes: [[id, 5, 2]], ...o });
Object.assign(FIGHTS, {
  palio1Gg: palio('baronessaGg', { fasi: [{ at: .5, sfx: 'corno', dice: [['olivaGg', 'Scusate, ho perso un punto. Un momento... ecco. Dicevamo?'], ['egleGg', 'Sta *lavorando a maglia*.']] }] }),
  palio2Gg: palio('fulmineGg', { fasi: [{ at: .5, sfx: 'tuono', dice: [['corinnaGg', 'Ti piace, eh? Quattro cilindri! E ne uso *tre*!'], ['brigidaGg', 'Allora il quarto è rotto.']] }] }),
  finaleGg: palio('primoGg', { arena: 'palioSGg', fasi: [
    { at: .66, sfx: 'quake', dice: [['corinnaGg', 'Non guarda noi! Guarda per terra!'], ['egleGg', 'Vuole passare. E noi siamo in mezzo.']] },
    { at: .33, sfx: 'scricchiolio', dice: [['teobaldoGg', 'Egle! La valvola! Dove l\'hai messa, la valvola?'], ['egleGg', 'A pagina quaranta! *L\'avete tolta voi!*']] }] }),
});
