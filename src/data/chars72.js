// Mezza tacca: un ragazzo che conta, una lavandaia col battipanni, un fratello in divisa e un'ostessa con lo strofinaccio. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import '../coreo72.js';
Object.assign(CHARS, {
  orsoMt: { name: 'Orso', full: 'Orso', role: 'Uno che conta', st: { pv: [168, 19], pe: [54, 4.4], atk: [20, 2.7], dif: [16, 2.2], mag: [23, 3], res: [18, 2.5], vel: [18, 1.2] }, mov: 5, rng: 1, sk: [['contaMt', 1], ['gambeMt', 1], ['nevataMt', 1]], ris: 'quindiciMt', bio: 'Suo padre l\'ha chiamato così perché sperava. Ha quattordici anni, e ne dimostra dieci.' },
  agneseMt: { name: 'Agnese', full: 'Agnese', role: 'Lavandaia', st: { pv: [192, 22], pe: [46, 3.7], atk: [26, 3.4], dif: [19, 2.6], mag: [18, 2.4], res: [18, 2.5], vel: [14, 1] }, mov: 4, rng: 1, sk: [['battiMt', 1], ['lisciviaMt', 1], ['panniMt', 1]], ris: 'bucatoMt', bio: 'Lava le camicie di due eserciti. Sa di loro più dei loro generali.' },
  nerioMt: { name: 'Nerio', full: 'Nerio', role: 'Recluta', st: { pv: [214, 24], pe: [34, 2.8], atk: [27, 3.5], dif: [20, 2.7], mag: [12, 1.7], res: [15, 2], vel: [13, .9] }, mov: 4, rng: 2, sk: [['affondoMt', 1], ['spintaMt', 1], ['alzaMt', 1]], ris: 'primaMt', bio: 'Alto, bello, e volontario. Non sempre in quest\'ordine.' },
  gualtieraMt: { name: 'Gualtiera', full: 'Gualtiera del Ponte Storto', role: 'Ostessa', st: { pv: [230, 26], pe: [42, 3.4], atk: [24, 3.1], dif: [22, 3], mag: [16, 2.2], res: [17, 2.4], vel: [11, .8] }, mov: 3, rng: 2, sk: [['strofinaMt', 1], ['padellaMt', 1], ['paneMt', 1]], ris: 'chiudeMt', bio: 'Nella sua locanda i rancori si lasciano all\'ingresso, con gli ombrelli.' },
});
COMBOS.push(
  { id: 'lenzuoloMt', pair: ['orsoMt', 'agneseMt'], name: 'Lenzuolo Bagnato', pow: 2.8, area: 1, delay: 20, solo: 'tacca', d: 'Uno tiene un capo, l\'altra l\'altro. Colpisce un\'area e fa perdere tempo.' },
  { id: 'giroMt', pair: ['nerioMt', 'gualtieraMt'], name: 'Offre la Casa', heal: .3, buff: 'scudo', all: 1, solo: 'tacca', d: 'Pane caldo per tutti, e uno alto davanti. Cura e protegge il gruppo.' });
Object.assign(SKILLS, {
  contaMt: { name: 'Contare i Passi', kind: 'tec', ps: 15, target: 'ally', range: 5, haste: 20, svelta: 70, fx: 'buff', d: 'Al sette tocca a te. Un compagno agisce molto prima.' },
  gambeMt: { name: 'Fra le Gambe', kind: 'tec', ps: 16, pow: 1.6, range: 1, delay: 10, svelta: 90, fx: 'slash', d: 'Essere piccoli serve a passare. Fa perdere tempo.' },
  nevataMt: { name: 'Palle di Neve', kind: 'arte', pe: 11, pow: 1.55, range: 5, area: 1, el: 'acqua', slow: 1, cast: 3, fx: 'ice', d: 'Dentro non c\'è il sasso. Quasi mai. Colpisce un\'area e rallenta.' },
  quindiciMt: { name: 'Quindici', kind: 'ris', pow: 4.4, range: 5, el: 'terra', delay: 24, fx: 'crit', d: 'Quattordici colpi piccoli, e uno a metà. Un bersaglio solo.' },
  battiMt: { name: 'Battipanni', kind: 'tec', ps: 16, pow: 1.8, range: 1, spinge: 1, fx: 'smash', d: 'Vent\'anni di tappeti. Sposta di una casella.' },
  lisciviaMt: { name: 'Lisciva', kind: 'arte', pe: 12, pow: 1.7, range: 4, el: 'fuoco', cast: 3, slow: 1, fx: 'fire', d: 'Toglie il sugo, il grasso e la voglia. Rallenta.' },
  panniMt: { name: 'Panno Pulito', kind: 'arte', pe: 11, target: 'ally', range: 4, heal: 1.8, cast: 3, fx: 'heal', d: 'Premi qui, e non fare storie. Cura un compagno.' },
  bucatoMt: { name: 'Bucato Grande', kind: 'ris', pow: 4.1, range: 4, area: 1, el: 'acqua', delay: 22, fx: 'ice', d: 'Tutta la tinozza, in una volta sola. Colpisce un\'area.' },
  affondoMt: { name: 'Affondo di Manuale', kind: 'tec', ps: 15, pow: 1.75, range: 2, fx: 'slash', d: 'Pagina dodici. L\'ha letta ieri.' },
  spintaMt: { name: 'Fatti Più in Là', kind: 'tec', ps: 17, pow: 1.45, range: 1, spinge: 2, fx: 'smash', d: 'Una spallata da fratello maggiore. Sposta di due caselle.' },
  alzaMt: { name: 'Dietro di Me', kind: 'tec', ps: 16, target: 'ally', range: 3, buff: 'scudo', svelta: 80, fx: 'buff', d: 'A essere alti, almeno, si fa ombra. Protegge un compagno.' },
  primaMt: { name: 'Prima Fila', kind: 'ris', pow: 4.7, range: 3, delay: 20, fx: 'crit', d: 'Quattro passi avanti, dalla parte giusta. Un colpo solo.' },
  strofinaMt: { name: 'Strofinaccio', kind: 'tec', ps: 16, pow: 1.55, range: 3, delay: 8, fx: 'slash', d: 'Bagnato, arrotolato e preciso. Fa perdere tempo.' },
  padellaMt: { name: 'Padella', kind: 'tec', ps: 18, pow: 2, range: 1, fx: 'smash', d: 'Ghisa. Quattro chili. Di famiglia.' },
  paneMt: { name: 'Mangia Qualcosa', kind: 'arte', pe: 12, target: 'ally', range: 4, area: 1, heal: 1.6, cast: 4, fx: 'heal', d: 'Non è una domanda. Cura chi è vicino.' },
  chiudeMt: { name: 'Si Chiude!', kind: 'ris', pow: 4, range: 4, area: 1, el: 'vento', delay: 28, fx: 'smash', d: 'Lo dice una volta sola. Colpisce un\'area.' },
  // gli altri
  grufoMt: { name: 'Testata', kind: 'tec', ps: 0, pow: 1.45, range: 1, spinge: 1, fx: 'smash' }, bollaMt: { name: 'Bolle di Sapone', kind: 'arte', pe: 0, pow: 1.2, range: 4, slow: 1, cast: 4, el: 'acqua', fx: 'ice' },
  sgabelloMt: { name: 'Sgabello', kind: 'tec', ps: 0, pow: 1.45, range: 3, fx: 'smash' }, boccaleMt: { name: 'Boccale', kind: 'tec', ps: 0, pow: 1.3, range: 5, slow: 1, fx: 'smash' },
  picchettoMt: { name: 'Picchetto', kind: 'tec', ps: 0, pow: 1.4, range: 2, fx: 'slash' }, rapportoMt: { name: 'Rapporto Disciplinare', kind: 'tec', ps: 0, pow: 1.6, range: 2, delay: 10, fx: 'slash' }, caricaMt: { name: 'Avanti!', kind: 'tec', ps: 0, pow: 1.5, range: 3, area: 1, cast: 8, warn: 1, fx: 'smash' }, rulloMt: { name: 'Terzo Rullo', kind: 'arte', pe: 0, pow: 1.45, range: 7, area: 1, cast: 8, warn: 1, el: 'vento', fx: 'wind' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o }), VAL = { look: 'fanteMt', weak: 'terra' }, KHA = { look: 'lanciereMt', weak: 'fuoco' };
Object.assign(ENEMIES, {
  camiciaEMt: E({ name: 'Cinghiale in Camicia', spr: 'camiciaMt', lv: 8, pv: 540, atk: 48, dif: 17, mag: 14, res: 12, vel: 13, xp: 110, sk: [['grufoMt', .4]], weak: 'fuoco', nota: 'Taglia quarantotto. Stirata. I bottoni dorati gli donano.' }),
  saponeEMt: E({ name: 'Cinghiale Insaponato', spr: 'saponeMt', lv: 8, pv: 280, atk: 42, dif: 14, mag: 40, res: 12, vel: 15, rng: 1, xp: 85, sk: [['bollaMt', .35], ['grufoMt', .2]], weak: 'terra', nota: 'Ha mangiato mezzo chilo di sapone. Quando soffia fa le bolle, e si spaventa.' }),
  fanteEMt: E({ name: 'Fante in libera uscita', ...VAL, lv: 9, pv: 300, atk: 45, dif: 16, mag: 12, res: 12, vel: 14, rng: 2, xp: 90, sk: [['sgabelloMt', .4]], nota: 'Non sa bene con chi ce l\'ha. Nel dubbio, tira.' }),
  lanciereEMt: E({ name: 'Lanciere in libera uscita', ...KHA, lv: 9, pv: 300, atk: 45, dif: 16, mag: 12, res: 12, vel: 14, rng: 2, xp: 90, sk: [['boccaleMt', .4]], nota: 'Prima di tirare un boccale lo finisce. È educazione.' }),
  gradaEMt: E({ name: 'Sergente Grada', look: 'gradaMt', boss: 1, gd: 5, lv: 11, pv: 1250, atk: 62, dif: 20, mag: 20, res: 16, vel: 15, xp: 260, sk: [['rapportoMt', .3], ['caricaMt', .22]], weak: 'acqua', nota: 'Otto anni di guardia a un ponte dove non succede niente. Oggi doveva essere il suo giorno.' }),
  vidarEMt: E({ name: 'Alfiere Vidar', look: 'vidarMt', boss: 1, gd: 5, lv: 11, pv: 1050, atk: 54, dif: 17, mag: 58, res: 18, vel: 16, rng: 3, xp: 260, sk: [['rulloMt', .3], ['picchettoMt', .25]], weak: 'fuoco', nota: 'Ha provato il rullo per tre settimane, col cuscino sopra il tamburo.' }),
});
const w = 11;
Object.assign(FIGHTS, {
  cinghialiMt: { arena: 'riva72Mt', music: 'battaglia', noflee: 1, foes: [['camiciaEMt', 6, 3], ['saponeEMt', 7, 1], ['saponeEMt', 7, 5]], fasi: [{ at: .5, sfx: 'wind', dice: [['nerioMt', 'Attenti ai bottoni! Sono dorati!'], ['agneseMt', 'Attento tu a non strapparmi il collo della *camicia*!']] }] },
  rissaMt: { arena: 'rissa72Mt', music: 'battaglia', noflee: 1, foes: [['fanteEMt', 6, 1], ['lanciereEMt', 6, 4], ['fanteEMt', 7, 5], ['lanciereEMt', 7, 2]], fasi: [{ at: .5, sfx: 'crit', dice: [['gualtieraMt', 'I bicchieri *no*! Tirate gli sgabelli, piuttosto!'], ['fanteEMt', 'Scusi, signora!']] }] },
  ponteMt: { arena: 'ponte72Mt', clemente: 1.2, music: 'boss', noflee: 1, foes: [['gradaEMt', 8, 2], ['vidarEMt', 8, 3]], campo: { w, pos: [[2, 2], [1, 3], [1, 2], [2, 3]], muri: Array.from({ length: w }, (_, i) => [[i, 0], [i, 5]]).flat() }, fasi: [{ at: .6, sfx: 'bell', dice: [['gradaEMt', 'Alfiere, si *sposti*! Il ponte lo prendo prima io!'], ['vidarEMt', 'Prima *io*! C\'è scritto nell\'ordine!']] }, { at: .3, sfx: 'smash', dice: [['nerioMt', 'Sergente, mi scusi. Quella è mia *madre*.']] }] },
});
