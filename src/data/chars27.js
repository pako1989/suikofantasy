// Un coperto in più: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  tessaCu: { name: 'Tessa', full: 'Tessa Moriglio', role: 'Cuoca, licenziata tre volte', st: { pv: [124, 15], pe: [70, 6], atk: [22, 3], dif: [14, 2], mag: [18, 2.4], res: [15, 2], vel: [14, .8] }, mov: 4, rng: 1, sk: [['mattareCu', 1], ['brodoCu', 1], ['pepeCu', 5], ['fiammaCu', 8]], ris: 'servizioCu', bio: 'Capisce che cosa vuoi mangiare prima che tu apra il menù. È un dono. Tre padroni su tre l\'hanno chiamato in un altro modo.' },
  corradoCu: { name: 'Corrado', full: 'Corrado Ferla', role: 'Cacciatore del passo', st: { pv: [150, 18], pe: [48, 4], atk: [25, 3.4], dif: [16, 2.3], mag: [10, 1.4], res: [13, 1.8], vel: [13, .8] }, mov: 4, rng: 2, sk: [['roncolaCu', 1], ['trappolaCu', 1], ['battutaCu', 5]], ris: 'fiutoCu', bio: 'Mangia sempre come se fosse l\'ultima volta. Dà la caccia a una bestia che non ha mai visto, e la mattina ha le scarpe piene di fango.' },
  tappoCu: { name: 'Tappo', full: 'Tappo, e basta', role: 'Cameriere, solo di notte', st: { pv: [110, 14], pe: [56, 5], atk: [21, 2.9], dif: [13, 1.8], mag: [15, 2], res: [14, 1.9], vel: [19, 1] }, mov: 5, rng: 1, sk: [['piattiCu', 1], ['caviglieCu', 1], ['avanziCu', 5]], ris: 'tovagliaCu', bio: 'Dodici anni, forse. Compare a mezzanotte, sparisce all\'alba, e del pane non butta mai via niente. Ha una mano fasciata.' },
});
COMBOS.push(
  { id: 'spiedoCu', pair: ['tessaCu', 'corradoCu'], name: 'Dal Bosco al Piatto', pow: 3, area: 0, el: 'fuoco', delay: 18, d: 'Lui lo prende, lei lo cuoce. L\'ordine è importante.' },
  { id: 'comandaCu', pair: ['tessaCu', 'tappoCu'], name: 'Comanda Doppia', healPct: .45, buff: 'scudo', target: 'allies', d: 'Due piatti per braccio, e nessuno resta senza. Cura e protegge tutto il gruppo.' },
  { id: 'tavolataCu', pair: ['corradoCu', 'tappoCu'], name: 'Sotto il Tavolo', pow: 2.7, area: 1, el: 'terra', delay: 20, d: 'Uno rovescia la tavola, l\'altro era già sotto. Colpisce un\'area.' });
Object.assign(SKILLS, {
  mattareCu: { name: 'Mattarello', kind: 'tec', ps: 16, pow: 1.55, range: 1, delay: 14, fx: 'smash', d: 'Di faggio, sessanta centimetri. Fa perdere tempo al bersaglio.' },
  brodoCu: { name: 'Brodo', kind: 'arte', pe: 11, heal: 1.8, range: 4, target: 'ally', cast: 4, fx: 'heal', d: 'Non chiede che cos\'hai. Te lo mette davanti. Cura un compagno.' },
  pepeCu: { name: 'Pepe negli Occhi', kind: 'tec', ps: 28, pow: 1.35, range: 3, area: 1, slow: 1, fx: 'shot', d: 'Macinato grosso. Colpisce un\'area e rallenta.' },
  fiammaCu: { name: 'Fiamma Alta', kind: 'arte', pe: 16, pow: 1.75, range: 4, area: 1, el: 'fuoco', cast: 7, fx: 'fire', d: 'Un goccio d\'aceto nella padella rovente. Le sopracciglia ricrescono.' },
  servizioCu: { name: 'Servizio Completo', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'furia', fx: 'heal', d: 'Antipasto, primo, secondo. Nessuno si alza finché non ha finito. Cura tutti e rialza chi è a terra.' },
  roncolaCu: { name: 'Roncola', kind: 'tec', ps: 18, pow: 1.65, range: 1, delay: 8, fx: 'slash', d: 'Per i rami. Quasi sempre.' },
  trappolaCu: { name: 'Laccio', kind: 'tec', ps: 20, pow: 1.3, range: 4, slow: 1, el: 'terra', fx: 'quake', d: 'Un nodo che stringe da solo. Colpisce da lontano e rallenta.' },
  battutaCu: { name: 'Battuta', kind: 'tec', ps: 30, pow: 1.5, range: 4, area: 1, fx: 'shot', d: 'Batte i cespugli, e quello che esce esce. Colpisce un\'area.' },
  fiutoCu: { name: 'Fiuto', kind: 'ris', pow: 3.7, range: 4, area: 1, el: 'terra', delay: 22, fx: 'smash', d: 'Chiude gli occhi. Non sbaglia mai, e non sa perché. Colpisce un\'area.' },
  piattiCu: { name: 'Piatti Volanti', kind: 'tec', ps: 18, pow: 1.4, range: 4, fx: 'shot', d: 'Quelli sbeccati. Quelli buoni li conta la zia.' },
  caviglieCu: { name: 'Alle Caviglie', kind: 'tec', ps: 20, pow: 1.5, range: 1, delay: 16, fx: 'slash', d: 'Morde. Non è elegante, ma ha dei denti notevoli. Fa perdere tempo.' },
  avanziCu: { name: 'Avanzi', kind: 'arte', pe: 14, heal: 1.4, range: 5, area: 1, target: 'ally', cast: 6, fx: 'heal', d: 'Dalle tasche del grembiule. Meglio non chiedere da quando. Cura i compagni in un\'area.' },
  tovagliaCu: { name: 'Via la Tovaglia', kind: 'ris', target: 'foes', pow: 2.4, el: 'vento', delay: 18, fx: 'wind', d: 'La tira via in un colpo solo. I bicchieri restano. I nemici no. Colpisce tutti.' },
  // nemici
  pungeCu: { name: 'Pungiglione', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 8, fx: 'slash' }, sporeCu: { name: 'Spore', kind: 'arte', pe: 0, pow: 1.35, range: 5, area: 1, cast: 9, warn: 1, el: 'terra', slow: 1, fx: 'poison' },
  addentaCu: { name: 'Addentare', kind: 'tec', ps: 0, pow: 1.45, range: 1, delay: 10, fx: 'slash' }, unghieCu: { name: 'Unghie', kind: 'tec', ps: 0, pow: 1.6, range: 2, delay: 12, fx: 'slash' }, ululaCu: { name: 'Stomaco Vuoto', kind: 'arte', pe: 0, pow: 1.45, range: 8, area: 1, cast: 11, warn: 1, el: 'vento', fx: 'wind' },
  ingoiaCu: { name: 'Ingoiare', kind: 'arte', pe: 0, pow: 1.5, range: 8, area: 1, cast: 11, warn: 1, el: 'acqua', fx: 'quake' }, forchettaCu: { name: 'Quaranta Forchette', kind: 'tec', ps: 0, pow: 1.55, range: 3, delay: 12, fx: 'smash' }, tuttoCu: { name: 'Ancora', kind: 'arte', pe: 0, pow: 1.75, range: 9, area: 2, cast: 17, warn: 1, el: 'terra', delay: 8, fx: 'quake' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  vespaCu: E({ name: 'Vespa Golosa', spr: 'vespaCu', fly: 1, lv: 8, pv: 112, atk: 36, dif: 13, mag: 14, res: 14, vel: 19, mov: 5, xp: 62, gold: 4, sk: [['pungeCu', .35]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Non fa miele. Ha solo opinioni su quello degli altri.' }),
  fungoCu: E({ name: 'Porcino Offeso', spr: 'fungo', lv: 8, pv: 156, atk: 35, dif: 20, mag: 28, res: 18, vel: 9, mov: 3, xp: 68, gold: 6, sk: [['sporeCu', .35]], weak: 'fuoco', drop: ['tisana', .35], nota: 'Era lì da prima di te, e nessuno gli ha chiesto permesso.' }),
  famettaCu: E({ name: 'Fametta', spr: 'famettaCu', lv: 8, pv: 138, atk: 39, dif: 16, mag: 22, res: 16, vel: 15, mov: 4, xp: 74, gold: 0, sk: [['addentaCu', .35]], weak: 'fuoco', nota: 'Una voglia piccola, di quelle che passano da sole. Questa non è passata.' }),
  bestiaCu: E({ name: 'La Bestia del Passo', spr: 'bestiaCu', big: 1, boss: 1, gd: 6, lv: 10, pv: 1500, atk: 50, dif: 24, mag: 42, res: 20, vel: 15, rng: 2, xp: 420, gold: 0, sk: [['unghieCu', .35], ['ululaCu', .25]], weak: 'fuoco', nota: 'Si è pulita le zampe sullo zerbino, prima di entrare.' }),
  fameCu: E({ name: 'La Fame', spr: 'fameCu', big: 1, boss: 1, gd: 7, lv: 12, pv: 2250, atk: 54, dif: 26, mag: 50, res: 24, vel: 14, rng: 2, xp: 700, gold: 0, sk: [['ingoiaCu', .3], ['forchettaCu', .3]], weak: 'fuoco', nota: 'Quarant\'anni di cose non dette, seduti alla stessa tavola.' }),
});
Object.assign(FIGHTS, {
  vespeCu: { arena: 'radCu', foes: [['vespaCu', 6, 1], ['vespaCu', 7, 3], ['vespaCu', 6, 5]], noflee: 1, clemente: .8 },
  funghiCu: { arena: 'radCu', foes: [['fungoCu', 6, 1], ['fungoCu', 6, 4]], noflee: 1 },
  famiCu: { arena: 'salaCu', lieve: .85, foes: [['famettaCu', 6, 1], ['famettaCu', 7, 4]], noflee: 1, music: 'brina', meta: { k: 'proteggi', titolo: 'Proteggi il cliente', chi: 'learcoCu', nome: 'La Civetta', spr: 'civettaCu', x: 0, y: 1, pv: .8, perso: 'La Civetta è volata via dalla finestra. Senza cena.', spiega: 'Le Famette vogliono il cliente, e <b>non deve cadere</b>. Chi si difende accanto a lui lo ripara. Le cure funzionano anche su di lui.' } },
  bestiaCu: { arena: 'salaCu', clemente: 1.02, foes: [['bestiaCu', 6, 3]], noflee: 1, until: .35, music: 'boss', fasi: [{ at: .7, sfx: 'quake', dice: [['tappoCu', 'Tessa! Sta piangendo! Le bestie non piangono!'], ['tessaCu', 'Le bestie no.']] }] },
  fameCu: { arena: 'salaCu', clemente: .98, foes: [['fameCu', 6, 3]], noflee: 1, music: 'boss', fasi: [
    { at: .62, sfx: 'quake', dice: [['corradoCu', 'Più la colpisco e più ha fame.'], ['tessaCu', 'Allora insisti. Prima o poi si siede.']], foes: [['famettaCu', 4, 1]] },
    { at: .3, sfx: 'quake', dice: [['tappoCu', 'Sta chiedendo il bis!'], ['tessaCu', 'Il bis si chiede *per favore*.']], sk: [['tuttoCu', .3], ['ingoiaCu', .25], ['forchettaCu', .25]] }] },
});
