// Il torneo delle lame spuntate: dialoghi, tifo e conseguenze. ATTENZIONE: contiene tutta la trama di questa storia.
// Posizioni, inneschi e abitanti stanno in scene15.js. Formato delle battute: vedi story.js.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { torneo as bis } from './bis.js';

export const PALCHI15 = {};
const palco = (C, id) => PALCHI15[id](C);
export const NOMI15 = { bruna: 'Bruna', osvaldo: 'Osvaldo', dodo: 'Dodo', alaricoJ: 'Alarico', galeazzoJ: 'Conte Galeazzo', nardoJ: 'Nardo', ippolitaJ: 'Gonfaloniera Ippolita', banditoreJ: 'Fulgenzio, banditore', mutaJ: 'Compagnia del Silenzio', gesuaJ: 'Gesualda', tagliolaJ: 'Fratello Tagliola', guardiaJ: 'Guardia del Conte', neroJ: 'Il Campione Nero' };
// Il tifo: quanta gente, sugli spalti, ha cominciato a gridare per loro. Serve alla fine
export const TIFO = { nome: ['Un nome', 'Un nome gridato male è comunque un nome. Fulgenzio lo ha imparato a memoria.'], spada: ['Una spada di legno', 'Un bambino con la spada più liscia di Montelama. Lo ha detto a tutta la scuola.'], minestra: ['Tre scodelle', 'Una minestra portata a chi non parla. A quanto pare, dopo, hanno parlato.'], inchino: ['Un inchino', 'Hanno salutato i posti in piedi, prima di quelli coi cuscini.'], mano: ['Una mano', 'Hanno rialzato chi avevano appena buttato giù.'], no: ['Un no', 'Detto ad alta voce, davanti alla gente. Ne parlano ancora ai banchi del pesce.'] };
export const tifa = k => !!S.flags.tifo?.[k], tifo = () => Object.keys(S.flags.tifo || {}).length, BASTA = 4;
export const applausi = k => { if (tifa(k)) return; (S.flags.tifo ||= {})[k] = 1; ui.toast('Qualcuno, sugli spalti, comincia a tifare per voi'); };
const vinto = r => r !== 'lose';

// ================================================================ 1. L'iscrizione
export async function iscrizione(C) {
  await C.card('Il torneo delle lame spuntate', 'Montelama, il giorno del Gran Torneo', 3800); await palco(C, 'banco'); C.music('festa'); await C.fade(0, 1200);
  await D(C, `| Al Gran Torneo di Montelama si combatte con le lame spuntate. È la regola più antica: vincere sì, ammazzare no.
    | Per spuntare le lame serve un'arrotina. Per questo Bruna è qui, con una mola sulle spalle e una fila di quaranta persone davanti.
    banditoreJ n| Avanti il prossimo! Nome?
    bruna n| Bruna Tacchi.
    banditoreJ n| Mestiere?
    bruna n| Lame.
    banditoreJ n| Quanti siete?
    bruna n| Da sola. Cioè, siamo in tre, contando la mola e il mulo.
    banditoreJ r| «Squadra di tre.» Ottimo! Timbro, timbro, firma. In bocca al lupo!
    | Le mette in mano una fascia numerata. Trentadue. Bruna la guarda. La gira. Dietro non c'è scritto «servizio».
    bruna s| Aspetti. Questa è la fila dei concorrenti.
    banditoreJ n| Certo.
    bruna s| Io sono venuta per *affilare*.
    banditoreJ n| Signorina, per ritirarsi c'è una penale. Duecento corone.
    bruna n| Ne ho nove.
    banditoreJ f| Allora il primo incontro è a mezzogiorno. Le mancano due compagni. Il mulo, ho controllato, non è ammesso.
    @wait 400
    | Due file più in là un uomo pieno di anelli ha seguito tutta la scena. Fa un segno a Fulgenzio. Un segno piccolo, contento, come di chi trova una moneta per terra.
    galeazzoJ g| Una squadra così ci serviva proprio. Qualcuno deve pur perdere per primo.`);
  C.obj('Trova due compagni prima di mezzogiorno'); set('iscritta');
}
export async function osvaldo(C) {
  await D(C, `| Un uomo coi baffi grigi dorme seduto su un barile. Ha addosso una giacca da campione. È di vent'anni fa, e tira sui bottoni.
    bruna n| Scusi. Lei combatte?
    osvaldo n| Undici volte. Undici tornei. Eliminato al primo turno in tutti e undici.
    bruna n| E perché torna?
    osvaldo n| Al primo turno danno il pranzo.
    | Si alza. Con un piede solo fa saltare la lancia da terra, la prende al volo, la fa girare due volte. Poi si accorge di quello che ha fatto, e la lascia cadere apposta.
    bruna s| Ma lei è bravo!
    osvaldo t| No. Ero bravo. È molto peggio. Hai una squadra?
    bruna n| Ho un numero.
    osvaldo f| Io sono Osvaldo. Se perdiamo in fretta, c'è lo sformato.`);
  await C.join('osvaldo', S.roster.bruna.lv); if (S.roster.dodo) squadra(C);
}
export async function dodo(C) {
  await D(C, `| Dietro il banco dei formaggi c'è qualcuno di enorme che cerca di sembrare un banco dei formaggi.
    bruna n| Ti vedo.
    dodo s| ...Quanto?
    bruna n| Tutto.
    dodo t| C'è troppa gente. Io ho le pecore. Le pecore stanno zitte. Ero venuto a vendere le caciotte, poi si sono messi a gridare, e io mi sono seduto.
    bruna n| Quanto tempo fa?
    dodo n| Ieri.
    | Un carro di botti si stacca e scende dritto verso la piazza. Gridano tutti. Dodo allunga un braccio, lo ferma, controlla che le botti stiano bene, lo rimette a posto.
    @sfx smash ; shake .4
    dodo n| Scusate.
    @wait 500
    bruna d| Ti andrebbe di combattere in un torneo?
    dodo s| Davanti alla gente?
    bruna n| Puoi tenere gli occhi chiusi.
    | Dodo ci pensa. Si vede che ci pensa: muove le labbra. Sta contando delle pecore.
    dodo n| Va bene. Ma non voglio fare male a nessuno.
    bruna f| Tranquillo. Siamo qui per perdere.`);
  await C.join('dodo', S.roster.bruna.lv); if (S.roster.osvaldo) squadra(C);
}
const squadra = C => { set('squadra'); C.obj('Entrate nell\'arena per il primo incontro'); };

// ================================================================ 2. Primo turno
export async function primo(C) {
  await palco(C, 'arena1'); C.music('festa'); await C.fade(0, 900);
  await D(C, `banditoreJ r| SIGNORE E SIGNORI! Alla mia destra, tre volte semifinalisti, tre volte squalificati: I FRATELLI TAGLIOLA!
    | Un boato. I fratelli Tagliola salutano. Uno saluta con la mano di qualcun altro.
    banditoreJ n| E alla mia sinistra... ehm. Numero trentadue. Un'arrotina, un signore del pranzo e un... quello è un concorrente, o è l'arredamento?
    | Ridono tutti. Diecimila persone, e la risata arriva a ondate, come il mare quando ce l'ha con te.
    dodo c| Quarantuno. Quarantadue. Quarantatré.
    tagliolaJ g| Guardate che spade! Le lame spuntate!
    | La battuta gira per gli spalti. Al secondo giro è già un nome.`);
  const r = await C.choose('Prima di cominciare si saluta il pubblico.', ['Inchino alla tribuna d\'onore', 'Inchino ai posti in piedi', 'Nessun inchino']);
  if (r === 1) { applausi('inchino'); await D(C, `| Bruna si gira dalla parte sbagliata. In cima, dove non ci sono sedili e neanche ombra, qualcuno si zittisce per la sorpresa.\nosvaldo n| Lassù non salutava nessuno da vent'anni.\nbruna n| Mia madre dice che si saluta prima chi sta scomodo.`); }
  else await D(C, r ? `osvaldo n| Niente inchino?\nbruna n| Mi si vede la toppa.` : `| La tribuna d'onore non risponde all'inchino. Sta mangiando.`);
  await D(C, `osvaldo n| Ascoltate. Quello a destra bara col piede. Quello in mezzo bara con la sabbia. Il terzo è onesto, ma si vergogna.
    bruna s| Come fa a saperlo?
    osvaldo n| Undici tornei. Dal pranzo si vede benissimo.`);
  await C.battle('tagJ'); C.music('vittoria');
  await D(C, `| Silenzio. Poi, dall'alto, un applauso solo. Poi un altro.
    banditoreJ s| Vince... un momento, controllo... vince il NUMERO TRENTADUE!
    osvaldo t| Ma no. No, no. Lo sformato.
    dodo s| Ho aperto gli occhi. È finita?
    bruna r| Abbiamo VINTO!
    dodo t| ...Quello lì per terra non sembra contento.`);
  const m = await C.choose('Un fratello Tagliola è seduto nella polvere e cerca un dente.', ['Dargli una mano', 'Godersi l\'applauso']);
  if (m === 0) { applausi('mano'); await D(C, `| Dodo arriva prima di Bruna. Lo tira su con due dita, come si raccoglie un gattino, e gli rimette in mano il dente.\ntagliolaJ s| ...Era finto. Però grazie.\n| Sugli spalti qualcuno fa «oh». È un suono piccolo. Si sente molto bene.`); }
  else await D(C, `| Dura poco. Gli applausi, come le caldarroste, vanno presi subito.`);
  await sera(C);
}
async function sera(C) {
  await palco(C, 'fuoco'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| La sera, al campo delle tende, i vincitori hanno diritto a un fuoco. Osvaldo guarda il suo piatto come si guarda un ex.
    osvaldo n| Ai vincitori danno la zuppa. Lo sformato è solo per chi perde.
    dodo f| Ho una caciotta.
    | La dividono in tre. Osvaldo mastica piano.
    bruna n| Osvaldo. Lei sapeva dove sarebbe andato ogni colpo.
    osvaldo n| Fortuna.
    bruna n| Io sento le lame. Quando una lama è buona, a batterla con l'unghia canta. Mio padre mi ha insegnato a riconoscerle a occhi chiusi. Lei canta, Osvaldo.
    @wait 500
    osvaldo t| Dov'è, tuo padre?
    bruna n| È partito sei anni fa. Per un lavoro. Ha detto: una settimana.
    | Il fuoco fa il suo mestiere. Per un po' nessuno aggiunge legna.
    dodo n| Le pecore, quando si perdono, tornano dove hanno sentito una campanella.
    bruna n| E se non c'è la campanella?
    dodo n| Allora qualcuno deve andare a cercarle gridando. A me non piace. Però lo faccio.`);
  set('sera1'); C.obj('Girate per il campo. Quando siete pronti, riposate alla vostra tenda');
}

// ================================================================ Cose piccole, al campo
export async function spada(C) {
  await D(C, `bimbo n| Tu sei quella delle lame spuntate?
    bruna n| Purtroppo.
    bimbo n| La mia ha le schegge. Mamma dice che me la butta.
    | È un pezzo di staccionata con un manico di spago. Bruna la prende in mano. La guarda contro luce, come una cosa seria.
    @sfx slash
    bruna n| Bilanciata male, legno buono. Dammi un minuto.
    | Passa la pietra. Una volta, due, tutto il filo, tutta la punta. Quando gliela ridà è liscia come un sasso di fiume.
    bruna f| Ecco. Spuntata a regola d'arte.
    bimbo r| È BELLISSIMA! Domani tifo per te! E anche la mia scuola! Siamo in dodici!`); applausi('spada');
}
export async function nome(C) {
  await D(C, `banditoreJ t| Trentadue! Proprio voi! Io non posso annunciare un numero. Un numero non si grida. Datemi un nome, vi supplico.`);
  const r = await C.choose('Come si chiama la squadra?', ['Le Lame Spuntate', 'La Mola e il Mulo', 'Lo Sformato']);
  S.flags.nomeJ = r; applausi('nome');
  await D(C, [`bruna d| Ci ridono sopra? Bene. Allora è nostro.\nbanditoreJ r| LE LAME SPUNTATEEE! Senti come riempie la bocca!`, `bruna n| Lui non l'hanno fatto entrare. Almeno il nome.\nbanditoreJ n| «E il Mulo.» C'è della poesia. Poca, ma c'è.`, `osvaldo f| Per favore.\nbanditoreJ n| Io... sì. Ho gridato di peggio. Una volta avevamo «I Tre Quattro».`][r]);
}
export const SQUADRA = () => ['Le Lame Spuntate', 'La Mola e il Mulo', 'Lo Sformato'][S.flags.nomeJ ?? 0];
export async function minestra(C) {
  await D(C, `| Tre figure in rosso, incappucciate, con una maschera bianca. La Compagnia del Silenzio. Non hanno ancora detto una parola, e hanno vinto in quaranta secondi.
    dodo n| Non hanno acceso il fuoco.
    bruna n| Forse non sentono freddo. Forse sono spettri.
    dodo n| Hanno le mani blu.`);
  const r = await C.choose('Avete ancora mezza pentola di zuppa.', ['Portargliela', 'Lasciar perdere: domani potreste averle contro']);
  if (r) return D(C, `| Le tre maschere guardano la pentola che si allontana. Una, forse, sospira.`);
  applausi('minestra'); await D(C, `| Dodo posa tre scodelle per terra, a due passi, come si fa con i gatti. Poi si gira dall'altra parte.\n| Si sente un cucchiaio. Poi tre. Poi una voce sottilissima, da dentro una maschera.\nmutaJ n| ...Manca il sale.\n@emote bruna !\nbruna s| Hanno parlato!\nmutaJ s| No.`);
}

// ================================================================ 3. I quarti: la Compagnia del Silenzio
export async function quarti(C) {
  await palco(C, 'arena2'); C.music('teatro'); await C.fade(0, 900);
  await D(C, `banditoreJ r| QUARTI DI FINALE! Di qua, nessuno sa chi siano e hanno chiesto di non saperlo: LA COMPAGNIA DEL SILENZIO!
    banditoreJ r| E di là, ieri non li conosceva nessuno, oggi li conoscono in ventisette: ${['LE LAME SPUNTATE', 'LA MOLA E IL MULO', 'LO SFORMATO'][S.flags.nomeJ ?? 0]}!
    | Ai quarti si combatte uno contro uno. Tre incontri. Chi ne vince due passa.
    osvaldo n| Comincio io.
    | Osvaldo saluta, entra, e in nove secondi è seduto per terra con aria ammirata.
    osvaldo s| Mi ha preso per un orecchio.
    dodo d| Vado io. Tengo gli occhi aperti.
    | Dodo e la sua avversaria si guardano. Lui le fa cenno di passare prima. Lei fa cenno di no, prego, prima lei. Vanno avanti sei minuti. Alla fine lei inciampa nel mantello, lui la prende al volo, e l'arbitro, commosso, gli dà il punto.
    bruna n| Uno a uno.
    | La terza maschera si fa avanti. Non dice niente. Muove solo le mani.`); await bis(C);
  const r = await C.duel('mutaJ'); C.music('ninna');
  await D(C, vinto(r) ? `| L'ultima finta. La maschera bianca vola via, rotola sulla sabbia, si ferma.` : `| Bruna finisce lunga sulla sabbia. Ma cadendo ha agganciato un laccio, e la maschera bianca viene via con lei. L'arbitro guarda il regolamento: chi perde la maschera, perde.`);
  await D(C, `@wait 500
    | Sotto c'è una signora di settantasei anni.
    gesuaJ n| Uffa.
    banditoreJ s| Ma... ma è una NONNA!
    gesuaJ n| Tre nonne. Quelle sono Pinuccia e Amabile. Rimettiti composto, giovanotto, hai la giacca storta.
    | Anche le altre due si tolgono la maschera. Nell'arena, diecimila persone controllano di avere la giacca dritta.
    bruna s| Perché non parlavate?
    gesuaJ n| Perché se parliamo si capisce che siamo tre nonne, e nessuno ci mena sul serio. È umiliante. Al paese ci chiudono la scuola. Con il premio la tenevamo aperta. Io ho insegnato a leggere a tutti, là. Anche alle capre.
    dodo t| Abbiamo battuto le nonne.
    gesuaJ f| Per un orecchio e un laccio, ciccio. Adesso vincetelo voi, questo torneo. E tu, ragazza.
    @passo gesuaJ bruna 2
    gesuaJ n| Hai buone orecchie, si vede. Allora ascoltale, le spade degli altri. Stamattina, nell'armeria, ce n'era una che cantava. Le lame spuntate non cantano.`);
  set('quarti'); C.obj('Una lama che canta. Andate a sentire nell\'armeria');
}

// ================================================================ 4. L'armeria, e quello che c'è sotto
export async function armeria(C) {
  await palco(C, 'armeria'); C.music('memoria'); await C.fade(0, 700);
  await D(C, `| Sessanta spade alle pareti, tutte uguali, tutte spuntate. Bruna passa in fila e le batte con l'unghia. Toc. Toc. Toc.
    osvaldo n| Che cosa cerchi?
    bruna n| Ssst.
    | Toc. Toc. Tin.
    @wait 700
    | Bruna resta con il dito a mezz'aria.
    bruna s| Questa è affilata. L'hanno solo sporcata di gesso, perché non si veda.
    osvaldo t| Con una lama così, nell'arena, qualcuno muore.
    bruna t| Non è questo.
    @wait 500
    | La batte di nuovo. Tiene l'orecchio vicinissimo.
    bruna t| Ogni arrotino ha la sua mano. È come la scrittura. Uno tira lungo, uno preme in punta. Questa finisce con un colpetto indietro, leggero, come quando si chiude una porta senza svegliare nessuno.
    bruna t| L'ha affilata mio padre.
    | Dodo sposta lo scaffale. Non perché glielo abbiano chiesto: stava in mezzo tra Bruna e un'aria fredda che saliva dal pavimento.
    dodo n| Qui sotto c'è una scala.`);
  set('botolaJ'); C.obj('Scendete sotto l\'arena');
}
export async function padre(C) {
  await palco(C, 'padre'); C.music('triste'); await C.fade(0, 800);
  await D(C, `| In fondo c'è una luce, e il rumore di una mola. Un uomo è chino sul lavoro. Ha i capelli grigi. Quando è partito li aveva neri.
    | Bruna non dice niente. Batte due colpi con l'unghia sullo stipite. Tin, tin.
    | La mola rallenta. Si ferma.
    nardoJ s| ...Bruna?
    bruna t| Hai detto una settimana.
    @wait 900
    nardoJ t| Sei cresciuta.
    bruna a| È quello che succede in SEI ANNI!
    @wait 500
    nardoJ t| Ho un debito col Conte. Una scommessa. Vent'anni fa, tu non eri ancora nata. C'era un ragazzo, in finale. Il più bravo che si fosse mai visto. Ho scommesso la casa, la bottega, tutto. Non poteva perdere.
    nardoJ t| Ha perso. Ho pagato per quattordici anni di nascosto. Poi il Conte mi ha detto: quello che manca me lo dai in lavoro.
    | Dietro Bruna si sente un rumore di metallo. Osvaldo ha lasciato cadere la lancia.
    osvaldo t| ...In che anno?
    nardoJ n| L'anno della grandine.
    | Osvaldo raccoglie la lancia. Ci mette molto. Poi esce nel corridoio, e resta lì con la faccia contro il muro.
    bruna n| Vieni via. Adesso.
    nardoJ t| Se scappo si riprende la bottega, e tua madre ci dorme sopra. Ascoltami: ne ho affilate quattro. Tre per la squadra del Conte, le Lame di Corte. Domani, in semifinale, è contro di voi.
    dodo s| E la quarta?
    nardoJ t| Non lo so. Me l'ha chiesta ieri. Diversa. Leggera, da ragazza.
    | Passi, sopra. Tanti.
    nardoJ d| Via. Bruna. Quelle tre lame... le ho fatte io. Una lama che non mi piace so farla in modo che duri *poco*. Al terzo colpo dato di piatto, si spezza. Hai capito? Di piatto.
    bruna t| Torno a prenderti.
    nardoJ f| Lo so. Hai bussato.`);
  set('padreJ'); C.obj('Tornate su, al campo');
}

// ================================================================ 5. L'offerta, la semifinale
export async function offerta(C) {
  await palco(C, 'offerta'); C.music('lama'); await C.fade(0, 800);
  await D(C, `| All'uscita c'è il Conte Galeazzo, con due guardie e un sacchetto.
    galeazzoJ f| La piccola arrotina! E il gigante. E... oh. Osvaldo. Sempre in giacca.
    osvaldo t| Conte.
    galeazzoJ n| Mi siete costati, sapete? Dovevate perdere il primo giorno. Vi davano trenta a uno. Adesso la gente ha cominciato a puntare su di voi. Gente povera, poi. Due monete alla volta. È una noia da contare.
    | Posa il sacchetto. Fa il rumore di un inverno intero.
    galeazzoJ g| Mille corone. Domani inciampate. È facile. Chiedete al vostro amico come si fa.
    @wait 800
    bruna s| Osvaldo?
    osvaldo c| ...`);
  const r = await C.choose('Mille corone per inciampare.', ['Rifiutare a voce alta, che sentano tutti', 'Rifiutare piano', 'Chiedere invece la libertà di Nardo']);
  if (r === 0) { applausi('no'); await D(C, `bruna a| NO, SIGNOR CONTE! NON CI FACCIAMO PAGARE PER PERDERE!\n| Le tende si aprono una dopo l'altra. Facce, lanterne, cuffie da notte.\nbruna d| PERDIAMO GRATIS, NOI!\n| Una risata, dal buio. Ma è diversa da quella del primo giorno. Quella era addosso. Questa è accanto.\ngaleazzoJ a| ...Come preferite.`); }
  else await D(C, r === 1 ? `bruna n| No.\ngaleazzoJ n| Non ho sentito.\nbruna d| Ha sentito.` : `galeazzoJ r| Nardo? Quel vecchio vale molto più di voi. Le sue lame sono così pulite che non se ne accorge nessuno. Fino a dopo.\nbruna a| Lo ha detto davanti a tre persone.\ngaleazzoJ g| Davanti a un'arrotina, un pastore e un venduto. Chi vi crede?`);
  await D(C, `| Il Conte se ne va. Il sacchetto no: lo riprende una guardia, molto in fretta.
    @wait 500
    dodo n| Che cosa voleva dire, «chiedete al vostro amico»?
    osvaldo t| Il ragazzo della finale. L'anno della grandine.
    osvaldo t| Ero io. Mio fratello stava male, il medico costava ottocento corone. Il Conte ne offrì mille. Inciampai. Sono stato bravissimo anche in quello: nessuno se n'è mai accorto.
    @wait 600
    osvaldo t| Mio fratello guarì. Non mi ha più parlato: lo aveva capito. Poi, undici anni fa, ho cominciato a tornare e a perdere subito. Pensavo di farmi del male da solo. Invece c'era una casa, e una bambina che doveva ancora nascere.
    | Bruna lo guarda. Le tremano le mani. Prende la pietra dalla cintura, si siede, e comincia a passarla sulla punta della lancia di lui. Avanti, indietro.
    bruna t| Sono arrabbiatissima.
    osvaldo t| Sì.
    bruna t| Ma domani questa deve essere spuntata bene. Sta' fermo.`);
  set('offertaJ'); C.obj('Riposate alla tenda. Domani c\'è la semifinale');
}
export async function semifinale(C) {
  await palco(C, 'arena3'); C.music('guerra'); await C.fade(0, 900);
  await D(C, `banditoreJ r| SEMIFINALE! Per il Conte Galeazzo, imbattute da sei anni: LE LAME DI CORTE! E contro di loro, date da trenta a uno, anzi no, da dodici, anzi scusate, la gente continua a puntare...
    | Le tre lame, al sole, sono bianche di gesso. Tranne un filo sottilissimo, lungo il bordo.
    bruna d| Ricordate. Di piatto. Al terzo colpo si rompono.
    osvaldo n| E se tuo padre ha sbagliato?
    bruna n| Non ha mai sbagliato una lama. Solo i conti.
    dodo d| Io sto davanti.
    osvaldo s| Dodo, quelle tagliano.
    dodo d| Lo so. Per questo sto davanti io.`);
  await C.battle('corteJ'); C.music('speranza');
  await D(C, `@sfx smash
    | L'ultima lama si spezza con un suono pulito, quasi gentile. La punta si pianta nella sabbia, e ci entra come nel burro.
    | Dagli spalti l'hanno vista tutti. Le lame spuntate non entrano così nella sabbia.
    banditoreJ s| Quella... quella lama era *affilata*?
    galeazzoJ n| Un errore dell'armeria. Punirò qualcuno. Applaudite.
    | Non applaude nessuno. Poi, in cima, dai posti senza sedili, una voce da bambino.
    bimbo r| ${['LA-ME SPUN-TA-TE! LA-ME SPUN-TA-TE!', 'MO-LA E MU-LO! MO-LA E MU-LO!', 'SFOR-MA-TO! SFOR-MA-TO!'][S.flags.nomeJ ?? 0]}
    dodo s| Bruna. Stanno gridando, e io non sto contando le pecore.`);
  await vigilia(C);
}
async function vigilia(C) {
  await palco(C, 'vigilia'); C.music('legame'); await C.fade(0, 900);
  await D(C, `| La sera prima della finale il campo delle tende è quasi vuoto. Chi perde torna a casa. Restano due fuochi.
    | All'altro è seduto un ragazzo con i capelli d'argento. Lo conoscono tutti: Alarico Valdimonte, sei finali, sei vittorie. Sta cercando di accendere la legna bagnata.
    alaricoJ n| Non ridete. Di solito lo fa qualcuno al posto mio.
    dodo n| Devi metterci la paglia sotto.
    alaricoJ n| ...Ah.
    | Si accende. Alarico lo guarda come se avesse vinto qualcosa. Forse è così.
    alaricoJ n| Vi ho visti, oggi. Io in sei anni non ho mai sentito gridare il mio nome in quel modo. Il mio lo gridano bene. Il vostro lo gridano *contenti*.
    osvaldo n| Domani vinci tu, ragazzo.
    alaricoJ t| È quello che mi chiedo. L'anno scorso il mio avversario è inciampato. Quello prima, anche. Comincio a pensare di non aver mai vinto niente. Domani, davanti alla Gonfaloniera, chiederò che si aprano i registri delle scommesse. Se vinco. A chi vince non si può dire di no.`);
  const r = await C.choose('La quarta lama. «Leggera, da ragazza.»', ['Dirgli tutto', 'Dirgli solo di stare attento']); set('dettoJ', r === 0);
  await D(C, r === 0 ? `bruna n| Qualcuno ti vuole morto. C'è una quarta lama affilata, e non sappiamo dov'è.\nalaricoJ s| Una quarta...\n| Guarda le sue mani. Non trema. Poi trema un po'.\nalaricoJ n| Se domani mi ritiro, i registri restano chiusi.\nbruna n| Se domani non ti ritiri, forse resti chiuso tu.\nalaricoJ f| Allora facciamo così: combattiamo davvero. E ascoltiamo tutti e due.` : `bruna n| Domani guarda le lame, non le persone.\nalaricoJ n| È un consiglio strano.\nbruna n| Sono un'arrotina. Ho solo quelli.`);
  await D(C, `alaricoJ n| Una cosa sola. Non inciampate. Vi prego. Per una volta.
    osvaldo t| Hai la mia parola, ragazzo.
    @wait 400
    osvaldo n| So che non vale molto. Sto cercando di rimetterle il filo.`);
  set('vigiliaJ'); C.obj('Riposate alla tenda. Domani c\'è la finale');
}

// ================================================================ 6. La finale
export async function finale(C) {
  await palco(C, 'arena4'); C.music('duello'); await C.fade(0, 1000);
  await D(C, `banditoreJ r| LA FINALE! Davanti alla Gonfaloniera Ippolita! Chi vince può chiedere una cosa, una sola, e la città è obbligata a dargliela!
    ippolitaJ n| Purché sia una cosa che si può dare. L'anno scorso mi hanno chiesto la luna.
    | In finale combattono i capitani. Un paggio arriva di corsa, con un cuscino.
    guardiaJ n| Dono del Conte. Per l'onore della finale, una lama nuova per la signorina.
    | È bellissima. Leggera. C'è appena un'ombra di gesso, sul filo. Ma sugli spalti fanno troppo rumore per sentire qualcosa, e Alarico sta già salutando.`);
  const r = await C.duel('alaricoJ'); C.music(null);
  await D(C, `| Le due lame si toccano. E l'arena intera, per caso, in quel momento, prende fiato.
    @sfx ok
    | *Tin.*
    @wait 1100
    | ${vinto(r) ? 'Bruna si ferma. Con la spada a un palmo dal collo di Alarico.' : 'Alarico ha vinto: ha la punta a un palmo dal collo di Bruna. Ma lei non guarda la sua lama. Guarda la propria.'}
    bruna t| ...Un colpetto indietro. Leggero.
    alaricoJ n| ${F('dettoJ') ? 'È quella.' : 'Che cosa succede?'}
    bruna t| La quarta lama. Ce l'ho io.
    | Alarico doveva morire in finale, davanti a tutti. E doveva ucciderlo lei: l'arrotina che nessuno conosce, con la sua lama. Chi avrebbe fatto domande?
    galeazzoJ a| COMBATTETE! Perché vi fermate? COMBATTETE!`);
  C.music('speranza');
  await D(C, `| Bruna si siede per terra. In mezzo all'arena, davanti a diecimila persone. Prende la pietra dalla cintura. Appoggia la lama sul ginocchio.
    @pose bruna sit
    @sfx slash
    | Avanti. Indietro. Avanti. Il rumore, in quel silenzio, arriva fino in cima.
    dodo n| Che cosa fa?
    osvaldo t| Il suo mestiere.
    | Quando ha finito passa il pollice sul filo, forte, da una parte all'altra. Lo alza. Non c'è sangue.
    bruna d| Ecco. ADESSO è una lama da torneo.
    @pose bruna -
    @wait 600
    ippolitaJ d| Conte Galeazzo. Quella lama gliel'ha donata lei.
    galeazzoJ a| È un'arrotina! L'avrà affilata lei! Guardie! CAMPIONE!
    @sfx quake ; shake .5
    | Il cancello nord si apre. Quello che esce non è mai stato iscritto a nessun torneo.
    osvaldo d| Ragazzo, porta via la Gonfaloniera. A questo pensiamo noi.
    alaricoJ s| Ma siete...
    dodo d| Le lame spuntate.
    osvaldo d| E io stavolta non inciampo.`);
  await C.battle('neroJ'); C.music('vittoria');
  await D(C, `@sfx smash ; shake .5
    | Il Campione Nero cade in avanti, tutto d'un pezzo, come un armadio.
    | Nessuno grida. Poi gridano tutti.
    galeazzoJ s| È un malinteso. Una questione di gesso. Io...
    gesuaJ d| Giovanotto.
    | Tre signore in rosso gli hanno chiuso l'uscita. Una lo prende per un orecchio.
    gesuaJ n| Seduto.
    galeazzoJ t| ...Sì, signora.`);
  await desiderio(C);
}
async function desiderio(C) {
  await palco(C, 'premio'); C.music('legame'); await C.fade(0, 1100);
  await D(C, `ippolitaJ n| Il regolamento è chiaro. Il capitano Valdimonte ha lasciato l'arena, e chi lascia l'arena si ritira. Qualunque fosse il punteggio.
    alaricoJ f| Ho perso! Ho perso davvero! È una sensazione tremenda. Ne voglio un'altra.
    ippolitaJ f| Quindi ha vinto il numero trentadue. Ragazza. Una cosa sola. Che cosa vuoi?
    | Da una porticina bassa, sotto gli spalti, hanno fatto uscire Nardo. Ha una mano sugli occhi. È sei anni che non vede il sole intero.`);
  const b = tifo() >= BASTA, r = await C.choose('Una cosa sola.', ['Mio padre, a casa', 'Una finale vera, senza trucchi', ...(b ? ['Chiedetelo a loro (indicare gli spalti)'] : [])]); set('finaleJ', ['casa', 'vera', 'tutti'][r]);
  if (r === 0) await D(C, `bruna t| Mio padre. A casa. Senza più debiti.
    ippolitaJ n| Concesso. Ma era una cosa piccola. Potevi chiedere la bottega più grande della città.
    bruna n| Non è piccola. È che l'avevo già pesata.
    @passo bruna nardoJ 2
    nardoJ t| Una settimana, avevo detto.
    bruna t| Sei in ritardo.
    | Osvaldo resta un passo indietro. Poi si toglie la giacca da campione, la piega, e la porge a Nardo.
    osvaldo t| Lei scommise su di me. Non ho altro.
    | Nardo guarda la giacca. Batte un bottone con l'unghia. Tin.
    nardoJ f| È ottone buono. Venga a cena. Portiamo anche il ragazzo grande.
    dodo f| Ho una caciotta.`);
  else if (r === 1) {
    await D(C, `bruna n| Mio padre è libero comunque, vero?
      ippolitaJ n| Il Conte è agli arresti. I suoi debiti li ho appena usati per accendere una stufa.
      bruna d| Allora voglio una finale. Vera. Con due lame spuntate da me.
      alaricoJ s| ...Contro di me?
      osvaldo n| No. Contro di *me*. Se permetti, ragazza. È vent'anni che devo una finale a questa gente.
      | Bruna gli lancia la lancia. L'ha spuntata bene. Osvaldo la prende al volo, la fa girare due volte. Stavolta non la lascia cadere.
      @sfx slash
      | Combattono per un'ora. Nessuno inciampa. Alla fine sono seduti per terra tutti e due, e ridono, e nessuno ha tenuto il conto.
      banditoreJ t| Vince... io non... signori, mi è entrato qualcosa in un occhio.
      osvaldo r| Ho perso?
      alaricoJ r| Non lo so!
      osvaldo f| Allora chiedi se è rimasto dello sformato.`);
  } else await D(C, `bruna n| Io quello che volevo ce l'ho lì. È quello con la mano sugli occhi.
      bruna d| Chiedetelo a loro. Hanno puntato due monete alla volta su tre che non valevano niente.
      | Si gira verso l'alto, verso i posti in piedi. Diecimila persone restano zitte: non glielo aveva mai chiesto nessuno.
      bimbo n| ...I REGISTRI!
      | Poi una donna. Poi un vecchio. Poi tutta la fila.
      | «I registri! Tutti i debiti! Aperti!»
      ippolitaJ d| Portate qui i libri del Conte. Tutti. E portate una stufa.
      | Ci vuole tutto il pomeriggio. Ogni nome viene letto ad alta voce, e ogni volta, da qualche parte, qualcuno si alza in piedi. Le nonne tengono il conto. All'ultima pagina avanza abbastanza per una scuola.
      gesuaJ t| Anche per le capre.
      osvaldo t| Leggono i nomi di chi ha perso. E la gente applaude.
      dodo n| Stai piangendo, Osvaldo?
      osvaldo t| Mi è entrata una caciotta.`);
  await D(C, `@wait 600
    | Fulgenzio sta riordinando il banco delle iscrizioni. Trova un modulo. «Bruna Tacchi. Mestiere: lame. Quanti siete: ...»
    | Cancella qualcosa. Riscrive meglio.
    banditoreJ f| «In tre.»`);
  await C.card('Il torneo delle lame spuntate', `Finale: ${storia('torneo').fini[r]}`, 4600); chiudi('torneo', r); set('finita'); S.obj = ''; C.save(); await C.fade(1, 900); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'jPecore', storia: 'torneo', t: 'Contare le pecore', who: ['dodo'], bond: 'gregJ', if: () => F('sera1'), txt: `bruna n| Quante sono, le tue pecore?
dodo n| Cinquantuno. Le conto quando ho paura. Le conto quando sono felice. Le conto anche per contarle.
bruna n| E se ne manca una?
dodo t| Non mi è mai mancata. Cioè, una volta. Era dietro di me.` },
  { id: 'jGiacca', storia: 'torneo', t: 'La giacca', who: ['osvaldo'], bond: 'filoJ', if: () => F('quarti'), txt: `bruna n| Perché non la butta, quella giacca?
osvaldo n| È l'unica cosa che mi sta stretta e di cui so il perché.
bruna n| Le sposto i bottoni, se vuole.
osvaldo t| No. No, lascia. Magari dimagrisco io.` },
  { id: 'jDavanti', storia: 'torneo', t: 'Chi sta davanti', who: ['osvaldo', 'dodo'], bond: 'muroJ', if: () => F('offertaJ'), txt: `osvaldo n| Domani, se ti metti davanti, tieni le ginocchia piegate.
dodo n| Così?
osvaldo n| Meno. Così sembri una stalla.
dodo f| Le stalle non cadono.
osvaldo f| ...Va bene. Resta una stalla.` },
);
