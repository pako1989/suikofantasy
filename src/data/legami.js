// Legami che crescono viaggiando. ATTENZIONE: contiene la trama.
// SCENE: conversazioni al falò che si aprono con quello che si è vissuto insieme (src/legami.js tiene il conto): `insieme` scontri fianco a fianco, `combo` volte in cui si è usata, `bond` la combo che ne esce più forte.
// DOPO: due battute alla fine di uno scontro, una volta sola. Chiave: 'combo:<id>', 'salva:<chi cura>:<chi era a terra o quasi>', 'fianco:<a>+<b>' (nomi in ordine alfabetico).
import { S } from '../state.js';
import { CHATS } from './chats.js';
const F = k => S.flags[k], K = (a, b) => [a, b].sort().join('+'), L = () => S.legami || {};
export const insieme = (a, b) => L().fianco?.[K(a, b)] || 0, usata = id => L().combo?.[id] || 0;
export const SCENE = [];
const N = (id, t, who, bond, quando, txt) => { const c = { id, t, who, bond, legame: 1, if: () => !!F('cap2') && quando(), txt }; SCENE.push(c); CHATS.push(c); };
const fianco = (a, b, n) => () => insieme(a, b) >= n, combo = (id, n, c) => () => usata(id) >= n && (!c || !!F(c));

// ---------------------------------------------------------------- Le prime intese
N('lNovanta', 'Contare fino a tre', ['ione'], 'novanta', fianco('aren', 'ione', 4), `ione n| Parti sempre un attimo prima del «tre».
aren s| Io parto al «tre».
ione n| No. Dici «uno», respiri, dici «due», e sei già via. Lo fai da... da un po'.
| Non dice da quanto. Lui non lo chiede.
aren n| Allora partiamo al «due».
ione s| Ma così al «tre» che cosa succede?
aren f| Non lo so. Non ci siamo mai arrivati.
| Ione ci pensa. Batte piano le dita sul ginocchio: uno, due. Poi si ferma, con la mano a mezz'aria, contenta di non sapere il resto.`);
N('lLuna', 'La mano fredda', ['nives', 'ione'], 'luna', fianco('nives', 'ione', 4), `| Nives le tiene il polso e conta a bassa voce.
ione n| C'è?
nives n| C'è. È lento.
ione t| È troppo lento?
nives n| È lento come chi sta per dire una cosa importante. Non scrivo «troppo» da nessuna parte.
ione n| Quando curi qualcuno, che cosa pensi?
nives n| Alla cosa dopo. L'ago, il filo, l'acqua calda. Se penso alla persona mi tremano le mani.
ione f| Io invece penso solo alla persona. Le mani si arrangiano.
nives f| ...Allora facciamo a metà. Tu pensi. Io cucio.`);
N('lBulloni', 'Undici viti', ['zaira', 'latta'], 'bulloni', fianco('zaira', 'latta', 4), `teo a| Me ne mancano undici!
zaira n| Undici che cosa?
teo a| Viti! Del ginocchio di Latta! Ieri c'erano!
latta n| CONFERMO. CAMMINO STORTO. MI PIACE.
| Zaira apre la mano. Undici viti, in fila, pulite una per una.
zaira n| Erano spanate. Le ho cambiate stanotte. Queste sono quelle vecchie.
teo s| ...Hai rubato delle viti rotte e ne hai messe di buone?
zaira g| Se lo dici in giro, ti rubo gli occhiali.
latta f| REGISTRATO SOTTO: «FURTO ALL'INCONTRARIO».`);
N('lNucleo', 'La nota bassa', ['latta', 'ione'], 'nucleo', fianco('latta', 'ione', 4), `| Latta emette un ronzio. Ione, accanto, ne fa uno uguale. Si fermano insieme.
teo s| Che state facendo?
latta n| CONVERSIAMO.
teo n| Di cosa?
ione n| Dice che la pietra che ha dentro si sveglia sempre dalla parte sinistra. Come me.
teo t| Io l'ho rimesso insieme e non lo sapevo.
latta n| NON ME L'AVEVI CHIESTO. LEI SÌ.
| Teo apre il taccuino, gira una pagina nuova e scrive in alto: «Cose da chiedere a Latta». Si ferma con la matita in bocca.
teo f| ...Come stai?
latta f| BENE. SINISTRA.`);
N('lDieta', 'Cavolo, tre volte al giorno', ['nives', 'fosco'], 'dieta', fianco('nives', 'fosco', 4), `nives n| Meno sale a Brando. Ha la pressione di una caldaia.
fosco n| Il signor Brando senza sale diventa triste, dottoressa.
nives n| Triste è una diagnosi. Morto è un verbale.
| Fosco toglie un pizzico dalla pentola. Poi, con molta calma, aggiunge del limone.
fosco n| Ecco. Non se ne accorgerà.
nives s| Come lo sa?
fosco t| C'è stato un tempo in cui mettevo nei piatti cose di cui nessuno si accorgeva.
| Nives non sposta la sedia. Prende un cucchiaio e assaggia.
nives f| Più limone.
fosco f| ...Più limone. Subito.`);
N('lCannone', 'La mira', ['brando', 'milo'], 'volteggio', fianco('brando', 'milo', 4), `milo n| La prossima volta più in alto!
brando n| La prossima volta ti tengo per la caviglia.
milo a| Ma i tuoi lanci sono i migliori! Al circo ci mettevano tre uomini!
| Brando si massaggia la spalla. Guarda il ragazzino, che si è già addormentato a metà di una frase, con la bocca aperta.
mela n| Fa così solo con chi si fida. Con gli altri conta prima le uscite.
brando t| E se una volta lo lancio male?
mela n| Lui non ci pensa.
brando n| Ci penso io.
mela f| Appunto. Per questo non ci pensa.`);
N('lFlambe', 'Due dita di rhum', ['fosco', 'dragan'], 'flambe', fianco('fosco', 'dragan', 4), `dragan r| Cuoco! La salsa di ieri! Che cosa c'era dentro?
fosco n| Il suo rhum, capitano.
dragan s| ...Il mio rhum. Quello del '71? Quello per le grandi occasioni?
fosco n| Erano tutti vivi, ieri sera. Le è sembrata una piccola occasione?
| Dragan apre la bocca. La richiude. Guarda gli altri, uno per uno, e conta senza farsi vedere.
dragan t| No.
dragan f| Quanto ne resta?
fosco f| Due dita. Le tengo per domani.
dragan r| E dopodomani?
fosco n| Dopodomani, capitano, lei mi racconta dove se ne trova dell'altro.`);
N('lNeve', 'Rumore di passi', ['runa', 'saya'], 'cacciamuta', fianco('runa', 'saya', 4), `runa n| Tu non fai rumore. Perché?
saya n| Per rispetto. Il pavimento del maestro era antico.
runa n| Io perché se no scappa la cena.
| Camminano intorno al campo, nella neve, senza un suono. Dopo un giro si fermano nello stesso momento.
saya s| Come sapeva che mi sarei fermata?
runa n| Hai smesso di pensare forte.
saya n| Mi scusi.
runa n| Hai ricominciato.
| Dietro di loro Grigio pesta un ramo secco, apposta, e le guarda tutte e due.
runa f| Lui dice che siete noiose. Ha detto «siete». Ti ha contata nel branco.`);

// ---------------------------------------------------------------- Quello che viene dopo
N('lRicucito', 'Il punto numero sei', ['nives', 'brando'], 'urto', combo('urto', 3), `| Brando si guarda il braccio. Ci sono sei punti, dritti come un binario.
brando n| Il sesto l'hai fatto più largo.
nives n| Al sesto mi hai detto una cosa.
brando s| Io?
nives n| Avevi la febbre. Mi hai detto di andare a casa, che il turno lo finivi tu. Mi hai chiamato con il nome di un altro.
| Il fuoco si abbassa. Nessuno dei due mette altra legna.
brando t| ...E tu?
nives n| Ho detto «va bene, capo». E sono rimasta. Mi sembrava la terapia giusta.
| Brando si tira giù la manica, piano, sopra i sei punti.
brando t| Domani cucino io.
nives f| Cucini sempre tu.
brando f| Domani di più.`);
N('lLancio', 'A mezz\'aria', ['brando'], 'maglio', combo('maglio', 3), `aren n| Quando mi lanci, c'è un momento in cui non salgo e non scendo.
brando n| E che si vede?
aren n| Tutti. Siete piccolissimi. Nives che urla. Tu con le braccia ancora in su.
brando n| Le tengo su finché non tocchi terra.
aren s| Non mi puoi riprendere, da lì.
brando n| Lo so.
| Appoggia il martello contro il tronco. Adesso le mani sono vuote, e non sa bene dove metterle.
brando t| Una volta ho lasciato andare qualcuno e ho abbassato le braccia subito. Da allora le tengo su. È una cosa mia. Tu pensa ad atterrare.`);
N('lSveglia', 'Il primo che si alza', ['zaira', 'brando'], null, fianco('brando', 'zaira', 14), `brando n| Sei sveglia.
zaira n| No.
brando n| È la terza notte che mi alzo per il turno e il fuoco è già rifatto.
zaira n| Si vede che è un fuoco educato.
| Brando si siede dall'altra parte. Non fa domande. È il suo modo di farne una.
zaira n| Non dormo quando c'è gente. Da piccola, chi dormiva si svegliava senza scarpe.
brando n| Io non dormo dal Varco. Chi dormiva, quella notte, non si è svegliato.
| Per un po' parla solo la legna.
zaira t| Facciamo così. Stanotte faccio finta io di dormire, e tu guardi.
brando n| E domani?
zaira g| Domani ti insegno a fare finta. Sei negato.
| All'alba il fuoco è spento. Dormono tutti e due, seduti, con la bocca aperta. Qualcuno, forse Nives, gli ha messo addosso la stessa coperta.`);
N('lSarto', 'La finestra', ['zaira', 'fosco'], 'cenabuio', combo('cenabuio', 3), `zaira n| Quella finestra. Al terzo piano. L'hai lasciata aperta solo per me?
fosco n| Per diciannove.
zaira s| Diciannove?
fosco n| Ogni sera la aprivo, e la mattina dopo contavo i letti. Diciannove sono andati. Lei è stata la quarta.
zaira t| E gli altri che sono rimasti?
| Fosco asciuga lo stesso cucchiaio da un po'.
fosco t| Dicevano che faceva freddo, con la finestra aperta.
| Zaira gli toglie il cucchiaio di mano e lo mette con gli altri.
zaira n| Quando finisce tutto, li cerchiamo. I diciotto. Io so come si nascondono. Tu porti da mangiare.
fosco f| ...Per diciotto. Dovrò rivedere le dosi.`);
N('lLame', 'La mano sinistra', ['zaira'], 'gemelle', combo('gemelle', 3), `zaira n| Tu copri sempre a sinistra. Anche quando a sinistra non c'è niente.
aren n| Ci sei tu.
zaira n| Io so coprirmi da sola, tesoro. Lo faccio da quando avevo undici anni.
aren n| Lo so. Infatti non lo faccio perché non sai.
| Lei fa girare il coltello, una volta, due. Alla terza lo manca. Non le succede mai.
zaira s| ...
aren n| Tutto bene?
zaira n| Mi è scivolato.
zaira t| Non sono abituata. A sinistra c'era sempre un muro.`);
N('lCroce', 'Due bandiere', ['kasimir'], 'croce', combo('croce', 3), `kasimir n| All'accademia, l'affondo in due si fa soltanto con un compagno dello stesso reggimento. È scritto in grassetto.
aren n| Dobbiamo smettere?
kasimir n| Ho pensato di mandare una lettera al rettore.
aren s| E che cosa gli direbbe?
| Kasimir si toglie un guanto. Con un dito disegna nella cenere una croce, e in mezzo un punto.
kasimir n| Che il punto dove le due lame si toccano non è di nessuno dei due paesi. È largo circa così.
| Guarda il punto. È grande come un'unghia.
kasimir f| Come territorio è poco. Ma non ci è ancora morto nessuno.`);
N('lManuale', 'Capitolo otto', ['ottavia', 'kasimir'], 'falange', combo('falange', 3), `ottavia n| Hai anticipato. A metà del capitolo sette.
kasimir n| Vedevo Milo scoperto.
ottavia n| Il capitolo sette l'ho scritto io, e non prevede Milo.
kasimir n| Con rispetto, non prevede nessuno. L'ho riletto. Ci sono «unità», «pezzi», «perdite accettabili». Nemmeno un nome.
| Ottavia si fa dare la copia di Kasimir, consumata sugli angoli, la apre in fondo, dove ci sono le pagine bianche per le note. Intinge la penna.
ottavia n| Capitolo otto. Detta.
kasimir s| Io?
ottavia n| Lo sai a memoria e hai disobbedito lo stesso. Un parere ce l'avrai.
kasimir f| «Prima di tutto, si contano le persone. Per nome.»
ottavia n| Troppo sentimentale.
| Lo scrive uguale. Parola per parola.`);
N('lFerro', 'Una spalla sola', ['goran', 'brando'], 'doppiomaglio', combo('doppiomaglio', 3), `| Goran e Brando battono lo stesso pezzo di ferro, uno per volta. Non parlano. Il ritmo non sbaglia mai.
aren n| Che cosa state facendo?
goran n| Un cardine.
brando n| Una porta.
| Si guardano.
goran n| Un cardine.
brando n| Il cardine di una porta.
| Riprendono. Undici anni fa, forse, avrebbero fatto uguale. Nessuno dei due lo dice, e il martello di Brando per un colpo arriva tardi.
| Goran aspetta. Non batte il suo. Lo lascia arrivare.
goran n| Ecco.
brando t| ...Ecco.`);
N('lPrego', 'In guardia, prego', ['saya', 'oreste'], 'duescuole', combo('duescuole', 3), `oreste n| Signorina, oggi non avete chiesto scusa a nessuno.
saya s| Davvero? Mi scu...
| Si ferma. Si mette una mano sulla bocca.
oreste r| Ah! Per un pelo!
saya n| Ho detto «prego». A un signore molto grosso. Poi lui è caduto.
oreste n| E come vi siete sentita?
| Saya ci riflette a lungo, con le mani sulle ginocchia.
saya f| Alta.
oreste f| Leandro diceva che la buona scherma si vede da quello. Non da chi cade: da chi, dopo, sta più dritto.
saya n| E il signor Leandro era alto?
oreste g| Un tappo. Ma non se n'era mai accorto.`);
N('lAllieva', 'La torre scoperta', ['ottavia', 'ilaria'], 'allieva', combo('allieva', 3), `ottavia n| Oggi si è messa davanti lei. Al posto loro.
ilaria n| Sì.
ottavia n| Alla prima lezione mi disse che il comandante non si espone. L'ho scritto. Con la data.
ilaria n| Era una buona lezione. L'ho insegnata a molte persone. Alcune sono morte seguendola benissimo.
| Ottavia guarda la scacchiera. Prende il re e lo mette davanti ai pedoni. Sta malissimo.
ottavia n| Così si perde in quattro mosse.
ilaria n| Lo so.
ottavia n| E loro?
| Ilaria conta i pedoni, dietro al re. Ci sono tutti.
ilaria t| Zero.
| Ottavia non dice niente. Allunga la mano verso il re per rimetterlo a posto. Poi la ritira.
ottavia f| Lo lasci lì. Voglio guardarlo ancora un po'.`);
N('lNomi', 'Dal quarantadue in poi', ['nives', 'ilaria'], 'quarantuno', combo('quarantuno', 2, 'cap5'), `nives n| Oggi ti ho curata prima di pensarci.
ilaria n| Me ne sono accorta.
nives n| Mi sono arrabbiata dopo. Per circa un'ora.
ilaria n| Ed è passata?
nives n| No. Sta seduta lì.
| Indica un posto vuoto accanto al fuoco. Ilaria lo guarda, poi, con molta serietà, si sposta per farle spazio.
nives s| ...Hai fatto posto alla mia rabbia?
ilaria n| Mi sembrava che stesse scomoda.
| Nives ride, ed è una risata corta, quasi un colpo di tosse. Poi si asciuga gli occhi con il polso, come quando ha le mani sporche.
nives t| Non vuol dire niente.
ilaria n| No.
nives n| Passami le bende.`);

// ---------------------------------------------------------------- Due parole, dopo
export const DOPO = {
  'combo:rugiada': ['nives a| Mi hai lasciato tre passi dietro.', 'aren f| Due.'],
  'combo:maglio': ['brando n| Hai urlato, stavolta.', 'aren n| Era un grido di battaglia.'],
  'combo:gemelle': ['zaira g| Uno di quei quattro era mio, tesoro.', 'aren g| Il più storto.'],
  'combo:cannone': ['teo f| Traiettoria quasi perfetta!', 'brando n| Il «quasi» era il mio ginocchio.'],
  'combo:urto': ['brando t| Mi hai curato con un calcio.', 'nives n| Hai smesso di lamentarti. È guarito.'],
  'combo:novanta': ['ione s| L\'hai sentito anche tu? Prima ancora di farlo.', 'aren n| Un pochino.'],
  'combo:luna': ['ione n| È sempre così caldo, curare qualcuno?', 'nives f| Di solito no.'],
  'combo:bulloni': ['teo a| Quelli erano nuovi!', 'zaira n| Erano. Bella parola.'],
  'combo:nucleo': ['latta f| HO CANTATO.', 'ione f| Hai stonato benissimo.'],
  'combo:branco': ['runa n| Grigio dice che hai le zampe lunghe.', 'aren s| È un complimento?'],
  'combo:doppiomaglio': ['goran n| A tempo.', 'brando t| ...Sì. A tempo.'],
  'combo:gambetto': ['aren a| Potevi dirmelo, che l\'esca ero io.', 'ottavia n| Avresti fatto la faccia da esca.'],
  'combo:dieta': ['fosco n| Il cavolo ha funzionato, dottoressa.', 'nives n| Il cavolo funziona sempre. È quello il guaio.'],
  'combo:croce': ['kasimir n| Mezzo passo in ritardo.', 'aren n| Io o lei?'],
  'combo:falange': ['ottavia n| Pagina centododici.', 'kasimir f| Centotredici. Ho voltato.'],
  'combo:volteggio': ['milo r| Ancora! Ancora!', 'brando n| Ancora no.'],
  'combo:respiro': ['saya s| Ho dimenticato di respirare.', 'aren n| Anch\'io. Forse era quello il trucco.'],
  'combo:casavohl': ['selene n| Hai chiuso il gomito in ritardo.', 'kasimir f| Dal millesimo tentativo in poi lo faccio per farti contenta.'],
  'combo:flambe': ['dragan r| Le mie sopracciglia!', 'fosco n| Ricresceranno, capitano. La salsa no.'],
  'combo:cacciamuta': ['runa n| Non ti ho sentita.', 'saya f| Nemmeno io lei. È stato bello.'],
  'combo:sinistro': ['oreste r| Il piede! Lo stesso piede!', 'aren n| Allora non è sbagliato. È una scuola.'],
  'combo:duescuole': ['saya n| Prego.', 'oreste r| Così, signorina! Così!'],
  'combo:nessuno': ['zaira n| Tu eri a destra.', 'corvo n| Io non c\'ero.'],
  'combo:lezionefinita': ['ilaria n| Il piede era giusto.', 'aren t| Me l\'ha corretto qualcuno.'],
  'combo:quarantuno': ['nives n| Non parliamone.', 'ilaria n| No.'],
  'combo:tCasa': ['brando f| Come la prima sera, nel bosco.', 'nives n| La prima sera scappavi.', 'brando n| Appunto.'],
  'combo:tStato': ['ottavia n| Due minuti e nessuna obiezione. Lo metto a verbale.', 'kasimir n| Ne avevo una.', 'aren n| Anch\'io.'],
  'combo:tScuola': ['oreste r| Tre scuole! Un solo bersaglio!', 'saya n| Poverino.', 'aren f| Il piede, Oreste. Il piede.'],
  'combo:tForte': ['ilaria n| Turno del mattino. Presenti in tre.', 'nives n| Mancava qualcuno, ultimamente.', 'aren n| Oggi no.'],
  'combo:tOmbre': ['zaira g| Chi chiude la porta?', 'fosco n| Quale porta?', 'corvo n| Ecco. Così si fa.'],
  'combo:tOfficina': ['teo f| È esploso dove volevamo noi!', 'vera n| Con uno scarto del quattro per cento.', 'goran n| Il ferro ha retto. Il resto si scopa via.'],
  'combo:tNotte': ['celeste f| Ho contato fino a tre.', 'ione n| Bastava.', 'runa n| Grigio dice che russate.'],
  'combo:tSpettacolo': ['amalia f| L\'inchino! Non scordate l\'inchino!', 'milo r| Io ne ho fatti quattro!', 'dragan r| Io sono caduto. Ma con stile!'],
  'combo:tNobili': ['selene n| Oreste ha anticipato.', 'oreste r| Di quarant\'anni, signora!', 'kasimir f| È passato comunque.'],
  'combo:tFuoco': ['dragan t| Quel barile aveva dodici anni.', 'brando n| Era buono?', 'goran n| Bruciava bene.'],
  'combo:tMensa': ['amalia f| E ora, il secondo!', 'nives n| Il secondo è cavolo.', 'fosco n| Il secondo è sempre cavolo.'],
  'combo:tMente': ['vera n| La previsione era esatta.', 'ottavia n| La previsione era mia.', 'corvo g| Io gliel\'avevo detto. Al contrario.'],
  'salva:nives:brando': ['brando n| Stavo bene.', 'nives a| Eri orizzontale.'],
  'salva:nives:zaira': ['zaira t| Ti devo un favore. Odio dovere favori.', 'nives n| Restituiscimi le forbici e siamo pari.'],
  'salva:nives:aren': ['aren n| Quante volte mi hai ricucito?', 'nives n| Ho smesso di contare. No, non è vero. Tante.'],
  'salva:nives:kasimir': ['kasimir n| Non era obbligata.', 'nives n| Lo so benissimo che cosa non sono obbligata a fare.'],
  'salva:nives:ilaria': ['ilaria s| Perché?', 'nives n| Non chiedermelo adesso.'],
  'salva:ione:aren': ['aren n| Ho sentito freddo. Poi no.', 'ione t| Non farlo più. Cadere, dico.'],
  'salva:celeste:brando': ['celeste n| Respiri male, Brando.', 'brando n| Dopo una botta così, è già tanto se respiro.'],
  'fianco:brando+nives': ['brando n| Quante ne abbiamo fatte, insieme?', 'nives n| Troppe. Mangia.'],
  'fianco:aren+zaira': ['zaira n| Sai che sei la persona con cui ho litigato meno, quest\'anno?', 'aren f| Quante volte?'],
  'fianco:brando+zaira': ['brando n| Sinistra tua, destra mia.', 'zaira g| Pensavo non l\'avresti mai imparato, vecchio.'],
  'fianco:kasimir+nives': ['nives n| Oggi si è messo davanti a me.', 'kasimir n| Passavo di lì.'],
  'fianco:brando+goran': ['brando n| Undici anni.', 'goran n| Undici. E oggi.'],
  'fianco:aren+latta': ['latta f| SCONTRI INSIEME: MOLTI. VOGLIO CONTINUARE A NON CONTARLI.', 'aren f| Affare fatto.'],
};
