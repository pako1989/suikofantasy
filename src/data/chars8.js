// L'ultimo treno per il Nord: compagni, nemici, scontri e la discesa. ATTENZIONE: contiene la trama.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
import { DUELS } from '../duel.js';
Object.assign(CHARS, {
  emma: { name: 'Emma', full: 'Emma Traversi', role: 'Controllora', st: { pv: [128, 15], pe: [64, 6], atk: [22, 3], dif: [14, 2], mag: [16, 2.2], res: [14, 1.9], vel: [14, .8] }, mov: 4, rng: 1, sk: [['oblitera', 1], ['fischiopart', 1], ['bigliettoprego', 4], ['lanternaR', 6]], ris: 'trenoarrivo', bio: 'Primo giorno di lavoro. Sa il regolamento a memoria. Il treno, fino a stasera, l\'aveva visto solo in figura.' },
  berta: { name: 'Berta', full: 'Berta Fumagalli', role: 'Fuochista', st: { pv: [172, 20], pe: [36, 3], atk: [27, 3.5], dif: [19, 2.5], mag: [10, 1.2], res: [11, 1.5], vel: [9, .5] }, mov: 3, rng: 1, sk: [['palata', 1], ['spallelarghe', 1], ['tizzoni', 4]], ris: 'tuttovapore', bio: 'Trent\'anni davanti alla caldaia. Parla poco, e soprattutto con la caldaia.' },
  corradi: { name: 'Corradi', full: 'Dottor Fulgenzio Corradi', role: 'Medico di passaggio', st: { pv: [102, 12], pe: [98, 8], atk: [16, 2.1], dif: [12, 1.7], mag: [21, 2.8], res: [18, 2.3], vel: [13, .7] }, mov: 3, rng: 3, magA: 1, sk: [['salievapore', 1], ['mentina', 1], ['ripososubito', 5]], ris: 'primosoccorso', bio: 'Ha una mentina per ogni malanno. È gentile con tutti. Guarda spesso fuori dal finestrino.' },
  duilio: { name: 'Duilio', full: 'Duilio Ferri', role: 'Soldato di confine', st: { pv: [120, 14], pe: [48, 4], atk: [25, 3.4], dif: [13, 1.9], mag: [10, 1.3], res: [12, 1.7], vel: [15, .8] }, mov: 4, rng: 5, sk: [['colposponda', 1], ['sparpaglia', 1], ['rompetelerighe', 5]], ris: 'ultimocolpo', bio: 'Diciannove anni, mira eccellente. Non gli piace che sia eccellente.' },
  isabo: { name: 'Agata', full: 'Agata Semola', role: 'Contessa supplente', st: { pv: [104, 12], pe: [104, 9], atk: [14, 1.8], dif: [11, 1.6], mag: [24, 3.3], res: [20, 2.5], vel: [13, .7] }, mov: 3, rng: 4, magA: 1, sk: [['grandine', 1], ['buonemaniere', 1], ['sorbetto', 5]], ris: 'granballo', bio: 'Sa a cosa serve ogni forchetta: le ha lucidate per quindici anni.' },
});
COMBOS.push(
  { id: 'coincidenza', pair: ['emma', 'berta'], name: 'Coincidenza', pow: 2.9, area: 1, el: 'fuoco', d: 'Emma indica il binario. Berta ci manda sopra tutto il carbone.' },
  { id: 'capolinea', pair: ['emma', 'duilio'], name: 'Capolinea', pow: 2.8, area: 0, delay: 24, d: 'Lei fora. Lui tira nel foro.' },
  { id: 'primaclasse', pair: ['emma', 'isabo'], name: 'Prima Classe', pow: 2.4, area: 1, slow: 1, el: 'acqua', d: 'Servizio impeccabile, temperatura rigida.' },
  { id: 'caldofreddo', pair: ['berta', 'isabo'], name: 'Colpo di Freddo', pow: 2.7, area: 1, el: 'acqua', d: 'Prima il fuoco, poi il gelo. Il metallo, a quel punto, si offende.' },
  { id: 'cambioguardia', pair: ['berta', 'duilio'], name: 'Cambio della Guardia', pow: 2.7, area: 0, healPair: .2, d: 'Lui copre lei, lei copre lui. Alla fine sono scoperti solo gli altri.' },
  { id: 'corrispondenza', pair: ['duilio', 'isabo'], name: 'Baciamano', heal: .4, buff: 'scudo', all: 1, d: 'Lui non ha mai imparato a farlo. Lei gli insegna, sotto attacco.' });
Object.assign(SKILLS, {
  oblitera: { name: 'Obliterare', kind: 'tec', ps: 20, pow: 1.55, range: 1, delay: 14, fx: 'slash', d: 'Un foro a forma di stella. Il bersaglio non è più valido, e perde tempo.' },
  fischiopart: { name: 'Fischio di Partenza', kind: 'arte', pe: 14, range: 5, area: 1, target: 'ally', haste: 20, cast: 4, fx: 'buff', d: 'In carrozza! I compagni in un\'area agiscono prima.' },
  bigliettoprego: { name: 'Biglietto, Prego', kind: 'arte', pe: 12, pow: 1.4, range: 5, slow: 1, delay: 16, cast: 6, fx: 'time', d: 'Tutti, sentendolo, si toccano le tasche. Rallenta un nemico.' },
  lanternaR: { name: 'Lanterna Rossa', kind: 'arte', pe: 16, pow: 1.7, range: 5, area: 1, el: 'fuoco', cast: 9, fx: 'fire', d: 'Vuol dire una cosa sola: fermi lì. Colpisce un\'area.' },
  trenoarrivo: { name: 'Treno in Arrivo', kind: 'ris', target: 'foes', pow: 2.5, delay: 22, fx: 'smash', d: 'Allontanarsi dalla linea gialla. Colpisce tutti i nemici.' },
  palata: { name: 'Palata', kind: 'tec', ps: 25, pow: 1.45, range: 1, area: 1, fx: 'smash', d: 'Trent\'anni di pratica in un gesto solo.' },
  spallelarghe: { name: 'Spalle Larghe', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si mette in mezzo e incrocia le braccia. I nemici se la prendono con lei.' },
  tizzoni: { name: 'Tizzoni', kind: 'tec', ps: 35, pow: 1.7, range: 4, area: 1, el: 'fuoco', dot: 1, fx: 'fire', d: 'Li lancia chiamandoli per nome. Scottano.' },
  tuttovapore: { name: 'Tutto Vapore', kind: 'ris', pow: 3.4, range: 5, area: 2, el: 'fuoco', delay: 18, fx: 'fire', d: 'Apre la valvola che non si deve aprire mai.' },
  salievapore: { name: 'Sali e Mentine', kind: 'arte', pe: 11, heal: 2.3, range: 5, target: 'ally', cast: 6, fx: 'heal', d: 'Soprattutto mentine. Cura un compagno.' },
  mentina: { name: 'Polverina', kind: 'arte', pe: 10, pow: 1.4, range: 5, area: 1, cast: 8, el: 'terra', fx: 'bolt', d: 'Dice che è per la digestione. Esplode.' },
  ripososubito: { name: 'Riposo Assoluto', kind: 'arte', pe: 17, heal: 1.6, range: 5, area: 2, target: 'ally', cast: 10, fx: 'heal', d: 'La ricetta che dà a tutti. Cura i compagni in un\'area.' },
  primosoccorso: { name: 'Primo Soccorso', kind: 'ris', target: 'allies', healPct: .55, revive: 1, fx: 'heal', d: 'Cura tutti e rialza chi è a terra. Non spiega come.' },
  colposponda: { name: 'Colpo di Sponda', kind: 'tec', ps: 25, pow: 1.75, range: 6, fx: 'bolt', d: 'Mira al muro. Prende il nemico. Così non lo guarda in faccia.' },
  sparpaglia: { name: 'Sparpagliati!', kind: 'tec', ps: 30, pow: 1.3, range: 5, area: 1, delay: 14, fx: 'bolt', d: 'Tira ai piedi. Chi sta vicino si sposta.' },
  rompetelerighe: { name: 'Rompete le Righe', kind: 'tec', ps: 30, target: 'self', area: 3, buff: 'furia', fx: 'buff', d: 'Il suo ordine preferito. Aumenta l\'attacco dei compagni vicini.' },
  ultimocolpo: { name: 'Congedo Illimitato', kind: 'ris', pow: 4, range: 7, el: 'luce', delay: 26, fx: 'crit', d: 'Uno solo. Poi, dice, basta.' },
  grandine: { name: 'Grandine', kind: 'arte', pe: 11, pow: 1.45, range: 5, area: 1, el: 'acqua', cast: 8, fx: 'ice', d: 'Piccola, fredda, educata. Cade in un\'area.' },
  buonemaniere: { name: 'Buone Maniere', kind: 'arte', pe: 12, heal: 2.2, range: 5, target: 'ally', cast: 7, fx: 'heal', d: '«Si alzi, la prego. Così non si fa.» Cura un compagno.' },
  sorbetto: { name: 'Sorbetto', kind: 'arte', pe: 16, pow: 1.85, range: 5, el: 'acqua', slow: 1, cast: 9, fx: 'ice', d: 'Fra una portata e l\'altra. Gela un nemico e lo rallenta.' },
  granballo: { name: 'Gran Ballo d\'Inverno', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Invita tutti. Anche chi è a terra. Cura e rialza i compagni.' },
  // nemici
  zannaT: { name: 'Morso', kind: 'tec', ps: 0, pow: 1.35, range: 1, fx: 'slash' }, piumaT: { name: 'Piuma Gelata', kind: 'arte', pe: 0, pow: 1.35, range: 5, cast: 8, el: 'acqua', fx: 'ice' },
  pressa: { name: 'Pressa', kind: 'tec', ps: 0, pow: 1.5, range: 1, delay: 10, fx: 'smash' }, vassoio: { name: 'Servizio in Camera', kind: 'arte', pe: 0, pow: 1.4, range: 5, cast: 9, slow: 1, fx: 'bolt' },
  trapano: { name: 'Foro di Prova', kind: 'tec', ps: 0, pow: 1.6, range: 2, fx: 'smash' }, carica1: { name: 'Carica da Mina', kind: 'arte', pe: 0, pow: 1.8, range: 8, area: 1, cast: 14, warn: 1, el: 'fuoco', fx: 'fire' }, crollo: { name: 'Calcolo Sbagliato', kind: 'arte', pe: 0, pow: 2.1, range: 9, area: 2, cast: 20, warn: 1, el: 'terra', delay: 10, fx: 'smash' },
});
Object.assign(ITEMS, {
  pinzaT: { name: 'Pinza della Stella', slot: 'acc', mod: { atk: 4, vel: 2 }, price: 0, d: 'Attacco +4, Velocità +2. Ogni controllore ha il suo foro. Questo è una stella.' },
  guantiT: { name: 'Guanti Spaiati', slot: 'acc', mod: { dif: 4, res: 4 }, price: 0, d: 'Difesa +4, Resistenza +4. Uno è di lana, uno di pelle. Scaldano lo stesso.' },
  sciarpaT: { name: 'Sciarpa di Berta', slot: 'acc', mod: { pv: 40, res: 4 }, price: 0, d: 'PV massimi +40, Resistenza +4. Lunga sei metri. Un inverno per metro.' },
  ventaglioT: { name: 'Ventaglio Malaspina', slot: 'acc', mod: { mag: 6, res: 3 }, price: 0, d: 'Magia +6, Resistenza +3. D\'inverno serve a nascondere la faccia.' },
  berrettoT: { name: 'Berretto del Capotreno', slot: 'arm', mod: { dif: 8, res: 6, vel: 1 }, price: 0, d: 'Difesa +8, Resistenza +6, Velocità +1. Troppo grande. Per ora.' },
  frittataT: { name: 'Frittata del Generale', use: 'healall', v: 100, price: 0, d: 'Ripristina 100 PV a tutti. Il Generale guarda da un\'altra parte.' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  lupoT: E({ name: 'Lupo della Linea', spr: 'lupoB', lv: 4, pv: 84, atk: 22, dif: 11, mag: 8, res: 9, vel: 14, mov: 5, xp: 30, gold: 8, sk: [['zannaT', .3]], weak: 'fuoco', drop: ['pozione', .35], branco: 'lupi', nota: 'Morde più forte se un altro lupo è già addosso al bersaglio.' }),
  civettaT: E({ name: 'Civetta Brinata', spr: 'civetta', fly: 1, lv: 5, pv: 74, atk: 15, dif: 9, mag: 24, res: 15, vel: 16, mov: 5, rng: 3, magA: 1, xp: 34, gold: 10, sk: [['piumaT', .4]], weak: 'fuoco', drop: ['tisana', .35] }),
  capobrancoT: E({ name: 'Cervo della Bufera', spr: 'cervo', lv: 6, pv: 210, atk: 31, dif: 17, mag: 16, res: 14, vel: 12, xp: 60, gold: 20, sk: [['zannaT', .35]], weak: 'fuoco', drop: ['pozione', .6] }),
  vallettoM: E({ name: 'Valletto a Molla', look: 'vallettoT', lv: 4, pv: 126, atk: 23, dif: 16, mag: 18, res: 12, vel: 10, rng: 2, xp: 44, gold: 30, sk: [['vassoio', .4]], weak: 'acqua', drop: ['tisana', .5], nota: 'Prima di colpire chiede il numero della cabina.' }),
  operaioM: E({ name: 'Operaio a Molla', look: 'operaioT', lv: 6, pv: 158, atk: 32, dif: 21, mag: 8, res: 11, vel: 10, xp: 50, gold: 26, sk: [['pressa', .35]], weak: 'acqua', drop: ['pozione', .45], guardia: 1, nota: 'Protegge chi gli combatte accanto. È stato caricato per questo.' }),
  perforatrice: E({ name: 'Corradi e la Talpa', spr: 'talpa', big: 1, boss: 1, lv: 9, pv: 1080, atk: 33, dif: 23, mag: 30, res: 19, vel: 12, mov: 3, rng: 2, xp: 380, gold: 0, sk: [['trapano', .4], ['carica1', .3]], weak: 'acqua', nota: 'La macchina segue i calcoli di chi la guida.' }),
});
Object.assign(FIGHTS, {
  lupiT0: { arena: 'neveT', foes: [['lupoT', 6, 2], ['lupoT', 7, 4]], noflee: 1 },
  vallettiT: { arena: 'trenoT', foes: [['vallettoM', 6, 2], ['vallettoM', 6, 4]], noflee: 1 },
  lupiT1: { arena: 'neveT', foes: [['lupoT', 6, 1], ['lupoT', 6, 4], ['civettaT', 8, 3]] },
  lupiT2: { arena: 'neveT', foes: [['civettaT', 7, 1], ['lupoT', 5, 3], ['civettaT', 7, 5]] },
  lupiT3: { arena: 'neveT', foes: [['capobrancoT', 6, 3], ['lupoT', 7, 1], ['lupoT', 7, 5]] },
  operaiT: { arena: 'trenoT', foes: [['operaioM', 5, 2], ['operaioM', 5, 4]], noflee: 1 },
  operaiT2: { arena: 'trenoT', foes: [['operaioM', 5, 1], ['operaioM', 5, 5], ['vallettoM', 7, 3]], noflee: 1 },
  talpaT: { arena: 'bagagliT', foes: [['perforatrice', 7, 3], ['operaioM', 5, 1], ['operaioM', 5, 5]], music: 'boss', noflee: 1, fasi: [
    { at: .7, sfx: 'smash', dice: [['corradi', 'È stata dimensionata per la roccia! Non toccate la leva di sinistra!'], ['berta', 'Quale sinistra?']], buff: 'scudo' },
    { at: .36, sfx: 'quake', dice: [['corradi', 'Il carico... ho sbagliato il carico. No. No, il conto è giusto. Il conto è sempre stato giusto!'], ['emma', 'Dottore, scenda da lì!']], sk: [['crollo', .36], ['trapano', .4], ['carica1', .4]], buff: 'furia', foes: [['operaioM', 8, 3]] }] },
});
Object.assign(DUELS, {
  discesaT: { kind: 'guerra', arena: 'bagagliT', music: 'guerra', tip: 'Il treno scende da solo. Ascolta cosa fa: i suoi rumori dicono di che cosa ha bisogno.', me: ['emma', 'I passeggeri'], foe: ['operaioT', 'La discesa'], foes: ['operaioT', 'operaioT', 'operaioT', 'operaioT'], army: ['berta', 'duilio', 'zoppi', 'isabo', 'agataT', 'pace', 'aurelio', 'tino'], pv: [110, 115], moves: [['Freni a mano', 'contro la spinta'], ['Sabbia', 'contro lo slittamento'], ['Controvapore', 'contro il contraccolpo']], order: [0, 1, 2],
    foeMoves: ['Il contraccolpo', 'La spinta', 'Lo slittamento'], pari: 'Non è quello che serviva, ma un po\' ha aiutato.',
    say: [['I vagoni si tirano indietro, poi arrivano addosso tutti insieme.', 'Uno strappo. Le tazze volano in avanti, poi tornano.', 'I ganci gemono. Prima quello di coda, poi quello dopo.'], ['Il treno prende velocità. I pali passano sempre più fitti.', 'La pendenza aumenta. Si sente nello stomaco.', 'Gli operai a molla premono contro la parete, tutti dalla stessa parte.'], ['Le ruote stridono e girano a vuoto. Sotto c\'è ghiaccio.', '«Non ha presa!» grida Berta.', 'Un fischio lungo dalle rotaie, come un dito bagnato su un bicchiere.']] },
});
