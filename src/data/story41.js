// Mentono tutti: dialoghi, verbali e finali. ATTENZIONE: contiene tutta la trama di questa storia, e viene dopo la storia principale.
// Selene in licenza, in un paese che le mente. Fermi nella storia principale: dà la caccia ai bugiardi per mestiere, suo fratello aveva disertato e scriveva lettere senza spedirle, dorme quattro ore e domani proverà cinque (story3.js, chats).
// Ogni sera un verbale (bugie.js). Com'è andata sta in S.flags.verbSl: 2 al primo colpo, 1 dopo, 0 mai.
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { bugie } from '../bugie.js';

export const PALCHI41 = {};
const palco = (C, id) => PALCHI41[id](C);
export const NOMI41 = { seleneSl: 'Selene', filoSl: 'Filomena', nandoSl: 'Nando', ginoSl: 'Gino', cesiraSl: 'Cesira', amilSl: 'Maestro Amilcare', nunzSl: 'Nunzia', orlacSl: 'Orlac', cercaSl: 'Cercatore' };
export const giornoSl = () => S.flags.giornoSl || 0, verbSl = n => S.flags.verbSl?.[n], vistoSl = k => !!S.flags.vistiSl?.[k];

// ---------------------------------------------------------------- Le cose del paese: tre al giorno, e ognuna è un riscontro per la sera
export const COSE41 = [
  { buca: ['Nella buca della posta c\'è una ragnatela intera.', `| La buca delle lettere. Dentro c'è una ragnatela, grande, completa, con un ragno che ha l'aria di pagare l'affitto.\nseleneSl n| Due anni, almeno. Da qui non è mai passata nessuna lettera.\nseleneSl n| Irregolarità.`],
    lavagna: ['Sulla lavagna: «un\'altro». Con l\'apostrofo.', `| La lavagna della scuola. «*Domani è un'altro giorno.*» La scritta è vecchia. Nessuno l'ha mai cancellata.\nseleneSl n| L'apostrofo è un errore. È anche una firma.\n| Sotto, ventisei bambini l'hanno copiata. Tutti giusti. Cioè sbagliati.`],
    fiato: ['La locandiera ha inchiostro sul mestolo.', `| Dalla finestra della locanda si vede la cucina. Appeso accanto ai coperchi c'è un mestolo. Sul manico, un'impronta di pollice, nera.\nseleneSl n| O la zuppa è di seppia, o qualcuno qui scrive mentre cucina.`] },
  { campana: ['La campana batte tre colpi di troppo.', `@sfx bell ; wait 400 ; sfx bell ; wait 400 ; sfx bell\n| Sono le nove. La campana ha suonato dodici volte.\nseleneSl n| Tre di troppo.\n| «Sempre tre», dice una voce da sotto una finestra. «Dal temporale del '61. Uno ci si affeziona.»`],
    sentiero: ['Un sentiero sale al rifugio. Ci passa qualcuno.', `| Dietro l'ultima casa parte un sentiero, su per il bosco. In cima si vede un tetto.\n| L'erba è piegata. Sempre dallo stesso piede, sempre un po' più a sinistra.\nseleneSl n| Zoppica. O porta qualcosa di pesante e non vuole farlo suonare.`],
    calza: ['Una calza sola ad asciugare. Da uomo.', `| Al filo di Filomena sono stesi due grembiuli, un lenzuolo e una calza da uomo. Una.\nseleneSl n| Una calza per volta. Così, se qualcuno chiede, è un ricordo.\nseleneSl t| ...È quello che avrei risposto io.`] },
  { fumo: ['Ieri dal rifugio usciva fumo. E la caccia è chiusa.', `| Dal tetto del rifugio esce un filo di fumo. Orlac l'ha già segnato sul suo taccuino, con l'ora. Accanto ha scritto: «*Caccia chiusa. Quindi non cacciatori.*»\nseleneSl n| Quindi non si può dire che lassù non c'è nessuno.`],
    forno: ['Dal forno mancano due pani al giorno. È scritto sul registro.', `| Il registro del forno. Ogni mattina, due pani segnati e non pagati. Orlac ci ha messo sopra il pollice, e ci è rimasto.\nseleneSl n| Quindi non si può dire che non manca niente.`],
    pollaio: ['Il pollaio è vuoto: la volpe, a Pasqua.', `| Il pollaio di Nunzia. Una piuma, una ciotola asciutta e un cartello: «La volpe. A Pasqua. Che Dio la strozzi.»\nseleneSl n| Quindi non si può dare la colpa alle galline.`] },
];
const riscontri = n => Object.entries(COSE41[n]).filter(([k]) => vistoSl(k)).map(([, v]) => v[0]);

// ---------------------------------------------------------------- I verbali
const CHI = ['cesira', 'amil', 'nunzia', 'gino', 'posta'], VERI1 = { gino: w => w === 'posta', cesira: w => w !== 'cesira', amil: w => w === 'cesira' || w === 'nunzia', nunzia: w => w !== 'cesira' && w !== 'nunzia' };
// I posti: che cosa si può dire di ognuno
const POSTI = { porto: ['tanti', 'caldo', 'mare'], capitale: ['tanti', 'caldo', 'lampioni'], miniera: ['tanti', 'caldo'], rifugio: ['tre'] }, VERI2 = { prima: 'tanti', seconda: 'caldo', terza: 'mare', quarta: 'tre', quinta: 'lampioni' };
export const VERBALI = [
  { titolo: 'Chi ha scritto la lettera?', dice: 'Quattro risposte. Una sola è vera. Segna chi mente.', segna: 'Mente', quante: 3, voci: [
    { id: 'gino', n: 'Gino, il postino', t: '«È arrivata con la posta, stamattina.»' }, { id: 'cesira', n: 'Cesira, la locanda', t: '«Io non l\'ho scritta.»' }, { id: 'amil', n: 'Amilcare, il maestro', t: '«È stata Cesira. Oppure Nunzia.»' }, { id: 'nunzia', n: 'Nunzia, il forno', t: '«Non è stata una donna.»' }],
    no: L => CHI.some(w => Object.keys(VERI1).every(k => VERI1[k](w) !== L.includes(k))) ? null : 'Non torna: con queste risposte non può averla scritta nessuno.' },
  { titolo: 'Cinque lettere', dice: 'Quattro sono inventate, una no. In qualunque posto sia, solo la sua può dire il vero.', posti: ['Al porto si è in tanti, al caldo, sul mare.', 'Nella capitale si è in tanti, al caldo, coi lampioni.', 'In miniera si è in tanti, al caldo.', 'Al rifugio si è soli, al freddo, e si sente la campana.'], segna: 'Vera', quante: 1, voci: [
    { id: 'prima', n: 'La prima', t: '«Siamo in tanti, e la minestra è buona.»' }, { id: 'seconda', n: 'La seconda', t: '«Dormo al caldo.»' }, { id: 'terza', n: 'La terza', t: '«Di notte si sente il mare.»' }, { id: 'quarta', n: 'La quarta', t: '«La campana ne batte sempre tre in più.»' }, { id: 'quinta', n: 'La quinta', t: '«Hanno acceso i lampioni, sembra giorno.»' }],
    no: ([k]) => Object.values(POSTI).some(P => Object.entries(VERI2).every(([j, c]) => P.includes(c) === (j === k))) ? null : 'Non torna: dovunque sia, sarebbe vera anche un\'altra.' },
  { titolo: 'Una bugia che regga', dice: 'Orlac li interroga uno per volta. Scegli tu che cosa dicono: devono poter essere vere tutte insieme.', voci: [
    { id: 'cesira', n: 'Cesira: chi c\'è al rifugio?', t: ['«Nessuno. È chiuso da anni.»', '«Dei cacciatori di passaggio.»', '«Ci va Gino, a fumare la pipa di nascosto.»'] },
    { id: 'nunzia', n: 'Nunzia: e i due pani?', t: ['«Li do alle galline.»', '«Gino. Mangia come due.»', '«Non manca nessun pane.»'] },
    { id: 'gino', n: 'Gino: ieri dov\'eri?', t: ['«A letto, col raffreddore.»', '«Al rifugio. Non lo dica a mia moglie.»', '«A valle, con la posta.»'] },
    { id: 'amil', n: 'Amilcare: conferma?', t: ['«Ieri Gino mi ha portato il giornale, a valle.»', '«Gino? Non ha mai fumato in vita sua.»', '«Gli ho detto mille volte di smettere, con quella pipa.»'] }],
    no: s => s.cesira === 0 ? 'Non regge: dal rifugio usciva fumo.' : s.nunzia === 2 ? 'Non regge: i pani mancano, c\'è il registro.' : s.nunzia === 0 ? 'Non regge: di galline non ce n\'è più una.' : s.cesira === 1 ? 'Non regge: la caccia è chiusa, e Orlac ha contato gli stivali.' : s.gino !== 1 ? 'Non regge: Gino non può essere in due posti.' : s.amil === 0 ? 'Non regge: il maestro lo mette a valle.' : s.amil === 1 ? 'Non regge: allora al rifugio che cosa ci fa, senza pipa?' : null },
];
async function verbale(n) { const r = await bugie({ ...VERBALI[n], sa: [...VERBALI[n].posti || [], ...riscontri(n)] }); (S.flags.verbSl ||= [])[n] = r.voto; return r.voto; }

// ---------------------------------------------------------------- Prima: la licenza
export async function apertura(C) {
  await palco(C, 'piazza'); C.music('villaggio'); await C.fade(0, 1400);
  await D(C, `| Pietralenta. Undici case, una campana, un forno. Selene Vohl ci è arrivata stamattina, in licenza, per la prima volta in nove anni.
    | La valigia gliel'ha fatta suo fratello. Dentro c'erano una coperta, un cuscino e un biglietto: «*Dormi.*»
    seleneSl n| È un ordine. Lo eseguirò dalle ventidue alle tre.
    cesiraSl f| Benvenuta! Qui non succede mai niente!
    seleneSl n| Non l'ho chiesto.
    cesiraSl s| ...Era per dire.
    seleneSl n| Annotato.
    @wait 300
    ginoSl n| Posta! È arrivata la posta! Una lettera per Filomena!
    nunzSl n| Oh, che bello. È di suo figlio.
    amilSl n| Che sorpresa.
    | Lo dicono tutti e tre guardando Selene. Nessuno guarda la lettera.
    seleneSl n| È asciutta.
    ginoSl s| Prego?
    seleneSl n| Ha piovuto tutta la notte. Lei è bagnato fino alle ginocchia. La lettera è asciutta.
    @wait 500
    ginoSl n| ...La tengo sul cuore.
    seleneSl c| Tre bugie in un minuto. Sono in licenza da quattro ore.`);
}

// ---------------------------------------------------------------- Le sere, in cucina da Filomena
export const TONI = ['Leggerla così com\'è', 'Leggerla correggendo l\'apostrofo', 'Restituirla senza leggerla'];
async function sera1(C) {
  await palco(C, 'cucina'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| La cucina di Filomena. Ogni volta che arriva una lettera, il paese si siede qui ad ascoltarla. Filomena ha sessantacinque anni e dice che gli occhi non le servono più.
    filoSl f| Lei è quella nuova. Ha una bella voce diritta. Me la legge lei?
    cesiraSl s| No! Cioè, la leggo sempre io.
    filoSl n| Appunto. Sentiamo un'altra voce.
    | Selene apre la busta. «*Cara mamma. Qui si mangia bene. Ieri era brutto, ma domani è un'altro giorno.*»
    | Un'altro. Con l'apostrofo. Quattro persone smettono di masticare.`);
  const r = await C.choose('Filomena aspetta.', TONI); S.flags.tonoSl = r;
  await D(C, [`| Selene legge. Arriva all'apostrofo e lo legge, che non è facile.\nfiloSl f| È proprio lui. L'ha sempre scritto così.\namilSl t| Eh. Chissà chi gliel'ha insegnato.`,
    `| Selene legge. All'apostrofo si ferma, e lo salta.\nfiloSl n| Un momento. Che cosa ha tolto?\nseleneSl s| ...Un segno.\nfiloSl n| Lo rimetta. Ci tengo.`,
    `seleneSl n| Non leggo documenti di cui non conosco l'autore.\n| Il silenzio dura quanto una zuppa. Poi Filomena allunga la mano e trova la sua, sul tavolo, senza cercarla.\nfiloSl n| Allora lo trovi. E poi torni a dirmi se scrive bene.`][r]);
  await D(C, `| Fuori, Selene li mette in fila contro il muro. Con garbo.
    seleneSl n| Una domanda sola. Chi l'ha scritta?`);
  const v = await verbale(0);
  await D(C, [`| Non torna. Selene rilegge gli appunti tre volte. È Cesira a cedere, da sola, perché il silenzio è troppo lungo.\ncesiraSl t| Io! Io, va bene? Stasera toccava a me!`, `seleneSl n| Cesira.\ncesiraSl t| ...Come ha fatto?\nseleneSl n| Per esclusione. È triste, ma funziona.`, `seleneSl n| Cesira. Ha l'inchiostro sul pollice e mente respirando.\ncesiraSl t| Mia madre me lo diceva sempre.`][v] + `
    seleneSl n| «Toccava»?
    nunzSl t| Facciamo a turno. Il lunedì io.
    ginoSl t| Il giovedì io. Le mie vengono corte.
    amilSl t| Nando è partito soldato tre anni fa. Dopo un anno, più niente. Lei veniva alla buca tutte le mattine. *Tutte*. Con lo scialle buono.
    cesiraSl t| Così una mattina gliene abbiamo fatta trovare una.
    | Selene ha il taccuino aperto. La penna è ferma.
    seleneSl n| È falsificazione di corrispondenza militare. In quattro. Per due anni.
    ginoSl n| E adesso?
    seleneSl n| Adesso sono le ventitré. Sono in ritardo di un'ora sul sonno.
    @wait 600
    | Quella notte dorme quattro ore. Le altre le passa a contare le madri che scrivevano al suo ufficio. Otto. Ci sono sere in cui avrebbe voluto un paese così anche lei.`);
}
async function sera2(C) {
  await palco(C, 'notte'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| La sera dopo Filomena tira fuori la scatola. Cinque lettere, le più consumate.
    filoSl n| Me le tenga lei, stanotte. Mi dica se sono in ordine.
    seleneSl n| In ordine di data?
    filoSl n| Di mano.
    @wait 500
    | Selene la guarda. Filomena sta spezzando il pane, e sorride al pane.
    | Filomena si addormenta sulla sedia. O fa finta. Selene mette le lettere una accanto all'altra. Cesira, Nunzia, Gino, Amilcare: le grafie ormai le riconosce. Ne resta una.
    seleneSl s| Questa non è di nessuno.
    seleneSl n| Quattro sono inventate. Una no.`);
  const v = await verbale(1);
  await D(C, [`| Non torna. Allora fa quello che fanno le persone, invece di quello che fanno i verbali. Apre la finestra, e ascolta.`, `| Torna. Selene resta con il dito sulla riga.`, `| Torna. Al primo colpo. Vorrebbe che non tornasse.`][v] + `
    @sfx bell ; wait 350 ; sfx bell ; wait 350 ; sfx bell ; wait 700
    seleneSl n| Tre in più. Questa campana si sente da un posto solo.
    seleneSl t| È qui. È sempre stato qui.
    @music brina`);
  await C.fade(1, 700); await palco(C, 'sentiero'); await C.fade(0, 700);
  await D(C, `| Di notte il sentiero è ripido. A metà, due uomini con una lanterna misurano un'impronta.
    cercaSl s| Ehi. Lei di chi è?
    seleneSl n| Mia.
    cercaSl n| Cerchiamo un disertore. C'è una taglia. Il capo arriva domani. Se ci aiuta, si divide.
    seleneSl n| In parti uguali?
    cercaSl f| Ovvio che no.
    seleneSl n| Onesto. Peccato.`);
  await C.battle('cercaSl'); await palco(C, 'gradino'); await C.fade(0, 600);
  await D(C, `| I due scendono a valle legati con lo spago della posta. In cima, dal rifugio, qualcuno ha guardato tutto e non è scappato.
    nandoSl n| La gamba non mi va. Altrimenti sarei già in Kharsa.
    seleneSl n| Nando di Filomena. Diserzione. Due anni.
    nandoSl t| Due anni e tre mesi. Ci hanno detto di sparare a un paese. Aveva undici case e una campana. Ho contato le case, e poi ho messo giù il fucile.
    | Selene ha le manette. Le ha sempre. Le pesano in tasca come un secondo orologio.
    seleneSl n| Sua madre crede che lei sia lontano.
    nandoSl n| Mia madre mi lascia due pani e una calza. Una per volta.
    @wait 600
    seleneSl s| ...*Lei* lo sa.
    nandoSl t| Dal primo giorno. Ma il paese le aveva già scritto la prima lettera. Erano così contenti di avercela fatta. Non se l'è sentita di dirglielo.
    seleneSl s| Loro mentono a lei. Lei mente a loro.
    nandoSl f| Tutti i giovedì. Poi mi porta la minestra avanzata, e mi racconta che cosa sto facendo in capitale.
    @wait 500
    | Selene si siede sul gradino. È la prima volta che le capita un reato dove la vittima è d'accordo.
    seleneSl t| Mio fratello mi scriveva. Non spediva. Io andavo in giro per l'Impero a chiedere dov'era, e nessuno aveva il coraggio di mentirmi.
    nandoSl n| È un peccato?
    seleneSl c| Quella notte avrei preferito una lettera con l'apostrofo.
    | Dorme cinque ore, sul gradino del rifugio, con la schiena contro la porta. Nando le mette sopra la coperta. Non lo mette a verbale nessuno.`);
}

// ---------------------------------------------------------------- Il terzo giorno: una bugia fatta bene
export const DOVE = ['«A casa. Stasera. Dalla porta.»', '«Qui. Finché serve. E io non l\'ho vista.»'];
async function giorno3(C) {
  await palco(C, 'interroga'); C.music('lama'); await C.fade(0, 900);
  await D(C, `| Orlac è arrivato all'alba, con un registro grosso e gli stivali puliti. Paga le taglie, e ci guadagna sopra.
    orlacSl f| Un'inquisitrice! Che fortuna. Lei riconosce una bugia a dieci passi, dicono.
    seleneSl n| A dodici.
    orlacSl f| Allora faremo presto. Li interrogo io, uno per volta. Lei mi fa un cenno quando mentono.
    | Dietro di lui, quattro persone la guardano. Hanno la faccia di chi ha studiato la parte sbagliata.
    seleneSl n| Mi dia dieci minuti con i testimoni. Per procedura.
    @wait 400
    | In dieci minuti Selene fa una cosa che non ha mai fatto. La fa come fa tutto: bene, e con metodo.
    seleneSl d| Voi mentite malissimo. Ognuno per conto suo. Una bugia è come una casa: se la costruiscono in quattro, qualcuno deve tenere il disegno.
    ginoSl s| Ci sta aiutando?
    seleneSl n| Sto raccogliendo gli elementi.`);
  const v = await verbale(2);
  await D(C, [`| Orlac ascolta. Alla terza risposta smette di scrivere e comincia a sorridere.
      orlacSl g| Non ce n'è una che vada d'accordo con l'altra. Che paese adorabile. Lassù c'è lui.
      orlacSl a| E lei non ha fatto nemmeno un cenno, inquisitrice.
      seleneSl n| Mi prudeva la mano.`,
    `| Orlac ascolta. Una volta alza un sopracciglio, poi lo riabbassa. Le risposte si incastrano, con un po' di spago.
      orlacSl n| Una pipa.
      ginoSl n| Una pipa.
      orlacSl g| E per una pipa un'inquisitrice cammina di notte fino a un rifugio e mi lega due uomini?`,
    `| Orlac ascolta. Scrive tutto. Alla fine chiude il registro, perché non c'è una riga da sottolineare.
      orlacSl n| Una pipa. Due pani. Un raffreddore che non c'è. È tutto in ordine.
      seleneSl n| Gliel'ho detto. È un paese dove non succede niente.
      orlacSl g| Sa che cosa ho imparato, in vent'anni? Che la verità ha sempre una sbavatura. Questa è *perfetta*. L'ha scritta lei.`][v] + `
    orlacSl a| Il rifugio lo brucio io, vuoto o pieno. Se è vuoto, chiedo scusa a una pipa.
    @music brina ; sfx passo ; wait 500`);
  await palco(C, 'scende'); await C.fade(0, 400); await D(C, `
    | Dal sentiero scende un uomo che zoppica. Ha in mano un tamburo da campo, e nessuna intenzione di farsi trovare da un altro.
    nandoSl d| C'è mia madre, in quella casa. Il fuoco non lo accende nessuno.
    seleneSl n| Le avevo detto di stare su.
    nandoSl n| Non me l'aveva detto.
    seleneSl n| Era sottinteso. Si metta alla mia destra.`);
  await C.battle('orlacSl');
  await palco(C, 'dopo'); C.music('memoria'); await C.fade(0, 600);
  await D(C, `| Il registro di Orlac è caduto in una pozzanghera. Le taglie si sciolgono una sull'altra, e per un momento valgono tutte uguale.
    orlacSl t| Lei è finita, Vohl. Lo scriverò. Un'inquisitrice che mente.
    seleneSl n| Scriva pure. L'archivio è mio. Le darò un numero, e poi lo perderò.`);
  await palco(C, 'casa'); await C.fade(0, 400); await D(C, `
    | Orlac se ne va a piedi. Il paese guarda Nando. Nando guarda una finestra accesa.
    ginoSl s| Ma... tu eri...
    nunzSl s| E noi per due anni...
    amilSl t| Con l'*apostrofo*...
    nandoSl f| Belle, però. La gallina che impara a nuotare era tua, Gino?
    ginoSl t| ...Ti è piaciuta?
    | Poi si voltano tutti verso Selene. È una cosa che la gente fa spesso. Di solito, però, ha paura.
    nandoSl n| Allora? Dove vado?`);
  if (!v) await D(C, `| Selene guarda la pozzanghera. Il registro è bagnato, ma prima di cadere l'hanno letto in tre.
    seleneSl t| Lontano. Qui la cercheranno ancora.
    nandoSl n| Quanto lontano?
    seleneSl n| Dove parlano strano.`);
  const r = v ? await C.choose('Nando aspetta una risposta. Una vera.', DOVE) : 2; S.flags.doveSl = r; if (v) await D(C, [`seleneSl n| Bussi due volte. Sua madre ci sente benissimo. È solo cieca quando le conviene.`, `seleneSl n| È una menzogna, ed è la prima che dico in vita mia. Ne abbia cura.`][r]);
  await C.fade(1, 900); await finale(C);
}

// ---------------------------------------------------------------- I finali
export const versoSl = () => verbSl(2) === 0 ? 3 : S.flags.doveSl === 0 ? 1 : 2;
const FINI = {
  1: [['giovedi', `| Giovedì sera. Il paese è seduto in cucina. Sul tavolo c'è una lettera, perché è giovedì.
    filoSl n| Chi la legge?
    @sfx hit ; wait 500 ; sfx hit ; wait 900
    | Due colpi. Filomena posa il pane. Non corre. Si mette lo scialle buono, quello della buca, e va ad aprire.
    @sfx door ; wait 400`], ['tavola', `
    filoSl n| Sei in ritardo per la minestra.
    nandoSl t| Due anni e tre mesi.
    filoSl t| È ancora calda.
    @wait 800
    | Cinque persone piangono, e quattro cercano di spiegare. Filomena alza una mano.
    filoSl f| Lo so. Lo sapevo. Siete stati bravissimi. La gallina che nuota l'ho riletta undici volte.
    cesiraSl s| *Lei* sapeva?!
    filoSl n| Vi serviva tanto.
    | Nando prende la lettera dal tavolo e la legge a voce alta, seduto al suo posto. «Cara mamma. Qui si mangia bene.» Si ferma. Guarda il piatto.
    nandoSl f| Questa è vera.
    | Selene ha il taccuino aperto. Scrive una riga e lo chiude: «*Pietralenta. Nessuna irregolarità.*»
    @wait 500
    | Dorme nove ore. Alle dieci del mattino la campana ne batte tredici. Non la sente.`]],
  2: [['giovedi2', `| Giovedì sera. Il paese è seduto in cucina. Sul tavolo c'è una lettera, perché è giovedì. Sul davanzale ci sono due pani, e una calza.
    filoSl n| Questa di chi è?
    | Nessuno lo sa. Cesira guarda Nunzia. Nunzia guarda Gino. La grafia è dritta come un cancello.
    amilSl n| «Cara signora. Suo figlio sta bene. La gamba migliora. Ho verificato di persona, due volte. Si copra. Domani è un'altro giorno.»
    @wait 600
    | Un'altro. Con l'apostrofo. Il maestro si toglie gli occhiali e li pulisce per molto tempo.
    filoSl f| È di quella con la voce diritta.
    filoSl t| L'ha messo apposta. Quella, un apostrofo sbagliato, se l'è dovuto *imporre*.
    @wait 700
    | In quel momento Selene è in viaggio, su un carro di fieno. Sul taccuino ha scritto: «*Pietralenta. Nessuna irregolarità.*» È la prima riga falsa di tutto l'archivio dell'Impero. L'ha riletta tre volte, per vedere se faceva male.
    | Non faceva male.
    | Poi si addormenta. Nove ore. Il carrettiere fa il giro lungo, per non svegliarla.
    | Ogni giovedì, da allora, in un paese di undici case arriva una lettera in più. Con la posta. Quella vera.`]],
  3: [['addio', `| Il registro è bagnato, ma due uomini sono scesi a valle, e la voce è scesa con loro. Nando non può restare. Lo sa lui, lo sa Filomena, lo sa la campana.
    filoSl n| Ti ho messo due calze. Due.
    nandoSl t| Mamma.
    filoSl n| Vai, che poi piove.
    | Selene lo accompagna fino al confine. A ogni guardia mostra il distintivo e dice: «È con me.» È la bugia più corta che conosce.
    seleneSl t| La casa era storta. L'ho disegnata male.
    nandoSl f| Per essere la prima, stava in piedi.
    @wait 800`], ['posta', `
    | Un mese dopo, a Pietralenta, il ragno trasloca. Nella buca c'è una lettera. È bagnata.
    ginoSl s| È arrivata. È arrivata *davvero*. Con la posta!
    | In cucina la legge Cesira, piano. «Qui si parla strano. Ho un letto e un lavoro. Domani è un'altro giorno.»
    filoSl t| È proprio lui.
    | E questa volta, a tavola, non mente nessuno.
    @wait 500
    | Selene lo viene a sapere da Gino, per lettera. La mette in tasca, al posto delle manette. Quella notte dorme nove ore.`]],
};
async function finale(C) {
  const f = versoSl(); C.music(f === 1 ? 'villaggio' : 'ninna'); for (const [q, t] of FINI[f]) { await palco(C, q); await C.fade(0, 900); await D(C, t); } await C.fade(1, 1200);
  chiudi('bugie', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('bugie').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const sere = [sera1, sera2, giorno3];

// ---------------------------------------------------------------- Di giorno, in piazza
export const OBIETTIVI41 = ['Guardati intorno, poi bussa da Filomena', 'Guardati intorno, poi torna da Filomena', 'Trova che cosa sa Orlac, poi parla con lui'];
const T3 = (...L) => C => D(C, L[Math.min(giornoSl(), L.length - 1)]);
export const GENTE41 = {
  cesiraSl: T3(`cesiraSl n| Dorma quanto vuole! Colazione alle otto. O alle nove. O alle dieci!\nseleneSl n| Alle tre.\ncesiraSl s| Del *pomeriggio*?`, `cesiraSl t| Non ci denunci. Scrivere mi piace. Nella mia, Nando ha una fidanzata. Si chiama Clara. Ormai ci sono affezionata.`, `cesiraSl t| Se mi interroga quello io svengo. Lo so già. Ho messo un cuscino dietro la porta.`),
  ginoSl: T3(`ginoSl n| Due anni che faccio il postino. Prima facevo il postino, ma con la posta.\nseleneSl n| Prego?\nginoSl s| Niente!`, `ginoSl n| Le mie sono corte. «Sto bene, ciao.» Una volta però ho messo una gallina che impara a nuotare. Mi è venuta fuori così, non so da dove.`, `ginoSl t| Io non fumo.\nseleneSl n| Da oggi sì.`),
  amilSl: T3(`amilSl n| Quarant'anni di scuola. Tutto il paese ha imparato a scrivere da me.\nseleneSl n| Si vede.\namilSl f| Grazie!`, `amilSl t| «Un'altro». L'ho insegnato a tre generazioni. Me ne sono accorto l'anno scorso.\nseleneSl n| E non l'ha corretto.\namilSl t| Se lo correggo, le lettere vecchie sembrano false.`, `amilSl d| Sono pronto a dichiarare qualunque cosa. Con la massima sintassi.`),
  nunzSl: T3(`nunzSl n| Due pani? Che due pani? Nessuno ha parlato di due pani.\nseleneSl n| Infatti.`, `nunzSl n| Nella mia, Nando fa il fornaio in capitale. Io volevo solo che imparasse a impastare. Da vivo non ne ha mai voluto sapere.\nnunzSl s| ...Ho detto «da vivo»?`, `nunzSl a| Quello lì ha messo il pollice sul mio registro. Il *pollice*. Adesso c'è della marmellata sul martedì.`),
};
