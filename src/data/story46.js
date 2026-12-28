// Pareggio: dialoghi, manovre e finali. ATTENZIONE: contiene tutta la trama di questa storia, e viene dopo la storia principale.
// Ottavia torna a fare esami nell'accademia che le aveva dato insufficiente. Fermi nella storia principale: il «Trattato sulle ritirate», scritto a ventitré anni; il compito sul metodo Corvo, «Forse vuole che si perdano», insufficiente; la domanda che si fa da quando aveva undici anni, «come si vince senza perdere nessuno?»; gli scacchi con la capitana, che perdeva apposta; ha ragione quasi sempre, e aspetta un secondo per l'applauso (story2.js, chats.js, chats4.js, finali.js, diario.js).
// Tre giorni (S.flags.giornoOt), tre cose da guardare al giorno (COSE46) e una manovra (MANOVRE, manovra.js). Com'è andata sta in S.flags.manOt (0-2). Chi si perde sul plastico è preso prigioniero: qui non muore nessuno, e la storia lo dice.
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { manovra } from '../manovra.js';

export const PALCHI46 = {};
const palco = (C, id) => PALCHI46[id](C);
export const NOMI46 = { ottaviaOt: 'Ottavia', teaOt: 'Tea', prospOt: 'Prospero', colonOt: 'Colonnello Alvisi', malvOt: 'Professor Malvezzi', trincaOt: 'Capitan Trinca', attendOt: 'Attendente', mercOt: 'Mercenario' };
export const giornoOt = () => S.flags.giornoOt || 0, vistoOt = k => !!S.flags.vistiOt?.[k], manOt = i => S.flags.manOt?.[i], contoOt = () => (S.flags.manOt || []).reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------- Le manovre. Ogni volta c'è una strada che li porta fuori tutti, ed è sempre più lunga di quella che ne lascia indietro uno
const NOMI = ['Ruggero', 'Elio', 'Bruno'];
export const MANOVRE = [
  { titolo: 'Prima manovra: il mulino', dice: 'Tre pattuglie da portare all\'uscita verde, una casella per volta. La ronda gira sempre allo stesso modo. Hai 24 mosse.', nomi: NOMI, max: 24, righe: ['..U#.', '.....', '.....', '.#..#', '.....'], noi: [[1, 4], [2, 4], [3, 4]], ronde: [{ giro: [[3, 3], [3, 2], [3, 1], [3, 2]], r: 2 }] },
  { titolo: 'Seconda manovra: le due strade', dice: 'Le ronde adesso sono due. Il regolamento dice: «Perdite accettabili, una su tre». Hai 32 mosse.', nomi: NOMI, max: 32, righe: ['..U##', '.....', '#....', '#....', '...#.', '.....'], noi: [[0, 5], [1, 5], [2, 5]], ronde: [{ giro: [[2, 3], [2, 2], [2, 3], [2, 4]], r: 2 }, { giro: [[4, 3], [4, 2], [3, 2], [3, 3]], r: 1 }] },
  { titolo: 'Sasso Alto, questa notte', dice: 'Non è un esercizio. Tre ronde, nove uomini divisi in tre. Hai 38 mosse.', nomi: ['Tano', 'Elio', 'Bruno'], max: 38, righe: ['U.....', '......', '....#.', '...###', '#..#..', '...#..'], noi: [[0, 5], [1, 5], [2, 5]], ronde: [{ giro: [[1, 3], [2, 3], [1, 3], [0, 3]], r: 2 }, { giro: [[3, 1], [3, 0], [3, 1], [3, 2]], r: 1 }, { giro: [[1, 1], [2, 1], [1, 1], [0, 1]], r: 1 }] },
];
async function plastico(C, i) { const r = await manovra(MANOVRE[i]); (S.flags.manOt ||= [])[i] = r.v; (S.flags.salviOt ||= [])[i] = r.salvi; return r; }

// ---------------------------------------------------------------- Quello che si vede guardando
export const COSE46 = [
  {
    registro: ['Nel registro c\'è una colonna: «Perdite accettabili».', `| Il registro degli esami. Le colonne sono quattro: nome, voto, mosse, perdite accettabili.\n| In fondo alla pagina qualcuno ha fatto la somma. Dell'ultima colonna, non dei voti.\nottaviaOt n| La somma dei soldatini. Che scrupolo.`],
    finestra: ['Dopo ogni esame, dalla torre parte un piccione.', `| Dalla finestra si vede una torretta. Un attendente apre una gabbia e un piccione prende il volo, verso nord.\nteaOt n| Parte sempre dopo gli esami.\nottaviaOt n| Per dare i voti alle famiglie?\nteaOt n| ...Le famiglie stanno a sud.`],
    quadro: ['Il quadro del corso di dodici anni fa ha un posto vuoto: il mio.', `| Una fila di ritratti, corso per corso. In quello di dodici anni fa ci sono ventiquattro facce e un rettangolo più chiaro.\nottaviaOt n| Avevo un brutto cappello. Avranno avuto pietà.\n| Il chiodo c'è ancora. È lucido. Qualcuno lo spolvera.`],
  },
  {
    banderuola: ['Sul mulino del plastico la banderuola oggi è storta. Ieri era dritta.', `| Su uno sgabello c'è il mulino del plastico: l'hanno staccato per lavorarci. Sul tetto ha una banderuola di latta, grande come un'unghia.\nottaviaOt n| Ieri era dritta.\nteaOt n| Stamattina mi hanno detto di piegarla.\nottaviaOt s| Chi si prende il disturbo di *rompere* un modellino?`],
    secchio: ['L\'argilla del plastico è fresca: lo cambiano ogni mattina.', `| Un secchio d'argilla, ancora umida. Accanto, un foglio con le misure: «Riva est, due dita in meno. Ha piovuto.»\n| Fuori, a Collalto, non piove da nove giorni.\nottaviaOt c| Qui no.`],
    piccione: ['Il piccione tornato all\'alba ha un nastro nero.', `| La piccionaia. Un piccione è rientrato da poco: ha le zampe infangate e un nastro alla destra.\n| Nella cassetta ci sono nastri bianchi e nastri neri. Dei bianchi ce ne sono ancora tanti. I neri sono quasi finiti.\nottaviaOt n| Una volta li legavano ai fiaschi, per ricordarsi quelli vuoti.\n| Lo dice a voce alta, per sentire se ci crede.`],
  },
  {
    soldatino: ['Sotto i soldatini Tea ha inciso dei nomi. Sono sul ruolo della truppa.', `| Un soldatino di piombo, a pancia in su. Sotto la base, inciso con uno spillo: «Bruno. Ha paura dei cani.»\n| Un altro. «Tano. Russa.» Il nome è fresco. Sotto se ne legge ancora uno, grattato via: «Ruggero. Canta.»\n| Il terzo è più consumato degli altri, come una moneta tenuta in tasca. «Elio.» E basta.`],
    compito: ['Il mio vecchio compito. Il voto è insufficiente. Il timbro dice «Spedito».', `| Un cassetto con scritto «Rell». Dentro, un compito di dodici anni fa. La calligrafia è di una che ha fretta di avere ragione.\n| In alto, in rosso: «Insufficiente.» In basso, in blu, un timbro piccolo: «Spedito. Ore 21.»\nottaviaOt s| Spedito *dove*?`],
    lumi: ['Nella valle, a nord, ci sono delle luci che girano. Sempre uguali.', `| La finestra a nord. In fondo alla valle, nel buio, tre luci vanno e vengono. Tre passi avanti, tre indietro.\n| Ottavia le guarda per un minuto intero. Poi non le guarda più: conta.\nottaviaOt c| Le so già. Le ho avute davanti ieri, sul tavolo.`],
  },
];

// ---------------------------------------------------------------- L'inizio
export async function apertura(C) {
  await palco(C, 'aula'); C.music('consiglio'); await C.fade(0, 1400);
  await D(C, `| Accademia di Collalto, in Valmora. Qui si insegna la guerra ai figli di chi non ci va.
    | Dodici anni fa Ottavia Rell è uscita da questa porta con un'insufficienza. Oggi rientra dalla stessa porta, con un cappello migliore.
    malvOt f| Rell. Il suo «Trattato sulle ritirate» lo facciamo studiare al secondo anno.
    ottaviaOt n| Lei mi ha bocciata, professor Malvezzi.
    malvOt n| Insufficiente. Non esageri.
    ottaviaOt f| Me lo sono fatto incorniciare.
    | Aspetta un secondo. L'applauso non arriva. Il professore però sorride verso il punto giusto: vede poco, ma sente benissimo.`);
  await D(C, `colonOt n| Colonnello Alvisi. Comando io, qui. Abbiamo tre giorni di esami, dottoressa, e nessuno che sappia dire ai ragazzi dove sbagliano.
    ottaviaOt n| Dipende da quanto tempo ha.
    | In mezzo all'aula c'è una valle. È lunga quattro metri: colline d'argilla, un fiume di vetro, un mulino. E tre soldatini di piombo.
    prospOt n| Prospero Alvisi. Ultimo anno. Primo del corso.
    ottaviaOt n| Alvisi come...
    colonOt n| Mio nipote. Non ne tenga conto.
    prospOt n| Ne tenga conto *un po'*.
    @wait 300
    | Dietro il tavolo, all'altezza del mulino, spuntano due occhi e una frangia.
    colonOt n| La figlia della lavandaia. Rimette a posto i pezzi.
    teaOt n| Mi chiamo Tea. Ho undici anni. E quello non va lì.
    colonOt n| Tea.
    teaOt n| Se il fiume è alto, lì *non ci va*.
    | Il colonnello guarda il fiume di vetro. Poi, senza farsi notare, sposta il pezzo.`);
  await D(C, `ottaviaOt d| Bene. Prima mostro io, poi giudico voi. Datemi un'ora per guardarmi intorno. Mi piace sapere in che stanza ho torto.`);
}

// ---------------------------------------------------------------- Primo giorno: la dimostrazione
async function primaSera(C) {
  await palco(C, 'tavolo'); C.music('lume'); await C.fade(0, 900);
  await D(C, `| Il primo problema è sul tavolo: tre pattuglie, un mulino, una ronda nemica che gira.
    prospOt n| Lo conosciamo. Soluzione classica, nove mosse. Si perde quello di sinistra.
    ottaviaOt n| E che cosa ha fatto, quello di sinistra?
    prospOt s| ...Prego?
    ottaviaOt n| Per meritarselo.
    teaOt n| Si chiama Ruggero.
    | Ridono tutti, tranne due.`); const r = await plastico(C, 0);
  await palco(C, 'aula2'); await C.fade(0, 600);
  await D(C, r.v === 2 ? `| Tre soldatini, in fila, sull'erba dipinta dall'altra parte del fiume. ${r.mosse} mosse.
    prospOt n| Il regolamento ne concede nove.
    ottaviaOt n| Il regolamento ne ha portati fuori due.
    @wait 500
    | Il colonnello non dice niente. Guarda i tre pezzi come si guarda una sedia che non ci si aspettava di trovare.
    colonOt t| Tutti e tre.
    ottaviaOt f| È un'abitudine.` : `| ${r.salvi === 2 ? 'Ne sono usciti due. Il terzo è rimasto vicino al mulino, coricato.' : r.salvi ? 'Ne è uscito uno. Gli altri due sono rimasti vicino al mulino, coricati.' : 'Sono coricati tutti e tre, vicino al mulino.'}
    prospOt n| È la soluzione classica.${r.salvi === 2 ? '' : ' Fatta male.'}
    ottaviaOt c| ...Datemi un momento.
    | Nessuno glielo ha mai sentito dire. Tea raccoglie i pezzi e li asciuga col grembiule, anche se non sono bagnati.`);
  await D(C, `teaOt n| Dottoressa. Se uno viene preso, dopo dove va?
    ottaviaOt n| Nella scatola, con gli altri.
    teaOt n| No, dico *dopo*.
    | Il colonnello tossisce. Dalla torretta, a nord, parte un piccione.
    malvOt n| È tardi, bambina. Metti via la valle.`);
}

// ---------------------------------------------------------------- Secondo giorno: l'esame di Prospero
async function secondaSera(C) {
  await palco(C, 'tavolo'); C.music('lume'); await C.fade(0, 900);
  await D(C, `| Prospero Alvisi, primo del corso, muove in fretta e bene. Due pattuglie arrivano al ponte. La terza resta dov'era.
    prospOt f| Tredici mosse. Perdite: una su tre. *Accettabili.*
    colonOt n| Ventotto.
    ottaviaOt n| Posso?
    | Rimette i tre pezzi all'inizio. La banderuola del mulino, storta, le graffia un dito.`); const r = await plastico(C, 1);
  await palco(C, 'aula2'); await C.fade(0, 600);
  await D(C, `${r.v === 2 ? `| Sono fuori tutti e tre. In aula si sente il fiume, che è di vetro e non fa rumore.
    prospOt s| Ci ha messo ${r.mosse} mosse. Io tredici.
    ottaviaOt n| Certo. A chi resta indietro nessuno chiede quanto ci ha messo.` : `ottaviaOt c| ${r.salvi === 2 ? 'Anch\'io ne ho perso uno.' : r.salvi ? 'Io ne ho persi due.' : 'Io li ho persi tutti.'}
    prospOt n| Allora il problema è fatto così.
    ottaviaOt n| No. Sono io che non l'ho trovata. È molto diverso, e di solito non lo ammetto davanti a testimoni.`}
    @wait 300
    ottaviaOt n| Quale manda, colonnello?
    colonOt s| Come dice?
    ottaviaOt d| Il piccione. Parte fra poco. Quale soluzione manda?
    @wait 700
    colonOt n| Attendenti. Accompagnate la dottoressa in camera. È stanca.`);
  await palco(C, 'corridoio'); C.music('brina'); await C.fade(0, 900);
  await D(C, `| Le undici di sera. In fondo all'aula c'è la porta dell'archivio, e davanti ci sono due attendenti.
    attendOt n| Dottoressa. Dorma.
    ottaviaOt n| Ho dormito a marzo.
    @sfx passo ; wait 300
    prospOt n| Fermi! Sono Prospero Alvisi. Primo del corso!
    attendOt n| Signorino, torni a letto.
    prospOt t| Ho chiesto a mio zio se il pezzo che ho lasciato indietro era un pezzo. Non mi ha risposto. Mi ha rimboccato le coperte.
    prospOt d| Ho diciassette anni.
    | Sfila la spada. Gli trema. È quella da esame, senza filo.
    ottaviaOt n| Stia alla mia sinistra. E, se può, non sia accettabile.`); C.music('battaglia'); await C.battle('corridoioOt'); C.music('brina'); await C.fade(0, 500);
  await D(C, `| Gli attendenti si siedono per terra. Il più vecchio si tiene un ginocchio, e ha l'aria di uno a cui hanno tolto un peso.
    attendOt t| La chiave è sotto il vaso. Il nastro lo lego io, dottoressa. Da due anni. Ieri era nero.
    ottaviaOt n| ...Quanti?
    attendOt t| Una pattuglia. Quella di sinistra.
    | Prospero guarda la propria mano. È la stessa che stamattina ha mosso i pezzi.`);
}

// ---------------------------------------------------------------- Terzo giorno: la notte
async function terzo(C) {
  await palco(C, 'notte'); C.music('cella'); await C.fade(0, 1000);
  await D(C, `| L'aula, di notte. Il colonnello è seduto davanti alla valle. Ha in mano un soldatino, e non lo sta spostando.
    ottaviaOt n| Sasso Alto. Un mulino, un fiume, tre guadi. È a sei ore da qui, verso nord.
    colonOt n| Sette. Hanno rotto il ponte.
    ottaviaOt n| Lo so. Ieri sul plastico c'era ancora.
    @wait 600
    colonOt t| Me ne restano nove. Tre pattuglie. Li ho mandati a sorvegliare un mulino, e la compagnia di Trinca ha chiuso la valle. Mercenari. Un anno di paga arretrata: nostra. Tengono chi prendono, e aspettano che qualcuno li paghi.
    colonOt t| Ho scritto al comando undici volte. Rispondono che non risulta nessuna valle.
    ottaviaOt n| E allora li fa muovere dai ragazzi.
    colonOt a| Li muovevo *io*! Ne perdevo due su tre!
    | La voce gli esce troppo forte. Poi si guarda intorno, e l'aula è vuota, e i banchi sono piccoli.
    colonOt c| I ragazzi, uno.`);
  await D(C, `prospOt t| Zio. Ventotto.
    colonOt t| Era un buon compito.
    prospOt t| *Ruggero canta.* Il pezzo che ho lasciato indietro. Canta piano, quando è di guardia. Lo sapevi? Io l'ho saputo stanotte da una lavandaia di undici anni.
    @wait 700
    malvOt n| Dodici anni fa c'era un'altra valle. Un altro colonnello. E una ragazza che consegnò il compito per ultima, con sopra una sola riga di commento.
    ottaviaOt n| «Forse vuole che si perdano.» Lei mi mise insufficiente.
    malvOt n| Quella era la parte sul Corvo. Io parlo della parte dietro. C'era un problema. Tre pattuglie, un fiume.
    ottaviaOt n| Non me lo ricordo.
    malvOt n| Io sì. Trentuno mosse. Tutti e nove. La spedirono alle ventuno, e all'alba arrivò un nastro bianco. Il primo che vedevo.
    @wait 600
    ottaviaOt s| Allora perché...
    malvOt t| Perché col trenta l'avrebbero tenuta qui. In questa stanza. A farne un'altra il giorno dopo, e un'altra ancora, a vent'anni, senza dirglielo. Con un'insufficienza si va via.
    malvOt t| È il voto più alto che abbia mai dato.`);
  await D(C, `| Ottavia, per la prima volta in tre giorni, non aspetta l'applauso. Si toglie gli occhiali e li pulisce, e ci mette molto più del necessario.
    teaOt n| Uno era mio papà.
    ottaviaOt s| ...Come?
    teaOt n| Di quei nove. È tornato, e ha sposato la mamma, e l'anno dopo sono nata io. Adesso è lì di nuovo.
    | Alza il soldatino più consumato. Quello con scritto soltanto «Elio».
    teaOt t| Non ci ho scritto altro perché le cose sue le so.
    @sfx bell ; wait 600
    colonOt n| Le quattro. Il piccione deve partire adesso, o arriva con la luce.`);
  const s = await C.choose('Chi muove i pezzi?', ['«Tea. La valle la conosce lei.»', '«Io. È il mio mestiere.»', '«Lei, colonnello. Ma stavolta dica i nomi.»']); S.flags.sceltaOt = s;
  await D(C, [`ottaviaOt n| La sai a memoria. Io ti tengo il conto delle ronde.
    teaOt t| E se sbaglio?
    ottaviaOt n| Torniamo indietro di una mossa. Tutte le volte che serve. È per questo che si fa prima sul tavolo.`, `ottaviaOt n| Da quando avevo undici anni mi faccio una domanda sola. Vediamo se in tutto questo tempo ho imparato a rispondere.
    teaOt n| Che domanda?
    ottaviaOt n| Come si vince senza perdere nessuno.
    teaOt n| Li conti prima. E li conti dopo.`, `colonOt t| Io ne perdo due su tre.
    ottaviaOt n| Lei muoveva la sinistra, il centro e la destra. Provi con Bruno, Elio e Tano.
    | La mano del colonnello si ferma sopra il primo pezzo. Poi lo prende in un altro modo. Come si prende qualcosa che può cadere.`][s]);
  const r = await plastico(C, 2);
  await palco(C, 'notte2'); C.music('triste'); await C.fade(0, 700);
  await D(C, `| ${r.mosse} mosse, scritte in piccolo su un foglio largo un dito. ${r.v === 2 ? 'Nessuna croce.' : r.salvi ? `${r.salvi === 2 ? 'Una croce' : 'Due croci'}, che nessuno ha voluto disegnare e che Tea ha disegnato.` : 'Tre croci. Il foglio pesa quanto una pietra.'}
    ${r.v === 2 ? '' : 'ottaviaOt c| È la migliore che ho trovato. Non è la migliore che c\'è.\n    '}@sfx wind ; wait 600
    | Il piccione parte. Fa un giro sopra la torre, e prende a nord.
    ottaviaOt d| E adesso andiamo.
    colonOt s| Dove?
    ottaviaOt n| La manovra li porta al guado. Al guado, all'alba, ci arriva anche Trinca. Sul plastico quella parte non c'è: finisce il tavolo.
    prospOt n| Io ho una spada senza filo.
    ottaviaOt f| Io ho un bastone. Siamo quasi un esercito.`);
  await palco(C, 'guado'); C.music('brina'); await C.fade(0, 1100);
  await D(C, `| Sasso Alto, prima luce. Il fiume non è di vetro, e fa parecchio rumore. Il mulino c'è davvero. La banderuola è storta.
    ${r.salvi ? `| ${r.salvi === 3 ? 'Nove uomini' : r.salvi === 2 ? 'Sei uomini' : 'Tre uomini'} escono dalle canne, uno dietro l'altro, con le scarpe in mano.` : '| Dalle canne non esce nessuno. Dall\'altra parte, vicino al mulino, ci sono nove uomini seduti in fila, con le mani legate.'}
    trincaOt n| Fermi lì. Bella passeggiata. Chi vi ha detto dove stavano le mie ronde?
    ottaviaOt n| Lei. Tre passi avanti, tre indietro. Tutte le notti. Un uomo che non riceve la paga diventa preciso: è l'unica cosa che gli resta.
    trincaOt a| Un anno! Un anno che aspettiamo! *Quello* è il responsabile?
    colonOt d| Sì.
    | Lo dice subito. Sembra che aspettasse la domanda da due anni.
    trincaOt n| Allora prendo anche lui.`); C.music('boss'); await C.battle('trincaOt'); C.music('memoria'); await C.fade(0, 600);
  await D(C, `| Trinca si siede sulla riva e si sfila uno stivale. Ne esce mezzo fiume.
    trincaOt t| Settantadue uomini. Lo sa quante lettere ho scritto, io?
    ottaviaOt n| Undici.
    trincaOt s| ...Dodici.
    ottaviaOt n| Allora ne risultano due, di valli che non risultano.`); return finale(C, r);
}

// ---------------------------------------------------------------- I finali
export const versoOt = () => manOt(2) === 2 && contoOt() >= 5 ? 1 : manOt(2) ? 2 : 3;
// Trinca ne teneva già dodici; stanotte se ne aggiungono tre per ogni pattuglia rimasta indietro
const quanti = r => ['ventuno', 'diciotto', 'quindici', 'dodici'][r.salvi], tutti = r => ['novantatré', 'novanta', 'ottantasette', 'ottantaquattro'][r.salvi];
const FINI = r => ({
  1: [['riva', `| Dal mulino Trinca fa uscire anche gli altri, i dodici dei mesi scorsi. Le corde le scioglie lui. In testa ce n'è uno che canta piano.
    prospOt t| ...Ruggero?
    | Ventuno uomini. Il colonnello li conta a voce alta, e chiama ognuno per nome. Al terzo sbaglia, si ferma, e chiede scusa.
    | L'ultimo della fila è alto e ha la frangia tagliata male. Guarda il bastone, il berretto, gli occhiali.
    | «Scusi. Noi, dodici anni fa, un'altra valle. Il foglio era pieno di frecce e in fondo c'era scritto: *coraggio, è lunga ma ci state tutti.* È stata lei?»
    @wait 800
    ottaviaOt t| ...Non mi ricordavo di averlo scritto.
    | «Io sì», dice Elio. «L'ho letto a mia figlia tutte le sere.»`], ['aula3', `| A Collalto il registro ha una colonna nuova. L'ha tracciata Tea, col righello. «Tornati.»
    | La paga di Trinca è arrivata: ha scritto al comando Ottavia, una volta sola. La lettera era di tre righe, e alla terza c'era una domanda.
    prospOt n| Ho rifatto il compito. Trentaquattro mosse.
    ottaviaOt n| Perdite?
    prospOt f| Non è contemplato.
    @wait 500
    | Sul muro, nel quadro di dodici anni fa, il rettangolo chiaro non c'è più. Il cappello è bruttissimo.
    malvOt n| Le devo correggere un voto, Rell.
    ottaviaOt f| Non si azzardi.
    @wait 500
    teaOt n| Dottoressa. Una partita?
    | Undici mosse dopo, Ottavia lascia la torre scoperta. Tea la guarda. Guarda lei. Poi, senza dire niente, scopre la sua.
    teaOt g| Pareggio.`]],
  2: [['riva', `| ${r.salvi === 3 ? 'Nove uomini sono sulla riva. Ma ieri, e il mese scorso, e quello prima, ne erano rimasti altri: li ha tutti Trinca, al mulino. Sono dodici.' : `${r.salvi === 2 ? 'Sei uomini sono sulla riva, e tre' : 'Tre uomini sono sulla riva, e sei'} sono al mulino, con quelli dei mesi scorsi. In tutto fanno ${quanti(r)}.`}
    trincaOt n| Gli do da mangiare quello che mangiamo noi. Cioè poco. Senza paga non li posso rendere: i miei non capirebbero.
    ottaviaOt n| Sa giocare a scacchi?
    trincaOt n| Abbastanza da non farlo con lei.
    ottaviaOt n| Allora facciamo così. Io scrivo una lettera, e lei la firma accanto a me. Se in tre giorni non arriva la paga, può tenere anche un'esperta di ritirate. Vale parecchio. Me lo dicono tutti.`], ['aula3', `| Resta tre giorni al mulino. Aggiusta la banderuola. Insegna a ${quanti(r)} prigionieri e a settantadue guardie a non muoversi sempre allo stesso modo.
    | Il terzo giorno arriva un carro, con un anno di paga e un ragazzo di diciassette anni seduto sopra la cassa, con una spada senza filo.
    prospOt d| Ho detto al comando che la valle *risulta*. L'ho detto sul tavolo del comando. In piedi.
    @wait 500
    | Tornano tutti insieme, prigionieri e guardie, perché la strada è la stessa. Sulla porta dell'accademia c'è Tea. Li conta.
    | Li conta un'altra volta. Poi corre, e la conta si perde.
    @wait 500
    ottaviaOt n| Ci ho messo ${quanti(r)} uomini e tre giorni in più del necessario.
    malvOt n| Che voto si darebbe?
    ottaviaOt n| Si va via, con un'insufficienza. Io stavolta resto fino a venerdì.`]],
  3: [['riva', `| Al mulino, seduti in fila, i prigionieri sono ${quanti(r)}. ${r.salvi ? 'Sei' : 'Nove'} sono di stanotte.
    | Ottavia li guarda uno per uno. Ha le mani in tasca, perché le tremano, e non vuole che si veda. Si vede.
    ottaviaOt c| Ho avuto torto. Tre volte. L'ho sempre trovato uno scandalo quando capitava agli altri.
    trincaOt n| E adesso?
    ottaviaOt n| Adesso le insegno una cosa che so fare benissimo. Si chiama ritirata. Si va via tutti, dalla stessa parte, voi e loro, e la paga la chiediamo di persona. In ${tutti(r)}.`], ['aula3', `| Al comando risultano, all'improvviso, ${tutti(r)} uomini nel cortile. Si siedono. Non dicono niente. Uno ha un berretto rosso, e parla per due ore.
    | La paga arriva prima di cena.
    @wait 500
    | A Collalto l'ultimo registro si chiude a metà pagina. Sotto «Voto», alla riga della dottoressa Rell, c'è scritto: «Insufficiente». La calligrafia è la sua.
    malvOt n| Se l'è dato da sola?
    ottaviaOt n| È il voto di chi se ne deve andare. Io però ho capito a che cosa serve, e resto. Il lunedì. Finché non imparano a riportarli.
    teaOt n| Comincio io.
    @wait 500
    | Rimette i tre pezzi all'inizio. Suo padre, dalla porta, la guarda muovere il più consumato. Per primo. Lontano dal mulino.
    ottaviaOt f| Coraggio. È lunga, ma ci state tutti.`]],
});
async function finale(C, r) {
  const f = versoOt(); await C.fade(1, 700); for (const [q, t] of FINI(r)[f]) { await palco(C, q); C.music(q === 'riva' ? 'memoria' : f === 3 ? 'triste' : 'speranza'); await C.fade(0, 1000); await D(C, t); } await C.fade(1, 1200);
  chiudi('esame', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('esame').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const sere = [primaSera, secondaSera, terzo];
export const OBIETTIVI46 = ['Guardati intorno nell\'aula, poi vai al plastico', 'Guarda che cosa è cambiato, poi vai al plastico', 'Fruga nell\'archivio, poi vai al plastico'];

// ---------------------------------------------------------------- Chi c'è in giro
const due = (a, b) => C => D(C, (S.met[a.slice(0, 40)] = (S.met[a.slice(0, 40)] ?? -1) + 1) ? b : a);
export const GENTE46 = [
  { teaOt: due(`teaOt n| I pezzi si prendono dalla base. Se li prendi per la testa si offendono.\nottaviaOt n| Chi lo dice?\nteaOt n| Bruno.`, `teaOt n| Bruno è quello a destra. Ha paura dei cani.`), prospOt: due(`prospOt n| Lei ha scritto «Ritirarsi è avanzare verso i vivi». Bellissimo. Che cosa vuol dire?\nottaviaOt n| Che scappavo.`, `prospOt n| Io non scapperei mai.\nottaviaOt n| È ancora giovane.`), malvOt: due(`malvOt n| La riconosco dal passo, Rell. Cammina sempre come se la stanza fosse sua.\nottaviaOt n| E lo è?\nmalvOt f| In genere, dopo dieci minuti.`, `malvOt n| Guardi il registro. Io non posso più. È una fortuna, a modo suo.`) },
  { teaOt: due(`teaOt n| Dottoressa, lo sa che un piccione pesa come tre soldatini?\nottaviaOt n| Li hai pesati?\nteaOt n| Uno alla volta. Il piccione non era d'accordo.`, `teaOt t| Quello di stamattina non voleva mangiare. Quando c'è il nastro nero non mangiano mai.`), prospOt: due(`prospOt f| Oggi tocca a me. Ho dormito benissimo.\nottaviaOt n| Lo so. Ho una camera accanto alla sua.`, `prospOt n| Una su tre è *la media storica*. L'ho studiata.`), malvOt: due(`malvOt n| Sente? Dalla lavanderia non canta nessuno. Di solito canta.\nottaviaOt n| È successo qualcosa?\nmalvOt n| È quello che si chiede lei, da stamattina, con le mani nella tinozza.`, `malvOt n| Io ho dato quattromila voti. Me ne ricordo uno.`) },
  { teaOt: due(`teaOt n| Non riesco a dormire. Nemmeno lei?\nottaviaOt n| Io lo faccio di mestiere.\nteaOt n| Se guarda bene i pezzi c'è scritto tutto. L'ho scritto apposta. Aspettavo uno che li girasse.`, `teaOt t| In due anni li avete girati solo lei e il gatto.`), prospOt: due(`prospOt t| Ho cercato Ruggero sul ruolo della truppa. Ha una sorella. Fa i cappelli.\nottaviaOt n| Continui a cercare.\nprospOt t| Lo so. È quello il compito.`, `prospOt n| La spada da esame non ha il filo. Dovevo accorgermene prima.`) },
];
