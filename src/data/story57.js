// Spade di legno: dialoghi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Due valli che ogni sette anni giocano alla guerra, e chi fa le spade per tutte e due. Cinque scontri su campo largo; nessun gioco nuovo: turni (guardia.js), sentiero (carta.js), fila (cordata.js).
// A che punto si è in S.flags.attoVq (0-3), cose viste in visVq, a chi si è detto del taglio in dettoVq (0 a nessuno, 1 a Gualdo, 2 a tutti), turni in turniVq, luoghi in stradaVq, fila in filaVq, casse in ferroVq, segreto in raccontoVq.
import { S, healAll, give } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { guardia } from '../guardia.js';
import { carta } from '../carta.js';
import { cordata } from '../cordata.js';
import { ui } from '../ui.js';

export const PALCHI57 = {};
const palco = async (C, id, ms = 500) => { await PALCHI57[id](C); await C.fade(0, ms); };
export const NOMI57 = { bertaVq: 'Berta', ottoneVq: 'Ottone', pervincaVq: 'Pervinca', gualdoVq: 'Gualdo', evaristoVq: 'Giudice Evaristo', tonioVq: 'Tonio', grifaVq: 'Maggiore Grifa', valdVq: 'Uno di Valdilà', fanteVq: 'Soldato del Conte', scudoVq: 'Soldato con lo scudo', bendaVq: 'Infermiera del Conte' };
export const attoVq = () => S.flags?.attoVq || 0, vistoVq = k => !!S.flags?.visVq?.[k], sa = () => (S.flags?.dettoVq || 0) > 0, passato = k => !!S.flags?.stradaVq?.includes(k);
const gioca = f => { ui.endSay(); return f; };

// ---------------------------------------------------------------- La vigilia
export async function apertura(C) {
  await palco(C, 'inizio', 1200);
  await D(C, `| La Guerra comincia domani, dopo colazione.
    | Si fa ogni sette anni, da centoquarantasette. Valdiqua contro Valdilà. Tre bandiere, tre giorni, spade di legno. Chi vince tiene la chiave del ponte.
    | Le spade le fa Berta. Per tutti e due.
    bertaVq n| Trentotto.
    | Prende una spada, la tiene in piano su due dita, aspetta. Poi la mette nel mucchio.
    bertaVq n| Trentanove. Quaranta.
    pervincaVq g| Le pesi tutte? Sono di legno. Pesano come legno.
    bertaVq n| Mia madre diceva di pesarle. Sempre.
    pervincaVq n| E perché?
    bertaVq n| «Sempre» era tutto quello che diceva.
    @sfx smash ; shake 3
    @wait 500
    tonioVq s| BERTA! È CADUTO IL CAPITANO!
    ottoneVq a| CHE COSA?
    tonioVq a| IL CAPITANO! DALLA SCALA! APPENDEVA I FESTONI!
    ottoneVq t| Ah. I meloni. Peccato.
    | Ottone porta la bandiera di Valdiqua da quattro Guerre. Le ha perse tutte e quattro. Dall'orecchio destro non sente. Dal sinistro sceglie.
    @>arriva evaristoVq 10.4 12.4 up
    @wait 500
    evaristoVq n| Una gamba rotta, purtroppo. Regola nove: senza capitano non si gioca, e la chiave resta di là.
    pervincaVq a| Altri sette anni a pagare il pedaggio per far passare le capre? *Le capre?*
    evaristoVq n| A meno che qualcuno sappia le regole a memoria. Tutte e trentadue.
    @wait 700
    | Si girano tutti verso Berta. Berta guarda dietro di sé. Dietro c'è un muro.
    bertaVq s| Regola cinque: chi fa le spade non gioca.
    evaristoVq n| Non gioca, no. La regola non dice che non possa *comandare*.
    | Il giudice sorride. È un uomo gentile. Ha le occhiaie di chi non dorme da un pezzo.
    bertaVq t| Io so fare i manici.
    ottoneVq r| Io so perdere. Con te siamo in due a sapere qualcosa!`);
}
export const COSE57 = [
  { rastrello: ['Quaranta spade di frassino. Nessuna pesa più di una pagnotta.', `| Venti per Valdiqua, venti per Valdilà. Frassino, manico di tiglio, punta tonda.
    | Sono identiche. Ogni volta qualcuno, di qua o di là, le chiede se le *altre* sono un po' più corte.
    bertaVq n| Una pagnotta. Nessuna deve pesare più di una pagnotta.`],
    quadro: ['Nel quadro della prima Guerra le spade sono grigie.', `| Il quadro della prima Guerra. Centoquarantasette anni. Due file di gente arrabbiata, un ponte, una pecora che non c'entra.
    | Le spade sono grigie.
    bertaVq n| Il pittore non sapeva com'è fatto il frassino.
    tonioVq n| La pecora però è fatta bene.`],
    regole: ['Sotto l\'ultima regola la tavola è imbiancata a calce.', `| Le trentadue regole, dipinte su una tavola. Uno: si comincia dopo colazione. Due: chi è toccato si siede. Tre: a mezzogiorno si mangia tutti insieme. Quattro: alle sei si smette, anche se si sta vincendo. *Soprattutto* se si sta vincendo.
    | Cinque: chi fa le spade non gioca.
    | Sotto la trentadue c'è ancora un palmo di tavola. È coperto di calce.
    bertaVq n| Ci sarà stato un errore di ortografia.`] },
  { borsa: ['Nella borsa del giudice le bende erano pronte dalla vigilia.', `| La borsa del giudice. È aperta: ha appena fasciato una mano. Dentro ci sono altre bende, stirate, tagliate a misura. Sulla carta c'è la data di ieri.
    bertaVq n| Previdente.
    | In centoquarantasette anni il ferito più grave della Guerra è stato uno che si è seduto su una vespa.`],
    mucchio: ['Fra le spade restituite ce n\'è una che pesa come tre pagnotte.', `| Alle sei si restituiscono le spade. Berta le prende su due dita, una per una. Pagnotta. Pagnotta. Pagnotta.
    @wait 500
    | Questa le piega il polso.
    bertaVq s| Tre pagnotte.
    @sfx bell
    | La batte sul paletto della tenda. Il legno fa *toc*. Questa canta.`],
    tamburo: ['Il taglio di Tonio è dritto. Un chiodo strappa, non taglia.', `| Il tamburo di Tonio. Sulla pelle c'è una riga: la stessa che ha sulla mano. È partita da lì e ha continuato.
    | Una riga dritta, sottile, senza una sbavatura.
    bertaVq d| Un chiodo strappa. Questo ha tagliato.`] },
  { cassa: ['Quaranta spade di ferro, dipinte da legno. Le venature sono sbagliate.', () => `| La cassa di stanotte. Quaranta spade di ferro, dipinte a mano: il colore del frassino, il manico del tiglio, perfino il numero.
    bertaVq a| Le venature. Il frassino non le fa così. Questo è abete.
    | È offesa. Si accorge che è offesa per l'abete, e le viene quasi da ridere.
    bertaVq n| Chi le ha dipinte aveva una delle mie davanti. Per giorni.`],
    chiave: ['La chiave del ponte non è mai stata usata: la serratura non c\'è.', `| La chiave del ponte sta su un cuscino, sotto una campana di vetro. È lunga un braccio. Berta non l'aveva mai vista da vicino.
    | Non è consumata. Nemmeno un graffio.
    pervincaVq n| Il cancello del ponte non ha la serratura. Lo sanno tutte le capre.
    bertaVq n| E allora perché ce la giochiamo?
    pervincaVq r| Perché è *la chiave*!`] },
  { ferro: ['Quaranta spade che tagliano. Basta aprire il coperchio.', `| Il coperchio è solo appoggiato. Qualcuno, dopo cena, è già venuto a guardare. Forse più di uno.
    | Berta ne prende una. Tre pagnotte. Sta in mano benissimo: è la cosa che le piace di meno.`],
    tavolata: ['Due valli alla stessa tavola, e nessuno che parla.', `| La tavolata di mezzogiorno. È rimasta apparecchiata fino a sera. Quelli di qua siedono di qua, quelli di là siedono di là, e in mezzo c'è il sale.
    | Stasera nessuno ha chiesto a nessuno di passarlo.`] },
];
// Chi c'è, e che cosa dice: [prima volta, le altre]
const due = (a, b) => ({ a, b });
export const GENTE57 = [
  { ottoneVq: due(`ottoneVq n| Ventotto anni che perdo. Sai qual è il segreto?
    bertaVq n| Quale?
    ottoneVq d| Non mollare la bandiera quando cadi. Se cadi con la bandiera, sembra che l'hai fatto apposta.`, `ottoneVq n| Parlami da sinistra. A destra ho una vecchia cannonata. Finta. Ma forte.`),
    pervincaVq: due(`pervincaVq n| Ho diciassette capre e una fionda coi tappi di sughero. Le capre non le posso portare. Regola ventuno.
    bertaVq n| Regola ventidue. La ventuno è sulle oche.
    pervincaVq r| Vedi? Capitana.`, `pervincaVq n| Quello che mi piace della Guerra è il pranzo. Poi vincerei anche, una volta. Per vedere com'è.`),
    evaristoVq: due(`evaristoVq n| Sua madre veniva a consegnare le spade di persona, sa? Le pesava davanti a me. Una per una.
    bertaVq n| Le ho pesate.
    evaristoVq c| Certo. Certo che le ha pesate.
    | Conta la gente nella stanza, a bassa voce. Poi la riconta. Lo fa sempre, dicono. Ogni sera di Guerra, finché il numero non torna.`, `evaristoVq n| Vada a dormire, Berta. Almeno lei.`),
    tonioVq: due(`tonioVq f| Io suono il tamburo! Quando attacchiamo faccio *tum tum tum*. Quando scappiamo faccio *tum tum tum*, ma più in fretta.`, `tonioVq n| Se mi dai una spada, la provo solo un minuto. No? Va bene. Tamburo.`) },
  { ottoneVq: due(`ottoneVq f| ABBIAMO VINTO UNA GIORNATA! Io non so che cosa si fa, dopo! Si va a letto come gli altri?
    bertaVq n| Ottone. Stanotte reggi un turno?
    ottoneVq d| Certo. Ma mettimi dove c'è luce. Al buio, con un orecchio solo, mi sorprende anche il gatto.`, `ottoneVq n| Dove c'è luce, eh. Vicino al fuoco. E niente soprannomi al gatto.`),
    pervincaVq: due(`pervincaVq n| Al bosco ci sto io. Di notte vedo le capre nere. *Nere.* Sotto gli alberi. Con la luna girata dall'altra parte.`, `pervincaVq n| Il carro del giudice è sotto gli alberi. Se laggiù si muove una foglia, te la dico per nome.`),
    tonioVq: due(`tonioVq n| Non fa male. Un po'. Quello di là piangeva più di me. Diceva scusa, scusa. Non sapeva perché tagliava.
    tonioVq d| La mano non serve per gridare! Mettimi lontano, sul ponte: da lì mi sentono in due valli. L'ha detto mia madre. Non era un complimento.`, `tonioVq f| Sul ponte! Ho già pensato che cosa gridare. Grido AIUTO. È corta e si capisce.`),
    evaristoVq: due(`evaristoVq t| Un chiodo. Un brutto chiodo. Può succedere, col legno vecchio.
    bertaVq n| È legno di quest'anno.
    evaristoVq c| ...Allora un chiodo giovane.
    | Le mani gli tremano mentre richiude la borsa.`, `evaristoVq n| Trentanove. Quaranta. Quarantuno. Ci sono tutti. Mi scusi: conto.`) },
  { ottoneVq: due(() => `ottoneVq a| Stanotte ho inseguito uno per mezzo prato con la bandiera in mano. A settant'anni! Era bellissimo!
    ${S.flags.turniVq ? 'ottoneVq n| Li avevamo visti arrivare. Tu sì che sai dove mettere la gente.' : 'ottoneVq t| Se li avessimo visti prima, li avrei presi tutti e tre. Ma ero sotto gli alberi. Ho salutato un cespuglio.'}`, `ottoneVq n| Sotto il mantello aveva dei bottoni d'ottone. Io degli ottoni mi intendo.`),
    pervincaVq: due(`pervincaVq d| Le tracce del carretto entrano nel bosco e vanno alla segheria vecchia. È chiusa da vent'anni. Però esce fumo.
    pervincaVq n| Di sentieri ce ne sono tre o quattro. Passiamo dove vuoi. Io ho i sandali buoni.`, `pervincaVq n| Disegna tu la strada. Io vado dove vanno le capre, e tu non saresti contenta.`),
    gualdoVq: due(() => sa() ? `gualdoVq n| Ho pesato le nostre. Non sono un'artista come te, uso la bilancia del pane. Due erano di ferro. Le aveva mia nipote.
    bertaVq t| Sta bene?
    gualdoVq a| Ha un dito fasciato e vuole ricominciare. È di Valdilà. Vengo con te.` : `gualdoVq a| Stanotte ti hanno vista. Con una cassa di spade. *Di ferro.*
    bertaVq s| Le ho trovate, Gualdo.
    gualdoVq t| Mia nipote ha un dito tagliato. E tu ieri lo sapevi già. Potevi dirmelo.
    | Se ne va. Ha lasciato impronte di farina sull'erba. Ne lascia da quando aveva sette anni.`, () => sa() ? 'gualdoVq n| Prendo la pala. Il pane può aspettare: è bravo.' : 'gualdoVq a| Ne parliamo quando so che cosa sei andata a fare.') },
  { ottoneVq: due(`ottoneVq n| Domani quelli hanno ferro vero. E noi?
    | Per una volta non ha gridato.
    ottoneVq n| Decidi tu, capitana. Io porto la bandiera. Quella è di stoffa in tutti i casi.`, `ottoneVq c| Quattro volte ho perso. Quattro volte la sera ho cenato con quelli che avevano vinto. Non me ne ero mai accorto, che era quello.`),
    pervincaVq: due(`pervincaVq t| Se domani una spada va dove non deve, non c'è una regola che dice «ricominciamo».
    pervincaVq n| Però se loro ce l'hanno e noi no, siamo diciassette capre davanti a un lupo.
    bertaVq n| Le capre come fanno?
    pervincaVq g| Stanno strette. E sono antipatiche.`, `pervincaVq n| Strette e antipatiche. Io la seconda ce l'ho.`),
    gualdoVq: due(`gualdoVq n| Ventuno anni fa ti ho chiesto di sposarmi, a metà ponte.
    bertaVq n| Regola diciannove: niente proposte durante la Guerra.
    gualdoVq t| Pensavo che fosse un no.
    @wait 700
    bertaVq s| Era una *regola*.
    @wait 900
    gualdoVq c| Ventuno anni. Sono il più lento fornaio delle due valli.`, `gualdoVq f| Dopo, sul ponte. Se la regola lo permette.`),
    evaristoVq: due(`evaristoVq t| Non le chiedo di scusarmi. Le chiedo solo di contarli, domani sera. Se io non ci sono, li conti lei.`, `evaristoVq c| Quarantuno. Ottantadue, con quelli di là.`),
    tonioVq: due(`tonioVq n| Ho sentito tutto. Hanno detto che sono piccolo e che devo dormire, quindi ho sentito tutto.
    tonioVq d| Le regole le so. Se servono, le leggo forte.`, `tonioVq n| «Due: chi è toccato si siede.» Va bene così, o più forte?`) },
];
export const OBIETTIVI57 = ['Parla con tutti, poi esci al campo', 'Guarda in giro, poi scegli chi sta di guardia al fuoco', 'Parla con gli altri, poi prendi il sentiero nel bosco', 'Decidi che cosa fare delle spade, alla cassa'];

// ---------------------------------------------------------------- Il primo giorno
async function giorno1(C) {
  await palco(C, 'schiere', 900);
  await D(C, `| Prato di Mezzo, dopo colazione. Balle di fieno, tre bandiere, due valli che si gridano cose da una riva all'altra.
    gualdoVq r| BERTA! Hanno messo la falegname a fare la capitana!
    bertaVq n| Hanno messo il fornaio a fare il capitano.
    gualdoVq n| ...Giusto.
    | Gualdo combatte con la pala del pane. È regolare: è di legno, e l'ha chiesta per iscritto.
    evaristoVq n| Signori, signore. Si gioca pulito. Chi è toccato si siede. Alle sei si smette. Che nessuno si faccia male.
    | L'ultima frase non è fra le regole. La dice piano.
    ottoneVq d| VALDIQUA!
    tonioVq d| *Tum tum tum!*`);
  await C.battle('pratoVq'); healAll();
  await palco(C, 'sangue');
  await D(C, `ottoneVq s| Le bandiere. Tutte e tre. Sono *nostre*.
    @wait 500
    ottoneVq t| E adesso che cosa si grida? Io so solo «sarà per la prossima»!
    | Ridono anche quelli di Valdilà. Si danno pacche, si tolgono la paglia dai capelli. Il tamburo si è fermato.
    tonioVq s| Berta. Esce.
    @wait 600
    | Tonio tiene in alto la mano destra. Guarda il sangue come si guarda uno sconosciuto che ti è entrato in casa.
    valdVq t| L'ho solo toccato. Io l'ho solo *toccato*!
    @walk evaristoVq 16.8 10 90
    evaristoVq n| Un chiodo. Fate passare. Un chiodo nella spada, succede.
    | Fascia la mano in fretta. Ha già in tasca la benda giusta.
    bertaVq n| Io non uso chiodi.
    | L'ha detto piano. Tonio la guarda.`);
  const r = await C.choose('Berta non usa chiodi. A chi lo dice?', ['A tutti, qui, subito', 'A Gualdo, da parte', 'A nessuno, finché non è sicura']); S.flags.dettoVq = [2, 1, 0][r];
  await D(C, [`bertaVq d| Fermi tutti. Nelle mie spade non ci sono chiodi. Quella non è mia.
    @wait 500
    | Ottanta persone smettono di togliersi la paglia dai capelli.
    gualdoVq n| Allora si pesano. Tutte. Le nostre le peso io.
    evaristoVq t| Non è proprio il caso di allarmare...
    gualdoVq d| Regola quattordici: il capitano può chiedere un controllo. L'ho letta stamattina. È corta.`, `| Aspetta che la gente si sparga verso il pranzo, e prende Gualdo per una manica. Resta una mano bianca di farina.
    bertaVq n| Quella spada non l'ho fatta io.
    gualdoVq s| Come lo sai?
    bertaVq n| Tu riconosci il tuo pane?
    @wait 500
    gualdoVq d| ...Peso le nostre stanotte. Senza dirlo a nessuno.`, `| Magari si sbaglia. Magari un chiodo, un anno, una distrazione. Se lo dice e non è vero, ha fermato la Guerra per niente.
    gualdoVq n| Tutto bene, capitana?
    bertaVq n| Tutto bene.
    | Gualdo la conosce da quando erano alti come una balla di fieno. Non insiste. Però la guarda ancora un momento.`][r]);
}

// ---------------------------------------------------------------- La notte: chi sta di guardia dove
export const TURNI = { titolo: 'Chi sta sveglio', dice: 'Tre posti e tre persone, una per posto.', due: 1, noi: [], fuori: 'dorme', giusto: { fuoco: ['ottoneVq'], carro: ['pervincaVq'], ponte: ['tonioVq'] },
  posti: [{ id: 'fuoco', n: 'Il fuoco', d: 'In mezzo al campo, accanto al mucchio di spade. L\'unico posto con la luce.' }, { id: 'carro', n: 'Gli alberi', d: 'Dove il giudice ha lasciato il carro. Buio pesto.' }, { id: 'ponte', n: 'Il ponte', d: 'Lontano da tutti. Se succede qualcosa, bisogna farsi sentire.' }],
  gente: [{ id: 'ottoneVq', n: 'Ottone', d: 'Un orecchio solo. Con la luce non gli scappa niente.' }, { id: 'pervincaVq', n: 'Pervinca', d: 'Vede le capre nere, di notte, sotto gli alberi.' }, { id: 'tonioVq', n: 'Tonio', d: 'Una mano fasciata e una voce che si sente in due valli.' }] };
export const buoni = t => Object.entries(TURNI.giusto).every(([k, [c]]) => t[k]?.[0] === c);
async function notte(C) {
  const r = await gioca(guardia)(TURNI); S.flags.turniVq = buoni(r.turni) ? 1 : 0;
  await palco(C, 'buio', 900);
  await D(C, S.flags.turniVq ? `| Alle due Pervinca le mette una mano sulla bocca.
    pervincaVq n| Tre uomini e un carretto. Dietro al carro del giudice. Uno ha il raffreddore.
    | Hanno appena cominciato a caricare. Una cassa lunga, pesante.` : `| Alle due e mezza un ramo si spezza. Poi una ruota cigola. Poi, molto dopo, qualcuno grida *aiuto*, ma non si capisce da dove.
    pervincaVq a| Un carretto! È già in fondo al prato!
    | Chi doveva vedere non sentiva, e chi doveva sentire non vedeva. Hanno un bel vantaggio, e una cassa lunga e pesante.`);
  await D(C, `bertaVq d| Quella cassa non deve arrivare al bosco.
    ottoneVq a| ALL'ATTACCO! Dove?
    pervincaVq n| A *sinistra*, Ottone!`);
  await C.battle(S.flags.turniVq ? 'cassaVq' : 'cassaTVq'); healAll();
  await palco(C, 'aperta');
  await D(C, `| Il carretto è su un fianco. Gli uomini sono spariti fra gli alberi. Uno ha perso il mantello: sotto c'era una giacca coi bottoni lucidi.
    ottoneVq n| Bottoni del Conte.
    | Berta alza il coperchio.
    @sfx bell
    @wait 700
    | Spade. Quaranta. Uguali alle sue, col numero e tutto. Ne mette una su due dita.
    bertaVq s| Tre pagnotte.
    pervincaVq t| Sono quelle di domani.
    | Domani sarebbe stato il secondo giorno. Quello in cui, dopo il pranzo, ci si prende più gusto.
    ${sa() ? `gualdoVq a| Quaranta. Venti per i tuoi e venti per i miei.
    | È arrivato di corsa, in camicia da notte e con la pala.` : `@>arriva valdVq 18.6 9 left
    valdVq s| Che cosa... quelle sono *spade vere*?
    bertaVq s| Aspetta.
    | Il ragazzo guarda la cassa, guarda Berta con la spada in mano, e corre via verso Valdilà.
    pervincaVq t| Adesso lo sanno tutti. Però al contrario.`}`);
}

// ---------------------------------------------------------------- Il bosco: dove passa la strada
export const SENTIERO = { titolo: 'Dal prato alla segheria', dice: 'I pezzi di sentiero sono contati. Dove passa la strada, si passa davvero.', w: 5, h: 6, da: 1, a: 3, tessere: { dritto: 5, curva: 6, trivio: 1 },
  posti: [{ id: 'capre', x: 0, y: 3, n: 'Capre', d: 'Le capre di Pervinca. Diciassette, e un\'opinione ciascuna.' }, { id: 'cippo', x: 4, y: 3, n: 'Cippo', d: 'Una pietra vecchia, con qualcosa scritto.' }, { id: 'carbonaia', x: 2, y: 1, n: 'Carbonaia', d: 'Fumo basso. Qualcuno ci ha dormito da poco.' }], muri: [[2, 3, 'bosco'], [1, 1, 'monte'], [4, 1, 'acqua']] };
export const LUOGHI57 = {
  async capre(C) { await palco(C, 'bosco1'); await D(C, `| Diciassette capre in mezzo al sentiero. Nessuna si sposta.
    pervincaVq f| Buongiorno, signore!
    | Una ha in bocca un pezzo di stoffa blu, con un bottone lucido.
    pervincaVq r| Hanno assaggiato un soldato! Brava, Contessa. Sputa.
    | Nella tasca c'erano tre tisane. La quarta l'ha bevuta la capra.`); give('tisana', 3); ui.toast('Tre tisane'); },
  async cippo(C) { await palco(C, 'bosco2'); await D(C, `| Un cippo con la data della prima Guerra. Sotto, consumato: «QUI LA BERTA SI FERMÒ A RIDERE».
    pervincaVq s| Berta? Come te?
    bertaVq n| Come mia nonna. E la nonna di mia nonna. Da noi la prima figlia si chiama Berta e fa le spade.
    pervincaVq n| E di che cosa rideva?
    | Berta non lo sa. Passa il dito sulla scritta: è incisa con uno scalpello da legno.`); },
  async carbonaia(C) { await palco(C, 'bosco3'); await D(C, `| Una carbonaia spenta. Intorno ci sono giacigli per una decina di persone. Una pentola, dei barattoli di vernice color frassino.
    | E una medicheria da campo, ordinata, con un biglietto: «Per dopo».
    ottoneVq n| Per dopo che cosa?
    | Nessuno glielo ripete. Prendono le pozioni e lasciano il biglietto.`); give('pozione', 3); ui.toast('Tre pozioni'); },
};
async function bosco(C) {
  const r = await gioca(carta)(SENTIERO); S.flags.stradaVq = r.strada; for (const k of r.strada) await LUOGHI57[k](C);
  await palco(C, 'radura', 700);
  if (sa()) {
    await D(C, `| La segheria vecchia. Fumo dal camino, due sentinelle sulla catasta e una terza che dorme in piedi.
      gualdoVq n| Io passo dalla porta. Ho la faccia di uno che porta il pane.
      bertaVq n| Hai *una pala* in mano.
      gualdoVq g| Appunto.
      fanteVq s| Alto là! Chi... è il pane?
      @wait 500
      scudoVq a| Non è il pane! ALLARMI!`);
    await C.battle('segheriaVq');
  } else {
    await D(C, `| La segheria vecchia. E davanti alla segheria, seduto su un tronco, Gualdo. Con la pala sulle ginocchia.
      gualdoVq a| Lo sapevo che venivi qui. Dove le fabbrichi, eh? Quelle di ferro?
      bertaVq d| Gualdo, io le ho *fermate*.
      gualdoVq t| Ieri ti ho chiesto se andava tutto bene. Mi hai detto tutto bene.
      | Si alza. Non è arrabbiato come uno che vuole vincere. È arrabbiato come uno che ci è rimasto male.
      gualdoVq d| Regola due. Se mi tocchi, mi siedo e ti ascolto. Se no, ti siedi tu.`);
    await C.battle('gualdoVq');
    await palco(C, 'seduto'); await D(C, `| Gualdo si siede. È una regola.
      gualdoVq n| Ti ascolto.
      | Berta gli mette una spada di ferro in una mano e una delle sue nell'altra. Non dice altro.
      @wait 900
      gualdoVq s| ...Pesa come tre pagnotte.
      bertaVq n| Eh.
      gualdoVq t| Dovevi dirmelo ieri.
      bertaVq t| Sì.
      gualdoVq n| Va bene. Era questo. Adesso andiamo a vedere chi c'è là dentro.`);
  }
  healAll(); await verita(C);
}
async function verita(C) {
  await palco(C, 'segheria', 900);
  C.music('memoria');
  await D(C, `| Dentro c'è odore di vernice. Quaranta spade di frassino appese al muro: le sue, quelle vere. E, seduto al banco, con la penna in mano, il giudice Evaristo. È sparito prima dell'alba.
    @wait 600
    evaristoVq c| Buongiorno, Berta. Ha portato tutti. Bene. Posso contarvi?
    gualdoVq a| *Lei?*
    evaristoVq n| Doveva essere un graffio. Uno solo. C'è una trentatreesima regola, sotto la calce: «Se scorre sangue, il gioco è finito, e il ponte va a chi porta la pace».
    evaristoVq n| Il Conte porta la pace. Domani, con un maggiore e sessanta uomini. Poi ci mette il pedaggio.
    pervincaVq a| E a lei che cosa dà?
    evaristoVq t| Niente. Mi ha promesso che non si gioca più.
    @wait 900
    evaristoVq t| Quarantadue anni che faccio il giudice. Sei Guerre. Ogni sera li conto, e ogni volta, finché il numero non torna, io non respiro. Sono ragazzi che si corrono addosso con dei bastoni. Un giorno il numero non sarebbe tornato.
    evaristoVq c| Un graffio, e poi mai più. Mi sembrava un buon prezzo.
    bertaVq a| Ne hanno mandate quaranta. Non una. *Quaranta.*
    | Il giudice guarda le mani. Questo, ieri notte, l'ha capito anche lui.
    @wait 700
    evaristoVq n| Sua madre non ha fatto in tempo a dirglielo, vero? Perché le pesa.
    bertaVq s| Dirmi che cosa?
    evaristoVq n| La prima Guerra non era un gioco. Era una guerra. I due capitani ordinarono le spade all'unica bottega che c'era. Quaranta di qua, quaranta di là. Alla prima Berta.
    evaristoVq n| Lei consegnò di notte, all'ultimo momento. E la mattina, in mezzo al prato, al primo colpo...
    @sfx passo
    | Il giudice batte la penna sul banco. *Toc.*
    @wait 900
    bertaVq s| Erano dipinte di grigio.
    evaristoVq f| Erano dipinte di grigio! Ottanta uomini pronti a morire, e in mano avevano dei bastoni. Qualcuno rise. Poi rise un altro. Alle sei erano tutti a cena.
    evaristoVq n| Si vergognavano, e scrissero che l'avevano fatto apposta. Trentadue regole. La quinta è per voi: chi fa le spade non gioca, perché deve *guardare*. Deve pesarle. Sempre. Perché il ferro, prima o poi, qualcuno ce lo rimette.
    @wait 1000
    | Berta pensa a sua madre, con una spada in piano su due dita. A tutte le volte che si è sentita lasciata fuori.
    bertaVq t| Credevo che fosse perché siamo falegnami.`);
}

// ---------------------------------------------------------------- L'ultima sera e il ponte
export const FILA57 = { titolo: 'Sul ponte, uno dietro l\'altro', dice: 'Il parapetto non c\'è, e ci si lega in vita. Chi sta dove?', fissi: 0, gente: [{ id: 'bertaVq', n: 'Berta', d: 'Deve vedere tutti. Se no li conta male.' }, { id: 'ottoneVq', n: 'Ottone', d: 'La bandiera è alta tre metri.' }, { id: 'pervincaVq', n: 'Pervinca', d: 'Tappi di sughero, fino in fondo al ponte.' }, { id: 'gualdoVq', n: 'Gualdo', d: 'Largo quanto il ponte. Quasi.' }],
  regole: [
    { k: 'largo', sa: 1, chi: ['gualdoVq'], perde: 'gualdoVq', va: p => p.gualdoVq === 0, d: 'Gualdo è largo quanto il ponte: davanti fa da porta, altrove fa da tappo.', r: 'Gualdo, da dietro, non passa. Il ponte è pieno di fornaio.' },
    { k: 'orecchio', sa: 1, chi: ['ottoneVq', 'bertaVq'], perde: 'ottoneVq', va: p => p.bertaVq === p.ottoneVq + 1, d: 'Ottone sente gli ordini solo se Berta gli sta subito dietro.', r: 'Berta grida «fermo». Ottone sente «inferno», e avanza.' },
    { k: 'tappi', sa: 1, chi: ['pervincaVq', 'ottoneVq'], perde: 'pervincaVq', va: p => Math.abs(p.pervincaVq - p.ottoneVq) > 1, d: 'Pervinca tira sopra le teste. Accanto alla bandiera non vede niente.', r: 'Il primo tappo di Pervinca prende in pieno la bandiera di Valdiqua. La bandiera di Valdiqua prende in pieno Ottone.' }] };
async function ultima(C) {
  const f = await C.choose('Quaranta spade di ferro. Domani arriva il Conte.', ['Buttarle nel fiume. Si va col legno', 'Darle a chi le vuole', 'Pensarci ancora']); if (f === 2) return 'resta';
  S.flags.ferroVq = f; await palco(C, 'fiume', 700);
  if (!f) {
    await D(C, `| Le porta lei, una alla volta. Pesano, e il fiume è lontano. Alla quinta c'è Gualdo che ne porta tre. Alla decima ci sono quasi tutti.
      @sfx smash
      | Quaranta tonfi. Pervinca li conta, per il giudice.
      ottoneVq n| E adesso, capitana, che cosa diciamo a quelli? Che ci siamo sbagliati di materiale?
      @wait 600
      | Berta ha in tasca una storia di centoquarantasette anni. Una guerra vera, ottanta spade dipinte, una falegname che ride su un sasso.
      | Le due valli credono di aver inventato la Guerra per coraggio. Invece è stato un imbroglio.`);
    S.flags.raccontoVq = await C.choose('Lo racconta alle due valli?', ['Sì. Tutto, dall\'inizio', 'No. Se lo tiene']) === 0 ? 1 : 0;
    await D(C, S.flags.raccontoVq ? `bertaVq n| Vi devo dire una cosa sul frassino.
      | La racconta male, partendo dalla vernice. Nessuno la interrompe. Alla fine c'è un silenzio lungo quanto il ponte.
      @wait 900
      ottoneVq s| Quindi il primo della mia famiglia. Quello del quadro. L'eroe.
      bertaVq n| Aveva in mano un bastone grigio.
      @wait 700
      ottoneVq r| E NON SE N'È ACCORTO FINO AL PRATO!
      | Ride così forte che lo sente dall'orecchio destro. Poi ridono di là. Poi qualcuno passa il sale.` : `bertaVq n| Diciamo che si gioca. Come sempre.
      | Gualdo la guarda, di nuovo in quel modo. Berta quasi parla. Poi pensa a sua madre, che non l'aveva detto a nessuno, nemmeno a lei.
      | Adesso capisce perché. Capisce anche quanto doveva essere stanca.`);
  } else {
    await D(C, `| Non deve chiamare nessuno. Toglie il coperchio e basta.
      | Vengono uno alla volta. Prendono, ringraziano sottovoce, non si guardano. Prima di mezzanotte la cassa è vuota.
      gualdoVq t| Berta.
      bertaVq n| Loro sono in sessanta.
      gualdoVq n| Lo so.
      | Ne prende una anche lui. La pala del pane la lascia appoggiata al tavolo, in piedi, come una persona.
      ottoneVq n| Pesa.
      | L'ha detto piano. Ottone.`);
  }
  await palco(C, 'mattinaP', 900); C.music('varco');
  await D(C, `| Il terzo giorno. Aspettano dalla colazione. Alle cinque del pomeriggio, dall'altra parte del ponte ci sono sessanta uomini in fila, un tamburo, e una donna con un orologio.
    grifaVq n| Maggiore Grifa, per conto del Conte. Risulta del sangue. Regola trentatré. Prendo in consegna il ponte. Firmate qui, è una cosa di cinque minuti.
    bertaVq n| No.
    grifaVq n| «No.» Metto a verbale. Ore diciassette e quattro.
    | Alza due dita. Le prime file abbassano le lance.
    grifaVq n| Siete in quattro.
    ottoneVq d| IL PONTE È STRETTO!`);
  const r = await gioca(cordata)(FILA57); S.flags.filaVq = r.perso ? 0 : 1;
  await D(C, r.perso ? `| ${r.r}\n| Si riordinano come possono, coi soldati già sul ponte.` : `| Ognuno al suo posto. Per un momento, visti da davanti, sembrano davvero un esercito. Piccolo. Ma con una bandiera molto alta.`);
  await C.battle(f ? 'ponteFeVq' : r.perso ? 'ponteTVq' : 'ponteVq'); healAll();
  await palco(C, 'seduti');
  await D(C, f ? `| Il ferro è svelto. Bisogna ammetterlo. In mezz'ora il ponte è vuoto, e per terra c'è chi si tiene un braccio, e chi chiama qualcuno per nome.
    | Sono nomi normali. Uno si chiama Tonio.
    grifaVq a| Questo non era previsto. *Questo non era previsto!* Mi avevano detto contadini con dei bastoni!
    | Scende da cavallo. Ha sfoderato.` : `| Un soldato si è preso un tappo di sughero in fronte. Avrà vent'anni. Si tocca, cerca il sangue, non lo trova.
    tonioVq d| REGOLA DUE! CHI È TOCCATO SI SIEDE!
    @wait 700
    fanteVq s| ...Come?
    tonioVq d| TI HANNO TOCCATO! TI DEVI SEDERE!
    | Il soldato guarda il ponte. Guarda la lancia. Guarda i sessanta chilometri che ha fatto a piedi per un ponte senza serratura.
    @pose fanteVq sit
    @wait 700
    | Si siede.
    | Poi si siede quello accanto. Poi tre insieme.
    grifaVq a| In piedi! Che cos'è questa? È un *ammutinamento*?
    tonioVq n| È la due.
    | Il Maggiore scende da cavallo. L'orologio lo dà a un sergente seduto.`);
  C.music('boss');
  await C.battle(f ? 'grifaFeVq' : 'grifaVq'); healAll(); await finale(C, f);
}

// ---------------------------------------------------------------- I tre finali
export const versoVq = () => S.flags.ferroVq ? 3 : S.flags.raccontoVq ? 1 : 2;
const RESA = `@sfx bell
    | Sei rintocchi. Li suona il giudice, da solo, con la campana del pranzo.
    bertaVq n| Alle sei si smette.
    grifaVq a| Io non ho finito.
    tonioVq n| «Anche se si sta vincendo.»
    @wait 600
    grifaVq n| Non sto vincendo.
    bertaVq n| Allora è facile.
    @wait 900
    | Il Maggiore si guarda la manica. C'è un segno di frassino, chiaro, dritto. L'hanno toccata almeno sei volte.
    @pose grifaVq sit
    | Si siede sul bordo del ponte, coi piedi nel vuoto. È la prima volta che si siede da lunedì.
    grifaVq n| Metto a verbale che al ponte mancava la serratura. Il Conte non paga per roba senza serratura.`;
const FINI = () => ({
  1: [['fineP', RESA], ['sette1', `| Sette anni dopo, dopo colazione.
    | Le valli sono sempre due, ma le squadre sono tre. La terza ha la giacca blu, e il primo anno non sapeva perdere. Ha imparato da Ottone.
    grifaVq n| Regola uno. Avete fatto colazione? *Tutti?* Lei no. Vada. Aspettiamo.
    | Il giudice nuovo è molto severo sulla colazione.
    | Sotto la trentadue la calce non c'è più. Hanno raschiato la trentatré, e al suo posto Tonio ha scritto, col pennello grosso: «LA PRIMA GUERRA ERA VERA. POI UNA HA RISO».
    @wait 700
    | E la regola cinque ha una riga sopra. Berta è in prima fila, con la paglia nei capelli. Accanto a lei c'è un fornaio che ci ha messo ventuno anni, più due.
    ottoneVq a| DOVE ATTACCHIAMO?
    gualdoVq r| A SINISTRA!
    @wait 600
    | Prima di cominciare, una bambina passa fra le file. Mette ogni spada in piano su due dita. Aspetta.
    pervincaVq g| Le pesi tutte?
    | La bambina ci pensa. Poi glielo spiega. Dall'inizio, dalla vernice. Lo sa perché qualcuno gliel'ha detto.`]],
  2: [['fineP', RESA], ['sette2', `| Sette anni dopo. Quaranta spade nuove, e venti di riserva.
    | Fuori c'è la musica. La Guerra comincia domani, e quest'anno la capitana è Pervinca. Berta è tornata in bottega: chi fa le spade non gioca.
    tonioVq n| Trentanove. Quaranta. Berta, ma perché le peso?
    | È cresciuto. Ha una riga chiara sulla mano destra, e mani buone per il tiglio.
    @wait 900
    bertaVq n| Sempre. Pesale sempre.
    tonioVq r| «Sempre» non è un motivo.
    bertaVq c| No.
    @wait 900
    | Sul davanzale c'è una pagnotta calda. Ce n'è una ogni mattina, da sette anni. Gualdo non chiede niente. Lascia il pane, aspetta un po', e torna di là.
    | Sulla tavola delle regole, sotto la trentadue, la calce è fresca. L'ha data lei.
    | Un giorno glielo dirà. A Tonio, o a Gualdo, o a tutti. Ci pensa ogni volta che ne mette una su due dita.
    @wait 600
    | Pagnotta. Pagnotta. Pagnotta.`]],
  3: [['fineF', `| Il Maggiore lascia cadere la spada. Alza le mani. Dietro di lei non c'è più nessuno da comandare.
    pervincaVq f| Abbiamo vinto! Ottone! *Abbiamo vinto!*
    @wait 900
    | La bandiera di Valdiqua è dritta in mezzo al ponte. Ottone è seduto sotto, con la schiena appoggiata all'asta.
    pervincaVq n| Ottone, puoi alzarti. Nessuno ti ha detto di...
    @wait 1200
    ottoneVq c| Quattro volte ho perso. E la sera...
    | Non finisce. Berta si è messa a sinistra, dalla parte buona, per sentire. Resta lì ad ascoltare per molto tempo.
    @wait 1200
    | Alle sei il giudice suona la campana. Poi conta. Poi riconta. Conta fino a quando fa buio.`], ['sette3', `| Sette anni dopo.
    | Sul ponte adesso c'è un cancello, e il cancello ha una serratura. La chiave la tiene Valdiqua. Di notte ci sono due guardie. Hanno spade che tagliano.
    | Di là hanno messo un cancello anche loro.
    | Dopo colazione, Berta esce sul Prato di Mezzo. Ha portato quaranta spade di frassino, manico di tiglio, punta tonda. Le ha pesate tutte.
    @wait 900
    | Pianta le tre bandiere. Si siede su una balla di fieno. Mezzogiorno. Le quattro.
    @wait 900
    | Alle cinque e mezza, sull'altra riva, si ferma un uomo con una pala da pane. Resta un po'. Alza la mano, poi la riabbassa, perché c'è una guardia che guarda.
    @wait 900
    @sfx bell
    bertaVq n| Le sei.
    | Raccoglie le spade. Quaranta. Il numero torna.`]],
});
async function finale(C) {
  const f = versoVq(); for (const [i, [q, t]] of FINI()[f].entries()) { await C.fade(1, 900); await PALCHI57[q](C); C.music([['speranza', 'festa'], ['speranza', 'memoria'], ['triste', 'memoria']][f - 1][i]); await C.fade(0, 1100); await D(C, t); }
  await C.fade(1, 1200); chiudi('legno', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('legno').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const passi = [giorno1, notte, bosco, ultima];
export const CHIEDE57 = ['Uscire al campo? La Guerra comincia dopo colazione.', 'Si è fatto buio. Dividere i turni di guardia?', 'Entrare nel bosco, verso la segheria?'];
