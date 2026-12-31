// Fuori programma: i gemelli, una donna cannone, una mangiafuoco e un direttore. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import './chars3.js';
import '../coreo73.js';
Object.assign(CHARS, {
  melaFp: { ...CHARS.milo, name: 'Mela', full: 'Mela Serafini', role: 'Gemella acrobata', bio: 'Quindici anni, un gemello, e l\'abitudine di stare sempre un passo più in là.' },
  gemelliFp: { ...CHARS.milo, st: { pv: [182, 20], pe: [54, 5], atk: [26, 3.3], dif: [17, 2.3], mag: [16, 2], res: [16, 2.2], vel: [20, 1.1] }, sk: [['trapezio', 1], ['coltelli', 1], ['pubblicoFp', 1]], bio: 'I gemelli che la gravità non ha ancora notato. Quindici anni in due, dice lei. Trenta, dice lui.' },
  olimpiaFp: { name: 'Olimpia', full: 'Olimpia Bombarda', role: 'Donna Cannone', st: { pv: [250, 28], pe: [40, 3.2], atk: [29, 3.6], dif: [23, 3], mag: [16, 2.1], res: [17, 2.3], vel: [10, .8] }, mov: 3, rng: 1, sk: [['abbraccioFp', 1], ['minaFp', 1], ['cenaFp', 1]], ris: 'cannonataFp', bio: 'Carica, mira, entra e spara. Fa tutto lei. Ha sempre fame per due.' },
  braceFp: { name: 'Brace', full: 'Berenice, detta Brace', role: 'Mangiafuoco', st: { pv: [186, 21], pe: [60, 4.8], atk: [20, 2.6], dif: [16, 2.2], mag: [27, 3.4], res: [19, 2.6], vel: [16, 1.1] }, mov: 4, rng: 2, sk: [['fiammataFp', 1], ['treTorceFp', 1], ['fumoFp', 1]], ris: 'granFuocoFp', bio: 'Del fuoco sa tutto: da dove viene, dove va, e di che cosa sa. Di poco.' },
  ubaldoFp: { name: 'Ubaldo', full: 'Ubaldo Serafini', role: 'Direttore', st: { pv: [204, 23], pe: [52, 4.2], atk: [23, 3], dif: [19, 2.6], mag: [22, 2.9], res: [19, 2.6], vel: [13, .9] }, mov: 4, rng: 3, sk: [['frustaFp', 1], ['annuncioFp', 1], ['tuttiFp', 1]], ris: 'granFinaleFp', bio: 'Tiene i conti nel cilindro, insieme al coniglio. Il coniglio è scappato, i conti no.' },
});
COMBOS.push(
  { id: 'proiettileFp', pair: ['gemelliFp', 'olimpiaFp'], name: 'Proiettile Vivente', pow: 3.2, delay: 22, solo: 'programma', d: 'Lui nel cannone, lei accende. L\'altra è già di là ad aspettarlo. Un bersaglio solo.' },
  { id: 'cerchioFp', pair: ['braceFp', 'ubaldoFp'], name: 'Il Cerchio di Fuoco', pow: 2.7, area: 1, el: 'fuoco', delay: 14, solo: 'programma', d: 'Uno lo annuncia, l\'altra lo accende. Colpisce un\'area.' });
Object.assign(SKILLS, {
  pubblicoFp: { name: 'Pubblico!', kind: 'tec', ps: 16, target: 'ally', range: 5, haste: 20, svelta: 75, fx: 'buff', d: 'Un inchino, e tocca a te. Un compagno agisce molto prima.' },
  abbraccioFp: { name: 'Abbraccio', kind: 'tec', ps: 17, pow: 1.9, range: 1, delay: 10, fx: 'smash', d: 'Con affetto. Fa perdere tempo.' },
  minaFp: { name: 'Passo Pesante', kind: 'tec', ps: 18, pow: 1.4, range: 2, area: 1, spinge: 1, fx: 'smash', d: 'La pista se lo ricorda. Colpisce un\'area e sposta.' },
  cenaFp: { name: 'Zuppa di Ceci', kind: 'arte', pe: 11, target: 'ally', range: 4, heal: 1.9, cast: 3, fx: 'heal', d: 'Un po\' salata. Cura un compagno.' },
  cannonataFp: { name: 'Donna Cannone', kind: 'ris', pow: 4.9, range: 6, delay: 24, fx: 'crit', d: 'Rullo di tamburo, inchino, botto. Un bersaglio solo.' },
  fiammataFp: { name: 'Fiammata', kind: 'arte', pe: 10, pow: 1.8, range: 4, el: 'fuoco', cast: 2, fx: 'fire', d: 'Dritta e pulita, come un fischio.' },
  treTorceFp: { name: 'Tre Torce', kind: 'arte', pe: 14, pow: 1.5, range: 5, area: 1, el: 'fuoco', cast: 3, fx: 'fire', d: 'Mai due. Colpisce un\'area.' },
  fumoFp: { name: 'Fumo in Scena', kind: 'arte', pe: 11, target: 'ally', range: 4, buff: 'scudo', cast: 2, fx: 'buff', d: 'Non si vede più niente, ed è tutto lì il numero. Protegge un compagno.' },
  granFuocoFp: { name: 'Mangia il Fuoco', kind: 'ris', pow: 4.2, range: 5, area: 1, el: 'fuoco', delay: 18, fx: 'fire', d: 'Prima lo mangia. Poi ci ripensa. Colpisce un\'area.' },
  frustaFp: { name: 'Schiocco', kind: 'tec', ps: 14, pow: 1.5, range: 4, delay: 12, fx: 'slash', d: 'Non tocca mai nessuno. Quasi mai. Fa perdere tempo.' },
  annuncioFp: { name: 'Signore e Signori!', kind: 'tec', ps: 18, target: 'ally', range: 5, buff: 'furia', svelta: 80, fx: 'buff', d: 'A essere presentati bene si colpisce più forte. Un compagno.' },
  tuttiFp: { name: 'Lo Spettacolo Continua', kind: 'arte', pe: 13, target: 'ally', range: 5, area: 1, heal: 1.6, cast: 4, fx: 'heal', d: 'Lo dice da quarant\'anni. Funziona ancora. Cura chi è vicino.' },
  granFinaleFp: { name: 'Gran Finale', kind: 'ris', pow: 4.1, range: 5, area: 1, el: 'vento', delay: 26, fx: 'crit', d: 'Tutto quello che c\'è nel cilindro. Colpisce un\'area.' },
  // gli altri
  bigliettoFp: { name: 'Rimborso!', kind: 'tec', ps: 0, pow: 1.4, range: 2, fx: 'smash' }, pomodoroFp: { name: 'Pomodoro', kind: 'tec', ps: 0, pow: 1.25, range: 6, slow: 1, fx: 'shot' },
  proboscideFp: { name: 'Proboscide', kind: 'tec', ps: 0, pow: 1.4, range: 2, spinge: 1, fx: 'smash' }, beccataFp: { name: 'Beccata', kind: 'tec', ps: 0, pow: 1.3, range: 1, fx: 'slash' },
  ombrelloFp: { name: 'Ombrello d\'Avorio', kind: 'tec', ps: 0, pow: 1.5, range: 3, delay: 10, fx: 'slash' }, contrattoEFp: { name: 'Clausola in Piccolo', kind: 'arte', pe: 0, pow: 1.5, range: 7, area: 1, cast: 8, warn: 1, el: 'tempo', fx: 'bolt' },
  saltoFp: { name: 'Salto Perfetto', kind: 'tec', ps: 0, pow: 1.45, range: 4, fx: 'smash' }, sincronoFp: { name: 'In Sincrono', kind: 'tec', ps: 0, pow: 1.4, range: 3, area: 1, cast: 6, warn: 1, fx: 'crit' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o }), APPLAUSO = 'Qui non conta vincere: <b>conta piacere</b>. Ogni mossa riempie la barra degli applausi. Combo e Risonanza valgono di più. Ma il pubblico ricorda le ultime tre mosse del gruppo: ripeterle lo annoia. Allo scadere dei vostri turni cala il sipario, comunque vada.';
Object.assign(ENEMIES, {
  rimborsoEFp: E({ name: 'Spettatore', look: 'rimborsoFp', lv: 9, pv: 420, atk: 42, dif: 16, mag: 12, res: 12, vel: 13, xp: 90, sk: [['bigliettoFp', .4]], weak: 'fuoco', nota: 'Rivuole i soldi. Il biglietto l\'aveva pagato in uova.' }),
  ziaEFp: E({ name: 'Zia dello Spettatore', look: 'signoraFp', lv: 9, pv: 320, atk: 36, dif: 13, mag: 14, res: 12, vel: 16, rng: 4, xp: 90, sk: [['pomodoroFp', .5]], weak: 'vento', nota: 'I pomodori se li era portati da casa. Per sicurezza.' }),
  contessaEFp: E({ name: 'La Contessa', spr: 'elefanteFp', lv: 10, pv: 980, atk: 46, dif: 18, mag: 12, res: 14, vel: 13, mov: 2, xp: 240, sk: [['proboscideFp', .4]], weak: 'fuoco', big: 1, nota: 'Cartapesta, colla, quattro ruote e due signori che gridano. In discesa.' }),
  gallinaEFp: E({ name: 'Gallina di Salitalunga', spr: 'ocaTe', lv: 9, pv: 180, atk: 40, dif: 13, mag: 12, res: 12, vel: 16, mov: 5, xp: 60, sk: [['beccataFp', .4]], weak: 'fuoco', nota: 'È un\'oca. In paese la chiamano gallina, e lei non perdona.' }),
  perfettoEFp: E({ name: 'Gemello Perfetto', spr: 'acrobataFp', lv: 11, pv: 540, atk: 47, dif: 18, mag: 16, res: 14, vel: 15, rng: 2, xp: 170, sk: [['saltoFp', .35], ['sincronoFp', .2]], weak: 'acqua', nota: 'Non sbaglia mai. Dopo tre minuti non lo guarda più nessuno.' }),
  doreEFp: E({ name: 'Cavalier Dorè', look: 'doreFp', boss: 1, gd: 5, lv: 11, pv: 1250, atk: 52, dif: 18, mag: 56, res: 18, vel: 15, rng: 3, xp: 300, sk: [['ombrelloFp', .3], ['contrattoEFp', .28]], weak: 'terra', nota: 'Compra meraviglie. Le tiene in una stanza con la luce giusta, e il biglietto a parte.' }),
});
Object.assign(FIGHTS, {
  rimborsoFp: { arena: 'pista73Fp', music: 'teatro', noflee: 1, foes: [['rimborsoEFp', 6, 2], ['rimborsoEFp', 6, 4], ['ziaEFp', 7, 1]], meta: { k: 'applauso', titolo: 'Applausi', turni: 12, spiega: APPLAUSO } },
  contessaFp: { arena: 'discesaFp', clemente: .94, music: 'battaglia', noflee: 1, campo: { w: 12, pos: [[1, 2], [2, 3], [1, 4], [0, 3]] }, foes: [['contessaEFp', 5, 3, { scappa: 1 }], ['gallinaEFp', 4, 1], ['gallinaEFp', 4, 5]], meta: { k: 'ferma', titolo: 'Ferma la Contessa', turni: 18, perso: 'La Contessa ha attraversato il paese, il mercato e un matrimonio. L\'hanno riportata su con quattro buoi, e tutti hanno chiesto il bis.', spiega: 'La Contessa va verso il paese, <b>in discesa</b>, con dentro due persone. Va fermata prima che finiscano i vostri turni. Le oche si mettono in mezzo.' } },
  doreFp: { arena: 'ultima73Fp', clemente: .88, music: 'boss', noflee: 1, foes: [['doreEFp', 7, 3], ['perfettoEFp', 5, 1], ['perfettoEFp', 5, 5]], fasi: [{ at: .6, sfx: 'bell', dice: [['doreEFp', 'Insieme! Sorridete! *Insieme!*'], ['gemelliFp', 'Noi non andiamo insieme mai! È per questo che ci guardano!']] }, { at: .3, sfx: 'fire', dice: [['braceFp', 'Cavaliere, le va a fuoco un baffo.'], ['doreEFp', 'Quale?'], ['braceFp', 'Adesso tutti e due.']] }] },
});
