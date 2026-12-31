// Fuori programma: dialoghi, scoperte e finali. ATTENZIONE: contiene tutta la trama di questa storia, e una cosa del capitolo 3 della storia principale.
// L'ultima tournée del Circo Serafini, un anno prima del capitolo 3: perché ad Altariva sono rimasti solo in due. Si apre dopo un finale. Si guida Mela, che è un'Eco: non tocca niente, non mangia, non lascia orme. Milo non lo sa.
// A ogni tappa se ne va qualcuno, e ogni volta a Mela viene a mancare una cosa di cui non si era mai accorta: Olimpia mangiava la sua zuppa, Timoteo le apriva le porte, Pino e Gino rastrellavano la sabbia, Brace metteva le torce in modo che le ombre si confondessero, lo zio comprava il secondo paio di scarpe.
// Lo sapevano tutti, e ognuno credeva di essere l'unico. Chi se ne va cuce una toppa sul tendone: è per questo che nel capitolo 3 è rattoppato.
// Fatti da rispettare: Milo e Mela hanno quindici anni, e sul manifesto il naso è sbagliato (occhi.js, `mela`); sono «nati in un carro, durante uno spettacolo»; nel pozzo c'era caduto uno solo, a sei anni (story3.js); Milo lo scopre solo ai Cento Specchi, quindi qui non deve sapere niente; il cartello alla fine dice «Torniamo subito» (scene3.js); l'elefante era di cartapesta (scene7.js).
// A che punto si è in S.flags.attoFp (0-3), cose viste in visFp (t<atto><chi>: con chi si è parlato), chi ha avuto guai a ogni spettacolo in guaiFp (id, o '' se è filato tutto), finale in finFp. La scaletta è src/cordata.js.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { cordata } from '../cordata.js';

export const PALCHI73 = {};
const palco = async (C, id, ms = 500) => { await PALCHI73[id](C); await C.fade(0, ms); };
export const NOMI73 = { melaFp: 'Mela', miloFp: 'Milo', ubaldoFp: 'Zio Ubaldo', olimpiaFp: 'Olimpia', timoteoFp: 'Timoteo', braceFp: 'Brace', pinoFp: 'Pino', ginoFp: 'Gino', doreFp: 'Cavalier Dorè', rimborsoFp: 'Spettatore', bambinaFp: 'Bambina', perfettoFp: 'Gemello Perfetto' };
const F = k => S.flags?.[k];
export const attoFp = () => F('attoFp') || 0, vistoFp = k => !!F('visFp')?.[k];
export const OBIETTIVI73 = ['Vai al gong, quando è ora di cominciare lo spettacolo', 'Vai al gong, quando è ora di cominciare sotto la pioggia', 'Vai al gong, quando è ora di cominciare in cima alla salita', 'Siediti sulla panca della pista, quando te la senti'];
// La terza strada vuole sapere tre cose: chi mangiava la zuppa, chi apriva le porte, e chi comprava le scarpe
export const TRE73 = ['scodella', 'porta73', 'scarpe73'], saTre73 = () => TRE73.every(vistoFp);
const lotta = async (C, id, chi) => { S.party = [...chi]; healAll(); await C.battle(id); S.party = ['melaFp']; healAll(); };

// ---------------------------------------------------------------- La scaletta. Ogni regola si impara guardando una cosa o parlando con qualcuno (la chiave)
const dopo = (a, b) => p => !(p[b] === p[a] + 1), vicini = (a, b) => p => Math.abs(p[a] - p[b]) !== 1;
export const REGOLE73 = [
  { t0braceFp: { chi: ['braceFp', 'olimpiaFp'], d: 'Subito dopo il fuoco non ci va il cannone: restano le scintille nell\'aria, e la polvere è aperta.', va: dopo('braceFp', 'olimpiaFp'), perde: 'olimpiaFp', r: 'Una scintilla di Brace trova la polvere di Olimpia. Il cannone spara prima del rullo, prima dell\'inchino e prima che Olimpia ci entri.' },
    t0timoteoFp: { chi: ['timoteoFp', 'pinoFp'], d: 'Pino e Gino suonano la trombetta di Timoteo: non possono stare né subito prima né subito dopo di lui, o non fanno in tempo a cambiarsi.', va: vicini('timoteoFp', 'pinoFp'), perde: 'timoteoFp', r: 'Timoteo cade dalla sedia, e aspetta la trombetta. La trombetta arriva da dentro l\'elefante. Il pubblico ci pensa per un quarto d\'ora.' },
    corde: { chi: ['miloFp'], d: 'I gemelli vanno per ultimi: per montare il trapezio ci vuole un numero intero, e dopo di loro la gente si alza.', va: (p, n) => p.miloFp === n - 1, perde: 'miloFp', r: 'I gemelli volano troppo presto. La gente crede che sia finita, applaude, e metà se ne va a cena.' } },
  { t1ubaldoFp: { chi: ['braceFp'], d: 'Piove dentro. Il fuoco va fatto subito, appena lo zio ha finito di parlare: dopo, le torce sono bagnate.', va: p => p.braceFp === 1, perde: 'braceFp', r: 'Brace soffia sulla torcia. Esce del vapore, e un rumore di teiera. Lei fa l\'inchino lo stesso.' },
    secchi: { chi: ['pinoFp', 'miloFp'], d: 'L\'elefante bagnato lascia le pozzanghere: chi vola non può andare subito dopo.', va: dopo('pinoFp', 'miloFp'), perde: 'miloFp', r: 'Milo prende la rincorsa nella pozzanghera dell\'elefante, e attraversa la pista seduto. Mela lo aspetta di là, e fa finta che sia il numero.' } },
  { t2braceFp: { chi: ['braceFp', 'pinoFp'], d: 'La Contessa è di cartapesta e colla. Vicino al fuoco non ci può stare: né prima né dopo.', va: vicini('braceFp', 'pinoFp'), perde: 'pinoFp', r: 'Una scintilla cade sulla coda della Contessa. Le gambe davanti dicono di no, quelle dietro sono già in paese.' },
    freno: { chi: ['pinoFp'], d: 'La Contessa va per ultima. Fuori dal tendone c\'è subito la discesa: una volta uscita, non rientra.', va: (p, n) => p.pinoFp === n - 1, perde: 'pinoFp', r: 'La Contessa esce a metà spettacolo, e per rientrare bisogna spingerla in salita. La spinge il pubblico. Dopo, vogliono essere pagati loro.' } },
];
const GENTE = { ubaldoFp: ['Zio Ubaldo', 'Presenta. Comincia sempre lui.'], olimpiaFp: ['Olimpia', 'La Donna Cannone. Fa tutto lei: carica, mira, entra e spara.'], braceFp: ['Brace', 'Mangia il fuoco. Dice che sa di poco.'], timoteoFp: ['Timoteo', 'Il pagliaccio più serio della Marca.'], pinoFp: ['La Contessa', 'Un elefante. Davanti c\'è Pino, dietro c\'è Gino.'], miloFp: ['Milo e Mela', 'I gemelli che la gravità non ha ancora notato.'] };
const CHI = [['ubaldoFp', 'olimpiaFp', 'braceFp', 'timoteoFp', 'pinoFp', 'miloFp'], ['ubaldoFp', 'braceFp', 'timoteoFp', 'pinoFp', 'miloFp'], ['ubaldoFp', 'braceFp', 'pinoFp', 'miloFp']];
export const scaletta = n => ({ titolo: ['La scaletta di Montepicchio', 'La scaletta di Tre Fontane', 'La scaletta di Salitalunga'][n], dice: 'In che ordine escono? Tocca un numero e poi un altro per scambiarli di posto.', tasto: 'Si comincia', fermo: 'Lo zio Ubaldo apre sempre lo spettacolo. Ci ha provato anche sua moglie, a cambiarlo.', via: 'Tre rulli di tamburo.',
  gente: CHI[n].map(id => ({ id, n: GENTE[id][0], d: GENTE[id][1] })), fissi: 1, regole: Object.entries(REGOLE73[n]).map(([k, r]) => ({ ...r, k, sa: vistoFp(k) ? 1 : 0 })) });
async function mette(n) { const r = await cordata(scaletta(n)); (S.flags.guaiFp ||= [])[n] = r.perso || ''; return r; }

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE73 = [
  { cartello73: ['Il manifesto nuovo: «Milo e Mela, anni quindici». Il naso di Mela è sbagliato.', `| Il manifesto nuovo. «CIRCO SERAFINI! Sette artisti, un elefante, e i gemelli che la gravità non ha ancora notato. Anni quindici.»
      | Milo quest'anno è cresciuto di naso. Mela se n'è accorta tardi, e ci ha provato a memoria.
      melaFp n| (È storto. Sembra quello di uno zio.)
      | Nessuno ha detto niente. Nessuno dice mai niente, e lei lo prende per un complimento.`],
    scodelle: ['Sette scodelle di zuppa. Quella di Mela, a fine cena, è sempre vuota. Lei non sa perché.', `| Sette scodelle in fila sulla panca. La settima è sua.
      | Non può mangiarla. Non può nemmeno spostarla: ci passa attraverso. Eppure ogni sera, quando si alzano, la settima scodella è vuota.
      melaFp n| (Il gatto. Dev'essere il gatto.)
      | Il circo non ha un gatto dal tempo di Montefosco. Mela lo sa, ma è un'idea che preferisce non guardare da vicino.`],
    corde: ['Il trapezio si monta durante un numero intero, quindi i gemelli vanno per ultimi.', `| Le corde del trapezio, arrotolate come biscotti. Le controlla lo zio, due volte. Poi, quando crede che nessuno guardi, una terza.
      melaFp n| (Per montarlo ci vuole un numero intero. Noi andiamo per ultimi.)
      | Una corda è più nuova delle altre. Mela la guarda sempre un po' di più.`] },
  { scodella: ['Da quando Olimpia è andata via, la scodella di Mela resta piena. Era lei. Due cene a sera, per nove anni.', `| Sei scodelle. Cinque sono vuote. L'ultima è piena fino all'orlo, e si è fatta la pellicina.
      | È la zuppa di ieri. È la *sua*.
      melaFp s| (Non era il gatto.)
      | Le torna in mente Olimpia, seduta sempre accanto a lei. Olimpia che diceva: «Io ho una fame, stasera!», e guardava da un'altra parte. Tutte le sere. Due cene a sera, per nove anni.
      melaFp t| (E noi che la prendevamo in giro perché era la Donna Cannone.)`],
    secchi: ['La Contessa, quando è bagnata, lascia le pozzanghere: chi vola non può andare subito dopo.', `| Undici secchi sotto undici buchi. Il tendone, quando piove, fa più musica dell'orchestra.
      | Dove è passata la Contessa ci sono delle pozzanghere larghe come tavoli. La cartapesta beve, e poi ci ripensa.
      melaFp n| (Dopo l'elefante non si corre. Milo ci scivola di sicuro.)`],
    registro73: ['Nel registro delle paghe Timoteo segna Mela «presente» tutti i giorni. Accanto, sempre, un punto a matita.', `| Il registro delle paghe. Lo tiene Timoteo, con una calligrafia da notaio.
      | «Serafini Milo, presente. Serafini Mela, presente.» Tutti i giorni, da nove anni. Accanto al suo nome, ogni volta, c'è un puntino a matita.
      | Sembra il segno di uno che si è fermato un momento, prima di scrivere.`] },
  { porta73: ['Le porte gliele apriva Timoteo, con un inchino da pagliaccio. Adesso restano chiuse, e lei ci si ferma davanti.', `| La porta del carro è chiusa. Mela aspetta.
      | Aspetta, come sempre, che arrivi Timoteo, che inciampi, che dica «prima le signore» e la spalanchi sbattendoci il naso. È una gag vecchia. La faceva a ogni porta.
      melaFp s| (A *ogni* porta.)
      | Potrebbe passarci attraverso, ma c'è Milo che guarda. Resta lì. È la prima volta, in nove anni, che si accorge di avere davanti una maniglia.`],
    rastrello: ['Pino e Gino rastrellano la pista prima e dopo ogni spettacolo. Dicono che è per l\'elefante.', `| Il rastrello della pista ha il manico lucido. Pino e Gino lo passano prima dello spettacolo, e subito dopo.
      | Su tutto litigano, sul rastrello mai. «È per la Contessa», dicono. «È delicata di piedi.»
      melaFp n| (La Contessa ha i piedi di legno.)`],
    freno: ['La Contessa sta su quattro ruote, il freno è legato con lo spago, e fuori c\'è la discesa: meglio farla uscire per ultima.', `| La Contessa, l'elefante di cartapesta, è parcheggiata in cima alla discesa. Sotto le zampe ha quattro ruote. Il freno è legato con dello spago.
      | Un biglietto: «NON TOCCARE. P.» Sotto, un'altra mano: «Tocca pure. G.»
      melaFp n| (Una volta uscita di qui, su non ci torna. Meglio per ultima.)`] },
  { orme73: ['Sulla sabbia della pista, senza Pino e Gino, si vedono le orme di una persona sola. Cancellavano le orme, perché non si vedesse che ne mancavano.', `| La pista di Altariva. Hanno provato il numero due volte, stamattina, e nessuno ha passato il rastrello.
      | Sulla sabbia ci sono le orme di Milo. Rincorsa, salto, arrivo, inchino. Di fianco all'inchino, dove è atterrata lei, la sabbia è liscia come un lenzuolo.
      melaFp s| (Prima e dopo ogni spettacolo. Tutti e due. Senza litigare.)
      | Ci mette sopra il piede. Lo toglie. Niente. Non si era mai accorta che si vedesse così tanto.`],
    scarpe73: ['Lo zio Ubaldo compra ogni anno due paia di scarpe uguali. Le seconde tornano sempre nuove, e lui le vende per comprare le prime.', `| Nel baule dello zio c'è una scatola con due paia di scarpe rosse, uguali, numero trentotto. E nove ricevute, una per anno. «Due paia.»
      | Sotto ogni ricevuta ce n'è un'altra, di qualche mese dopo. «Venduto un paio, come nuovo.»
      melaFp t| (Come nuovo. È *nuovo*, zio.)
      | Uno che non sa le compra due per sbaglio, il primo anno. Al secondo, si può pensare che sia distratto. Al nono no.`],
    contratto: ['Il contratto del Cavalier Dorè: paga tutti i debiti, e vuole «la ragazza, per esporla».', `| Un contratto, su carta che profuma. «Varietà Dorè. Si acquistano: tendone, carri, debiti. E la ragazza, *per esporla*.»
      | Per esporla. Come un quadro, o un vitello con due teste.
      | Lo zio ci ha appoggiato sopra il cilindro. Forse per non vederlo, forse perché non volasse via.`] },
];
// ---------------------------------------------------------------- Chi c'è in giro: a la prima volta, b le altre
export const GENTE73 = [
  { olimpiaFp: { a: `| Olimpia lucida il cannone col gomito. È la donna più grossa e più gentile che Mela conosca.
      olimpiaFp f| Tesoro! Siediti vicino a me, stasera, che c'è la zuppa di ceci!
      melaFp n| Io mi siedo sempre vicino a te.
      olimpiaFp n| E infatti si sta benissimo.
      | Guarda verso il paese. C'è un fornaio che scarica la farina, e che ha già sbagliato porta due volte per salutarla.
      olimpiaFp n| Senti che odore. Ha un forno *murato*, quello. Non si muove mai.`, b: `olimpiaFp r| Io ho una fame, stasera!` },
    braceFp: { a: `| Brace ha ventitré anni e le sopracciglia disegnate. Quelle vere sono rimaste a Tre Fontane, l'anno scorso.
      braceFp n| Dillo a tuo zio: se dopo di me mette ancora il cannone, saltiamo tutti. Restano le scintille.
      | Pianta la terza torcia, poi fa un giro intorno a Mela, guardando per terra.
      melaFp n| Che cosa cerchi?
      braceFp n| Niente. La luce mi piace da tutte le parti. Fa allegria.`, b: `braceFp n| Tre torce. Mai due. È una regola mia.` },
    timoteoFp: { a: `| Timoteo è seduto sul gradino del carro, col naso rosso e un manuale di grammatica.
      timoteoFp n| «Il congiuntivo esprime ciò che non è, ma potrebbe essere.» È un modo molto gentile.
      melaFp n| Studi ancora per diventare maestro?
      timoteoFp n| Per corrispondenza. Mi mancano tre lezioni e il coraggio. ...Di' ai due dell'elefante che la trombetta mi serve *a tempo*. Se escono subito prima o subito dopo di me, addio.
      | Si alza, inciampa nel gradino, sbatte il naso contro la porta e la spalanca.
      timoteoFp f| Prima le signore!`, b: `timoteoFp n| «Che io cada, che tu cada, che egli cada.» Ce l'ho nel sangue.` },
    pinoFp: { a: `| Pino e Gino sono le gambe della Contessa. Pino quelle davanti, Gino quelle dietro. Non si parlano da agosto.
      pinoFp n| Di' a Gino che ieri è andato fuori tempo.
      ginoFp n| Di' a Pino che ieri si è fermato lui, e io lì dietro non ci vedo.
      melaFp n| Siete a un metro.
      pinoFp n| Un metro e mezzo. È un elefante.`, b: `ginoFp n| Di' a Pino che ho sentito.` },
    miloFp: { a: `| Milo cammina sulle mani, per risparmiare le scarpe.
      miloFp f| Quest'anno facciamo cinque piazze! E poi Altariva! Col pubblico seduto!
      melaFp n| Guarda la sbarra...
      miloFp r| ...non il pubblico! Lo so! Vieni, proviamo la presa?
      melaFp n| L'abbiamo provata.
      miloFp n| Non la provi mai. Dici sempre che l'abbiamo provata.
      | È vero. È una delle cose che lui dice ridendo, e che lei poi tiene da parte per la notte.`, b: `miloFp r| I gemelli che la gravità... Dai! Tocca a te!` } },
  { ubaldoFp: { a: `| Lo zio Ubaldo svuota il cilindro. Ci tiene l'incasso, e adesso anche la pioggia.
      ubaldoFp n| Undici buchi. Quando ho comprato il tendone ce n'erano due, e li chiamavo finestre.
      melaFp n| Si va in scena lo stesso?
      ubaldoFp d| Sempre! Però il fuoco lo faccio uscire per primo, dopo di me. Più tardi, con quest'acqua, Brace fa solo la teiera.
      | Guarda il posto vuoto, dove stava il cannone.
      ubaldoFp t| Una toppa e un cannone in meno. Pesiamo già la metà.`, b: `ubaldoFp n| Signore e signori! No, niente. Provavo la voce. C'è ancora.` },
    braceFp: { a: `braceFp n| Olimpia ha scritto. Il fornaio russa. Lei dice che sembra il cannone, e che ci dorme benissimo.
      melaFp n| Ti manca?
      braceFp n| Mi manca il rumore quando si sedeva.
      | Sposta una torcia di mezzo passo, guarda per terra, la sposta di nuovo.`, b: `braceFp n| Stai un po' più in qua. Ecco. Lì fai un bel... Lì stai bene.` },
    timoteoFp: { a: `| Timoteo ha in mano una busta. La tiene come si tiene un uovo.
      timoteoFp n| Tre Fontane non ha un maestro. Hanno undici bambini e una lavagna. Me l'hanno chiesto stamattina, mentre avevo il naso.
      melaFp f| È bellissimo!
      timoteoFp t| Ho detto che avevo già un impiego. Che qui c'è bisogno di me. Per... le porte.
      melaFp n| Le porte?
      timoteoFp n| È una metafora. Credo.`, b: `timoteoFp n| «Che io resti. Che io vada.» Il congiuntivo non aiuta.` },
    doreFp: { a: `| Sotto l'unico pezzo di tendone che non gocciola c'è un signore elegantissimo, con un ombrello d'avorio.
      doreFp n| Cavalier Dorè. Varietà Dorè, Altariva. Io compro meraviglie, signorina.
      doreFp n| Ieri ho visto una cosa interessante. Pioveva. Lei è uscita dal carro, ha attraversato il prato ed è entrata nel tendone. *Asciutta*.
      melaFp n| È un trucco.
      doreFp g| È quello che dico sempre anch'io, quando non lo è.`, b: `doreFp n| Non si disturbi. Guardo e basta. Per ora.` },
    miloFp: { a: `| Milo ha messo una scodella in testa, contro la pioggia.
      miloFp n| Ieri non hai mangiato.
      melaFp s| Sì che ho mangiato.
      miloFp n| La scodella era piena. Non è mai piena.
      melaFp n| Avevo... mal di pancia. Per Olimpia.
      | Lui ci pensa. Poi le porge la sua, vuota, con aria solenne.
      miloFp n| Ce l'avevo anch'io. Io però quando sono triste ne mangio due.`, b: `miloFp n| Stasera mangi, eh? Promesso.` } },
  { ubaldoFp: { a: `| Lo zio conta sulle dita. Gli bastano quelle di una mano, e gliene avanza una.
      ubaldoFp n| Io, Brace, un elefante e voi due. Con meno di così ho visto fare delle guerre.
      melaFp n| Zio, quanti debiti abbiamo?
      ubaldoFp r| Pochissimi! Tutti con la stessa persona.
      | Da sotto un pino, il Cavalier Dorè saluta con l'ombrello.`, b: `ubaldoFp n| Un circo è come una sedia. Con tre gambe sta su. Con due, dipende da chi si siede.` },
    braceFp: { a: `braceFp n| La cartapesta brucia, lo sai? Tieni lontana la Contessa da me. Non subito prima, non subito dopo.
      melaFp n| Va bene.
      braceFp n| È che una volta l'ho vista bruciare, una casa. C'era una squadra coi secchi. Erano lentissimi. Io pensavo: *lì, scemi, il fuoco va di lì!* E avevo ragione.
      melaFp n| Dovresti dirglielo.
      braceFp n| A chi?
      melaFp n| A quelli coi secchi.
      | Brace resta zitta. Non le capita spesso, col mestiere che fa.`, b: `braceFp n| Una mangiafuoco che spegne gli incendi. Fa ridere. ...No?` },
    pinoFp: { a: `pinoFp n| Di' a Gino che mi hanno offerto un posto. A Valdisotto. Davanti.
      ginoFp n| Di' a Pino che hanno offerto un posto anche a me. A Valdisopra.
      pinoFp s| ...Dietro?
      ginoFp n| *Davanti.*
      | È la prima volta in due mesi che si guardano. Sembrano due che hanno perso il treno dalla stessa parte.`, b: `pinoFp t| Digli che le gambe dietro, senza di lui, non le voglio.` },
    miloFp: { a: `miloFp d| Ho un'idea nuova! Salto, giro, mi stacco, *applaudo*, e poi mi prendi!
      melaFp a| No.
      miloFp n| Allora la provo un giorno che non guardi.
      melaFp n| Io guardo sempre.
      melaFp n| Milo. Perché vanno via tutti?
      miloFp n| Zio dice che è normale. Che i circhi sono come i denti da latte.
      miloFp t| Tu però no, vero?
      melaFp n| Io no.
      | È facile, da promettere. È la parte vera che è difficile.`, b: `miloFp f| Salto, giro, mi stacco, applaudo! Che c'è di pericoloso?` } },
  { ubaldoFp: { a: `| Lo zio è seduto sul baule, senza cilindro. Senza cilindro è un signore qualunque, e un po' stanco.
      ubaldoFp n| Dorè vuole comprare tutto. Domani potremmo mangiare per dieci anni.
      melaFp n| Vuole me.
      ubaldoFp n| Vuole una cosa che non ho mai messo in vendita.
      @wait 500
      melaFp n| Zio. Quella sera. Al pozzo.
      ubaldoFp n| Quella sera calai una corda, e ne tirai su uno. Piangeva. Quando mi voltai per prendere la coperta, erano in due.
      ubaldoFp f| Ho preso un'altra coperta. Che dovevo fare?`, b: `ubaldoFp n| Il primo anno vi comprai le scarpe uguali per abitudine. Poi le tue tornarono nuove. Ho detto: brava, una che non consuma.` },
    braceFp: { a: `braceFp n| Mi hanno presa. I pompieri di Altariva. Gli ho detto dove andava il fuoco, e uno ha detto: «E lei come fa a saperlo?» Gli ho sputato una fiammata. Assunta.
      melaFp f| Quando cominci?
      braceFp t| Domani. ...Senti. Quando non ci sono, le torce falle mettere in tre. A triangolo. Così di ombre ce n'è tante, e nessuno le conta.
      | Lo dice in fretta, legandosi una scarpa che non ha i lacci.
      melaFp s| Brace. Tu...
      braceFp n| Io niente. È per l'allegria.`, b: `braceFp n| A triangolo. Fattelo scrivere da Milo. Digli che è estetica.` },
    miloFp: { a: `| Milo legge il cartello delle prove. In fondo c'è scritto «pubblico», e lui ha aggiunto un punto interrogativo.
      miloFp n| Siamo io, tu, e zio che applaude. Conta come pubblico?
      melaFp n| Conta doppio, se si alza in piedi.
      miloFp n| Prima, a pranzo, ho apparecchiato per otto. Ne ho avanzati cinque. Li ho lasciati lì.
      miloFp t| Sembravano... in ritardo.`, b: `miloFp f| Dai! Milo...` } },
];
export const genteFp = n => Object.keys(GENTE73[n]);

// ---------------------------------------------------------------- L'inizio
export async function apertura(C) {
  await palco(C, 'inizio', 800);
  await D(C, `
    ubaldoFp d| Signore e signori! Il Circo Serafini! Sette artisti, un elefante...
    pinoFp n| Di' a Gino di alzare la coda.
    ubaldoFp d| ...*un elefante*, e i gemelli Milo...
    miloFp r| Milo...
    melaFp f| ...e Mela!
    | Mela ha quindici anni, un gemello, e un segreto. Non può toccare niente. Se salta, è Milo che si ferma da solo dove dovrebbero esserci le sue mani.
    | Lui non se n'è mai accorto. Gli altri, a quanto ne sa lei, neppure. Sono nove anni che è bravissima.
    ubaldoFp n| Era la prova generale. Applausi più forti, domani. Chi prepara la scaletta?
    | Guardano tutti Mela. È quella che sta sempre un passo più in là, e da un passo più in là si vede tutto.`);
}
const esito = (r, bene) => r.perso ? `| ${r.r}` : `| ${bene}`;
// ---------------------------------------------------------------- Montepicchio
export async function sera1(C) {
  const r = await mette(0);
  await palco(C, 'pista', 700);
  await D(C, `
    ${esito(r, 'Fila tutto liscio. A Montepicchio non se lo ricordavano, un circo in cui filava tutto liscio, e qualcuno si insospettisce.')}
    | Poi tre signori in prima fila si alzano in piedi. Non per applaudire.
    rimborsoFp a| L'elefante ha *starnutito*! In due punti diversi! Voglio indietro i soldi!
    ubaldoFp n| Signori, lo spettacolo...
    rimborsoFp a| E la zia mi aveva detto che c'era il leone!
    | Saltano in pista. Il pubblico trattiene il fiato: è la cosa più bella che ha visto finora.
    olimpiaFp f| Direttore? Li facciamo rientrare nel programma?
    ubaldoFp d| Signore e signori! *Fuori programma!*`);
  await lotta(C, 'rimborsoFp', ['gemelliFp', 'olimpiaFp', 'braceFp']);
  await palco(C, 'mattina1', 700);
  await D(C, `
    | Applaudono in piedi. I tre signori fanno l'inchino, e chiedono se domani possono tornare.
    | La mattina dopo, davanti al carro di Olimpia, c'è il fornaio. Ha una torta in mano e non sa a chi darla.
    olimpiaFp t| Direttore, io mi fermo qui.
    miloFp s| Ti fermi a *mangiare*?
    olimpiaFp f| Anche. Ha un forno che non si muove, Milo. Ho cinquantacinque anni, e non ho mai avuto una finestra con lo stesso albero.
    | Lo zio si toglie il cilindro. Poi tira fuori ago e filo, perché nei Serafini si fa così: chi va via cuce una toppa.
    | Olimpia taglia un quadrato dal suo mantello rosso, e lo cuce sul buco più grande. Prima di andarsene abbraccia tutti. Davanti a Mela apre le braccia, e le tiene aperte. Un poco più larghe del necessario.
    olimpiaFp f| Tu fai come se.
    melaFp n| (Come se *che cosa*?)`);
}
// ---------------------------------------------------------------- Tre Fontane
export async function sera2(C) {
  const r = await mette(1);
  await palco(C, 'pista2', 700);
  await D(C, `
    ${esito(r, 'Sotto undici buchi e fra undici secchi, ognuno esce al momento giusto. Sembra quasi che la pioggia l\'abbiano scritta loro.')}
    | In prima fila ci sono undici bambini. Quando Timoteo cade dalla sedia ridono in dieci.
    bambinaFp n| Perché cade *sempre* da quella parte?
    timoteoFp n| Perché è la terza persona singolare.
    | È la prima volta che Timoteo risponde al pubblico. Si siede sul bordo della pista, col naso rosso, e glielo spiega. Alla fine la bambina ride, e lui no. Lui ha un'altra faccia.`);
  await palco(C, 'mattina2', 700);
  await D(C, `
    ubaldoFp n| Maestro.
    timoteoFp s| Direttore, io non ho ancora deciso!
    ubaldoFp n| Lo so. È per questo che te lo dico io.
    | Timoteo cuce la sua toppa: è a quadretti, ed è l'unica dritta.
    timoteoFp t| Mela. Le porte. Tu... quando sei davanti a una porta, chiama Milo. Digli che è galanteria.
    melaFp n| Va bene. Ma perché?
    | Lui apre la bocca, e per una volta non trova il verbo. Le fa un inchino. Poi, per uscire, spalanca una tenda che era già aperta.
    doreFp n| Sette, sei, cinque. Tengo il conto anch'io, signorina.`);
}
// ---------------------------------------------------------------- Salitalunga
export async function sera3(C) {
  const r = await mette(2);
  await palco(C, 'pista3', 700);
  await D(C, `
    ${esito(r, 'Tre numeri soltanto, ma messi così bene che sembrano sei. A Salitalunga battono le mani fuori tempo, e di cuore.')}
    | La Contessa esce dal tendone fra gli applausi. Fuori c'è la discesa.
    pinoFp n| Di' a Gino di tirare il freno.
    ginoFp n| Di' a Pino che il freno è *davanti*.
    @sfx quake
    | Lo spago fa un rumore piccolo. L'elefante no.
    ubaldoFp s| La Contessa! Verso il paese! Con dentro *l'orchestra*!`);
  await lotta(C, 'contessaFp', ['gemelliFp', 'braceFp', 'ubaldoFp']);
  await palco(C, 'mattina3', 700);
  await D(C, `
    | La Contessa si è fermata contro un pagliaio. Si è aperta esattamente a metà.
    | Pino e Gino sono seduti nella paglia, uno di qua e uno di là. Per la prima volta non c'è niente in mezzo.
    pinoFp n| Gino.
    ginoFp s| Dici *a me*?
    pinoFp t| Non eri fuori tempo, ad agosto. Ero io.
    ginoFp t| Lo so. Lì dietro si sente tutto.
    | Partono in due direzioni, con mezzo elefante per uno. Sul tendone lasciano una toppa grigia sola, cucita da due parti.
    pinoFp n| Mela, la sabbia. Fatela passare, ogni tanto.
    ginoFp n| Per i piedi della Contessa.
    melaFp n| Ma la Contessa ve la portate via.
    | Si guardano. Alla fine sono d'accordo su qualcosa: scappano.`);
}
// ---------------------------------------------------------------- Altariva
export async function sera4(C) {
  await palco(C, 'dore', 700);
  await D(C, `
    | Il tendone, la sera, è pieno di posti. Il Cavalier Dorè è seduto in quello migliore, col contratto sulle ginocchia.
    doreFp n| Faccio economia di parole. Lei ha dei debiti, e una ragazza che non respira. Io ho un teatro.
    miloFp n| Chi è che non respira?
    ubaldoFp d| La *platea*, ragazzo. È un modo di dire. Vai a prendermi il cilindro.
    miloFp n| Ce l'hai in testa.
    ubaldoFp d| L'altro.
    | Milo va. Mela guarda lo zio. Lo zio guarda il contratto, lo piega in quattro, poi in otto, e ci fa una barchetta.
    ubaldoFp n| I Serafini non espongono nessuno. Al massimo si mettono in mostra da soli.
    doreFp g| Peccato. Allora mi riprendo il tendone. Ragazzi?
    | Da dietro la tenda escono due automi identici, col sorriso dipinto. Fanno un salto mortale. Atterrano insieme, sulla stessa nota.
    doreFp n| I Gemelli Perfetti. Non sbagliano mai.
    miloFp a| E allora che gusto c'è?
    | È già tornato. Col cilindro sbagliato, e con Brace.`);
  await lotta(C, 'doreFp', ['gemelliFp', 'braceFp', 'ubaldoFp']);
  await palco(C, 'ultima', 700);
  await D(C, `
    | I Gemelli Perfetti sono finiti a testa in giù in un secchio. Continuano a sorridere. Dorè strappa la ricevuta dei debiti, perché Brace gli tiene una torcia molto vicino ai baffi.
    braceFp n| Ultima fiammata. Domani comincio a spegnerle.
    | Cuce la sua toppa, arancione, un po' bruciata. Poi restano in tre.
    ubaldoFp n| Ho una sorella al mare, con una sedia che guarda dalla parte giusta. Le ho detto che prima finivo la tournée.
    ubaldoFp n| Il tendone è vostro. Domani sera è l'ultimo spettacolo. Decidi tu la scaletta, Mela, che hai sempre visto tutto.`);
  const op = ['«Lo facciamo noi tre. Per bene.»', '«Li facciamo tornare tutti. Una sera sola.»']; if (saTre73()) op.push('«Li facciamo tornare. Devo dire grazie a uno per uno.»');
  const f = S.flags.finFp = await C.choose('Com\'è l\'ultima scaletta del Circo Serafini?', op); await FINALI[f](C);
}
// ---------------------------------------------------------------- I tre finali
const fine = async (C, n, righe) => {
  await palco(C, 'fuori', 800); await D(C, righe.map(r => '| ' + r).join('\n')); await palco(C, 'coda', 900);
  await D(C, `
    | Un anno dopo, nel tendone vuoto, entrano delle persone che non hanno pagato il biglietto. Una è una principessa. Con loro c'è un lupo.
    miloFp r| Pubblico! *Pubblico!* Mela, guarda!
    | Mela guarda. Quello col mestolo la saluta un momento dopo aver salutato Milo. Il lupo abbassa le orecchie. Un automa apre la bocca, e un ragazzo gli dice: adesso no.
    melaFp f| (Eccoli. Altri che ci metteranno un po' a dirmelo.)
    miloFp f| Pronta? I gemelli che la gravità...
    melaFp f| ...non ha ancora notato.`);
  chiudi('programma', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500); await C.card('Fine', storia('programma').fini[n]); await C.theEnd();
};
const FINALI = [async C => {
  await palco(C, 'ultimo', 700);
  await D(C, `
    ubaldoFp d| Signore e signori! Questa sera, per la prima e ultima volta in Altariva...
    | Le panche ascoltano con molta attenzione. In terza fila c'è una signora che era entrata per la pioggia.
    ubaldoFp t| ...i miei nipoti.
    | Tre torce, a triangolo. Milo sale. Mela è già di là, a testa in giù, con le braccia tese. Fra loro due ci sono sei metri di niente.
    miloFp n| Senza rete?
    melaFp n| Non l'abbiamo mai avuta. L'ha venduta zio, l'anno della grandine.
    | Lui salta. E lei, come ogni sera, strizza gli occhi e pensa: *arriva, arriva, arriva*.
    @wait 700 ; sfx ok
    | Arriva.
    | La signora della pioggia si alza in piedi. Lo zio pure. In due fanno un baccano da duecento.`);
  await fine(C, 0, ['Lo zio Ubaldo è partito la mattina dopo, con la sedia già in testa. La sua toppa è nera e lucida: è un pezzo di cilindro.', 'Mela ha contato le toppe. Cinque. Ha pensato che un tendone, a forza di buchi e di gente, diventa un\'altra cosa. Forse un album.', 'Fuori, Milo ha appeso un cartello: «Torniamo subito». Non si sa a chi lo dicesse.']);
}, async C => {
  await palco(C, 'tutti', 700);
  await D(C, `
    | Milo scrive cinque lettere. Mela detta, e lui aggiunge i punti esclamativi. Arrivano tutti, la sera dopo, su un carro del pane.
    | Lo spettacolo è un disastro. Il cannone spara la torta. Timoteo corregge il pubblico. Le due metà della Contessa entrano da parti opposte, e si incontrano nel punto sbagliato.
    ginoFp n| Sei fuori tempo!
    pinoFp r| Sì! Anche tu!
    olimpiaFp r| Io ho una fame, stasera!
    | A cena apparecchiano in nove, col fornaio. Olimpia si siede accanto a Mela, senza guardare. A fine pasto la nona scodella è vuota.
    melaFp f| (Il gatto.)
    miloFp n| Perché ridi?
    melaFp f| Perché siamo pari. Per una sera. Sette artisti, un elefante...
    miloFp r| ...e i gemelli!`);
  await fine(C, 1, ['La mattina dopo ripartono, tutti insieme e ognuno da una parte. Nessuno dice addio: lo zio ha proibito la parola, insieme a «chiuso».', 'Ogni anno, l\'ultima sera di ottobre, su una strada della Marca passa un carro del pane con dentro un pagliaccio che spiega i verbi.', 'Fuori dal tendone Milo ha appeso un cartello: «Torniamo subito». Per loro era vero.']);
}, async C => {
  await palco(C, 'tutti', 700);
  await D(C, `
    | Arrivano tutti, la sera dopo, su un carro del pane. Milo corre a sistemare le corde. Ci metterà un quarto d'ora. È quello che le serve.
    melaFp n| Olimpia. La zuppa di ceci. Com'era?
    | Olimpia diventa rossa come il suo mantello.
    olimpiaFp t| ...Troppo salata. Tutte le volte. Tu lo *sapevi*?
    timoteoFp s| Sapeva che cosa? Che cosa sai, *tu*?
    olimpiaFp n| Che lei non può... Perché, *tu* che cosa sai?
    timoteoFp n| Io aprivo le porte!
    pinoFp s| Noi facevamo la *sabbia*!
    ginoFp s| Credevamo di essere gli unici!
    braceFp a| Nove anni con tre torce, che ho il mal di testa da nove anni, e lo sapevate *tutti*?
    | Lo zio Ubaldo si gira il cilindro fra le mani.
    ubaldoFp t| Io ho nove paia di scarpe.
    @wait 800
    | Nessuno parla. Poi Olimpia comincia a ridere, e quando ride Olimpia trema anche il palo di mezzo.
    melaFp t| Io credevo di essere bravissima.
    olimpiaFp f| Lo eri, tesoro. Era un numero difficile. Ci volevano otto persone.
    miloFp n| Fatto! Di che cosa parlate?
    | Si voltano tutti insieme. Nove anni di mestiere.
    ubaldoFp d| *Di scarpe.*`);
  await fine(C, 2, ['Quella sera, quando Milo salta, sotto ci sono sei persone che guardano lei. È la prima volta che qualcuno la saluta per prima.', 'Ripartono la mattina dopo. Nessuno le dice di dirglielo. Timoteo le scrive su un foglietto: «Che tu possa». È un congiuntivo.', 'Fuori dal tendone Milo ha appeso un cartello: «Torniamo subito». Lei ci ha fatto aggiungere, sotto, in piccolo: «Grazie».']);
}];
export const sere73 = [sera1, sera2, sera3, sera4];
