// Scusi il ritardo: dialoghi, gesti e finali. ATTENZIONE: contiene tutta la trama di questa storia, e viene dopo la storia principale.
// Saya riporta il maestro alla sua scuola. Fermi nella storia principale: lui è partito posando la ciotola del riso («Vado a rispondere a una campana»), non ricorda chi è lei, il corpo invece sa tutto; ogni mattina lei gli dice il suo nome; la lista dei nomi ha un nome solo non cancellato (story3.js, occhi.js, chats.js).
// Tre giorni (S.flags.giornoSk), tre gesti da guardare al giorno (COSE49) e un pezzo della forma da ritrovare (FORME, forma.js). Com'è venuta sta in S.flags.formeSk (0-2).
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { forma } from '../forma.js';

export const PALCHI49 = {};
const palco = (C, id) => PALCHI49[id](C);
export const NOMI49 = { sayaSk: 'Saya', junSk: 'Maestro Jun', tamoSk: 'Tamo', umeSk: 'Nonna Ume', kikuSk: 'Kiku', nipoteSk: 'Nipote di Tamo' };
export const giornoSk = () => S.flags?.giornoSk || 0, vistoSk = k => !!S.flags?.vistiSk?.[k], contoSk = () => (S.flags?.formeSk || []).reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE49 = [
  { scopa: ['La scopa: un passo, mezzo giro, un passo. E si torna dov\'era.', `| Il maestro spazza le foglie. Un passo. Mezzo giro. Un passo. Ne cade un'altra, e lui ricomincia, senza rancore.
      sayaSk n| Maestro, l'ha già spazzato.
      junSk f| Lo so. Ma lui no.
      | Indica l'albero.`],
    secchio: ['Il secchio: due passi dritti, poi si gira a destra per versare.', `| Il secchio è pieno fino all'orlo. Due passi dritti, poi il maestro si volta a destra e versa. Non cade una goccia.
      sayaSk c| A me ne cadeva metà. Diceva che annaffiavo anch'io, a modo mio.`],
    cachi: ['I cachi: si gira a sinistra, poi due passi lunghi sotto il ramo.', `| Per arrivare ai rami bassi il maestro si volta a sinistra e fa due passi lunghi. Coglie un caco, lo annusa, e lo rimette sul ramo.
      junSk n| Non è ancora pronto.
      sayaSk n| Maestro, l'ha staccato.
      junSk s| Ah. Allora ha fretta anche lui.`] },
  { te: ['Il tè: si gira a destra, un passo, di nuovo a destra. Così il vapore non va in faccia a nessuno.', `| Il maestro versa il tè. Si gira a destra, un passo, ancora a destra. La teiera arriva dal lato giusto, senza passare davanti a nessuno.
      | Le tazze sono quattro. Loro sono in tre.
      sayaSk n| Chi manca?
      junSk n| Non lo so. Ma se arriva, è calda.`],
    coperta: ['La coperta: un passo, a sinistra, un passo. Gli angoli combaciano.', `| Il maestro piega una coperta. Un passo, si volta a sinistra, un passo. Gli angoli si trovano da soli, come vecchi amici.
      | Dalla coperta cade un sasso piatto, tondo, liscio.
      sayaSk s| Quello lo mettevo io sotto il tallone. Per ricordarmi di non appoggiarlo.
      junSk n| Funzionava?
      sayaSk n| No. Però dormivo malissimo.`],
    riso: ['Il riso: due passi, si posa la scodella, mezzo giro. Non si resta a guardare chi mangia.', `| Il maestro porta una scodella al tavolo. Due passi, la posa, e fa mezzo giro per non guardare chi mangia.
      sayaSk t| Lo faceva sempre. Io credevo che fosse arrabbiato.
      junSk n| Se uno ha molta fame, si vergogna. Allora ci si gira.
      | Lo dice come se lo leggesse su un muro.`] },
  { lume: ['Il lume: si gira a destra, e due passi. Prima di tutto si fa luce agli altri.', `| Il maestro accende il lume prima ancora di sapere che ora è. Si gira a destra, due passi, e lo posa vicino alla porta.
      kikuSk n| Ma è mattina.
      junSk n| Per noi. Magari qualcuno arriva da un posto dov'è ancora notte.`],
    spada: ['La spada: due passi, a sinistra, un passo. È il cuore della forma.', `| La spada di legno è appesa al muro. Il maestro la prende, la guarda, e fa una cosa sola. Due passi, si volta a sinistra, un passo. L'aria si sposta dopo.
      | Poi la riappende. Ha già dimenticato di averla presa.
      junSk n| Bella, quella spada. Di chi è?`],
    tallone: ['L\'ultimo gesto: mezzo giro, e un passo. La forma finisce con uno che torna.', `| Nell'angolo più consumato della sala c'è un'asse diversa dalle altre. Ha un incavo piccolo, profondo, a forma di tallone. Una bambina l'ha pestata per anni.
      | Accanto ce n'è uno più grande, leggero. Qualcuno, ogni volta, è venuto fin lì. Si è voltato. Ed è tornato indietro ad aspettarla.
      sayaSk t| ...Non me l'aveva detto, che la forma finiva così.`] },
];

// ---------------------------------------------------------------- La forma, un pezzo al giorno
const G = { passo: ['Il primo passo', 'A'], scopa: ['La scopa', 'AGA'], secchio: ['Il secchio', 'AAD'], cachi: ['I cachi', 'SAA'], te: ['Il tè', 'DAD'], coperta: ['La coperta', 'ASA'], riso: ['Il riso', 'AAG'], lume: ['Il lume', 'DAA'], spada: ['La spada', 'AASA'], tallone: ['L\'ultimo', 'GA'] };
export const FORME = [
  { titolo: 'Il cortile', dice: 'Le pietre del cortile sono consumate dove passava la forma. Quattro gesti: quali, e in che ordine?', w: 5, h: 4, da: [0, 3, 0], usura: ['.....', '1....', '21111', '.....'], n: 4, prove: 5, K: ['passo', 'scopa', 'secchio', 'cachi'] },
  { titolo: 'La cucina', dice: 'Anche qui, fra il fuoco e il tavolo, il pavimento ricorda. Cinque gesti. Lo stesso si può ripetere.', w: 5, h: 4, da: [2, 2, 0], usura: ['..1..', '..211', '...11', '...1.'], n: 5, prove: 6, K: ['passo', 'te', 'coperta', 'riso'] },
  { titolo: 'La sala grande', dice: 'La forma intera fa il giro della sala. Sei gesti, e l\'ultimo torna indietro.', w: 5, h: 4, da: [0, 3, 0], usura: ['21111', '1...1', '....1', '.1111'], n: 6, prove: 7, K: ['passo', 'lume', 'spada', 'tallone'] },
];
export const schema = n => { const { K, ...q } = FORME[n]; return { ...q, gesti: Object.fromEntries(K.map(k => [k, [...G[k], k === 'passo' || vistoSk(k)]])) }; };
const prova = async (C, n) => { const r = await forma(schema(n)); (S.flags.formeSk ||= [])[n] = r.v; return r.v; };

// ---------------------------------------------------------------- L'arrivo
export async function apertura(C) {
  await palco(C, 'arrivo'); C.music('brina'); await C.fade(0, 1400);
  await D(C, `| Autunno. In cima a duecentododici gradini c'è una scuola di spada. Il tetto ha perso qualche tegola, il cancello un cardine.
    sayaSk n| Siamo arrivati, maestro.
    junSk f| Che bel posto. Di chi è?
    sayaSk n| Suo.
    junSk s| Davvero? Allora è tenuto malissimo.
    | Saya posa la borsa. Ogni mattina si inchina e gli dice come si chiama. Ogni mattina lui risponde che è un bel nome. Oggi l'ha fatto al gradino centosei, per riprendere fiato.
    @wait 500
    sayaSk n| Ho pensato che qui, forse...
    | Non finisce la frase. Il maestro ha già trovato la scopa. Non l'ha cercata: è andato dietro la porta, a sinistra, e ha allungato la mano.
    sayaSk s| Come faceva a sapere dov'era?
    junSk n| Che cosa?
    sayaSk n| La scopa.
    junSk n| Quale scopa?
    | Spazza. Saya accende il fuoco. Dal camino, per la prima volta dopo tre autunni, sale un filo di fumo.
    @sfx door ; wait 500
    | Dal cancello arriva una voce sottilissima: «*SFIDA!*»`);
  C.spawn('kikuSk', 15.6, 16, 'left');
  await D(C, `| Una bambina con una cassetta a tracolla. Ha fatto duecentododici gradini di corsa e adesso ne sta pagando il prezzo.
    kikuSk n| Un... momento. Sfida! Ufficiale! C'è la lettera!
    sayaSk n| Scusi. La scuola è chiusa.
    kikuSk n| C'è il fumo.
    sayaSk n| È per il riso.
    kikuSk d| C'è il fumo, quindi è aperta. Lo dice la lettera. «*Alla scuola in cima alle scale. Verrò stasera a battermi con il maestro. Se il maestro perde, la scuola chiude per sempre. Prego confermare il numero dei presenti.*»
    sayaSk n| ...Il numero dei presenti?
    kikuSk n| Quanti siete. È importante. Per il duello.
    junSk f| Che bella calligrafia.
    @wait 600
    | Saya guarda il maestro, che guarda le foglie. Non può battersi. Non sa di essere il maestro.
    sayaSk d| Risponderò io al suo posto. Mi scuso in anticipo.
    kikuSk n| Due presenti. Bene. Cioè: tremate.`); C.remove('kikuSk');
  await D(C, `| La forma della scuola Hakuro. Saya la conosce fino a metà. L'altra metà il maestro gliel'avrebbe insegnata «domani». Poi ha posato la ciotola.
    sayaSk t| Maestro. Mi fa vedere la forma?
    junSk n| Quale forma?
    | E intanto fa un passo, mezzo giro, un passo, e raccoglie una foglia.
    @wait 700
    sayaSk s| ...Quella.`);
}
// ---------------------------------------------------------------- Le sere
const esitoForma = v => v === 2 ? `| I piedi trovano le pietre una dopo l'altra. Ogni incavo è al suo posto, come le stoviglie in una casa dove si è stati bambini.\njunSk f| Che bel passo. Chi gliel'ha insegnato?\nsayaSk c| Una persona che spazzava.` : v ? `| Metà torna. L'altra metà Saya la inventa, chiedendo scusa a ogni passo.\njunSk n| Lì ha improvvisato.\nsayaSk s| Si è visto?\njunSk n| No. Si è sentito il «scusi».` : `| Saya si ferma su una pietra liscia, dove non è mai passato nessuno.\nsayaSk t| Ho sbagliato tutto.\njunSk f| Succede. Guardi che bella pietra ha trovato, però.`;
async function primaSera(C) {
  const v = await prova(C, 0); await D(C, esitoForma(v)); await C.fade(1, 500);
  await palco(C, 'sfida1'); C.music('duello'); await C.fade(0, 900);
  await D(C, `| Tramonto. Un uomo enorme sale gli ultimi gradini. Dietro ha due ragazzi, una spada e un cesto coperto da un panno.
    tamoSk d| Io sono TAMO GENDA! Detto... il Terribile!
    kikuSk n| Fa i dolci di riso, giù in paese.
    tamoSk n| Kiku, eravamo d'accordo.
    sayaSk n| Le chiedo scusa in anticipo. Anche ai ragazzi. Anche al cesto.
    tamoSk s| Il cesto non c'entra! Il cesto è per dopo! Cioè. Non c'è nessun dopo! In guardia!
    | Tira la spada. La spada non esce. Tira più forte. È arrugginita nel fodero da prima che nascessero i nipoti.
    @wait 600
    tamoSk d| ...Userò il fodero.`);
  await C.battle('tamoSk'); C.music('ninna'); await C.fade(0, 500);
  await D(C, `| Tamo è seduto per terra. Sembra un uomo a cui hanno appena dato una buona notizia.
    tamoSk f| Tallone sollevato! L'avete visto, ragazzi? *Sollevato!*
    sayaSk s| Scusi?
    tamoSk s| Niente! Ho perso! Che vergogna! E adesso, secondo il regolamento della scuola... chi perde cucina.
    sayaSk n| Non conosco questo regolamento.
    tamoSk n| È sul retro.
    | Volta la lettera. Sul retro, piccolo: «*Chi perde cucina. Chi vince apparecchia. Si mangia tutti.*»`);
  await palco(C, 'cena1'); C.music('villaggio'); await C.fade(0, 900);
  await D(C, `| Nel cesto ci sono trentasei dolci di riso, ancora tiepidi. Per essere una sfida all'ultimo sangue, è organizzata molto bene.
    tamoSk n| Mangi, signorina! Lei è... lei deve mangiare!
    sayaSk n| Ci siamo già incontrati?
    | Tamo si mette in bocca un dolce intero per non rispondere. Poi un altro, per sicurezza.
    junSk f| Che buoni. Lei è del mestiere?
    tamoSk t| ...Sì, maestro. Mi ha insegnato lei a battere il riso. Non mi riusciva la spada, e lei ha detto: «Il movimento è lo stesso, e ci si mangia.»
    junSk n| Ho detto così? Era un uomo pratico.
    | Tamo ride. Ride tantissimo. Poi si volta a cercare qualcosa nel cesto, che è vuoto, e ci mette parecchio.
    @wait 700
    | Più tardi Saya lava le scodelle. Sono sei. Non ricorda quand'è stata l'ultima volta che ne ha lavata più di una.`);
}
async function secondaSera(C) {
  const v = await prova(C, 1); await D(C, esitoForma(v)); await C.fade(1, 500);
  await palco(C, 'sfida2'); C.music('duello'); await C.fade(0, 900);
  await D(C, `umeSk n| Eccomi. Sono la sfida. Quanti gradini avete messo?
    kikuSk d| Nonna Ume! Detta... la...
    umeSk n| Detta Ume. Ho ottantun anni, non ho tempo per il resto.
    | È alta quanto il suo ombrello. Lo tiene per il manico, basso, un po' di traverso. Saya fa un passo indietro.
    sayaSk s| Quella guardia. È della scuola.
    umeSk n| È di chi ha portato lenzuola bagnate per sessant'anni. Lui me l'ha *copiata*.
    junSk f| Ci credo. È bellissima.
    umeSk n| Vede? Questo qui non è cambiato per niente.
    @wait 500
    umeSk n| Allora, signorina, si batte o si scusa?
    sayaSk n| Di solito tutte e due.
    @sfx crollo ; shake .5
    | Dal cortile arriva un rumore di rami spezzati. Poi un grugnito, profondo e soddisfatto.
    kikuSk s| Oh no. Il Daimyo.
    umeSk n| Viene ogni autunno per i cachi. Tre quintali. Si crede il padrone, perché da tre anni non c'è nessuno a dirgli di no.
    junSk n| Signorina, mi scusi. Le dispiace se vengo anch'io? Ho appena spazzato, lì.`);
  C.music('battaglia'); await C.battle('daimyoSk'); C.music('ninna'); await C.fade(0, 500);
  await D(C, `| Il Daimyo si siede. Ci pensa. Poi si mette a mangiare i cachi caduti, ma da un lato solo, lasciando libero il passaggio.
    junSk f| Ecco. Così ci stiamo tutti.
    | Tiene la scopa bassa, un po' di traverso. Non si è accorto di niente. Nonna Ume invece sì.
    umeSk t| Si muove come prima.
    sayaSk n| Il corpo si ricorda. Lui no.
    umeSk n| E lei quale dei due è venuta a trovare?
    @wait 900
    | Saya non risponde. Nonna Ume apre l'ombrello, anche se non piove.
    umeSk n| Ho perso io, comunque. Il duello. Mi arrendo, ho fatto la zuppa.`);
  await palco(C, 'cena2'); C.music('villaggio'); await C.fade(0, 900);
  await D(C, `| Sono in sette, e il Daimyo sulla porta. La zuppa di Nonna Ume sa di miso e di rimproveri.
    umeSk n| Mangi. È magra. Quando stava qui era più tonda.
    sayaSk s| Lei mi conosce?
    kikuSk s| NO! Cioè, nonna. No. Ricordi? *La lettera.*
    umeSk n| Ah. No. Mai vista. Neanche quando le lavavo le calze con il buco sul tallone.
    | Silenzio. Il Daimyo mastica.
    sayaSk n| Signora. La lettera di Tamo e la sua hanno la stessa calligrafia.
    umeSk n| Ho una bella mano.
    sayaSk n| E la stessa piega. In tre, e poi un angolo.
    kikuSk d| È una piega *comunissima*!
    | Saya apre la manica. Tira fuori una striscia di carta consumata, quella con i nomi. È piegata in tre. E poi un angolo.
    @music null ; wait 1100
    junSk f| Che bella calligrafia.`);
}
// ---------------------------------------------------------------- Il terzo giorno, tutto di seguito
async function terzo(C) {
  const v = await prova(C, 2); await D(C, v === 2 ? `| Il giro della sala, intero. L'ultimo passo è una mezza volta. Ci si gira verso chi è rimasto indietro, e si torna.\nsayaSk c| Finisce così. Non con un colpo.` : `| Il giro si interrompe a metà della sala. Il maestro posa la scopa, le si mette accanto, e senza guardarla fa un passo. Lei lo segue. Poi un altro. Alla fine lui si gira, e torna indietro a prenderla.\nsayaSk c| Finisce così. Non con un colpo.`); await C.fade(1, 500);
  await palco(C, 'verita'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| È sera. Nessuno ha gridato «sfida». Tamo, i nipoti e Nonna Ume sono in fila davanti alla porta, con le scarpe in mano, come scolari.
    kikuSk t| Ho perso la terza lettera.
    tamoSk n| Non l'hai persa. Hai paura di darla.
    kikuSk t| È uguale.
    sayaSk n| Kiku. Per favore.
    | La bambina apre la cassetta. In fondo, sotto l'inchiostro, c'è un foglio piegato in tre. E poi un angolo.
    kikuSk n| Le ha scritte lui. Tutte. Prima di partire. Io avevo sei anni e tenevo la candela.
    @wait 800
    kikuSk n| «*Cari vicini. Vado a rispondere a una campana e non so se torno. Un giorno la mia allieva verrà qui a cercarmi. Accenderà il fuoco. Mangerà da sola, in piedi, senza dire niente a nessuno, perché le ho insegnato la spada e mi sono dimenticato di insegnarle a chiedere.*»
    kikuSk n| «*Se la invitate, dirà: scusi, non vorrei disturbare. Quindi non invitatela. Sfidatela. A una sfida non sa dire di no.*»
    kikuSk n| «*Uno al giorno. Portate da mangiare. Se pesta ancora il tallone, fateglielo notare. Pago in anticipo, con il riso che resta in dispensa.*»
    | Tamo si soffia il naso nel panno del cesto. Nonna Ume guarda il soffitto con grande severità.
    sayaSk t| ...Tre anni. Avete aspettato il fumo per tre anni.
    umeSk n| Io lavo i panni, signorina. Aspettare che una cosa si asciughi è il mio mestiere.
    sayaSk n| E la terza sfida di chi è?
    | Kiku gira il foglio.
    kikuSk n| «*La terza, se sono tornato anch'io, la faccio io. Non ditemi chi è. Me ne accorgerò.*»
    @wait 1200
    | Tutti si voltano. Il maestro è in piedi in fondo alla sala. Ha in mano la spada di legno. La tiene come si tiene una cosa propria.
    junSk n| Mi scusi, signorina. Non so perché, ma credo che tocchi a me.
    sayaSk c| Sì, maestro.
    junSk n| Non si trattenga, per favore. Mi offenderei. Credo.
    | Saya si inchina. Apre la bocca. Per la prima volta nella sua vita, prima di un duello, non chiede scusa.
    sayaSk d| Buonasera. Sono in ritardo.`); C.music('lama'); await C.battle('maestroSk'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `| Le due spade di legno si fermano insieme, a un dito l'una dall'altra. Non si capisce chi ha vinto. Tamo dice lui. I nipoti dicono lei. Nonna Ume dice che si fredda la zuppa.
    junSk f| Ma guarda. Il tallone.
    sayaSk s| L'ho appoggiato?
    junSk n| No.
    | La guarda. La guarda come si guarda una finestra accesa passando per strada: non si sa chi ci abita, ma si è contenti che ci sia qualcuno.
    junSk t| Io non so chi è lei. Lo so da tre giorni, che non lo so. Mi dispiace molto.
    junSk f| Però so che cosa le ho insegnato. L'ho appena visto tutto. È venuto benissimo.
    @wait 1000
    | Saya non dice «scusi». Non dice niente. Si siede sul pavimento, dove l'asse è più consumata, e piange come piangono le persone educate: pochissimo, e per tutti quegli anni.
    | Il maestro fa due passi, posa una scodella accanto a lei, e si gira dall'altra parte.`);
  await palco(C, 'scelta'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| Dopo cena restano in due, sui gradini. Giù in paese si spengono le luci, una alla volta.
    kikuSk n| Domani vengono a chiederlo. Se la scuola resta aperta, dico. L'insegna l'ho già pulita. Ma non è per metterle fretta.
    | Corre via. Duecentododici gradini, tutti di corsa.`);
  const s = await C.choose('Che cosa sarà della scuola?', ['Chiuderla bene, e tornare a casa con lui', 'Tenerla aperta, e insegnare', 'Chiederlo a lui']); S.flags.sceltaSk = s; await finale(C, s);
}
// ---------------------------------------------------------------- I finali
export const versoSk = () => { const s = S.flags.sceltaSk; return s === 0 ? 1 : s === 2 && contoSk() >= 4 ? 3 : 2; };
const FINI = () => ({
  1: [['mattino', `| Ci mettono una mattina. Tamo aggiusta il cardine. I nipoti salgono sul tetto, e uno dei due scende dalla parte sbagliata. Nonna Ume porta via le coperte da lavare: le tiene lei, fino alla prossima volta.
    sayaSk n| Non chiudo a chiave.
    umeSk n| E se entra qualcuno?
    sayaSk n| Troverà la scopa. È dietro la porta, a sinistra.
    | Il maestro ha preso una cosa sola: la scodella. Saya gliene mette accanto un'altra, e chiude la borsa. Prima ce n'era sempre una.
    kikuSk t| E le sfide?
    sayaSk f| In autunno. Quando vedi il fumo. Confermo fin d'ora il numero dei presenti.
    kikuSk n| Quanti?
    | Saya li conta, sui gradini. Conta anche il Daimyo.
    sayaSk f| Tutti.`]],
  2: [['lezione', `${S.flags.sceltaSk === 2 ? `| Glielo chiede. Il maestro ci pensa a lungo, con serietà.\njunSk n| Non saprei. Io qui sono nuovo. Lei che cosa farebbe?\n| E poiché la domanda, ormai, è rimasta a lei, Saya risponde.\n` : ''}| L'insegna è di nuovo al suo posto, un po' storta. Gli allievi sono cinque: due nipoti, una bambina, un pasticciere e una signora con l'ombrello che dice di essere solo di passaggio.
    sayaSk n| Prima lezione. Avete mangiato?
    tamoSk s| È la lezione?
    sayaSk n| È la parte difficile. Io ci ho messo molti anni.
    | Mangiano. Poi si mettono in fila, ognuno con un sasso piatto sotto il tallone.
    kikuSk n| Maestra, ho sbagliato. Scusi.
    sayaSk f| Non si chiede scusa, qui.
    kikuSk s| Mai?
    sayaSk n| Dopo. Se proprio serve.
    @wait 600
    | In fondo alla fila c'è un sesto allievo, anziano, con la barba bianca. È arrivato stamattina. Arriva tutte le mattine.
    junSk f| Mi scusi, signorina. È qui che insegnano la spada?
    sayaSk f| Sì. Si accomodi. Io mi chiamo Saya.
    junSk f| Che bel nome.`]],
  3: [['lezione', `| Glielo chiede. Il maestro guarda la sala, l'insegna, la scopa. Poi guarda lei.
    junSk n| Io non so insegnare, signorina. Non mi ricordo niente. Però spazzo bene.
    junSk n| Se qualcuno sta attento mentre spazzo, magari impara qualcosa.
    | Così la scuola riapre, con un'insegna nuova. Kiku l'ha scritta con la lingua fra i denti: «*Qui si spazza. Portare scarpe comode.*»
    | La mattina arrivano in otto. Il maestro spazza, e loro dietro, con otto scope. Un passo. Mezzo giro. Un passo. Chi passa di lì crede che sia un paese pulitissimo.
    sayaSk f| Tamo. Il tallone.
    tamoSk n| La terra non scappa, lo so!`], ['lista', `| Una notte Saya si alza e trova il lume acceso. Il maestro sta scrivendo, piano, con la mano che trema.
    sayaSk n| Maestro. È tardi.
    junSk n| Un momento solo. Devo finirla prima di domani.
    | È la striscia di carta. Quella dei nomi tirati via, uno per uno. In fondo ce n'era rimasto uno, ripassato fino a bucarla.
    | Sotto, adesso, ce ne sono altri. La mano è incerta, ma non ne ha cancellato nessuno.
    @wait 900
    | «*Saya. Tamo (riso). Ume (ombrello, attenzione). Kiku. Due nipoti. Un cinghiale.*»
    sayaSk t| Domani mattina non si ricorderà di averla scritta.
    junSk f| No. Per questo la metto nella manica.
    | Piega il foglio in tre. E poi un angolo.
    junSk n| Era tanto che non si allungava.`]],
});
async function finale(C, s) {
  const f = versoSk(); C.music(f === 1 ? 'ninna' : 'speranza'); for (const [q, t] of FINI()[f]) { await C.fade(1, 600); await palco(C, q); await C.fade(0, 1000); await D(C, t); } await C.fade(1, 1200);
  chiudi('scuse', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('scuse').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const sere = [primaSera, secondaSera, terzo];
export const OBIETTIVI49 = ['Guarda che cosa fa il maestro in cortile, poi mettiti in guardia al centro', 'Guarda che cosa fa il maestro in cucina, poi mettiti in guardia', 'Guarda la sala grande, poi fai la forma intera'];

// ---------------------------------------------------------------- Chi c'è in giro
const due = (a, b) => C => D(C, (S.met[a.slice(0, 40)] = (S.met[a.slice(0, 40)] ?? -1) + 1) ? b : a);
export const GENTE49 = [
  { junSk: due(`junSk n| Buongiorno. Lei lavora qui?\nsayaSk n| Ci sono cresciuta.\njunSk f| Ah. Allora mi sa dire dove tengono il riso.`, `junSk n| Cadono sempre dallo stesso lato. Le foglie. Devono avere un maestro severo.`), kikuSk: due(`kikuSk n| Io sono l'Ufficio Sfide. Sono anche la posta, il campanello e quella che perde le cose.`, `kikuSk n| Lo sfidante di stasera è terribile. Ha chiesto se vi piace il ripieno di fagioli. Per ragioni terribili.`) },
  { junSk: due(`junSk n| Questa cucina è comoda. È tutto dove lo metterei io.\nsayaSk c| Sì, maestro.`, `junSk n| Lei ha mangiato?\nsayaSk f| ...Sì. Grazie. Me l'ha chiesto prima lei.`), kikuSk: due(`kikuSk n| Presenti, stasera?\nsayaSk n| Due.\nkikuSk n| Io scrivo cinque. Per sicurezza.`, `kikuSk n| Il Daimyo è un cinghiale. Ma se glielo dici si offende.`) },
  { junSk: due(`junSk n| Buongiorno. Come si chiama?\nsayaSk n| Saya.\njunSk f| Che bel nome.\n| Lo dice come il primo giorno. Per lui lo è.`, `junSk n| Questa sala fa rumore quando ci si cammina. Come una persona che vuole raccontare qualcosa.`), kikuSk: due(`kikuSk t| Non so se oggi viene qualcuno. La lettera è... la sto cercando.\n| Tiene la cassetta chiusa con tutte e due le mani.`, `kikuSk n| Se uno promette una cosa a sei anni, vale ancora a nove?\nsayaSk n| Di più.`) },
];
