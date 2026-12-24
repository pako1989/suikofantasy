// La Capitana: Holt come compagno, nemici, scontri e duelli di quella storia. ATTENZIONE: contiene la trama.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
import { DUELS } from '../duel.js';
Object.assign(CHARS, {
  holt: { name: 'Holt', full: 'Sergente Holt', role: 'Sergente di Forte Falco', st: { pv: [172, 20.5], pe: [40, 3.4], atk: [25, 3.35], dif: [20, 2.8], mag: [13, 1.7], res: [13, 1.9], vel: [11, .6] }, mov: 3, rng: 1, sk: [['diquino', 1], ['rimprovero', 1], ['gavetta', 10], ['appello', 15]], ris: 'ultimaguardia', bio: 'Trent\'anni di guardie, sempre alla stessa porta. Dice che alla fine le porte si affezionano.' },
});
COMBOS.push(
  { id: 'portaefinestra', pair: ['ilaria', 'holt'], name: 'Porta e Finestra', pow: 3.1, area: 1, delay: 25, d: 'Lui tiene la porta. Lei passa dalla finestra.' },
  { id: 'visitamedica', pair: ['nives', 'holt'], name: 'Visita Obbligatoria', heal: .45, buff: 'scudo', all: 1, d: 'Lei cura tutti. Lui controlla che nessuno scappi.' },
  { id: 'ordinecontrordine', pair: ['ottavia', 'holt'], name: 'Ordine e Contrordine', pow: 2.4, area: 2, slow: 1, delay: 20, d: 'Lei cambia piano tre volte. Lui non si è mosso.' });
// In questo mondo Nives non ha niente da perdonare
COMBOS.find(c => c.id === 'quarantuno').tranne = 'capitana';
Object.assign(SKILLS, {
  diquino: { name: 'Di Qui No', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si pianta in mezzo alla strada: i nemici se la prendono con lui, e lui sopporta meglio.' },
  rimprovero: { name: 'Rimprovero', kind: 'tec', ps: 25, pow: 1.75, range: 1, delay: 22, fx: 'smash', d: 'Un colpo di piatto che fa perdere tempo e voglia.' },
  gavetta: { name: 'Gavetta', kind: 'arte', pe: 16, heal: 5.5, range: 3, target: 'ally', cast: 6, fx: 'heal', d: 'Zuppa calda per un compagno. È la stessa da trent\'anni.' },
  appello: { name: 'Appello', kind: 'tec', ps: 40, target: 'self', area: 4, buff: 'furia', haste: 18, fx: 'buff', d: 'Chiama tutti per cognome. Tutti si sbrigano.' },
  ultimaguardia: { name: 'Ultima Guardia', kind: 'ris', pow: 4.7, range: 2, area: 1, el: 'terra', delay: 40, fx: 'smash', d: 'La porta si chiude. Lui è la porta.' },
  // nemici
  lanciaN: { name: 'Lancia Bassa', kind: 'tec', ps: 0, pow: 1.5, range: 3, dash: 1, fx: 'slash' }, bengala: { name: 'Bengala', kind: 'arte', pe: 0, pow: 1.6, range: 6, area: 1, cast: 13, el: 'fuoco', warn: 1, fx: 'fire' },
  conto2: { name: 'Interessi Composti', kind: 'arte', pe: 0, pow: 1.7, range: 7, area: 1, cast: 13, el: 'terra', warn: 1, slow: 1, fx: 'bolt' }, timbro: { name: 'Timbro', kind: 'tec', ps: 0, pow: 1.5, range: 2, delay: 15, fx: 'smash' },
  rintoccoN: { name: 'Mezzo Rintocco', kind: 'arte', pe: 0, pow: 2, range: 9, area: 2, cast: 22, el: 'tempo', warn: 1, delay: 15, fx: 'time' }, falciaN: { name: 'Mietitura', kind: 'tec', ps: 0, pow: 1.5, range: 2, area: 1, fx: 'slash' },
});
Object.assign(ITEMS, {
  zuppaH: { name: 'Gavetta di Holt', use: 'healall', v: 420, price: 0, d: 'Ripristina 420 PV a tutti. Il segreto è non chiedere.' },
  bottoneH: { name: 'Bottone del Falco', slot: 'acc', mod: { pv: 180, dif: 8 }, price: 0, d: 'PV massimi +180, Difesa +8. Holt ne perde uno per inverno, sempre lo stesso.' },
  lanternaI: { name: 'Lanterna in Più', slot: 'acc', mod: { mag: 14, atk: 14 }, price: 0, d: 'Attacco e Magia +14. Ne avevano fatte quarantadue.' },
  regina: { name: 'Regina di Mollica', slot: 'acc', mod: { mag: 20, vel: 3 }, price: 0, d: 'Magia +20, Velocità +3. Un po\' rosicchiata.' },
});
const E = o => ({ mov: 4, rng: 1, gold: 120, ...o });
Object.assign(ENEMIES, {
  esploraN: E({ name: 'Esploratore di Kharsa', look: 'imperiale', lv: 21, pv: 540, atk: 104, dif: 44, mag: 30, res: 38, vel: 18, rng: 2, xp: 290, sk: [['lanciaN', .35]], weak: 'vento', drop: ['pozione4', .3], carica: 1, nota: 'Più rincorsa prende, più forte colpisce.' }),
  bengalaN: E({ name: 'Segnalatore', look: 'magoimp', lv: 21, pv: 430, atk: 50, dif: 34, mag: 100, res: 48, vel: 16, mov: 3, rng: 4, magA: 1, xp: 300, sk: [['bengala', .45]], weak: 'acqua', drop: ['tisana3', .25] }),
  tiroN: E({ name: 'Balestriere', look: 'balestriere', lv: 21, pv: 440, atk: 102, dif: 38, mag: 30, res: 40, vel: 19, mov: 3, rng: 5, xp: 290, sk: [['tiro', .35]], weak: 'terra', drop: ['pozione4', .25], mira: 1, nota: 'Punta sempre chi ha meno vita.' }),
  capitanoN: E({ name: 'Capitano Dravec', look: 'dravec', boss: 1, lv: 22, pv: 2600, atk: 102, dif: 48, mag: 60, res: 42, vel: 19, rng: 2, xp: 900, gold: 500, sk: [['lanciaN', .4], ['bengala', .3]], weak: 'vento', drop: ['pozione5', 1] }),
  guardiaN: E({ name: 'Carceriere Capo', look: 'carceriere', lv: 22, pv: 640, atk: 104, dif: 52, mag: 30, res: 36, vel: 14, mov: 3, xp: 310, sk: [['fendin', .3]], weak: 'vento', drop: ['pozione4', .3], guardia: 1, nota: 'Protegge chi gli combatte accanto.' }),
  cardoN: E({ name: 'Esattore Cardo', look: 'gabelliere', boss: 1, lv: 23, pv: 3300, atk: 78, dif: 44, mag: 100, res: 50, vel: 18, mov: 3, rng: 4, magA: 1, xp: 1100, gold: 900, sk: [['conto2', .4], ['timbro', .35]], weak: 'fuoco', drop: ['tisana4', 1] }),
  segugioN: E({ name: 'Segugio a Vapore', spr: 'segugio', lv: 22, pv: 520, atk: 106, dif: 42, mag: 40, res: 34, vel: 22, mov: 5, xp: 310, sk: [['morso', .3], ['vapore', .25]], weak: 'acqua', drop: ['grappa', .2], branco: 'segugi', nota: 'Morde più forte se un altro segugio è già addosso al bersaglio.' }),
  corazzaN: E({ name: 'Corazza Imperiale', spr: 'corazza', lv: 23, pv: 860, atk: 108, dif: 62, mag: 40, res: 36, vel: 13, mov: 3, xp: 420, gold: 180, sk: [['stantuffo', .35], ['vapore', .2]], weak: 'acqua', drop: ['pozione5', .25], guardia: 1, nota: 'Fa da scudo ai compagni che le stanno accanto.' }),
  mietitoreN: E({ name: 'Mietitore', spr: 'mietitore', boss: 1, big: 1, lv: 24, pv: 5200, atk: 122, dif: 54, mag: 112, res: 42, vel: 17, mov: 2, rng: 2, xp: 1800, gold: 1200, sk: [['raccolto', .34], ['falciaN', .5]], weak: 'acqua', drop: ['pozione5', 1] }),
  campanaroN: E({ name: 'Il Campanaro', look: 'campanaro', boss: 1, lv: 25, pv: 6800, atk: 124, dif: 56, mag: 118, res: 52, vel: 21, mov: 5, rng: 3, xp: 0, gold: 0, sk: [['rintoccoN', .26], ['ancoraunminuto', .34], ['cordaC', .4]], weak: 'vento' }),
});
Object.assign(FIGHTS, {
  boscoI1: { arena: 'boscoN', foes: [['esploraN', 6, 1], ['esploraN', 6, 4]] }, boscoI2: { arena: 'boscoN', foes: [['esploraN', 5, 2], ['bengalaN', 7, 4]] }, boscoI3: { arena: 'boscoN', foes: [['tiroN', 7, 1], ['tiroN', 7, 5]] },
  dravec: { arena: 'festaI', foes: [['capitanoN', 6, 2], ['esploraN', 5, 4]], music: 'festa', noflee: 1, fasi: [
    { at: .62, sfx: 'no', dice: [['dravec', 'Il bengala! Accendete il bengala!'], ['holt', 'Ragazzo, se lo accendi mi arrabbio.']], foes: [['bengalaN', 7, 3]] },
    { at: .3, dice: [[null, 'Dalla piazza arriva un applauso. Qualcuno ha appena finito di ballare.'], ['ilaria', 'Piano. Li disturbiamo.']], buff: 'furia' }] },
  cellaI1: { arena: 'cella', foes: [['guardiaN', 5, 1], ['guardiaN', 5, 4]] }, cellaI2: { arena: 'cella', foes: [['tiroM', 7, 1], ['guardiaN', 5, 3], ['tiroM', 7, 5]] },
  cardoI: { arena: 'cella', foes: [['cardoN', 7, 2], ['guardiaN', 5, 1], ['guardiaN', 5, 4]], music: 'boss', noflee: 1, fasi: [
    { at: .6, sfx: 'no', dice: [['gabelliere', 'Danni al mobilio! Danni al personale! Straordinario notturno!'], ['ottavia', 'Il notturno comincia fra venti minuti, Cardo. Lo scriva giusto.']], buff: 'furia' },
    { at: .3, dice: [['gabelliere', 'Io qui ho una famiglia da mantenere!'], ['ottavia', 'Ha un gatto. E lo mantiene il gatto.']], foes: [['tiroM', 8, 3]] }] },
  valicoI1: { arena: 'valico', foes: [['esploraN', 5, 1], ['esploraN', 5, 4], ['tiroN', 7, 3]] }, valicoI2: { arena: 'valico', foes: [['corazzaN', 6, 2], ['segugioN', 5, 0], ['segugioN', 5, 5]] },
  mietitoreI: { arena: 'valico', foes: [['mietitoreN', 6, 2]], music: 'mietitore', noflee: 1, fasi: [
    { at: .7, luce: [.75, .5, 1], dice: [['ottavia', 'Gira al contrario! Quando gira al contrario colpisce largo: state lontani fra voi!']], sk: [['raccolto', .48], ['falciaN', .5]] },
    { at: .4, sfx: 'quake', dice: [['ilaria', 'La caldaia è a sinistra. È sempre a sinistra.'], ['nives', '«Sempre»?'], ['ilaria', 'Dopo, dottoressa.']], foes: [['segugioN', 8, 5]], mod: { dif: .85 } }] },
  ponteI1: { arena: 'ponteN', foes: [['esploraN', 5, 1], ['corazzaN', 6, 3], ['tiroN', 7, 5]], music: 'guerra', noflee: 1, fasi: [{ caduti: 2, dice: [['holt', 'Ne arrivano altri. Bene. Cominciavo ad annoiarmi.']], foes: [['segugioN', 8, 1], ['segugioN', 8, 4]] }] },
  ponteI2: { arena: 'ponteN', foes: [['mercenarioN', 5, 1], ['mercenarioN', 5, 4], ['tiroM', 7, 2]], music: 'guerra', noflee: 1, fasi: [{ caduti: 2, dice: [['ottavia', 'Questi sono verdi. Gli altri erano rossi. Ci stanno prendendo in mezzo, e non si sono neanche messi d\'accordo.']], foes: [['bengalaN', 8, 3]] }] },
  campanaroI: { arena: 'ponteN', foes: [['campanaroN', 6, 2]], music: 'campanaro', noflee: 1, until: .2, fasi: [
    { at: .72, sfx: 'bell', dice: [['campanaro', 'La vostra guardia è cambiata, capitana. Il piede sinistro era più indietro, l\'altra volta.'], ['ilaria', 'Non parli del mio piede sinistro.']], buff: 'scudo' },
    { at: .45, sfx: 'bell', dice: [['campanaro', 'Perché insistete? Fra poco non vi farà più male niente.'], ['ilaria', 'A loro. A me sì.']], sk: [['rintoccoN', .4], ['cordaC', .5]], buff: 'furia' }] },
});
Object.assign(ENEMIES, {
  tiroM: E({ name: 'Tiratore della Lega', look: 'tiratore', lv: 22, pv: 450, atk: 102, dif: 38, mag: 30, res: 40, vel: 19, mov: 3, rng: 5, xp: 300, sk: [['tiro', .35]], weak: 'terra', drop: ['pozione4', .3], mira: 1, nota: 'Punta sempre chi ha meno vita.' }),
  mercenarioN: E({ name: 'Mercenario della Lega', look: 'mercenario', lv: 23, pv: 600, atk: 106, dif: 48, mag: 30, res: 40, vel: 18, rng: 2, xp: 320, sk: [['fendin', .35]], weak: 'fuoco', drop: ['pozione4', .3], branco: 'mercenari', nota: 'Colpisce più forte in due contro uno.' }),
});
Object.assign(DUELS, {
  scacchiI: { kind: 'duello', arena: 'cella', music: 'consiglio', tip: 'Ascolta Ottavia: ogni frase tradisce la prossima mossa.', me: ['ilaria', 'Ilaria'], foe: ['ottavia', 'Ottavia'], pv: [100, 95], moves: [['Offensiva', 'supera la Difesa'], ['Difesa', 'smonta il Sacrificio'], ['Sacrificio', 'rompe l\'Offensiva']], order: [0, 1, 2],
    say: [['«Avanti. È lei che mi ha insegnato a non aspettare.»', '«Le prendo il centro. Posso?»', '«Undici mosse. Dieci, se fa freddo.»'], ['«Prego, capitana. Dopo di lei.»', '«Ho una coperta sola e tutta la notte.»', '«Questa casella è comoda. Resto qui.»'], ['«Oh. Guardi. Una torre incustodita.»', '«A undici anni ci sarei cascata.»', '«Certe cose bisogna lasciarle andare. Lo dice sempre lei.»']] },
  sarnI: { kind: 'guerra', arena: 'valico', music: 'guerra', me: ['ilaria', 'Forte Falco'], foe: ['imperiale', 'Terza Lancia'], foes: ['imperiale', 'balestriere', 'magoimp', 'imperiale'], army: ['holt', 'soldato', 'soldatessa', 'soldato', 'soldatessa', 'soldato', 'soldatessa', 'soldato'], pv: [115, 120], moves: [['Carica', 'travolge gli Arcieri'], ['Arcieri', 'colpiscono i Genieri'], ['Genieri', 'fermano la Carica']], order: [0, 1, 2],
    say: [['Sarn sale a cavallo. Non alza la voce: non gli serve.', 'Le lance scendono tutte insieme, come una ringhiera.', 'La neve comincia a tremare prima che si senta il rumore.'], ['«Aspettate che respirino. Poi tirate.»', 'Sul crinale appare una riga scura, diritta, paziente.', 'Il vento cala. Qualcuno, là in fondo, lo stava aspettando.'], ['Odore di carbone. Dei cavi strisciano nella neve.', 'Le prime file si scostano per lasciar passare qualcosa di pesante.', '«Zitti e scavate.» La voce viene da sotto.']] },
  ultimoI: { kind: 'guerra', arena: 'ponteN', music: 'guerra', me: ['ilaria', 'Ponteluce'], foe: ['imperiale', 'Due eserciti'], foes: ['imperiale', 'mercenario', 'balestriere', 'tiratore'], army: ['holt', 'soldato', 'minatore', 'soldatessa', 'contadino', 'oste', 'soldato', 'fabbro'], pv: [120, 135], moves: [['Carica', 'travolge gli Arcieri'], ['Arcieri', 'colpiscono i Guastatori'], ['Trappole', 'fermano la Carica']], order: [0, 1, 2],
    say: [['Due tamburi diversi, uno rosso e uno verde. Per una volta vanno a tempo.', '«Il ponte! Chi prende il ponte prende tutto!»', 'I cavalli scivolano sul ghiaccio e corrono lo stesso.'], ['Sul mulino si affacciano delle balestre.', 'Un ordine sussurrato in due accenti diversi. Poi silenzio.', 'Le prime file si inginocchiano. Dietro, qualcuno prende la mira.'], ['Sotto le assi del ponte qualcosa gratta.', 'Odore di olio, portato dal fiume.', 'Una barca senza remi si avvicina ai piloni. Troppo piano.']] },
  lezioneI: { kind: 'duello', dolce: 1, arena: 'forteP', music: 'legame', tip: 'Ha sei anni e una spada di legno. Guarda cosa fa con i piedi.', me: ['ilaria', 'Ilaria'], foe: ['arenS', 'Aren'], pv: [100, 70], moves: [['Avanti', 'sorprende chi resta fermo'], ['Fermo', 'ferma chi saltella'], ['Saltello', 'scavalca chi avanza']], order: [0, 1, 2],
    say: [['Prende la rincorsa. Una rincorsa lunghissima.', '«Arrivo!» Lo dice sempre, prima di arrivare.', 'Stringe la spada con tutte e due le mani e abbassa la testa.'], ['Si pianta a gambe larghe. Trema tutto per lo sforzo di non muoversi.', '«Sono un muro.»', 'Trattiene il fiato. I muri non respirano.'], ['Piega le ginocchia. Guarda una farfalla. Guarda te.', '«Uno, due...» Il tre non lo sa ancora.', 'La sciarpa gli finisce sotto i piedi. Lui la scavalca, molto fiero.']] },
});
