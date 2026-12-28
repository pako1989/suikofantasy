// L'ultimo giro di luce: la squadra del faro, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  elviraFa: { name: 'Elvira', full: 'Elvira Tacito', role: 'Guardiana', st: { pv: [170, 20], pe: [48, 4], atk: [24, 3.1], dif: [20, 2.6], mag: [18, 2.3], res: [17, 2.2], vel: [12, .9] }, mov: 4, rng: 2, sk: [['gancioFa', 1], ['fascioFa', 1], ['cerataFa', 1], ['maestroFa', 9]], ris: 'giroFa', bio: 'Quattordicimilaseicento notti nello stesso faro. Ha dormito male una volta sola.' },
  nicoFa: { name: 'Nico', full: 'Nico Pesi', role: 'Inventario', st: { pv: [118, 15], pe: [46, 4], atk: [21, 2.8], dif: [13, 1.8], mag: [16, 2.1], res: [14, 1.9], vel: [20, 1.3] }, mov: 5, rng: 4, sk: [['fiondaFa', 1], ['contaFa', 1], ['fischioFa', 9]], ris: 'inventFa', bio: 'Conta le cose perché le cose, se le conti, restano. Fino a oggi: undicimila e sei.' },
  uldFa: { name: 'Ulderico', full: 'Ulderico Pesi', role: 'Ispettore', st: { pv: [140, 17], pe: [64, 6], atk: [19, 2.5], dif: [18, 2.3], mag: [21, 2.7], res: [19, 2.5], vel: [11, .8] }, mov: 3, rng: 1, sk: [['timbroFa', 1], ['ombrelloFa', 1], ['reclamoFa', 1], ['ricorsoFa', 9]], ris: 'considFa', bio: 'Porta un foglio, un timbro e un ombrello. Ha paura del mare, e lo ha messo per iscritto.' },
});
COMBOS.push(
  { id: 'zioFa', pair: ['nicoFa', 'uldFa'], name: 'Lista e Firma', pow: 2.9, area: 0, delay: 18, d: 'Uno lo mette in elenco, l\'altro lo archivia. Fa perdere molto tempo.' },
  { id: 'lenteFa', pair: ['elviraFa', 'nicoFa'], name: 'Luce di Fionda', pow: 2.9, area: 1, el: 'luce', delay: 10, d: 'Un pezzo di lente, un elastico e una buona mira. Colpisce un\'area.' },
  { id: 'zuppaFa', pair: ['elviraFa', 'uldFa'], name: 'Zuppa per Sei', healPct: .36, buff: 'scudo', target: 'allies', d: 'Prima ci si asciuga i piedi. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  gancioFa: { name: 'Mezzomarinaio', kind: 'tec', ps: 15, pow: 1.65, range: 3, spinge: -1, fx: 'slash', d: 'Aggancia le barche, i gabbiani e chi non saluta. Tira il bersaglio di una casella.' },
  fascioFa: { name: 'Fascio', kind: 'arte', pe: 13, pow: 1.7, range: 6, area: 1, slow: 1, el: 'luce', cast: 4, fx: 'holy', d: 'Dice soltanto: io sono qui. Colpisce un\'area e può rallentare.' },
  cerataFa: { name: 'Cerata', kind: 'tec', ps: 20, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Quarant\'anni di pioggia non l\'hanno passata. I nemici attaccano lei, che è protetta.' },
  maestroFa: { name: 'Colpo di Maestrale', kind: 'tec', ps: 28, pow: 2.1, range: 2, delay: 12, spinge: 1, el: 'vento', fx: 'wind', d: 'Lo ha imparato chiudendo le persiane. Allontana e fa perdere tempo.' },
  giroFa: { name: 'Un Giro Completo', kind: 'ris', target: 'foes', pow: 2.7, el: 'luce', delay: 18, fx: 'holy', d: 'La luce fa tutto il giro e non salta nessuno. Colpisce tutti.' },
  fiondaFa: { name: 'Sassolino Numero Uno', kind: 'tec', ps: 14, pow: 1.6, range: 5, fx: 'shot', d: 'Dopo c\'è il numero due.' },
  contaFa: { name: 'Fino a Tre', kind: 'arte', pe: 12, target: 'ally', range: 4, buff: 'furia', haste: 14, cast: 3, fx: 'buff', d: 'Al tre si parte. Chi conta con lui attacca più forte e agisce prima.' },
  fischioFa: { name: 'Fischio Lungo', kind: 'tec', ps: 26, pow: 1.9, range: 5, area: 1, delay: 10, fx: 'shot', d: 'Tre sassi e un fischio con due dita. Colpisce un\'area e fa perdere tempo.' },
  inventFa: { name: 'Inventario Completo', kind: 'ris', pow: 4.2, range: 6, area: 1, delay: 16, fx: 'shot', d: 'Ha contato tutti i sassi della scogliera. Adesso li usa. Colpisce un\'area.' },
  timbroFa: { name: 'Timbro', kind: 'tec', ps: 15, pow: 1.65, range: 1, delay: 8, fx: 'smash', d: 'RESPINTO. Fa perdere tempo.' },
  ombrelloFa: { name: 'Ombrello', kind: 'arte', pe: 14, target: 'ally', area: 1, range: 3, heal: 1.6, buff: 'scudo', cast: 4, fx: 'heal', d: 'È grande, ci si sta in tre. Cura e protegge chi sta nell\'area.' },
  reclamoFa: { name: 'Reclamo Scritto', kind: 'arte', pe: 11, pow: 1.65, range: 5, slow: 1, el: 'terra', cast: 4, fx: 'time', d: 'In triplice copia. Può rallentare.' },
  ricorsoFa: { name: 'Ricorso Accolto', kind: 'arte', pe: 26, target: 'allies', healPct: .27, cast: 6, fx: 'heal', d: 'Succede di rado, e fa bene a tutti. Cura tutto il gruppo.' },
  considFa: { name: 'Considerato Che', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Legge ad alta voce tutto quello che di buono ha visto. Cura tutti e rialza chi è a terra.' },
  // nemici
  beccoFa: { name: 'Beccata', kind: 'tec', ps: 0, pow: 1.25, range: 1, fx: 'slash' }, picchiaFa: { name: 'Picchiata', kind: 'tec', ps: 0, pow: 1.4, range: 4, el: 'vento', fx: 'wind' },
  uncinoFa: { name: 'Uncino', kind: 'tec', ps: 0, pow: 1.35, range: 2, spinge: -1, fx: 'slash' }, tizzoFa: { name: 'Tizzone', kind: 'arte', pe: 0, pow: 1.3, range: 5, el: 'fuoco', cast: 4, fx: 'fire' },
  reteFa: { name: 'Rete', kind: 'tec', ps: 0, pow: 1.3, range: 4, slow: 1, spinge: -2, fx: 'smash' }, falsoFa: { name: 'Falso Fuoco', kind: 'arte', pe: 0, pow: 1.55, range: 9, area: 1, cast: 10, warn: 1, el: 'fuoco', fx: 'fire' },
  zampaFa: { name: 'Zampa di Velluto', kind: 'tec', ps: 0, pow: 1.4, range: 2, delay: 6, fx: 'slash' }, battitoFa: { name: 'Battito', kind: 'tec', ps: 0, pow: 1.25, range: 4, spinge: 2, el: 'vento', fx: 'wind' }, argentoFa: { name: 'Polvere d\'Argento', kind: 'arte', pe: 0, pow: 1.45, range: 9, area: 1, slow: 1, cast: 9, warn: 1, el: 'luce', fx: 'holy' }, tuttaFa: { name: 'Tutta la Luce', kind: 'arte', pe: 0, pow: 1.75, range: 9, area: 2, cast: 15, warn: 1, delay: 8, el: 'luce', fx: 'holy' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  gabbFa: E({ name: 'Gabbiano di Casa', spr: 'gabbFa', fly: 1, lv: 7, pv: 112, atk: 36, dif: 10, mag: 26, res: 11, vel: 18, mov: 5, xp: 62, sk: [['beccoFa', .3], ['picchiaFa', .2]], weak: 'vento', drop: ['pozione', .4], nota: 'Abita qui da tre generazioni. Dal suo punto di vista, siete voi gli ospiti.' }),
  raccFa: E({ name: 'Raccattaro', look: 'raccFa', lv: 8, pv: 150, atk: 41, dif: 13, mag: 34, res: 12, vel: 15, xp: 76, sk: [['uncinoFa', .3], ['tizzoFa', .18]], weak: 'acqua', drop: ['pozione', .4], nota: 'Aspetta che il mare gli porti qualcosa. Ogni tanto lo aiuta.' }),
  comareFa: E({ name: 'La Comare', look: 'comareFa', boss: 1, gd: 5, lv: 10, pv: 860, atk: 60, dif: 19, mag: 58, res: 17, vel: 15, rng: 2, xp: 330, sk: [['uncinoFa', .24], ['reteFa', .24], ['falsoFa', .24]], weak: 'acqua', nota: 'Tre generazioni di falsi fuochi. Dice che il mare ruba, e che lei divide.' }),
  falenaFa: E({ name: 'La Falena', spr: 'falenaFa', big: 1, boss: 1, fly: 1, gd: 6, lv: 11, pv: 1420, atk: 64, dif: 20, mag: 62, res: 22, vel: 14, rng: 2, mov: 3, xp: 420, sk: [['zampaFa', .26], ['battitoFa', .24], ['argentoFa', .22], ['tuttaFa', .16]], weak: 'terra', nota: 'Vuole la luce, tutta. Quando la vuole si dimentica del vetro.' }),
});
Object.assign(FIGHTS, {
  gabbFa: { arena: 'capoFa', noflee: 1, foes: [['gabbFa', 5, 1], ['gabbFa', 6, 3], ['gabbFa', 5, 5]] },
  comareFa: { arena: 'puntaFa', noflee: 1, music: 'boss', marea: { alt: ['222222222', '222222222', '222222222', '222222222', '111111111', '000000000'], ciclo: [0, 1, 2, 1], ogni: 6 }, foes: [['comareFa', 6, 3], ['raccFa', 5, 1], ['raccFa', 5, 5]], fasi: [{ at: .5, sfx: 'fire', dice: [['comareFa', 'Ravvivate quel fuoco! Che si veda da *Altrove*!'], ['uldFa', 'Signora, l\'ombrello è della Compagnia. Lo dico per dopo.']] }] },
  falenaFa: { arena: 'lampadaFa', clemente: 1.3, noflee: 1, music: 'boss', foes: [['falenaFa', 5, 2]], fasi: [{ at: .66, sfx: 'wind', dice: [['nicoFa', 'Il vetro ha una crepa. Due crepe.'], ['elviraFa', 'Non colpitela agli occhi. Ci vede già poco.']] }, { at: .33, sfx: 'bell', dice: [['uldFa', 'Che cosa vuole da noi?'], ['elviraFa', 'Quello che vogliono tutti. Un posto dove andare, di notte.']] }] },
});
