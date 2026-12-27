// Traslochi celesti: la ditta, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS, ITEMS } from './chars.js';
Object.assign(CHARS, {
  nillaTc: { name: 'Nilla', full: 'Nilla Scardi', role: 'Titolare della ditta', st: { pv: [140, 17], pe: [52, 5], atk: [25, 3.4], dif: [16, 2.1], mag: [15, 2], res: [15, 2], vel: [17, 1.1] }, mov: 5, rng: 2, sk: [['imbragoTc', 1], ['nodoTc', 1], ['scaricoTc', 5]], ris: 'consegnaTc', bio: 'Ventisei anni, una mongolfiera, due fallimenti. Il terzo lo sta organizzando meglio.' },
  zanobiTc: { name: 'Zanobi', full: 'Zanobi Brace', role: 'Fuochista superstizioso', st: { pv: [168, 20], pe: [48, 5], atk: [23, 3], dif: [19, 2.5], mag: [18, 2.4], res: [15, 2], vel: [11, .8] }, mov: 3, rng: 1, sk: [['fiammaTc', 1], ['toppaTc', 1], ['scongiuroTc', 5]], ris: 'pienoTc', bio: 'Non vola con gatti, suore e oche. Non vola di mercoledì. È il miglior fuochista della valle, gli altri giorni.' },
  isauraTc: { name: 'Isaura', full: 'Isaura Tondi', role: 'La cliente', st: { pv: [122, 14], pe: [76, 7], atk: [17, 2.4], dif: [15, 2], mag: [23, 3], res: [19, 2.4], vel: [14, .9] }, mov: 4, rng: 1, sk: [['spolveroTc', 1], ['tazzaTc', 1], ['sgridoTc', 5]], ris: 'rassettoTc', bio: 'Ottantun anni. Sa dove va messo ogni piatto. Di solito, anche ogni persona.' },
});
COMBOS.push(
  { id: 'cordaTc', pair: ['nillaTc', 'zanobiTc'], name: 'Consegna a Domicilio', pow: 2.8, area: 1, el: 'fuoco', delay: 16, d: 'Lui dà fuoco, lei molla la corda. Il pacco arriva. Colpisce un\'area.' },
  { id: 'ocaTc', pair: ['zanobiTc', 'isauraTc'], name: 'Ordine del Generale', pow: 3, area: 0, el: 'vento', delay: 24, d: 'Isaura fa un fischio. Zanobi si copre gli occhi. L\'oca parte. Fa perdere molto tempo.' },
  { id: 'piattoTc', pair: ['nillaTc', 'isauraTc'], name: 'Il Servizio Buono', healPct: .38, buff: 'scudo', target: 'allies', d: 'Si apparecchia, anche in volo. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  imbragoTc: { name: 'Imbrago', kind: 'tec', ps: 18, pow: 1.55, range: 4, spinge: -2, fx: 'slash', d: 'Corda, gancio, strattone. Tira a sé il bersaglio di due caselle.' },
  nodoTc: { name: 'Nodo da Trasloco', kind: 'tec', ps: 18, pow: 1.35, range: 3, slow: 1, delay: 12, fx: 'slash', d: 'Più si tira, più stringe. Rallenta e fa perdere tempo.' },
  scaricoTc: { name: 'Attenzione Sotto', kind: 'tec', ps: 26, pow: 1.75, range: 5, area: 1, el: 'terra', fx: 'smash', d: 'Avvisa sempre. Un attimo dopo. Colpisce un\'area.' },
  consegnaTc: { name: 'Consegniamo Tutto', kind: 'ris', pow: 4.2, range: 4, area: 1, el: 'terra', delay: 22, fx: 'smash', d: 'Senza il «quasi». Colpisce un\'area.' },
  fiammaTc: { name: 'Colpo di Bruciatore', kind: 'arte', pe: 11, pow: 1.6, range: 4, area: 1, el: 'fuoco', dot: 1, cast: 5, fx: 'fire', d: 'Apre il gas e si gira dall\'altra parte. Colpisce un\'area, e brucia.' },
  toppaTc: { name: 'Toppa', kind: 'arte', pe: 11, target: 'ally', range: 5, heal: 1.4, buff: 'scudo', cast: 4, fx: 'heal', d: 'Ago, filo e tre parole che non si ripetono. Cura e protegge un compagno.' },
  scongiuroTc: { name: 'Scongiuro', kind: 'arte', pe: 15, target: 'ally', area: 1, range: 4, buff: 'furia', haste: 14, cast: 4, fx: 'buff', d: 'Tocca ferro, legno e il compagno più vicino. Chi sta nell\'area attacca più forte e agisce prima.' },
  pienoTc: { name: 'A Tutto Gas', kind: 'ris', target: 'foes', pow: 2.7, el: 'fuoco', dot: 1, delay: 18, fx: 'fire', d: 'La manopola ha una riga rossa. Lui l\'ha dipinta. Lui la supera. Colpisce tutti.' },
  spolveroTc: { name: 'Spolverata', kind: 'arte', pe: 10, pow: 1.65, range: 5, el: 'vento', delay: 10, cast: 4, fx: 'wind', d: 'Sessant\'anni di piumino. Fa perdere tempo.' },
  tazzaTc: { name: 'Tazza di Tè', kind: 'arte', pe: 12, target: 'ally', range: 5, heal: 1.9, cast: 4, fx: 'heal', d: 'Si beve calda. Non è un consiglio. Cura un compagno.' },
  sgridoTc: { name: 'Sgridata', kind: 'arte', pe: 17, pow: 1.7, range: 5, area: 1, slow: 1, el: 'luce', cast: 7, fx: 'holy', d: '«E quelle *scarpe?*» Colpisce un\'area e può rallentare.' },
  rassettoTc: { name: 'Ogni Cosa al Suo Posto', kind: 'ris', target: 'foes', pow: 2.6, el: 'vento', delay: 24, fx: 'wind', d: 'Anche i nemici ne hanno uno: è fuori. Colpisce tutti e fa perdere tempo.' },
  // nemici
  sigilloTc: { name: 'Sigillo', kind: 'tec', ps: 0, pow: 1.3, range: 2, slow: 1, fx: 'slash' }, copiaTc: { name: 'In Triplice Copia', kind: 'tec', ps: 0, pow: .62, hits: 3, range: 4, fx: 'slash' }, articoloTc: { name: 'Articolo Novantuno', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 10, warn: 1, el: 'luce', fx: 'holy' },
  starnutoTc: { name: 'Starnuto', kind: 'tec', ps: 0, pow: 1.3, range: 3, spinge: 2, el: 'acqua', fx: 'ice' }, beccoTc: { name: 'Beccata', kind: 'tec', ps: 0, pow: 1.35, range: 1, fx: 'slash' },
  timbroneTc: { name: 'Timbro a Secco', kind: 'tec', ps: 0, pow: 1.4, range: 2, spinge: 2, fx: 'smash' }, ricevuteTc: { name: 'Pioggia di Ricevute', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 9, warn: 1, el: 'vento', fx: 'wind' }, confiscaTc: { name: 'Confisca Totale', kind: 'arte', pe: 0, pow: 1.75, range: 9, area: 2, cast: 15, warn: 1, delay: 10, el: 'terra', fx: 'smash' },
});
Object.assign(ITEMS, { cordaVTc: { name: 'Corda da Mulino', slot: 'acc', mod: { atk: 3, vel: 2, pv: 20 }, price: 0, d: 'Attacco +3, Velocità +2, PV +20. Ha già sollevato una macina, un asino e un sindaco.' }, grembTc: { name: 'Grembiule del Refettorio', slot: 'acc', mod: { dif: 3, res: 3, pv: 30 }, price: 0, d: 'Difesa +3, Resistenza +3, PV +30. Undici monaci ci si sono asciugati le mani, in silenzio.' } });
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  praticanteTc: E({ name: 'Praticante', look: 'praticanteTc', lv: 8, pv: 128, atk: 34, dif: 14, mag: 20, res: 13, vel: 13, xp: 60, sk: [['sigilloTc', .3]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Al terzo anno di pratica. Il posto fisso è fra due anni. Non ci crede più nemmeno lui.' }),
  nuboloTc: E({ name: 'Nubolo', spr: 'nuboloTc', lv: 9, pv: 142, atk: 35, dif: 12, mag: 30, res: 16, vel: 16, mov: 5, rng: 2, xp: 66, sk: [['starnutoTc', .4]], weak: 'fuoco', drop: ['tisana', .4], nota: 'Nuvola piccola e maleducata. Il suo <b>Starnuto</b> spinge via di due caselle.' }),
  corvoTc: E({ name: 'Corvo dell\'Orto', spr: 'corvoTc', lv: 9, pv: 134, atk: 38, dif: 12, mag: 18, res: 13, vel: 19, mov: 5, xp: 66, sk: [['beccoTc', .35]], weak: 'terra', drop: ['pozione', .4], nota: 'Mangia l\'erba da pallone. È per questo che vola così bene.' }),
  bolliTc: E({ name: 'Clorinda Bolli', look: 'bolliTc', boss: 1, gd: 5, lv: 10, pv: 1050, atk: 54, dif: 20, mag: 46, res: 19, vel: 16, rng: 2, mov: 4, xp: 340, sk: [['copiaTc', .32], ['articoloTc', .28]], weak: 'terra', nota: 'Conosce a memoria il Regolamento Aereo. L\'ha scritto lei, in un periodo difficile.' }),
  catastoTc: E({ name: 'La Catastatrice', spr: 'catastoTc', big: 1, boss: 1, gd: 7, lv: 12, pv: 2600, atk: 66, dif: 27, mag: 58, res: 20, vel: 13, rng: 2, mov: 3, xp: 700, sk: [['timbroneTc', .32], ['ricevuteTc', .3]], weak: 'fuoco', nota: 'Misura, timbra e confisca. Lascia sempre la ricevuta.' }),
});
const BOLLI = { arena: 'cieloTc', noflee: 1, music: 'boss', fasi: [{ at: .5, sfx: 'knock', dice: [['bolliTc', 'Nuovo modulo! *Praticante!* Dove sono i moduli?'], ['isauraTc', 'Li ha l\'oca.']], foes: [['praticanteTc', 6, 0]] }] };
Object.assign(FIGHTS, {
  ufficialiTc: { arena: 'villaTc', clemente: 1.2, foes: [['praticanteTc', 5, 1], ['praticanteTc', 6, 3], ['praticanteTc', 5, 5]], noflee: 1 },
  nuboliTc: { arena: 'mulinoTc', clemente: 1.1, foes: [['nuboloTc', 5, 1], ['nuboloTc', 6, 3], ['nuboloTc', 5, 5]], noflee: 1 },
  corviTc: { arena: 'ortoTc', clemente: 1.1, foes: [['corvoTc', 5, 1], ['corvoTc', 6, 3], ['corvoTc', 5, 5]], noflee: 1 },
  bolliTc: { ...BOLLI, clemente: 1.34, foes: [['bolliTc', 5, 3], ['praticanteTc', 4, 1], ['praticanteTc', 4, 5]] },
  bolliDueTc: { ...BOLLI, clemente: 1.42, foes: [['bolliTc', 5, 3], ['praticanteTc', 4, 5]] },
  catastoTc: { arena: 'pratoTc', clemente: 1.1, foes: [['catastoTc', 5, 2]], noflee: 1, music: 'boss', fasi: [
    { at: .66, sfx: 'knock', dice: [['zanobiTc', 'Mi ha *timbrato!* Sono stato archiviato!'], ['nillaTc', 'Sotto quale lettera?']], foes: [['praticanteTc', 7, 5]] },
    { at: .33, sfx: 'wind', dice: [['bolliTc', 'Lo sportello! Colpite lo *sportello!* Non l\'ho detto io.'], ['isauraTc', 'Non l\'ho sentita, cara.']], sk: [['confiscaTc', .28], ['timbroneTc', .28], ['ricevuteTc', .24]] }] },
});
