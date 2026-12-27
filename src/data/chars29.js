// La carovana: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
// Qui debuttano le spinte (`spinge` in una tecnica) e il campo che si allaga (`marea` in uno scontro).
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS, ITEMS } from './chars.js';
Object.assign(CHARS, {
  ambraCv: { name: 'Ambra', full: 'Ambra Serravalle', role: 'Capocarovana, e conta gli otri', st: { pv: [136, 16], pe: [58, 6], atk: [22, 3], dif: [15, 2.1], mag: [18, 2.4], res: [15, 2], vel: [15, .9] }, mov: 4, rng: 2, sk: [['raffioCv', 1], ['razioneCv', 1], ['stellaCv', 5], ['otreCv', 8]], ris: 'contaCv', bio: 'Diciannove anni, e da nove guida la carovana di sua madre. Conta tutto due volte. Una volta, da piccola, i conti non sono tornati.' },
  sirioCv: { name: 'Sirio', full: 'Sirio Vantaggi', role: 'Rabdomante diplomato', st: { pv: [118, 14], pe: [68, 6], atk: [17, 2.4], dif: [13, 1.8], mag: [21, 2.8], res: [17, 2.2], vel: [17, 1] }, mov: 5, rng: 3, sk: [['folataCv', 1], ['bacchettaCv', 1], ['mulinelloCv', 5]], ris: 'diplomaCv', bio: 'Trova l\'acqua con una bacchetta. Il diploma lo ha scritto lui, e c\'è un errore. La bacchetta, però, trema davvero.' },
  teseoCv: { name: 'Teseo', full: 'Teseo Duranti', role: 'Guardia della carovana', st: { pv: [160, 19], pe: [44, 4], atk: [26, 3.4], dif: [19, 2.5], mag: [11, 1.5], res: [14, 1.9], vel: [12, .8] }, mov: 4, rng: 1, sk: [['spallataCv', 1], ['fiascaCv', 1], ['roccaCv', 5]], ris: 'portoneCv', bio: 'Prima le carovane le assaltava. Dice che è lo stesso mestiere, ma si dorme meglio.' },
  diomiCv: { name: 'Diomira', full: 'Diomira Serravalle', role: 'Custode di una luce', st: { pv: [130, 15], pe: [70, 7], atk: [18, 2.4], dif: [15, 2.1], mag: [23, 3], res: [18, 2.3], vel: [14, .9] }, mov: 4, rng: 3, sk: [['raggioCv', 1], ['copertaCv', 1], ['fascioCv', 5]], ris: 'bassaCv', bio: 'Ha insegnato a sua figlia a contare. E poi, una notte, ha sperato che sbagliasse.' },
});
COMBOS.push(
  { id: 'rimorchioCv', pair: ['ambraCv', 'teseoCv'], name: 'Tira e Molla', pow: 2.9, area: 0, el: 'terra', delay: 22, d: 'Lei lo aggancia, lui lo aspetta con la spalla. Il nemico fa tutta la strada da solo.' },
  { id: 'spruzzoCv', pair: ['ambraCv', 'sirioCv'], name: 'Spreco', pow: 2.6, area: 1, el: 'acqua', slow: 1, d: 'Un otre intero, una folata. Ad Ambra piange il cuore ogni volta. Colpisce un\'area e rallenta.' },
  { id: 'panniCv', pair: ['sirioCv', 'teseoCv'], name: 'Tempesta in Borraccia', pow: 2.8, area: 1, el: 'fuoco', d: 'La fiasca di Teseo e il vento di Sirio. Mai vicino alle tende. Colpisce un\'area.' },
  { id: 'terzaCv', pair: ['ambraCv', 'diomiCv'], name: 'Contate Insieme', healPct: .45, buff: 'scudo', target: 'allies', d: 'Una comincia dall\'uno, l\'altra dall\'ultimo. Si incontrano a metà. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  raffioCv: { name: 'Raffio', kind: 'tec', ps: 16, pow: 1.4, range: 4, spinge: -2, delay: 8, fx: 'slash', d: 'Serve per le ceste. Prende e tira: il bersaglio viene più vicino di due caselle.' },
  razioneCv: { name: 'Mezza Razione', kind: 'arte', pe: 12, heal: 1.8, range: 5, target: 'ally', cast: 5, fx: 'heal', d: 'Mezza, perché l\'altra mezza serve domani. Cura un compagno.' },
  stellaCv: { name: 'Stella Bassa', kind: 'arte', pe: 14, pow: 1.7, range: 5, el: 'luce', cast: 7, delay: 12, fx: 'holy', d: 'Quella che non si muove mai. Colpisce e fa perdere tempo.' },
  otreCv: { name: 'Otre Rotto', kind: 'arte', pe: 17, pow: 1.75, range: 4, area: 1, el: 'acqua', cast: 8, fx: 'ice', d: 'Lo segna sul registro come «caduto». Colpisce un\'area.' },
  contaCv: { name: 'I Conti Tornano', kind: 'ris', pow: 3.8, range: 5, area: 1, el: 'acqua', delay: 22, fx: 'ice', d: 'Uno, due, tre. A ogni numero, qualcosa ti cade addosso. Colpisce un\'area.' },
  folataCv: { name: 'Folata', kind: 'tec', ps: 18, pow: 1.3, range: 4, el: 'vento', spinge: 3, fx: 'wind', d: 'Porta via il cappello, e chi c\'è sotto. Spinge il bersaglio di tre caselle: se sbatte, si fa male.' },
  bacchettaCv: { name: 'Bacchetta', kind: 'arte', pe: 11, pow: 1.55, range: 5, el: 'acqua', cast: 6, fx: 'ice', d: 'Dove trema, zampilla. Quasi sempre in faccia a qualcuno.' },
  mulinelloCv: { name: 'Mulinello', kind: 'arte', pe: 17, pow: 1.7, range: 5, area: 1, el: 'vento', cast: 9, slow: 1, fx: 'wind', d: 'Un diavolo di sabbia con dentro tre cappelli. Colpisce un\'area e rallenta.' },
  diplomaCv: { name: 'Diploma con Lode', kind: 'ris', target: 'foes', pow: 2.4, el: 'vento', delay: 22, fx: 'wind', d: 'Lo srotola. È lungo quattro metri. Prende il vento e colpisce tutti.' },
  spallataCv: { name: 'Spallata', kind: 'tec', ps: 18, pow: 1.6, range: 1, el: 'terra', spinge: 2, delay: 8, fx: 'smash', d: 'Apre i portoni, le casse e le discussioni. Spinge il bersaglio di due caselle: se sbatte, si fa male.' },
  fiascaCv: { name: 'Fiasca Accesa', kind: 'tec', ps: 26, pow: 1.4, range: 4, area: 1, el: 'fuoco', dot: 1, fx: 'fire', d: 'Quello che c\'era dentro era pessimo anche da bere. Colpisce un\'area e può scottare.' },
  roccaCv: { name: 'Qui Non Si Passa', kind: 'tec', ps: 22, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si mette in mezzo e allarga le braccia. I nemici guardano solo lui.' },
  portoneCv: { name: 'Portone', kind: 'ris', pow: 4.1, range: 2, area: 1, el: 'terra', delay: 26, fx: 'smash', d: 'Una volta ne ha buttato giù uno di quercia, e dietro c\'era un compleanno. Colpisce un\'area.' },
  raggioCv: { name: 'Raggio', kind: 'arte', pe: 12, pow: 1.65, range: 6, el: 'luce', cast: 5, fx: 'holy', d: 'Uno specchio in tasca, un quarto di giro. Colpisce da lontano.' },
  copertaCv: { name: 'La Coperta Buona', kind: 'arte', pe: 15, heal: 1.5, range: 5, area: 1, target: 'ally', cast: 6, fx: 'heal', d: 'Quella con la frangia. Cura i compagni in un\'area.' },
  fascioCv: { name: 'Fascio', kind: 'arte', pe: 18, pow: 1.8, range: 6, area: 1, el: 'luce', cast: 9, spinge: 1, fx: 'holy', d: 'La luce, quando è tanta, pesa. Colpisce un\'area e sposta tutti di una casella.' },
  bassaCv: { name: 'Nove Anni di Notti', kind: 'ris', target: 'foes', pow: 2.6, el: 'luce', delay: 20, fx: 'holy', d: 'Tremiladuecentottantacinque accensioni, tutte insieme. Colpisce tutti.' },
  // nemici
  codaCv: { name: 'Pungiglione', kind: 'tec', ps: 0, pow: 1.4, range: 2, dot: 1, fx: 'slash' }, granaCv: { name: 'Manciata di Sabbia', kind: 'arte', pe: 0, pow: 1.25, range: 4, area: 1, cast: 8, warn: 1, slow: 1, fx: 'wind' },
  lacciCv: { name: 'Laccio', kind: 'tec', ps: 0, pow: 1.4, range: 4, spinge: -2, delay: 8, fx: 'slash' }, abbordoCv: { name: 'Abbordaggio', kind: 'tec', ps: 0, pow: 1.6, range: 2, spinge: 1, delay: 10, fx: 'smash' }, polvereCv: { name: 'Polvere Nera', kind: 'arte', pe: 0, pow: 1.45, range: 5, area: 1, cast: 10, warn: 1, el: 'fuoco', fx: 'fire' },
  chelaCv: { name: 'Chela', kind: 'tec', ps: 0, pow: 1.6, range: 2, spinge: 2, delay: 10, fx: 'smash' }, ondataCv: { name: 'Colpo d\'Onda', kind: 'arte', pe: 0, pow: 1.4, range: 9, area: 1, cast: 11, warn: 1, el: 'acqua', fx: 'ice' },
  seteCv: { name: 'Sete', kind: 'tec', ps: 0, pow: 1.55, range: 3, slow: 1, fx: 'fire' }, meriggioCv: { name: 'Mezzogiorno Fermo', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 11, warn: 1, el: 'fuoco', dot: 1, fx: 'fire' }, crepaCv: { name: 'Tutto Secco', kind: 'arte', pe: 0, pow: 1.8, range: 9, area: 2, cast: 17, warn: 1, el: 'fuoco', delay: 8, fx: 'fire' },
});
Object.assign(ITEMS, { conchCv: { name: 'Conchiglia Muta', slot: 'acc', mod: { mag: 3, res: 3, pv: 25 }, price: 0, d: 'Magia +3, Resistenza +3, PV +25. All\'orecchio non fa nessun rumore. Per ora.' } });
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  scorpCv: E({ name: 'Scorpione delle Reti', spr: 'scorpCv', lv: 8, pv: 132, atk: 36, dif: 18, mag: 14, res: 12, vel: 15, xp: 62, gold: 6, sk: [['codaCv', .35]], weak: 'acqua', drop: ['pozione', .4], nota: 'Vive nelle reti abbandonate. Se lo <b>spingi</b> contro un altro, si fanno male tutti e due.' }),
  sabbiaCv: E({ name: 'Sabbia che Cammina', spr: 'sabbiaCv', lv: 9, pv: 126, atk: 37, dif: 14, mag: 26, res: 16, vel: 16, mov: 5, xp: 64, sk: [['granaCv', .3]], weak: 'acqua', nota: 'È il deserto che non vuole andarsene. Bagnata, si scioglie.' }),
  predoneCv: E({ name: 'Predone', look: 'predoneCv', lv: 9, pv: 150, atk: 39, dif: 17, mag: 16, res: 14, vel: 14, xp: 60, gold: 14, sk: [['lacciCv', .3]], weak: 'terra', drop: ['pozione', .4], nota: 'Tira le persone verso di sé con un laccio. Non è un abbraccio.' }),
  nerinaCv: E({ name: 'Nerina', look: 'nerinaCv', boss: 1, gd: 5, lv: 10, pv: 820, atk: 45, dif: 21, mag: 34, res: 19, vel: 17, rng: 2, xp: 330, gold: 40, sk: [['abbordoCv', .35], ['polvereCv', .28]], weak: 'vento', nota: 'Comanda i predoni del Relitto. Ha gli occhi di Teseo, ma più arrabbiati.' }),
  granchioCv: E({ name: 'Il Granchio del Fondo', spr: 'granchioCv', big: 1, boss: 1, nuota: 1, gd: 6, lv: 11, pv: 1550, atk: 56, dif: 26, mag: 42, res: 20, vel: 12, rng: 2, xp: 440, sk: [['chelaCv', .35], ['ondataCv', .28]], weak: 'vento', nota: 'Dormiva sotto la sabbia, e aspettava. Nell\'acqua ci sta benissimo.' }),
  arsuraCv: E({ name: 'L\'Arsura', spr: 'arsuraCv', big: 1, boss: 1, gd: 7, lv: 12, pv: 2300, atk: 63, dif: 26, mag: 57, res: 24, vel: 14, rng: 3, xp: 700, sk: [['seteCv', .3], ['meriggioCv', .3]], weak: 'acqua', nota: 'Ha bevuto un mare intero, e ha ancora sete. Quando l\'acqua sale, le tecniche d\'acqua le fanno molto più male.' }),
});
const ALTO = ['011222110', '112333211', '223333321', '223333321', '112333211', '011222110'];
Object.assign(FIGHTS, {
  scorpCv: { arena: 'desertoCv', clemente: 1.15, foes: [['scorpCv', 5, 2], ['scorpCv', 7, 2], ['scorpCv', 6, 4]], noflee: 1 },
  nerinaCv: { arena: 'relittoCv', clemente: 1.02, foes: [['nerinaCv', 6, 3], ['predoneCv', 5, 1], ['predoneCv', 5, 5]], noflee: 1, music: 'boss', fasi: [{ at: .5, sfx: 'quake', dice: [['nerinaCv', 'Sei diventato grosso, Teseo.'], ['teseoCv', 'E tu sei diventata *alta*.'], ['nerinaCv', 'Non cambiare discorso!']] }] },
  granchioCv: { arena: 'fondoCv', clemente: 1.38, foes: [['granchioCv', 6, 2]], noflee: 1, music: 'boss', marea: { alt: ALTO, ciclo: [0, 1, 2, 1], ogni: 5 }, fasi: [{ at: .5, sfx: 'quake', dice: [['sirioCv', 'Trema! Trema fortissimo!'], ['teseoCv', 'La bacchetta?'], ['sirioCv', 'Il *pavimento*!']] }] },
  sabbieCv: { arena: 'isolaCv', clemente: 1.1, foes: [['sabbiaCv', 5, 1], ['sabbiaCv', 7, 2], ['sabbiaCv', 5, 4], ['sabbiaCv', 7, 5]], noflee: 1, marea: { alt: ALTO, ciclo: [1, 2], ogni: 6 } },
  faroCv: { arena: 'faroCv', clemente: 1.1, foes: [['sabbiaCv', 6, 1], ['sabbiaCv', 7, 3], ['sabbiaCv', 6, 5]], noflee: 1, meta: { k: 'resisti', titolo: 'Tieni la porta', turni: 10, almeno: 3, arrivi: [['sabbiaCv', 8, 0], ['sabbiaCv', 8, 5], ['sabbiaCv', 8, 3]], perso: 'La sabbia ha riempito la scala fino in cima.', spiega: 'La sabbia continua ad arrivare. Non serve batterla tutta: <b>reggete per dieci turni</b> davanti alla porta del faro.' } },
  arsuraCv: { arena: 'lampadaCv', clemente: 1.24, foes: [['arsuraCv', 6, 2]], noflee: 1, music: 'boss', marea: { alt: ALTO, ciclo: [0, 1, 2, 3, 1], ogni: 5 }, fasi: [
    { at: .62, sfx: 'quake', dice: [['diomiCv', 'Aspettate la marea! Quando sale, colpitela con l\'acqua!'], ['ambraCv', 'Quanto manca?'], ['diomiCv', 'Conta tu. Sei più brava di me.']], foes: [['sabbiaCv', 5, 5]] },
    { at: .3, sfx: 'bell', dice: [['arsuraCv', '«Era mio. Era tutto MIO. L\'avevo bevuto.»'], ['ambraCv', 'Allora sputa.']], sk: [['crepaCv', .3], ['meriggioCv', .25], ['seteCv', .25]] }] },
});
