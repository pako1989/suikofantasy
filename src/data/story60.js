// A orecchio: dialoghi, cose da ascoltare e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Celeste a trent'anni, cinquant'anni prima della storia principale. Fermi nella storia principale: è cieca, riconosce la gente dal passo, vive oltre il ponte in una casa con una sola finestra, tiene sempre due tazze pronte, dice buongiorno come se non sapesse chi passa, ha un medaglione di ferro con le tacche a gruppi di nove («i giorni in cui ho sperato»); la casa vicino alla torre era di sua sorella (story.js, story6.js, story9.js, occhi.js). Qui i mondi che ricominciano non c'entrano ancora: lei non sa niente.
// A che punto si è: S.flags.attoAo 0-7 (casa di giorno, casa di notte, corte, corte di notte, piazza, piazza di notte, ponte, l'ultima sera). Che cosa si è ascoltato: visAo. Che cosa ha dettato: dettaAo (0 torna, 1 non aspettarmi).
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { andatura } from '../andatura.js';
import { vista } from '../orecchi.js';

export const PALCHI60 = {};
const palco = (C, id) => PALCHI60[id](C);
export const NOMI60 = { celesteAo: 'Celeste', adeleAo: 'Adele', gualtieroAo: 'Gualtiero', nevioAo: 'Nevio', anselmoAo: 'Dottor Anselmo' };
export const attoAo = () => S.flags?.attoAo || 0, vistoAo = k => !!S.flags?.visAo?.[k], detta = () => S.flags?.dettaAo || 0;
export const OBIETTIVI60 = ['Ascolta la casa, poi torna a letto', 'Qualcuno ha bussato: arriva alla porta', 'Ascolta la corte, poi rientra in casa', 'Hanno bussato al cancello: segui il filo', 'Ascolta la piazza, poi torna sulla strada di casa', 'Hanno bussato alla fontana: segui il filo', 'Hanno bussato sul ponte: segui il filo', 'Ascolta la casa, poi siediti vicino alla porta'];

// ---------------------------------------------------------------- Che cosa si ascolta. [quello che resta scritto, quello che succede]
export const COSE60 = [
  { pendolo: ['Il pendolo sta di fronte al letto. Da qualunque punto della stanza dice dov\'è il muro.', `| Tic. Tac. Celeste gira la testa finché il tic e il tac arrivano uguali da tutte e due le parti.
      celesteAo n| Ecco. Adesso sei davanti a me.
      | È la prima cosa della casa che ritrova da sola.`],
    camino: ['Il camino fuma dalla parte sbagliata: chi ci sta davanti tossisce, chi sta a destra no.', `| Il fuoco scoppietta basso. Il fumo va verso la stanza invece che verso il tetto, come sempre.
      celesteAo n| Nostro padre diceva che questo camino era ospitale. Il fumo lo faceva entrare.`],
    lettera: ['La lettera di Elia: un foglio piegato in quattro, con un angolo bruciacchiato.', `| Sul tavolo c'è la lettera di Elia. Adele gliel'ha letta stamattina. Celeste la prende e ci passa sopra le dita, come se l'inchiostro facesse rumore.
      | Un foglio piegato in quattro. Un angolo è bruciacchiato.
      celesteAo f| È passata vicino a una forgia. Allora è proprio sua.`] },
  {},
  { filo: ['Un filo di lana parte dalla maniglia e arriva al cancello. Adele dice che serve per non cadere.', `| Dalla maniglia della porta parte un filo di lana, teso all'altezza della mano. Arriva fino al cancello.
      | È lana buona, un po' riccia. Il riccio che resta quando si disfa una maglia già fatta.
      celesteAo n| Adele ha disfatto qualcosa.`],
    cassetta: ['Nella fessura della cassetta delle lettere c\'è una ragnatela intera.', `| La cassetta delle lettere, sul muro accanto al cancello. Celeste infila due dita nella fessura.
      | Una ragnatela. Tesa da una parte all'altra, senza uno strappo.
      celesteAo s| ...E la posta di ieri da dove è passata?`],
    stivali: ['Gli stivali di Adele, fuori dalla porta: fango ancora umido, di prima mattina.', `| Accanto allo zerbino ci sono gli stivali di Adele. Celeste ci inciampa e li raddrizza. Il fango è ancora umido.
      celesteAo n| Hai gli stivali sporchi, Adele!
      adeleAo n| È l'orto!
      | L'orto è dall'altra parte della casa. E le galline, stamattina, avevano ancora fame.`] },
  {},
  { fontana: ['In piazza si sente solo la fontana. E oggi è giorno di mercato.', `| L'acqua cade nella vasca. Si sente tutta, goccia per goccia.
      | Celeste ci mette un po' a capire che cosa non va. È giorno di mercato. La fontana, il giorno di mercato, non si è mai sentita.`],
    bottega: ['Il forno è chiuso con le assi. Sulla porta c\'è una croce di gesso.', `| Dove dovrebbe esserci la porta aperta del forno, le dita trovano due assi inchiodate. Sopra il legno c'è una polvere secca. Gesso. Due righe che si incrociano.
      celesteAo n| Quando hanno chiuso?
      | Non le risponde nessuno. È una risposta anche quella.`],
    avviso: ['L\'avviso: il ponte è chiuso dal nove di marzo. Non passa nessuno, nemmeno la posta.', `| Un foglio inchiodato al palo sbatte nel vento. Celeste ci appoggia la mano, inutilmente. Poi sente dei piedi scalzi accanto a sé.
      gualtieroAo n| Lo so leggere io. «Per la feb-bre il pon-te è chiu-so. Dal no-ve di mar-zo. Non pas-sa nes-su-no. Nem-me-no la po-sta.»
      gualtieroAo f| Le parole lunghe le so tutte!
      celesteAo n| ...Sei bravissimo.
      | Le lettere di Elia sono quattro. La prima è arrivata il dodici.`] },
  {},
  { barriera: ['Qualcuno ha spostato la barriera quel tanto che basta per far passare una persona.', `| Due assi e una corda: la barriera della febbre. Ma la corda è allentata, e in basso il fango è pestato da tanti passaggi, sempre degli stessi piedi.`] },
  { tazze: ['Sul ripiano ci sono sempre due tazze. Una è sbeccata: era quella di Elia.', `| Due tazze sul ripiano, una accanto all'altra. Quella sbeccata è di Elia. L'aveva rotta lui, il primo giorno, per l'emozione.
      | È lavata. È stata lavata ogni sera, insieme all'altra.`],
    ferri: ['I ferri da maglia di Adele, e un gomitolo grande come una testa.', `| Un cestino. Dentro ci sono due ferri e un gomitolo enorme, di lana riccia.
      | Non è un gomitolo. È il vestito da sposa di Adele, quello che non aveva mai usato. Manca tutta la gonna.
      celesteAo t| Dalla porta al ponte ci vuole tutta una gonna.`],
    medaglione: ['Il medaglione di Elia. Sul bordo ci sono nove tacche.', `| Il medaglione è sul tavolo, ancora tiepido di tasca. Celeste passa il pollice sul bordo. Una, due, tre... nove.
      | Un mestiere fatto bene si sente anche al buio.`] },
];

// ---------------------------------------------------------------- Le persone: a la prima volta, b dalla seconda
export const GENTE60 = [
  { adeleAo: { a: `| Un coltello su un tagliere. Carote. Adele taglia sempre un po' troppo in fretta.
      celesteAo n| Com'è fuori?
      adeleAo n| C'è il sole. Il pesco della signora Ines è tutto fiorito. In piazza ci sono le bancarelle, e tutti chiedono di te.
      celesteAo n| Tutti chi?
      adeleAo n| ...Tutti. Sai come sono.
      | Il coltello si è fermato un momento. Poi riprende, più in fretta di prima.`, b: `adeleAo n| Tre passi avanti c'è la sedia, due a sinistra il letto. E sulla scala attenta al terzo gradino: quello si lamenta.` } },
  {},
  { adeleAo: { a: `| Lenzuola bagnate che sbattono. Adele stende, con le mollette in bocca.
      celesteAo n| Il filo l'hai messo tu?
      adeleAo n| Così se vuoi prendere aria non ti ammazzi. Ma solo fino al cancello, eh. Dopo il cancello c'è la strada.
      celesteAo n| E dopo la strada?
      adeleAo n| Ancora strada. Non ti perdi niente.`, b: `adeleAo n| Fino al cancello. Me lo prometti?\ncelesteAo n| Fino al cancello c'è il filo.\nadeleAo n| Non è una risposta.` },
    gualtieroAo: { a: `| Piedi scalzi che corrono, frenano, e fanno ancora due saltelli prima di fermarsi.
      gualtieroAo n| Ho portato il pane! È di ieri. Anche ieri era di ieri.
      celesteAo n| Sei Gualtiero, della locanda.
      gualtieroAo s| Come fai a saperlo? Hai la benda!
      celesteAo f| Corri come uno che ha paura di arrivare dopo la notizia.
      gualtieroAo n| Da grande la locanda la faccio io. Però col pane di oggi.`, b: `gualtieroAo n| Adesso cammino piano, così non mi riconosci.\ncelesteAo n| Ciao, Gualtiero.\ngualtieroAo a| Uffa!` } },
  {},
  { nevioAo: { a: `| Un passo di cuoio, uno di legno. Nevio fa la guardia al ponte da quando il ponte era più giovane di lui.
      nevioAo n| Celeste. In piedi, allora. Mi fa... mi fa piacere.
      celesteAo n| Nevio, chi c'è in piazza?
      nevioAo n| Tu, io e il bambino.
      celesteAo n| Mia sorella dice che è pieno di bancarelle.
      | Il legno gratta sulla pietra. Nevio si è spostato, come chi cerca un posto dove mettere una frase.
      nevioAo t| Tua sorella ha sempre avuto una bella vista.`, b: `nevioAo n| Il ponte è chiuso, Celeste. Per te più che per gli altri. Non chiedermi perché.` },
    anselmoAo: { a: `| Un passo corto, uno che striscia, e la borsa che tintinna. Il dottor Anselmo dorme due ore a notte e si sente.
      anselmoAo n| Le scotta la fronte? Le gira la testa?
      celesteAo n| Quanti sono, dottore?
      anselmoAo n| Quanti che cosa?
      celesteAo n| Lei quando è contento appoggia la borsa. Oggi la tiene in mano.
      | Una pausa. La borsa, piano, viene appoggiata. Ma non perché è contento.
      anselmoAo t| Quarantuno. Lei è una dei nove che si sono svegliati.`, b: `anselmoAo n| Si copra, la sera. E dorma. Uno dei due deve pur farlo.` },
    gualtieroAo: { a: `gualtieroAo n| Tua sorella dorme mai?
      celesteAo n| Certo. Perché?
      gualtieroAo n| Così. Io di notte faccio la pipì, e dalla finestra vedo la lampada.
      celesteAo n| Quale lampada?
      gualtieroAo s| ...La luna. Volevo dire la luna. Ciao!`, b: `gualtieroAo n| Io non ho visto nessuna lampada. L'ho promesso.` } },
  {},
  {},
  { adeleAo: { a: `| Adele rammenda. L'ago buca la stoffa, il filo passa, l'ago buca. Quando non sa cosa dire fa i punti più piccoli.
      adeleAo n| Sei uscita presto, stamattina.
      celesteAo n| Avevo caldo.
      adeleAo n| Fuori c'è ancora la brina.
      celesteAo n| Allora avevo freddo.
      | Stanno zitte tutte e due. Hanno la stessa faccia, quando stanno zitte: lo diceva sempre la nonna.`, b: `adeleAo n| Vado a dormire presto, stasera. Sono stanca.\ncelesteAo n| Lo so.\nadeleAo n| ...Cosa sai?\ncelesteAo n| Che sei stanca.` } },
];

// ---------------------------------------------------------------- Come camminano. l passo leggero, P passo pesante, s bastone o legno, k qualcosa che tintinna, . una pausa
const PASSI = {
  elia: { n: 'Elia', look: 'eliaAo', p: 'P..P..P....P..P..P....', d: 'Tre passi lunghi, uguali, e una sosta: guarda sempre dove sta andando.' },
  gualtiero: { n: 'Gualtiero', look: 'gualtieroAo', p: 'llllll.l.l..llllll.l.l', d: 'Corre, frena, e fa due saltelli prima di fermarsi.' },
  nevio: { n: 'Nevio', look: 'nevioAo', p: 'P..s...P..s...P..s...', d: 'Un piede di cuoio e uno di legno.' },
  anselmo: { n: 'Anselmo', look: 'anselmoAo', p: 'l.lk...l.lk...l.lk...', d: 'Passi corti, e la borsa che tintinna.' },
  adele: { n: 'Adele', look: 'adeleAo', p: 'l.P..l.P..l.P..l.P..', d: 'Svelta, leggera a sinistra e pesante a destra: per tanti anni ha portato lei i secchi.' },
};
const G = (...K) => Object.fromEntries(K.map(k => [k, PASSI[k]]));
export const ANDATURE = [
  { titolo: 'Chi è entrato?', dice: 'Qualcuno attraversa la corte e non dice niente. Risenti i passi, e confrontali con quelli che conosci.', gente: G('gualtiero', 'anselmo', 'adele'), chi: 'anselmo', p: 'l..lk....l..lk....l..lk..', no: { gualtiero: 'Gualtiero non ha mai fatto un passo lento in vita sua. E questo ha qualcosa in mano che tintinna.', adele: 'Adele ha un piede leggero e uno pesante. Questi sono corti e uguali, e c\'è qualcosa che tintinna.' } },
  { titolo: 'Chi ha bussato?', dice: 'Passi che si allontanano dalla fontana. Vanno piano, per non farsi sentire. Ma nessuno cambia i propri piedi.', gente: G('elia', 'nevio', 'gualtiero', 'adele'), chi: 'adele', p: 'l..P....l..P....l..P....l..P..', no: { elia: 'Elia fa tre passi uguali, e poi si ferma a guardare. Questi vanno a due a due, e uno pesa più dell\'altro. Non è lui.', nevio: 'Il legno di Nevio è un colpo secco. Qui il passo più forte è di cuoio, come l\'altro.', gualtiero: 'Un bambino non pesa così. E Gualtiero, anche di nascosto, saltella.' } },
];
const ascolta = async (C, n) => { const r = await andatura(ANDATURE[n]); (S.flags.andAo ||= [])[n] = r.v; return r.v; };

// ---------------------------------------------------------------- L'inizio
export async function apertura(C) {
  await palco(C, 'risveglio'); C.music('memoria'); await C.fade(0, 1200);
  await D(C, `| Ventitré giorni di febbre. Una mattina la febbre se n'è andata, e si è portata via gli occhi di Celeste.
    | Celeste ha trent'anni. Cuce, canta male, e fra nove giorni avrebbe dovuto sposarsi.
    @wait 500
    adeleAo n| Sei sveglia?
    celesteAo n| No.
    adeleAo n| Hai risposto.
    celesteAo n| È buio. Quando è buio si dorme.
    adeleAo t| ...Sono le dieci del mattino, Celeste.
    @wait 700
    | Adele è la sorella più grande. Vive in questa casa vicino alla torre, con tre finestre, un gradino che si lamenta e un camino che fuma dalla parte sbagliata. Da un mese ci vivono in due.
    adeleAo n| È arrivata un'altra lettera di Elia. La quarta. Te la leggo?
    celesteAo n| Leggi.
    | Un foglio che si apre. Adele si schiarisce la voce, come a scuola.
    adeleAo n| «Cara Celeste. Qui in città c'è tanto lavoro, e il padrone della forgia non mi lascia partire. Ti penso ogni giorno. Mangia. Alzati dal letto. Tuo, Elia.»
    celesteAo f| «Mangia. Alzati dal letto.» Ha scritto proprio così?
    adeleAo n| Proprio così.
    celesteAo n| È diventato romantico.
    @wait 500
    | Adele piega il foglio. Poi i suoi passi vanno verso il fuoco, e la stanza sparisce di nuovo.
    | Quello che fa rumore c'è. Quello che sta zitto, bisogna andarlo a cercare.`);
}

// ---------------------------------------------------------------- I passaggi: dopo ogni momento libero, quello che succede
export const passi = [
  // Dopo la casa: la prima notte
  async C => {
    await palco(C, 'letto'); C.music(null); await C.fade(0, 900);
    await D(C, `adeleAo n| Buonanotte. Se ti serve qualcosa, chiama.
      celesteAo n| Se mi serve qualcosa, sbatto contro.
      | Adele ride poco, e solo col naso. Poi sale. Uno, due. Il terzo gradino si lamenta. Quattro, cinque.
      @wait 900
      | Il pendolo batte le undici. Mezzanotte. L'una.
      | Celeste non dorme. In ventitré giorni si è alzata sei volte, sempre con un braccio di Adele attorno. Oggi si è alzata per la settima. Non ha intenzione di prenderci l'abitudine.
      @wait 700 ; sfx knock ; wait 1200
      celesteAo s| ...
      | Tre colpi alla porta. Piano, tutti uguali.
      | Elia bussava così. Ogni sera, da due anni, prima di dire «è aperto?» a una porta che era sempre aperta.
      celesteAo n| Adele? ...Adele, hanno bussato!
      | Di sopra non risponde nessuno.`);
  },
  // Arrivata alla porta
  async C => {
    await palco(C, 'porta'); await C.fade(0, 500);
    await D(C, `| Il ferro della maniglia è freddo. Celeste lo tiene in mano per un bel po'.
      celesteAo n| È aperto.
      @wait 900
      celesteAo n| ...È sempre stato aperto.
      @sfx door ; wait 600
      | Aria fredda. Un grillo. Nessuno.
      | Fa un passo sulla soglia, e il piede tocca qualcosa che si muove. Si china. È una tazza. Dentro c'è del tè, e scotta ancora.
      @wait 600
      celesteAo s| Elia?
      | Lo dice piano. Poi più forte. Il grillo smette, e dopo un po' ricomincia.
      | Celeste si siede sul gradino e beve il tè fino in fondo. Solo quando ha finito si accorge di una cosa: è fuori. Da sola. È la prima volta.
      @wait 500`); await C.fade(1, 900); await palco(C, 'mattina'); C.music('mattina'); await C.fade(0, 900);
    await D(C, `celesteAo d| Stanotte hanno bussato.
      adeleAo n| Io non ho sentito niente.
      celesteAo n| Tre colpi. E c'era una tazza di tè.
      adeleAo n| Avrai sognato.
      celesteAo n| E la tazza?
      | La tazza è sul tavolo, fra loro due. Per una volta è Adele a restare al buio.
      adeleAo n| ...L'avrò dimenticata fuori io. Vieni, ti faccio vedere la corte. Cioè. Vieni, e basta.`);
  },
  // Dopo la corte: il dottore, la lettera, la seconda notte
  async C => {
    await palco(C, 'visita'); C.music('memoria'); await C.fade(0, 700);
    await D(C, `| Verso sera qualcuno apre il cancello e attraversa la corte. Non saluta. Forse pensa che lei dorma.
      celesteAo n| Aspetti. Non me lo dica.`); const v = await ascolta(C, 0);
    await D(C, `celesteAo ${v === 2 ? 'f' : 'n'}| Buonasera, dottor Anselmo.
      anselmoAo s| ...Buonasera. Come ha fatto?
      celesteAo n| ${v === 2 ? 'La sua borsa ha più cose da dire di lei.' : 'Ci ho messo un po\'. Ma la sua borsa parla.'}
      anselmoAo n| Gli occhi non torneranno. Glielo dico perché nessuno, in questa casa, glielo sta dicendo.
      @wait 800
      celesteAo n| Grazie.
      anselmoAo n| Le orecchie invece non hanno mai avuto così tanto da fare. Le lasci lavorare. E si metta una benda: la luce le darà fastidio lo stesso.
      | Quella sera Adele le annoda una striscia di stoffa morbida dietro la testa. Il nodo le viene al terzo tentativo.
      adeleAo n| Ho carta e penna. Vuoi rispondere a Elia? Tu parli, io scrivo.`);
    const r = await C.choose('Celeste ci pensa. Il pennino aspetta sul foglio.', ['«Scrivi: torna. Anche così.»', '«Scrivi: non aspettarmi.»']); S.flags.dettaAo = r;
    await D(C, r ? `celesteAo n| Scrivi: «Caro Elia. Non ci vedo più, e non passerà. Volevi una moglie che cuce. Non aspettarmi».
      | Il pennino non si muove.
      celesteAo n| Hai scritto?
      adeleAo t| ...Sto scrivendo.
      | E solo allora il pennino comincia. Scrive molto poco.` : `celesteAo n| Scrivi: «Caro Elia. Non ci vedo più, e non passerà. Se torni, torna lo stesso. Ti riconosco dal passo».
      | Il pennino va svelto, poi rallenta. All'ultima frase si ferma.
      celesteAo n| Hai scritto?
      adeleAo t| ...Sì. L'ho scritto.
      | Dal foglio arriva un rumore piccolissimo, come una goccia. Fuori non piove.`);
    await C.fade(1, 700); await palco(C, 'letto'); C.music(null); await C.fade(0, 700);
    await D(C, `| L'una passa. Celeste stavolta aspetta seduta, con le scarpe ai piedi.
      @wait 800 ; sfx knock ; wait 1100
      | Tre colpi. Ma non alla porta. Più lontano, e su un legno diverso.
      celesteAo n| ...Il cancello.`);
  },
  // Arrivata al cancello
  async C => {
    await palco(C, 'cancello'); await C.fade(0, 500);
    await D(C, `| Il legno del cancello è ruvido, umido. Celeste ci appoggia tutte e due le mani, perché le gambe le tremano.
      celesteAo n| Chi è?
      @wait 900
      | Un ramo. Una civetta. Qualcuno che trattiene il fiato, o forse è solo il suo.
      celesteAo n| Se è uno scherzo, stai scherzando con una che non può tirarti niente. Non prenderei la mira.
      @wait 700
      | Sul palo del cancello c'è una tazza. Tè caldo, con il miele. Elia lo prendeva amaro.
      celesteAo n| ...
      | Beve. Poi la mano cerca il filo per tornare indietro, e trova che il filo non finisce più lì. Ieri si fermava al cancello. Adesso continua.
      celesteAo d| Ah. È così che si gioca.`); await C.fade(1, 900); await palco(C, 'mattina'); C.music('mattina'); await C.fade(0, 900);
    await D(C, `celesteAo n| Oggi voglio andare in piazza.
      adeleAo s| In piazza? Ma no. C'è una confusione, con tutte le bancarelle...
      celesteAo n| Hai le bancarelle, il pesco in fiore e quattro lettere. Io ho un filo che ieri era più corto.
      | Adele non risponde. Mette le scodelle una dentro l'altra, con molta attenzione.
      adeleAo n| ...Ti accompagno fino all'angolo. Poi devo andare al lavatoio.`);
  },
  // Dopo la piazza: il litigio, la terza notte
  async C => {
    const sa = vistoAo('avviso'); await palco(C, 'cena'); C.music('triste'); await C.fade(0, 700);
    await D(C, `| A cena Adele parla del mercato. Dice che i Morelli hanno comprato una capra, e che la capra ha mangiato un cappello.
      celesteAo n| Di chi era il cappello?
      adeleAo n| Del... del notaio.
      celesteAo n| In piazza c'era solo la fontana, Adele.
      @wait 900
      | Il cucchiaio di Adele resta a metà strada.
      celesteAo a| Il forno ha le assi. ${sa ? 'Il ponte è chiuso dal nove di marzo, e non passa nemmeno la posta. ' : ''}Quarantuno persone. E tu mi racconti di una *capra*?
      adeleAo a| E che cosa dovevo raccontarti?
      celesteAo a| Quello che vedi!
      adeleAo t| Io non volevo che lo vedessi anche tu.
      @wait 1000
      celesteAo n| Leggimi un'altra volta l'ultima lettera di Elia.
      | Un foglio che si apre. Adele prende fiato.
      adeleAo n| «Cara Celeste. Qui in città c'è tanto lavoro...»
      celesteAo n| Stamattina finiva con «Alzati dal letto». Me la leggi anche quella parte?
      adeleAo n| ...«Alzati dal letto. Tuo, Elia.»
      | Celeste allunga una mano sul tavolo. Adele le dà il foglio. È piegato in quattro, e ha un angolo bruciacchiato.
      | È lo stesso di ieri. È lo stesso di tutte e quattro le volte.
      celesteAo c| Va bene. Buonanotte, Adele.`);
    await C.fade(1, 700); await palco(C, 'letto'); C.music(null); await C.fade(0, 700);
    await D(C, `| Mezzanotte. L'una. Di sopra non si muove niente. Il terzo gradino non si è lamentato: chi conosce una casa sa anche come non svegliarla.
      @wait 700 ; sfx knock ; wait 1200
      | Tre colpi, lontanissimi. Pietra, questa volta. E sotto, il rumore dell'acqua.
      celesteAo n| La fontana.`);
  },
  // Arrivata alla fontana
  async C => {
    await palco(C, 'fontana'); await C.fade(0, 500);
    await D(C, `| Il filo di lana finisce attorno al bordo della fontana, con un fiocco. Celeste ci arriva senza essere caduta nemmeno una volta. Lo nota, e le dà quasi fastidio.
      | Sul bordo c'è la tazza. Non la prende. Resta ferma, e trattiene il fiato.
      | Chi ha bussato è ancora qui. E adesso, piano piano, se ne va.`); await ascolta(C, 1);
    await D(C, `@wait 600
      | Leggera a sinistra. Pesante a destra.
      | Il secchio pieno, da bambine, lo portava sempre Adele. Diceva che a lei l'acqua piaceva.
      celesteAo s| ...
      @wait 1000
      | Celeste apre la bocca per chiamarla. Poi pensa a una donna che ogni notte scende una scala saltando il terzo gradino. Che scalda il tè, disfa la lana, allunga un filo di venti passi. Che bussa come bussava un altro, e corre via.
      | Quella donna la sta insegnando a camminare.
      celesteAo c| ...Buonanotte, Elia.
      | I passi si fermano un istante. Poi riprendono, più in fretta.
      @wait 700
      | Se non è lui a bussare, resta una domanda. È lì da un mese. Celeste l'ha tenuta zitta come si tiene zitto un bambino in chiesa.`);
    await C.fade(1, 1100); await palco(C, 'letto'); C.music(null); await C.fade(0, 900);
    await D(C, `| Il giorno dopo non fa domande. Adele nemmeno. Mangiano la minestra e parlano della minestra.
      | Poi viene notte, e Celeste è già vicino alla porta, con lo scialle.
      @wait 800 ; sfx knock ; wait 1300
      | Tre colpi, sul legno. Sotto passa il fiume.
      celesteAo d| Il ponte.`);
  },
  // Oltre il ponte
  async C => {
    await palco(C, 'mezzo'); C.music(null); await C.fade(0, 500);
    await D(C, `| Il filo finisce a metà del ponte, su un chiodo. Lì c'è la tazza. È lì che doveva fermarsi, stanotte.
      | Celeste tocca il chiodo. Tocca la tazza. E va avanti.
      @walk celesteAo 30 10.6 40 ; wait 400
      | Dietro di lei qualcuno fa un passo, e si ferma. Leggera a sinistra. Non può chiamarla. Se la chiama, è Adele.
      celesteAo n| Lo so che il filo finisce. Ma il ponte no.
      @walk celesteAo 32.4 10.6 40 ; wait 700
      adeleAo t| ...Celeste. Torna indietro. *Ti prego.*`);
    await C.fade(1, 900); await palco(C, 'elia'); C.music('triste'); await C.fade(0, 1100);
    await D(C, `| Di là dal ponte l'erba è alta, e il terreno è morbido in un modo sbagliato. Celeste lo sente sotto le scarpe. Un tratto. Poi un altro, uguale. Poi un altro.
      | Le mani trovano dei paletti. Ne tocca uno, e non c'è niente. Ne tocca un altro. Il settimo ha qualcosa appeso, e lei capisce che cos'è prima ancora di capirlo.
      @wait 900
      | Un medaglione di ferro. Nove tacche sul bordo. Il lavoro è fatto bene.
      | Sotto, sul legno, qualcuno ha inciso delle lettere fonde, perché si potessero leggere con le dita. E, L, I, A.
      @wait 1400
      adeleAo t| È venuto da noi la prima sera della tua febbre. Non lo volevo far entrare. Lui ha bussato tre volte, e poi ha detto: «È aperto?»
      adeleAo t| È rimasto con te undici notti. Il giorno che la febbre è salita a lui, tu dormivi.
      @wait 800
      celesteAo n| Quando?
      adeleAo n| Il nove di marzo.
      celesteAo c| ...Il giorno che hanno chiuso il ponte.
      | Il medaglione doveva essere per il matrimonio. Lui ci aveva fatto una tacca per ogni giorno che mancava. Era arrivato a nove, e poi non ne ha più avuto il tempo.
      @wait 700
      | Ai piedi del paletto, sotto un sasso, c'è un foglio. È piegato in quattro. Adele non l'ha buttato. L'ha *consegnato*.`);
    await D(C, detta() ? `adeleAo t| «Non aspettarmi», mi hai detto. Io ho pensato: non glielo posso scrivere. Allora ho scritto solo: «Cara Celeste ti saluta».
      celesteAo t| ...Hai fatto bene.
      adeleAo t| Ho fatto quasi tutto male.` : `adeleAo t| «Se torni, torna lo stesso. Ti riconosco dal passo.» L'ho scritto tutto. Poi non sapevo dove portarla.
      celesteAo t| Qui va bene.
      adeleAo t| Gliel'ho anche letta. Mi sono sentita una stupida.`);
    await D(C, `| Restano lì finché gli uccelli non cominciano. È Celeste a dirlo, perché è la prima a sentirli.
      celesteAo n| Perché bussavi?
      adeleAo n| Perché non ti alzavi. Ti ho portato il brodo, il dottore, il prete. Niente. Poi una notte ha sbattuto un'imposta, tre volte. E tu ti sei messa *seduta*.
      @wait 900
      adeleAo c| Non ti eri mai messa seduta per me.
      @wait 900`);
    await C.fade(1, 1300);
  },
];

// ---------------------------------------------------------------- L'ultima sera e i tre finali
export async function ultima(C) {
  await palco(C, 'attesa'); C.music(null); await C.fade(0, 900);
  await D(C, `| Celeste ha messo la sedia accanto alla porta. Il pendolo batte mezzanotte, poi l'una.
    | Oggi non ne hanno parlato. Adele ha detto che andava a dormire, e Celeste ha detto «lo so».
    | Adesso, dall'altra parte del legno, c'è qualcuno. Si sente il fiato. La mano è già alzata, e non sa se bussare ancora.
    @wait 900`);
  const r = await C.choose('Fra Celeste e sua sorella ci sono due dita di porta.', ['Bussare tu, da dentro. Tre colpi.', 'Aprire, e dirle tutto.', 'Lasciarla bussare, e aprire come ogni sera.']); S.flags.finAo = r;
  await [tre, tutto, come][r](C); healAll(); S.obj = ''; S.flags.finita = 1; chiudi('orecchio', r); C.save(); await C.theEnd();
}
async function tre(C) {
  await D(C, `| Celeste alza la mano, e trova il legno al primo colpo.
    @sfx knock ; wait 1500
    | Dall'altra parte il fiato si ferma.
    @wait 1200 ; sfx knock ; wait 900
    | Tre colpi. Piano, tutti uguali. Non sono quelli di Elia: uno pesa un po' di più.
    celesteAo f| È aperto?
    adeleAo t| ...È sempre aperto.`); C.music('speranza');
  await luce(C, `| Non ne parlano mai più. Non ce n'è bisogno. Quando una delle due non riesce ad alzarsi, l'altra bussa tre volte da qualche parte: su un muro, su una pentola, sul fondo di una barca. E quella si alza.
    | Vanno avanti così per trentun anni.
    | Poi una notte, nella casa vicino alla torre, bussa soltanto Celeste. Aspetta fino al mattino. E allora prende le due tazze, attraversa il ponte, e va a stare di là.`);
}
async function tutto(C) {
  await D(C, `@sfx door ; wait 700
    celesteAo n| Hai gli stivali sporchi.
    @wait 700
    adeleAo t| ...Da quando lo sai?
    celesteAo n| Dalla fontana. Sei leggera a sinistra e pesante a destra. È colpa del secchio.
    adeleAo t| Credevo che se smettevo di bussare, tu smettevi di alzarti.
    celesteAo a| E io credevo che fosse *vivo*, Adele. Per quattro giorni. Me l'hai ridato, e poi me l'hai ripreso.
    @wait 1000
    adeleAo c| Lo so.
    celesteAo t| Non farlo mai più.
    @wait 600
    celesteAo n| ...Il tè, invece, puoi continuare.`); C.music('speranza');
  await luce(C, `| A maggio il ponte riapre. Celeste chiede la casa di Elia, quella di là, con una finestra sola. Tanto, dice, una basta e avanza.
    | Adele stacca il filo. Lo arrotola tutto, dal ponte alla porta, e glielo porta in un cestino con due ferri. Celeste impara a lavorare a maglia in un inverno. La prima cosa che le viene bene è una gonna.
    | Ogni sera, per trentun anni, qualcuno passa il ponte con gli stivali sporchi. Il tè è già per due.`);
}
async function come(C) {
  await D(C, `| Celeste non si muove. Aspetta, con le mani in grembo.
    @wait 1300 ; sfx knock ; wait 1200
    | Tre colpi. Lei conta fino a cinque, come fa chi arriva da lontano. Poi apre.
    @sfx door ; wait 700
    celesteAo f| Buonasera! Chi è?
    @wait 1300
    | Adele, con una tazza in mano e gli stivali pieni di fango, la guarda. Sua sorella sa benissimo chi è. E glielo sta chiedendo come se non lo sapesse.
    adeleAo t| ...Sono io.
    celesteAo f| Adele! Che sorpresa. Entra, che fuori si gela.`); C.music('speranza');
  await luce(C, `| Diventa un'abitudine. Celeste sente arrivare la gente da in fondo alla strada, e sa chi è, che umore ha e che cosa porta in tasca. E ogni volta dice «buongiorno» come se fosse una sorpresa.
    adeleAo n| Ma perché fai così? Lo sapevi che ero io.
    celesteAo n| Perché tu, quando apro, cambi passo.
    | Adele non lo capisce per molti anni. Poi una sera torna a casa stanca, e dietro la porta qualcuno è contento di vederla. E allora sì.`);
}
// L'unica volta in cui si vede: il buio si apre, e c'è tutto quello che non faceva rumore
async function luce(C, testo) {
  await C.fade(1, 1300); await palco(C, 'luce'); await C.fade(0, 200); vista(0, 5000); await C.wait(1800);
  await D(C, `| Celeste non l'ha mai saputo, e nessuno ha mai avuto il cuore di dirglielo. Ma quella mattina, dalla torre, si vedeva.
    @cam 20 10 3600
    | Un filo rosso. Partiva da una porta, passava un cancello, faceva due volte il giro di una fontana e arrivava a metà di un ponte.
    | Si vedeva da lontano. Era l'unica cosa rossa di tutto il paese.
    @wait 1200`);
  await C.fade(1, 1300); await palco(C, 'dopo' + (S.flags.finAo === 1 ? 'Ponte' : '')); await C.fade(0, 900); await D(C, testo);
  await C.fade(1, 1200); vista(1, 0); await palco(C, 'vecchia'); await C.fade(0, 1200);
  await D(C, `| Cinquant'anni dopo, dall'altra parte del ponte, una vecchia sta seduta al sole con gli occhi bendati. In tasca ha un medaglione. Dopo le nove tacche di Elia ne ha fatte altre, sempre a gruppi di nove. Una per ogni giorno in cui ha sperato in qualcosa.
    | Qualcuno sale dalla strada. Non è di qui.
    @wait 1200 ; sfx passo ; wait 420 ; sfx passo ; wait 760 ; sfx passo ; wait 420 ; sfx passo ; wait 900
    celeste s| ...
    | Leggero a destra. Pesante a sinistra.
    @wait 900
    celeste c| Il contrario.
    celeste f| Ha gli stivali sporchi anche lui.`);
  await C.fade(1, 1500); await C.narr(`«${storia('orecchio').fini[S.flags.finAo]}»`);
}
