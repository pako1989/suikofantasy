// Il colpo di Zaira: la banda, i nemici, gli scontri e i duelli di quella storia. ATTENZIONE: contiene la trama.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
import { DUELS } from '../duel.js';
Object.assign(CHARS, {
  ortensia: { name: 'Ortensia', full: 'Ortensia Balbi', role: 'Suggeritrice', st: { pv: [92, 11], pe: [104, 9], atk: [13, 1.7], dif: [10, 1.5], mag: [22, 3], res: [19, 2.4], vel: [12, .6] }, mov: 3, rng: 4, magA: 1, sk: [['battutaZ', 1], ['suggerimento', 1], ['applauso', 1], ['papera', 5]], ris: 'sipariofinale', bio: 'Quarant\'anni in una buca, a dire a tutti cosa dire. Sa imitare qualunque voce, tranne la sua.' },
  nino: { name: 'Nino', full: 'Nino Passalacqua', role: 'Gondoliere di terraferma', st: { pv: [160, 19], pe: [36, 3], atk: [26, 3.4], dif: [18, 2.4], mag: [8, 1], res: [10, 1.4], vel: [9, .5] }, mov: 3, rng: 2, sk: [['remata', 1], ['barcarola', 1], ['ormeggio', 5]], ris: 'altamarea', bio: 'Rema benissimo. A patto che sotto non ci sia acqua.' },
  pia: { name: 'Pia', full: 'Pia Zolfanelli', role: 'Fuochista', st: { pv: [96, 12], pe: [84, 7], atk: [19, 2.5], dif: [10, 1.5], mag: [24, 3.3], res: [12, 1.6], vel: [14, .7] }, mov: 4, rng: 4, magA: 1, sk: [['castagnola', 1], ['girandola', 1], ['miccia', 5]], ris: 'granfinale', bio: 'Ci sente poco, per via del lavoro. Il lavoro si sente benissimo.' },
  anselmo: { name: 'Anselmo', full: 'Anselmo Quarti', role: 'Contabile onesto', st: { pv: [108, 13], pe: [80, 7], atk: [18, 2.4], dif: [13, 1.9], mag: [19, 2.6], res: [17, 2.2], vel: [13, .6] }, mov: 3, rng: 3, magA: 1, sk: [['partitadoppia', 1], ['moraZ', 1], ['proroga', 5]], ris: 'pareggio', bio: 'Quando dice una bugia gli viene il singhiozzo. In trent\'anni di conti non è mai stato male.' },
});
COMBOS.push(
  { id: 'remoescasso', pair: ['zaira', 'nino'], name: 'Remo e Scasso', pow: 2.9, area: 0, delay: 25, d: 'Lui fa leva. Lei passa dove si è aperto.' },
  { id: 'colpodiscena', pair: ['zaira', 'ortensia'], name: 'Colpo di Scena', pow: 2.4, area: 1, slow: 1, d: 'Una voce alle spalle dice «fermo là». Alle spalle c\'è solo Zaira.' },
  { id: 'scintille', pair: ['zaira', 'pia'], name: 'Scintille', pow: 2.6, area: 1, el: 'fuoco', d: 'Zaira le mette in tasca ai nemici. Pia le accende.' },
  { id: 'contipari', pair: ['zaira', 'anselmo'], name: 'Conti Pari', pow: 2.7, area: 0, healPair: .22, d: 'Lei toglie. Lui divide.' },
  { id: 'spumante', pair: ['nino', 'pia'], name: 'Spumante', pow: 2.5, area: 2, el: 'fuoco', d: 'Una botte, un remo, una miccia. Alla salute.' },
  { id: 'copialettera', pair: ['ortensia', 'anselmo'], name: 'Copia Conforme', heal: .4, buff: 'scudo', all: 1, d: 'Lui scrive, lei legge ad alta voce. Suona tutto ufficiale.' });
Object.assign(SKILLS, {
  battutaZ: { name: 'Battuta Pungente', kind: 'arte', pe: 9, pow: 1.5, range: 5, slow: 1, cast: 7, fx: 'time', d: 'Una frase detta al momento giusto. Il bersaglio ci ripensa per un pezzo, e rallenta.' },
  suggerimento: { name: 'Suggerimento', kind: 'arte', pe: 10, range: 5, target: 'ally', buff: 'furia', haste: 22, cast: 5, fx: 'buff', d: 'Sussurra a un compagno cosa fare: più attacco, e tocca a lui prima.' },
  applauso: { name: 'Applauso', kind: 'arte', pe: 18, heal: 1.7, range: 5, area: 2, target: 'ally', cast: 10, fx: 'heal', d: 'Cura i compagni in un\'area. Anche gli attori scadenti ne hanno bisogno.' },
  papera: { name: 'Papera', kind: 'arte', pe: 16, pow: 1.3, range: 5, area: 1, delay: 20, cast: 8, fx: 'wind', d: 'Fa sbagliare la battuta ai nemici in un\'area, e fa perdere loro tempo.' },
  sipariofinale: { name: 'Sipario', kind: 'ris', target: 'allies', healPct: .55, revive: 1, fx: 'heal', d: 'Lo spettacolo ricomincia: cura tutti e rialza chi è a terra.' },
  remata: { name: 'Remata', kind: 'tec', ps: 25, pow: 1.4, range: 2, area: 1, fx: 'slash', d: 'Un colpo di remo largo quanto un canale.' },
  barcarola: { name: 'Barcarola', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Canta così forte che i nemici vanno da lui per farlo smettere.' },
  ormeggio: { name: 'Ormeggio', kind: 'tec', ps: 35, pow: 1.7, range: 2, delay: 28, slow: 1, fx: 'smash', d: 'Lega il bersaglio a un palo immaginario. Funziona.' },
  altamarea: { name: 'Alta Marea', kind: 'ris', pow: 3.3, range: 4, area: 2, el: 'acqua', delay: 20, fx: 'ice', d: 'Il canale viene a vedere cosa succede. Nino chiude gli occhi.' },
  castagnola: { name: 'Castagnola', kind: 'arte', pe: 11, pow: 1.4, range: 5, area: 1, el: 'fuoco', cast: 9, fx: 'fire', d: 'Un botto in una piccola area. Lei lo trova rilassante.' },
  girandola: { name: 'Girandola', kind: 'arte', pe: 14, pow: 1.75, range: 5, el: 'fuoco', dot: 1, cast: 9, fx: 'fire', d: 'Gira intorno a un nemico finché non gli gira la testa. Scotta.' },
  miccia: { name: 'Miccia Corta', kind: 'tec', ps: 35, pow: 2.1, range: 3, area: 1, el: 'fuoco', mag: 1, delay: 12, fx: 'fire', d: 'Parte subito. È quello il problema delle micce corte.' },
  granfinale: { name: 'Gran Finale', kind: 'ris', target: 'foes', pow: 2.4, el: 'fuoco', dot: 1, fx: 'fire', d: 'Tutto quello che aveva preparato per l\'ultima sera. Colpisce tutti i nemici.' },
  partitadoppia: { name: 'Partita Doppia', kind: 'arte', pe: 11, heal: 2.3, range: 5, target: 'ally', cast: 7, fx: 'heal', d: 'Quello che manca da una parte lo mette dall\'altra. Cura un compagno.' },
  moraZ: { name: 'Interesse di Mora', kind: 'arte', pe: 11, pow: 1.1, range: 5, area: 1, dot: 1, cast: 8, fx: 'poison', d: 'Il danno cresce ogni turno. L\'ha imparato da gente cattiva.' },
  proroga: { name: 'Proroga', kind: 'arte', pe: 13, range: 5, area: 1, target: 'ally', buff: 'scudo', cast: 7, fx: 'buff', d: 'Rimanda i guai: aumenta la difesa dei compagni in un\'area.' },
  pareggio: { name: 'Pareggio di Bilancio', kind: 'ris', pow: 3.6, range: 6, area: 1, el: 'terra', delay: 30, slow: 1, fx: 'smash', d: 'Il conto, tutto intero, con la data di oggi.' },
  // nemici
  fischio: { name: 'Fischietto', kind: 'arte', pe: 0, pow: 1.1, range: 5, area: 1, cast: 10, el: 'vento', slow: 1, fx: 'wind' }, bastonata: { name: 'Regolamento', kind: 'tec', ps: 0, pow: 1.45, range: 1, delay: 10, fx: 'smash' },
  cedola: { name: 'Cedola Scaduta', kind: 'arte', pe: 0, pow: 1.45, range: 6, cast: 9, el: 'terra', fx: 'bolt' }, stoccataF: { name: 'Senza Rumore', kind: 'tec', ps: 0, pow: 1.5, range: 4, dash: 1, fx: 'slash' },
  cartello: { name: '«SPIACENTE.»', kind: 'arte', pe: 0, pow: 1.8, range: 7, area: 1, cast: 14, warn: 1, slow: 1, el: 'tempo', fx: 'slash' }, comma: { name: 'Comma Aggiuntivo', kind: 'arte', pe: 0, pow: 1.7, range: 7, area: 1, cast: 13, warn: 1, el: 'terra', dot: 1, fx: 'smash' },
  biscottino: { name: 'Biscottino', kind: 'tec', ps: 0, target: 'self', buff: 'scudo', fx: 'buff' }, articolo1: { name: 'Articolo Uno', kind: 'arte', pe: 0, pow: 2.1, range: 9, area: 2, cast: 20, warn: 1, el: 'terra', delay: 10, fx: 'bolt' },
});
Object.assign(ITEMS, {
  scarpeZ: { name: 'Suole di Feltro', slot: 'acc', mod: { vel: 3, dif: 2 }, price: 0, d: 'Velocità +3, Difesa +2. Non fanno rumore. Neanche se glielo chiedi.' },
  cornettoP: { name: 'Cornetto Acustico', slot: 'acc', mod: { mag: 6, vel: 2 }, price: 0, d: 'Magia +6, Velocità +2. Pia dice che adesso sente anche i pensieri. Non è vero.' },
  medagliaN: { name: 'Medaglia della Regata', slot: 'acc', mod: { pv: 45, dif: 3 }, price: 0, d: 'PV massimi +45, Difesa +3. Primo premio, categoria «asciutti».' },
  ventaglioO: { name: 'Ventaglio di Scena', slot: 'acc', mod: { mag: 5, res: 5 }, price: 0, d: 'Magia +5, Resistenza +5. Ha recitato più di molti attori.' },
  pennaA: { name: 'Penna del Contabile', slot: 'acc', mod: { mag: 5, dif: 4 }, price: 0, d: 'Magia +5, Difesa +4. Scrive solo numeri veri.' },
  feltroZ: { name: 'Giacca da Tetto', slot: 'arm', mod: { dif: 8, vel: 1, res: 3 }, price: 0, d: 'Difesa +8, Resistenza +3, Velocità +1. Undici tasche. Dieci sono finte.' },
  panettoZ: { name: 'Pagnotta di Geremia', use: 'healall', v: 90, price: 0, d: 'Ripristina 90 PV a tutti. Si divide benissimo.' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  gildanoZ: E({ name: 'Socio della Gilda', look: 'gildano', lv: 3, pv: 58, atk: 17, dif: 9, mag: 8, res: 8, vel: 11, xp: 24, gold: 14, sk: [['fendin', .25]], weak: 'fuoco', drop: ['pozione', .5], branco: 'gilda', nota: 'Colpisce più forte in due contro uno. È scritto nel regolamento.' }),
  gildanaZ: E({ name: 'Socia Anziana', look: 'gildana', lv: 5, pv: 122, atk: 29, dif: 15, mag: 10, res: 12, vel: 15, mov: 5, xp: 38, gold: 24, sk: [['fendin', .3]], weak: 'fuoco', drop: ['pozione', .4], branco: 'gilda', nota: 'Colpisce più forte in due contro uno.' }),
  esattoreZ: E({ name: 'Esattore del Monte', look: 'esattoreL', lv: 4, pv: 130, atk: 25, dif: 14, mag: 20, res: 14, vel: 12, rng: 3, xp: 40, gold: 40, sk: [['cedola', .4]], weak: 'acqua', drop: ['tisana', .5] }),
  guardiaMZ: E({ name: 'Guardia del Monte', look: 'guardiaZ', lv: 5, pv: 124, atk: 26, dif: 17, mag: 10, res: 12, vel: 11, rng: 2, xp: 38, gold: 26, sk: [['fendin', .3]], weak: 'vento', drop: ['pozione', .4], guardia: 1, nota: 'Protegge chi gli combatte accanto.' }),
  fischiettoZ: E({ name: 'Capoturno', look: 'guardiaZ', lv: 6, pv: 126, atk: 27, dif: 15, mag: 25, res: 15, vel: 14, rng: 3, xp: 44, gold: 34, sk: [['fischio', .45]], weak: 'vento', drop: ['grappa', .3] }),
  contabileZ: E({ name: 'Contabile Zelante', look: 'contabile', lv: 6, pv: 104, atk: 14, dif: 12, mag: 30, res: 22, vel: 12, mov: 3, rng: 4, magA: 1, xp: 46, gold: 40, sk: [['cedola', .5]], weak: 'fuoco', drop: ['tisana', .4] }),
  fermoZ: E({ name: 'Fermo', look: 'fermo', boss: 1, lv: 7, pv: 780, atk: 37, dif: 20, mag: 30, res: 18, vel: 17, mov: 5, xp: 240, gold: 0, sk: [['stoccataF', .45], ['cartello', .25]], weak: 'fuoco', nota: 'Prima di colpire mostra un cartello. È molto corretto.' }),
  cleliaZ: E({ name: 'Donna Clelia', look: 'clelia', boss: 1, lv: 9, pv: 980, atk: 29, dif: 20, mag: 30, res: 21, vel: 13, mov: 3, rng: 3, magA: 1, xp: 420, gold: 0, sk: [['comma', .35], ['bastonata', .4], ['biscottino', .15]], weak: 'fuoco', nota: 'Cita sempre l\'articolo prima di applicarlo.' }),
});
Object.assign(FIGHTS, {
  gildaZ1: { arena: 'altarivaZ', foes: [['gildanoZ', 6, 2], ['gildanoZ', 7, 4]], music: 'duello', noflee: 1 },
  esattoriZ: { arena: 'altarivaZ', foes: [['esattoreZ', 7, 3], ['gildanoZ', 5, 1]], noflee: 1, fasi: [{ caduti: 1, sfx: 'no', dice: [['nino', 'Questo è un remo. Lo dico perché poi non dite che non l\'avevo detto.']] }] },
  rumoreZ: { arena: 'altarivaZ', foes: [['guardiaMZ', 5, 3], ['fischiettoZ', 7, 2]], noflee: 1 },
  rondaZ: { arena: 'monteZ', foes: [['guardiaMZ', 6, 2], ['guardiaMZ', 6, 4]] },
  rondaZ2: { arena: 'monteZ', foes: [['guardiaMZ', 5, 3], ['fischiettoZ', 7, 1], ['contabileZ', 7, 5]] },
  tettiZ: { arena: 'altarivaZ', foes: [['gildanaZ', 5, 1], ['gildanaZ', 5, 4], ['gildanoZ', 7, 3]] },
  fermoZ1: { arena: 'cavoZ', lieve: 1.17, clemente: 1.12, foes: [['fermoZ', 6, 3], ['guardiaMZ', 5, 1]], music: 'boss', noflee: 1, until: .35, fasi: [
    { at: .72, sfx: 'no', dice: [[null, 'Fermo mostra un cartello. «ARRIVANO RINFORZI.» Lo gira. «IN ORARIO.»'], ['zaira', 'Li ha preparati prima. Tesoro, tu sei malato.']], foes: [['guardiaMZ', 7, 5]] }] },
  banchinaZ: { arena: 'moloZ', foes: [['gildanaZ', 5, 1], ['gildanaZ', 5, 4], ['contabileZ', 7, 3]], noflee: 1, fasi: [{ caduti: 2, dice: [['pia', 'NE ARRIVANO ALTRI?'], ['anselmo', 'Due. Uno e mezzo, guardando meglio.']], foes: [['gildanoZ', 7, 1], ['gildanaZ', 8, 4]] }] },
  cleliaZ: { arena: 'moloZ', marea: { alt: ['222222222', '222222222', '222222222', '222222222', '111111111', '000000000'], ciclo: [0, 1, 2, 1], ogni: 6 }, foes: [['cleliaZ', 7, 3], ['gildanaZ', 5, 1], ['gildanaZ', 5, 5]], music: 'boss', noflee: 1, fasi: [
    { at: .68, sfx: 'no', dice: [['clelia', 'Articolo sessantasei: chi alza le mani su un socio anziano perde il diritto al Natale.'], ['nino', 'E a noi chi ce l\'ha mai dato, il Natale?']], buff: 'scudo', foes: [['contabileZ', 8, 1]] },
    { at: .35, sfx: 'quake', dice: [['clelia', 'Quarant\'anni! Ho messo in fila i ladri come libri su uno scaffale! E voi venite qui a parlarmi di PANE?'], ['anselmo', 'Di cinque parti, signora. Lei ha sempre fatto la divisione sbagliata.']], sk: [['articolo1', .38], ['comma', .4], ['bastonata', .5]], buff: 'furia' }] },
});
Object.assign(DUELS, {
  carnevaleZ: { kind: 'guerra', arena: 'moloZ', music: 'festa', tip: 'La Gilda segue il regolamento anche quando mena: guarda cosa fanno e saprai cosa arriva.', me: ['zaira', 'Il Carnevale'], foe: ['gildano', 'La Gilda'], foes: ['gildano', 'gildana', 'gildano', 'contabile'], army: ['maschera', 'dama', 'gondoliere', 'nobile', 'donna', 'contadino', 'impresario', 'maschera'], pv: [110, 115], moves: [['Spintoni', 'travolgono i Lanci'], ['Lanci', 'fermano gli Scherzi'], ['Scherzi', 'confondono gli Spintoni']], order: [0, 1, 2],
    say: [['Si prendono a braccetto e abbassano la testa.', '«Articolo trenta: in caso di folla, avanzare compatti.»', 'Una fila di spalle larghe comincia a camminare. Al passo.'], ['Qualcuno passa di mano in mano una cassetta di arance. Dure.', '«Articolo trentuno: mirare ai cappelli.»', 'La fila dietro tira indietro il braccio, tutta insieme.'], ['Due soci si scambiano la giacca e fanno finta di niente.', '«Articolo trentadue: astuzia.» Lo leggono ad alta voce.', 'Una maschera in più, tra la folla. Ha le scarpe della Gilda.']] },
  fermoZ: { kind: 'duello', arena: 'moloZ', music: 'duello', tip: 'Fermo mostra un cartello prima di ogni mossa. Leggilo bene.', me: ['zaira', 'Zaira'], foe: ['fermo', 'Fermo'], pv: [100, 100], moves: [['Affondo', 'supera l\'Attesa'], ['Attesa', 'smaschera la Finta'], ['Finta', 'inganna l\'Affondo']], order: [0, 1, 2],
    say: [['«ADESSO.»', '«MI SPIACE PER LA GIACCA.»', '«ARRIVO.» Il cartello cade prima ancora di averlo letto.'], ['«PREGO.»', '«NON HO FRETTA.»', '«DOPO DI LEI.»'], ['«GUARDI LÀ.» Indica un gabbiano.', '«MI ARRENDO.» La calligrafia, stavolta, è un po\' troppo bella.', '«NON È QUELLO CHE SEMBRA.»']] },
});
