// Il primo rintocco: compagni, nemici, scontri e duelli. ATTENZIONE: contiene la trama.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
import { DUELS } from '../duel.js';
import { COMBO } from '../coreo.js';
import '../coreo9.js';
// Gli anni passano: chi comincia la storia da giovane la finisce da adulto, con le stesse capacità
export const ADULTI = { arenG: 'arenP', nivesU: 'nivesP', brandoU: 'brandoP', ioneT: 'ioneP' };
Object.assign(CHARS, {
  arenG: { name: 'Aren', full: 'Aren Solvane', role: 'Aggiusta campane', st: { pv: [126, 15], pe: [66, 6], atk: [23, 3.1], dif: [14, 2], mag: [16, 2.2], res: [14, 1.9], vel: [14, .8] }, mov: 4, rng: 1, sk: [['colpochiave', 1], ['registrare', 1], ['diapason', 3], ['controtempo', 6]], ris: 'ancoraminuto', bio: 'Gira i paesi con una borsa di attrezzi. Le campane, dice, sono persone che sanno dire una cosa sola.' },
  nivesU: { ...CHARS.nives, name: 'Nives', full: 'Nives Kosel', role: 'Aiutante del medico', bio: 'Il medico del paese è partito. Lei è rimasta con la borsa e con le forbici. I capelli li ha tagliati da sola.' },
  brandoU: { ...CHARS.brando, name: 'Brando', full: 'Brando Tarsk', role: 'Guardia a ore', bio: 'Si fa pagare a ore. Conta anche quelle in cui dorme.' },
  ioneT: { name: 'Ione', full: 'Ione', role: 'Appena arrivata', st: { pv: [96, 11], pe: [104, 9], atk: [12, 1.5], dif: [10, 1.5], mag: [24, 3.3], res: [19, 2.4], vel: [13, .7] }, mov: 3, rng: 3, magA: 1, sk: [['filobianco', 1], ['rammendoI', 1], ['nodo', 1], ['copertaI', 6]], ris: 'settenote', bio: 'Vuole sapere tutto. Comincia dai cucchiai.' },
});
CHARS.arenP = { ...CHARS.arenG, role: 'Aggiusta campane, papà', bio: 'Dodici anni nella stessa casa. Dice sempre «ancora un minuto».' };
CHARS.nivesP = { ...CHARS.nivesU, role: 'Medica di Ponteluce', bio: 'Adesso è lei il medico del paese. I capelli continua a tagliarseli da sola.' };
CHARS.brandoP = { ...CHARS.brandoU, role: 'Cuoco, a ore', bio: 'Doveva fermarsi una settimana. Lo stufato, dice, non era ancora pronto.' };
CHARS.ioneP = { ...CHARS.ioneT, role: 'Mamma, sarta, fornaia', bio: 'I cucchiai li ha finiti. Adesso conta le mattine.' };
const NUOVE = [
  { id: 'consultoU', pair: ['arenG', 'nivesU'], name: 'Seconda Opinione', pow: 2.7, area: 0, healPair: .2, d: 'Lui dice dove fa male. Lei controlla.' },
  { id: 'incudineU', pair: ['arenG', 'brandoU'], name: 'Incudine', pow: 2.9, area: 0, delay: 24, d: 'Uno tiene fermo, l\'altro batte. Poi si danno il cambio.' },
  { id: 'accordoU', pair: ['arenG', 'ioneT'], name: 'Accordo', pow: 2.5, area: 1, slow: 1, el: 'luce', d: 'Lui dà la nota. Lei la tesse.' },
  { id: 'pagaU', pair: ['nivesU', 'brandoU'], name: 'Straordinario', heal: .35, buff: 'furia', all: 1, d: 'Lei cura, lui segna le ore. Tutti ne escono più arrabbiati.' },
  { id: 'cucitoU', pair: ['nivesU', 'ioneT'], name: 'Doppia Cucitura', heal: .45, buff: 'scudo', all: 1, d: 'Una sa dove passa l\'ago. L\'altra è il filo.' },
  { id: 'dondoloU', pair: ['brandoU', 'ioneT'], name: 'Altalena', pow: 2.7, area: 1, el: 'terra', d: 'Lei annoda, lui lancia. L\'idea era venuta a una bambina.' },
];
COMBOS.push(...NUOVE, ...NUOVE.map(c => ({ ...c, id: c.id + 'P', pair: c.pair.map(k => ADULTI[k]) })));
for (const c of NUOVE) COMBO[c.id + 'P'] = COMBO[c.id];
Object.assign(SKILLS, {
  colpochiave: { name: 'Colpo di Chiave', kind: 'tec', ps: 20, pow: 1.6, range: 1, delay: 14, fx: 'smash', d: 'Una chiave da campanaro pesa quattro chili. Il bersaglio perde tempo.' },
  registrare: { name: 'Registrare', kind: 'arte', pe: 13, range: 5, area: 1, target: 'ally', haste: 20, cast: 4, fx: 'buff', d: 'Un quarto di giro alla vite giusta. I compagni in un\'area agiscono prima.' },
  diapason: { name: 'Diapason', kind: 'arte', pe: 12, pow: 1.45, range: 5, area: 1, slow: 1, cast: 7, fx: 'time', d: 'Una nota pulita. Chi è stonato la sente nei denti. Rallenta.' },
  controtempo: { name: 'Controtempo', kind: 'tec', ps: 35, pow: 2.2, range: 1, delay: 22, fx: 'crit', d: 'Colpisce nel momento in cui nessuno lo aspetta, nemmeno lui.' },
  ancoraminuto: { name: 'Ancora un Minuto', kind: 'ris', target: 'allies', healPct: .6, revive: 1, haste: 14, fx: 'heal', d: 'Rimette tutti dove stavano un minuto prima. Cura e rialza i compagni.' },
  filobianco: { name: 'Filo Bianco', kind: 'arte', pe: 11, pow: 1.5, range: 5, area: 1, el: 'luce', cast: 7, fx: 'bell', d: 'Le esce dalle dita. Lei dice scusa ogni volta. Colpisce un\'area.' },
  rammendoI: { name: 'Rammendo', kind: 'arte', pe: 11, heal: 2.2, range: 5, target: 'ally', cast: 6, fx: 'heal', d: 'Ricuce. Il punto si vede ancora, ma tiene. Cura un compagno.' },
  nodo: { name: 'Nodo', kind: 'arte', pe: 11, pow: 1.4, range: 5, slow: 1, delay: 18, cast: 5, fx: 'time', d: 'Non sa ancora scioglierlo. In battaglia è un pregio. Rallenta un nemico.' },
  copertaI: { name: 'Coperta', kind: 'arte', pe: 16, range: 5, area: 2, target: 'ally', buff: 'scudo', heal: .9, cast: 7, fx: 'buff', d: 'Troppo grande per uno solo. Protegge e scalda i compagni in un\'area.' },
  settenote: { name: 'Sette Note', kind: 'ris', target: 'foes', pow: 2.5, slow: 1, el: 'luce', fx: 'bell', d: 'Tre su, due giù. Le ultime due solo per chi sa ascoltare. Colpisce tutti i nemici.' },
  // nemici
  puntaU: { name: 'Punta', kind: 'tec', ps: 0, pow: 1.35, range: 2, fx: 'slash' }, spolataU: { name: 'Passata', kind: 'tec', ps: 0, pow: 1.35, range: 1, fx: 'slash' }, morsoU: { name: 'Morso', kind: 'tec', ps: 0, pow: 1.35, range: 1, fx: 'slash' },
  richiamoU: { name: 'Torna Dentro', kind: 'arte', pe: 0, pow: 1.7, range: 8, area: 1, cast: 13, warn: 1, el: 'luce', fx: 'bell' }, passoU: { name: 'Passo del Custode', kind: 'tec', ps: 0, pow: 1.55, range: 2, delay: 10, fx: 'smash' }, chiusuraU: { name: 'Chiusura', kind: 'arte', pe: 0, pow: 2, range: 9, area: 2, cast: 19, warn: 1, el: 'luce', slow: 1, fx: 'time' },
  dardoU: { name: 'Dardo', kind: 'tec', ps: 0, pow: 1.35, range: 6, fx: 'bolt' }, caricaR: { name: 'Per il Rosso!', kind: 'tec', ps: 0, pow: 1.6, range: 2, area: 1, fx: 'smash' }, caricaV: { name: 'Per il Verde!', kind: 'tec', ps: 0, pow: 1.6, range: 2, delay: 14, fx: 'crit' }, olioU: { name: 'Olio e Fiaccole', kind: 'arte', pe: 0, pow: 1.85, range: 9, area: 1, cast: 14, warn: 1, el: 'fuoco', fx: 'fire' },
});
Object.assign(ITEMS, {
  grembiuleU: { name: 'Grembiule del Mulino', slot: 'arm', mod: { dif: 6, res: 5, pv: 20 }, price: 0, d: 'Difesa +6, Resistenza +5, PV massimi +20. Infarinato dentro e fuori.' },
  ditaleU: { name: 'Ditale di Ferro', slot: 'acc', mod: { dif: 3, mag: 4 }, price: 0, d: 'Difesa +3, Magia +4. Qualcuno lo ha usato per molto tempo, avanti e indietro.' },
  cucchiaioU: { name: 'Cucchiaio Numero Undici', slot: 'acc', mod: { atk: 4, vel: 2 }, price: 0, d: 'Attacco +4, Velocità +2. Gli altri dieci sono uguali. Lei dice di no.' },
  guantiU: { name: 'Guanti senza un Dito', slot: 'acc', mod: { pv: 40, res: 4 }, price: 0, d: 'PV massimi +40, Resistenza +4. Il dito mancante l\'ha contato, ma dopo.' },
  paneU: { name: 'Pane di Ione', use: 'healall', v: 110, price: 0, d: 'Ripristina 110 PV a tutti. Dall\'anno sesto è anche buono.' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  custodeB: E({ name: 'Custode Bianco', look: 'vuoto', lv: 3, pv: 104, atk: 21, dif: 13, mag: 14, res: 11, vel: 10, rng: 2, xp: 36, gold: 0, sk: [['puntaU', .35]], weak: 'terra', drop: ['pozione', .4], guardia: 1, nota: 'Protegge chi gli sta accanto. Non insegue: riporta al posto.' }),
  spolaU: E({ name: 'Spola', spr: 'spola', fly: 1, lv: 3, pv: 76, atk: 20, dif: 9, mag: 14, res: 11, vel: 15, mov: 5, xp: 28, gold: 0, sk: [['spolataU', .35]], weak: 'vento', drop: ['tisana', .35] }),
  agoU: E({ name: 'Ago', spr: 'ago', lv: 4, pv: 118, atk: 22, dif: 14, mag: 22, res: 11, vel: 11, mov: 3, rng: 3, magA: 1, xp: 38, gold: 0, sk: [['puntaU', .3]], weak: 'terra', drop: ['pozione', .4] }),
  custodeU: E({ name: 'Il Custode della Spola', spr: 'guardiano', big: 1, boss: 1, lv: 6, pv: 780, atk: 28, dif: 18, mag: 25, res: 15, vel: 11, mov: 2, rng: 2, xp: 260, gold: 0, sk: [['passoU', .4], ['richiamoU', .32]], weak: 'terra', nota: 'Colpisce chiunque stia fra lui e la ragazza.' }),
  lupoU: E({ name: 'Lupo del Mulino', spr: 'lupoB', lv: 5, pv: 104, atk: 27, dif: 13, mag: 8, res: 10, vel: 15, mov: 5, xp: 40, gold: 6, sk: [['morsoU', .3]], weak: 'fuoco', drop: ['pozione', .4], branco: 'lupi', nota: 'Morde più forte se un altro lupo è già addosso al bersaglio.' }),
  cervoU: E({ name: 'Vecchio Cervo', spr: 'cervo', lv: 7, pv: 300, atk: 35, dif: 19, mag: 16, res: 15, vel: 12, xp: 90, gold: 0, sk: [['morsoU', .3]], weak: 'fuoco', drop: ['pozione2', .6] }),
  fanteRU: E({ name: 'Fante Rosso', look: 'fanteR', lv: 9, pv: 190, atk: 41, dif: 24, mag: 10, res: 15, vel: 12, rng: 2, xp: 78, gold: 14, sk: [['puntaU', .35]], weak: 'acqua', drop: ['pozione2', .4], nota: 'Ha freddo. Ce l\'hanno tutti.' }),
  fanteVU: E({ name: 'Fante Verde', look: 'fanteV', lv: 9, pv: 190, atk: 41, dif: 24, mag: 10, res: 15, vel: 12, rng: 2, xp: 78, gold: 14, sk: [['puntaU', .35]], weak: 'fuoco', drop: ['pozione2', .4], nota: 'È uguale al fante rosso. L\'hanno arruolato dall\'altra parte del fiume.' }),
  tiroRU: E({ name: 'Balestra Rossa', look: 'tiroR', lv: 9, pv: 142, atk: 43, dif: 18, mag: 10, res: 15, vel: 14, rng: 5, xp: 74, gold: 14, sk: [['dardoU', .35]], weak: 'acqua', drop: ['tisana', .4] }),
  tiroVU: E({ name: 'Balestra Verde', look: 'tiroV', lv: 9, pv: 142, atk: 43, dif: 18, mag: 10, res: 15, vel: 14, rng: 5, xp: 74, gold: 14, sk: [['dardoU', .35]], weak: 'fuoco', drop: ['tisana', .4] }),
  capRU: E({ name: 'Il capitano rosso', look: 'capR', boss: 1, lv: 11, pv: 720, atk: 47, dif: 29, mag: 34, res: 20, vel: 14, mov: 4, rng: 2, xp: 330, gold: 60, sk: [['caricaR', .4], ['olioU', .25]], weak: 'acqua', drop: ['pozione2', 1] }),
  capVU: E({ name: 'Il capitano verde', look: 'capV', lv: 11, pv: 700, atk: 46, dif: 30, mag: 34, res: 20, vel: 13, mov: 4, rng: 2, xp: 330, gold: 60, sk: [['caricaV', .4], ['olioU', .25]], weak: 'fuoco', drop: ['pozione2', 1] }),
});
Object.assign(FIGHTS, {
  torreU1: { arena: 'torreU', foes: [['custodeB', 6, 2], ['spolaU', 7, 4]], noflee: 1 },
  torreU2: { arena: 'torreU', foes: [['custodeB', 6, 3], ['agoU', 8, 2]], noflee: 1 },
  custodeU: { arena: 'telaioU', clemente: .92, foes: [['custodeU', 7, 2], ['spolaU', 6, 0], ['spolaU', 6, 5]], music: 'boss', noflee: 1, fasi: [
    { at: .68, sfx: 'bell', dice: [['vuoto', 'LA SPOLA TORNA. LA SPOLA TORNA SEMPRE.'], ['brandoU', 'Ragazza! Se vuoi restare, dillo adesso, che io sono pagato a ore!'], ['ioneT', '...No. Non voglio.']], buff: 'scudo' },
    { at: .34, sfx: 'quake', dice: [['vuoto', 'FUORI FA FREDDO.'], ['arenG', 'Lo so. Esistono i cappotti.']], sk: [['chiusuraU', .34], ['passoU', .4], ['richiamoU', .3]], buff: 'furia', foes: [['agoU', 8, 4]] }] },
  lupiU1: { arena: 'mulinoU', foes: [['lupoU', 6, 1], ['lupoU', 6, 4]] },
  lupiU2: { arena: 'mulinoU', foes: [['lupoU', 5, 1], ['lupoU', 5, 5], ['lupoU', 7, 3]] },
  cervoU: { arena: 'mulinoU', foes: [['cervoU', 6, 3], ['lupoU', 7, 1], ['lupoU', 7, 5]], noflee: 1 },
  guerraU1: { arena: 'stradaU', foes: [['fanteRU', 7, 1], ['fanteVU', 7, 4], ['tiroRU', 11, 2]], campo: { w: 13, muri: [[5, 1], [5, 4], [8, 0], [8, 5]] }, noflee: 1, meta: { k: 'bandiere', titolo: 'Chiudi la strada', posti: [[4, 2], [8, 3], [11, 1]], spiega: 'Conta la strada, non i soldati. <b>Fermati su una bandiera</b> per prenderla: resta tua anche se te ne vai, finché un nemico non ci torna sopra. Quando sono tutte e tre tue, di qui non passa più nessuno.' } },
  guerraU2: { arena: 'stradaU', foes: [['fanteVU', 7, 1], ['fanteRU', 7, 4], ['tiroVU', 10, 1], ['tiroRU', 10, 4]], campo: { w: 13, muri: [[5, 1], [5, 4], [8, 0], [8, 5]], alto: [[10, 1], [11, 1], [10, 4], [11, 4], [3, 2], [3, 3]] }, noflee: 1 },
  capitaniU: { arena: 'guerraU', lieve: .94, clemente: .9, foes: [['capRU', 6, 1], ['capVU', 6, 5]], music: 'boss', noflee: 1, fasi: [
    { at: .6, sfx: 'smash', dice: [['capR', 'Questo ponte è rosso da quando esiste!'], ['capV', 'Mio nonno lo ha costruito verde!'], ['brandoP', 'È di legno! È MARRONE!']], buff: 'furia' },
    { at: .3, sfx: 'quake', dice: [['ioneP', 'Smettetela. Avete svegliato la bambina.'], ['nivesP', 'Quando ha quel tono, io fossi in voi smetterei.']], foes: [['fanteRU', 8, 2], ['fanteVU', 8, 4]] }] },
});
Object.assign(DUELS, {
  ponteU: { kind: 'guerra', arena: 'guerraU', music: 'guerra', tip: 'Sono due eserciti, e il paese sta in mezzo. Ascolta che cosa preparano.', me: ['arenP', 'Ponteluce'], foe: ['fanteR', 'Il Rosso e il Verde'], foes: ['fanteR', 'fanteV', 'tiroR', 'tiroV'], army: ['brandoP', 'nivesP', 'contadino', 'fabbro', 'minatore', 'donna', 'contadino', 'minatore'], pv: [110, 125], moves: [['Barricate', 'reggono la Cavalleria'], ['Secchi d\'acqua', 'spengono le Fiaccole'], ['Porte chiuse', 'riparano dai Dardi']], order: [0, 1, 2],
    foeMoves: ['I Dardi', 'La Cavalleria', 'Le Fiaccole'], pari: 'Non era la difesa giusta, ma ha tenuto lo stesso.',
    say: [['Corde che si tendono, a destra e a sinistra, nello stesso momento.', '«Mirate alto!» gridano due voci. Dicono la stessa cosa.', 'Una fila si inginocchia dietro il mulino.'], ['La neve trema. Zoccoli.', '«Al passo! ...Al trotto!»', 'I cavalli scendono verso il ponte. Non hanno voglia nemmeno loro.'], ['Odore di olio.', 'Una fila di piccole luci, dietro il fienile di Ugo.', '«Se non è nostro, non sarà di nessuno.»']] },
  primoU: { kind: 'duello', arena: 'vettaU', music: 'duello', tip: 'Ha diciotto anni e dice sempre quello che sta per fare.', me: ['arenP', 'Aren'], foe: ['arenG', 'Aren, diciotto anni'], pv: [100, 105], moves: [['Salire', 'supera chi Aspetta'], ['Aspettare', 'smonta chi Implora'], ['Implorare', 'ferma chi Sale']], order: [0, 1, 2],
    say: [['«Passo prima io. Tu sei stanco.»', '«Tre gradini alla volta. Te lo ricordi?»', '«Ci arrivo io, a quella corda. E la taglio.»'], ['«Posso stare qui tutta la notte. Tu no.»', '«Siediti. Facciamo che ti siedi.»', '«Io le ho chiesto se voleva uscire. Tu che cosa le hai chiesto?»'], ['«Per favore.»', '«C\'è una bambina in fondo alla scala. Voltati. Una volta sola.»', '«Lei ha detto: bada a lei. L\'ho sentito anch\'io.»']] },
});
