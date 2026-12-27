// La testimone non ricorda niente: dialoghi, stati del paese ora per ora e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Si gioca all'indietro: prima il mattino, poi la notte due ore alla volta, dall'ultima alla prima. Non deve anticipare nulla della storia principale. Posizioni e inneschi stanno in scene28.js.
import { S } from '../state.js';
import { D, F, set, turns } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';

export const PALCHI28 = {};
const palco = (C, id) => PALCHI28[id](C);
export const NOMI28 = { daliaTe: 'Dalia', violaTe: 'Viola', cosimoTe: 'Lo Zio', martaTe: 'Marta', saverioTe: 'Saverio, lo sposo', irideTe: 'Iride, la suocera', basilioTe: 'Basilio, il sindaco', placidoTe: 'Don Placido', gemmaTe: 'Gemma, la fisarmonica' };

// ---------------------------------------------------------------- Le ore. 4 è il mattino; si torna indietro fino a 0. 5 è di nuovo il mattino
export const ora = () => S.flags.oraTe ?? 4;
export const ORE28 = ['le nove di sera', 'le undici', 'l\'una', 'le tre', 'le cinque del mattino', 'le cinque del mattino'];
// Dove si possono posare le cose, e le cose. Una per posto
export const POSTI28 = { T: 'sulla tavolata', F: 'nella fontana', S: 'sulla statua', C: 'alla corda della campana', A: 'sotto l\'arco', O: 'nel ciliegeto', P: 'nel pozzo', L: 'nella stalla' };
export const COSE28 = {
  capra: { n: 'la capra', N: 'La capra', l: 'Chiama la capra', d: `| Contessa, la capra di Marta. Mastica qualcosa di bianco. Vi guarda come se foste voi, quella strana.`, prendi: 'Contessa ti segue' },
  velo: { n: 'il velo', N: 'Il velo', l: 'Prendi il velo', d: `| Il velo da sposa. Quattro metri di pizzo. È bagnato, e sull'orlo c'è un filo che non è filo da cucito.`, prendi: 'Hai il velo' },
  prosciutto: { n: 'il prosciutto', N: 'Il prosciutto', l: 'Prendi il prosciutto', d: `| Un prosciutto intero, di quelli buoni. È appeso alla corda della campana. A chi l'ha appeso è venuto anche bene.`, prendi: 'Hai il prosciutto' },
  batacchio: { n: 'il batacchio', N: 'Il batacchio della campana', l: 'Prendi il batacchio', d: `| Il batacchio della campana. Venti chili di ferro. Dalia ci si è svegliata abbracciata.`, prendi: 'Hai il batacchio' },
  torta: { n: 'la torta', N: 'La torta', l: 'Prendi la torta', d: `| La torta nuziale, calata nel pozzo al fresco. Manca una fetta. Dal *mezzo*. E ci sono diciannove buchini, come di candeline.`, prendi: 'Hai la torta' },
  carriola: { n: 'la carriola', N: 'La carriola', l: 'Spingi la carriola', d: `| Una carriola, con dentro lo sposo. Dorme in camicia, con un fiore di zucchina all'occhiello. Sorride.`, prendi: 'Spingi la carriola' },
};
// Com'è il paese a ogni ora: la fine di un'ora è l'inizio di quella dopo
export const STATI = [
  { velo: 'T', torta: 'P', prosciutto: 'L', capra: 'O', carriola: 'S', batacchio: 'C' },
  { velo: 'F', torta: 'A', prosciutto: 'P', capra: 'L', carriola: 'O', batacchio: 'C' },
  { velo: 'S', torta: 'T', prosciutto: 'P', capra: 'L', carriola: 'A', batacchio: 'C' },
  { velo: 'S', torta: 'P', prosciutto: 'T', capra: 'O', carriola: 'L', batacchio: 'C' },
  { velo: 'S', torta: 'P', prosciutto: 'C', capra: 'A', carriola: 'L', batacchio: 'F' },
];
export const dove = k => S.flags.doveTe?.[k], mano = () => S.flags.manoTe || null, chiE = q => Object.keys(COSE28).find(k => dove(k) === q && mano() !== k);
export const visto = (h, k) => !!S.flags['v' + h + k], segna = k => { const h = Math.min(4, ora()); if (dove(k) === STATI[h][k]) S.flags['v' + h + k] = 1; };
export const storte = () => { const h = ora(); return h > 3 ? [] : Object.keys(COSE28).filter(k => mano() === k || dove(k) !== STATI[h + 1][k]); };
export const viste = () => Object.keys(COSE28).filter(k => visto(4, k)).length;
export const daMuovere = h => Object.keys(COSE28).filter(k => STATI[h][k] !== STATI[h + 1][k]);

// ---------------------------------------------------------------- La lista: otto cose. Tre si trovano solo parlando con le persone, all'ora giusta
export const LISTA = [
  ['campane', 'Suonare le campane di nascosto', 'Col prosciutto non si sveglia nessuno.'], ['ballo', 'Un ballo con Marta', 'Marta stamattina canticchiava, e non sapeva che cosa.'], ['candeline', 'Le candeline', 'Diciannove. Una per ogni compleanno.'], ['cavallo', 'Insegnarle ad andare a cavallo', 'Un cavallo non c\'era. C\'era Contessa.'],
  ['favola', 'La fine della favola', 'Era rimasta a metà.'], ['nuotare', 'Insegnarle a nuotare', 'In una fontana. Vestita.'], ['orlo', 'Farle l\'orlo', 'Col filo da pesca, e il nodo del traghettatore.'], ['sposo', 'Fare la predica allo sposo', 'Poi si sono abbracciati per venti minuti.'],
];
export const perche = k => !!S.flags['pq_' + k], quanti28 = () => LISTA.filter(l => perche(l[0])).length;
const capito = (C, k) => { if (perche(k)) return; set('pq_' + k); C.sfx('chest'); ui.toast(`Un perché: <b>${LISTA.find(l => l[0] === k)[1]}</b>`); };

// ================================================================ 1. Il mattino
export async function mattina(C) {
  await C.card('La testimone non ricorda niente', 'Calamora, sul lago. Le cinque del mattino, il giorno del matrimonio', 3800); await palco(C, 'fontana'); C.music('ninna'); await C.fade(0, 1400);
  await D(C, `| Dalia Ferraris non dimentica niente. I compleanni, i debiti, il numero di bulloni del traghetto: quattrocentododici. È per questo che l'hanno scelta come testimone.
    @wait 500
    | Si sveglia dentro una fontana.
    daliaTe s| ...
    | È seduta nell'acqua, vestita a festa. Abbraccia un oggetto di ferro, grosso e gelato.
    daliaTe n| Questo è il batacchio di una campana.
    @wait 500
    daliaTe n| Ieri sera erano le nove. Io ho detto «un bicchiere solo».
    | Poi, niente. Un muro bianco. Alza un piede, e ci trova uno stivale da uomo, di tre numeri più grande.
    daliaTe a| E questo di chi è?
    martaTe f| Buongiorno! Ah, sei qui. Hai visto Viola? E la capra. Hai visto la capra?
    | Marta è la madre della sposa. È vedova da diciannove anni, e canta solo in chiesa. Stamattina canticchia un valzer.
    daliaTe n| Marta. Che cosa è successo stanotte?
    martaTe s| Stanotte? Niente. Abbiamo cenato, e... abbiamo cenato.
    @wait 400
    martaTe n| Che strano. Mi fanno male i piedi come se avessi ballato.`);
  await D(C, `| Marta va a cercare la figlia. Dallo stivale scivola fuori qualcosa di tondo, e ticchetta.
    | È un orologio da tasca, d'ottone, ammaccato. Le lancette girano. Girano *all'indietro*.
    daliaTe n| No.
    daliaTe a| No, no, no. Io ho una memoria di *ferro*. Fra cinque ore c'è un matrimonio, la sposa è sparita, e io ho in braccio un pezzo di campana.
    daliaTe d| Un'ispezione, come sul traghetto. Prima si guarda tutto. Poi si urla.`);
  S.flags.oraTe = 4; S.flags.doveTe = { ...STATI[4] }; C.obj('Guarda bene come è ridotto il paese: sei cose sono dove non dovrebbero');
}
// La prima volta che si guardano tutte e sei
export async function tutte(C) {
  await D(C, `daliaTe n| Una capra sotto l'arco delle nozze. Un velo su un ammiraglio. Un prosciutto al posto di una campana. E lo sposo in una carriola.
    daliaTe n| Qui non è passata una festa. È passato un *esercito*.
    | L'orologio nello stivale vibra. Punta verso la piazza, come una bussola: là in mezzo c'è l'orologio grande, fermo alle cinque in punto.`); C.obj('Vai all\'orologio della piazza');
}
export async function indietro1(C) {
  await D(C, `| L'orologio grande non ha mai sbagliato un minuto. Adesso è fermo. Sotto il quadrante c'è un buco tondo, grande come l'orologio da tasca.
    daliaTe n| Se è uno scherzo, è uno scherzo *caro*.
    | Lo infila. Le lancette grandi tremano, e poi fanno una cosa che le lancette non devono fare.
    @sfx bell ; flash ; shake .6 ; wait 400`); C.music(null); C.sfx('wind'); await C.fade(1, 900); await C.card('Le tre', 'Due ore prima', 2600);
}

// ================================================================ 2. Dalle tre alle cinque
export async function tre(C) {
  await palco(C, 'tre'); C.music('memoria'); await C.fade(0, 1000);
  await D(C, `| È buio. È la stessa piazza, con le stesse stelle un po' più a est. Dalia ha ancora i capelli asciutti.
    cosimoTe f| ...e insomma, testimone, dove eravamo?
    | Sul bordo della fontana è seduto un uomo che Dalia non ha mai visto. Ha una barba corta, una giacca da traghettatore, un piede scalzo.
    @emote daliaTe !
    daliaTe s| Chi è lei?
    | L'uomo apre la bocca, e la richiude. Il sorriso gli rimane, ma un po' più in basso.
    cosimoTe n| Ah. È adesso. Me l'avevi detto, che alle tre sarebbe successo.
    daliaTe a| Io non le ho detto *niente*! Io non la conosco!
    cosimoTe n| Anche questo, me l'avevi detto. Con lo stesso dito puntato.
    @wait 500
    cosimoTe f| Sono lo Zio. Dell'altra parte.
    daliaTe n| Quale altra parte? Dello sposo?
    cosimoTe g| Loro pensano della sposa.`);
  await D(C, `violaTe r| Dalia! Zio! Le campane! Manca solo quella, e poi *basta*, giuro!
    daliaTe s| Viola! Ma tu fra sette ore...
    violaTe f| Fra sette ore sarò una signora. Adesso sono le tre.
    | Viola è bagnata, scalza e felice. Dalia la conosce da quando avevano cinque anni, e così non l'ha mai vista.
    @wait 400
    | L'orologio nello stivale ticchetta. E Dalia, che di meccanismi se ne intende, capisce questo.
    daliaTe n| Alle cinque la capra era sotto l'arco. Il batacchio nella fontana, il prosciutto alla corda della campana. *L'ho visto*. È già successo.
    daliaTe d| Quindi, da qui alle cinque, qualcuno ce li deve mettere.
    cosimoTe f| Che bella testa che hai. Io sono anni che lo dico.
    daliaTe a| *Anni*?`);
  C.obj('Alle cinque ogni cosa era in un certo posto. Rimettile com\'erano, poi torna all\'orologio della piazza');
}
export async function campane(C) {
  await palco(C, 'campane'); C.music('festa'); await C.fade(0, 700);
  await D(C, `| In cima al campanile c'è un vento che sa di alghe. La campana, senza batacchio, è una gonna di bronzo vuota.
    daliaTe n| Se la suoniamo si sveglia il paese.
    violaTe n| Lui ha detto di fidarsi.
    | Lo Zio lega il prosciutto alla corda. Lo fa con un nodo solo, senza guardare, come altri si allacciano una scarpa.
    cosimoTe f| Prego. La sposa.
    @sfx smash ; shake .3 ; wait 500
    | *Bof*.
    @wait 600
    violaTe r| Ha fatto *bof*!
    @sfx smash ; shake .3 ; wait 400
    | *Bof*, fa la campana. *Bof*, sul lago, sui tetti, sui gatti. Non si sveglia nessuno. Viola tira la corda, e si alza da terra, e ride come una che ha sei anni.
    cosimoTe n| Quando era piccola le avevo... qualcuno le aveva promesso le campane. Di notte, di nascosto. Per il suo compleanno.
    daliaTe n| E poi?
    cosimoTe n| E poi c'è stato da fare.`); capito(C, 'campane');
}
export async function capraArco(C) { await D(C, `| Contessa sale sotto l'arco delle nozze, si gira verso il lago e aspetta. Sembra che faccia questo di mestiere.\ncosimoTe f| Domattina il primo che la vede dirà: ma che sposa elegante.\ndaliaTe n| Lo dirà il prete.`); }
export async function batacchio(C) { await D(C, `| Il batacchio affonda nella fontana con un gorgoglio.\ndaliaTe n| Fra due ore mi ci sveglio abbracciata. Potevo scegliere un cuscino.`); }
export async function fineTre(C) {
  await palco(C, 'nanna'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| Viola si è seduta un momento sul pavimento del campanile. Un momento solo. Adesso dorme, con la bocca aperta e l'orlo dell'abito fino alle caviglie, diritto come una riga.
    | Lo Zio si toglie la giacca. Gliela mette addosso. La sistema, la risistema. Poi gliela rimbocca sotto i piedi, *stretta*, come si fa con i bambini che scalciano.
    cosimoTe c| ...Ecco.
    daliaTe n| Zio. Perché piange?
    cosimoTe f| Io? È il prosciutto. È molto salato.
    @sfx knock ; wait 700 ; sfx knock ; wait 700
    | Qualcuno bussa. In cima a un campanile, dove non c'è nessuna porta.
    cosimoTe n| Ah. È lui. Scendiamo, testimone. Non qui.`);
  await palco(C, 'usciereC'); C.music('campanaro'); await C.fade(0, 700);
  await D(C, `| In piazza c'è una porta. Solo la porta, in piedi da sola. Davanti c'è un signore alto tre metri, in livrea, con un mazzo di chiavi e un occhio nero.
    | «Signorina», dice l'Usciere. «È la terza volta. Le visite sono *finite*.»
    daliaTe s| Terza? Io non l'ho mai vista in vita mia!
    | «La prima volta mi ha colpito con un remo. La seconda con una torta.» Si raddrizza la livrea. È strappata in due punti. «Adesso che cosa intende usare?»
    | Dalia si guarda intorno. Si guarda i piedi.
    daliaTe d| Uno stivale.`);
  await C.battle('usciereCTe'); C.music('ninna');
  await D(C, `| L'Usciere si siede sulla soglia. Ansima, con molta dignità.
    | «Non serve a niente, lo sa. All'alba viene da solo. Vengono tutti da soli.»
    cosimoTe n| Lo so. Volevo solo arrivarci, all'alba.
    | Il lago diventa grigio, e poi rosa. Lo Zio guarda il campanile. Poi si volta verso Dalia, e le stringe la mano, forte.
    cosimoTe f| Grazie, testimone. Sei stata bravissima. E quando non saprai più niente, guarda il *nodo*.
    daliaTe s| Quale nodo? Ma lei chi *è*?
    @wait 500
    cosimoTe n| Stasera, quando ci siamo conosciuti, mi hai chiamato per nome. È stato bellissimo.
    @sfx door ; flash ; wait 900`);
  C.remove('cosimoTe'); C.sfx('wind');
  await D(C, `| La porta non c'è più. Lo Zio nemmeno. Dalia si siede sul bordo della fontana, perché le gambe non la tengono.
    daliaTe n| Un momento. Che cosa stavo... Con chi stavo parlando?
    | Si appoggia. Scivola. L'acqua è fredda, e il ferro anche.
    @wait 600
    | E l'orologio, dentro lo stivale, continua. All'indietro.`); await C.fade(1, 900); await C.card('L\'una', 'Due ore prima', 2600);
}

// ================================================================ 3. Dall'una alle tre
export async function una28(C) {
  await palco(C, 'una'); C.music('valzer'); await C.fade(0, 1000);
  await D(C, `cosimoTe r| ...e allora il sindaco dice: «Ma quello *era* il mio cappello!»
    | Ridono tutti. C'è ancora mezza tavolata in piedi. Gemma suona, e il sindaco canta sopra, sotto e di fianco alla musica.
    daliaTe s| È vivo!
    cosimoTe n| Mah.
    @wait 500
    cosimoTe f| Come va, là avanti? Sei arrivata alle cinque?
    daliaTe n| Lei sa. Lei sa che io...
    cosimoTe n| Che torni indietro. Me l'hai spiegato alle nove. Con un disegno.
    daliaTe n| Io alle nove non ci sono ancora arrivata.
    cosimoTe f| Vedrai che bel disegno.
    violaTe f| Dalia! Reggimi la torta! Zio dice che mi mancano diciannove candeline!`);
  await D(C, `violaTe n| Domani la suocera mi ammazza. Ma oggi è ancora oggi.
    daliaTe n| La suocera sta ballando sul tavolo.
    violaTe s| *Iride*? Lei ha la sciatica!
    irideTe r| La sciatica è un'OPINIONE!`);
  C.obj('Com\'era il paese alle tre? Rimetti ogni cosa al suo posto, poi torna all\'orologio della piazza');
}
export async function candeline(C) {
  await palco(C, 'candeline'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `| Prima di calare la torta nel pozzo, lo Zio ci pianta le candeline. Le ha in tasca. Non sono nuove: ognuna è di un colore diverso, e ognuna è un po' consumata.
    violaTe n| Ma il mio compleanno è a marzo.
    cosimoTe n| Lo so. Ventiquattro marzo. Sono gli arretrati.
    violaTe r| Gli *arretrati*!
    cosimoTe n| Questa è dei sei anni. Questa dei sette, che avevi la varicella. Questa dei dodici, che non hai voluto la festa.
    @wait 500
    violaTe n| ...E tu come lo sai?
    cosimoTe f| Sono dell'altra parte. Noi teniamo i conti.
    | Viola lo guarda un secondo più del necessario. Poi soffia. Le spegne tutte, meno una.
    violaTe n| Questa la lasciamo?
    cosimoTe n| Quella è di quest'anno. Fra un po' la soffi con lui.
    | Taglia una fetta. Dal mezzo, perché il mezzo è più morbido. L'avvolge in un tovagliolo, e la mette da parte.
    daliaTe n| E quella per chi è?
    cosimoTe n| Per uno che lavora anche stanotte.`); capito(C, 'candeline');
}
export async function cavallo(C) {
  await palco(C, 'cavallo'); C.music('festa'); await C.fade(0, 700);
  await D(C, `| Il programma dice «andare a cavallo». A Calamora di cavalli non ce ne sono.
    violaTe n| È una capra, zio.
    cosimoTe n| È un cavallo *basso*.
    violaTe r| Hop!
    | Contessa parte. Non dove voleva Viola: dove voleva Contessa. Dritta nel ciliegeto del sindaco, con la sposa in groppa e il velo no, per fortuna, il velo è sull'ammiraglio.
    @sfx passo ; wait 300 ; sfx no ; wait 300
    | Dal buio, fra i ciliegi, si alzano dei colli. Lunghi, bianchi. Molto offesi.
    daliaTe s| Le oche di Basilio.
    cosimoTe n| Quelle, nel programma, non c'erano.`);
  await C.battle('ocheTe'); C.music('festa');
  await D(C, `violaTe r| Ho le ciliegie nelle *orecchie*!
    cosimoTe f| Schiena dritta! Talloni bassi! Guarda avanti, mai la capra!
    daliaTe n| Va bene come maestro, sa?
    cosimoTe n| Ho avuto tempo per prepararmi.`); capito(C, 'cavallo');
}
export async function sposoFieno(C) { await D(C, `| Saverio, nella carriola, dorme già. Nella paglia si gira su un fianco e abbraccia una zucca.\nsaverioTe c| ...sì, signore... la renderò... sì, signore...\ndaliaTe s| Con chi parla?\ncosimoTe g| Abbiamo fatto due chiacchiere.`); }
export async function prosciuttoTavola(C) { await D(C, `irideTe f| Il prosciutto! Ma chi lo tiene in un POZZO?\ndaliaTe n| La gente che ha una torta da nascondere.`); }
export async function fineUna(C) {
  await palco(C, 'usciereB'); C.music('campanaro'); await C.fade(0, 800);
  await D(C, `| Tre rintocchi. Fra la tavolata e la statua, dove un attimo prima c'era Gemma che suonava, adesso c'è una porta.
    | «Signorina», dice l'Usciere. «Di nuovo lei.»
    daliaTe n| Guardi, per me è la seconda. Però l'ultima volta sarà la terza.
    | L'Usciere sfoglia un registro. Lo gira. Lo sfoglia dall'altra parte.
    | «Non mi piace, questa cosa. È *disordine*. Il signore deve rientrare. Aveva detto: un saluto. Uno.»
    cosimoTe n| Non le ho ancora detto ciao. Quindi, tecnicamente...
    | «Ha ballato, nuotato e cavalcato una capra!»
    cosimoTe f| Nessuna di queste cose è un ciao.
    | L'Usciere fa un passo avanti. Dalia ha le mani occupate. Ha le mani occupate da una fetta di torta.
    daliaTe a| Mi dispiace *tantissimo*.`);
  await C.battle('usciereBTe'); C.music('memoria');
  await D(C, `| La porta si chiude sbattendo. Sul selciato resta un bottone della livrea, e un po' di panna.
    cosimoTe n| Era la sua fetta.
    daliaTe s| Era per *lui*?
    cosimoTe n| Lavora anche stanotte. Ne taglio un'altra.
    | Si siede. È un po' più pallido, ai bordi. Quando passa davanti al lampione, la luce ci mette un attimo a fermarsi.
    daliaTe n| Zio. L'altra parte non è quella dello sposo. Vero?
    @wait 700
    cosimoTe n| No.
    cosimoTe n| Fra poco non saprai chi sono. Ci resto male ogni volta, anche se lo so. Alle undici mi dicevi «signor Cosimo». Adesso mi dici «zio». Alle tre mi dirai «lei chi è».
    @wait 500
    cosimoTe f| È giusto. È così che deve andare, con tutti. Tu solo un po' prima.
    @sfx bell ; flash`); await C.fade(1, 900); await C.card('Le undici', 'Due ore prima', 2600);
}

// ================================================================ 4. Dalle undici all'una
export async function undici(C) {
  await palco(C, 'undici'); C.music('triste'); await C.fade(0, 1000);
  await D(C, `| La sposa è seduta nella fontana. Vestita. Il velo le galleggia intorno come una medusa.
    violaTe t| Non mi sposo.
    daliaTe n| Va bene.
    violaTe a| Come *va bene*? Sei la testimone! Devi dirmi che ho torto!
    daliaTe n| Io sono qui per dire che cos'è successo. Che cos'è successo?
    @wait 500
    violaTe t| Ho provato la camminata. Dal vialetto all'arco. Ventidue passi. Ho il braccio che... Non so dove metterlo, Dalia. Tutte hanno qualcuno a cui dare il braccio. Io ho un braccio *in più*.
    | Dalia sta zitta. Diciannove anni fa un traghettatore uscì con il lago mosso, per andare a prendere un medico. Il medico arrivò. Il traghetto no. Viola aveva cinque anni.
    violaTe t| Non mi ricordo nemmeno la faccia. È questa, la cosa. Mi manca uno che non mi *ricordo*.`);
  await D(C, `| Dall'altra parte della fontana, in piedi, c'è lo Zio. Ha sentito tutto. Tiene in mano uno stivale solo, perché l'altro ce l'ha già dato a Dalia, che aveva perso la scarpa.
    @wait 600
    cosimoTe n| Scusate. Sono un parente. L'acqua è fredda?
    violaTe n| ...Gelida.
    cosimoTe n| Lo sa nuotare?
    violaTe n| Nessuno me l'ha insegnato. Mia madre non ha più voluto vedere una barca.
    | Lui si leva la giacca. La piega. Si siede nella fontana, vestito, accanto a lei.
    cosimoTe f| Allora. Si comincia dalle gambe.
    @emote violaTe !
    daliaTe s| Cosimo...
    | Le è uscito così. Non «zio». *Cosimo*. È il nome sulla targa del molo, quella che Marta lucida la domenica.
    cosimoTe n| Sst. Sono dell'altra parte.`);
  capito(C, 'nuotare'); C.obj('Com\'era il paese all\'una? Rimetti ogni cosa al suo posto, poi torna all\'orologio della piazza');
}
export async function veloStatua(C) { await D(C, `| Il velo gocciola dal cappello dell'ammiraglio. L'ammiraglio, da cent'anni, ha la faccia di uno che sopporta. Adesso ha un motivo.\nviolaTe r| Gli sta meglio che a me!\ncosimoTe n| No. Questo no.`); }
export async function predica(C) {
  await palco(C, 'predica'); C.music('festa'); await C.fade(0, 700);
  await D(C, `| Saverio, lo sposo, è arrivato sotto l'arco in carriola. Non per scherzo: gli tremano le ginocchia.
    cosimoTe n| Tu sei Saverio.
    saverioTe s| Sissignore. Lei è...?
    cosimoTe d| Un parente. In piedi.
    | Saverio si alza. Lo Zio gli gira intorno due volte, come si gira intorno a una barca usata.
    cosimoTe n| Che lavoro fai?
    saverioTe n| Semino zucchine, signore.
    cosimoTe n| E se vengono male?
    saverioTe n| Le... risemino.
    @wait 500
    cosimoTe n| Quando lei è arrabbiata non parla. Conta. L'hai notato?
    saverioTe f| Sì! Fino a trenta! E se arriva a trenta e tu sei ancora lì, ti dice che cos'ha. Io resto lì.
    @wait 700
    | Lo Zio apre la bocca. Aveva pronta una predica di diciannove anni. Non gliene serve più nemmeno una parola.`);
  await D(C, `@sfx knock ; wait 400 ; shake .3
    | Ticchettano. Escono da sotto l'arco, dai ventagli, dalle tasche degli invitati: orologini con le gambe, a decine.
    daliaTe s| E questi?
    cosimoTe a| Minuti! Li manda lui! Se toccano il ragazzo si riprendono la serata!
    saverioTe s| IL RAGAZZO SONO IO?`);
  await C.battle('minutiTe'); C.music('ninna');
  await D(C, `saverioTe s| Signore. Mi ha difeso.
    cosimoTe n| Eri lì.
    | Poi si abbracciano. Dura parecchio. Dalia, che è precisa, conta venti minuti.
    saverioTe t| Io sono tanto contento che lei è venuto. Chiunque sia.
    | Si risiede nella carriola, soffia il naso in un fiore di zucchina, e se lo rimette all'occhiello.`); capito(C, 'sposo');
}
export async function tortaTavola(C) { await D(C, `basilioTe f| La TORTA! ♪ La torta, la torta, la bella e la storta! ♪\ndaliaTe n| Alle cinque di domattina non avrà più voce.\nbasilioTe r| ♪ Impossibile! ♪`); }
export async function fineUndici(C) {
  await palco(C, 'fineUndici'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| Viola adesso galleggia. Per quattro secondi, poi beve. Ma quattro secondi sono quattro secondi.
    | Dalia e lo Zio la guardano dal bordo.
    daliaTe n| Lei è Cosimo Ferri. È uscito col traghetto il due novembre.
    cosimoTe n| Con il numero due. Quello buono era in riparazione. Un bullone.
    daliaTe t| Io faccio la meccanica di traghetti. Li conto *tutti*. Tutte le sere.
    cosimoTe n| Lo so. Ti ho vista. Grazie.
    @wait 700
    daliaTe n| Glielo dica! È lì! È a due metri!
    cosimoTe n| Non si può. È la regola: una notte, e all'alba nessuno se ne ricorda. Se glielo dico, domattina avrà un buco e non saprà di che cosa.
    daliaTe a| E allora a che cosa *serve*?
    @wait 900
    cosimoTe f| Non mi serve che si ricordi. Mi serve che sia *successo*.
    @wait 900
    | L'orologio grande batte. Dalia guarda quello piccolo.
    daliaTe n| E io? Perché io sì?
    cosimoTe n| Perché un matrimonio senza testimone non vale. Una notte nemmeno.
    @sfx bell ; flash`); await C.fade(1, 900); await C.card('Le nove di sera', 'Due ore prima', 2800);
}

// ================================================================ 5. Dalle nove alle undici
export async function nove(C) {
  await palco(C, 'nove'); C.music('villaggio'); await C.fade(0, 1000);
  await D(C, `| Le nove. La cena prima delle nozze. Nessuno canta, nessuno balla. Si sentono le posate.
    irideTe a| Le zucchine sono crude. Il vino è caldo. E quella ragazza ha le caviglie di fuori.
    basilioTe n| Io... non canto, no. Non davanti alla gente. Ho il catarro.
    martaTe n| Mangiate, che si fredda.
    | Marta guarda il lago. Lo guarda dalla sedia più lontana dal lago.
    daliaTe s| Ma è... è un mortorio.
    violaTe n| È una cena. Che cosa volevi, i fuochi?
    @wait 500
    | Dalia guarda la tavola. Fra otto ore qui ci sarà una capra, e questa donna canticchierà un valzer. Fra otto ore Iride sarà scalza.
    | E manca una persona. La più importante. Nessuno la sta aspettando.
    daliaTe d| Un bicchiere solo, e poi devo fare una cosa.
    violaTe s| Dove vai?
    daliaTe n| A preparare. So *esattamente* dove va tutto.`);
  C.obj('Prepara la notte: com\'era il paese alle undici? Poi, all\'orologio della piazza');
}
const PREP = {
  velo: `violaTe s| Il mio velo! Nella FONTANA!\ndaliaTe n| Fidati. Ci finisce comunque.\nviolaTe a| Uno... due... tre...\ndaliaTe n| Conta, conta.`,
  torta: `placidoTe n| La torta sotto l'arco? Ma è terra consacrata.\ndaliaTe n| È pan di Spagna, don Placido. Non dà fastidio a nessuno.`,
  prosciutto: `| Il prosciutto scende nel pozzo. Dalia lo guarda andare giù con rispetto.\ndaliaTe n| Ci rivediamo in campanile.`,
  capra: `| Contessa entra nella stalla e si volta. Ha l'aria di chi ha già capito tutto, e aspetta che ci arriviate voi.`,
  carriola: `saverioTe n| Mi serve per le zucchine, domani.\ndaliaTe n| Ti serve prima.`,
};
export const prepara28 = k => C => D(C, PREP[k]);
export async function remo(C) {
  await palco(C, 'molo'); C.music('memoria'); await C.fade(0, 1100);
  await D(C, `| In fondo al molo c'è una targa di ottone, lucidissima. «Cosimo Ferri. Traghetto n. 2.» Davanti, l'acqua è piatta come un tavolo.
    daliaTe n| Le dieci e un quarto. Se ho contato bene...
    | Prima si sente il remo. Poi si vede la lanterna. Poi, piano, la barca, con un uomo in piedi a poppa. Ha due stivali e una giacca asciutta.
    | Accosta come se l'avesse fatto diecimila volte. Lancia la cima senza guardare. Si toglie il cappello.
    cosimoTe n| Buonasera. Io sarei... dell'altra parte. Cerco un matrimonio.
    @wait 900
    daliaTe t| Buonasera, Cosimo.
    @wait 900
    | Il cappello gli cade nell'acqua.
    cosimoTe s| ...Ci conosciamo?
    daliaTe f| Non ancora.`);
  await D(C, `cosimoTe t| Sono diciannove anni che nessuno...
    | Si siede su una bitta. Ci vuole un minuto. Dalia ne ha centoventi, e glielo lascia tutto.
    daliaTe n| Senta. Fra poco io comincio a dimenticarla. A mezzanotte la chiamerò zio. Alle tre non saprò chi è, e le punterò un dito in faccia. Non si offenda.
    cosimoTe n| Perché?
    daliaTe n| Perché io vengo da domattina. Aspetti, le faccio un disegno.
    | Fa un disegno, col gesso, sulle assi del molo. È un bellissimo disegno.
    cosimoTe n| E Viola... com'è, domattina?
    daliaTe f| Dorme in un campanile. Ha i piedi sporchi, e ride nel sonno.`);
  await D(C, `@sfx knock ; wait 500 ; shake .4
    | Tre colpi. In mezzo al molo c'è una porta che un attimo prima era un palo.
    | «Signor Ferri», dice l'Usciere. La livrea è perfetta. Gli occhi sono tutti e due del colore giusto. «Un saluto, e si rientra. Cinque minuti.»
    cosimoTe n| Cinque minuti.
    | Si volta verso le luci della cena. Le guarda. Diciannove anni, e poi cinque minuti.
    cosimoTe t| ...Va bene. Meglio che niente.
    daliaTe a| *No*!
    | «Prego?»
    | Dalia prende la prima cosa che trova. È un remo.
    daliaTe d| Lei fra otto ore sarà seduto sulla soglia, con un occhio nero e una fetta di torta. Lo so perché c'ero. Quindi può scegliere: o ci arriviamo con calma, o cominciamo adesso.
    | «Signorina», dice l'Usciere. «Io non perdo *mai*.»
    daliaTe g| È già successo.`);
  await C.battle('usciereATe'); C.music('speranza');
  await D(C, `| L'Usciere finisce in acqua con tutte le chiavi. La porta galleggia. Ha l'aria offesa anche lei.
    cosimoTe s| Hai picchiato l'Usciere.
    daliaTe n| Tre volte. Lei ne ha vista una.
    @wait 500
    cosimoTe f| Allora ho *una notte*.
    | Si guarda le mani, come se fossero nuove. Si fruga in tasca. Ha un mozzicone di matita. Dalia ha il tovagliolo della cena.
    cosimoTe n| Che cosa si fa, in una notte?
    daliaTe n| Le campane. Un cavallo. Diciannove candeline. Deve insegnarle a nuotare. L'orlo. Una predica allo sposo.
    | Lui scrive. Ogni riga gli viene un po' più storta.
    cosimoTe n| Queste cose... le avevo promesse io. Chi te le ha dette?
    daliaTe n| Lei. Le ho viste sulla sua lista.
    cosimoTe n| Ma la lista me la stai dettando *tu*.
    @wait 600
    daliaTe n| ...Meglio non pensarci.
    cosimoTe r| Meglio, sì!`);
  await D(C, `| Piega il tovagliolo in quattro. Glielo mette in mano. Poi si toglie dalla tasca un orologio ammaccato, con le lancette ferme.
    cosimoTe n| Era con me quella sera. Si è fermato. Magari a te funziona.
    | Lo tocca Dalia, e fa *tic*. All'indietro.
    cosimoTe n| Testimone. Come vado?
    | Dalia gli raddrizza il colletto.
    daliaTe t| Benissimo. È laggiù, vicino alla fontana. Fra tre quarti d'ora ci si siede dentro, e dice che non si sposa. Lei le chieda se l'acqua è fredda.
    @wait 700
    | Cosimo Ferri respira, anche se non gli serve. E cammina verso le luci.
    @wait 900 ; sfx bell ; flash`);
  set('listaTe'); await C.fade(1, 1300); await C.wait(500); await C.card('Le cinque del mattino', 'Adesso', 2800);
}

// ================================================================ 6. Di nuovo il mattino
export async function mattina2(C) {
  await palco(C, 'fontana2'); C.music('ninna'); await C.fade(0, 1300);
  await D(C, `| Dalia si sveglia in una fontana. Abbraccia un batacchio.
    @wait 700
    | E stavolta si ricorda *tutto*.
    daliaTe t| ...Quattrocentododici bulloni.
    martaTe f| Buongiorno! Ah, sei qui. Hai visto Viola? E la capra?
    | Marta canticchia. È il valzer delle tre, quello che non ricorda. Ha una mano sollevata, appena, all'altezza di una spalla che non c'è.
    daliaTe n| Viola dorme sul campanile. Sta bene. Marta... canti ancora un po'.
    @wait 500
    | Nello stivale ci sono l'orologio, che adesso è fermo, e un tovagliolo piegato in quattro.`);
  S.flags.oraTe = 5; S.flags.doveTe = { ...STATI[4] }; delete S.flags.manoTe; S.party = ['daliaTe', 'martaTe']; C.obj('Sveglia la sposa: è in cima al campanile');
}
export async function sveglia(C) {
  await palco(C, 'sveglia'); C.music('ninna'); await C.fade(0, 800);
  await D(C, `violaTe s| Che ore sono? Dove... Perché c'è un prosciutto?
    daliaTe n| È lunga.
    violaTe n| Ho dormito *benissimo*. Avevo i piedi al caldo.
    | Si tira su. Le scivola dalle spalle una giacca da traghettatore. Un secondo dopo è solo una coperta della sagrestia, vecchia e un po' umida.
    violaTe n| Ho sognato che... no. Non me lo ricordo. Però era bello. Ti capita mai?
    daliaTe t| No. A me non capita mai.
    @sfx knock ; wait 600 ; sfx knock ; wait 600
    | Tre colpi. Vengono dalla piazza. Marta si irrigidisce. Viola no: non lo ha mai sentito prima. O così crede.`);
  await palco(C, 'usciereF'); C.music('campanaro'); await C.fade(0, 700);
  await D(C, `| La porta sta in mezzo alla piazza, nella luce del mattino, e non fa ombra. L'Usciere ha un occhio nero, la livrea strappata, le chiavi arrugginite. E un quadrante aperto sul petto, che batte.
    | «Signorina Ferraris. L'orologio, prego. E il tovagliolo.»
    daliaTe n| No.
    | «Una notte che nessuno ricorda non è mai successa. È così che si tengono i conti in pari. Ma se qualcuno *se la ricorda*...» Il quadrante gli batte più forte. «Allora un uomo è tornato. E se ne torna uno, busseranno tutti.»
    violaTe s| Dalia, chi è? Di che cosa parla?
    @wait 400
    martaTe a| Io non so che cosa vuole. Ma alla mia tavola non si presenta uno *così*.
    violaTe n| Uno... due... tre...
    daliaTe f| Oh, oh. Sta contando.
    | «Restituisca il ricordo!», dice l'Usciere. Ma non è più un usciere. È un'ora intera: ha dodici braccia, e tutte indicano lei.
    violaTe d| ...Trenta. *Lascia stare la mia testimone.*`);
  S.party = ['daliaTe', 'violaTe', 'martaTe']; C.heal(); await C.battle('oraTe'); C.music('speranza');
  await D(C, `| Le braccia si fermano, una alla volta. Resta un signore molto alto, molto stanco, seduto per terra in mezzo ai coriandoli.
    | «Io apro e chiudo una porta», dice. «Da sempre. Nessuno mi ha mai chiesto se volevo *entrare*.»
    @wait 600
    | Dalia va al pozzo. Torna con un tovagliolo. Dentro c'è una fetta di torta, presa dal mezzo.
    daliaTe n| L'aveva messa da parte per lei. «Per uno che lavora anche stanotte.»
    @wait 900
    | L'Usciere guarda la fetta a lungo. La prende con due dita. Mastica.
    | «...È buona», dice. Tira fuori il registro, e una penna. E poi, con molta calma, volta pagina.
    | «Ho un occhio nero. Oggi non ci vedo tanto bene.»
    @sfx door ; wait 700`);
  C.remove('usciere'); set('usciereOk'); await palco(C, 'nozze'); C.music('ninna'); await C.fade(0, 1100);
  await D(C, `| Le dieci. La capra è stata convinta a spostarsi di un metro. Lo sposo ha ancora la paglia nei capelli. Iride è scalza e tiene la mano al sindaco, che non ha più voce, e non ha mai avuto un'aria così contenta.
    | Viola è in fondo al vialetto. Ventidue passi. Si guarda il braccio. Poi guarda Dalia.
    violaTe n| Tu lo sai, vero? Che cos'è successo stanotte.
    @wait 600
    | Nella tasca di Dalia c'è un tovagliolo. Otto righe, a matita, ognuna un po' più storta della precedente.`);
  const n = quanti28(), L = ['Raccontarle tutto, adesso', 'Tenerlo per sé, e porgerle i fiori']; if (n >= LISTA.length) L.push('Leggere la lista, e basta');
  const r = await C.choose('Una testimone dice quello che ha visto. O lo custodisce.', L); await [racconta, custodisce, legge][r](C); await fine(C, r, n);
}
async function racconta(C) {
  await D(C, `daliaTe n| È venuto tuo padre.
    @wait 700
    | Glielo racconta tutto, in piedi, in fondo a un vialetto, con centoventi persone che aspettano. Il molo. Il remo. Le candeline. *Bof*.
    | Viola ascolta. Ride nei punti giusti. Piange nei punti giusti. Alla fine le stringe le mani.
    violaTe t| È la storia più bella che mi abbiano mai raccontato.
    daliaTe s| Non è una storia. È *successo*.
    violaTe f| Lo so. Lo so che me lo dici per...  Grazie. È il regalo più bello di tutti.
    @wait 800
    | Non ci crede. È gentile, ed è felice, e non ci crede. Dalia apre la bocca, e poi la chiude.
    | Poi Viola si avvia. E Dalia vede una cosa: mentre cammina, la racconta piano, a mezza voce, a nessuno. Una candelina per i sei anni. Una per i sette.
    | La racconterà ai suoi figli. Loro ci crederanno subito.`);
}
async function custodisce(C) {
  await D(C, `daliaTe n| È successo che ti volevano tutti bene. Vai, che si fa tardi.
    | Le mette in mano i fiori. Viola annuisce, respira, e parte.
    @wait 700
    | Uno. Due. Tre passi. Al quarto, senza accorgersene, piega il braccio sinistro. Lo tiene un po' scostato dal corpo. Così, come quando qualcuno ti accompagna.
    martaTe s| ...Dalia. Che cosa fa con quel braccio?
    daliaTe t| Niente. Cammina.
    @wait 900
    | Ventidue passi. Dritta, i talloni bassi, lo sguardo avanti. Mai la capra. All'arco si ferma. Il braccio aspetta ancora un momento, poi si apre, come quando si lascia andare qualcuno.
    | Don Placido chiede chi testimonia.
    daliaTe d| Io.
    @wait 600
    | E nessuno, tranne lei e un signore molto alto in ultima fila, sa di che cosa.`);
}
async function legge(C) {
  await D(C, `| Dalia tira fuori il tovagliolo. Non spiega. Legge, forte, come un verbale.
    daliaTe d| «Suonare le campane di nascosto.»
    | Tutti guardano il campanile. C'è appeso un prosciutto.
    daliaTe d| «Diciannove candeline.»
    | Tutti guardano la torta. Diciannove buchini.
    daliaTe d| «Insegnarle ad andare a cavallo. Insegnarle a nuotare. Una predica allo sposo.»
    saverioTe s| ...Sissignore.
    | Non sa perché l'ha detto. Contessa scuote via un petalo.
    daliaTe d| «Un ballo con Marta.»
    martaTe t| ...
    | Marta si guarda i piedi. Le scarpe della festa hanno le suole consumate, dopo una notte sola.
    daliaTe t| «La fine della favola. Farle l'orlo.»`);
  await D(C, `@wait 700
    | Viola solleva l'abito di un palmo. L'orlo è cucito col filo da pesca. In fondo, dove si ferma il filo, c'è un nodo. Un giro, due, e la coda infilata sotto.
    | Non è un nodo da sarta. Marta si porta una mano alla bocca.
    martaTe t| Quello è il nodo del traghettatore. Lo faceva solo...
    @wait 900
    | Viola non si ricorda. Non si ricorderà mai. Ma ci passa sopra il pollice, avanti e indietro. E il pollice, lui, quel nodo lo conosce: a cinque anni ci si addormentava, con la cima del traghetto in mano.
    violaTe t| È successo.
    daliaTe t| Sì.
    violaTe t| *Non me lo ricordo, ma è successo.*
    @wait 900
    martaTe t| Dammi il braccio, amore. Andiamo. In tre.
    | E vanno. Marta da una parte. E dall'altra, un braccio piegato, a un'altezza precisa. Nessuno, in tutta Calamora, pensa che sia vuoto.`);
}
async function fine(C, r, n) {
  await D(C, `@wait 600
    | Quella sera Dalia torna al molo. Si toglie lo stivale. Dentro, in inchiostro, ci sono due lettere: C. F.
    | Lo lascia sulla bitta, con la punta verso il lago. Sul traghetto, prima di dormire, conta i bulloni.
    daliaTe n| ...Quattrocentodieci. Quattrocentoundici. Quattrocentododici.
    @wait 700`);
  if (r === 2) { C.sfx('wind'); await D(C, `| La mattina dopo lo stivale non c'è più. Al suo posto, sull'asse, c'è un disegno fatto col gesso. Una sposa, una capra, un campanile.
    | Sotto, tre parole. La scrittura è storta. «ALTRI, ADESSO. PREPARATEVI.»
    @wait 700
    | Dal lago arriva un rumore di remi. *Molti* remi.
    daliaTe s| ...Oh, no.
    | E poi, piano, sorride.
    daliaTe f| Mi serve un tovagliolo più grande.`); }
  await C.fade(1, 1500); C.music(null); C.sfx('door'); await C.wait(900); await C.card('La testimone non ricorda niente', `Fine: ${storia('testimone').fini[r]}. Perché trovati: ${n} su ${LISTA.length}`, 5200); chiudi('testimone', r); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ La gente, ora per ora. La si vede tornare com'era
const O = ora, a = (k, ...L) => turns('te' + k + O(), ...L);
export const VOCI28 = {
  martaTe: () => O() === 3 ? async C => { if (perche('ballo')) return D(C, `martaTe c| Un, due, tre. Un, due, tre.`); await D(C, `| Marta e lo Zio ballano fra i tavoli vuoti, senza musica. Lei ha gli occhi chiusi.
    martaTe c| Lo sa, balla come una persona che conoscevo.
    cosimoTe n| Bene?
    martaTe f| Malissimo. Mi pestava sempre il sinistro.
    @wait 500
    martaTe s| Ahi.
    cosimoTe n| Scusi.
    @wait 700
    | Marta non apre gli occhi. Gli appoggia la fronte sulla spalla, e non gli chiede niente. Dalia ha l'impressione, precisa come un bullone, che lei *sappia*.`); capito(C, 'ballo'); C.save(); }
    : O() === 2 ? a('mar', `martaTe s| Ha sbucciato una mela tutta intera, senza rompere la buccia. Io conoscevo solo un'altra persona che...\nmartaTe n| Niente. Bevo un altro goccio.`) : O() === 1 ? a('mar', `martaTe n| Chi è quel signore bagnato? Un parente loro?\ndaliaTe n| Loro dicono vostro.\nmartaTe n| Ha gli occhi di uno che ha guidato di notte.`) : O() === 0 ? a('mar', `martaTe n| Io al lago non guardo. L'aria mi fa male.\ndaliaTe n| Marta, stasera... si metta le scarpe comode.\nmartaTe s| E perché?`, `martaTe t| Diciannove anni che apparecchio per una in meno. Stasera ho sbagliato i conti: avanza una sedia. La tolgo?\ndaliaTe d| No. *Quella la lasci*.`) : a('mar', `martaTe f| La ra, la la. Ma che valzer è? Non so nemmeno dove l'ho sentito.`, `martaTe n| Alla capra il velo non sta male. Non dirlo a Viola.`),
  irideTe: () => O() === 0 ? a('iri', `irideTe a| Io queste nozze non le volevo. Lei è orfana di un traghettatore. Noi abbiamo *le zucchine*.`, `irideTe a| Le scarpe non si tolgono mai. Le scarpe sono l'ultima cosa che divide una signora dal pavimento.`) : O() === 1 ? a('iri', `irideTe n| Quel signore mi ha chiesto di ballare. Gli ho detto della sciatica. Ha detto: «Allora facciamo un ballo seduti». ...Un ballo *seduti*. Che sciocchezza. Ne abbiamo fatti due.`) : O() === 2 ? a('iri', `irideTe r| Le scarpe? QUALI scarpe?`, `irideTe f| Sai che non avevo mai visto il paese da qui? Da sopra un tavolo?`) : O() === 3 ? a('iri', `irideTe f| Mio marito non ballava. Quarant'anni. Diceva: a che serve?\nirideTe n| Serve a *questo*, brutto somaro.`) : a('iri', `irideTe f| Sono scalza. Ho una rosa nei capelli. Non ho idea del perché.\n@wait 300\nirideTe r| Non toccatemi niente.`, `irideTe n| La ragazza? Una perla. L'ho sempre detto.`),
  basilioTe: () => O() === 0 ? a('bas', `basilioTe n| Cantavo, da giovane. Poi mi hanno eletto. Un sindaco che canta non è serio.`, `basilioTe n| Le ciliegie sono mie. E le oche mordono. Lo dico a tutti, per correttezza.`) : O() === 1 ? a('bas', `basilioTe n| Quel tizio mi ha detto che ho una voce «da nebbia». Che si sente fino all'altra riva. È un complimento?\nbasilioTe f| ...♪ La la? ♪`) : O() === 2 ? a('bas', `basilioTe r| ♪ E il traghettatoreee... non torna maiii... ♪\n| Una sedia più in là, lo Zio batte il tempo sul tavolo.\ncosimoTe f| Bella. È un po' triste il finale. Lo cambierei.`) : O() === 3 ? a('bas', `basilioTe f| ♪ ...e invece è tornatooo... ♪ Coff. ♪ ...a prendere il paneee... ♪\ndaliaTe n| La voce se ne sta andando.\nbasilioTe n| Che vada! L'ho tenuta in casa trent'anni!`) : a('bas', `basilioTe f| Fff. Ff fff.\ndaliaTe n| Non ha più voce?\nbasilioTe f| Fff!\n| Fa segno di no con la testa. Poi, con le mani, disegna qualcosa di grande. Un applauso, forse. O un'oca.`),
  placidoTe: () => O() === 0 ? a('pla', `placidoTe n| Il testimone deve dire solo la verità. È facile, finché nessuno te la chiede.`) : O() === 1 ? a('pla', `placidoTe n| Ho chiesto a quel signore di che parrocchia è. Mi ha indicato il lago. Avrà capito male.`) : O() === 2 ? a('pla', `placidoTe s| Gli è passato attraverso un moscerino. *Attraverso*. Io da stasera bevo acqua.`) : O() === 3 ? a('pla', `placidoTe c| Zzz... e se qualcuno ha qualcosa in contrario... zzz... parli la capra...`) : a('pla', `placidoTe n| Ho una collana di tappi al collo e una pace immensa. Le due cose, penso, sono collegate.`, `placidoTe n| La campana delle quattro ha fatto *bof*. Pensavo di averlo sognato.`),
  gemmaTe: () => O() === 0 ? a('gem', `gemmaTe n| Mi hanno detto: musica *discreta*. Suono le note basse e basta. Quelle alte le tengo per me.`) : O() === 1 ? a('gem', `gemmaTe f| Il signore bagnato mi ha chiesto un valzer del lago. Quello vecchio. Non lo chiede più nessuno da vent'anni.`) : O() === 2 ? a('gem', `gemmaTe r| Quinto bis! Le note alte! TUTTE le note alte!`) : O() === 3 ? a('gem', `gemmaTe c| Loro due ballano, là. Io ho smesso di suonare da mezz'ora. Non se ne sono accorti.`) : a('gem', `gemmaTe s| La fisarmonica ha un morso. *Un morso*. Guardi i denti. Sono di capra?`),
  saverioTe: () => O() === 0 ? a('sav', `saverioTe n| Le ho fatto una serra. Per le viole, d'inverno. Non gliel'ho ancora detto. Ho paura che sia poco.`) : a('sav', `saverioTe n| Lei ha detto che non mi sposa. Sto qui e conto con lei. Siamo a ventidue.`),
  violaTe: () => O() === 0 ? a('vio', `violaTe n| Mamma ha detto che mi accompagna lei. Poi ha guardato il lago, e ha detto: vediamo.`, `violaTe t| Sai che mi ricordo il principio di una favola, e non la fine? Una rana che voleva traghettare la luna. Chi me la raccontava, si vede, aveva da fare.`)
    : O() === 1 ? async C => { if (perche('orlo')) return D(C, `violaTe n| Non toccare l'orlo. È *perfetto*.`); await D(C, `violaTe n| Il vestito è mezzo palmo più lungo. La sarta dice: domani. Domani mi sposo!
    cosimoTe n| Fermi tutti.
    | Tira fuori dalla tasca un ago curvo e un rotolino trasparente. S'inginocchia sul selciato. Cuce a punti grossi, storti, tutti uguali.
    violaTe n| Ma quello è filo da pesca.
    cosimoTe n| Tiene un luccio di nove chili. Terrà una sposa.
    | Alla fine fa un nodo. Un giro, due, la coda infilata sotto. Lo stringe coi denti. Viola lo guarda fare, e si tocca il pollice, e non sa perché.`); capito(C, 'orlo'); C.save(); }
    : O() === 2 ? async C => { if (perche('favola')) return D(C, `violaTe f| La rana aveva tenuto il *remo*! Ma ci pensi?`); await D(C, `violaTe n| Zio, tu ne sai, di favole? Ce n'è una che... la rana, che deve portare la luna dall'altra parte.
    @wait 500
    cosimoTe n| La luna pesava. E la barca era piccola.
    violaTe s| Sì! E allora la rana diceva: *sali, che ci stringiamo*. E poi? Non so come finisce. Non lo sa nessuno.
    @wait 900
    cosimoTe n| Finisce che la barca affonda.
    violaTe t| Ah.
    cosimoTe n| Ma piano. E la luna, sott'acqua, fa luce. E la rana vede la strada, e torna a casa a piedi, sul fondo. Ci mette tanto. *Tantissimo*. Però arriva.
    @wait 700
    violaTe t| ...È bella.
    cosimoTe n| Dovevo dirtela... si doveva dirtela tanto tempo fa.`); capito(C, 'favola'); C.save(); }
    : a('vio', `violaTe f| Ho sonno, ma non glielo dire. Se mi siedo è finita.`),
  cosimoTe: () => O() === 3 ? a('cos', `cosimoTe n| La capra ti segue se fai finta di niente. È così anche con le persone.`, `cosimoTe n| Alle quattro il lago cambia odore. Me l'ero dimenticato.`) : O() === 2 ? a('cos', `cosimoTe f| Quella Iride! Ha una sciatica che balla benissimo.`, `cosimoTe n| Non correre, testimone. Per te è un'ora da rifare. Per me è un'ora.`) : a('cos', `cosimoTe n| Ha il naso di Marta. E il mento... il mento è il mio. Mi dispiace, per il mento.`, `cosimoTe n| La ringrazio per lo stivale. Cioè, per averlo preso. Era un pezzo che non prestavo qualcosa a qualcuno.`),
};
export const VEDUTE = {
  targaTe: () => O() === 5 || O() === 0 ? `| «Cosimo Ferri. Traghetto n. 2. Il due novembre.» L'ottone è lucido, tutto, meno che in un punto: lì è *consumato*. È dove Marta appoggia la mano.` : O() === 4 ? `| Una targa di ottone, in fondo al molo. Dalia ci passa davanti ogni giorno, e non la legge più.` : `| Una targa di ottone, in fondo al molo. È troppo buio per leggerla. Qualcuno la lucida spesso.`,
  barcaTe: () => O() === 4 ? `| Una barca vecchia, legata al molo. Dalia non la riconosce, e lei le conosce tutte. La cima è fissata con un nodo strano: un giro, due, e la coda infilata sotto.` : O() === 5 ? `| La barca non c'è più. Sull'asse è rimasto il segno della cima, bagnato.` : O() === 0 ? `| L'acqua è piatta. Non c'è nessuna barca. Non *ancora*.` : `| Una barca vecchia. A poppa c'è una lanterna, ancora calda.`,
};
CHATS.push(
  { id: 'teNodo', storia: 'testimone', t: 'Sotto i piedi', who: ['daliaTe', 'cosimoTe'], bond: 'cimaTe', if: () => S.party.includes('cosimoTe') && O() === 3, txt: `daliaTe n| Lei ha un piede scalzo.
cosimoTe n| E tu hai uno stivale in più.
daliaTe n| ...È suo?
cosimoTe f| Avevi perso la scarpa nella fontana. Ero in vantaggio di uno.
daliaTe n| Glielo rendo.
cosimoTe n| Tienilo. Dove vado io non si cammina molto.` },
  { id: 'teTempo', storia: 'testimone', t: 'Gli arretrati', who: ['violaTe', 'cosimoTe'], bond: 'galoppoTe', if: () => S.party.includes('violaTe') && O() === 2, txt: `violaTe n| Zio, tu figli ne hai?
@wait 400
cosimoTe n| Una.
violaTe n| E com'è?
cosimoTe f| Mah. Non mi lascia finire le frasi, ruba le ciliegie, e va a cavallo malissimo.
violaTe r| Mi sta già simpatica!` },
  { id: 'teBulloni', storia: 'testimone', t: 'Quattrocentododici', who: ['daliaTe', 'violaTe'], bond: 'damigellaTe', if: () => S.party.includes('violaTe') && O() === 1, txt: `violaTe n| Perché conti sempre i bulloni?
daliaTe n| Perché se ne manca uno me ne accorgo.
violaTe n| E se ne manca uno?
daliaTe d| Quel traghetto non parte. *Mai*.
@wait 400
violaTe t| ...Sei la persona a cui voglio più bene al mondo, lo sai?` },
);
