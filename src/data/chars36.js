// Non aprite a nessuno: la squadra di Forte Zero, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS, ITEMS } from './chars.js';
Object.assign(CHARS, {
  toscaMu: { name: 'Tosca', full: 'Tosca Fermo', role: 'Sergente', st: { pv: [164, 20], pe: [46, 4], atk: [23, 3.1], dif: [20, 2.6], mag: [14, 1.8], res: [16, 2.1], vel: [13, .9] }, mov: 4, rng: 1, sk: [['spallaMu', 1], ['conmeMu', 1], ['sfondaMu', 10]], ris: 'portaMu', bio: 'Una volta ha aperto una porta che doveva restare chiusa. Lo rifarebbe, e lo ha detto al processo.' },
  elkeMu: { name: 'Elke', full: 'Elke Rask', role: 'Balestriera', st: { pv: [128, 16], pe: [50, 5], atk: [25, 3.3], dif: [14, 1.9], mag: [15, 2], res: [14, 1.9], vel: [19, 1.3] }, mov: 4, rng: 4, sk: [['dardoMu', 1], ['catramaMu', 1], ['treMu', 10]], ris: 'cenaMu', bio: 'Ha mangiato la cena di un generale. Dice che ne valeva la pena, tranne il contorno.' },
  rutaMu: { name: 'Ruta', full: 'Ruta Mele', role: 'Medica', st: { pv: [130, 16], pe: [70, 7], atk: [15, 2], dif: [15, 2], mag: [23, 3], res: [20, 2.6], vel: [14, 1] }, mov: 3, rng: 1, sk: [['grappaMu', 1], ['bendeMu', 1], ['bisturiMu', 1], ['giroMu', 10]], ris: 'mattinoMu', bio: 'Curava i feriti in ordine di gravità invece che di divisa. Per qualcuno è un crimine.' },
  moseMu: { name: 'Mosè', full: 'Mosè Quaglia', role: 'Cuoco', st: { pv: [176, 21], pe: [44, 4], atk: [22, 2.9], dif: [21, 2.7], mag: [17, 2.2], res: [17, 2.2], vel: [9, .7] }, mov: 3, rng: 1, sk: [['mestoloMu', 1], ['brodoMu', 1], ['chiaveMu', 10]], ris: 'pentolaMu', bio: 'Ventidue anni a Forte Zero. La pena era di sei mesi.' },
});
COMBOS.push(
  { id: 'cardineMu', pair: ['toscaMu', 'moseMu'], name: 'Porta in Faccia', pow: 2.9, area: 0, el: 'terra', delay: 20, d: 'Uno tiene la porta, l\'altra ci si butta contro. Fa perdere molto tempo.' },
  { id: 'torciaMu', pair: ['elkeMu', 'rutaMu'], name: 'Grappa Infiammabile', pow: 2.9, area: 1, el: 'fuoco', delay: 12, d: 'La medicina di Ruta, sulla punta di un dardo. Colpisce un\'area.' },
  { id: 'cambioMu', pair: ['toscaMu', 'rutaMu'], name: 'Un\'Ora di Sonno', healPct: .36, buff: 'scudo', target: 'allies', d: 'Una veglia, gli altri dormono. A turno. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  spallaMu: { name: 'Spallata', kind: 'tec', ps: 16, pow: 1.6, range: 1, spinge: 1, fx: 'smash', d: 'Come con le porte bloccate dal ghiaccio. Allontana il bersaglio di una casella.' },
  conmeMu: { name: 'Dietro di Me', kind: 'tec', ps: 20, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Lo dice sempre piano. I nemici attaccano lei, che è protetta.' },
  sfondaMu: { name: 'Contro il Vento', kind: 'tec', ps: 28, pow: 2.1, range: 2, delay: 12, el: 'vento', fx: 'slash', d: 'Un passo avanti quando tutti ne farebbero uno indietro. Fa perdere tempo.' },
  portaMu: { name: 'Aprire la Porta', kind: 'ris', target: 'foes', pow: 2.6, el: 'fuoco', delay: 20, fx: 'fire', d: 'Tutto il caldo di dentro, in una volta sola. Colpisce tutti.' },
  dardoMu: { name: 'Dardo da Tetto', kind: 'tec', ps: 14, pow: 1.6, range: 6, fx: 'shot', d: 'Dall\'alto viene meglio. Dal basso viene lo stesso.' },
  catramaMu: { name: 'Dardo al Catrame', kind: 'arte', pe: 12, pow: 1.7, range: 6, area: 1, el: 'fuoco', cast: 4, fx: 'fire', d: 'Rubato al magazzino. Colpisce un\'area.' },
  treMu: { name: 'Tre di Fila', kind: 'tec', ps: 28, pow: 2.1, range: 6, delay: 10, fx: 'shot', d: 'Il primo avverte, il secondo spiega, il terzo arriva. Fa perdere tempo.' },
  cenaMu: { name: 'La Cena del Generale', kind: 'ris', pow: 4.2, range: 7, area: 1, el: 'fuoco', delay: 16, fx: 'fire', d: 'Un barile, un dardo acceso e nessun pentimento. Colpisce un\'area.' },
  grappaMu: { name: 'Grappa e Coraggio', kind: 'arte', pe: 12, target: 'ally', area: 1, range: 4, heal: 1.7, cast: 4, fx: 'heal', d: 'Brucia. Vuol dire che sei vivo. Cura chi sta nell\'area.' },
  bendeMu: { name: 'Bende Calde', kind: 'arte', pe: 14, target: 'ally', range: 4, heal: 2.4, buff: 'scudo', cast: 4, fx: 'heal', d: 'Le tiene sotto la giacca. Cura molto e protegge.' },
  bisturiMu: { name: 'Sale sul Ghiaccio', kind: 'arte', pe: 10, pow: 1.6, range: 5, slow: 1, el: 'terra', cast: 4, fx: 'bolt', d: 'Il ghiaccio non lo sopporta. Può rallentare.' },
  giroMu: { name: 'Giro delle Brande', kind: 'arte', pe: 26, target: 'allies', healPct: .26, cast: 6, fx: 'heal', d: 'Una mano sulla fronte di ciascuno. Cura tutti.' },
  mattinoMu: { name: 'Fino al Mattino', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Nessuno muore nel suo turno. È una regola, non una speranza. Cura tutti e rialza chi è a terra.' },
  mestoloMu: { name: 'Mestolata', kind: 'tec', ps: 16, pow: 1.65, range: 1, delay: 8, fx: 'smash', d: 'Ghisa, un metro e dieci. Fa perdere tempo.' },
  brodoMu: { name: 'Brodo di Tutto', kind: 'arte', pe: 13, target: 'ally', area: 1, range: 3, buff: 'furia', haste: 10, cast: 4, fx: 'buff', d: 'Meglio non chiedere. Chi sta nell\'area attacca più forte e agisce prima.' },
  chiaveMu: { name: 'Giro di Chiave', kind: 'tec', ps: 26, pow: 1.9, range: 4, slow: 1, delay: 12, el: 'terra', fx: 'slash', d: 'Il gesto lo sa fare al buio. Può rallentare.' },
  pentolaMu: { name: 'Rancio Per Sessanta', kind: 'ris', pow: 4.1, range: 4, area: 1, el: 'fuoco', delay: 20, fx: 'fire', d: 'La pentola grande, quella che non usa mai. Colpisce un\'area.' },
  // nemici
  artiglioMu: { name: 'Artiglio di Brina', kind: 'tec', ps: 0, pow: 1.35, range: 1, el: 'acqua', fx: 'ice' }, soffioMu: { name: 'Spiffero', kind: 'arte', pe: 0, pow: 1.3, range: 5, slow: 1, cast: 4, el: 'acqua', fx: 'ice' },
  lanciaMu: { name: 'Lancia di Ghiaccio', kind: 'tec', ps: 0, pow: 1.4, range: 3, el: 'acqua', fx: 'ice' }, indietroMu: { name: 'Fuori da Qui', kind: 'tec', ps: 0, pow: 1.25, range: 2, spinge: 2, fx: 'smash' }, rondaMu: { name: 'Fila Serrata', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 9, warn: 1, el: 'acqua', fx: 'ice' },
  tiraMu: { name: 'Vieni, Fa Freddo', kind: 'tec', ps: 0, pow: 1.35, range: 5, spinge: -2, el: 'acqua', fx: 'ice' }, morsaMu: { name: 'Morsa', kind: 'tec', ps: 0, pow: 1.45, range: 2, delay: 8, el: 'acqua', fx: 'ice' }, buferaMu: { name: 'Bufera', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 9, warn: 1, el: 'vento', fx: 'wind' }, zeroMu: { name: 'Sotto Zero', kind: 'arte', pe: 0, pow: 1.75, range: 9, area: 2, cast: 15, warn: 1, delay: 8, el: 'acqua', fx: 'ice' },
});
Object.assign(ITEMS, { chiodoMu: { name: 'Chiodo della Branda Trentuno', slot: 'acc', mod: { dif: 3, res: 3, pv: 25 }, price: 0, d: 'Difesa +3, Resistenza +3, PV +25. Ci era appesa una giacca. La giacca non c\'è più.' } });
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o }), B = (lv, pv, atk, xp) => E({ name: 'Brivido', spr: 'brividoMu', lv, pv, atk, dif: 12, mag: 34, res: 12, vel: 16, mov: 5, xp, sk: [['artiglioMu', .3], ['soffioMu', .16]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Un pezzo di freddo che ha imparato a camminare. Va verso le stufe.' });
Object.assign(ENEMIES, {
  brividoMu: B(8, 126, 40, 66), brivido2Mu: B(9, 150, 45, 78),
  isoldeMu: E({ name: 'Quella che Bussa', look: 'isoldeMu', boss: 1, gd: 5, lv: 10, pv: 1080, atk: 78, dif: 21, mag: 72, res: 20, vel: 16, rng: 2, mov: 4, xp: 370, sk: [['lanciaMu', .3], ['indietroMu', .24], ['rondaMu', .24]], weak: 'fuoco', nota: 'Una divisa vecchia, coperta di brina. <b>Fuori da Qui</b> allontana di due caselle: sembra che voglia solo questo.' }),
  fuoriMu: E({ name: 'Uno di Fuori', look: 'fuoriMu', lv: 9, pv: 170, atk: 44, dif: 16, mag: 30, res: 14, vel: 12, rng: 2, xp: 74, sk: [['lanciaMu', .25]], weak: 'fuoco', drop: ['tisana', .4], nota: 'Dà sempre le spalle al Muro. Strano, per uno che vuole entrare.' }),
  fondoMu: E({ name: 'Il Fondo dell\'Inverno', spr: 'fondoMu', big: 1, boss: 1, gd: 7, lv: 12, pv: 2450, atk: 103, dif: 24, mag: 96, res: 21, vel: 14, rng: 2, mov: 3, xp: 720, sk: [['tiraMu', .22], ['morsaMu', .22], ['buferaMu', .24]], weak: 'fuoco', nota: 'Quello che c\'è sotto tutti gli inverni. Dentro si vedono delle lucine: erano finestre.' }),
});
Object.assign(FIGHTS, {
  brividiMu: { arena: 'torriMu', foes: [['brividoMu', 5, 0], ['brividoMu', 6, 3], ['brividoMu', 5, 6]], noflee: 1 },
  brividi2Mu: { arena: 'torriMu', foes: [['brividoMu', 5, 0], ['brividoMu', 6, 2], ['brividoMu', 6, 4], ['brividoMu', 5, 6]], noflee: 1 },
  brividi3Mu: { arena: 'torriMu', foes: [['brivido2Mu', 5, 1], ['brivido2Mu', 6, 3], ['brivido2Mu', 5, 5]], noflee: 1 },
  isoldeMu: { arena: 'cancelloMu', noflee: 1, clemente: .965, music: 'boss', foes: [['isoldeMu', 5, 3], ['fuoriMu', 6, 1], ['fuoriMu', 6, 5]], fasi: [{ at: .5, sfx: 'knock', dice: [['elkeMu', 'Sergente, non ci stanno *seguendo*. Restano davanti al cancello.'], ['toscaMu', 'Meglio. Teniamoli lì.']] }] },
  fondoMu: { arena: 'fuoriMu', clemente: 1.06, noflee: 1, music: 'boss', foes: [['fondoMu', 5, 2]], fasi: [
    { at: .66, sfx: 'bell', dice: [['rutaMu', 'Non guardate le lucine! Sembrano case. Non sono *case!*']] },
    { at: .33, sfx: 'quake', dice: [['moseMu', 'Ventidue anni, ha provato a entrare. Ventidue anni!'], ['toscaMu', 'E stanotte gli apriamo noi. Dall\'altra parte.']], sk: [['zeroMu', .28], ['morsaMu', .22], ['buferaMu', .24]] }] },
});
