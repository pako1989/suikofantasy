// Personaggi giocabili: [valore al livello 1, crescita per livello]
export const CHARS = {
  aren: { name: 'Aren', full: 'Aren Solvane', role: 'Esploratore', st: { pv: [120, 16], pe: [50, 5], atk: [23, 3.2], dif: [14, 2], mag: [13, 1.6], res: [12, 1.7], vel: [14, .7] }, mov: 4, rng: 1, sk: [['fendente', 1], ['raffica', 2], ['picchiata', 4], ['richiamo', 6]], ris: 'cielo', bio: 'Orfano cresciuto a Forte Falco. Scherza quando ha paura, cioè spesso.' },
  nives: { name: 'Nives', full: 'Nives Kosel', role: 'Medica militare', st: { pv: [98, 12], pe: [90, 8], atk: [18, 2.5], dif: [11, 1.6], mag: [21, 2.9], res: [18, 2.3], vel: [13, .6] }, mov: 3, rng: 4, sk: [['cura', 1], ['dardo', 1], ['ghiaccio', 2], ['riparo', 3], ['curae', 5]], ris: 'prontuario', bio: 'Cuce ferite e insulti con la stessa precisione. Conosce Aren da sempre.' },
  brando: { name: 'Brando', full: 'Brando Tarsk', role: 'Ex mercenario', st: { pv: [168, 21], pe: [36, 3], atk: [28, 3.7], dif: [18, 2.4], mag: [8, 1], res: [9, 1.3], vel: [9, .5] }, mov: 3, rng: 1, sk: [['spazzata', 1], ['provoca', 1], ['terremoto', 6]], ris: 'conto', bio: 'Ha più creditori che cicatrici. Il suo stufato, però, vale la fuga.' },
  latta: { name: 'Teo e Latta', full: 'Teo Quill e Latta', role: 'Inventore e automa', st: { pv: [142, 18], pe: [60, 5], atk: [24, 3.2], dif: [20, 2.6], mag: [15, 2], res: [10, 1.4], vel: [10, .5] }, mov: 3, rng: 1, sk: [['pugnorazzo', 1], ['scarica', 1], ['scudo', 4]], ris: 'protocollo', bio: 'Teo dice che Latta è solo una macchina. Poi le augura la buonanotte.' },
  ione: { name: 'Ione', full: 'Ione', role: 'Voce dell\'Eco', st: { pv: [86, 10], pe: [120, 10], atk: [10, 1.2], dif: [9, 1.4], mag: [27, 3.6], res: [20, 2.6], vel: [12, .6] }, mov: 3, rng: 3, magA: 1, sk: [['eco', 1], ['luce', 1], ['lento', 1], ['riavvolgi', 6]], ris: 'rintocco', bio: 'Non ricorda il proprio passato. Ricorda, a pezzi, il tuo.' },
  zaira: { name: 'Zaira', full: 'Zaira Nott', role: 'Contrabbandiera', st: { pv: [102, 12], pe: [44, 4], atk: [23, 3.1], dif: [11, 1.6], mag: [11, 1.4], res: [12, 1.6], vel: [18, 1] }, mov: 5, rng: 1, sk: [['lamadoppia', 1], ['borseggio', 1], ['veleno', 1]], ris: 'notte', bio: 'Regola numero uno: mai rubare a chi ha meno di te. La seconda è negoziabile.' },
  kasimir: { name: 'Kasimir', full: 'Kasimir Vohl', role: 'Ufficiale imperiale', st: { pv: [128, 15], pe: [56, 5], atk: [27, 3.5], dif: [15, 2.2], mag: [13, 1.7], res: [14, 1.9], vel: [15, .8] }, mov: 4, rng: 2, sk: [['affondo', 1], ['guardia', 1]], ris: 'vohl', bio: 'Crede nell\'onore anche quando l\'onore non crede in nessuno.' },
};
// Attacchi combinati: servono due compagni vicini e 30 PS a testa
export const COMBOS = [
  { id: 'rugiada', pair: ['aren', 'nives'], name: 'Falco e Rugiada', pow: 2.2, area: 1, el: 'acqua', healPair: .2, d: 'Aren apre la strada, Nives ricuce i due mentre colpiscono.' },
  { id: 'maglio', pair: ['aren', 'brando'], name: 'Maglio Celeste', pow: 3.1, area: 0, el: 'terra', delay: 30, d: 'Brando lancia Aren. Aren si pente a mezz\'aria.' },
  { id: 'novanta', pair: ['aren', 'ione'], name: 'Novantanove', pow: 2.5, area: 2, el: 'tempo', d: 'Un colpo che è già stato dato.' },
  { id: 'gemelle', pair: ['aren', 'zaira'], name: 'Lame Gemelle', pow: 2.9, area: 0, hits: 4, d: 'Quattro tagli, due sorrisi storti.' },
  { id: 'croce', pair: ['aren', 'kasimir'], name: 'Croce di Confine', pow: 2.9, area: 1, d: 'Due bandiere, un solo punto d\'impatto.' },
  { id: 'cannone', pair: ['brando', 'latta'], name: 'Palla di Cannone', pow: 2.7, area: 1, el: 'terra', d: 'Teo ha calcolato la traiettoria. Quasi.' },
  { id: 'urto', pair: ['nives', 'brando'], name: 'Terapia d\'Urto', pow: 2.6, area: 0, healPair: .15, d: 'Funziona. Non chiedere come.' },
  { id: 'luna', pair: ['nives', 'ione'], name: 'Luna d\'Acqua', heal: .5, all: 1, d: 'Cura tutto il gruppo.' },
  { id: 'bulloni', pair: ['zaira', 'latta'], name: 'Bulloni Rubati', pow: 2, area: 2, slow: 1, d: 'Teo rivuole i suoi pezzi, dopo.' },
  { id: 'nucleo', pair: ['latta', 'ione'], name: 'Nucleo Sovraccarico', pow: 2.4, area: 1, el: 'tempo', delay: 20, d: 'L\'automa canta con la voce di Ione.' },
];
// kind: tec (usa PS) o arte (usa PE, richiede caricamento). target: foe, ally, self
export const SKILLS = {
  fendente: { name: 'Fendente del Falco', kind: 'tec', ps: 25, pow: 1.65, range: 1, fx: 'slash', d: 'Un colpo deciso su un nemico vicino.' },
  raffica: { name: 'Raffica', kind: 'arte', pe: 12, pow: 1.35, range: 4, area: 1, el: 'vento', fx: 'wind', d: 'Vento tagliente in una piccola area.' },
  picchiata: { name: 'Picchiata', kind: 'tec', ps: 40, pow: 1.9, range: 4, dash: 1, delay: 18, fx: 'slash', d: 'Aren si lancia da lontano e fa perdere tempo al bersaglio.' },
  richiamo: { name: 'Grido di Rotta', kind: 'tec', ps: 35, svelta: 40, target: 'self', area: 3, buff: 'furia', fx: 'buff', d: 'Aumenta l\'attacco dei compagni vicini.' },
  cielo: { name: 'Cielo del Falco', kind: 'ris', pow: 3.6, range: 5, area: 2, el: 'vento', fx: 'wind', d: 'Aren cala dall\'alto su tutta l\'area.' },
  cura: { name: 'Primo Soccorso', kind: 'arte', pe: 10, heal: 2.1, range: 5, target: 'ally', el: 'acqua', cast: 8, fx: 'heal', d: 'Cura un compagno. Il rimprovero è gratuito.' },
  curae: { name: 'Triage', kind: 'arte', pe: 24, heal: 1.9, range: 5, area: 2, target: 'ally', el: 'acqua', cast: 14, fx: 'heal', d: 'Cura i compagni in un\'area.' },
  dardo: { name: 'Dardo Lento', kind: 'tec', ps: 25, pow: 1.25, range: 5, slow: 1, fx: 'shot', d: 'Un dardo che rallenta il bersaglio.' },
  ghiaccio: { name: 'Lancia di Brina', kind: 'arte', pe: 13, pow: 1.7, range: 5, el: 'acqua', fx: 'ice', d: 'Ghiaccio su un nemico solo.' },
  riparo: { name: 'Fasciatura Rigida', kind: 'arte', pe: 12, svelta: 40, range: 5, target: 'ally', buff: 'scudo', cast: 8, fx: 'buff', d: 'Aumenta la difesa di un compagno.' },
  prontuario: { name: 'Prontuario d\'Emergenza', kind: 'ris', target: 'allies', healPct: .65, revive: 1, fx: 'heal', d: 'Cura tutti e rialza chi è a terra.' },
  spazzata: { name: 'Spazzata', kind: 'tec', ps: 30, pow: 1.3, range: 1, area: 1, spinge: 1, fx: 'smash', d: 'Il martello travolge i nemici vicini tra loro e li spinge indietro di una casella: se sbattono, si fanno male.' },
  provoca: { name: 'Vieni qui', kind: 'tec', ps: 20, svelta: 40, target: 'self', area: 0, buff: 'scudo', taunt: 1, fx: 'buff', d: 'Attira i nemici e si prepara a incassare.' },
  terremoto: { name: 'Crepa', kind: 'tec', ps: 45, pow: 1.7, range: 3, area: 1, el: 'terra', delay: 20, fx: 'smash', d: 'Spacca il terreno e ritarda chi ci sta sopra.' },
  conto: { name: 'Conto Saldato', kind: 'ris', pow: 5, range: 2, el: 'terra', fx: 'smash', d: 'Un colpo solo. Di solito basta.' },
  pugnorazzo: { name: 'Pugno a Razzo', kind: 'tec', ps: 25, pow: 1.5, range: 5, delay: 12, fx: 'shot', d: 'Il braccio torna indietro. Quasi sempre.' },
  scarica: { name: 'Scarica', kind: 'arte', pe: 16, pow: 1.7, range: 4, area: 1, el: 'vento', fx: 'bolt', d: 'Fulmini in una piccola area.' },
  scudo: { name: 'Modalità Ombrello', kind: 'tec', ps: 30, svelta: 40, target: 'self', area: 2, buff: 'scudo', fx: 'buff', d: 'Protegge tutti i compagni vicini.' },
  protocollo: { name: 'Protocollo Teo', kind: 'ris', pow: 3.3, range: 5, area: 2, el: 'fuoco', fx: 'fire', d: 'Tutto quello che Teo gli aveva proibito di fare.' },
  eco: { name: 'Eco', kind: 'arte', pe: 12, pow: 1.6, range: 5, el: 'tempo', cast: 9, fx: 'time', d: 'Un suono che colpisce prima di partire.', nota: 'Cura gli altri nemici con un canto. Conviene zittirla per prima.' },
  luce: { name: 'Luce Ricordata', kind: 'arte', pe: 22, pow: 1.55, range: 5, area: 1, el: 'tempo', fx: 'time', d: 'Luce di un giorno che nessuno ha vissuto.' },
  lento: { name: 'Lancette Pesanti', kind: 'arte', pe: 14, pow: .5, range: 5, area: 1, el: 'tempo', slow: 1, fx: 'time', d: 'Rallenta i nemici in un\'area.' },
  riavvolgi: { name: 'Riavvolgi', kind: 'arte', pe: 28, heal: 2.4, haste: 40, range: 5, target: 'ally', cast: 8, fx: 'time', d: 'Cura un compagno e anticipa il suo turno.' },
  rintocco: { name: 'Rintocco', kind: 'ris', target: 'foes', pow: 2.5, el: 'tempo', delay: 30, fx: 'time', d: 'Una campana lontana. Tutti i nemici si fermano ad ascoltare.' },
  lamadoppia: { name: 'Lama Doppia', kind: 'tec', ps: 25, pow: 1.9, hits: 2, range: 1, fx: 'slash', d: 'Due colpi rapidi.' },
  borseggio: { name: 'Mano Lesta', kind: 'tec', ps: 15, pow: .9, range: 1, steal: 1, fx: 'slash', d: 'Colpisce e prova a rubare un oggetto.' },
  veleno: { name: 'Bacio di Vipera', kind: 'tec', ps: 30, pow: 1.2, range: 1, dot: 1, fx: 'slash', d: 'Avvelena il nemico per tre turni.' },
  notte: { name: 'Notte senza Luna', kind: 'ris', pow: 4.6, hits: 5, range: 6, dash: 1, fx: 'slash', d: 'Cinque tagli. Nessuno li vede.' },
  affondo: { name: 'Affondo Araldico', kind: 'tec', ps: 25, pow: 1.7, range: 2, fx: 'slash', d: 'Un affondo da manuale, letteralmente.' },
  guardia: { name: 'Posa della Torre', kind: 'tec', ps: 25, svelta: 40, target: 'self', area: 0, buff: 'scudo', buff2: 'furia', fx: 'buff', d: 'Difesa e attacco aumentano.' },
  vohl: { name: 'I Vohl non arretrano', kind: 'ris', pow: 3.8, range: 4, area: 1, dash: 1, el: 'fuoco', fx: 'fire', d: 'La carica della sua casata.' },
  // dai sigilli
  fiamma: { name: 'Fiammata', kind: 'arte', pe: 14, pow: 1.5, range: 4, area: 1, el: 'fuoco', dot: 1, fx: 'fire', d: 'Fuoco in un\'area. Lascia scottature.' },
  macigno: { name: 'Macigno', kind: 'arte', pe: 14, pow: 1.8, range: 4, el: 'terra', delay: 10, fx: 'smash', d: 'Una pietra molto convinta.' },
  // dei nemici
  morso: { name: 'Morso Feroce', kind: 'tec', ps: 0, pow: 1.4, range: 1, fx: 'slash' }, spore: { name: 'Nube di Spore', kind: 'arte', pe: 0, pow: .8, range: 3, area: 1, dot: 1, fx: 'poison' }, ninna: { name: 'Canto Smarrito', kind: 'tec', ps: 0, range: 5, target: 'ally', heal: 1.1, fx: 'heal' }, stridio: { name: 'Stridio', kind: 'tec', ps: 0, pow: .8, range: 3, area: 1, slow: 1, fx: 'time' }, tela: { name: 'Tela di Cristallo', kind: 'tec', ps: 0, pow: .9, range: 4, slow: 1, fx: 'ice' }, lamento: { name: 'Lamento', kind: 'arte', pe: 0, pow: 1.4, range: 4, area: 1, el: 'tempo', fx: 'time' }, raggio: { name: 'Raggio', kind: 'tec', ps: 0, pow: 1.2, range: 5, fx: 'bolt' }, fendin: { name: 'Fendente Pesante', kind: 'tec', ps: 0, pow: 1.5, range: 1, fx: 'slash' },
  pugno: { name: 'Pugno del Custode', kind: 'tec', ps: 0, pow: 1.5, range: 2, area: 1, delay: 10, fx: 'smash' }, giudizio: { name: 'Giudizio del Nucleo', kind: 'arte', pe: 0, pow: 2.5, range: 9, area: 2, cast: 22, el: 'tempo', warn: 1, fx: 'time' }, palla: { name: 'Palla di Fuoco', kind: 'arte', pe: 0, pow: 1.4, range: 5, area: 1, el: 'fuoco', cast: 14, warn: 1, fx: 'fire' }, tiro: { name: 'Tiro Mirato', kind: 'tec', ps: 0, pow: 1.4, range: 6, fx: 'shot' },
  lezione: { name: 'Lezione del Falco', kind: 'tec', ps: 0, pow: 1.5, range: 2, delay: 12, fx: 'slash' }, tempesta: { name: 'Tempesta di Lame', kind: 'arte', pe: 0, pow: 2.1, range: 9, area: 2, cast: 18, el: 'vento', warn: 1, fx: 'wind' }, ordine: { name: 'Serrare i ranghi', kind: 'tec', ps: 0, target: 'self', area: 9, buff: 'scudo', fx: 'buff' },
};
export const ELEM = { terra: ['Terra', '#d9a45a'], acqua: ['Acqua', '#6ab8f0'], fuoco: ['Fuoco', '#ff7a4a'], vento: ['Vento', '#8ae0a0'], tempo: ['Tempo', '#c08af5'], luce: ['Luce', '#ffe9a0'] };
export const ITEMS = {
  pozione: { name: 'Unguento', use: 'heal', v: 70, price: 30, d: 'Ripristina 70 PV.' }, pozione2: { name: 'Unguento Forte', use: 'heal', v: 170, price: 90, d: 'Ripristina 170 PV.' }, tisana: { name: 'Tisana di Luna', use: 'pe', v: 45, price: 60, d: 'Ripristina 45 PE.' }, sale: { name: 'Sali di Nives', use: 'revive', v: .4, price: 110, d: 'Rialza un compagno a terra. Odore indimenticabile.' }, grappa: { name: 'Grappa del Coraggio', use: 'ps', v: 60, price: 70, d: 'Aggiunge 60 PS. Solo per adulti: a Teo tocca il succo.' }, bomba: { name: 'Ecolite Instabile', use: 'bomb', v: 75, price: 60, d: 'Esplode in un\'area e ignora la difesa.' },
  stufato: { name: 'Stufato di Brando', use: 'healall', v: 110, price: 0, d: 'Ripristina 110 PV a tutti. Ricetta segreta: il debito.' },
  giubba: { name: 'Giubba Rinforzata', slot: 'arm', mod: { dif: 5 }, price: 120, d: 'Difesa +5' }, cotta: { name: 'Cotta della Marca', slot: 'arm', mod: { dif: 9, res: 3 }, price: 320, d: 'Difesa +9, Resistenza +3' }, veste: { name: 'Veste di Fili d\'Eco', slot: 'arm', mod: { dif: 4, res: 9, mag: 3 }, price: 340, d: 'Difesa +4, Resistenza +9, Magia +3' },
  anello: { name: 'Anello del Corriere', slot: 'acc', mod: { vel: 3 }, price: 200, d: 'Velocità +3' }, ciondolo: { name: 'Ciondolo di Ponteluce', slot: 'acc', mod: { pv: 40 }, price: 150, d: 'PV massimi +40' }, sigFuoco: { name: 'Sigillo del Fuoco', slot: 'acc', mod: { mag: 3 }, grant: 'fiamma', price: 260, d: 'Magia +3 e insegna Fiammata' }, sigTerra: { name: 'Sigillo della Terra', slot: 'acc', mod: { atk: 3 }, grant: 'macigno', price: 260, d: 'Attacco +3 e insegna Macigno' }, piuma: { name: 'Piuma di Falco', slot: 'acc', mod: { atk: 4, vel: 1 }, price: 0, d: 'Attacco +4, Velocità +1' },
  bacche: { name: 'Bacche Rosse', key: 1, d: 'Nives ne ha bisogno per gli unguenti.' }, medaglione: { name: 'Medaglione di Celeste', key: 1, d: 'Nove tacche incise, undici volte.' }, spilla: { name: 'Spilla del Falco', key: 1, d: 'Trovata addosso a un soldato in divisa imperiale.' }, cuore: { name: 'Bobina di Rame', key: 1, d: 'Il pezzo che manca a Latta.' },
};
export const ENEMIES = {
  manichino: { name: 'Sergente Holt', look: 'sergente', lv: 1, pv: 130, atk: 16, dif: 10, mag: 8, res: 8, vel: 8, mov: 3, rng: 1, xp: 20, gold: 10, sk: [], quota: 1 },
  lupo: { name: 'Lupo d\'Ombra', spr: 'lupo', lv: 2, pv: 62, atk: 20, dif: 8, mag: 8, res: 8, vel: 14, mov: 4, rng: 1, xp: 16, gold: 12, sk: [['morso', .3]], weak: 'fuoco', drop: ['pozione', .25], branco: 'lupi', nota: 'Morde più forte se un altro lupo è già addosso al bersaglio.' },
  pipistrello: { name: 'Alasega', spr: 'pipistrello', fly: 1, lv: 2, pv: 44, atk: 17, dif: 5, mag: 12, res: 8, vel: 17, mov: 5, rng: 1, xp: 13, gold: 9, sk: [['stridio', .3]], weak: 'vento', drop: ['tisana', .12] },
  fungo: { name: 'Cappuccino Funesto', spr: 'fungo', lv: 2, pv: 62, atk: 16, dif: 10, mag: 17, res: 12, vel: 8, mov: 2, rng: 1, xp: 17, gold: 14, sk: [['spore', .5]], weak: 'fuoco', drop: ['pozione', .3], scoppio: 1, nota: 'Quando cade sparge spore velenose sulle caselle vicine. Meglio finirlo da lontano.' },
  bandito: { name: 'Bandito', look: 'bandito', lv: 3, pv: 84, atk: 23, dif: 11, mag: 8, res: 8, vel: 13, mov: 4, rng: 1, xp: 22, gold: 34, sk: [['fendin', .3]], weak: 'acqua', drop: ['pozione', .4], branco: 'banditi', nota: 'Colpisce più forte in due contro uno.' },
  ragno: { name: 'Ragno di Quarzo', spr: 'ragno', lv: 4, pv: 100, atk: 27, dif: 18, mag: 14, res: 10, vel: 12, mov: 4, rng: 1, xp: 28, gold: 20, sk: [['tela', .35]], weak: 'terra', drop: ['bomba', .2] },
  eco: { name: 'Eco Errante', spr: 'eco', fly: 1, lv: 5, pv: 82, atk: 16, dif: 9, mag: 29, res: 24, vel: 13, mov: 3, rng: 3, magA: 1, xp: 31, gold: 18, sk: [['ninna', .5], ['lamento', .45]], weak: 'tempo', drop: ['tisana', .25] },
  drone: { name: 'Occhio Custode', spr: 'drone', fly: 1, lv: 5, pv: 88, atk: 27, dif: 16, mag: 24, res: 14, vel: 16, mov: 4, rng: 4, xp: 32, gold: 24, sk: [['raggio', .4]], weak: 'vento', drop: ['grappa', .1], mira: 1, nota: 'Punta sempre chi ha meno vita.' },
  sentinella: { name: 'Sentinella', spr: 'sentinella', lv: 6, pv: 170, atk: 34, dif: 24, mag: 14, res: 12, vel: 10, mov: 3, rng: 1, xp: 48, gold: 40, sk: [['fendin', .35]], weak: 'acqua', drop: ['pozione2', .3], guardia: 1, nota: 'Fa da scudo ai compagni che le stanno accanto.' },
  guardiano: { name: 'Custode della Soglia', spr: 'guardiano', boss: 1, lv: 8, pv: 1200, atk: 37, dif: 24, mag: 32, res: 18, vel: 13, mov: 2, rng: 2, xp: 320, gold: 300, sk: [['giudizio', .4], ['pugno', .55]], weak: 'vento', drop: ['veste', 1] },
  imperiale: { name: 'Lanciere', look: 'imperiale', lv: 7, pv: 150, atk: 38, dif: 22, mag: 10, res: 14, vel: 13, mov: 4, rng: 2, xp: 46, gold: 38, sk: [['fendin', .3]], weak: 'fuoco', drop: ['pozione2', .2], carica: 1, nota: 'Più rincorsa prende, più forte colpisce.' },
  balestriere: { name: 'Balestriere', look: 'balestriere', lv: 7, pv: 118, atk: 36, dif: 16, mag: 10, res: 14, vel: 15, mov: 3, rng: 5, xp: 44, gold: 36, sk: [['tiro', .3]], weak: 'terra', drop: ['pozione', .4], mira: 1, nota: 'Punta sempre chi ha meno vita.' },
  magoimp: { name: 'Incendiario', look: 'magoimp', lv: 8, pv: 112, atk: 14, dif: 14, mag: 33, res: 26, vel: 12, mov: 3, rng: 3, magA: 1, xp: 54, gold: 48, sk: [['palla', .6]], weak: 'acqua', drop: ['tisana', .4] },
  falco: { name: 'Falco Nero', look: 'soldato', lv: 9, pv: 190, atk: 41, dif: 24, mag: 12, res: 17, vel: 14, mov: 4, rng: 1, xp: 60, gold: 40, sk: [['fendin', .4]], weak: 'terra', drop: ['pozione2', .3], guardia: 1, nota: 'Protegge chi gli combatte accanto.' },
  ilaria: { name: 'Capitana Ilaria', look: 'ilaria', boss: 1, lv: 11, pv: 1360, atk: 38, dif: 27, mag: 33, res: 24, vel: 19, mov: 5, rng: 2, xp: 500, gold: 0, sk: [['tempesta', .35], ['lezione', .45], ['ordine', .1]], weak: 'tempo' },
};
// arena, nemici con posizione (colonna 5-8, riga 0-5)
export const FIGHTS = {
  prova: { arena: 'forte', foes: [['manichino', 6, 3]], music: 'battaglia', tut: 1 }, bosco1: { arena: 'bosco', lieve: .8, foes: [['lupo', 6, 2], ['lupo', 7, 4]] }, bosco2: { arena: 'bosco', lieve: .85, foes: [['fungo', 6, 1], ['pipistrello', 7, 3], ['fungo', 6, 4]] }, bosco3: { arena: 'bosco', lieve: .85, foes: [['lupo', 6, 1], ['lupo', 6, 4], ['pipistrello', 7, 2]] }, agguato: { arena: 'bosco', lieve: .85, foes: [['bandito', 6, 1], ['bandito', 6, 4], ['bandito', 7, 3]] },
  ladri: { arena: 'villaggio', foes: [['bandito', 6, 1], ['bandito', 7, 2], ['bandito', 6, 4], ['bandito', 7, 5]] },
  mina1: { arena: 'miniera', foes: [['ragno', 6, 2], ['pipistrello', 7, 1], ['pipistrello', 7, 4]] }, mina2: { arena: 'miniera', foes: [['ragno', 6, 1], ['ragno', 6, 4]] }, mina3: { arena: 'miniera', foes: [['eco', 7, 2], ['ragno', 6, 3], ['eco', 7, 4]] },
  rov1: { arena: 'rovine', foes: [['drone', 6, 1], ['drone', 6, 4], ['eco', 7, 3]] }, rov2: { arena: 'rovine', foes: [['sentinella', 6, 2], ['drone', 7, 4]] }, rov3: { arena: 'rovine', foes: [['sentinella', 6, 1], ['sentinella', 6, 4]] },
  custode: { arena: 'rovine', lieve: 1.03, clemente: 1.03, foes: [['guardiano', 6, 2]], music: 'boss', noflee: 1 },
  fuoco1: { arena: 'fuoco', foes: [['imperiale', 6, 1], ['imperiale', 6, 4], ['balestriere', 7, 2]] }, fuoco2: { arena: 'fuoco', foes: [['magoimp', 7, 1], ['imperiale', 5, 3], ['balestriere', 7, 4]] }, fuoco3: { arena: 'fuoco', foes: [['imperiale', 5, 2], ['magoimp', 7, 1], ['magoimp', 7, 5], ['balestriere', 7, 3]], noflee: 1 },
  ilaria: { arena: 'fuoco', foes: [['ilaria', 6, 2], ['falco', 6, 0], ['falco', 6, 5]], music: 'boss', noflee: 1, until: .35 },
};
// Svolte degli scontri: battute, rinforzi, fughe e cambi di passo a metà battaglia (regole in battle-core.js)
const svolte = (id, ...fasi) => { FIGHTS[id].fasi = fasi; };
svolte('ladri', { caduti: 3, sfx: 'no', dice: [['bandito', 'La cassa può aspettare! Tenetevela!'], ['zaira', 'Di\' alla Gilda che la porto io. Un giorno. Forse.']], fugge: 'bandito' });
svolte('agguato', { caduti: 1, sfx: 'no', dice: [['bandito', 'Questi non sono contadini. Chiudete il cerchio!']] });
svolte('custode',
  { at: .66, dice: [[null, 'La lastra sul petto del Custode si incrina. Per la prima volta smette di guardare la porta e guarda voi.'], ['nives', 'Aren... ha appena cambiato idea su di noi.']], foes: [['drone', 5, 5]] },
  { at: .33, dice: [[null, 'La corazza cade a pezzi. Dentro, scoperto, batte un nucleo di luce.'], ['aren', 'Adesso! Tutto quello che avete!']], mod: { dif: .55, res: .6, atk: 1.12, mag: 1.1 }, nota: 'Il nucleo è scoperto: ogni colpo fa molto più male.' });
svolte('fuoco3', { caduti: 2, sfx: 'no', dice: [['imperiale', 'Serrate! Fino all\'ultimo!'], ['nives', 'Dietro di loro c\'è la strada. Ancora un poco.']] });
svolte('ilaria',
  { at: .8, sfx: 'hit', luce: [.7, .8, 1], dice: [['ilaria', 'Il piede sinistro, Aren. Non lo sposti mai.'], ['aren', 'Smettila di insegnarmi a batterti!']], buff: 'scudo' },
  { at: .58, sfx: 'hit', luce: [.45, 1, .65], dice: [['ilaria', 'Falchi, indietro. Questa è mia.'], [null, 'I due soldati esitano, abbassano le lame, si fanno da parte. Ilaria impugna la spada con tutte e due le mani.']], fugge: 'falco', sk: [['tempesta', .42], ['lezione', .45]], nota: 'Combatte da sola, senza più protezioni. La sua Tempesta illumina le caselle prima di cadere.' });
