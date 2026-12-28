// Sotto la terza asse: chi combatte in ogni tempo, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  eddaAs: { name: 'Edda', full: 'Edda', role: 'Demolitrice', st: { pv: [168, 19], pe: [38, 4], atk: [29, 3.6], dif: [18, 2.4], mag: [11, 1.4], res: [15, 2], vel: [11, .7] }, mov: 4, rng: 1, sk: [['mazzaAs', 1], ['portanteAs', 1], ['scusiAs', 1]], ris: 'inPiediAs', bio: 'Trecentododici case messe a dormire. Nessuna si è lamentata.' },
  gerlandoAs: { name: 'Gerlando', full: 'Gerlando', role: 'Muratore e sposo', st: { pv: [156, 18], pe: [44, 4], atk: [25, 3.1], dif: [21, 2.7], mag: [15, 1.9], res: [16, 2.1], vel: [11, .7] }, mov: 4, rng: 1, sk: [['cazzuolaAs', 1], ['murettoAs', 1], ['calceAs', 1]], ris: 'inPiediAs', bio: 'Ha fatto una casa in un anno, e poi ha aspettato un\'ora.' },
  dirceAs: { name: 'Dirce', full: 'Dirce', role: 'Sposa, in ritardo', st: { pv: [130, 16], pe: [48, 5], atk: [24, 3], dif: [14, 1.9], mag: [18, 2.2], res: [15, 2], vel: [16, 1] }, mov: 5, rng: 4, sk: [['tegolaAs', 1], ['scusaAs', 1], ['veloAs', 1]], ris: 'inPiediAs', bio: 'Arriva sempre. È sul quando che si può discutere.' },
  albinaAs: { name: 'Albina', full: 'Albina', role: 'Sorella maggiore', st: { pv: [140, 17], pe: [46, 4], atk: [25, 3.2], dif: [16, 2.1], mag: [15, 1.9], res: [15, 2], vel: [15, .9] }, mov: 5, rng: 1, sk: [['attizzaAs', 1], ['giocoAs', 1], ['contaAs', 1]], ris: 'inPiediAs', bio: 'Sa contare benissimo. È l\'attesa che le viene male.' },
  generaleAs: { name: 'Generale', full: 'Generale', role: 'Oca', st: { pv: [128, 15], pe: [30, 3], atk: [27, 3.3], dif: [14, 1.8], mag: [10, 1], res: [14, 1.8], vel: [17, 1] }, mov: 5, rng: 1, sk: [['caricaAs', 1], ['soffioAs', 1]], ris: 'inPiediAs', bio: 'L\'unico grado che in quella casa si rispetti.' },
  erminaAs: { name: 'Ermina', full: 'Ermina', role: 'Nonna', st: { pv: [146, 17], pe: [58, 6], atk: [20, 2.6], dif: [17, 2.2], mag: [21, 2.6], res: [18, 2.3], vel: [11, .7] }, mov: 4, rng: 1, sk: [['mestoloAs', 1], ['minestraAs', 1], ['pazienzaAs', 1]], ris: 'inPiediAs', bio: 'Tiene acceso il fuoco. È un lavoro intero.' },
  olmoAs: { name: 'Olmo', full: 'Olmo', role: 'Dieci anni', st: { pv: [112, 14], pe: [42, 4], atk: [22, 2.9], dif: [12, 1.7], mag: [15, 1.9], res: [13, 1.8], vel: [17, 1] }, mov: 5, rng: 4, sk: [['nociAs', 1], ['doveAs', 1]], ris: 'inPiediAs', bio: 'Ha fatto dieci anni martedì. Trent\'anni fa, di martedì.' },
});
COMBOS.push(
  { id: 'nozzeAs', pair: ['gerlandoAs', 'dirceAs'], name: 'Lancio del Velo', pow: 3, area: 1, delay: 16, d: 'Lei lancia il velo, lui quello che c\'è sotto. Colpisce un\'area e fa perdere tempo.' },
  { id: 'cortileAs', pair: ['albinaAs', 'generaleAs'], name: 'Attenti all\'Oca', pow: 3, area: 0, delay: 20, d: 'C\'era il cartello. Non l\'ha letto nessuno. Fa perdere molto tempo.' },
  { id: 'scalaAs', pair: ['erminaAs', 'olmoAs'], name: 'Dal Settimo Gradino', pow: 2.9, area: 1, slow: 1, d: 'Noci da una parte, pentole dall\'altra. Colpisce un\'area e può rallentare.' },
  { id: 'muroAs', pair: ['eddaAs', 'gerlandoAs'], name: 'Fra Colleghi', pow: 3.1, area: 0, delay: 14, d: 'Uno sa dove l\'ha messa, l\'altra sa come si toglie.' },
  { id: 'tavolaAs', pair: ['eddaAs', 'erminaAs'], name: 'Hai Mangiato?', healPct: .36, buff: 'scudo', target: 'allies', d: 'La risposta è no. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  inPiediAs: { name: 'Muro Portante', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Finché uno resta in piedi, reggono tutti. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  mazzaAs: { name: 'Mazza', kind: 'tec', ps: 15, pow: 1.85, range: 1, delay: 8, fx: 'smash', d: 'Un colpo solo, nel punto giusto. Fa perdere tempo.' },
  portanteAs: { name: 'Tutto Giù', kind: 'tec', ps: 24, pow: 1.6, range: 2, area: 1, spinge: 1, el: 'terra', fx: 'quake', d: 'Prima controlla che non ci sia un gatto. Colpisce un\'area e sposta di una casella.' },
  scusiAs: { name: 'Mi Scusi', kind: 'tec', ps: 16, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Lo dice sempre, prima. I nemici attaccano lei, che è protetta.' },
  cazzuolaAs: { name: 'Cazzuola', kind: 'tec', ps: 13, pow: 1.7, range: 1, fx: 'slash', d: 'Stende la calce, il burro e i maleducati.' },
  murettoAs: { name: 'Muretto', kind: 'tec', ps: 18, target: 'ally', area: 1, range: 3, buff: 'scudo', fx: 'buff', d: 'Quattro mattoni messi bene. Protegge chi sta nell\'area.' },
  calceAs: { name: 'Calce Viva', kind: 'arte', pe: 13, pow: 1.7, range: 4, area: 1, slow: 1, el: 'terra', cast: 4, fx: 'smash', d: 'Fa presa in fretta. Colpisce un\'area e può rallentare.' },
  tegolaAs: { name: 'Tegola', kind: 'tec', ps: 13, pow: 1.65, range: 4, delay: 6, fx: 'shot', d: 'Era del tetto. Tornerà sul tetto. Prima fa un giro.' },
  scusaAs: { name: 'Ho una Scusa', kind: 'arte', pe: 12, target: 'ally', range: 4, haste: 16, buff: 'furia', cast: 3, fx: 'time', d: 'È così lunga che, quando finisce, tocca già a un altro. Fa agire prima e colpire più forte.' },
  veloAs: { name: 'Velo', kind: 'arte', pe: 14, target: 'ally', area: 1, range: 3, heal: 1.7, cast: 4, fx: 'heal', d: 'Serve anche da benda. Cura chi sta nell\'area.' },
  attizzaAs: { name: 'Attizzatoio', kind: 'tec', ps: 14, pow: 1.75, range: 1, el: 'fuoco', fx: 'fire', d: 'Il camino è spento. Lei no.' },
  giocoAs: { name: 'Facciamo un Gioco', kind: 'arte', pe: 12, target: 'ally', area: 1, range: 4, heal: 1.6, buff: 'scudo', cast: 4, fx: 'heal', d: 'La voce trema poco. Cura e protegge chi sta nell\'area.' },
  contaAs: { name: 'Conta Fino a Dieci', kind: 'tec', ps: 22, pow: 2, range: 2, delay: 14, fx: 'slash', d: 'Al sei colpisce. Fa perdere tempo.' },
  caricaAs: { name: 'Carica del Generale', kind: 'tec', ps: 14, pow: 1.75, range: 3, spinge: 1, fx: 'slash', d: 'Collo basso, ali aperte, nessuna trattativa. Sposta di una casella.' },
  soffioAs: { name: 'Soffio', kind: 'tec', ps: 20, pow: 1.4, range: 3, area: 1, delay: 12, el: 'vento', fx: 'wind', d: 'Significa una cosa sola. Colpisce un\'area e fa perdere tempo.' },
  mestoloAs: { name: 'Mestolo', kind: 'tec', ps: 13, pow: 1.7, range: 1, delay: 8, fx: 'smash', d: 'Sulle dita. Fa perdere tempo.' },
  minestraAs: { name: 'Minestra Verde', kind: 'arte', pe: 15, target: 'allies', healPct: .24, cast: 5, fx: 'heal', d: 'È verde, ma si mangia. Cura tutto il gruppo.' },
  pazienzaAs: { name: 'Santa Pazienza', kind: 'arte', pe: 14, pow: 1.85, range: 5, area: 1, el: 'fuoco', cast: 5, fx: 'fire', d: 'È finita. Colpisce un\'area.' },
  nociAs: { name: 'Noci', kind: 'tec', ps: 12, pow: 1.65, range: 5, fx: 'shot', d: 'Ne ha le tasche piene. Con il guscio.' },
  doveAs: { name: 'Perché?', kind: 'tec', ps: 18, pow: 1.45, range: 4, delay: 16, fx: 'time', d: 'E perché? E perché? Fa perdere molto tempo.' },
  // nemici
  sfilaAs: { name: 'Sfila la Tegola', kind: 'tec', ps: 0, pow: 1.25, range: 4, fx: 'shot' }, saccoAs: { name: 'Sacco in Testa', kind: 'tec', ps: 0, pow: 1.1, range: 2, slow: 1, fx: 'smash' },
  calcioAs: { name: 'Calcio del Fucile', kind: 'tec', ps: 0, pow: 1.35, range: 1, delay: 6, fx: 'smash' }, sparoAs: { name: 'Sparo', kind: 'tec', ps: 0, pow: 1.25, range: 5, fx: 'shot' },
  raffioAs: { name: 'Raffio', kind: 'tec', ps: 0, pow: 1.3, range: 3, spinge: -1, fx: 'slash' }, remoAs: { name: 'Remo', kind: 'tec', ps: 0, pow: 1.4, range: 2, spinge: 1, el: 'acqua', fx: 'ice' },
  travataAs: { name: 'Colpo di Trave', kind: 'tec', ps: 0, pow: 1.55, range: 2, spinge: 1, fx: 'smash' }, tegoleAs: { name: 'Pioggia di Tegole', kind: 'arte', pe: 0, pow: 1.45, range: 9, area: 1, cast: 9, warn: 1, fx: 'quake' }, fuliggineAs: { name: 'Fuliggine', kind: 'arte', pe: 0, pow: 1.3, range: 5, slow: 1, el: 'fuoco', cast: 4, fx: 'fire' }, soprassaltoAs: { name: 'Sussulto', kind: 'arte', pe: 0, pow: 1.1, range: 9, area: 1, cast: 7, el: 'terra', fx: 'quake' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  ladroAs: E({ name: 'Ladro di Pietre', look: 'ladroAs', lv: 9, pv: 118, atk: 33, dif: 13, mag: 12, res: 10, vel: 13, xp: 95, sk: [['sfilaAs', .3], ['saccoAs', .2]], weak: 'terra', drop: ['pozione', .4], nota: 'Costruisce case bellissime. Con quelle degli altri.' }),
  requisAs: E({ name: 'Soldato', look: 'requisAs', lv: 10, pv: 126, atk: 35, dif: 15, mag: 12, res: 12, vel: 13, xp: 100, sk: [['calcioAs', .28], ['sparoAs', .24]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Ha una lista. In fondo alla lista, se si guarda bene, c\'è il suo paese.' }),
  sciacalloAs: E({ name: 'Sciacallo', look: 'sciacalloAs', lv: 11, pv: 140, atk: 36, dif: 14, mag: 14, res: 12, vel: 14, rng: 2, xp: 110, sk: [['raffioAs', .28], ['remoAs', .26]], weak: 'fuoco', drop: ['tisana', .4], nota: 'Prende solo quello che galleggia. Dice che è una regola.' }),
  casaAs: E({ name: 'La Casa', spr: 'casaAs', big: 1, boss: 1, gd: 8, mov: 3, lv: 13, pv: 1650, atk: 100, dif: 28, mag: 68, res: 22, vel: 17, xp: 600, sk: [['travataAs', .24], ['tegoleAs', .2], ['fuliggineAs', .2], ['soprassaltoAs', .16]], weak: 'terra', nota: 'Novant\'anni in piedi. Ha tenuto dentro chi non aveva altro posto, e non sa ancora che si può smettere.' }),
});
Object.assign(FIGHTS, {
  ladriAs: { arena: 'cantiereAs', noflee: 1, foes: [['ladroAs', 6, 1], ['ladroAs', 7, 3], ['ladroAs', 6, 5]] },
  soldatiAs: { arena: 'stanza60As', noflee: 1, foes: [['requisAs', 6, 2], ['requisAs', 6, 4]] },
  soldatiTAs: { arena: 'stanza60As', noflee: 1, foes: [['requisAs', 6, 1], ['requisAs', 7, 3], ['requisAs', 6, 5]] },
  pienaAs: { arena: 'pienaAs', noflee: 1, foes: [['sciacalloAs', 6, 1], ['sciacalloAs', 7, 3], ['sciacalloAs', 6, 5]] },
  casaAs: { arena: 'dentroAs', noflee: 1, music: 'boss', foes: [['casaAs', 6, 3]], fasi: [
    { at: .75, sfx: 'quake', dice: [['gerlandoAs', 'Buona. Buona! Sono io. Ti ho messo io quella trave.'], ['eddaAs', 'Si è fermata. Lo ha riconosciuto!']] },
    { at: .5, sfx: 'quake', dice: [['albinaAs', 'Il terzo muro ha ancora i segni di quanto era alto Olmo. Te li ricordi?'], ['erminaAs', 'Se li ricorda. Ha smesso di tirare tegole da quella parte.']] },
    { at: .25, sfx: 'crollo', dice: [['erminaAs', 'Vent\'anni che ti tengo acceso il fuoco. Ingrata.'], ['eddaAs', 'Adesso guarda me. E non sa chi sono.']] }] },
});
