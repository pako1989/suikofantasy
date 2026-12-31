// La versione ufficiale: dialoghi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Un'archivista copia la cronaca di una battaglia famosa e trova un errore. Ogni scontro si gioca due volte, sullo stesso campo: prima come lo racconta il libro, poi com'è andato. Nessun gioco nuovo: frasi da verbale (bugie.js) e la stessa notte in due (appaia.js).
// A che punto si è in S.flags.attoVu (0-4), cose viste in visVu, com'è andata coi documenti in torniVu (0-2), se si è lasciato raccontare il Generale in soleVu, se si è detto subito a Iolanda in dettoVu, che cosa si leggerà in leggeVu (0 il quaderno, 1 la cronaca, 2 la riga in più).
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { bugie } from '../bugie.js';
import { appaia } from '../appaia.js';

export const PALCHI61 = {};
const palco = async (C, id, ms = 500) => { await PALCHI61[id](C); await C.fade(0, ms); };
export const NOMI61 = { erminiaVu: 'Erminia', oddoneVu: 'Maestro Oddone', pieroVu: 'Pierino', pieroGVu: 'Pierino', bimbaVu: 'Apprendista', iolandaVu: 'Iolanda', ansoVu: 'Generale Berlinghieri', armidaVu: 'Armida', bremaVu: 'Ambasciatrice Holst',
  dalmaVu: 'Sergente Corsi', dalmaOVu: 'Dalmazio Corsi', armidaGVu: 'Armida', micheVu: 'Michelino', get bremaGVu() { return S.flags?.attoVu ? 'Brema Holst' : 'Una con gli occhiali'; }, ansoGVu: 'Generale Berlinghieri', iolaBVu: 'Bambina', cacciaVu: 'Cacciatore ducale', torciaVu: 'Cacciatore con la torcia', zappaVu: 'Uno di Orslan', lumeVu: 'Uno con la lanterna',
  ansoLVu: 'Il Generale', micheLVu: 'L\'Alfiere', quaraVu: 'Uno dei Quaranta', dalmaLVu: 'Il Traditore', lupoVu: 'Il Lupo di Orslan', ordaVu: 'Guerriero dell\'Orda', ululaVu: 'Arciere dell\'Orda' };
export const attoVu = () => S.flags?.attoVu || 0, vistoVu = k => !!S.flags?.visVu?.[k], sa = () => !!S.flags?.dettoVu, sole = () => !!S.flags?.soleVu;

// ---------------------------------------------------------------- Primo giorno: il capitolo uno
export async function apertura(C) {
  await palco(C, 'archivio', 1200);
  await D(C, `| Montefosco è famosa per una battaglia. Ha anche una statua della battaglia, un'osteria della battaglia e una torta della battaglia, che è secca.
    | Fra tre giorni sono trent'anni. In piazza si leggerà la Cronaca, come sempre, e ne serve una copia nuova. Quella vecchia si è consumata sulle pagine belle.
    erminiaVu n| Qui manca una virgola.
    oddoneVu r| Dopo trent'anni?
    erminiaVu n| Mancava anche prima. Non l'ha detto nessuno.
    | Erminia lavora in Archivio da undici anni. Legge ogni parola come se le dovesse dei soldi.
    | Il Maestro Oddone le passa la bozza corretta. Ha il taglio della mano sinistra nero d'inchiostro, come sempre.
    pieroVu f| Posso leggere? Quest'anno tocca a me! La so tutta. Faccio anche le voci.
    oddoneVu n| Dal principio, allora. E non saltare.
    @>walk pieroVu 9 7.6
    | Pierino sale sullo sgabello. Ha undici anni e una spada di carta nella cintura.
    pieroVu d| «CRONACA DELLA BATTAGLIA DI MONTEFOSCO. Scritta da uno che c'era.»`);
  await palco(C, 'libro1', 900); C.music('guerra');
  await D(C, `pieroVu d| «Capitolo primo. Il sole sorse in faccia al nemico. Seicento erano i lupi di Orslan, e salivano urlando. Quaranta erano i nostri soldati, e nessuno tremava.»
    ordaVu a| AAARGH! Siamo *cattivi*!
    pieroVu n| «...Così gridavano.»
    ansoLVu d| Quaranta contro seicento. Poveri loro.
    micheLVu d| Generale! La bandiera è pronta! E anch'io!
    ansoLVu f| Allora andiamo. Ho il sole alle spalle e il cavallo bianco. Non può che finire bene.`);
  await C.battle('libro1Vu'); healAll();
  await D(C, `quaraVu r| Generale, sono scappati tutti!
    ansoLVu n| È naturale. *Li ho guardati.*
    pieroVu f| «Li guardò. E quelli fuggirono.»`);
  await palco(C, 'archivio', 900); C.music('villaggio');
  await D(C, `pieroVu f| È il pezzo più bello! Il sole in faccia al nemico! E *zac*, e *zac*!
    oddoneVu n| Bravo. Più piano su «lupi». Adesso vai a casa, che si fredda la cena.
    @>walk pieroVu 10.4 13
    @wait 700
    @via pieroVu
    | Erminia copia. «Il sole sorse in faccia al.» La penna salta: il tavolo traballa.
    | Sotto la gamba corta c'è un registro, messo lì a fare da zeppa. Lo sfila. È quello dell'infermeria. L'anno è quello giusto.
    @wait 500
    erminiaVu n| «Tre novembre. Undici ricoverati. Raffreddore.»
    @wait 600
    erminiaVu s| Col sole?`);
}
const testo = (a, b) => [a, b];
export const COSE61 = [
  { infermeria: testo('Infermeria, 3 novembre: tutta la guarnigione del mulino. Undici raffreddori, nessun ferito. «Acqua negli stivali».', `| Il registro dell'infermeria. Per trent'anni ha tenuto dritto un tavolo.
    | «Tre novembre. Ricoverata la guarnigione del mulino, al completo: undici. Raffreddore forte. Acqua negli stivali. Nessun ferito.»
    | L'ultimo nome è quello di un ragazzo, Michelino. Accanto, un'altra mano ha aggiunto: «Parla anche nel sonno».
    erminiaVu n| Al completo. Undici.`),
    dispensa: testo('Dispensa, 3 novembre: quaranta pani al mulino, prima dell\'alba. Firmato: serg. Corsi.', `| Il quaderno della dispensa. È unto, e per questo si è conservato benissimo.
    | «Tre novembre, prima dell'alba. Al mulino, pane per quaranta. Li ha distribuiti il sergente Corsi, che firma.»
    | Sotto, a matita: «*Corsi, siete undici. Che te ne fai di quaranta pani?*» La risposta non c'è.
    erminiaVu n| Corsi. Il traditore. Nel libro il pane lo distribuisce, e il giorno dopo tradisce.`),
    locanda: testo('Locanda di Fontescura, dal 28 ottobre al 4 novembre: «Al signor Generale, otto notti, due bagni caldi, una sciarpa».', `| Una cartella di conti mai pagati. In mezzo c'è quello di una locanda di Fontescura, a mezza giornata da qui.
    | «Al signor Generale Berlinghieri. Dal ventotto ottobre al quattro novembre. Otto notti, due bagni caldi, una sciarpa. *Il cavallo è rimasto in stalla: non gli piace il fango.*»
    @wait 500
    erminiaVu n| Un bagno caldo, il tre novembre.
    erminiaVu c| Lo capisco. Ma non era qui.`) },
  { statua: testo('La statua del Generale strizza gli occhi: lo scultore ha scolpito il sole.', `| Il Generale Berlinghieri, a cavallo, in pietra. Strizza gli occhi per il sole.
    | Il naso è più chiaro del resto. Qualcuno lo rifà ogni primavera, perché i piccioni non leggono la Cronaca.`),
    lapide: testo('Sulla lapide dei Quaranta solo dieci hanno un grado. Ventinove sono gente del paese, e un nome è scalpellato via.', `| La lapide dei Quaranta. La gente ci mette una mano sopra, passando.
    | Erminia legge i nomi uno per uno. I primi dieci hanno un grado. Gli altri ventinove no. Hanno i cognomi del fornaio, della sarta, del campanaro. Quattro sono della stessa famiglia.
    | In un punto la pietra è scavata. Manca un nome, ma lo spazio basta appena per «Corsi».
    erminiaVu n| Undici soldati. E ventinove che non erano soldati.
    erminiaVu s| Quaranta pani.`),
    scalpelli: testo('Gli scalpelli di Iolanda arrivano ogni novembre, senza biglietto. Il marchio è di Orslan.', `| Gli attrezzi di Iolanda, la scalpellina. Li tiene in fila per misura. Sono belli, d'acciaio buono. Sul manico c'è un marchio piccolo: tre pini.
    | I tre pini sono di Orslan.
    iolandaVu n| Me ne lasciano uno davanti alla porta, ogni anno, per la festa. Niente biglietto. Ne ho ventiquattro. Il primo a dodici anni: ho cominciato per quello.
    erminiaVu n| E non sa chi è?
    iolandaVu n| Uno che capisce di pietra. In paese non ce n'è.`) },
  { tomba: testo('Fiori freschi sulla tomba dell\'Alfiere. Il gambo è legato con lo spago rosso dell\'Archivio.', `| «Qui giace Michelino, alfiere. Diciassette anni. Cadde con la bandiera nella sinistra.»
    | I fiori sono di stamattina. Ci sono sempre, dicono, e nessuno ha mai visto chi li porta.
    | Il gambo è legato con uno spago rosso, doppio nodo. Erminia ne ha un rocchetto uguale sulla scrivania. Ci chiude i fascicoli.`),
    pagina: testo('«L\'Alfiere pensò che il pane era ancora caldo, nella tasca.» Come fa il libro a sapere che cosa pensava?', `| Pierino ha lasciato il libro aperto sul muretto, alla pagina dell'Alfiere. È la più consumata.
    | «Cadendo, non pensò alla gloria. Pensò che il pane era ancora caldo, nella tasca, e che era un peccato.»
    @wait 700
    erminiaVu n| È la frase migliore di tutto il libro.
    erminiaVu s| E come fa a saperlo, che cosa pensava?`),
    conti: testo('Nei conti del vecchio marmista: una bara d\'abete da dodici chili. L\'ha portata su uno da solo.', `| Iolanda si è portata il registro del marmista che c'era prima di lei. Lo apre dove ha messo il dito.
    | «Una lapide, pietra serena. Una bara, abete, dodici chili. Portata su alla collina da uno solo. Pagata subito, monete contate con la sinistra.»
    iolandaVu n| Dodici chili è la bara.
    erminiaVu n| E l'Alfiere?
    iolandaVu n| Appunto.`) },
  { quaderno: testo('Il quaderno di Michelino. Comincia così: «Piove».', `| Il quaderno che c'era nella tomba. È gonfio d'acqua, scritto fitto, tutto sbavato verso sinistra. Chi scrive con quella mano ci passa sopra col polso.
    | La prima riga dice: «Piove da nove giorni. Il sergente dice che le guerre le vince chi ha le calze asciutte. Allora questa non la vince nessuno.»
    | Erminia lo legge in piedi, fino in fondo. Non corregge niente.`),
    ordine: testo('«Nessuno tenga il mulino. Si bruci. A. Berlinghieri.» Dentro c\'erano ventinove persone.', `| Fra le ultime pagine c'è un foglio piegato in quattro, con un sigillo.
    | «Il nemico è a seicento. Nessuno tenga il mulino. Si bruci. *A. Berlinghieri.*»
    | Appuntato dietro c'è il dispaccio a cui rispondeva. È del sergente Corsi. «Orslan a 600. Manda coperte.»
    @wait 800
    erminiaVu n| Seicento metri.
    erminiaVu t| Erano *metri*.`) },
  { leggio: testo('Domani Pierino legge quello che trova sul leggio.', `| Il leggio della cerimonia. Domani alle undici Pierino ci troverà qualcosa, e lo leggerà a tutto il paese, con le voci.
    | Sulla scrivania ci sono la Cronaca nuova, copiata bene, e il quaderno di un ragazzo di diciassette anni.`),
    registro: testo('Il registro dell\'infermeria è tornato sotto la gamba del tavolo. Qualcuno ce l\'ha rimesso.', `| Il registro dell'infermeria è di nuovo sotto la gamba corta. Il tavolo non traballa più.
    erminiaVu n| Maestro...
    oddoneVu c| L'abitudine. Scusami.`) },
];
// Chi c'è, e che cosa dice: [prima volta, le altre]
const due = (a, b) => ({ a, b });
export const GENTE61 = [
  { oddoneVu: due(`oddoneVu f| Ancora qui? La virgola l'abbiamo trovata.
    erminiaVu n| Maestro, chi l'ha scritta, la Cronaca?
    oddoneVu n| «Uno che c'era.» Così c'è scritto. Quando sono arrivato in Archivio era già sullo scaffale.
    erminiaVu n| E non se l'è mai chiesto?
    oddoneVu r| Ogni volta che piove.`, `oddoneVu n| Zoppico, quindi domani piove. È l'unica cosa che ho imparato in vita mia senza leggerla.`),
    pieroVu: due(`pieroVu n| Non sono andato a casa. Ho dimenticato la spada.
    pieroVu f| Da grande faccio l'Alfiere! Cioè, non proprio. La parte prima di morire.
    erminiaVu n| E dopo?
    pieroVu n| Dopo faccio l'archivista. È più lungo.`, `pieroVu n| Lo sai che il Lupo di Orslan era alto due metri e mezzo? C'è scritto. *Due e mezzo.*`) },
  { iolandaVu: due(`iolandaVu n| Tengo pulita la statua. Me la pagano a primavere.
    erminiaVu n| Lei è la figlia di...
    iolandaVu n| Del traditore. Lo dica, non si offende nessuno. Avevo sei anni. Il suo nome sulla lapide l'hanno tolto, e per lavoro mi tocca spolverare il buco.
    @wait 500
    iolandaVu t| Di quella notte ricordo una coperta. Bagnata, e sapeva di pecora. Ma non delle nostre pecore. Dicono che l'ho sognata.
    iolandaVu n| I vecchi, quando passo, guardano per terra.`, `iolandaVu n| Se trova qualcosa su mio padre, me lo dice? Anche se è brutto. Quello brutto ce l'ho già.`),
    ansoVu: due(null, `ansoVu n| Mi dicono che nella statua strizzo gli occhi. È naturale. Con quel sole.`),
    bremaVu: due(`bremaVu n| Piacere. Holst, ambasciatrice di Orslan. Vengo ogni anno a deporre una corona, a nome degli sconfitti. *Etciù.*
    erminiaVu n| Salute. Lei c'era, alla battaglia?
    bremaVu n| Ero molto giovane. E il Lupo era molto alto: mi copriva la vista.
    | Si pulisce gli occhiali con cura. Ha un fazzoletto in ogni tasca.`, `bremaVu n| Trent'anni che ho questo raffreddore. Tutti gli altri mi sono passati.`),
    armidaVu: due(`armidaVu n| L'osteria si chiama «Ai Quaranta», la torta si chiama «Carica del Generale», e io mi chiamo Armida. Che cosa ti porto?
    erminiaVu n| Un'informazione. Lei era cuoca al mulino, quell'anno.
    armidaVu d| Io non c'ero. Stavo sbucciando patate.
    erminiaVu n| Tutta la battaglia?
    armidaVu n| Erano tante patate.`, `armidaVu n| L'ambasciatrice prende sempre la minestra. Dice che come quella non l'ha più mangiata. Ma che ne sa, lei, di com'era?`) },
  { iolandaVu: due(() => sa() ? `iolandaVu n| Stanotte non ho dormito. Ho pensato al portone.
    iolandaVu n| Trent'anni che la gente dice «ha aperto il portone», e io abbassavo la testa. *Aveva aperto il portone.* Era una cosa bella.
    iolandaVu n| E i vecchi lo sapevano. C'erano dentro anche loro. Per questo guardavano per terra.` : `iolandaVu n| Ieri sera aveva una faccia. Oggi ne ha un'altra. Se è per mio padre, aspetto. Ma non sono di pietra: ci lavoro solo.`, `iolandaVu n| La pietra della tomba si alza con due cunei. Dico solo che si alza.`),
    pieroVu: due(`pieroVu t| L'Alfiere aveva sei anni più di me.
    erminiaVu n| Sì.
    pieroVu n| Io quando arrivo lì leggo piano. Così muore dopo.`, `pieroVu n| Ti posso chiedere una cosa? Se nel libro ci fosse un errore, tu me lo diresti?
    erminiaVu c| ...Sì.
    pieroVu f| Tanto non ce ne sono.`),
    bremaVu: due(`bremaVu n| La corona pesa ogni anno di più. Forse sono io.
    bremaVu n| Mi piace questo posto, sa. Qui ho dormito benissimo, una volta. In quaranta sotto sei coperte.`, `bremaVu n| Il mio lavoro è portare cose da una parte all'altra del confine. Lettere, corone. Scalpelli.
    bremaVu g| Ho detto scalpelli? *Etciù.*`) },
  { oddoneVu: due(null, null),
    iolandaVu: due(`iolandaVu n| La tomba di un vivo. L'ho lucidata per undici anni.
    iolandaVu a| Ogni 3 novembre, Maestro! Mi vedeva qui in ginocchio, e mi diceva «brava»!
    oddoneVu t| Eri brava.
    iolandaVu n| Non è *questo* il punto.`, `iolandaVu n| Finisca di raccontare. Poi decido se sono arrabbiata.`),
    bremaVu: due(`bremaVu n| Non faccia quella faccia. Il Lupo di Orslan è una delle cose migliori che ho fatto.
    erminiaVu n| Due metri e mezzo.
    bremaVu f| La prima bozza diceva due. Ho chiesto io di aggiungere qualcosa.`, `bremaVu n| Lo chieda a lui, com'è finita. Io a quel punto dormivo.`) },
  { oddoneVu: due(`oddoneVu n| La pena per chi alza le mani su un generale non scade. Siamo rimasti in cinque. Io, Armida, tre vecchi che non sentono più bene. E Corsi, di là.
    oddoneVu n| Non te lo dico per convincerti. Te lo dico perché sei un'archivista: le cose si dicono *tutte*.`, `oddoneVu c| Qualunque cosa ci metti, sul leggio, controlla le virgole.`),
    iolandaVu: due(`iolandaVu n| L'ambasciatrice mi ha dato una lettera. È di mio padre. Ha settantun anni, sta a due giorni da qui, e fa lo scalpellino. *Lo scalpellino.*
    iolandaVu t| Non torna perché per il paese è un traditore. Se il paese lo sapesse, tornerebbe. Se lo sapesse il Duca, tornerebbe in catene.
    iolandaVu n| Non le dico che cosa fare. Le dico che ha una bella scrittura.`, `iolandaVu n| Ventiquattro scalpelli. E io che pensavo a un ammiratore.`),
    pieroVu: due(`| Pierino dorme sullo sgabello, con la testa sulla Cronaca. Muove le labbra. È al secondo capitolo.`, `pieroVu c| ...«e nessuno tremava»...`),
    armidaVu: due(`armidaVu n| Ho portato la minestra. Quella vera. La ricetta è: tutto quello che c'è, per quaranta.
    armidaVu n| Io ho detto la mia bugia ogni giorno per trent'anni. *Patate.* Le odio, le patate.`, `armidaVu n| Se domani qualcuno chiede chi c'era, io mi alzo. Così vedi come si fa. Se nessuno chiede, porto la torta.`),
    ansoVu: due(() => sole() ? `ansoVu n| Non dormo mai, prima della festa. Lei è quella che ascolta. Si sieda.
    ansoVu n| Vede, io le cose me le ricordo solo quando sono scritte bene. Se uno le scrive bene, le *vedo*. Il sole. Il cavallo.
    @wait 500
    ansoVu t| A volte, di notte, sento la pioggia. Ma non so di che giorno è.` : `ansoVu n| Lei è quella della pioggia. Buonasera.
    | Guarda fuori dalla finestra, con le mani dietro la schiena. Non dice altro.`, () => sole() ? `ansoVu n| Se ha bisogno di una firma, io firmo sempre volentieri.` : `ansoVu n| C'era il sole, signorina.`) },
];
// Il Generale, il secondo giorno: contraddirlo o lasciarlo raccontare
export async function generale(C) {
  await D(C, `ansoVu f| Una signorina con la matita! Lei è dell'Archivio. Chieda, chieda pure.
    erminiaVu n| Com'era il tempo, quella mattina?
    ansoVu f| Magnifico! Il sole in faccia al nemico, e l'erba asciutta che profumava.
    | Ha ottantadue anni, un cappotto spazzolato e gli occhi lucidi. Non sembra uno che mente. Sembra uno che *vede*.`);
  const r = await C.choose('Il Generale guarda la collina.', ['«Pioveva, Generale.»', '«Me lo racconti ancora.»']); S.flags.soleVu = r;
  await D(C, r ? `ansoVu f| Volentieri! Dunque. C'era il sole...
    | Lo racconta tutto. Parola per parola, è il primo capitolo. Virgola mancante compresa.
    ansoVu n| Lei ascolta bene. Di solito mi dicono solo «grazie, Generale», e mi portano la torta.` : `| Il sorriso resta dov'è. Dietro, qualcosa si chiude.
    ansoVu n| No. No, signorina. C'era il sole.
    ansoVu t| ...C'era il sole. È scritto.`);
}

// ---------------------------------------------------------------- La prima verità: pioveva
const NO1 = { sole: 'Undici raffreddori e gli stivali pieni d\'acqua. Il sole non torna.', quaranta: 'La guarnigione era al completo: undici. «Quaranta soldati» non torna.', cavallo: 'Il Generale era alla locanda, e il cavallo in stalla. La carica non torna.', pane: 'Il pane è vero: c\'è la firma del sergente Corsi.', erba: 'L\'erba alta non la smentisce nessuna carta.', caduti: 'Che nessuno sia caduto, quel giorno, lo dice anche l\'infermeria.' }, FALSE1 = ['sole', 'quaranta', 'cavallo'];
const CARTE1 = ['Infermeria: la guarnigione al completo, undici. Raffreddore, acqua negli stivali, nessun ferito.', 'Dispensa: quaranta pani, prima dell\'alba. Firmato Corsi.', 'Locanda di Fontescura: il Generale, dal 28 ottobre al 4 novembre. Il cavallo in stalla.'];
export const VERBALI61 = [
  { titolo: 'Capitolo primo', dice: 'Tre frasi della Cronaca non vanno d\'accordo con le carte del 3 novembre. Segnale.', segna: 'Non torna', quante: 3, sa: CARTE1, voci: [
    { id: 'pane', n: 'Pagina 1', t: '«Prima dell\'alba il sergente Corsi distribuì il pane.»' }, { id: 'sole', n: 'Pagina 1', t: '«Il sole sorse in faccia al nemico.»' }, { id: 'quaranta', n: 'Pagina 2', t: '«Quaranta erano i nostri soldati.»' },
    { id: 'erba', n: 'Pagina 2', t: '«L\'erba arrivava alla cintola.»' }, { id: 'cavallo', n: 'Pagina 3', t: '«Il Generale guidò la carica dal suo cavallo bianco.»' }, { id: 'caduti', n: 'Pagina 4', t: '«Quel giorno nessuno dei nostri cadde.»' }],
    no: L => { const k = L.find(x => !FALSE1.includes(x)) || FALSE1.find(x => !L.includes(x)); return k ? NO1[k] : null; } },
  { titolo: 'Chi c\'è nella tomba?', dice: 'Quattro risposte possibili. Una sola va d\'accordo con tutto.', segna: 'Questa', quante: 1, sa: ['La bara pesava dodici chili, ed è bara di abete.', 'I fiori sono legati con lo spago dell\'Archivio.', 'Il libro sa che cosa pensava l\'Alfiere mentre cadeva.', 'Michelino è nel registro dell\'infermeria, col raffreddore.'], voci: [
    { id: 'morto', n: 'Prima', t: '«L\'Alfiere. Cadde al mulino, come dice il libro.»' }, { id: 'mai', n: 'Seconda', t: '«Nessuno. L\'Alfiere se l\'è inventato chi ha scritto il libro.»' }, { id: 'fuga', n: 'Terza', t: '«Nessuno. L\'Alfiere scappò, e non se n\'è saputo più niente.»' }, { id: 'vivo', n: 'Quarta', t: '«Nessuno. L\'Alfiere è vivo, e il libro l\'ha scritto lui.»' }],
    no: ([k]) => ({ morto: 'Dodici chili è una bara. Vuota.', mai: 'Uno inventato non prende il raffreddore: è nel registro.', fuga: 'Qualcuno sa che cosa pensava. E gli porta i fiori con lo spago dell\'Archivio.' })[k] || null },
];
async function verbale(C, n) { const r = await bugie(VERBALI61[n]); (S.flags.torniVu ||= {})['v' + n] = r.voto; return r.voto; }
async function pioveva(C) {
  await palco(C, 'scrivania', 600); C.music('ninna');
  await D(C, `| Se ne vanno tutti. Resta una lampada, e la Cronaca aperta accanto a tre vecchie carte.`);
  const v = await verbale(C, 0);
  await D(C, `${v ? 'erminiaVu n| Niente sole. Niente cavallo. E i soldati erano undici.' : '| Le ricontrolla da capo, una per una, finché non resta che una possibilità. Niente sole. Niente cavallo. Undici soldati.'}
    | Erminia prende un foglio pulito. Scrive la data. Poi scrive: «Pioveva».
    @wait 700
    | È una parola sola. Si porta dietro tutte le altre.`);
  await palco(C, 'vero1', 900); C.music('triste');
  await D(C, `| Piove da nove giorni. La collina è la stessa. Ma nessuno ci sale urlando.
    dalmaVu n| Trentotto. Trentanove. Quaranta.
    armidaGVu n| Stai contando i soldati o i pani?
    dalmaVu n| I pani. I soldati sono sempre undici, con te.
    armidaGVu n| E gli altri ventinove a chi li dai?
    dalmaVu n| Non gridare.
    | Il ragazzo della bandiera scrive su un quaderno, sotto la giacca. La pioggia gli scioglie le righe. Ha la mano sinistra tutta nera.
    micheVu f| Scrivo tutto. Così un giorno si saprà com'era.
    dalmaVu n| E com'è?
    micheVu n| ...Bagnato.
    @wait 500
    @sfx passo
    | L'erba si muove. Contro il vento.
    micheVu s| Sergente. Quanti sono?
    dalmaVu d| Non si vede niente. State bassi, state vicini. Non fate gli eroi.`);
  await C.battle('vero1Vu'); healAll();
  await D(C, `@flash
    @sfx smash
    | Un lampo. Per un momento si vede tutto.
    @>arriva zappaVu 17.4 10 left z1
    @>arriva lumeVu 18.8 11.6 left z2
    @arriva bremaGVu 16.4 11.2 left
    | Sono sei o sette. Hanno pale e picchetti. Uno ha perso una scarpa. Davanti c'è una donna con gli occhiali pieni d'acqua, e in mano una *mappa*.
    bremaGVu c| *Etciù!*
    @wait 700
    micheVu n| ...Salute.
    bremaGVu n| Grazie.
    @fermi micheVu bremaGVu
    | Poi torna il buio. Al lampo dopo, nell'erba non c'è più nessuno.
    armidaGVu s| Gli hai detto *salute*?
    micheVu n| Ha starnutito!`);
  await palco(C, 'scrivania', 900); C.music('ninna');
  await D(C, `erminiaVu n| Undici raffreddori. Nessun ferito. Quaranta pani.
    erminiaVu n| Torna.
    @arriva oddoneVu 10.4 13 up
    @walk oddoneVu 12.4 10.4
    oddoneVu n| Hai lasciato la lampada accesa. Consuma.
    | Il Maestro legge al contrario, come tutti gli archivisti. Sul foglio c'è una parola sola.
    @wait 800
    oddoneVu n| Dov'era, quel registro?
    erminiaVu n| Sotto la gamba del tavolo.
    oddoneVu n| Traballava.
    @wait 500
    oddoneVu t| Adesso traballa di nuovo.`);
  await C.fade(1, 700); await palco(C, 'piazza2', 900); C.music('festa');
  await D(C, `| Il giorno dopo la piazza è piena di festoni. Pierino prova dal basamento della statua, fra gli zoccoli del cavallo.
    pieroVu d| «Capitolo secondo. *La notte del tradimento.*»`);
  await palco(C, 'libro2', 700); C.music('guerra');
  await D(C, `pieroVu d| «Nel cuore della notte, il vile sergente Corsi tolse la sbarra e aprì il portone al nemico.»
    dalmaLVu g| Ah ah ah! Ho aperto il portone! *Perché sono vile!*
    micheLVu a| Traditore! Ma perché?
    dalmaLVu n| ...Non c'è scritto.
    ansoLVu d| Salverò la farina del villaggio! E poi la bandiera! E poi te lo spiego io, il perché!`);
  await C.battle('libro2Vu'); healAll();
  await D(C, `micheLVu c| Generale... io cado... ma la bandiera no...
    @pose micheLVu sitc
    ansoLVu t| Quaranta sacchi ho salvato. E non lui.
    pieroVu t| «Così cadde l'Alfiere Michelino, con la bandiera nella sinistra. E il traditore fuggì a Orslan, e il suo nome fu tolto dalla pietra.»`);
  await palco(C, 'piazza2', 700); C.music('villaggio');
  await D(C, `| Una donna col grembiule da scalpellina lava lo zoccolo della statua. Ha sentito tutto. Non si è girata.
    pieroVu s| Scusa, Iolanda. Quel pezzo c'è.
    iolandaVu n| Lo so che c'è.
    @wait 600
    | Dalla strada bassa arrivano due carrozze. Da una scende il Generale, e la piazza applaude. Dall'altra scende una signora con gli occhiali, che starnutisce.
    erminiaVu s| ...Salute.`);
}

// ---------------------------------------------------------------- La seconda verità: il portone
export const NOTTE61 = { titolo: 'La stessa notte', na: 'Il Generale', nb: 'L\'ambasciatrice', mai: 'Non è lo stesso momento.', dice: 'Tocca un ricordo del Generale e uno dell\'ambasciatrice dello *stesso momento*. Le parole grosse non contano: contano i fatti.',
  A: { lupi: { t: '«Sul far della sera i lupi circondarono il mulino. Battevano al portone coi *magli*!»', k: { ora: 'era sera', fuoco: 'non bruciava ancora niente' } },
    sbarra: { t: '«Il traditore tolse la sbarra. Da *dentro*, capite? Con le fiamme già alte!»', k: { dove: 'si era dentro il mulino', fuoco: 'il mulino bruciava' } },
    alfiere: { t: '«L\'Alfiere cadde sul prato, davanti al rogo, stringendo la sua bandiera.»', k: { dove: 'si era fuori, nel prato', fuoco: 'il mulino bruciava' } },
    sacchi: { t: '«All\'alba contai i sacchi salvati, in fila sull\'erba. Quaranta.»', k: { ora: 'era l\'alba', dove: 'si era fuori, nel prato' } } },
  B: { teste: { t: '«Al mattino ho contato le teste che uscivano dalle coperte. Quaranta.»', k: { ora: 'era l\'alba', dove: 'si era fuori, nel prato' } },
    ragazzo: { t: '«Un ragazzo è inciampato nell\'erba con una coperta bagnata in braccio. Correva *verso* il fuoco.»', k: { ora: 'era notte', dove: 'si era fuori, nel prato', fuoco: 'il mulino bruciava' } },
    strada: { t: '«Abbiamo bussato per chiedere la strada. Ci eravamo persi. Non ha risposto nessuno.»', k: { ora: 'era sera', dove: 'si era fuori, nel prato', fuoco: 'non bruciava ancora niente' } },
    minestra: { t: '«Una donna ci ha dato la minestra. Era spuntato il sole, e fumava ancora tutto.»', k: { ora: 'era mattina tardi', dove: 'si era fuori, nel prato', fuoco: 'il fuoco era spento' } },
    fumo: { t: '«Il portone si è aperto. Dietro c\'erano fumo, e gente che tossiva.»', k: { ora: 'era notte', dove: 'si era dentro il mulino', fuoco: 'il mulino bruciava' } } },
  va: { lupi: 'strada', sbarra: 'fumo', alfiere: 'ragazzo', sacchi: 'teste' }, forse: 'Potrebbe essere. Ma allora un altro ricordo resta senza il suo.',
  aiuto: 'Alla fine è l\'ambasciatrice a metterli in fila, piano, senza guardare nessuno.', fatto: 'È la stessa notte. Quasi con le stesse parole.' };
async function portone(C) {
  await palco(C, 'osteria', 700); C.music('ninna');
  await D(C, `| La sera, «Ai Quaranta», il Generale e l'ambasciatrice giocano a carte. Lo fanno ogni anno. Lui bara, lei lo lascia fare.
    erminiaVu n| Vorrei sentire la notte del mulino. Da tutti e due.
    ansoVu f| Con piacere! Tocca a me, che ho vinto.
    bremaVu n| Allora io dico la mia fra una mano e l'altra.`);
  const r = await appaia(NOTTE61); (S.flags.torniVu ||= {}).n = r.v;
  await D(C, `ansoVu f| Quaranta sacchi! Li contai due volte.
    bremaVu n| Quaranta, sì.
    @wait 500
    ansoVu c| ...Sono un po' stanco. Pierino, mi accompagni?
    @>walk ansoVu 10.4 13
    @wait 900
    @via ansoVu
    @via pieroVu
    | Resta l'ambasciatrice. Mescola le carte senza darle.
    bremaVu n| Lei ha copiato la frase «aprì il portone al nemico». È giusta. Non la corregga.
    bremaVu n| Il nemico ero io.`);
  await palco(C, 'vero2', 900); C.music('varco');
  await D(C, `| Nel mulino, di notte, ci sono undici soldati e ventinove persone del paese. Sono lì da una settimana, nascoste in mezzo alla farina, perché qualcuno aveva detto che arrivava la guerra.
    | La guerra arriva alle due. Ha la divisa del *loro* Duca.
    cacciaVu n| Ordine del Generale. «Nessuno tenga il mulino. Si bruci.»
    dalmaVu n| C'è gente dentro.
    cacciaVu n| Nell'ordine non c'è.
    dalmaVu a| Ci sono dei *bambini*!
    torciaVu t| Sergente... è già acceso. Il tetto. L'abbiamo acceso da fuori, prima di bussare.
    @sfx fire
    @shake 3
    @wait 500
    armidaGVu s| La porta davanti non si passa più! Resta il portone di dietro!
    micheVu s| Ma di dietro c'è Orslan!
    @wait 700
    | Dalmazio Corsi ha una bambina di sei anni attaccata alla giacca. Guarda il fuoco. Guarda la sbarra.
    dalmaVu n| Orslan ha bussato.
    @walk dalmaVu 15.4 9
    @sfx smash
    @wait 400
    @>arriva bremaGVu 18 9.6 left
    @>arriva zappaVu 19.4 11 left z1
    @wait 700
    bremaGVu n| Buonasera. Chiedevamo la strada, ma vedo che è un brutto momento.
    dalmaVu d| Ventinove, più i miei. Ha delle coperte?
    bremaGVu d| Ventisei. Bagnate. *Finalmente* serve a qualcosa.`);
  await D(C, `cacciaVu a| Il nemico è nel mulino! *Chiudete quel portone!*
    armidaGVu a| Prova a chiuderlo tu, con me in mezzo!`);
  await C.battle('vero2Vu'); healAll();
  await palco(C, 'prato2', 900); C.music('memoria');
  await D(C, `| Il mulino brucia fino alle quattro. Piove, e non basta.
    | Nell'erba, sotto ventisei coperte, si contano. Poi si ricontano.
    dalmaVu n| ...Trentotto. Trentanove.
    @wait 900
    iolaBVu n| Io sono qui.
    dalmaVu c| Quaranta.
    iolaBVu n| Hai aperto tu?
    dalmaVu n| Ho aperto io.
    iolaBVu f| Bravo.
    @pose iolaBVu sitc
    | Si addormenta subito, con il naso nella coperta. Sa di pecora. Di un'altra pecora.`);
  await palco(C, 'osteria2', 900); C.music('ninna');
  await D(C, `erminiaVu n| Quaranta teste. E lui dice sacchi.
    bremaVu n| Non dice bugie. Dice quello che ha letto.
    erminiaVu n| E chi l'ha scritto?
    bremaVu n| Questo lo deve trovare in Archivio. È bravo, vero? Quando l'ho letto mi sono fatta paura da sola.
    @wait 600
    | Fuori, sui gradini, c'è Iolanda. Ha finito con la statua. Aspetta, e fa finta di no.
    @arriva iolandaVu 10.4 13 up
    @walk iolandaVu 10.4 10.8
    iolandaVu n| Ha trovato qualcosa?`);
  const r2 = await C.choose('Iolanda guarda il foglio che hai in mano.', ['«Aprì per farvi uscire.»', '«Non ancora. Domani.»']); S.flags.dettoVu = r2 === 0 ? 1 : 0;
  await D(C, r2 === 0 ? `erminiaVu n| Il mulino bruciava. C'eravate dentro in quaranta. Suo padre tolse la sbarra, e fuori c'erano delle coperte.
    @wait 1000
    iolandaVu n| Bagnate.
    erminiaVu n| Sì.
    iolandaVu t| Non l'avevo sognata.
    | Si siede sul gradino. Resta lì un bel po'. Poi si alza e si pulisce le mani, che sono già pulite.` : `iolandaVu n| «Domani.» Me lo dicono da trent'anni, ma di solito non mi guardano in faccia.
    | Se ne va. L'ambasciatrice posa le carte, scoperte.
    bremaVu n| Aveva una coperta mia, quella bambina. Se la tenga presente.`);
  await C.fade(1, 700); await palco(C, 'collina3', 900); C.music('villaggio');
  await D(C, `| L'ultimo giorno si prova sulla collina, davanti a quello che resta del mulino. Pierino ha voluto il mantello.
    pieroVu d| «Capitolo terzo, e ultimo. *Il Generale e il Lupo.*»`);
  await palco(C, 'libro3', 700); C.music('boss');
  await D(C, `pieroVu d| «Alto due metri e mezzo, vestito di pelli, il Lupo di Orslan salì da solo fra le nebbie dell'alba.»
    lupoVu a| BERLINGHIERI! Io mangio i generali a *colazione!*
    ansoLVu d| Allora è tardi. Sono le sei e un quarto.
    quaraVu f| Che battuta, Generale!
    ansoLVu n| Me ne vengono sempre. *Le scrive uno bravo.*`);
  await C.battle('libro3Vu'); healAll();
  await D(C, `lupoVu t| Sconfitto... da un solo uomo... *così elegante*...
    pieroVu f| «E Orslan si ritirò. E ci fu la pace, che dura ancora.»`);
  await palco(C, 'collina3', 700); C.music('memoria');
  await D(C, `pieroVu f| Fine! Ho sbagliato qualcosa?
    erminiaVu n| No. Tu no.
    | Dietro il mulino c'è la tomba dell'Alfiere. Qualcuno ha già portato i fiori.`);
}

// ---------------------------------------------------------------- La tomba
async function tomba(C) {
  await palco(C, 'tomba', 600); C.music('ninna');
  await D(C, `| Hanno mandato Pierino a chiamare gente per i festoni. Restano Erminia, Iolanda e una pietra.`);
  const v = await verbale(C, 1);
  await D(C, `${v ? 'erminiaVu n| È vivo. L\'ha scritto lui.' : '| Ci girano intorno a lungo. Poi Erminia guarda lo spago, e le altre risposte cadono da sole. È vivo. L\'ha scritto lui.'}
    iolandaVu n| Allora qua sotto non disturbiamo nessuno.
    @sfx smash ; shake 2
    @wait 600
    | Due cunei, un colpo secco. La pietra si alza. La bara è asciutta. Dentro c'è un quaderno.
    @arriva oddoneVu 8 13 right
    @walk oddoneVu 10.6 12.4
    oddoneVu n| I fiori li avevo già portati. Ho dimenticato il cappello.
    @wait 900
    | Non ha mai avuto un cappello. Guarda la pietra spostata. Ha il taglio della mano sinistra nero.
    erminiaVu n| Michelino.
    @wait 900
    oddoneVu c| ...Presente.`);
  if (!sa()) await D(C, `iolandaVu a| Lei sa di mio padre. Lo *sa*. Da trent'anni!
    oddoneVu t| Aprì il portone per farvi uscire. Bruciava, e c'eri dentro anche tu.
    @wait 700
    iolandaVu t| ...La coperta.
    | Guarda Erminia. Capisce che anche lei lo sapeva, da ieri. Non dice niente, ed è peggio.`);
  await D(C, `erminiaVu n| Com'è finita, la mattina?
    oddoneVu n| È spuntato il sole. Davvero. Con un giorno di ritardo.`);
  await palco(C, 'vero3', 900); C.music('memoria');
  await D(C, `| La mattina del quattro smette di piovere e si alza il vento. Undici soldati e ventisei geometri di Orslan mangiano la minestra dalla stessa pentola.
    bremaGVu n| Non eravamo venuti a invadere. Eravamo venuti a misurare una strada. Sbagliata.
    armidaGVu n| Mangia, che sei magra. Come *Lupi*, fate pena.
    @wait 500
    @>arriva cacciaVu 20.4 9.6 left c1
    @>arriva cacciaVu 20.8 11.8 left c2
    @arriva ansoGVu 18.6 10.6 left
    ansoGVu n| Che cosa sta succedendo qui?
    | Il Generale è arrivato da Fontescura. Ha la sciarpa nuova. Guarda il mulino nero, la pentola, le coperte, i bambini.
    dalmaVu n| C'erano ventinove persone dentro.
    @wait 800
    ansoGVu s| Nel dispaccio non... Nel dispaccio c'era scritto seicento.
    dalmaVu n| *Metri.*
    @wait 1000
    | Si vede il momento esatto in cui capisce. Si vede anche quello dopo, in cui decide di non aver capito.
    ansoGVu d| Quest'uomo ha aperto al nemico. Arrestatelo. E arrestate loro. E gli altri... gli altri non hanno visto niente.
    micheVu a| Ma li ha *salvati!*
    ansoGVu a| Io ho firmato quell'ordine, ragazzo! Se loro sono vivi, io che cosa sono?
    armidaGVu d| Uno in ritardo.
    | Undici soldati si alzano. Poi si alzano anche i geometri. Nessuno ha dato il comando.`);
  await C.battle('vero3Vu'); healAll();
  await palco(C, 'collinaT', 900); C.music('memoria');
  await D(C, `| Il vento si è calmato. Sulla collina comincia a fare sera.
    iolandaVu n| Avete preso a mestolate un generale.
    oddoneVu n| Eravamo in undici, cuoca compresa. Per quello c'è la forca, e non scade.
    erminiaVu n| E invece c'è una statua.
    | Il Maestro si siede sul muretto, con la gamba stesa. Sembra più giovane, e molto più stanco.`);
}

// ---------------------------------------------------------------- Il patto: come si scrive una battaglia
async function patto(C) {
  await palco(C, 'patto', 800); C.music('memoria');
  await D(C, `| Il Generale sta seduto per terra, con la sciarpa storta. Intorno ci sono quelli che doveva far impiccare.
    ansoGVu t| Il Duca vorrà un rapporto. Che cosa gli scrivo?
    @wait 700
    micheVu n| ...Io scrivo bene.
    | Lo guardano tutti. Ha diciassette anni e la bandiera arrotolata sotto il braccio.
    micheVu n| Se scrivo che ha vinto lei, noi non abbiamo alzato le mani su nessuno. Una vittoria non fa processi.
    ansoGVu n| ...C'era il sole?
    micheVu n| Come vuole.
    ansoGVu c| Ci metta il sole.
    bremaGVu n| Scusate. Se io torno a casa e dico che ci siamo persi, mi cacciano. Se dico che ha vinto un eroe terribile, mi danno la pensione.
    micheVu n| Allora serve anche un nemico terribile.
    bremaGVu f| Alto. Lo faccia *alto*.
    armidaGVu d| Io non ci voglio essere. Io stavo sbucciando patate.
    @wait 600
    | Scrive sulle ginocchia. Per un po' ridono perfino. Poi la penna si ferma.
    micheVu n| Il mulino è bruciato. E il portone era aperto: l'ha visto tutto il paese. Qualcuno deve averlo aperto. Per un motivo.
    @wait 1200
    dalmaVu n| Scrivi me.
    micheVu s| No.
    dalmaVu n| Se scrivi la verità mi impiccano, e la bambina resta figlia di un impiccato. Così resta figlia di un vigliacco. Ma vivo. Coi vivi ci si può sempre parlare, dopo.
    micheVu t| Sergente, io non lo scrivo.
    armidaGVu n| E il paese? Erano in ventinove, là dentro.
    dalmaVu n| Hanno dormito sotto le coperte del nemico. Staranno zitti. E alla mia dite che l'ha sognato.
    @wait 700
    dalmaVu d| Scrivilo bene. Se è scritto male, non ci credono.
    @wait 1200
    | Lo scrive. È il capitolo più bello di tutti.
    ansoGVu n| Manca un caduto.
    armidaGVu a| Ma non è morto *nessuno!*
    ansoGVu n| Una battaglia senza morti non la stampa nessuno. Al Duca serve un nome.
    @wait 900
    | Il ragazzo guarda il sergente, che sta già piegando la coperta della figlia. Poi guarda la penna.
    micheVu n| Quello lo faccio io.`);
  await palco(C, 'collinaT', 900); C.music('ninna');
  await D(C, `oddoneVu n| Non avevo nessuno che venisse al funerale. Era comodo.
    oddoneVu n| Dopo cinque anni sono tornato con la barba e un altro nome. Volevo vedere se reggeva. Reggeva benissimo.
    @wait 700
    oddoneVu t| È la cosa migliore che ho scritto. Non la posso firmare, e non la posso correggere.
    erminiaVu n| La virgola mancava apposta?
    oddoneVu c| Aspettavo che qualcuno la vedesse.`);
}

// ---------------------------------------------------------------- L'ultima sera: che cosa si leggerà
export async function decide(C) {
  const L = ['Il quaderno di Michelino', 'La Cronaca, com\'è']; if (sole()) L.push('La Cronaca, con una riga in più'); L.push('Ci penso ancora');
  const r = await C.choose('Domani alle undici Pierino legge. Che cosa trova sul leggio?', L); if (r === L.length - 1) return 'resta';
  S.flags.leggeVu = r; await finale(C, r);
}
const FINI = () => [
  [['festa', `| Le undici. C'è tutto il paese. Pierino sale fra gli zoccoli del cavallo, apre, prende fiato per il sole in faccia al nemico.
    @wait 800
    pieroVu n| «Piove.»
    | Si ferma. Guarda Erminia. Lei fa di sì con la testa.
    pieroVu n| «Piove da nove giorni. Il sergente dice che le guerre le vince chi ha le calze asciutte.»
    | Legge tutto, senza fare le voci. Quando arriva al portone, in piazza non si sente più nemmeno tossire.
    ansoVu t| Ma no. No... c'era il sole.
    @wait 700
    @walk bremaVu 18.8 12.6
    | L'ambasciatrice gli prende il braccio. Non lo corregge.
    armidaVu d| Io c'ero. E *non* sbucciavo patate.
    | Si alza un vecchio, in fondo. Poi un altro. Poi mezza piazza, tutta quella coi capelli bianchi. Il Maestro Oddone è l'ultimo.
    oddoneVu n| Alfiere Michelino. Presente.`], ['ritorno', `| Il processo dura un inverno. Il Duca avrebbe voluto cinque condanne. Ma c'era tutto Montefosco in aula, e ognuno diceva di aver tenuto il mestolo.
    | Il Maestro ha perso il posto. Adesso scrive lettere per chi non sa farlo, in un angolo dell'osteria, e le firma.
    | Il Generale è morto a febbraio, nel suo letto. Pioveva. Gli hanno detto che c'era il sole.
    @wait 900
    | A marzo un uomo di settantun anni sale dalla strada bassa, a piedi, con una borsa da scalpellino. Si ferma davanti al cancello. Non sa se si può.
    @walk dalmaOVu 14.8 12.2
    dalmaOVu n| È chiuso?
    @wait 900
    iolandaVu t| No.
    iolandaVu n| L'ho aperto io.`]],
  [['festa', `| Le undici. C'è tutto il paese. Pierino sale fra gli zoccoli del cavallo e apre la Cronaca nuova.
    pieroVu d| «Il sole sorse in faccia al nemico!»
    | Fa tutte le voci. È bravissimo. I bambini gridano quando arriva il Lupo. Il Generale strizza gli occhi, come la statua.
    ansoVu c| Magnifico. Proprio così.
    | Al capitolo secondo i vecchi guardano per terra, come ogni anno.
    | Quest'anno Iolanda li guarda. Uno per uno. Non dice niente. Dura tutto il capitolo.
    armidaVu n| Chi vuole la torta?`], ['dopo2', `| In primavera Iolanda ha chiuso la bottega. Ha preso ventiquattro scalpelli e la strada bassa. Alla statua ci penseranno i piccioni.
    | Il Maestro ormai non ce la fa, a salire la collina. Ogni 3 novembre i fiori li porta Erminia. Li lega con lo spago rosso, doppio nodo.
    @wait 700
    | C'è una ragazza nuova, in Archivio. Legge ogni parola come se le dovesse dei soldi.
    bimbaVu n| Maestra Erminia? Qui dice che cosa pensava l'Alfiere mentre moriva. Ma come fa a saperlo?
    @wait 1000
    | Il tavolo non traballa. C'è un registro, sotto la gamba corta.
    erminiaVu n| Si chiama stile.
    erminiaVu c| Vai avanti. Controlla le virgole.`]],
  [['firma', `| Una riga sola. Erminia ci mette tutta la notte. Deve essere vera abbastanza, e scritta benissimo.
    | «Il sergente Corsi aprì il portone *per ordine del Generale*, per mettere in salvo gli abitanti.»
    erminiaVu n| Generale. Qui manca una cosa che forse ricorda solo lei.
    | Lui legge. Muove le labbra. Legge di nuovo.
    @wait 1100
    ansoVu s| Ma certo.
    ansoVu f| Certo che l'ho ordinato io! Me lo ricordo benissimo. Gli dissi: «Corsi, apra quel portone». C'erano dei bambini.
    @wait 700
    | Firma. Ha gli occhi lucidi. Non è mai stato così contento.
    oddoneVu n| ...È scritta meglio delle mie.
    erminiaVu t| Lo so.`], ['ritorno', `| Dalmazio Corsi torna a marzo, con la banda. Hanno rifatto il suo nome sulla lapide. L'ha inciso Iolanda, con lo scalpello numero nove.
    | Gli stringono la mano tutti. Gli dicono: «Lei sì che sapeva obbedire».
    @walk dalmaOVu 14.8 12.2
    dalmaOVu n| Io non ho obbedito a nessuno.
    iolandaVu n| Lo so.
    dalmaOVu n| E gli altri?
    iolandaVu n| Gli altri battono le mani.
    @wait 700
    iolandaVu f| Vieni in casa. Raccontami com'è andata.`], ['dieci', `| Dieci anni dopo. L'archivista giovane ha ventun anni, e una spada di carta appesa sopra la scrivania.
    | Il tavolo traballa. Lui ha guardato sotto la gamba corta.
    @wait 800
    pieroGVu n| Maestra? Qui c'è una cosa che non torna.
    @wait 1000
    | Erminia non alza gli occhi dal foglio. Aspettava questa domanda da dieci anni.
    pieroGVu n| Pioveva.
    @wait 1200
    | Lei apre il cassetto. Prende la matita buona, quella da correggere, e gliela mette in mano.`]],
];
const MUSICHE = [['festa', 'speranza'], ['festa', 'triste'], ['ninna', 'speranza', 'memoria']];
async function finale(C, f) {
  for (const [i, [q, t]] of FINI()[f].entries()) { await C.fade(1, 900); await PALCHI61[q](C); C.music(MUSICHE[f][i]); await C.fade(0, 1100); await D(C, t); }
  await C.fade(1, 1200); chiudi('cronaca', f); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('cronaca').fini[f]}»`); C.save(); C.theEnd();
}
export const passi = [pioveva, portone, tomba, patto, decide];
export const OBIETTIVI61 = ['Cerca le carte del 3 novembre, poi siediti alla scrivania', 'Chiedi in giro della notte del mulino, poi entra all\'osteria', 'Guarda bene la collina, poi vai alla tomba', 'Leggi le carte della tomba, poi chiedi al Maestro com\'è finita', 'Decidi che cosa mettere sul leggio'];
export const CHIEDE61 = ['Mettersi alla scrivania, con la Cronaca e le carte?', 'Entrare all\'osteria? Dentro ci sono il Generale e l\'ambasciatrice.', 'Chiedersi chi c\'è, nella tomba?', '', ''];
