// Carta bianca: chi parte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS, ITEMS } from './chars.js';
Object.assign(CHARS, {
  marziaCb: { name: 'Marzia', full: 'Marzia Quadri', role: 'Copista di carte', st: { pv: [132, 16], pe: [70, 7], atk: [18, 2.5], dif: [15, 2], mag: [24, 3.1], res: [18, 2.3], vel: [15, 1] }, mov: 4, rng: 2, sk: [['correggiCb', 1], ['legendaCb', 1], ['paralleliCb', 5]], ris: 'inchiostroCb', bio: 'Ha disegnato tutto il mondo senza uscire dal terzo piano. Corregge gli altri per non correggere sé stessa.' },
  gaspareCb: { name: 'Gaspare', full: 'Gaspare Mola', role: 'Palombaro a riposo', st: { pv: [182, 22], pe: [42, 4], atk: [25, 3.3], dif: [21, 2.7], mag: [12, 1.7], res: [15, 2], vel: [10, .8] }, mov: 3, rng: 1, sk: [['ancoraCb', 1], ['respiroCb', 1], ['pressioneCb', 5]], ris: 'abissoCb', bio: 'Ventidue anni sul fondo del mare. Gli alberi gli sembrano troppo in piedi.' },
  pilarCb: { name: 'Pilar', full: 'Pilar Novena', role: 'Esploratrice con aquilone', st: { pv: [144, 17], pe: [52, 5], atk: [24, 3.2], dif: [15, 2], mag: [16, 2.1], res: [14, 1.9], vel: [19, 1.2] }, mov: 5, rng: 1, sk: [['picchiataCb', 1], ['filoCb', 1], ['ventoCb', 5]], ris: 'novecentoCb', bio: 'Conta i passi per poter tornare. Finora non è mai tornata da nessuna parte.' },
});
COMBOS.push(
  { id: 'scandaglioCb', pair: ['marziaCb', 'gaspareCb'], name: 'Scandaglio', pow: 3, area: 0, el: 'acqua', delay: 22, d: 'Lei segna il punto, lui ci lascia cadere l\'ancora. Fa perdere molto tempo.' },
  { id: 'aquiloneCb', pair: ['marziaCb', 'pilarCb'], name: 'Veduta dall\'Alto', pow: 2.8, area: 1, el: 'vento', delay: 16, d: 'Una carta legata a un aquilone. Da lassù i nemici sono solo puntini. Colpisce un\'area.' },
  { id: 'cordataCb', pair: ['gaspareCb', 'pilarCb'], name: 'In Cordata', healPct: .38, buff: 'scudo', target: 'allies', d: 'Lui tiene, lei tira. Non cade nessuno. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  correggiCb: { name: 'Correzione', kind: 'arte', pe: 10, pow: 1.65, range: 5, el: 'tempo', delay: 10, cast: 4, fx: 'time', d: 'Una riga sola, tirata bene. Fa perdere tempo.' },
  legendaCb: { name: 'Legenda', kind: 'arte', pe: 12, target: 'ally', range: 5, heal: 1.75, buff: 'scudo', cast: 4, fx: 'heal', d: 'Spiega a un compagno dove si trova, e che va tutto bene. Cura e protegge.' },
  paralleliCb: { name: 'Paralleli', kind: 'arte', pe: 16, pow: 1.7, range: 5, area: 1, slow: 1, el: 'luce', cast: 6, fx: 'holy', d: 'Chi finisce nella griglia ci resta. Colpisce un\'area e può rallentare.' },
  inchiostroCb: { name: 'Nero su Bianco', kind: 'ris', target: 'foes', pow: 2.7, el: 'tempo', delay: 22, fx: 'time', d: 'Mezza boccetta, tutta insieme. Colpisce tutti e fa perdere tempo.' },
  ancoraCb: { name: 'Ancorotto', kind: 'tec', ps: 18, pow: 1.6, range: 3, spinge: -1, fx: 'smash', d: 'Pesa come un vitello. Avvicina il bersaglio di una casella.' },
  respiroCb: { name: 'Respiro Lungo', kind: 'tec', ps: 20, target: 'ally', area: 1, range: 3, buff: 'scudo', haste: 10, fx: 'buff', d: 'Quattro minuti senza respirare. Basta per tutti. Chi sta nell\'area è protetto e agisce prima.' },
  pressioneCb: { name: 'Quaranta Braccia', kind: 'tec', ps: 26, pow: 1.75, range: 2, area: 1, el: 'acqua', delay: 8, fx: 'ice', d: 'Quello che si sente laggiù, lo sentono anche gli altri. Colpisce un\'area.' },
  abissoCb: { name: 'Il Su e il Giù', kind: 'ris', pow: 4.2, range: 4, area: 1, el: 'acqua', delay: 22, fx: 'ice', d: 'Porta il fondo del mare in un bosco. Il bosco se lo ricorda. Colpisce un\'area.' },
  picchiataCb: { name: 'Picchiata', kind: 'tec', ps: 18, pow: 1.6, range: 4, el: 'vento', fx: 'wind', d: 'Tre passi, un salto, un aquilone. I passi li ha contati.' },
  filoCb: { name: 'Filo Teso', kind: 'tec', ps: 18, pow: .8, hits: 2, range: 2, slow: 1, fx: 'slash', d: 'Il filo dell\'aquilone non si vede. Finché non ci si inciampa.' },
  ventoCb: { name: 'Vento in Coda', kind: 'arte', pe: 14, target: 'ally', area: 1, range: 4, buff: 'furia', haste: 14, cast: 4, fx: 'buff', d: 'Chi sta nell\'area attacca più forte e agisce prima.' },
  novecentoCb: { name: 'Novecentododici Passi', kind: 'ris', pow: 1.6, hits: 3, range: 4, el: 'vento', fx: 'wind', d: 'Li ha già fatti una volta. Adesso sono in discesa.' },
  // nemici
  leccaCb: { name: 'Leccata', kind: 'tec', ps: 0, pow: 1.3, range: 1, slow: 1, fx: 'ice' }, sfocaCb: { name: 'Fuori Fuoco', kind: 'arte', pe: 0, pow: 1.35, range: 5, delay: 10, el: 'acqua', cast: 6, fx: 'ice' },
  carteCb: { name: 'La Carta, Prego', kind: 'tec', ps: 0, pow: 1.4, range: 3, spinge: -1, fx: 'slash' }, monocoloCb: { name: 'Colpo di Monocolo', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 9, warn: 1, el: 'luce', fx: 'holy' }, sollevaCb: { name: 'Sollevamento Bauli', kind: 'tec', ps: 0, pow: 1.4, range: 1, spinge: 1, fx: 'smash' },
  scordaCb: { name: 'Cancellatura', kind: 'tec', ps: 0, pow: 1.3, range: 3, ruba: 1, delay: 12, el: 'acqua', fx: 'ice' }, velaCb: { name: 'Mare di Nebbia', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 9, warn: 1, el: 'acqua', fx: 'ice' }, vuotoCb: { name: 'Qui Non C\'è Niente', kind: 'arte', pe: 0, pow: 1.75, range: 9, area: 2, cast: 15, warn: 1, delay: 10, el: 'acqua', fx: 'ice' },
});
Object.assign(ITEMS, { compassoCb: { name: 'Compasso di Ubaldo', slot: 'acc', mod: { mag: 3, vel: 2, pv: 20 }, price: 0, d: 'Magia +3, Velocità +2, PV +20. Fa cerchi perfetti. Lui ci mescolava il caffè.' }, chiodiCb: { name: 'Collana di Chiodi', slot: 'acc', mod: { dif: 3, atk: 2, pv: 30 }, price: 0, d: 'Difesa +3, Attacco +2, PV +30. Uno per ogni asse che non è servita a ripartire.' } });
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  nebbiaCb: E({ name: 'Nebbia Piccola', spr: 'nebbiaCb', lv: 8, pv: 126, atk: 34, dif: 11, mag: 28, res: 15, vel: 16, mov: 5, xp: 64, sk: [['leccaCb', .3], ['sfocaCb', .2]], weak: 'tempo', drop: ['tisana', .4], nota: 'Della misura di un cane. Lecca le carte. Dove ha leccato, non c\'è più niente da leggere.' }),
  portaCb: E({ name: 'Portatore', look: 'portaCb', lv: 9, pv: 146, atk: 37, dif: 16, mag: 12, res: 12, vel: 12, xp: 66, sk: [['sollevaCb', .32]], weak: 'vento', drop: ['pozione', .4], nota: 'Porta sette bauli. Sei sono cappelli.' }),
  sestiliaCb: E({ name: 'Sestilia', look: 'sestiliaCb', boss: 1, gd: 5, lv: 10, pv: 1050, atk: 53, dif: 20, mag: 46, res: 19, vel: 17, rng: 2, mov: 4, xp: 340, sk: [['carteCb', .32], ['monocoloCb', .28]], weak: 'acqua', nota: 'Tesori e affini. Non ha mai rovinato un cappello in vita sua.' }),
  biancaCb: E({ name: 'La Bianca', spr: 'biancaCb', big: 1, boss: 1, gd: 7, lv: 12, pv: 2600, atk: 64, dif: 24, mag: 59, res: 21, vel: 14, rng: 3, mov: 3, xp: 700, sk: [['scordaCb', .3], ['velaCb', .3]], weak: 'tempo', nota: 'Trent\'anni di macchie, tutte insieme. <b>Cancellatura</b> toglie una mossa per tre turni.' }),
});
const DAMA = { arena: 'golaCb', noflee: 1, music: 'boss', fasi: [{ at: .5, sfx: 'knock', dice: [['sestiliaCb', 'I *bauli!* Usate i bauli!'], ['pilarCb', 'Quello è pieno di cappelli!']], foes: [['portaCb', 6, 0]] }] };
const NEBBIA = { arena: 'vettaCb', noflee: 1, music: 'boss', fasi: [
  { at: .66, sfx: 'wind', dice: [['gaspareCb', 'Non vedo il su! Marzia! *Dov\'è il su?*'], ['marziaCb', 'Dove punto la matita. Guarda la matita.']], foes: [['nebbiaCb', 7, 5]] },
  { at: .33, sfx: 'quake', dice: [['pilarCb', 'Sta cancellando la cima! Quanto nero ti resta?'], ['marziaCb', 'Una riga. Basta, se è *dritta*.']], sk: [['vuotoCb', .28], ['scordaCb', .28], ['velaCb', .24]] }] };
Object.assign(FIGHTS, {
  nebbieCb: { arena: 'boscoCb', foes: [['nebbiaCb', 5, 1], ['nebbiaCb', 6, 3], ['nebbiaCb', 5, 5]], noflee: 1 },
  paludeCb: { arena: 'paludeCb', foes: [['nebbiaCb', 5, 0], ['nebbiaCb', 6, 2], ['nebbiaCb', 6, 4], ['nebbiaCb', 5, 6]], noflee: 1 },
  sestiliaCb: { ...DAMA, clemente: 1.16, foes: [['sestiliaCb', 5, 3], ['portaCb', 4, 1], ['portaCb', 4, 5]] },
  sestiliaFangoCb: { ...DAMA, clemente: 1.2, foes: [['sestiliaCb', 5, 3], ['portaCb', 4, 5]] },
  biancaCb: { ...NEBBIA, lieve: .94, clemente: .87, foes: [['biancaCb', 5, 2], ['nebbiaCb', 4, 6]] },
  biancaPianoCb: { ...NEBBIA, clemente: .9, foes: [['biancaCb', 5, 2]] },
});
