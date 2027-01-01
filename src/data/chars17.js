// La banda dei fantasmi: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  ademaro: { name: 'Ademaro', full: 'Ademaro Lenti', role: 'Accompagnatore', st: { pv: [148, 18], pe: [66, 6], atk: [25, 3.2], dif: [15, 2.1], mag: [19, 2.5], res: [16, 2.2], vel: [11, .7] }, mov: 4, rng: 1, sk: [['lanternaAdR', 1], ['precedenzaR', 1], ['riposoR', 5]], ris: 'ultimosaluto', bio: 'Ex becchino. Vede i fantasmi così bene che non li distingue dagli altri. Per sicurezza saluta tutti.' },
  nilde: { name: 'Nilde', full: 'Nilde Requie', role: 'Titolare', st: { pv: [120, 14], pe: [58, 5], atk: [26, 3.4], dif: [12, 1.7], mag: [14, 1.8], res: [13, 1.8], vel: [16, 1] }, mov: 4, rng: 4, sk: [['salegrosso', 1], ['percepisco', 1], ['traslocoR', 5]], ris: 'attaccapanni', bio: 'Ha ereditato una ditta, una targa e trecento corone di affitto arretrato. «Percepisce». Di solito nella direzione sbagliata.' },
  pellegrino: { name: 'Contabile', full: 'Il contabile', role: 'Contabile', st: { pv: [104, 12], pe: [94, 9], atk: [18, 2.4], dif: [12, 1.6], mag: [23, 3], res: [18, 2.3], vel: [12, .7] }, mov: 3, rng: 3, sk: [['scontoR', 1], ['interessiR', 1], ['pareggioR', 5]], ris: 'bilancio', bio: 'Tiene i conti della ditta. È preciso, è gentile, e nessuno lo ringrazia mai. Il tè lo lascia sempre lì.' },
});
COMBOS.push(
  { id: 'dittaR', pair: ['ademaro', 'nilde'], name: 'Più a Sinistra', pow: 2.7, area: 1, delay: 15, d: 'Lui dice dov\'è. Lei tira. Funziona al secondo tentativo.' },
  { id: 'quadraR', pair: ['ademaro', 'pellegrino'], name: 'I Conti Tornano', heal: .4, buff: 'scudo', all: 1, d: 'Uno regge la lanterna, l\'altro fa la somma. Cura e protegge tutti.' },
  { id: 'famigliaR', pair: ['nilde', 'pellegrino'], name: 'Ragione Sociale', pow: 2.8, area: 1, el: 'tempo', d: 'Lei non sa perché ha mirato proprio lì. È un\'idea che le è venuta in mente.' });
Object.assign(SKILLS, {
  lanternaAdR: { name: 'Lanterna', kind: 'arte', pe: 10, pow: 1.55, range: 4, el: 'fuoco', cast: 4, fx: 'fire', d: 'Illumina chi preferirebbe di no.' },
  precedenzaR: { name: 'Prego, Dopo di Lei', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si toglie il cappello e aspetta. I nemici se la prendono con lui.' },
  riposoR: { name: 'Buon Riposo', kind: 'tec', ps: 35, pow: 2, range: 1, delay: 20, fx: 'smash', d: 'Un colpo di vanga, molto educato.' },
  ultimosaluto: { name: 'Ultimo Saluto', kind: 'ris', target: 'foes', pow: 2.5, el: 'fuoco', delay: 18, fx: 'fire', d: 'Accende tutti i lumi insieme. Colpisce tutti i nemici.' },
  salegrosso: { name: 'Sale Grosso', kind: 'tec', ps: 20, pow: 1.5, range: 4, slow: 1, fx: 'shot', d: 'Avanzato dalla cucina. Contro i fantasmi funziona. Contro la pasta anche. Rallenta.' },
  percepisco: { name: '«Percepisco!»', kind: 'arte', pe: 10, target: 'ally', range: 4, area: 1, buff: 'furia', fx: 'buff', d: 'Non percepisce niente. Però lo dice con una convinzione che aiuta. Aumenta l\'attacco in un\'area.' },
  traslocoR: { name: 'Piccolo Trasloco', kind: 'tec', ps: 35, pow: 1.7, range: 4, area: 1, delay: 10, fx: 'smash', d: 'Un armadio, dall\'alto. Colpisce un\'area.' },
  attaccapanni: { name: 'Là! No, Là!', kind: 'ris', pow: 3.6, range: 4, area: 1, delay: 25, fx: 'shot', d: 'Tira dappertutto. Statisticamente, uno lo prende.' },
  scontoR: { name: 'Sconto', kind: 'arte', pe: 10, heal: 2, range: 5, target: 'ally', cast: 7, fx: 'heal', d: 'Toglie qualcosa dal dolore di un compagno. Lo segna comunque.' },
  interessiR: { name: 'Interessi', kind: 'arte', pe: 13, pow: 1.5, range: 5, el: 'tempo', dot: 1, cast: 5, fx: 'bolt', d: 'Fa male subito, e un po\' anche dopo.' },
  pareggioR: { name: 'Pareggio', kind: 'arte', pe: 22, heal: 1.7, range: 5, area: 2, target: 'ally', cast: 12, fx: 'heal', d: 'Cura i compagni in un\'area. Tutti alla pari.' },
  bilancio: { name: 'Bilancio di Fine Anno', kind: 'ris', target: 'allies', healPct: .6, revive: 1, buff: 'scudo', fx: 'heal', d: 'Alla fine i conti si chiudono, e ci sono ancora tutti. Cura e rialza chi è a terra.' },
  // nemici
  sospiroR: { name: 'Sospiro', kind: 'arte', pe: 0, pow: 1.3, range: 5, cast: 7, el: 'tempo', fx: 'bolt' }, graffioR: { name: 'Mani di Fumo', kind: 'tec', ps: 0, pow: 1.3, range: 1, delay: 8, fx: 'slash' },
  cambialeR: { name: 'Pioggia di Cambiali', kind: 'arte', pe: 0, pow: 1.6, range: 8, area: 1, cast: 14, warn: 1, fx: 'slash' }, moraR: { name: 'Mora', kind: 'arte', pe: 0, pow: 1.35, range: 6, slow: 1, cast: 7, el: 'tempo', fx: 'bolt' },
  scadenzaR: { name: 'Scade a Mezzanotte', kind: 'arte', pe: 0, pow: 1.8, range: 9, area: 2, cast: 18, warn: 1, el: 'tempo', delay: 8, fx: 'smash' }, morsoR: { name: 'Clausola in Piccolo', kind: 'tec', ps: 0, pow: 1.5, range: 1, fx: 'slash' },
});
Object.assign(ITEMS, { occhialiR: { name: 'Occhiali da Spiriti', slot: 'acc', mod: { mag: 4, res: 3 }, price: 0, d: 'Magia +4, Resistenza +3. Comprati da Nilde. Sono occhiali da lettura.' } });
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  ranR: E({ name: 'Rancore', spr: 'rancoreR', fly: 1, lv: 3, pv: 84, atk: 22, dif: 10, mag: 20, res: 10, vel: 13, xp: 40, gold: 0, sk: [['graffioR', .25], ['sospiroR', .25]], weak: 'fuoco', drop: ['pozione', .45], nota: 'Non è un fantasma. È quello che resta quando nessuno ascolta.' }),
  vecR: E({ name: 'Rancore Vecchio', spr: 'rancoreR', fly: 1, lv: 5, pv: 168, atk: 27, dif: 13, mag: 25, res: 13, vel: 12, xp: 80, gold: 0, sk: [['sospiroR', .35], ['graffioR', .2]], weak: 'fuoco', drop: ['tisana', .5] }),
  contoR: E({ name: 'Il Conto', spr: 'contoR', boss: 1, lv: 8, pv: 1180, atk: 38, dif: 20, mag: 28, res: 17, vel: 11, xp: 300, gold: 0, sk: [['cambialeR', .3], ['moraR', .22], ['morsoR', .22]], weak: 'fuoco', nota: 'Trent\'anni di cambiali, pagate e non. Brucia bene: è carta.' }),
});
Object.assign(FIGHTS, {
  pianoR: { arena: 'casaR', lieve: .85, foes: [['ranR', 6, 1], ['ranR', 7, 3], ['ranR', 6, 5]], noflee: 1 },
  soffittaR: { arena: 'soffittaR', lieve: .9, foes: [['ranR', 6, 1], ['ranR', 6, 5], ['vecR', 7, 3]], noflee: 1, meta: { k: 'proteggi', titolo: 'Proteggi Giannetto', chi: 'giannettoR', nome: 'Giannetto', x: 0, y: 1, pv: .75, perso: 'Giannetto non ce l\'ha fatta a restare in piedi.', spiega: 'I rancori vogliono anche il bambino, e <b>non deve cadere</b>. Chi si difende accanto a lui lo ripara. Le cure funzionano anche su di lui.' } },
  cimiteroR: { arena: 'cimiteroR', lieve: .85, foes: [['vecR', 6, 3], ['ranR', 7, 1], ['ranR', 7, 5]], noflee: 1 },
  contoR: { arena: 'cantinaR', lieve: 1.2, clemente: 1.15, foes: [['contoR', 6, 3]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'smash', dice: [['nilde', 'Preso?'], ['ademaro', 'Quasi. Un po\' più a sinistra.'], ['pellegrino', 'La sua sinistra o la nostra?']], foes: [['ranR', 8, 1]] },
    { at: .33, sfx: 'quake', dice: [['pellegrino', 'Adesso arriva la scadenza. Attenti alla mezzanotte.'], ['ademaro', 'Dice di stare attenti.'], ['nilde', 'L\'ho... l\'avevo capito.']], sk: [['scadenzaR', .3], ['cambialeR', .28], ['morsoR', .2]] }] },
});
