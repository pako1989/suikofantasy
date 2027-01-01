// Rotta Malanotte: equipaggio, nemici, scontri, gara di storie e bordate. ATTENZIONE: contiene la trama.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
import { DUELS } from '../duel.js';
Object.assign(CHARS, {
  bice: { name: 'Bice', full: 'Beatrice Morandi', role: 'Nostroma', st: { pv: [166, 19], pe: [40, 3], atk: [24, 3.2], dif: [19, 2.5], mag: [11, 1.3], res: [13, 1.8], vel: [11, .6] }, mov: 4, rng: 2, sk: [['mezzomarinaio', 1], ['contipari', 1], ['legatutto', 4]], ris: 'tuttiaiposti', bio: 'Tiene i conti, le cime e la disciplina. In undici anni il capitano non ha mai alzato la voce. Lei sì, per tutti e due.' },
  gegio: { name: 'Gegio', full: 'Gegio Tralci', role: 'Timoniere', st: { pv: [118, 14], pe: [46, 4], atk: [25, 3.3], dif: [12, 1.8], mag: [12, 1.5], res: [11, 1.6], vel: [17, .9] }, mov: 5, rng: 1, sk: [['virata', 1], ['cimavolante', 1], ['quattrofischi', 4]], ris: 'vedova', bio: 'Vent\'anni. Tiene la rotta a orecchio. Domenica si sposa, se domenica è a terra.' },
  livia: { name: 'Livia', full: 'Livia Serrani', role: 'Maestra', st: { pv: [104, 12], pe: [100, 8], atk: [14, 1.8], dif: [11, 1.7], mag: [23, 3.1], res: [19, 2.4], vel: [13, .7] }, mov: 3, rng: 4, magA: 1, sk: [['dettato', 1], ['ricreazione', 1], ['tuttiinpiedi', 5]], ris: 'appelloD', bio: 'Maestra a Treluci: undici bambini, un libro, tre lumi sulla piazza. Non sa mentire. È una lacuna, dice il capitano.' },
});
COMBOS.push(
  { id: 'contosalato', pair: ['dragan', 'bice'], name: 'Il Conto e la Mancia', pow: 2.9, area: 1, el: 'fuoco', delay: 14, d: 'Lui spara. Lei annota quanto è costato, e lo mette in conto ai nemici.' },
  { id: 'virastretta', pair: ['dragan', 'gegio'], name: 'Virata Impossibile', pow: 2.8, area: 1, el: 'vento', d: '«Si può fare?» «No.» «Fallo.»' },
  { id: 'ceraunavolta', pair: ['dragan', 'livia'], name: 'C\'era una Volta', pow: 2.4, area: 2, slow: 1, el: 'luce', d: 'Lui racconta, lei corregge. I nemici vogliono sapere come va a finire, e si fermano.' },
  { id: 'nodoscorsoio', pair: ['bice', 'gegio'], name: 'Nodo Scorsoio', pow: 2.7, area: 0, delay: 26, d: 'Gegio corre in tondo con la cima. Bice tira.' },
  { id: 'merenda', pair: ['bice', 'livia'], name: 'Pane e Formaggio', heal: .4, buff: 'scudo', all: 1, d: 'Una divide in parti uguali, l\'altra controlla la divisione.' },
  { id: 'tabelline', pair: ['gegio', 'livia'], name: 'Tabellina del Tre', pow: 2.9, area: 0, el: 'luce', d: '«Uno, due...» «Quattro!» «No.» Arriva quando nessuno se l\'aspetta.' });
Object.assign(SKILLS, {
  mezzomarinaio: { name: 'Mezzomarinaio', kind: 'tec', ps: 20, pow: 1.5, range: 2, delay: 14, fx: 'slash', d: 'Serve a tirare a sé le barche. Funziona anche con le persone. Fa perdere tempo.' },
  contipari: { name: 'Conti Pari', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: '«Chi non ha pagato venga da me.» I nemici se la prendono con lei.' },
  legatutto: { name: 'Legare Tutto', kind: 'tec', ps: 35, pow: 1.6, range: 3, area: 1, slow: 1, fx: 'smash', d: 'Una cima, sei nodi, un\'area di nemici molto più lenti.' },
  tuttiaiposti: { name: 'Tutti ai Posti', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Non grida. Lo dice. Si rialza anche chi non può.' },
  virata: { name: 'Virata Secca', kind: 'tec', ps: 20, pow: 1.6, range: 1, fx: 'slash', d: 'Arriva da una parte, colpisce, è già dall\'altra.' },
  cimavolante: { name: 'Cima Volante', kind: 'tec', ps: 25, pow: 1.35, range: 4, area: 1, delay: 16, fx: 'slash', d: 'Passa sopra i nemici appeso a una corda. Loro abbassano la testa. Quasi tutti.' },
  quattrofischi: { name: 'Quattro Fischi', kind: 'arte', pe: 14, range: 5, area: 1, target: 'ally', haste: 20, cast: 3, fx: 'buff', d: 'Il segnale sarebbe tre. I compagni accorrono lo stesso, e prima.' },
  vedova: { name: 'Occhio della Vedova', kind: 'ris', target: 'foes', pow: 2.4, el: 'vento', delay: 20, fx: 'wind', d: 'Entra nella tempesta, le fa un giro intorno, e la porta con sé. Colpisce tutti i nemici.' },
  dettato: { name: 'Dettato', kind: 'arte', pe: 10, pow: 1.5, range: 5, area: 1, el: 'luce', cast: 7, fx: 'bolt', d: '«Virgola. Punto. A capo.» Il punto fa male.' },
  ricreazione: { name: 'Ricreazione', kind: 'arte', pe: 13, heal: 1.7, range: 5, area: 1, target: 'ally', cast: 7, fx: 'heal', d: 'Cinque minuti, non di più. Cura i compagni in un\'area.' },
  tuttiinpiedi: { name: 'Tutti in Piedi', kind: 'arte', pe: 18, target: 'ally', range: 5, area: 2, buff: 'furia', cast: 6, fx: 'buff', d: 'È entrata la maestra. Aumenta l\'attacco dei compagni in un\'area.' },
  appelloD: { name: 'Appello', kind: 'ris', target: 'allies', healPct: .6, revive: 1, fx: 'heal', d: 'Chiama i nomi uno per uno. Devono rispondere tutti.' },
  bordataD: { name: 'Il Colpo in Canna', kind: 'tec', ps: 40, pow: 2, range: 5, area: 1, el: 'fuoco', delay: 14, fx: 'fire', d: 'Quello che teneva per un\'occasione speciale. Lo dice ogni volta.' },
  // nemici
  scossaD: { name: 'Scossa', kind: 'arte', pe: 0, pow: 1.4, range: 5, cast: 8, el: 'luce', fx: 'bolt' }, frustaD: { name: 'Colpo di Coda', kind: 'tec', ps: 0, pow: 1.4, range: 2, delay: 10, fx: 'slash' },
  sequestro: { name: 'Sequestro', kind: 'tec', ps: 0, pow: 1.45, range: 2, delay: 12, fx: 'slash' }, timbroD: { name: 'Timbro a Secco', kind: 'arte', pe: 0, pow: 1.4, range: 5, slow: 1, cast: 8, fx: 'smash' }, multaD: { name: 'Doppia Multa', kind: 'arte', pe: 0, pow: 1.75, range: 8, area: 1, cast: 14, warn: 1, el: 'fuoco', fx: 'fire' },
  fulmineD: { name: 'Lacrima della Vedova', kind: 'arte', pe: 0, pow: 1.7, range: 9, area: 1, cast: 13, warn: 1, el: 'luce', fx: 'bolt' }, veloD: { name: 'Il Velo', kind: 'arte', pe: 0, pow: 1.9, range: 9, area: 2, cast: 18, warn: 1, el: 'acqua', slow: 1, fx: 'ice' },
});
Object.assign(ITEMS, {
  dadoD: { name: 'Dado con Sette Facce', slot: 'acc', mod: { vel: 3, atk: 3 }, price: 0, d: 'Velocità +3, Attacco +3. La settima non esce mai, quando si controlla.' },
  registroD: { name: 'Registro di Bice', slot: 'acc', mod: { dif: 5, res: 4 }, price: 0, d: 'Difesa +5, Resistenza +4. Copertina di cuoio. Ha già fermato due coltelli e un fidanzato.' },
  piumaD: { name: 'Piuma della Vedova', slot: 'acc', mod: { mag: 6, vel: 2 }, price: 0, d: 'Magia +6, Velocità +2. Trovata in volo, dove non volano uccelli.' },
  cannocchialeD: { name: 'Cannocchiale di Riserva', slot: 'acc', mod: { atk: 6 }, grant: 'bordataD', price: 0, d: 'Attacco +6. A chi lo porta insegna «Il Colpo in Canna». Per chi ha un occhio solo, basta e avanza.' },
  incerataD: { name: 'Incerata del Guardiano', slot: 'arm', mod: { dif: 7, res: 8, pv: 20 }, price: 0, d: 'Difesa +7, Resistenza +8, PV massimi +20. Gialla. La si vede da due miglia.' },
  muschioD: { name: 'Mantello di Muschio', slot: 'arm', mod: { pv: 45, res: 6 }, price: 0, d: 'PV massimi +45, Resistenza +6. Ogni tanto fiorisce.' },
  spicchioD: { name: 'Spicchio di Formaggio', use: 'healall', v: 110, price: 0, d: 'Ripristina 110 PV a tutti. Tarcisio li conta.' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  dogK: E({ name: 'Doganiere di Kharsa', look: 'dogK', lv: 4, pv: 104, atk: 25, dif: 15, mag: 8, res: 9, vel: 11, rng: 2, xp: 32, gold: 18, sk: [['sequestro', .35]], weak: 'fuoco', drop: ['pozione', .35] }),
  dogV: E({ name: 'Doganiere di Valmora', look: 'dogV', lv: 4, pv: 98, atk: 24, dif: 13, mag: 14, res: 11, vel: 13, xp: 32, gold: 18, sk: [['timbroD', .35]], weak: 'terra', drop: ['tisana', .35] }),
  alaD: E({ name: 'Alasega di Burrasca', spr: 'pipistrello', fly: 1, lv: 4, pv: 80, atk: 23, dif: 9, mag: 12, res: 9, vel: 17, mov: 5, xp: 26, gold: 8, sk: [['zannaT', .3]], weak: 'vento', drop: ['tisana', .25] }),
  anguillaD: E({ name: 'Anguilla del Tuono', spr: 'anguilla', fly: 1, lv: 5, pv: 112, atk: 24, dif: 12, mag: 25, res: 13, vel: 15, rng: 3, magA: 1, xp: 38, gold: 12, sk: [['scossaD', .4]], weak: 'terra', drop: ['tisana', .35], nota: 'Prima di scaricare, tutte le sue luci si accendono.' }),
  mantaD: E({ name: 'Manta delle Nubi', spr: 'manta', fly: 1, lv: 6, pv: 176, atk: 31, dif: 15, mag: 18, res: 14, vel: 13, mov: 5, rng: 2, xp: 50, gold: 14, sk: [['frustaD', .4]], weak: 'fuoco', drop: ['pozione', .45] }),
  ecoD: E({ name: 'Fuoco Fatuo', spr: 'eco', fly: 1, lv: 5, pv: 96, atk: 16, dif: 10, mag: 26, res: 17, vel: 14, rng: 4, magA: 1, xp: 36, gold: 10, sk: [['scossaD', .35]], weak: 'terra', drop: ['tisana', .35] }),
  mantaR: E({ name: 'Manta Nera', spr: 'manta', fly: 1, lv: 8, pv: 430, atk: 34, dif: 18, mag: 24, res: 16, vel: 14, mov: 5, rng: 2, xp: 120, gold: 40, sk: [['frustaD', .45], ['fulmineD', .2]], weak: 'fuoco', nota: 'Vive attaccata a qualcosa di molto più grande di lei.' }),
  medusaD: E({ name: 'La Vedova', spr: 'medusa', big: 1, boss: 1, fly: 1, lv: 9, pv: 1180, atk: 30, dif: 20, mag: 33, res: 20, vel: 12, mov: 2, rng: 4, magA: 1, xp: 380, gold: 0, sk: [['fulmineD', .35], ['frustaD', .3]], weak: 'fuoco', nota: 'La tempesta le gira attorno come una gonna.' }),
  gretaD: E({ name: 'Greta Halm', look: 'greta', boss: 1, lv: 10, pv: 720, atk: 38, dif: 23, mag: 22, res: 18, vel: 15, rng: 1, xp: 230, gold: 0, sk: [['sequestro', .4], ['multaD', .2]], weak: 'terra', nota: 'Fa tutto secondo il regolamento di Kharsa.' }),
  sassiD: E({ name: 'Cavalier Sassi', look: 'sassi', boss: 1, lv: 10, pv: 660, atk: 33, dif: 20, mag: 30, res: 20, vel: 12, rng: 5, xp: 230, gold: 0, sk: [['timbroD', .4], ['multaD', .25]], weak: 'fuoco', nota: 'Fa tutto secondo il regolamento di Valmora. È lo stesso, con la copertina blu.' }),
});
Object.assign(FIGHTS, {
  osteD: { arena: 'osteD', foes: [['dogK', 6, 1], ['dogV', 6, 4]], noflee: 1 },
  voloD1: { arena: 'ponteD', foes: [['alaD', 6, 1], ['alaD', 7, 3], ['alaD', 6, 5]], noflee: 1 },
  relD1: { arena: 'relittoD', foes: [['ecoD', 7, 1], ['alaD', 5, 3], ['ecoD', 7, 5]] }, relD2: { arena: 'relittoD', foes: [['anguillaD', 6, 1], ['anguillaD', 6, 4]] },
  relD3: { arena: 'relittoD', foes: [['anguillaD', 5, 1], ['ecoD', 7, 3], ['anguillaD', 5, 5]], noflee: 1 },
  mercD: { arena: 'mercatoD', foes: [['dogV', 5, 1], ['dogV', 5, 5], ['dogK', 7, 3]], noflee: 1 },
  notteD: { arena: 'ponteD', foes: [['anguillaD', 6, 1], ['mantaD', 6, 3], ['anguillaD', 6, 5]], noflee: 1 },
  faroD1: { arena: 'faroD', foes: [['alaD', 5, 1], ['mantaD', 6, 3], ['alaD', 5, 5]] }, faroD2: { arena: 'faroD', foes: [['anguillaD', 6, 1], ['ecoD', 7, 3], ['anguillaD', 6, 5]] },
  faroD3: { arena: 'faroD', foes: [['mantaD', 5, 1], ['mantaD', 5, 5], ['ecoD', 7, 3]], noflee: 1 },
  balD1: { arena: 'balenaD', foes: [['mantaD', 6, 2], ['alaD', 6, 4]] }, balD2: { arena: 'balenaD', foes: [['alaD', 5, 1], ['anguillaD', 6, 3], ['alaD', 5, 5]] },
  balD3: { arena: 'balenaD', foes: [['mantaR', 6, 3], ['alaD', 7, 1], ['alaD', 7, 5]], music: 'boss', noflee: 1 },
  vedovaD: { cielo: 'pioggia', arena: 'ponteD', foes: [['medusaD', 7, 3], ['anguillaD', 5, 1], ['anguillaD', 5, 5]], music: 'boss', noflee: 1, fasi: [
    { at: .68, sfx: 'wind', dice: [['gegio', 'Capitano, ci sta guardando!'], ['dragan', 'Non ha occhi, Gegio.'], ['gegio', 'Appunto!']], buff: 'furia' },
    { at: .34, sfx: 'quake', dice: [['bice', 'Il vento gira. Tenetevi a qualcosa. Non a qualcuno.'], ['livia', 'Quando si riaccende, sotto! Tutti sotto!']], sk: [['veloD', .3], ['fulmineD', .4], ['frustaD', .3]], foes: [['anguillaD', 8, 1]] }] },
  dogaD: { arena: 'ponteD', foes: [['gretaD', 6, 2], ['sassiD', 7, 4], ['dogK', 5, 0], ['dogV', 5, 5]], music: 'boss', noflee: 1, fasi: [
    { at: .6, sfx: 'smash', dice: [['greta', 'Il fermo spetta a Kharsa!'], ['sassi', 'A Valmora, signorina! Ho il modulo!'], ['bice', 'Compilatelo con calma.']] },
    { at: .3, sfx: 'quake', dice: [['sassi', 'Propongo una bordata congiunta.'], ['greta', '...Approvata.'], ['dragan', 'Ecco. Undici anni che cerco di farvi andare d\'accordo.']], buff: 'furia', sk: [['multaD', .42], ['sequestro', .3], ['timbroD', .3]] }] },
});
Object.assign(DUELS, {
  // Gara di storie al mercato: chi ha la più grossa vince
  storieD: { kind: 'duello', arena: 'mercatoD', music: 'valzer', tip: 'Donna Zefira racconta. Da come racconta si capisce che cosa la farebbe tacere.', me: ['dragan', 'Capitan Dragan'], foe: ['zefira', 'Donna Zefira'], pv: [95, 95], moves: [['Esagerare', 'batte la Lacrima'], ['Commuovere', 'batte il Giuramento'], ['Giurare che è vero', 'batte l\'Esagerazione']], order: [0, 1, 2],
    foeMoves: ['L\'esagerazione', 'La lacrima', 'Il giuramento'], pari: 'Avete raccontato la stessa storia. Il pubblico applaude chi l\'ha accorciata.',
    say: [['«Il drago era lungo sei navi. No. Sette. Contando la coda, nove.»', '«E allora sollevai la montagna con una mano. L\'altra era occupata, tenevo il cappello.»', '«Tremila pirati! Tutti alti! Tutti dietro di me!»'], ['Zefira abbassa la voce. Tira fuori un fazzoletto. È asciutto.', '«Lui non tornò. Tornò solo il pappagallo. E non parlava più.»', '«Avevo sei anni, e un solo stivale...»'], ['Zefira si mette una mano sul cuore. L\'altra ha le dita incrociate, dietro la schiena.', '«Lo giuro sulla mia povera madre.» La madre, dal banco accanto, saluta.', '«Che questa mongolfiera precipiti, se non è andata così.» Tutti controllano la mongolfiera.']] },
  // Due navi, due dogane, una Malanotte in mezzo
  bordateD: { kind: 'guerra', arena: 'ponteD', music: 'guerra', tip: 'Due navi ai fianchi. Guarda che cosa preparano, e rispondi.', me: ['dragan', 'La Malanotte'], foe: ['dogK', 'Le due dogane'], foes: ['dogK', 'dogV', 'dogK', 'dogV'], army: ['tarcisio', 'nanni', 'bice', 'gegio', 'livia', 'tarcisio'], pv: [100, 125], moves: [['Virare', 'schiva la Bordata'], ['Bordata', 'ferma l\'Arrembaggio'], ['Tagliare le cime', 'contro i Rampini']], order: [0, 1, 2],
    foeMoves: ['L\'arrembaggio', 'I rampini', 'La bordata'], pari: 'Vi siete dati fastidio a vicenda. Conta come manovra.',
    say: [['Sul ponte rosso si allineano gli uomini, con le scale in mano.', 'Il Cavaliere si toglie i guanti, dito per dito. Sta per venire di persona.', '«Pronti a salire!» «Dopo di voi!» «No, dopo di voi!»'], ['Qualcosa fischia nell\'aria e si pianta nel legno, con una corda dietro.', 'Dalla nave blu volano ganci. Uno prende il cappello di Tarcisio.', 'La Malanotte sussulta. Qualcuno la sta tirando da sinistra.'], ['I portelli dei cannoni si aprono: tondi a sinistra, quadrati a destra.', '«Caricate!» grida Greta. «Caricate per favore!» grida il Cavaliere.', 'Un filo di fumo esce dalle bocche dei cannoni, tutte insieme.']] },
});
