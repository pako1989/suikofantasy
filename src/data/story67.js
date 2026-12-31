// Braccia in alto: dialoghi, scoperte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Ferralba, una città cresciuta attorno a una fonderia. Quattro generazioni fa Ansaldo Ferralba costruì quattro giganti di ferro. Tutti credono che servissero a combattere: li hanno venduti, e adesso si battono al Palio.
// Che cosa è successo davvero: sotto la fonderia c'è una volta di roccia, e sotto la volta un lago. I giganti la tenevano su, con le braccia alzate. Ansaldo morì prima di spiegarlo; suo nipote, il padre di Brigida, pieno di debiti, ne tirò fuori tre e li vendette come lottatori. Costante, rimasto solo, là sotto non poteva bastare per quattro: salì nell'officina, prese la trave da cui scendono i tiranti, e da sessant'anni teneva su la volta da lì.
// Tre settimane fa Egle gli ha acceso la caldaia per farlo combattere, e gli ha abbassato le braccia. Da allora la città si crepa. Primo, il gigante nuovo della Compagnia, è il quarto ferro ridipinto: vuole tornare al suo posto, e chi gli sta davanti è di troppo.
// Capiscono una parola sola, l'ultima che gli ha detto Ansaldo: «Reggi».
// A che punto si è in S.flags.attoGg (0-3), cose viste in visGg, finale in finGg.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';

export const PALCHI67 = {};
const palco = async (C, id, ms = 500) => { await PALCHI67[id](C); await C.fade(0, ms); };
export const NOMI67 = { egleGg: 'Egle', brigidaGg: 'Brigida', piladeGg: 'Pilade', corinnaGg: 'Corinna', olivaGg: 'Oliva', teobaldoGg: 'Teobaldo', costanteGg: 'Costante' };
const F = k => S.flags?.[k];
export const attoGg = () => F('attoGg') || 0, vistoGg = k => !!F('visGg')?.[k];
export const OBIETTIVI67 = ['Accendi il forno, quando sei pronta', 'Prendi Costante alla fonderia, per il secondo incontro', 'Guarda che cosa c\'è sotto la fonderia', 'Vai alla fonderia, per la finale'];
// La terza strada si trova solo se si sa che d'estate basta uno: il registro, l'asta dell'acqua e la scritta
export const TURNI = ['registro', 'scritta', 'asta'], saTurni = () => TURNI.every(vistoGg);
const TUTTI = ['costanteGg', 'egleGg', 'brigidaGg'], lotta = async (C, id, squadra = TUTTI) => { S.party = squadra; healAll(); await C.battle(id); S.party = ['egleGg']; healAll(); };

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE67 = [
  { trave: ['Sulla trave più grossa ci sono due ammaccature, larghe come le mani di Costante. Quattro tiranti scendono dalla trave nel pavimento.', `| La trave più grossa del tetto ha due ammaccature. Profonde, lisce, una per parte.
      egleGg n| Le mani di Costante. Quando l'ho trovato era così: in piedi qui sotto, le braccia alzate, la ruggine fino ai gomiti.
      brigidaGg n| Mia madre ci stendeva i panni.
      | Dalla trave scendono quattro tiranti di ferro, ed entrano nel pavimento.
      egleGg n| E questi che cosa tengono?
      brigidaGg n| Il tetto.
      egleGg n| (Il tetto sta sopra.)`],
    registro: ['Nel registro di Ansaldo, il fondatore, accanto ai nomi dei giganti c\'è una colonna: «Riposa». D\'estate c\'è scritto quasi sempre qualcuno.', `| Il registro di Ansaldo Ferralba, il fondatore. Quattro nomi, e accanto a ogni mese una colonna: «Riposa».
      | «Gennaio: nessuno. Febbraio: nessuno. Luglio: Costante, Fulmine e Baronessa.»
      brigidaGg n| Diceva che i giganti si stancano. In famiglia si è sempre detto che verso la fine non ci stava più con la testa.`],
    carbone: ['Costante mangia mezza tonnellata di carbone al giorno. Il conto è a nome di Brigida.', `| Mezza tonnellata. Dura un giorno, se Costante sta fermo.
      egleGg n| Il carbonaio fa ancora credito?
      brigidaGg f| Ha paura di me. È diverso, ma funziona uguale.`] },
  { crepa: ['In mezzo alla piazza c\'è una crepa lunga nove passi. Tre settimane fa non c\'era.', `| Una crepa attraversa il selciato. Ci hanno messo davanti una transenna, e sulla transenna un vaso di gerani.
      egleGg n| Nove passi. Ieri erano sette.
      | Si china. Dalla crepa sale un'aria fredda, che sa di pozzo.`],
    targa: ['Sotto la vernice blu di Fulmine c\'è una targhetta: «Ferralba, III».', `| Fulmine riposa in piedi, la caldaia al minimo. Dietro il ginocchio la vernice è saltata. Sotto c'è una targhetta di ottone.
      | «Ferralba. III.»
      egleGg s| Tre?
      corinnaGg n| L'ho comprato da uno che l'aveva comprato da uno. Tu lo sai, da dove viene il tuo cappotto?`],
    pozzo: ['Il pozzo di Ferralba è salito di due braccia in tre settimane. Non ha piovuto.', `| Il secchio tocca l'acqua subito. Troppo presto.
      piladeGg n| È salita. Prima dovevo contare fino a otto, adesso fino a tre.
      egleGg n| Ma non ha piovuto.
      piladeGg n| No. Infatti è strano. Conto anche quello.`] },
  { orme: ['Nella roccia ci sono quattro paia di orme, fonde un palmo. Accanto, dei numeri: I, II, III, IIII.', `| Due buche nella pietra, lunghe un braccio, con il tallone più fondo. Poi altre due. Poi altre due. Accanto a ogni paio, un numero di ottone.
      egleGg n| Non sono scavate. Sono consumate.
      brigidaGg s| Quanto bisogna stare fermi, per consumare la roccia?
      egleGg n| Tanto. E bisogna spingere.`],
    scritta: ['Sulla parete, a scalpello: «Reggete. D\'inverno in quattro, d\'estate basta uno. Datevi il cambio. A.F.»', `| Quattro righe a scalpello, sulla roccia, con le lettere storte di chi ha fretta.
      | «Reggete. D'inverno in quattro. D'estate basta uno. Datevi il cambio. A.F.»
      brigidaGg t| È la sua mano. Faceva le *erre* come ganci.
      | Costante, dietro di loro, ha riconosciuto una parola. Alza le braccia. Batte nel soffitto della scala, e si ferma lì, imbarazzato.`],
    asta: ['L\'asta di legno segna l\'acqua del lago: due tacche rosse, una alta e una bassa. Fra gennaio e luglio ci sono quasi quattro braccia.', `| Un'asta piantata nell'acqua, con le tacche dipinte. Una in alto: «gennaio». Una in basso: «luglio». In mezzo, quasi quattro braccia.
      egleGg n| D'inverno il lago sale e spinge. D'estate scende, e la volta quasi si regge da sola.
      | L'acqua adesso è una spanna sotto «gennaio».
      brigidaGg n| E siamo a dicembre.`] },
  {},
];
// ---------------------------------------------------------------- Chi c'è in giro, atto per atto: a la prima volta, b le altre
export const GENTE67 = [
  { brigidaGg: { a: `brigidaGg n| La Compagnia mi compra i muri, il terreno e il tetto. Il forno no. Il forno dicono che è vecchio.
      egleGg n| È vecchio.
      brigidaGg a| Anch'io. Vedi di non dirlo a loro.
      brigidaGg n| Il Palio paga duemila corone e la commessa della ferrovia. Rotaie per tre anni. Se vince Costante, io a primavera sono ancora qui.`, b: `brigidaGg n| Tre incontri. Tre. Mia nonna ne ha fatti sei, di figli, e il giorno dopo era al forno.` },
    piladeGg: { a: `| Pilade ha undici anni, un pennello e una responsabilità: ha dipinto il manifesto.
      piladeGg f| «Costante, il Terrore di Ferralba»! Ti piace?
      egleGg n| Costante non ha mai fatto paura a nessuno. Ieri ha aspettato che un gatto finisse di dormirgli sul piede.
      piladeGg n| Il gatto era molto spaventato. Dentro.`, b: `piladeGg n| Se gli dici «Reggi!» alza le braccia. Se gli dici «Attacca!» ti guarda. Ho provato anche con «per favore».` } },
  { corinnaGg: { a: `corinnaGg g| Quindi sei tu, l'ingegnera che fa la fuochista. A Portoventa dicono che hai lasciato la Compagnia sbattendo la porta.
      egleGg n| L'ho chiusa piano. Era una bella porta.
      corinnaGg n| E perché?
      egleGg n| Ho disegnato una caldaia. Avevo scritto che le serviva una valvola in più. Mi hanno detto che costava dodici corone.
      | Corinna smette di sorridere. Guarda la caldaia di Fulmine, poi la chiave che ha in mano.
      corinnaGg n| ...Dopo ti faccio vedere una cosa. Dopo che ti ho battuta.`, b: `corinnaGg g| Quattro cilindri. Te l'ho detto? Quattro.` },
    olivaGg: { a: `| Oliva è seduta su una cassa, coi ferri in mano. Baronessa, dietro di lei, tiene il gomitolo.
      olivaGg f| Ha perso con tanta grazia, la mia Baronessa. Il vostro invece ha un bel portamento, ma stanotte dove andava?
      egleGg s| Stanotte?
      olivaGg n| Io dormo poco. È passato sotto la finestra alle tre, piano, per non svegliare. Andava a casa, credo.`, b: `olivaGg n| È una sciarpa. Per lei. Sono al nono metro.` } },
  { corinnaGg: { a: `| Corinna ha una lanterna in mano e nessuna voglia di scherzare. È la prima volta.
      corinnaGg n| Il numero tre. Accanto alla terza orma c'è il numero tre.
      egleGg n| Sì.
      corinnaGg t| L'ho fatto correre per sei anni. Su per le montagne, giù per le fiere. E ogni notte, dovunque lo mettevo, all'alba lo trovavo girato da questa parte.`, b: `corinnaGg n| Credevo che gli piacesse il sole.` },
    brigidaGg: { a: `brigidaGg n| Mio padre li ha venduti. Uno, due, tre. «Lottatori quasi nuovi.» Con quei soldi mi ha comprato le prime scarpe.
      egleGg n| Non lo sapeva.
      brigidaGg n| No. Ha trovato quattro giganti di ferro sotto casa e si è chiesto quanto valevano. Non si è chiesto che cosa facevano.`, b: `brigidaGg t| Erano belle scarpe.` } },
  { teobaldoGg: { a: `| Teobaldo controlla l'orologio. Lo controlla di nuovo, come se l'orologio potesse cambiare idea.
      teobaldoGg n| Ho chiesto di rinviare. La Compagnia ha risposto con un telegramma: «Quattromila biglietti venduti».
      egleGg n| Tu ci credi, a quello che ti ho fatto vedere?
      teobaldoGg n| Ho misurato la crepa. Sono un ingegnere anch'io. ...Se si mette male, dimmi che cosa devo fare. Stavolta lo faccio.`, b: `teobaldoGg n| Dodici corone. Ci penso ogni volta che compro un caffè.` },
    piladeGg: { a: `piladeGg n| Sto spostando la gente dai posti centrali. Dico che c'è passato un piccione.
      egleGg f| E funziona?
      piladeGg n| Sono rimasti sotto la grandine per tenersi il posto. Per un piccione si spostano subito.`, b: `piladeGg n| Ho finito i piccioni. Adesso dico che è vernice fresca.` },
    olivaGg: { a: `olivaGg n| Baronessa e Fulmine sono già di sotto. Si sono messi al loro posto da soli. Nessuno gli ha detto niente.
      | Fa un punto. Poi un altro.
      olivaGg n| È una bella cosa, sapere dove si va messi.`, b: `olivaGg n| La sciarpa gliel'ho lasciata. Fa umido, là sotto.` } },
];
// ---------------------------------------------------------------- L'inizio: la fonderia, il gigante, il debito
export async function apertura(C) {
  await palco(C, 'fonderia', 700);
  await D(C, `
    | Ferralba, primi di dicembre. Una città con una fonderia, quattro strade e un gigante.
    @wait 500
    | Egle gli butta dentro una palata di carbone. Poi un'altra. Costante aspetta, educato, con lo sportello della pancia aperto.
    egleGg n| Ancora una, e basta. Ieri ti ho sentito ruttare.
    | Costante sbuffa dal camino. Due sbuffi corti: sì.
    brigidaGg n| È arrivato quello della Compagnia. Lo butto fuori io, o lo butti fuori tu?
    @sfx door
    teobaldoGg n| Buongiorno. Non serve buttare fuori nessuno, sono già sulla porta.
    teobaldoGg n| Signora Ferralba, è l'ultima offerta. Al posto della fonderia faremo una stazione. Con le aiuole. Creda, è un bel progetto. L'ho disegnato io.
    brigidaGg a| E dei miei quaranta operai che cosa ne fate? Aiuole?
    teobaldoGg n| ...Bigliettai. Undici.
    | Lo dice piano. È uno di quelli che si vergognano dei numeri che portano.
    egleGg n| Ciao, Teobaldo.
    teobaldoGg s| Egle? Tu... qui? A *spalare*?
    egleGg n| Il carbone fa quello che gli dici. È riposante.`);
  await D(C, `
    brigidaGg d| Niente firma. Fra una settimana c'è il Palio dei Giganti. Chi vince fa le rotaie della ferrovia nuova. Questo è scritto sul vostro bando, non sul mio.
    teobaldoGg n| Il Palio lo vinciamo noi, signora. Abbiamo Primo. L'ha disegnato mezza Compagnia.
    | Guarda Egle, poi si guarda le scarpe.
    teobaldoGg n| Il suo gigante ha mai combattuto?
    brigidaGg n| No.
    teobaldoGg n| E che cosa sa fare?
    brigidaGg n| Stare in piedi.
    @wait 600
    | Costante alza un dito, come per aggiungere qualcosa. Poi ci ripensa.
    | Teobaldo si toglie il cappello, e se ne va. La porta la chiude piano.
    piladeGg f| Io lo iscrivo. Come si chiama, di cognome?
    egleGg n| Ferralba. Come tutto, qui.`);
}
// ---------------------------------------------------------------- Primo incontro: Baronessa. Come funziona il vapore
export async function primo(C) {
  await palco(C, 'palio1');
  await D(C, `
    | La piazza è piena. Venditori di castagne, una banda con troppi tromboni. Dall'altra parte del campo, una gigante viola con un cappello.
    olivaGg f| Buongiorno! Noi siamo la Baronessa e la signora Oliva. Ci scusiamo in anticipo per i calci.
    egleGg n| È simpatica. È un guaio.
    brigidaGg n| Picchia, e poi le chiedi scusa.
    egleGg n| Ascolta, Costante. Il *vapore* sale da solo, una tacca ogni volta che tocca a te. Più ne hai, più picchi forte. I colpi grossi lo consumano.
    egleGg d| Ma se passi le *cinque tacche* salta la valvola, e perdi il turno. Vale per te, e vale anche per *loro*.
    brigidaGg n| Quindi se io le butto una palata in più nella caldaia...
    egleGg g| ...sarebbe molto scortese. Tieni la pala.`);
  await lotta(C, 'palio1Gg');
  await palco(C, 'palio1');
  await D(C, `
    @sfx applausi
    | La Baronessa si siede per terra, con dignità. Il cappello non le è caduto.
    olivaGg f| Che bella partita! Lo sa che il suo non ha mai colpito per primo? L'ho contato. È un signore.
    | Costante non saluta la folla. Guarda la fonderia. La guarda come si guarda una pentola lasciata sul fuoco.`);
  await palco(C, 'notte', 700);
  await D(C, `
    | Alle tre di notte Egle sente dei passi. Pesanti, ma lenti: di qualcuno che prova a camminare in punta di ferro.
    @wait 500
    | Costante era chiuso nel cortile. Ha aperto il cancello. L'ha anche richiuso.
    | È in mezzo all'officina, dove lei l'ha trovato tre settimane fa. Ha rimesso i piedi nello stesso punto, e ha alzato le braccia.
    egleGg n| Che cosa fai? Dormi in piedi?
    @sfx scricchiolio
    | Il tetto non si muove. Il pavimento, sotto di lui, fa un rumore piccolo. Come di qualcuno che smette di trattenere il fiato.
    egleGg n| ...Va bene. Resta qui. Ti copro il camino, che piove.
    | Sbuffa due volte. Poi, dopo un po', una terza. Quella Egle non la sa tradurre.`);
}
// ---------------------------------------------------------------- Secondo incontro: Fulmine. Costante se ne va a metà della festa
export async function secondo(C) {
  await palco(C, 'palio2');
  await D(C, `
    corinnaGg r| Signore e signori! Quattro cilindri, sei anni di vittorie, zero multe pagate! *Fulmine!*
    | Un gigante blu arriva di corsa, frena, e lascia due righe nere sul selciato.
    | La crepa in mezzo alla piazza si allunga di una spanna. La banda suona più forte.
    egleGg n| Fulmine consuma vapore a ogni scatto. Quando non scatta, sta preparando qualcosa.
    brigidaGg n| E noi?
    egleGg n| Noi stiamo in piedi. È la nostra specialità.`);
  await lotta(C, 'palio2Gg');
  await palco(C, 'palio2');
  await D(C, `
    @sfx applausi
    corinnaGg s| Battuta. Da un *termosifone*.
    | Fulmine è in ginocchio. Costante si avvicina. La folla trattiene il fiato.
    | Costante gli tende la mano, e lo tira su.
    @wait 500
    | Poi non la lascia. Restano così, tutti e due girati verso la fonderia.
    corinnaGg n| Che fanno?
    egleGg n| Ascoltano.
    @sfx quake
    @wait 400
    | Trema. Poco: cadono due comignoli e un trombone. Ma trema.`);
  await D(C, `
    | I due giganti partono insieme. Non corrono: camminano svelti, come chi è in ritardo. Dietro di loro, con il gomitolo ancora in mano, la Baronessa.
    brigidaGg s| Dove vanno? *Il premio!*`);
  await palco(C, 'lastra');
  await D(C, `
    | Nell'officina Costante solleva la lastra di ferro in mezzo al pavimento. Quella che Brigida ha sempre chiamato «la base del forno».
    | Sotto c'è una scala. Larga tre metri.
    egleGg n| Chi fa una scala larga tre metri?
    | Nessuno le risponde. È una domanda che si risponde da sola.`);
}
// ---------------------------------------------------------------- Sotto la fonderia: a che cosa servivano
export async function terzo(C) {
  await palco(C, 'orme');
  await D(C, `
    | Costante cammina fino al numero uno. Mette un piede nell'orma, poi l'altro. Ci stanno giusti, come in un paio di scarpe vecchie.
    | Alza le braccia, e appoggia le mani alla volta.
    @sfx scricchiolio
    @wait 500
    | La città, là sopra, smette di tremare.
    egleGg s| ...Non sono lottatori.
    corinnaGg n| Come?
    egleGg n| Non l'hanno mai detto a nessuno, perché nessuno gliel'ha chiesto. Sono *colonne*. Colonne che camminano, così si possono dare il cambio.
    brigidaGg n| Il lago spinge da sotto, e la piazza pesa da sopra. E in mezzo...
    egleGg t| In mezzo ce n'erano quattro. Poi tre li hanno venduti. Costante da solo, qui sotto, non bastava. Allora è salito, ha preso la trave, e ha tenuto su tutto dai tiranti.
    brigidaGg t| Per sessant'anni. Coi panni stesi addosso.
    egleGg t| E tre settimane fa sono arrivata io. Gli ho acceso la caldaia, e gli ho detto: abbassa le braccia.`);
  await D(C, `
    | La Baronessa trova il suo due. Fulmine il suo tre. Corinna gli tiene la lanterna finché non ha messo bene i piedi.
    | Il quarto paio di orme resta vuoto. La volta, da quella parte, perde acqua.
    corinnaGg n| Manca il quattro.
    egleGg n| Teobaldo diceva che Primo l'ha disegnato mezza Compagnia. Io ne ho disegnato la caldaia, e basta. Il resto quando me l'hanno dato era già lì. Ferro vecchio, sotto la vernice.
    @wait 500
    brigidaGg s| Primo... *è il quarto*.
    egleGg d| Ed è chiuso in un capannone dall'altra parte della città, con una caldaia senza valvola. Stasera c'è la finale. Con quattromila persone sedute qui sopra.`);
}
// ---------------------------------------------------------------- La finale: Primo vuole solo passare
export async function finale(C) {
  await palco(C, 'finale');
  await D(C, `
    | Quattromila persone. Le fiaccole, la banda, una bambina in spalla al padre. Sotto i loro piedi, tre giganti tengono fermo il mondo.
    | Costante è salito. Serviva qualcuno per la finale. È salito guardandosi indietro a ogni scalino.
    teobaldoGg n| Egle! Primo ha acceso la caldaia da solo! Ha aperto il capannone con le mani!
    @sfx passo
    @wait 300
    @sfx passo
    | Bianco, lucido, enorme. Primo attraversa la piazza. Non guarda la folla e non guarda la banda. Guarda la fonderia.
    egleGg n| Vuole andare a casa.
    corinnaGg n| E allora fatelo passare!
    egleGg d| Con la pressione che ha addosso? Arriva alla scala e scoppia. E con lui la volta. Prima lo fermiamo, poi gli apro la valvola a mano.
    brigidaGg n| E poi?
    egleGg n| E poi gli chiedo scusa.`);
  await lotta(C, 'finaleGg', ['costanteGg', 'egleGg', 'brigidaGg', 'corinnaGg']);
  await palco(C, 'valvola');
  await D(C, `
    | Primo è in ginocchio, e fischia come cento teiere. Egle gli sale sulla schiena con la chiave di Corinna.
    egleGg d| Pagina quaranta. Dietro la terza cucitura, a sinistra. Un quarto di giro, *contrario*.
    @sfx fischio
    @wait 600
    | Il vapore copre la piazza. Per un momento non si vede più nessuno.
    | Quando si alza, la vernice bianca si è staccata a pezzi. Sotto c'è del ferro color ruggine, e una targhetta: «Ferralba. IIII.»
    egleGg n| Ciao. Hai fatto tardi.
    @sfx quake
    | E il pavimento cede.`);
  await ultima(C);
}
// ---------------------------------------------------------------- L'ultima scelta: chi regge, da domani
async function ultima(C) {
  await palco(C, 'quattro');
  await D(C, `
    | Non è caduto nessuno. Pilade aveva già svuotato i posti in mezzo. Dal buco nel selciato si vede il lago, nero, che si muove.
    | Primo ha saltato gli ultimi dieci scalini. Adesso sono in quattro, i piedi nelle orme e le braccia in alto. La volta si è fermata.
    @wait 600
    teobaldoGg n| Quanto possono resistere?
    egleGg n| Quello non è un problema. Loro resistono. Il problema è se glielo chiediamo.
    brigidaGg n| Di gente sopra ce n'è, che può reggere qualcosa. Il ferro ce l'ho. Il forno, i cancelli, le macchine. Se fondo tutto, vengono quattro colonne. Di quelle normali.
    corinnaGg n| E la fonderia?
    brigidaGg n| La fonderia sarebbe le colonne.
    | Nessuno parla. Costante gira la testa verso Egle. Aspetta che lei gli dica qualcosa. Una parola la sa.`);
  const terza = saTurni(); if (!terza) await D(C, `egleGg n| (Quando c'era Ansaldo come facevano? Forse stava scritto da qualche parte, e non l'ho letto.)`); else await D(C, `egleGg n| (Il registro. La colonna «Riposa». E la scritta: «Datevi il cambio».)`);
  const n = await C.choose('Che cosa dice Egle?', ['«Reggi.» Ci penseremo noi, a voi.', '«Basta così.» Da domani reggiamo noi.', ...(terza ? ['«A turno.» Come diceva lui.'] : [])]);
  S.flags.finGg = n; await [resta, colonne, cambio][n](C); await fineGg(C, n);
}
async function resta(C) {
  await D(C, `
    egleGg n| Reggi.
    | Lo dice piano. Costante sbuffa due volte: sì. Poi una terza.
    egleGg n| Quella terza non l'ho mai capita.
    olivaGg n| Io sì. Vuol dire «grazie». Gli chiedevano tutti di fare qualcos'altro.`);
  await palco(C, 'restano', 700);
  await D(C, `
    | La fonderia non l'ha comprata nessuno. Nessuno compra una fonderia che tiene su una città.
    | La Compagnia ha pagato le valvole. Quattro, dodici corone l'una. Le ha montate Teobaldo.
    | Ogni mattina qualcuno scende col carbone. Oliva legge a voce alta il giornale. Corinna racconta le corse, e le vince tutte.
    egleGg n| Vi serve qualcosa?
    @wait 700
    | Quattro sbuffi. Lunghi.
    | Una colonna non risponde. Per questo Egle, tutte le mattine, glielo chiede.`);
}
async function colonne(C) {
  await D(C, `
    egleGg d| Basta così. Avete retto abbastanza.
    brigidaGg n| ...Accendo il forno. Per bene, stavolta.`);
  await palco(C, 'colonne', 700);
  await D(C, `
    | Ci sono voluti nove giorni e nove notti. Prima i cancelli, poi le macchine. Il martello di famiglia Brigida l'ha buttato dentro per ultimo. Ci ha messo un po'.
    | A Capodanno le colonne erano quattro, ancora calde.
    @sfx scricchiolio
    @wait 600
    | Costante ha abbassato le braccia. Le ha guardate, come se fossero di un altro.
    brigidaGg n| E adesso io che cosa sono? Una padrona senza niente da comandare.
    teobaldoGg n| La ferrovia va fatta lo stesso. Mi servono quattro che non si stancano, e una che sappia di ferro.
    brigidaGg n| Comando io?
    teobaldoGg n| Non ho mai pensato altro.`);
  await palco(C, 'partenza', 700);
  await D(C, `
    | Sono partiti verso nord, con le traversine in spalla.
    | La prima notte Costante si è fermato in mezzo a un prato. Ha alzato le braccia, per abitudine. Non c'era niente da reggere. C'erano le stelle.
    @wait 700
    | Le ha tenute su un altro po'. Non si sa mai.`);
}
async function cambio(C) {
  await D(C, `
    egleGg n| A turno. D'inverno in quattro, d'estate ne basta uno. Era tutto scritto: nel registro, sull'asta e sul muro.
    brigidaGg s| La colonna «Riposa»... E noi a dire che non ci stava con la testa.
    egleGg f| Ci stava benissimo. Aveva fatto quattro giganti, e si era preoccupato delle loro *ferie*.`);
  await palco(C, 'restano', 700);
  await D(C, `
    | Da dicembre a marzo sono scesi tutti e quattro. Ogni sera qualcuno teneva compagnia, col libro o con la fisarmonica.
    | Ad aprile l'acqua ha passato la tacca. Teobaldo l'ha misurata tre volte.
    teobaldoGg f| Ne basta uno!`);
  await palco(C, 'palio3', 700);
  await D(C, `
    | Adesso il Palio si fa il primo di ogni mese, e non si picchia nessuno. Un gigante esce dalla scala, e un altro scende. In mezzo alla piazza si danno la mano.
    corinnaGg r| Signore e signori! Dopo trenta giorni di braccia alzate... *Costante!*
    @sfx applausi
    | Costante attraversa la piazza. Un gatto gli si siede sul piede.
    @wait 600
    | Lui si ferma e aspetta. Tanto, fino al primo del mese, non lo cerca nessuno.
    piladeGg n| Gli devo cambiare il manifesto.
    egleGg n| Che cosa ci scrivi?
    piladeGg n| «Costante. Oggi riposa.»`);
}
async function fineGg(C, n) {
  chiudi('giganti', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500);
  await C.card('Fine', storia('giganti').fini[n]); await C.theEnd();
}
export const passi = [primo, secondo, terzo, finale];
