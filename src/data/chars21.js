// Consegnare a mezzanotte: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  ragazzaX: { name: 'Vinca', full: 'Vinca Lodi', role: 'Corriera', st: { pv: [138, 16], pe: [54, 5], atk: [25, 3.3], dif: [13, 1.9], mag: [14, 1.8], res: [13, 1.9], vel: [17, 1.1] }, mov: 5, rng: 1, sk: [['volantinoGi', 1], ['fragileGi', 1], ['picchiataGi', 6]], ris: 'espressaGi', bio: 'Consegna posta con un aliante che ha riparato più volte di quante lo abbia pagato. Non si ferma mai a bere niente. È una regola.' },
  cuocoX: { name: 'Samuele', full: 'Samuele Branca', role: 'Cuoco', st: { pv: [170, 21], pe: [58, 5], atk: [26, 3.5], dif: [18, 2.5], mag: [16, 2], res: [14, 2], vel: [9, .6] }, mov: 3, rng: 1, sk: [['mestoloGi', 1], ['brodoGi', 1], ['coperchioGi', 6]], ris: 'pranzoGi', bio: 'Cucina per quattro anche quando sono in tre. Parla poco, e di solito di cipolle.' },
  attriceX: { name: 'Leonora', full: 'Leonora Falier', role: 'Attrice', st: { pv: [122, 14], pe: [74, 7], atk: [21, 2.8], dif: [12, 1.7], mag: [22, 2.9], res: [17, 2.2], vel: [14, .9] }, mov: 4, rng: 3, sk: [['battutaGi', 1], ['applausoGi', 1], ['svenireGi', 6]], ris: 'quintoGi', bio: 'Ha recitato in tutti i teatri importanti e in uno che non lo era. Quando mente alza la voce. Quando dice la verità, pure.' },
  orologiaiaX: { name: 'Zenobia', full: 'Zenobia Perno', role: 'Orologiaia', st: { pv: [118, 14], pe: [78, 7], atk: [20, 2.7], dif: [13, 1.8], mag: [23, 3], res: [15, 2], vel: [13, .8] }, mov: 3, rng: 4, sk: [['mollaGi', 1], ['ritardoGi', 1], ['caricaGi', 6]], ris: 'puntualeGi', bio: 'Ripara orologi e non sopporta chi arriva in anticipo. Dice quasi sempre la verità, al secondo.' },
});
COMBOS.push(
  { id: 'cucinaGi', pair: ['cuocoX', 'ragazzaX'], name: 'Piatto da Asporto', pow: 2.7, area: 1, el: 'fuoco', delay: 15, d: 'Lui cucina. Lei consegna, dall\'alto, bollente. Colpisce un\'area.' },
  { id: 'scenaGi', pair: ['attriceX', 'orologiaiaX'], name: 'Tempi Comici', pow: 2.8, area: 1, el: 'tempo', d: 'Una fa la pausa. L\'altra la misura. Colpisce un\'area.' },
  { id: 'cenaGi', pair: ['cuocoX', 'attriceX'], name: 'Bis', heal: .4, buff: 'scudo', all: 1, d: 'Lui riempie i piatti, lei racconta. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  volantinoGi: { name: 'Posta in Faccia', kind: 'tec', ps: 18, pow: 1.5, range: 4, delay: 10, fx: 'shot', d: 'Un pacco, lanciato come si deve. Fa perdere tempo al bersaglio.' },
  fragileGi: { name: 'Fragile', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'C\'è scritto sul cartello che si è attaccata alla schiena. Nessuno lo legge mai. I nemici se la prendono con lei.' },
  picchiataGi: { name: 'Atterraggio', kind: 'tec', ps: 34, pow: 1.9, range: 3, area: 1, dash: 1, delay: 12, fx: 'smash', d: 'Come tutti i suoi atterraggi. Colpisce un\'area.' },
  espressaGi: { name: 'Consegna Espressa', kind: 'ris', pow: 3.7, range: 5, area: 1, delay: 25, fx: 'smash', d: 'Dall\'alto, a tutta velocità, con ricevuta di ritorno.' },
  mestoloGi: { name: 'Mestolata', kind: 'tec', ps: 20, pow: 1.75, range: 1, delay: 18, fx: 'smash', d: 'Un mestolo di ghisa. Era di sua nonna, ed era così anche lei.' },
  brodoGi: { name: 'Brodo', kind: 'arte', pe: 11, heal: 2.1, range: 4, target: 'ally', cast: 6, fx: 'heal', d: 'Non chiede che cos\'hai. Ti mette davanti una scodella. Cura un compagno.' },
  coperchioGi: { name: 'Coperchio', kind: 'tec', ps: 30, target: 'ally', range: 3, area: 1, buff: 'scudo', fx: 'buff', d: 'Il coperchio grande, quello delle feste. Protegge i compagni in un\'area.' },
  pranzoGi: { name: 'Pranzo della Domenica', kind: 'ris', target: 'allies', healPct: .6, revive: 1, buff: 'scudo', fx: 'heal', d: 'Ce n\'è per tutti, e poi ancora. Cura e rialza chi è a terra.' },
  battutaGi: { name: 'Battuta d\'Entrata', kind: 'arte', pe: 11, pow: 1.6, range: 5, el: 'fuoco', cast: 5, fx: 'fire', d: 'La dice come se la sala fosse piena. Brucia.' },
  applausoGi: { name: 'Applausi', kind: 'arte', pe: 13, target: 'ally', range: 4, area: 1, buff: 'furia', fx: 'buff', d: 'Batte le mani per prima, e di solito basta. Aumenta l\'attacco in un\'area.' },
  svenireGi: { name: 'Svenimento', kind: 'arte', pe: 20, pow: 1.6, range: 5, area: 1, slow: 1, el: 'tempo', cast: 9, fx: 'bolt', d: 'Tre secondi e mezzo per arrivare a terra. I nemici restano a guardare. Colpisce e rallenta un\'area.' },
  quintoGi: { name: 'Quinto Atto', kind: 'ris', target: 'foes', pow: 2.5, el: 'fuoco', delay: 18, fx: 'fire', d: 'Quello in cui non si salva nessuno. Colpisce tutti i nemici.' },
  mollaGi: { name: 'Sabbia negli Ingranaggi', kind: 'arte', pe: 10, pow: 1.55, range: 5, el: 'terra', cast: 5, fx: 'shot', d: 'La cosa che un orologiaio non farebbe mai. Le piace moltissimo.' },
  ritardoGi: { name: 'Ritardo', kind: 'arte', pe: 13, pow: 1.2, range: 5, slow: 1, delay: 16, el: 'tempo', cast: 4, fx: 'bolt', d: 'Toglie dei secondi al bersaglio, e se li mette in tasca. Lo rallenta.' },
  caricaGi: { name: 'Dodici Giri', kind: 'arte', pe: 22, heal: 1.7, range: 5, area: 2, target: 'ally', cast: 12, fx: 'heal', d: 'Tutti hanno una molla, da qualche parte. Cura i compagni in un\'area.' },
  puntualeGi: { name: 'In Punto', kind: 'ris', target: 'foes', pow: 2.4, el: 'tempo', delay: 24, fx: 'bolt', d: 'Tutti gli orologi della casa suonano la stessa ora. Colpisce tutti i nemici.' },
  // nemici
  vassoioGi: { name: 'Vassoio', kind: 'tec', ps: 0, pow: 1.3, range: 3, delay: 8, fx: 'shot' }, prontoGi: { name: 'Il Signore Desidera', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 6, fx: 'slash' },
  ramazzaGi: { name: 'Ramazza', kind: 'tec', ps: 0, pow: 1.35, range: 1, delay: 10, slow: 1, fx: 'smash' }, polvereGi: { name: 'Polverone', kind: 'arte', pe: 0, pow: 1.25, range: 5, cast: 7, el: 'vento', fx: 'bolt' },
  quartiGi: { name: 'I Quarti d\'Ora', kind: 'arte', pe: 0, pow: 1.5, range: 8, area: 1, cast: 13, warn: 1, el: 'tempo', fx: 'bolt' }, pesiGi: { name: 'Pesi e Catene', kind: 'tec', ps: 0, pow: 1.55, range: 3, delay: 14, fx: 'smash' },
  dodiciGi: { name: 'I Dodici Colpi', kind: 'arte', pe: 0, pow: 1.8, range: 9, area: 2, cast: 18, warn: 1, el: 'tempo', delay: 8, fx: 'smash' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  vallettoGi: E({ name: 'Valletto', spr: 'vallettoGi', lv: 4, pv: 130, atk: 38, dif: 13, mag: 25, res: 10, vel: 13, xp: 55, gold: 0, sk: [['vassoioGi', .3], ['prontoGi', .25]], weak: 'terra', drop: ['pozione', .45], nota: 'Va a molla. Senza nessuno che gli dica basta, serve. Serve chiunque, con qualunque cosa.' }),
  spazzinoGi: E({ name: 'Spazzino', spr: 'spazzinoGi', lv: 5, pv: 190, atk: 46, dif: 17, mag: 35, res: 11, vel: 11, xp: 75, gold: 0, sk: [['ramazzaGi', .3], ['polvereGi', .25]], weak: 'terra', drop: ['tisana', .45], nota: 'Butta via tutto quello che sta fermo. Non fa distinzioni.' }),
  mezzanotteGi: E({ name: 'La Mezzanotte', spr: 'mezzanotteGi', boss: 1, lv: 9, pv: 1700, atk: 80, dif: 23, mag: 64, res: 20, vel: 13, xp: 340, gold: 0, sk: [['quartiGi', .3], ['pesiGi', .28]], weak: 'terra', nota: 'La grande pendola della villa. Ha segnato ogni ora di questa casa, e non è stata ringraziata per nessuna.' }),
});
Object.assign(FIGHTS, {
  vallettiGi: { arena: 'atrioGi', foes: [['vallettoGi', 6, 1], ['vallettoGi', 7, 3], ['vallettoGi', 6, 5]], noflee: 1 },
  spazziniGi: { arena: 'studioGi', foes: [['spazzinoGi', 6, 1], ['spazzinoGi', 6, 5], ['spazzinoGi', 7, 3]], noflee: 1, music: 'lama', meta: { k: 'proteggi', titolo: 'Proteggi il Maestro', chi: 'maestroGi', nome: 'Il Maestro', x: 0, y: 1, pv: .8, perso: 'Gli spazzini hanno portato via il Maestro.', spiega: 'Gli spazzini buttano via tutto quello che è fermo. Il Maestro è fermo, e <b>non deve finire nel secchio</b>. Chi si difende accanto a lui lo ripara.' } },
  serraGi: { arena: 'serraGi', foes: [['spazzinoGi', 6, 2], ['vallettoGi', 7, 4], ['vallettoGi', 7, 0]], noflee: 1 },
  mezzanotteGi: { arena: 'studioGi', lieve: .89, clemente: .93, foes: [['mezzanotteGi', 6, 3]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'bell', dice: [['orologiaiaX', 'Sta contando. Sono i quarti.'], ['ragazzaX', 'E quando ha finito di contare?'], ['orologiaiaX', 'Di solito qui si va a letto.']], foes: [['vallettoGi', 8, 1]] },
    { at: .33, sfx: 'quake', dice: [['cuocoX', 'Dodici. Adesso ne batte dodici.'], ['attriceX', 'Finalmente qualcuno che sa fare un finale.']], sk: [['dodiciGi', .3], ['quartiGi', .25], ['pesiGi', .25]] }] },
});
