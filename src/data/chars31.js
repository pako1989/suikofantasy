// Il paese che dimentica: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
// Qui debutta `ruba: 1`: chi viene colpito dimentica una mossa per qualche turno (regola in battle-core.js).
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS, ITEMS } from './chars.js';
Object.assign(CHARS, {
  odillaOb: { name: 'Odilla', full: 'Odilla Serra', role: 'Raccoglitrice di parole', st: { pv: [126, 15], pe: [74, 7], atk: [18, 2.5], dif: [14, 2], mag: [23, 3], res: [18, 2.3], vel: [15, 1] }, mov: 4, rng: 1, sk: [['definizOb', 1], ['notaOb', 1], ['maiuscOb', 5]], ris: 'letteraOb', bio: 'Trentuno anni. Il suo vocabolario pesa quattro chili, e lo porta ovunque. Dice che le serve per scrivere.' },
  virgilioOb: { name: 'Virgilio', full: 'Virgilio del Mulo', role: 'Vetturino', st: { pv: [162, 19], pe: [42, 4], atk: [24, 3.2], dif: [19, 2.5], mag: [13, 1.7], res: [15, 2], vel: [12, .8] }, mov: 3, rng: 2, sk: [['redineOb', 1], ['copertaOb', 1], ['frustaOb', 5]], ris: 'carroXOb', bio: 'Porta su la posta e giù le persone. Fa finta di guardare la strada.' },
  faustaOb: { name: 'Fausta', full: 'Fausta di Guardia', role: 'Guardia di notte', st: { pv: [144, 17], pe: [46, 5], atk: [26, 3.4], dif: [16, 2.2], mag: [13, 1.8], res: [14, 1.9], vel: [17, 1.1] }, mov: 5, rng: 2, sk: [['rondaXOb', 1], ['allarmeOb', 1], ['sveglioOb', 5]], ris: 'cambioOb', bio: 'Si scrive le cose sulle braccia. Le braccia, prima o poi, finiscono.' },
});
COMBOS.push(
  { id: 'carroOb', pair: ['odillaOb', 'virgilioOb'], name: 'Trecento Metri di Strada', pow: 2.7, area: 1, el: 'terra', delay: 16, d: 'Lei sale, lui parte. Il mulo è d\'accordo. Colpisce un\'area.' },
  { id: 'rigaOb', pair: ['odillaOb', 'faustaOb'], name: 'Scritto sulla Pelle', healPct: .38, buff: 'furia', target: 'allies', d: 'Una detta, l\'altra scrive. Quello che è scritto resta. Cura tutti e aumenta l\'attacco.' },
  { id: 'turnoOb', pair: ['virgilioOb', 'faustaOb'], name: 'Il Cambio di Guardia', pow: 2.9, area: 0, el: 'fuoco', delay: 20, d: 'Lui tiene la lanterna, lei no. Non si sono mai messi d\'accordo, e funziona.' });
Object.assign(SKILLS, {
  definizOb: { name: 'Definizione', kind: 'arte', pe: 11, pow: 1.65, range: 5, el: 'luce', cast: 5, delay: 10, fx: 'holy', d: 'Dice che cos\'è, con precisione. A chi è fatto di nebbia non piace. Fa perdere tempo.' },
  notaOb: { name: 'Nota a Margine', kind: 'arte', pe: 12, heal: 1.75, range: 5, target: 'ally', ridai: 1, cast: 4, fx: 'heal', d: 'Piccola, ordinata, a matita. Cura un compagno e gli fa tornare in mente quello che ha dimenticato.' },
  maiuscOb: { name: 'Lettera Maiuscola', kind: 'arte', pe: 17, pow: 1.75, range: 5, area: 1, el: 'luce', cast: 8, fx: 'holy', d: 'Si usa per i nomi propri. Colpisce un\'area.' },
  letteraOb: { name: 'Dalla A', kind: 'ris', target: 'foes', pow: 2.6, el: 'luce', delay: 20, fx: 'holy', d: 'Ottantamila parole, in ordine. Le recita tutte. Colpisce tutti.' },
  redineOb: { name: 'Redini', kind: 'tec', ps: 18, pow: 1.5, range: 3, spinge: -2, slow: 1, fx: 'slash', d: '«Qui.» Tira a sé il bersaglio e può rallentarlo.' },
  copertaOb: { name: 'Coperta del Mulo', kind: 'arte', pe: 11, target: 'ally', area: 1, range: 4, heal: 1.3, buff: 'scudo', cast: 4, fx: 'heal', d: 'Sa di mulo, però tiene caldo. Cura un poco e protegge in un\'area.' },
  frustaOb: { name: 'Schiocco', kind: 'tec', ps: 24, pow: 1.7, range: 3, delay: 16, fx: 'slash', d: 'Non tocca mai il mulo. Gli altri sì. Fa perdere molto tempo.' },
  carroXOb: { name: 'In Discesa', kind: 'ris', pow: 4.1, range: 3, area: 1, el: 'terra', delay: 24, fx: 'smash', d: 'Il freno lo usa raramente, e solo per cortesia. Colpisce un\'area.' },
  rondaXOb: { name: 'Giro di Ronda', kind: 'tec', ps: 17, pow: 1.6, range: 2, hits: 2, fx: 'slash', d: 'Due colpi: uno all\'andata, uno al ritorno.' },
  allarmeOb: { name: 'Allarme', kind: 'arte', pe: 12, target: 'ally', range: 5, haste: 22, buff: 'furia', cast: 3, fx: 'buff', d: '«In piedi!» Un compagno agisce prima e attacca più forte.' },
  sveglioOb: { name: 'Braciere', kind: 'tec', ps: 24, pow: 1.8, range: 3, area: 1, el: 'fuoco', dot: 1, fx: 'fire', d: 'La cosa più calda che c\'è, a quell\'ora. Glielo rovescia addosso. Colpisce un\'area.' },
  cambioOb: { name: 'Fino al Cambio', kind: 'ris', pow: 4.3, range: 2, area: 0, el: 'fuoco', delay: 26, fx: 'slash', d: 'Questa volta non se ne va prima.' },
  // nemici
  sibiloOb: { name: 'Sillaba', kind: 'tec', ps: 0, pow: 1.3, range: 3, fx: 'wind' }, strisciaOb: { name: 'Riga Bianca', kind: 'tec', ps: 0, pow: 1.2, range: 3, ruba: 1, fx: 'wind' }, polvereXOb: { name: 'Polvere di Gesso', kind: 'arte', pe: 0, pow: 1.35, range: 5, area: 1, cast: 9, warn: 1, slow: 1, fx: 'wind' },
  graffioOb: { name: 'Graffio sul Ghiaccio', kind: 'tec', ps: 0, pow: 1.5, range: 3, el: 'acqua', fx: 'slash' }, manoOb: { name: 'Mano sulla Bocca', kind: 'arte', pe: 0, pow: 1.45, range: 9, area: 1, cast: 10, warn: 1, ruba: 1, el: 'acqua', fx: 'ice' },
  prendiOb: { name: 'Prendila', kind: 'tec', ps: 0, pow: 1.35, range: 5, ruba: 1, fx: 'time' }, vociOb: { name: 'Con la Tua Voce', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 10, warn: 1, el: 'acqua', fx: 'ice' }, silenzioOb: { name: 'Dodici Anni di Basta Così', kind: 'arte', pe: 0, pow: 1.7, range: 9, area: 2, cast: 15, warn: 1, ruba: 1, delay: 8, el: 'acqua', fx: 'ice' },
});
Object.assign(ITEMS, { mattaOb: { name: 'Matita da Orecchio', slot: 'acc', mod: { mag: 3, res: 3, pv: 25 }, price: 0, d: 'Magia +3, Resistenza +3, PV +25. Consumata fino a metà, sempre dallo stesso orecchio.' }, galleOb: { name: 'Galleggiante Rosso', slot: 'acc', mod: { vel: 2, dif: 3, pv: 20 }, price: 0, d: 'Velocità +2, Difesa +3, PV +20. Dipinto da qualcuno che usciva dai bordi.' } });
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  sillabaOb: E({ name: 'Sillaba', spr: 'sillabaOb', lv: 8, pv: 122, atk: 34, dif: 13, mag: 26, res: 14, vel: 15, xp: 60, sk: [['sibiloOb', .35]], weak: 'luce', drop: ['pozione', .4], nota: 'Un pezzo di parola che ha perso il resto. Fa un rumore, sempre quello.' }),
  lacunaOb: E({ name: 'Lacuna', spr: 'lacunaOb', lv: 9, pv: 146, atk: 36, dif: 14, mag: 30, res: 15, vel: 14, rng: 2, xp: 64, sk: [['strisciaOb', .3], ['polvereXOb', .22]], weak: 'luce', drop: ['tisana', .4], nota: 'Dove c\'era qualcosa. Chi viene colpito dalla <b>Riga Bianca</b> dimentica una mossa per qualche turno: la Nota a Margine gliela ridà.' }),
  biancoOb: E({ name: 'Il Bianco', spr: 'biancoOb', big: 1, boss: 1, gd: 6, lv: 10, pv: 1480, atk: 57, dif: 22, mag: 48, res: 18, vel: 14, rng: 2, mov: 3, xp: 380, sk: [['graffioOb', .3], ['manoOb', .3]], weak: 'fuoco', nota: 'Di giorno non era mai venuto. Dopo di lui restano dei segni, come righe di quaderno.' }),
  mutaOb: E({ name: 'La Muta', spr: 'mutaOb', big: 1, boss: 1, gd: 7, lv: 12, pv: 2700, atk: 67, dif: 26, mag: 61, res: 22, vel: 14, rng: 3, mov: 3, xp: 700, sk: [['prendiOb', .32], ['vociOb', .3]], weak: 'luce', nota: 'Fa la guardia a sette sedie. Quello che ruba non lo tiene per sé: lo posa con cura.' }),
});
const BIANCO = { arena: 'moloOb', foes: [['biancoOb', 5, 2], ['sillabaOb', 4, 5]], noflee: 1, music: 'boss', fasi: [{ at: .5, sfx: 'wind', dice: [['faustaOb', 'Si sta scrivendo addosso al ghiaccio!'], ['odillaOb', 'Sono righe. Righe di *quaderno*.']], foes: [['lacunaOb', 6, 0]] }] };
Object.assign(FIGHTS, {
  sillabeOb: { arena: 'moloOb', clemente: 1.2, foes: [['sillabaOb', 5, 1], ['sillabaOb', 6, 3], ['sillabaOb', 5, 5]], noflee: 1 },
  lacuneOb: { arena: 'aulaOb', clemente: 1.1, foes: [['lacunaOb', 5, 1], ['lacunaOb', 6, 4], ['sillabaOb', 4, 3]], noflee: 1 },
  ghiaccioOb: { arena: 'ghiaccioOb', clemente: 1, foes: [['sillabaOb', 5, 1], ['lacunaOb', 6, 4], ['sillabaOb', 5, 5]], noflee: 1, meta: { k: 'proteggi', titolo: 'Proteggi Ilario', chi: 'ilarioOb', nome: 'Ilario', x: 3, y: 3, pv: 1.1, perso: 'Ilario è finito in acqua fino alla cintola. Lo tirate fuori in tempo, e si ricomincia.', spiega: 'Ilario non ha più paura, e resta <b>fermo</b> in mezzo al lago. Chi si difende accanto a lui lo ripara.' } },
  biancoOb: { ...BIANCO, lieve: 1.06, clemente: 1.08 }, biancoDueOb: { ...BIANCO, lieve: .8, clemente: 1.06 },
  mutaOb: { arena: 'sediaAOb', foes: [['mutaOb', 5, 2]], noflee: 1, music: 'boss', fasi: [
    { at: .66, sfx: 'time', dice: [['odillaOb', 'Che cosa mi ha preso? Avevo una cosa da dire e...'], ['faustaOb', 'Allora dilla con le mani!']], foes: [['lacunaOb', 7, 5]] },
    { at: .33, sfx: 'bell', dice: [['virgilioOb', 'Signorina! Quelle sedie. Le sta *coprendo*.'], ['odillaOb', 'Lo so. Lo farei anch\'io.']], sk: [['silenzioOb', .28], ['prendiOb', .28], ['vociOb', .24]] }] },
});
