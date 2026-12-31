// Prima mangiano le bestie: dialoghi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Quattro stagioni in una stalla di posta, mentre intorno tre eserciti si fanno la guerra. Non deve anticipare nulla della storia principale.
// Posizioni e inneschi stanno in scene35.js. Come ci si avvicina a Pastina (governo.js) resta in S.flags.modiDr: 'mano', 'corda' o 'libero'.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { modi, volteDr } from './chars35.js';
import { governo } from '../governo.js';

export const PALCHI35 = {};
const palco = (C, id) => PALCHI35[id](C);
export const NOMI35 = { gelsaDr: 'Gelsa', santeDr: 'Sante', manlioDr: 'Manlio', reaDr: 'La capitana Rea', tancrediDr: 'Il conte Tancredi', braceDr: 'Il dottor Brace', zaveriaDr: 'Zaveria', cencioDr: 'Cencio', pastinaDr: 'Pastina', sgherroDr: 'Uomo del conte', soldatoDr: 'Soldato' };
export const stagione = () => S.flags.stagDr || 0, ultimo = () => modi().at(-1);
export const STAGIONI = ['Autunno', 'Inverno', 'Primavera', 'Estate'];

// ---------------------------------------------------------------- I sei nomi: chi li trova tutti ha un finale più pieno
export const SEI = {
  tizzone: ['Tizzone', 'Inciso su una targa d\'ottone, sopra ganci troppo alti per un cavallo.'],
  bella: ['Bella di Giorno', 'Scolpito sul bordo dell\'abbeveratoio, consumato da chi ci ha bevuto.'],
  grandine: ['Grandine', 'Dentro il campanaccio, dove nessuno guarda.'],
  pasquale: ['Sor Pasquale', 'Graffiato su una trave della stalla, a tre metri da terra.'],
  mezzanotte: ['Mezzanotte', 'Nella canzone che Zaveria canta alle cipolle.'],
  perla: ['Perla', 'Lo sapeva Sante.'],
};
export const nomiDr = () => Object.keys(SEI).filter(k => S.flags.nomiDr?.[k]);
const nome = k => { (S.flags.nomiDr ||= {})[k] = 1; };

// ---------------------------------------------------------------- Le tre volte
export const VOLTE = {
  1: () => ({ titolo: 'Sulla trave', dice: 'È salito da solo. Scendere è un\'altra materia.', eta: 1, d: 3, p: 2, v: 0, mosse: 7, secchi: 1 }),
  2: () => ({ titolo: 'Fra i massi', dice: 'Ha visto un cavallo scappare da lui. Non sapeva di fare paura.', eta: 2, d: 4, p: ultimo() === 'corda' ? 3 : 2, v: ultimo() === 'mano' ? 1 : 0, mosse: 9, secchi: 1 }),
  3: () => ({ titolo: 'L\'ultima sera', dice: 'Giù in basso ci sono tremila fuochi accesi. Li sta contando anche lui.', eta: 3, d: 4, p: volteDr('corda') ? 3 : 2, v: volteDr('mano') ? 1 : 0, mosse: 9, secchi: 1 }),
};
async function avvicina(C, n) { const r = await governo(VOLTE[n]()); (S.flags.modiDr ||= [])[n - 1] = r; return r; }

// ================================================================ AUTUNNO
export async function prologo(C) {
  await palco(C, 'stalla'); C.music('memoria'); await C.fade(0, 1200);
  await D(C, `| Alla Cambiata si incontrano tre strade. Ognuna porta in un regno diverso, e i tre regni sono in guerra fra loro da nove anni.
    | La Cambiata no. Alla Cambiata si cambiano i cavalli.
    @emote gelsaDr ♪
    gelsaDr n| Ventidue secchi, ventidue musi. Tu no, tu hai già avuto. Ti ho *visto*.
    cencioDr n| Ventuno. Il baio di quello di Ostemma l'hanno preso stamattina.
    gelsaDr n| Allora uno è di troppo. Dallo alla mula.
    cencioDr s| Alla mula? Ti ha dato un calcio ieri!
    gelsaDr n| E ha fame oggi. Sono due cose diverse.
    @walk santeDr 10.6 8.4 40
    santeDr n| Zaveria ha messo in tavola.
    cencioDr f| Mangiamo!
    santeDr n| Hanno mangiato, loro?
    cencioDr t| ...Mangiamo dopo.
    | È l'unica regola della Cambiata. Prima mangiano le bestie. Non è scritta da nessuna parte, perché nessuno di quelli che la conoscono ha mai avuto bisogno di leggerla.
    santeDr n| Manca la mangiatoia vecchia. Quella in fondo.
    gelsaDr n| Lì non ci mangia nessuno da quando sono nata.
    santeDr n| E tu mettici il fieno lo stesso.
    gelsaDr n| Sono diciannove anni che ti chiedo perché.
    santeDr n| E sono diciannove anni che la risposta è buona.
    | Sante Morso, settantaquattro anni. Quando c'è una domanda che non gli piace, va a controllare uno zoccolo.
    @walk santeDr 4 7.4 40`);
  S.obj = 'Fai il giro, poi il fieno nella mangiatoia vecchia';
}
export async function uovo(C) {
  await palco(C, 'mangiatoia'); C.music('varco'); await C.fade(0, 600);
  await D(C, `| In fondo alla mangiatoia vecchia c'è una pietra. C'è sempre stata. È grande come una pagnotta, liscia, e d'inverno i gatti ci dormono sopra perché è calda.
    | Che una pietra sia calda, a Gelsa non è mai sembrato strano. Ci è cresciuta.
    gelsaDr n| Fieno. Per nessuno. Con i saluti di Sante.
    @shake .4 ; sfx scricchiolio ; wait 500
    gelsaDr s| ...
    @sfx scricchiolio ; emote cencioDr !
    cencioDr s| Hai rotto la *pietra!*
    gelsaDr s| Non l'ho toccata!
    cencioDr s| Sante ti ammazza. Dorme con noi da quarant'anni, quella pietra.
    @sfx vetro ; flash ; wait 300
    | Un pezzo di pietra cade nel fieno. È sottile come un guscio. Un secondo pezzo. Poi una cosa piccola, bagnata e furibonda si tira fuori, guarda il mondo, starnutisce e dà fuoco al fieno.
    @sfx fire ; shake .5
    gelsaDr a| Cencio! Acqua!
    cencioDr s| C'è solo la minestra di Zaveria!
    gelsaDr a| *La minestra!*
    @sfx ice ; wait 500
    | Silenzio. Fumo. Odore di sedano.
    | Nel secchio, immersa fino al collo, la cosa mastica. Ha una stellina di pastina sul naso. Li guarda tutti e due, uno per volta, molto seria, e manda giù.
    @arriva pastinaDr 12.4 8.6 left ; emote pastinaDr ♥
    cencioDr n| Ventidue.
    gelsaDr s| Come?
    cencioDr n| Siamo di nuovo ventidue.
    @walk santeDr 9.4 8.4 70
    santeDr n| Che cos'è questo fum...
    @wait 1100
    | Sante guarda il secchio. Non dice «che cos'è». Gelsa se ne accorgerà solo mesi dopo, ripensandoci: non l'ha chiesto.
    santeDr t| Ha mangiato?
    gelsaDr n| Mezzo secchio.
    santeDr n| Allora sta bene.
    @wait 500 ; sfx wind
    cencioDr s| Sante? I cavalli non fanno più rumore.
    santeDr d| Lupi. L'hanno sentito nascere. Gelsa, il forcone.`);
  await C.battle('lupiDr');
  await palco(C, 'cortileSera'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `gelsaDr n| Qui non ci sono mai stati lupi.
    santeDr n| Non c'era mai stato niente che valesse la strada.
    | La cosa è uscita dal secchio da sola. Ha attraversato il cortile, è inciampata due volte nella stessa ala, e adesso è seduta sullo stivale di Gelsa.
    gelsaDr n| Che cos'è, Sante?
    santeDr n| È una bestia. Ha fame, ha freddo e ha paura. Il resto lo dicono gli uomini.
    cencioDr f| Si chiama Pastina!
    gelsaDr n| Non puoi chiamare *Pastina* un...
    | Nessuno dei tre finisce la frase. La parola la conoscono tutti. Non se ne vede uno da quarant'anni.
    santeDr d| Finché è piccolo è un gatto brutto. Chiaro, Cencio? Un gatto. Brutto.
    cencioDr n| E quando è grande?
    @wait 700
    santeDr t| Speriamo che sia una primavera lunga.
    | Più tardi, dalla finestra, Gelsa vede Sante salire la collina con un secchio d'acqua, come ogni sera. Lassù ci sono solo i massi bianchi. Una volta gli ha chiesto che cosa innaffia. Lui ha detto: le pietre. Lei aveva sette anni, e ha riso.`);
  S.flags.stagDr = 1; await C.fade(1, 1200); await C.card('Inverno', 'Le strade sono chiuse. La guerra no.', 3400);
  S.obj = 'Pastina è salito sulla trave: fallo scendere';
}

// ================================================================ INVERNO
export async function trave(C) {
  await palco(C, 'trave'); C.music('memoria'); await C.fade(0, 600);
  await D(C, `| A gennaio Pastina pesa come un gatto, e sulle travi ci sale come un gatto. Il problema è la seconda metà.
    cencioDr n| È lassù da colazione. Ho provato con il pane.
    gelsaDr n| E lui?
    cencioDr n| Ha mangiato il pane.
    | Gelsa ha domato undici puledri e una mula. Sa tre modi di far venire a sé una bestia. Con la corda viene subito. Senza corda può anche non venire. Il terzo modo è lento, e richiede di guardare lei invece di guardare quello che vuoi tu.
    gelsaDr n| Va bene. Vediamo chi sei.`);
  const r = await avvicina(C, 1);
  await D(C, r === 'mano' ? `| Scende dentro la manica di Gelsa, all'indietro, brontolando. Si ferma quando trova il gomito. Decide di abitarci.
    gelsaDr f| Ma pesa! Guarda, Cencio, ha le orecchie *fredde*.
    cencioDr n| Perché non hai tirato?
    gelsaDr n| Perché poi me lo chiedeva, la prossima volta.
    cencioDr n| Chi?
    gelsaDr n| Il collo.` : r === 'corda' ? `| Un giro di corda, uno strattone, e Pastina è a terra. È andata bene. Non si è fatto niente. Non ha neanche soffiato.
    cencioDr f| Hai fatto prestissimo!
    gelsaDr n| Sì.
    | Lui sta fermo dove l'hanno messo. Non torna sullo stivale. Sul collo, dove passava la corda, una scaglia è diventata bianca. Gelsa ci passa il pollice: è dura e liscia, come un sasso di fiume. Verrà via, pensa.` : `| Gelsa scioglie la corda, la posa, e si mette a spazzare. Pastina resta lassù un'altra ora. Poi si butta.
    @sfx smash ; shake .6
    | Non è un volo. È una caduta con delle opinioni. Atterra nel secchio della mula, che lo prende a testate.
    cencioDr r| È sceso da *solo!*
    gelsaDr n| Così la strada la sa.
    | Per tre giorni, quando Gelsa lo chiama, lui la guarda e finisce prima quello che stava facendo.`);
  await D(C, `@sfx knock ; wait 500 ; emote cencioDr !
    cencioDr s| Ventitré.
    gelsaDr n| Ventitré che cosa?
    cencioDr n| C'è uno che dorme con la mula. In piedi.`);
  await C.fade(1, 500); await palco(C, 'manlio'); C.music('triste'); await C.fade(0, 700);
  await D(C, `| Ha una divisa blu di Ostemma, senza i bottoni. Li ha venduti, uno per paese. In mano, avvolta nella sciarpa come un bambino, una tromba.
    gelsaDr s| ...Manlio?
    manlioDr n| Non urlare. Sto dormendo.
    @passo gelsaDr manlioDr 1.4 80 ; wait 300
    gelsaDr a| Due anni! Due *anni*, e una lettera sola, e diceva che il pane era buono!
    manlioDr f| Era la cosa più bella che avevo.
    @wait 500
    manlioDr t| Ho suonato una carica, Gelsa. A ottobre. La suono bene, lo sai. Sono partiti in duecento. Alla sera ho suonato il rancio e sono venuti in nove.
    manlioDr n| Allora ho suonato la ritirata, ma piano, e l'ho seguita solo io.
    | Gelsa non sa che cosa dire. Prende una coperta da cavallo e gliela butta addosso. È quella buona.
    santeDr n| Hai mangiato?
    manlioDr n| Ieri.
    santeDr n| Siediti. No, lì no. Lì c'è...
    @emote manlioDr ! ; wait 700
    manlioDr s| Perché il gatto fa fumo?
    @wait 400 ; sfx bell ; emote santeDr !
    cencioDr s| Cavalli dalla strada blu! Quattro! No: tre e uno zoppo!`);
  const L = await C.choose('È la capitana Rea, di Ostemma. Chiede se è passato un disertore.', ['«Sì. È mio fratello.»', '«Qui passano solo cavalli.»', '«Il suo quarto cavallo è zoppo.»']);
  S.flags.reaDr = L; await C.fade(1, 400); await palco(C, 'rea'); C.music('varco'); await C.fade(0, 600);
  await D(C, `reaDr n| Buongiorno. Capitana Rea, terzo reggimento di Ostemma. Mi rincresce per l'ora.
    reaDr n| Cerco un trombettiere. Alto, rosso di capelli. Risponde al nome di Manlio Strame. Per cortesia.`);
  await D(C, [`gelsaDr d| Sì. È mio fratello. È di là, mangia, e se lo vuole deve aspettare che finisca.
    @wait 900
    | Rea si toglie un guanto. Se lo rimette.
    reaDr n| Signorina, in nove anni mi hanno detto che i loro fratelli erano morti, erano preti, erano in viaggio. Una volta era una capra.
    reaDr n| Lei è la prima che mi dice la verità, e adesso non so che cosa farmene. Mio figlio suona il tamburo. Ha sedici anni.
    @wait 500
    reaDr n| Dica al signore che non ho visto che gli chiedo scusa per ottobre.`, `gelsaDr n| Qui passano solo cavalli.
    reaDr n| È una sua sciarpa, quella? Tessuta a Ostemma. Reggimentale.
    gelsaDr n| È della mula.
    @wait 700
    | Rea guarda la mula. La mula guarda Rea. Vince la mula.
    reaDr n| Capisco. Faccia i miei complimenti alla mula per l'intonazione. L'ho sentita spesso, la sera.`, `gelsaDr n| Il suo quarto cavallo è zoppo.
    reaDr n| Le ho fatto una domanda.
    gelsaDr n| Anteriore sinistro. Ha un sasso nello zoccolo da almeno un giorno. Lei è in guerra, lo capisco. Lui no.
    @wait 800
    | Gelsa si accuccia, alza la zampa e toglie il sasso con due dita. È grande come una noce. Rea lo prende in mano.
    reaDr t| ...Un giorno intero. Non me ne sono accorta.
    reaDr n| Tenga il cavallo. E tenga anche quello che non mi ha detto.`][L]);
  await D(C, `reaDr n| Ancora una cosa. Circola una voce. Una luce, qui, in ottobre. Il conte Tancredi paga bene per le voci.
    | Dalla cucina arriva uno starnuto. Poi un piccolo rumore di tenda che prende fuoco.
    reaDr n| ...Ha la tosse, la cuoca?
    gelsaDr n| Molta.
    reaDr n| La curi, signorina. Prima che la curi qualcun altro.`);
  await C.fade(1, 600); await palco(C, 'razzia'); C.music('consiglio'); await C.fade(0, 600);
  await D(C, `| Arrivano la notte stessa. Niente divise: uomini con dei sacchi, pagati dal conte di Tarvo, un tanto al chilo.
    sgherroDr g| Buonasera! Cerchiamo un pollo rosso. Con le ali.
    zaveriaDr a| Io vi do il *mestolo*, con le ali!
    manlioDr n| Gelsa, questa è una da Ritirata.
    gelsaDr d| Questa è casa mia.
    manlioDr n| ...Allora Carica. Non mi piace, ma la so.
    @walk pastinaDr 15 14.4 60
    | Pastina esce dalla porta. È grande come un gatto. Allarga tutto quello che ha.`);
  await C.battle('razziaDr');
  await palco(C, 'neveDopo'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `| Il cortile è pieno di impronte. Quelle di Pastina non affondano: la neve, intorno a lui, si è sciolta.
    ${{ mano: `| Ha una zampa in bocca a Gelsa... no: ha la mano di Gelsa in bocca. Piano. La tiene così, per sapere dov'è.`, corda: `| Sta seduto dove l'ultimo ordine l'ha lasciato. Nevica, e non si sposta. Bisogna dirgli di entrare.`, libero: `| Ha un cappello in bocca. Non è di nessuno dei presenti. Non lo restituisce.` }[ultimo()]}
    manlioDr n| Un drago. Ho una sorella, una mula e un *drago*.
    santeDr n| Non dire quella parola.
    manlioDr n| Quale? «Sorella»?
    | Manlio, per vedere che cosa fa, prova la tromba. La sveglia: Pastina sbadiglia. La carica: si nasconde dietro Gelsa. Il rancio...
    @sfx bell ; wait 300
    | Al rancio si girano tutti. Pastina, i ventidue cavalli, Cencio, la mula. Perfino uno degli uomini del conte, nel fosso, alza la testa.
    manlioDr f| Il rancio è uguale in tutti gli eserciti. Lo sapevi? Tutto il resto cambia, sennò ci si confonde. Quello no.
    gelsaDr n| Perché no?
    manlioDr n| Perché a nessuno è mai venuto in mente di attaccare, quando suona.
    @wait 500
    | Quella notte nevica ancora. La mattina la collina è tutta bianca, tranne i massi. Sui massi la neve non ci sta. Non ci è mai stata.`);
  S.flags.stagDr = 2; await C.fade(1, 1200); await C.card('Primavera', 'Le strade si riaprono. È una cattiva notizia.', 3400);
  S.obj = 'Porta Pastina a camminare sulla collina';
}

// ================================================================ PRIMAVERA
export async function massi(C) {
  await palco(C, 'massi'); C.music('speranza'); await C.fade(0, 600);
  await D(C, `| Ad aprile Pastina è alto come un puledro. Ha scoperto le farfalle, il proprio odore e la corsa. Non ha ancora scoperto le curve.
    @emote pastinaDr ♪
    | In cima alla collina c'è un cavallo bianco, uno di quelli in riposo. Pastina vuole giocare. Corre. Il cavallo lo vede arrivare.
    @sfx knock ; shake .5 ; wait 400
    | Il cavallo sfonda la staccionata pur di non stargli vicino.
    @emote pastinaDr ? ; wait 900
    | Pastina guarda la staccionata. Si guarda le zampe. Le guarda a lungo. Poi va a infilarsi fra due massi, più dentro che può, e ci sta stretto.
    santeDr n| È il giorno peggiore, per loro.
    gelsaDr n| Per chi?
    santeDr n| ...Per i puledri. Quando capiscono quanto sono grandi.`);
  const r = await avvicina(C, 2);
  await D(C, r === 'mano' ? `| La testa gli arriva alla spalla. Gliela appoggia sopra, tutta, senza sapere quanto pesa. A Gelsa cedono le ginocchia. Resta lì.
    gelsaDr f| Lo so. Lo so. Anch'io a tredici anni non sapevo dove mettere i gomiti.
    | Sotto il palmo le scaglie sono calde. Anche il masso, contro la schiena, è caldo. Della stessa identica temperatura. Gelsa lo nota. Poi Pastina le mangia un bottone, e se ne dimentica.` : r === 'corda' ? `| Viene al secondo strappo. Cammina di fianco a Gelsa, al passo, né avanti né indietro. È il sogno di qualunque stalliere.
    gelsaDr n| Ecco. Bravo. Vedi che è facile?
    | Lui non la guarda. Lungo il collo ha una fila di scaglie bianche. Fredde. Gelsa si dice che è la muta.
    @emote santeDr !
    santeDr a| Toglila.
    gelsaDr s| Che cosa?
    santeDr a| *La corda!* Toglila!
    | In diciannove anni non l'ha mai sentito gridare. Sante si guarda le mani, come se avessero parlato loro, e va via.` : `| Gelsa gli toglie anche la cavezza, e si siede a mangiare una mela. Pastina esce dopo un po'. Le passa davanti, prende la mela, e se ne va a dormire al sole dall'altra parte.
    santeDr n| Tornerà quando ha voglia.
    gelsaDr n| E se non ne ha?
    santeDr n| Allora sarà successo a lui. Non a te.
    | Lo dice piano, e ha gli occhi lucidi. Il vento, dà la colpa al vento.`);
  await D(C, `@sfx bell ; wait 400 ; walk cencioDr 17 13.6 90
    cencioDr s| Gelsa! C'è un signore verde! Ha una frusta, tre libri e *quaranta* domande!`);
  S.flags.verdeDr = 1; S.obj = 'Scendi in cortile e senti che cosa vuole il signore verde';
}
// Fra la collina e la selleria si scende a piedi: chi è in cortile ha già la sua opinione
export const VERDE35 = {
  zaveria: `zaveriaDr n| Gli ho dato da bere. Prima di bere ha misurato il bicchiere.`,
  cencio: `cencioDr s| Gli ho risposto a undici. Poi mi ha chiesto quanto pesa un gatto, e mi sono arreso.`,
  sante: `santeDr a| Digli che non c'è niente da vedere. Digli che è una mula.`,
  manlio: `manlioDr n| Ha due aiutanti. Loro non fanno domande. Sono quelli da tenere d'occhio.`,
};
export async function brace(C) {
  await palco(C, 'brace'); C.music('varco'); await C.fade(0, 700);
  await D(C, `braceDr n| Dottor Brace. Ufficio zootecnico di Lunigi. Permetta: lei è la prima persona viva ad averne allevato uno. Definizione: sono emozionato.
    braceDr n| Non vengo a prenderlo. I miei colleghi verrebbero a prenderlo. Io vengo a *spiegarglielo*.
    | Ha un libro consumato. Dentro ci sono disegni bellissimi. In ogni disegno il drago ha qualcosa in bocca, sulla schiena, intorno al collo.
    braceDr n| Un drago non istruito è un incendio. Un drago istruito ha chiuso l'ultima guerra in un'estate. Una. Ne avevamo sei.
    gelsaDr n| E dove sono?
    braceDr n| Prego?
    gelsaDr n| I sei. Uno che chiude una guerra non lo si perde come un ombrello.
    @wait 800
    braceDr t| ...È la domanda a cui dedico la vita. I registri si fermano. «Rientrati in posta.» Poi niente. Quarant'anni di niente.
    santeDr d| Il dottore è stanco. Il dottore va via.
    braceDr s| Noi due ci conosciamo?
    santeDr n| No.
    braceDr n| Lei ha un modo di tenere le redini, con due dita... È nelle *illustrazioni*.
    @emote santeDr ! ; wait 500 ; sfx crollo
    | Dalla stalla viene un rumore di legno che cede. È la porta della selleria vecchia, quella che Sante tiene chiusa. I due aiutanti del dottore non hanno la pazienza del dottore.`);
  await C.fade(1, 500); await palco(C, 'selleria'); C.music('consiglio'); await C.fade(0, 700);
  await D(C, `| La selleria è alta come una chiesa. Alle pareti ci sono i finimenti. Non sono da cavallo. Una sola cinghia è larga quanto Gelsa.
    | In mezzo, Pastina. Gli hanno messo la bardatura più piccola. Non si ribella. Sta fermissimo. Le scaglie, sotto il cuoio, stanno diventando bianche una alla volta, con il rumore del ghiaccio su uno stagno.
    gelsaDr s| Che cosa gli sta *facendo?*
    braceDr s| Non... non è nei registri. Questo non è nei registri. È sbalorditivo!
    gelsaDr a| Lo tolga!
    braceDr d| Un minuto. Per cortesia, un minuto solo. Quarant'anni che nessuno lo *vede!*
    manlioDr d| Dottore, io suono. Poi vengo a prenderla. Le conviene partire adesso.`);
  await C.battle('braceDr');
  await palco(C, 'verita'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| Gelsa taglia l'ultima cinghia con il coltello del pane. Pastina respira. Il bianco si ferma. Non torna indietro.
    @wait 600
    braceDr t| Io non sapevo. Definizione di «io non sapevo»: avrei dovuto.
    gelsaDr d| Sante. Quanti anni fa hai cominciato a lavorare qui?
    santeDr n| Quaranta.
    gelsaDr n| E prima?
    | Non c'è nessuno zoccolo da controllare. Sante si guarda intorno e li vede tutti lì: Gelsa, Manlio, Cencio, perfino la mula.
    santeDr t| Prima volavo.
    @wait 1100
    santeDr t| Eravamo in sei. Avevo trentaquattro anni e la più bella di tutte. Mi sentivo un re. Le dicevo destra, e il mondo andava a destra.
    santeDr n| Non serviva neanche tirare. Ubbidiva prima che lo dicessi. Uno pensa: che brava. Uno non pensa: *dov'è andata?*
    manlioDr n| Che cosa succede, a quelli che ubbidiscono sempre?
    santeDr t| Una squama per ogni ordine che non volevano. Non fa male. È quello il brutto. Loro non si lamentano, e tu non chiedi.
    santeDr t| Finita la guerra li abbiamo portati qui, a riposare. Era una bella sera. Le ho detto: ferma. E lei si è fermata.
    @wait 1300
    cencioDr n| E poi?
    santeDr t| E poi basta, Cencio. È ancora ferma.
    @wait 900 ; emote gelsaDr !
    | Gelsa si gira verso la porta aperta. Di là dal cortile c'è la collina. Sei massi bianchi. La neve che non si posa. I cavalli che non ci vanno a pascolare. Un secchio d'acqua, ogni sera, per quarant'anni.
    gelsaDr t| Io ci ho imparato a leggere, seduta lì sopra.
    santeDr t| Lo so. Sceglievi sempre lei.`);
  S.flags.stagDr = 3; await C.fade(1, 1400); await C.card('Estate', 'Tre strade, tremila fuochi', 3400);
  S.obj = 'Ascolta chi è arrivato, poi sali da Pastina';
}

// ================================================================ ESTATE
export async function ultimaSera(C) {
  await palco(C, 'sera'); C.music('ninna'); await C.fade(0, 800);
  await D(C, `| Pastina adesso è grande come il fienile. Dorme acciambellato intorno al masso più grande, come i gatti, un tempo, dormivano intorno a lui.
    | Sotto ci sono tre accampamenti, uno per strada. Ognuno dei tre ha promesso che domattina verrà a prenderlo. Ognuno dei tre ha detto: per il suo bene.
    santeDr n| Non ti dico che cosa devi fare.
    gelsaDr n| È la prima volta.
    santeDr n| Ho smesso quarant'anni fa. Con te mi scappa.
    manlioDr n| Se dormite, io faccio la guardia. Tanto in piedi dormo benissimo.
    | Se ne vanno piano, tutti e due, facendo finta di avere da fare. Pastina apre un occhio.`);
  const r = await avvicina(C, 3);
  await D(C, r === 'mano' ? `| Alza un'ala. È un invito, ed è anche una coperta. Lì sotto c'è un odore di paglia bruciata e, chissà come, ancora di sedano.
    gelsaDr f| Ti ricordi il secchio?
    | Lui sbuffa. Due stelline di fumo, tonde.
    gelsaDr t| Domani saranno in tanti a gridarti qualcosa. Io ti parlo piano. Se mi senti, bene. Se non mi senti, fai come ti sembra. Mi fido del tuo sembra.` : r === 'corda' ? `| La corda più lunga della stalla, quella dei carri. Lui abbassa la testa prima ancora che lei tiri. L'abbassa da solo.
    gelsaDr t| È per domani. Solo per domani. Se domani ti spaventi, muore qualcuno. Lo capisci?
    | Le scaglie bianche gli sono arrivate alla spalla. Non risponde. Gelsa si accorge che sono mesi che non le mangia un bottone.` : `| Non ha più niente addosso. Gelsa ha tolto l'ultima cosa, un nastro che gli aveva messo Cencio.
    gelsaDr t| La strada per andartene è quella in su. Non te la devo spiegare io.
    | Pastina guarda in su. Poi guarda lei. Poi si rimette a dormire, dandole la schiena, che è quello che fanno le bestie quando si sentono al sicuro.`);
  await C.fade(1, 1300); await palco(C, 'campo'); C.music('guerra'); await C.fade(0, 1000);
  await D(C, `| All'alba sono schierati. Ostemma sulla strada blu, Tarvo sulla rossa, Lunigi sulla verde. In mezzo, l'insegna della Cambiata, una ragazza, un vecchio, un trombettiere senza bottoni e un drago.
    reaDr n| Signorina Strame. Mi rincresce. Se lo prende uno di loro, è finita per tutti. Se lo prendo io, a settembre mio figlio torna a casa.
    tancrediDr f| Cara, parliamone! Un prezzo c'è sempre. Cinquecento ettari. Mille! Un titolo! Alla *mula*, un titolo!
    braceDr t| Lunigi mi ha rimandato con un ordine scritto. Io ho scritto tre lettere per spiegare. Mi hanno risposto che scrivo bene.
    ${S.flags.reaDr === 0 ? `reaDr n| Lei una volta mi ha detto la verità. Gliela restituisco: ho quaranta uomini che non vogliono essere qui. Io sono una dei quaranta.` : S.flags.reaDr === 1 ? `reaDr n| Mi saluti la mula. Dico sul serio. È l'unica conversazione onesta che ho avuto quest'anno.` : `reaDr n| Il suo cavallo sta bene. Lo guardo ogni sera, adesso. Tutte e quattro le zampe.`}
    gelsaDr d| È una bestia. Ha dieci mesi. *Non è di nessuno.*
    soldatoDr a| Si muove! Il drago si muove!
    | Pastina si è solo grattato. Ma tremila persone che hanno paura fanno tutte la stessa cosa.
    @shake .6
    soldatoDr a| *Avanti!*
    sgherroDr a| *Indietro! Prendetelo! Giù la rete!*
    soldatoDr a| *Fermo! Fuoco! A destra! Fermo!*
    @wait 500 ; sfx scricchiolio ; shake .8
    | Dalla stalla, qualcosa risponde.
    santeDr s| No. No, no, no.
    @sfx crollo ; shake 1.2
    | Quarant'anni appesa al muro ad aspettare un ordine. Gliene sono arrivati cento tutti insieme. La vecchia bardatura esce dalla stalla portandosi dietro la porta. Cinghie, sonagli, sei selle, sei morsi. Ha la forma di un drago, e dentro non c'è nessuno.
    santeDr t| È il cuoio. Si ricorda tutto. Si ricorda *solo* quello.
    manlioDr s| E che cosa vuole?
    gelsaDr d| Quello che vuole una sella. Qualcuno sotto.
    | Pastina fa un passo indietro. È la prima volta che Gelsa gli vede le orecchie così.`);
  await C.battle('bardaturaDr');
  await palco(C, 'scelta'); C.music('speranza'); await C.fade(0, 900);
  await D(C, `| La bardatura cade a pezzi, una fibbia per volta. L'ultima continua a tintinnare per un po', come un cane che sogna.
    | Poi c'è silenzio. Tremila persone, e nessuno sa più che ordine dare.
    @wait 700
    tancrediDr s| ...Beh. Adesso lo voglio *molto* di più.
    reaDr d| Conte, stia zitto. Per cortesia.
    | Le lance si rialzano. Non per cattiveria. Perché sono lance, e la mattina è ancora lunga.
    | Pastina guarda Gelsa. ${{ mano: 'La guarda come si guarda la porta di casa.', corda: 'Aspetta di sapere che cosa deve essere.', libero: 'La guarda alla pari, come uno che è venuto con lei e potrebbe anche non esserci.' }[ultimo()]}`);
  const opz = [['«Fermali.» È l\'ultima cosa che gli chiedi', 0], ['«Vai.» E posi le redini', 1], ...(volteDr('corda') < 2 ? [['Prendi il secchio. Non ha ancora mangiato nessuno', 2]] : [])];
  const s = opz[await C.choose('Che cosa fa Gelsa?', opz.map(o => o[0]))][1]; S.flags.fineDr = s; await FINALI[s](C); await chiude(C, s);
}

const FINALI = [ordine, vola, rancio];
async function ordine(C) {
  await D(C, `gelsaDr t| Pastina. Fermali.
    @wait 700 ; shake 1 ; sfx wind
    | Un ordine solo, detto piano. Lui lo esegue benissimo. Si alza in volo e scende tre volte, una per strada. Non tocca nessuno. Fonde le lance, i cannoni, le ruote dei carri. Quando torna, sulla piana non c'è più niente con cui fare una guerra.
    | Rea si toglie la spada, che è diventata un cucchiaio storto, e la lascia lì.
    reaDr t| A settembre, aveva detto. Siamo a luglio.
    soldatoDr f| Si torna a casa! *Si torna a casa!*
    | Gridano tutti. Pastina non grida. Risale la collina, un passo dopo l'altro. Il bianco gli è arrivato agli occhi.
    @wait 500`);
  await C.fade(1, 1200); await palco(C, 'finPietra'); C.music('triste'); await C.fade(0, 1400);
  await D(C, `| Si è seduto accanto a Perla. Ha messo la testa dove la metteva da piccolo, all'altezza di uno stivale. Poi si è fermato.
    @wait 1200
    santeDr t| Non è colpa...
    gelsaDr t| Non dirlo. Per favore.
    @wait 900
    | La pace dura. È una pace vera: firmata, brutta, piena di errori di ortografia. Manlio insegna la tromba ai figli di quelli di Tarvo. Il figlio di Rea è tornato, ed è altissimo.
    | Ogni sera Gelsa sale con due secchi. Uno d'acqua per i sei, uno di minestra per lui. Ogni mattina va a riprenderlo. È pieno, freddo, e ci sono le formiche.
    cencioDr n| Perché ce lo porti lo stesso?
    gelsaDr n| Perché prima mangiano loro.
    @wait 900
    | Passa un autunno. Passa la neve, che sulla settima pietra non si posa.
    | Il primo giorno di aprile Gelsa sale a riprendere il secchio.
    @wait 1200 ; emote gelsaDr !
    | È vuoto.
    | Nell'ultimo dito di brodo, leccata intorno con molta cura, c'è rimasta una stellina.`);
}
async function vola(C) {
  await D(C, `| Le redini fanno un rumore piccolissimo, quando toccano terra.
    gelsaDr t| Vai.
    @wait 600
    | Non capisce. Oppure capisce, e aspetta che lei ci ripensi.
    gelsaDr a| Vai! *Vai via!* Sei grande come una casa, che cosa ci fai ancora qui, non c'è neanche più posto nella...
    @wait 800
    gelsaDr t| ...nella stalla. Vai, amore. È in su. È tutto tuo, in su.
    @sfx wind ; shake .9 ; wait 600
    | L'aria si sposta. Tremila cappelli volano via. Quando la gente smette di tenersi le mani sugli occhi, c'è un'ombra che passa sulle tre strade, sui tre accampamenti, uguale su tutti. Poi c'è solo il sole.
    tancrediDr t| E adesso?
    reaDr n| Adesso, conte, siamo tremila persone venute a prendere una cosa che non c'è più.
    @wait 700
    tancrediDr n| ...Io ho dimenticato la colazione.
    | Non fanno la pace, quella mattina. Fanno i bagagli. La guerra dura ancora fino a novembre, ma senza convinzione, come una lite di cui nessuno si ricorda l'inizio.`);
  await C.fade(1, 1200); await palco(C, 'finCielo'); C.music('speranza'); await C.fade(0, 1400);
  await D(C, `| È di nuovo ottobre. Alla Cambiata ci sono ventidue cavalli, una mula e uno sgabello nuovo a tavola, per Manlio.
    cencioDr n| Zaveria dice che è la terza volta che lasci fuori un secchio di minestra.
    gelsaDr n| È per i gatti.
    cencioDr n| I gatti la pastina la odiano.
    gelsaDr n| Allora per la volpe.
    @wait 700 ; emote cencioDr !
    cencioDr s| Gelsa. Conta con me. Uno.
    gelsaDr n| Uno che cosa?
    cencioDr s| *Là*. Sopra la strada verde. Quel puntino.
    @wait 1000
    | È lontanissimo. Potrebbe essere un falco. Un falco che vola male, inciampando ogni tanto nella stessa ala.
    manlioDr n| Che cosa suono?
    gelsaDr f| Niente. Non suonare niente.
    @wait 700
    | Il puntino gira una volta sola sopra la collina bianca. Poi, senza che nessuno gli abbia detto niente, comincia a scendere.
    gelsaDr n| Prima mangia lui.`);
}
async function rancio(C) {
  const T = nomiDr().length === 6;
  await D(C, `| Gelsa posa le redini. Poi si gira, dà le spalle a tremila lance e va a prendere un secchio.
    tancrediDr s| Dove *va?*
    gelsaDr n| È l'alba. Ci sono ventidue cavalli, una mula e un drago che non hanno mangiato. Voi, quanti cavalli avete?
    reaDr s| ...Quattrocento.
    tancrediDr n| Seicento. Belli.
    gelsaDr n| Hanno mangiato?
    @wait 1100
    | Nessuno risponde. In tre eserciti, quella mattina, avevano pensato a tutto.
    gelsaDr a| *Prima mangiano le bestie!* Poi, se vi avanza la voglia, vi ammazzate. Manlio!
    manlioDr s| Che cosa suono?
    gelsaDr d| Quello uguale.
    @sfx bell ; wait 400
    | Il rancio. Lo sanno tutti, blu, rossi e verdi. Le gambe si muovono da sole. Un soldato di Ostemma ha già la gavetta in mano. La guarda, guarda la lancia, e scopre che servono due mani per l'una e due mani per l'altra.
    @wait 500
    zaveriaDr a| In fila! *Una* fila! Non me ne importa niente di che colore siete, chi spinge lava!`);
  await C.fade(1, 900); await palco(C, 'finRancio'); C.music('festa'); await C.fade(0, 1200);
  await D(C, `| Ci vogliono quattro ore. Si finisce il fieno, l'avena, le cipolle, tutto l'orto. Pastina scalda i pentoloni, uno starnuto per volta, molto fiero.
    cencioDr n| Milletrentotto. Più la mula.
    manlioDr s| Li hai *contati?*
    cencioDr n| Qualcuno deve.
    tancrediDr n| Quanto le devo per la minestra?
    zaveriaDr n| Una scodella pulita.
    tancrediDr s| ...Nient'altro? Non mi era mai successo. È una sensazione *orribile*. Dov'è il sapone?
    | Rea è seduta sul bordo dell'abbeveratoio, fra un trombettiere che non ha visto e un colonnello di Lunigi. Parlano di zoccoli. Alle undici qualcuno chiede se non si doveva fare una battaglia. Gli dicono: dopo. Dopo è una parola che, se la si lascia stare, diventa grandissima.
    braceDr n| Sul registro scrivo: «Rientrati in posta». Permetta che aggiunga: «Tutti».
    ${T ? '@wait 500' : `@wait 700
    | La sera Sante sale sulla collina, con il suo secchio. Pastina gli va dietro. Si siede accanto alla pietra più grande e, senza che nessuno glielo dica, le versa sopra metà della sua minestra.
    santeDr t| Le piaceva il sedano.
    | È il primo che glielo sente dire. Resteranno lassù fino a tardi, a farsi raccontare gli altri nomi. Sante non se li ricorda tutti. Dice che erano scritti da qualche parte, giù alla posta. Domani si cerca.`}`);
  if (!T) return;
  await C.fade(1, 1200); await palco(C, 'finNomi'); C.music('ninna'); await C.fade(0, 1400);
  await D(C, `| La sera salgono tutti. Anche quelli che non sanno perché. Portano ognuno la sua scodella.
    gelsaDr n| Nessuno gli ha più chiesto niente, vero? Da allora.
    santeDr n| Avevo paura che ubbidissero.
    gelsaDr n| Io non voglio chiedere. Voglio solo sapere se hanno fame.
    @wait 500
    gelsaDr n| Tizzone. Bella di Giorno. Grandine.
    zaveriaDr n| Mezzanotte. Quella della canzone. Era *vera?*
    cencioDr n| Sor Pasquale!
    @wait 900
    | Manca un nome. Sante ha il secchio in mano. È da quarant'anni che ce l'ha in mano.
    santeDr t| Perla. Senti... non devi fare niente. È solo pronto da mangiare.
    @wait 1600 ; sfx scricchiolio ; shake .5
    | Sulla pietra più grande c'è una crepa. Prima non c'era. È sottile, un po' curva. Lentamente, si apre.
    | È gialla. È un occhio. Guarda il secchio. Poi guarda Sante, molto a lungo, come si guarda uno che è invecchiato tutto in una volta.
    @wait 900
    santeDr t| Eh. Lo so. Scusa il ritardo.
    @sfx scricchiolio ; wait 500 ; sfx scricchiolio
    cencioDr s| Ventitré. Ventiquattro. Venticinque...
    | Pastina gira intorno a tutti e sei, inciampando nella stessa ala. Non ha mai visto nessuno fatto come lui.
    @wait 700
    gelsaDr f| Zaveria! Ce n'è ancora?`);
}
async function chiude(C, r) { await C.fade(1, 2000); await C.card('Prima mangiano le bestie', storia('drago').fini[r], 4600); chiudi('drago', r); set('finita'); S.obj = ''; C.save(); C.theEnd(); }

// ---------------------------------------------------------------- Chi si incontra, quando si cammina
export const VOCI35 = {
  zaveria: [
    () => `zaveriaDr n| Tu non hai mangiato.\ngelsaDr n| Dopo.\nzaveriaDr n| Dopo è una malattia. Io quando ho i pensieri canto alle cipolle.`,
    () => `zaveriaDr n| Ha bruciato due tende e il mio grembiule buono. Non è un gatto. Io i gatti li conosco: chiedono scusa ancora meno.`,
    () => `zaveriaDr f| Tuo fratello ha ripreso due chili. Li tengo segnati sullo stipite, dove segnavo voi due da piccoli.`,
    () => `zaveriaDr n| Tremila uomini e nemmeno uno che chieda che cosa c'è di buono. Per me le guerre cominciano da lì.`],
  canzone: () => { nome('mezzanotte'); return `| Zaveria canta, piano, senza accorgersene.\nzaveriaDr c| *Mezzanotte ha gli occhi gialli, dorme in fondo coi cavalli, non svegliarla, non chiamare, che altrimenti vuol volare...*\ngelsaDr n| Chi è Mezzanotte?\nzaveriaDr n| Una ninna nanna, che ne so. Me la cantava Sante quando ero nuova qui, e piangevo di notte.`; },
  cencio: [
    () => `cencioDr n| Ventuno cavalli, una mula, quattro gatti, sei massi. I massi li conto perché non scappano.`,
    () => `cencioDr n| Il segreto è che per contare i cavalli non bisogna guardare le teste. Le teste si muovono. Bisogna contare le zampe e dividere per quattro.\ngelsaDr n| E se uno alza una zampa?\ncencioDr t| ...È per quello che vengo sempre sbagliato.`,
    () => `cencioDr s| Ieri i gatti si sono messi in fila dietro Pastina. Tutti e quattro. Secondo me credono che sia uno che ce l'ha fatta.`,
    () => `cencioDr t| Novecentottanta fuochi quelli blu, novecentodieci i rossi, mille e qualcosa i verdi. Poi ho smesso.\ngelsaDr n| Perché?\ncencioDr t| Perché vicino a ogni fuoco c'era uno che mi salutava.`],
  sante: [
    () => `santeDr n| I massi lassù? Ci sono sempre stati.\ngelsaDr n| Sempre da quando?\nsanteDr n| Il morello ha uno zoccolo che non mi convince.`,
    () => `santeDr n| Guardagli le orecchie. Le orecchie non sanno mentire, a nessuna età.\ngelsaDr n| E la coda?\nsanteDr n| La coda dice che cosa vorrebbe. Le orecchie dicono se si fida a volerlo.`,
    () => `santeDr n| Quel dottore verde, se torna, io non ci sono.\ngelsaDr n| Quale dottore?\nsanteDr n| Uno che deve ancora venire. Ne viene sempre uno.`,
    () => { nome('perla'); return `santeDr t| Si chiama Perla. Non lo dicevo da quarant'anni. Avevo paura che si girasse.\n@wait 500\nsanteDr t| Avevo paura che non si girasse.\n| Mette una mano sul masso, con due dita sole, come si tengono le redini di qualcuno che non ha bisogno di essere tenuto.\nsanteDr n| Gli altri nomi me li perdo. Li avevamo scritti tutti, giù alla posta. Ognuno dove gli pareva.`; }],
  manlio: [null,
    null,
    () => `manlioDr n| Alla mattina gli suono la sveglia. Lui si gira dall'altra parte. È il primo soldato ragionevole che incontro.`,
    () => `manlioDr n| Ho riconosciuto la tromba di Ostemma. È Dino. Stona sempre sul terzo squillo.\ngelsaDr n| È un tuo amico?\nmanlioDr t| Domani glielo dico, se è un mio amico.`],
  rea: () => `reaDr n| Mi rincresce per il pozzo. Eravamo assetati e siamo stati maleducati.\nreaDr n| Lei è giovane. Penserà che ci voglia un mostro, per fare questo. Ci vuole solo una persona che non dorme e che ha un figlio.${S.flags.reaDr === 0 ? '\nreaDr n| Suo fratello sta bene? Non mi risponda.' : ''}`,
  tancredi: () => `tancrediDr f| Che posto delizioso! Lo compro.\ngelsaDr n| Non è in vendita.\ntancrediDr n| Lo so, lo so, lo dicono tutti, è la parte più *cara*. Senta, le dico una cosa che non ho detto ai miei generali: io vendo pentole. Il titolo l'ho comprato. La guerra era compresa nel prezzo, e nessuno me l'aveva detto.`,
  brace: () => `braceDr t| Li ho disegnati, sa? I sei massi. Tutto il pomeriggio. Se si sa che cosa guardare, si vedono le palpebre.\nbraceDr t| Definizione di «zootecnico»: uno che ha passato la vita a cercare qualcosa, e ci ha appoggiato sopra il cappello.`,
  pastina: () => ({ mano: `| Pastina ti annusa la tasca. Poi l'altra tasca. Poi, senza fretta, ti mangia un bottone.`, corda: `| Pastina sta seduto. Gli hai detto di stare seduto ieri. Nessuno, da allora, gli ha detto altro.`, libero: `| Pastina ti ha vista. Ha deciso che è un'informazione interessante. Torna a guardare le rondini.` }[ultimo()]),
};
// Le cose che si guardano. Chi ha un nome da dare lo dà sempre: che cosa significhi si capisce a primavera
export const COSE35 = {
  ganci: () => { nome('tizzone'); return stagione() < 3 ? `| Ganci di ferro, altissimi. Nessun cavallo è così alto. Sotto ognuno c'è una targa d'ottone; si legge solo la prima: TIZZONE.\n${stagione() ? '| Pastina, quando passa qui sotto, cammina più piano.' : 'gelsaDr n| Doveva essere un gran cavallo.'}` : `| TIZZONE. Quarant'anni che Gelsa ci appende le scope.`; },
  abbeveratoio: () => { nome('bella'); return `| ${stagione() === 1 ? 'L\'acqua ha una crosta di ghiaccio, tranne dove ha bevuto Pastina. ' : ''}Sul bordo di pietra c'è una scritta consumata: BELLA DI GIORNO. Sotto, un'altra mano ha aggiunto: «e di notte russa».`; },
  campanaccio: () => { nome('grandine'); return `| Il campanaccio della posta. È grande come un secchio. Dentro, dove nessuno guarda, c'è inciso GRANDINE, con una zeta venuta male.\n${stagione() ? '| Gli uomini lo suonano per l\'arrivo dei corrieri. Pastina lo suona con la testa, per sentire che cosa succede.' : 'cencioDr n| Io ci sto dentro tutto. Ho provato.'}`; },
  trave: () => { nome('pasquale'); return `| Sulla trave, a tre metri da terra, qualcuno ha inciso con un'unghia: SOR PASQUALE. Un'unghia molto grande.\n${stagione() < 3 ? 'gelsaDr n| Chi incide il proprio nome lassù?' : 'gelsaDr t| Non era il nome di chi lo scriveva. O forse sì.'}`; },
  insegna: () => `| Tre frecce, tre colori. OSTEMMA, blu. TARVO, rosso. LUNIGI, verde. Qualcuno, ogni tanto, di notte, le gira. Poi qualcun altro le rimette a posto. È così da nove anni, e nessuno dei due si è mai fatto vedere.`,
  selleria: () => stagione() < 3 ? `| Una porta di ferro, un lucchetto grande come un pugno. Sante dice che lì dentro c'è roba vecchia. Lo dice sempre con la stessa voce.` : `| La porta è scardinata. Dentro, le cinghie dondolano. Non c'è vento.`,
  secchi: () => `| Ventidue secchi e uno sbeccato. Quello sbeccato è di chi lo lava.`,
  masso: () => stagione() < 3 ? stagione() === 1 ? `| La neve intorno al masso è alta un palmo. Sul masso, niente. Gelsa ci appoggia le mani per scaldarsele, come ha sempre fatto.` : `| Un masso bianco. Tiepido, anche all'ombra. I cavalli gli girano al largo e l'erba, tutto intorno, è altissima.` : `| Adesso che lo sai, si vede. Il muso è appoggiato sulle zampe. Qui c'era un'ala.`,
  perla: () => stagione() < 3 ? `| Il masso più grande. Gelsa ci ha imparato a leggere, a otto anni, seduta in quell'incavo che sembra fatto apposta. Accanto c'è il secchio di Sante, vuoto.` : `| L'incavo in cui Gelsa si sedeva da bambina è fra il collo e la spalla. È lì che si siede chi cavalca.`,
};

CHATS.push(
  { id: 'drTromba', storia: 'drago', t: 'Nove squilli', who: ['gelsaDr', 'manlioDr'], bond: 'fratelliDr', if: () => stagione() === 2, txt: `gelsaDr n| Quanti ne sai?
manlioDr n| Nove. Sveglia, adunata, rancio, posta, carica, ritirata, medico, silenzio.
gelsaDr n| Sono otto.
@wait 500
manlioDr t| Il nono è per i funerali. L'ho suonato tante volte che adesso, quando soffio, le dita ci vanno da sole. Per questo provo sempre prima con la sciarpa dentro.
| Gelsa prende la tromba. Ci soffia. Ne esce un verso da mula in amore.
manlioDr r| Ecco. Quello è il *decimo*.` },
  { id: 'drSella', storia: 'drago', t: 'Due dita', who: ['gelsaDr', 'santeDr'], bond: 'mestiereDr', if: () => stagione() === 3, txt: `gelsaDr a| Dovevi dirmelo. Da bambina ci facevo *merenda*, sopra di lei.
santeDr n| Lo so. Le lasciavi le briciole.
gelsaDr t| E tu zitto.
santeDr t| La prima volta che ci sei salita avevi quattro anni. Le hai dato una pacca e le hai detto: brava. Così, senza che avesse fatto niente.
@wait 600
santeDr t| Io in sei anni non gliel'avevo detto mai. Senza che avesse fatto niente.` },
  { id: 'drNome', storia: 'drago', t: 'Sedano', who: ['gelsaDr', 'pastinaDr'], bond: 'minestraDr', if: () => stagione() === 2, txt: `gelsaDr n| Le regole. Uno: non si starnutisce nel fienile. Due: la mula ha ragione. Tre: se hai paura, lo dici.
| Pastina la guarda. Poi le infila tutta la testa sotto il braccio, che ormai è troppo piccolo, e resta lì con il sedere fuori.
gelsaDr f| ...Sì. Così va bene. Così si capisce.` });
