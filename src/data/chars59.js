// Le seconde scelte: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
// Bluff: `bluff` in CHARS sono le frasi di chi minaccia, `replica` in ENEMIES le risposte di chi non ci casca, `fama` in FIGHTS da dove si parte (regole in battle-core.js). `sa: 1`: non ci casca mai.
import { S } from '../state.js';
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
const nomi = () => S.flags?.veroSz, F = (eroe, sua) => () => nomi() ? [...eroe.slice(0, 1), ...sua] : eroe;
Object.assign(CHARS, {
  argiaSz: { name: 'Argia', full: 'Argia', role: 'Lavandaia', st: { pv: [158, 18], pe: [50, 5], atk: [27, 3.3], dif: [18, 2.4], mag: [20, 2.4], res: [18, 2.3], vel: [15, 1] }, mov: 5, rng: 2, sk: [['strizzaSz', 1], ['ammolloSz', 1], ['stesaSz', 1]], ris: 'albaSz', bio: 'Ventitré anni di bucato. Sa le misure di tutti.',
    bluff: F(['Ho steso gente più grossa di te. Ad asciugare.', 'Sai che cosa toglie il sangue? L\'acqua fredda. Ne ho portata tanta.', 'Queste ali fanno rumore, quando mi arrabbio. Senti?', 'Conto fino a tre. Di solito mi fermo a due.'], ['Argia. Lavandaia. Quella macchia che hai lì diventa peggio.', 'Io sono quella che pulisce *dopo*. Ti conviene.']) },
  gaudenzioSz: { name: 'Gaudenzio', full: 'Gaudenzio', role: 'Cuoco', st: { pv: [196, 22], pe: [40, 4], atk: [29, 3.5], dif: [21, 2.7], mag: [14, 1.8], res: [15, 2], vel: [10, .7] }, mov: 4, rng: 1, sk: [['spadaSz', 1], ['ruggitoSz', 1], ['rancioSz', 1]], ris: 'albaSz', bio: 'Il Leone d\'Oro. Ha fame.',
    bluff: F(['Il Leone ha fame.', 'Ti ho già scelto il contorno.', 'Vedi questa spada? Di solito disosso.', 'Tu sei da brodo. Lui è da arrosto.'], ['Sono un cuoco. Io le cose le faccio a pezzi per mestiere.', 'Gaudenzio. Mi ricorderai a ogni pasto.']) },
  tolomeoSz: { name: 'Tolomeo', full: 'Tolomeo', role: 'Stalliere', st: { pv: [140, 17], pe: [42, 4], atk: [28, 3.4], dif: [16, 2.1], mag: [14, 1.8], res: [14, 1.9], vel: [18, 1.1] }, mov: 6, rng: 2, sk: [['caricaSz', 1], ['zoccoloSz', 1], ['impresaSz', 1]], ris: 'albaSz', bio: 'Il Cavaliere Piumato. Vede solo dritto, e poco.',
    bluff: F(['Sono il Cavaliere Piumato! Tu da che parte sei? No, davvero. Non vedo niente.', 'Ho ucciso il drago di Roccabruna! E tu sei più basso!', 'Se corro non so fermarmi. Regolati.', 'Impresa numero quindici: TU!'], ['Mi chiamo Tolomeo, e ho domato un mulo. Un *mulo*.', 'Stavolta ti vedo benissimo.']) },
  settimioSz: { name: 'Settimio', full: 'Settimio', role: 'Trombettiere', st: { pv: [122, 15], pe: [68, 6], atk: [17, 2.2], dif: [13, 1.8], mag: [28, 3.4], res: [21, 2.7], vel: [14, .9] }, mov: 4, rng: 4, magA: 1, sk: [['polvereSz', 1], ['rancioTSz', 1], ['ritirataSz', 1]], ris: 'albaSz', bio: 'Il Mago Viola. Suona anche il rancio.',
    bluff: F(['Abra... cadabra. Ecco. Adesso aspetta.', 'Con una nota ho fatto cadere un campanile. Era già vecchio, ma voi non lo sapevate.', 'Conto alla rovescia. Tre. ...Preferisci che non arrivi a uno, credimi.', 'Senti un formicolio? No? Strano. Di solito comincia dai piedi.'], ['Faccio il trombettiere. Vi ho svegliati tutti io, stamattina. Pensa se volevo farvi male.', 'Ho due bambine a casa. Non sai che cosa so fare, per tornare a cena.']) },
  eustachioSz: { name: 'Eustachio', full: 'Eustachio', role: 'Siniscalco', st: { pv: [126, 15], pe: [66, 6], atk: [17, 2.2], dif: [14, 1.9], mag: [28, 3.4], res: [21, 2.7], vel: [13, .9] }, mov: 4, rng: 4, magA: 1, sk: [['polvereSz', 1], ['moduloSz', 1], ['ritirataSz', 1]], ris: 'albaSz', bio: 'Riga ventisei del registro.',
    bluff: F(['Di maghi ce n\'è stato più d\'uno. Io sono quello che è *tornato*.', 'Ho un modulo anche per te. Manca solo la data.', 'Trent\'anni che non lancio un fulmine. Ne ho parecchi da parte.'], ['Eustachio, siniscalco. Ho seppellito più eroi io di chiunque altro.', 'Ho un modulo anche per te. Manca solo la data.']) },
});
COMBOS.push(
  { id: 'lenzuoloSz', pair: ['argiaSz', 'gaudenzioSz'], name: 'Bucato e Cucina', pow: 3, area: 1, el: 'acqua', delay: 10, d: 'Lei lo avvolge, lui lo batte. Colpisce un\'area e fa perdere tempo.' },
  { id: 'cavalloSz', pair: ['argiaSz', 'tolomeoSz'], name: 'A Destra! L\'Altra Destra!', pow: 3.1, area: 0, delay: 12, d: 'Lei guida, lui carica. Fa perdere tempo.' },
  { id: 'cortinaSz', pair: ['tolomeoSz', 'settimioSz'], name: 'Entrata in Scena', pow: 2.7, area: 1, el: 'fuoco', slow: 1, d: 'Fumo viola, squillo, cavallo. Colpisce un\'area e può rallentare.' },
  { id: 'nebbiaSz', pair: ['gaudenzioSz', 'eustachioSz'], name: 'Come ai Vecchi Tempi', pow: 2.8, area: 1, el: 'fuoco', slow: 1, d: 'Uno ruggisce, l\'altro sa già dove. Colpisce un\'area e può rallentare.' });
Object.assign(SKILLS, {
  albaSz: { name: 'Compagnia dell\'Alba!', kind: 'ris', target: 'allies', healPct: .45, revive: 1, buff: 'furia', fx: 'heal', d: 'Lo gridano sempre così. Cura il gruppo, rialza chi è a terra e fa colpire più forte.' },
  strizzaSz: { name: 'Strizzata', kind: 'tec', ps: 14, pow: 1.85, range: 2, delay: 7, fx: 'slash', d: 'Due giri a destra. Fa perdere tempo.' },
  ammolloSz: { name: 'Ammollo', kind: 'arte', pe: 13, pow: 1.75, range: 5, area: 1, el: 'acqua', slow: 1, cast: 5, fx: 'ice', d: 'Una notte intera, con il sapone. Colpisce un\'area e può rallentare.' },
  stesaSz: { name: 'Lenzuolo Pulito', kind: 'arte', pe: 12, target: 'ally', range: 4, heal: 1.7, buff: 'scudo', cast: 4, fx: 'heal', d: 'Fresco di sole. Cura un compagno e lo protegge.' },
  spadaSz: { name: 'Disosso', kind: 'tec', ps: 14, pow: 1.95, range: 1, fx: 'slash', d: 'Taglio netto, lungo l\'articolazione.' },
  ruggitoSz: { name: 'Ruggito', kind: 'tec', ps: 18, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Rauco, ma ci mette il cuore. I nemici attaccano lui, che è protetto.' },
  rancioSz: { name: 'Mezza Pagnotta', kind: 'arte', pe: 11, target: 'ally', area: 1, range: 3, heal: 1.8, cast: 4, fx: 'heal', d: 'Divisa bene. Cura chi sta nell\'area.' },
  caricaSz: { name: 'Carica alla Cieca', kind: 'tec', ps: 16, pow: 1.8, range: 4, dash: 1, spinge: 2, fx: 'smash', d: 'Corre dritto. Spinge di due caselle.' },
  zoccoloSz: { name: 'Calcio del Mulo', kind: 'tec', ps: 12, pow: 1.7, range: 1, delay: 9, fx: 'smash', d: 'Imparato dal mulo. Fa perdere tempo.' },
  impresaSz: { name: 'Impresa Numero Dodici', kind: 'tec', ps: 22, pow: 1.6, range: 2, area: 1, el: 'vento', fx: 'wind', d: 'Quella con il mulinello. Colpisce un\'area.' },
  polvereSz: { name: 'Polvere Viola', kind: 'arte', pe: 13, pow: 1.85, range: 5, area: 1, el: 'fuoco', cast: 5, fx: 'fire', d: 'Dalla manica destra. Colpisce un\'area.' },
  rancioTSz: { name: 'Squillo del Rancio', kind: 'arte', pe: 12, target: 'ally', area: 1, range: 4, haste: 16, buff: 'furia', cast: 3, fx: 'buff', d: 'Arrivano tutti di corsa. Chi sta nell\'area agisce prima e colpisce più forte.' },
  ritirataSz: { name: 'Ritirata!', kind: 'arte', pe: 14, pow: 1.5, range: 5, el: 'vento', delay: 16, cast: 4, fx: 'wind', d: 'È il segnale del loro esercito. Fa perdere molto tempo.' },
  moduloSz: { name: 'Ordine di Servizio', kind: 'arte', pe: 12, target: 'ally', area: 1, range: 4, haste: 12, buff: 'scudo', cast: 3, fx: 'buff', d: 'Firmato e timbrato. Chi sta nell\'area agisce prima ed è protetto.' },
  // nemici
  morsoSz: { name: 'Morso alla Caviglia', kind: 'tec', ps: 0, pow: 1.3, range: 1, delay: 5, fx: 'slash' }, piccaSz: { name: 'Picca Bassa', kind: 'tec', ps: 0, pow: 1.3, range: 2, delay: 5, fx: 'slash' }, dardoSz: { name: 'Dardo Pesante', kind: 'tec', ps: 0, pow: 1.35, range: 5, spinge: 1, fx: 'shot' },
  micciaSz: { name: 'Miccia Corta', kind: 'arte', pe: 0, pow: 1.5, range: 6, area: 1, cast: 8, warn: 1, el: 'fuoco', fx: 'fire' }, calcatoioSz: { name: 'Calcatoio', kind: 'tec', ps: 0, pow: 1.4, range: 2, spinge: 2, fx: 'smash' },
  corvoSz: { name: 'Volo del Corvo', kind: 'tec', ps: 0, pow: 1.4, range: 4, dash: 1, delay: 8, fx: 'slash' }, crocettaSz: { name: 'Punto Croce', kind: 'tec', ps: 0, pow: 1.45, range: 2, hits: 2, fx: 'slash' }, noveSz: { name: 'Nove Giorni', kind: 'arte', pe: 0, pow: 1.55, range: 9, area: 1, slow: 1, cast: 9, warn: 1, el: 'tempo', fx: 'time' },
});
const E = o => ({ mov: 4, rng: 1, gold: 5, ...o });
Object.assign(ENEMIES, {
  fanteSz: E({ name: 'Fante del Corvo', look: 'fanteSz', lv: 9, pv: 142, atk: 47, dif: 15, mag: 12, res: 12, vel: 13, rng: 2, xp: 100, sk: [['piccaSz', .3]], weak: 'fuoco', drop: ['pozione', .3], nota: 'Conosce la canzone a memoria. Tutte le strofe.', replica: ['E io sono la fata turchina.', 'La mia capitana ha detto che siete finti.', 'Il vero Leone ha la voce più bassa.', 'Hai del sapone dietro l\'orecchio.'] }),
  balestraSz: E({ name: 'Balestriera del Corvo', look: 'balestraSz', lv: 10, pv: 124, atk: 48, dif: 13, mag: 12, res: 13, vel: 15, rng: 5, xp: 110, sk: [['dardoSz', .3]], weak: 'acqua', drop: ['tisana', .3], nota: 'Da lontano i particolari non si vedono. È facile crederci, da lontano.', replica: ['Da qui ti vedo tremare.', 'Raccontala a mia sorella. A lei piacciono le favole.', 'Un\'altra? Ma quante ne hai?'] }),
  cagnaSz: E({ name: 'Mastino da Ronda', spr: 'lupo', lv: 9, pv: 128, atk: 48, dif: 13, mag: 10, res: 11, vel: 18, mov: 6, xp: 95, sa: 1, sk: [['morsoSz', .25]], weak: 'vento', drop: ['tisana', .3], nota: 'Le parole non gli interessano: sente l\'odore. E voi sapete di sapone.', replica: ['Grr.'] }),
  brugoSz: E({ name: 'Mastro Brugo', look: 'brugoSz', boss: 1, gd: 6, lv: 12, pv: 1560, atk: 96, dif: 22, mag: 82, res: 18, vel: 13, rng: 2, xp: 400, gold: 0, sk: [['calcatoioSz', .3], ['micciaSz', .28]], weak: 'acqua', nota: 'Ci sente poco: bisogna ripetergli le cose. E lui non ci casca due volte.', replica: ['Come? Più forte!', 'Sì, sì, anche a tua madre.', 'Non ho capito, ma sono contrario.'] }),
  corvaraSz: E({ name: 'La Marescialla', look: 'corvaraSz', boss: 1, gd: 6, lv: 13, pv: 1660, atk: 102, dif: 22, mag: 88, res: 21, vel: 18, mov: 5, rng: 2, sa: 1, xp: 520, gold: 0, sk: [['corvoSz', .24], ['crocettaSz', .26], ['noveSz', .22]], weak: 'luce', nota: 'Sa esattamente chi siete. Con lei le parole non servono; con i suoi soldati sì.', replica: ['Quella la dicevo anch\'io. Meglio.'] }),
});
const TERRA = { erba: [[3, 1], [3, 4], [4, 2], [4, 3], [5, 4], [6, 1], [7, 3]] }, fama = () => S.flags.famaSz ?? 40;
const FASI = (...L) => L.map(([at, sfx, ...dice]) => ({ at, sfx, dice }));
const finale = (foes, o) => ({ arena: 'fuoriSz', foes: [['corvaraSz', 6, 2], ...foes], noflee: 1, music: 'boss', ...o });
Object.assign(FIGHTS, {
  portaSz: { arena: 'portaSz', fama, foes: [['fanteSz', 5, 1], ['fanteSz', 6, 4], ['balestraSz', 8, 2], ['fanteSz', 5, 3]], noflee: 1 },
  rondaSz: { arena: 'rondaSz', fama, foes: [['cagnaSz', 5, 2], ['fanteSz', 6, 4], ['balestraSz', 8, 1], ['balestraSz', 8, 4], ['cagnaSz', 6, 0]], noflee: 1 },
  bombardaSz: { arena: 'campoSz', fama, terra: TERRA, foes: [['brugoSz', 6, 2], ['balestraSz', 8, 4]], noflee: 1, clemente: 1.2, music: 'boss', fasi: FASI([.5, 'fire', ['brugoSz', 'Attenti all\'erba! ...No, non voi. I MIEI!']]) },
  finaleNSz: finale([['fanteSz', 7, 4], ['balestraSz', 8, 1]], { fama, fasi: FASI([.6, 'bell', ['corvaraSz', 'Dicevate i nomi in piazza. E dov\'eravate, diciannove anni fa?'], ['argiaSz', 'Al lavatoio. A togliere il tuo fango.']], [.25, 'quake', ['corvaraSz', 'Perché non scappi? Quelli prima sono scappati!'], ['argiaSz', 'Ho i panni stesi.']]) }),
  finaleSSz: finale([['fanteSz', 7, 4], ['balestraSz', 8, 1]], { fama, fasi: FASI([.6, 'bell', ['corvaraSz', 'Senti come gridano. Stanno gridando *per me*.'], ['argiaSz', 'Lo so.']], [.25, 'quake', ['corvaraSz', 'Un giorno tornerai anche tu a piedi. E sul balcone ci sarà un\'altra.'], ['argiaSz', '...Lo so.']]) }),
  finaleFSz: finale([['fanteSz', 7, 4]], { clemente: 1.14, fasi: FASI([.6, 'bell', ['corvaraSz', 'Senza corazza! Siete pazzi!'], ['gaudenzioSz', 'Siamo leggeri!']], [.25, 'quake', ['corvaraSz', 'Chi canterà di quattro grembiuli?'], ['argiaSz', 'Nessuno. Che sollievo.']]) }),
});
