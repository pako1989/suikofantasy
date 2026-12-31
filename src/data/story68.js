// Il Gioco dell'Oca del Conte: dialoghi, scoperte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Il Conte Quondam presta soldi a tutta la valle. Chi non può restituirli paga con un'attesa: smette di aspettare, e non ci pensa più. Le attese finiscono in un gioco dell'oca, una per casella, e ognuna ha la faccia di chi aspettava.
// Il Conte non lo fa per cattiveria. In fondo al gioco, alla 63, si trova chi ci aspetta: lui ci è arrivato quarant'anni fa, e non c'era nessuno. Da allora compra quelle degli altri, per avere la casa piena.
// Alla 58 Zelinda trova sua madre che apparecchia per la domenica. Credeva che avesse smesso di aspettarla perché si era stufata. L'aveva venduta per pagarle gli studi.
// Le attese non sono solo da tenere o da rendere: si possono finire. Basta arrivare. Lo si capisce con Settimia, che aspetta di essere trovata a nascondino.
// A che punto si è in S.flags.attoOc (0-5), cose viste in visOc (t<atto><chi>: con chi si è parlato), che cosa si è risposto a tavola in cenaOc, finale in finOc.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { oca } from '../oca.js';
import { tavola } from '../tavola.js';

export const PALCHI68 = {};
const palco = async (C, id, ms = 500) => { await PALCHI68[id](C); await C.fade(0, ms); };
export const NOMI68 = { zelindaOc: 'Zelinda', conteOc: 'Conte Quondam', pancraziaOc: 'Pancrazia', leandraOc: 'Leandra', leandraVOc: 'Leandra', abelardoOc: 'Abelardo', ildebrandoOc: 'Ildebrando', tibaldoOc: 'Tibaldo', settimiaOc: 'Settimia', ernestaOc: 'Ernesta', ernestaVOc: 'Ernesta' };
const F = k => S.flags?.[k];
export const attoOc = () => F('attoOc') || 0, vistoOc = k => !!F('visOc')?.[k];
export const OBIETTIVI68 = ['Mettiti sulla casella uno, quando vuoi cominciare', 'Prendi il treno che non arriva', 'Trova la scala per uscire dalla locanda', 'Trova come si esce dal pozzo', 'Leggi il cartellino della sedia in fondo alla strada', 'Siediti a tavola'];
// La terza risposta c'è solo per chi ha chiesto a tutti e tre chi aspettavano
export const CHI = ['t1leandraOc', 't2abelardoOc', 't4settimiaOc'], saChi = () => CHI.every(vistoOc);
const lotta = async (C, id, squadra) => { S.party = squadra; healAll(); await C.battle(id); S.party = ['zelindaOc']; healAll(); };
const DUE = ['zelindaOc', 'pancraziaOc'], TRE = [...DUE, 'tibaldoOc'];

// ---------------------------------------------------------------- Le partite: i dadi sono già usciti, si sceglie in che ordine spenderli
export const TAVOLI = [
  { titolo: 'Dalla 1 alla 6', dice: 'Due dadi già tirati. Bisogna fermarsi sulla 6, precisi. Chi si ferma sulla sedia perde il dado più basso.', da: 1, a: 6, dadi: [1, 4], cas: { 2: ['sosta'] }, fatto: 'Sei, giusto. Il pavimento della casella è bagnato. Anche il soffitto.' },
  { titolo: 'Dalla 6 alla 19', dice: 'Su un\'oca si rifà lo stesso numero. Se il numero è di troppo, si torna indietro di quello che avanza.', da: 6, a: 19, dadi: [1, 4, 4, 2], cas: { 7: ['oca'], 12: ['oca'], 14: ['sosta'] }, fatto: 'Diciannove. C\'è un campanello da locanda, ma per suonarlo bisogna chinarsi.' },
  { titolo: 'Dalla 19 alla 31', dice: 'La buca riporta alla 19, ed è lì apposta. Quattro dadi, e non è detto che servano tutti.', da: 19, a: 31, dadi: [1, 4, 3, 2], cas: { 22: ['sosta'], 25: ['oca'], 27: ['oca'], 29: ['buca', 19] }, fatto: 'Trentuno. Nel tabellone c\'è disegnato un pozzo. Da vicino è molto più largo.' },
  { titolo: 'Dalla 42 alla 58', dice: 'Il ponte porta avanti di tre. Cinque dadi, sedici caselle, e una sedia messa proprio dove dà fastidio.', da: 42, a: 58, dadi: [3, 2, 3, 3, 1], cas: { 47: ['oca'], 49: ['ponte', 52], 56: ['oca'], 57: ['sosta'] }, fatto: 'Cinquantotto. Si sente odore di ragù.' },
];
const gioca = async (C, n) => { (S.flags.dadiOc ||= [])[n] = (await oca(TAVOLI[n])).v; };

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE68 = [
  { registro: ['Nel registro dei debiti ogni riga finisce con «pagato». La cifra non c\'è mai. Una riga dice: «E. Arpa, per gli studi di una figlia».', `| Un registro alto quanto un bambino. Mezza valle ha chiesto soldi in prestito al Conte, e mezza valle li ha restituiti.
      | «L., merceria. Pagato.» «A. e I., locanda. Per il tetto. Pagato.» «E. Arpa, per gli studi di una figlia. Pagato.»
      zelindaOc s| Arpa. È mia madre.
      zelindaOc n| (Non me l'ha mai detto. ...Però ha pagato. Strano che non ci sia scritto quanto.)`],
    ritratto: ['Nel ritratto il Conte ha trent\'anni, e siede a una tavola apparecchiata per due. L\'altra sedia è vuota.', `| Il Conte a trent'anni, a una tavola apparecchiata per due. L'altra sedia è vuota, ma dipinta benissimo.
      zelindaOc n| Olio su tela, buona mano. Il pittore ha lavorato più sulla sedia che su di lui.`],
    vetrata: ['Dalla finestra si vede la fermata della corriera. Non c\'è una panchina, e non si ferma nessuno.', `| Dalla vetrata si vede il paese. La piazza, la fermata della corriera. La gente passa, saluta, tira dritto.
      zelindaOc n| Una volta c'era una panchina, lì. Ci stavano sempre in tre o quattro.
      | Guarda ancora un momento. In tutto il paese non c'è nessuno fermo.`] },
  { tabellone: ['Sul tabellone c\'è un treno solo: «Ore sei. In ritardo». Le lettere sono consumate dal troppo stare lì.', `| Un treno solo. «Ore sei.» E accanto: «In ritardo».
      zelindaOc n| Di quanto?
      | Il tabellone gira tutte le sue lettere, una per una, con grande impegno. Alla fine scrive: «Un po'».`],
    ombrello: ['Gli ombrelli stanno per terra, aperti a rovescio. Qui l\'acqua parte dalle pozzanghere e va in cielo.', `| L'acqua si stacca dalle pozzanghere, una goccia alla volta, e sale. Gli ombrelli sono per terra, col manico in su: servono a tenere asciutto il cielo.
      zelindaOc n| (Un metro di pioggia, al contrario. Valore commerciale: nessuno. Peccato.)`],
    valigia: ['Una valigia pronta da anni. Dentro c\'è un vestito buono e due biglietti, uno di andata per chi arriva.', `| Una valigia piccola, chiusa bene. La polvere ha fatto il giro delle cinghie.
      | Dentro c'è un vestito buono, piegato da qualcuno che ci teneva, e un panino. Il panino è fresco.
      zelindaOc s| Fresco?
      pancraziaOc n| Lo rifà tutte le sere. Metti che arriva.`] },
  { letto: ['Nella stanza numero due il letto è sul soffitto, rifatto. Il cuscino non cade: aspetta.', `| Sopra la testa di Zelinda, a rovescio, c'è un letto rifatto. Lenzuola pulite, un mazzetto di lavanda che pende all'insù.
      zelindaOc n| Per chi è?
      | Il cartellino sulla porta dice: «Ildebrando. Quando si decide».`],
    lampadario: ['Il lampadario cresce dal pavimento come un cespuglio. A quanto pare, è il pavimento che sbaglia.', `| Un lampadario spunta dal pavimento, coi bracci in su, come un cespuglio di ottone. Qualcuno ci ha girato intorno per anni: c'è il sentiero.
      pancraziaOc n| Attenta a dove mette i piedi. Tecnicamente quello è il soffitto.
      zelindaOc n| E noi?
      pancraziaOc n| Noi siamo ragni. È una casella difficile, la gente la ricorda poco volentieri.`],
    orologio: ['L\'orologio della locanda è appeso a testa in giù e va benissimo. Segna l\'ora in cui uno dei due avrebbe chiesto scusa.', `| Un orologio a testa in giù. Le lancette vanno per il verso giusto, cioè al contrario.
      | Sul quadrante, al posto del dodici, c'è scritto a matita: «Ormai».`] },
  { barchetta: ['Le barchette sono lettere piegate. Cominciano tutte allo stesso modo: «Se non rispondi, passo io».', `| Le onde sono fogli, piegati e ripiegati, che arrivano a riva con un rumore di cassetto. Una barchetta si ferma contro la scarpa di Zelinda.
      | È una lettera. «Se non rispondi, passo io.» La data è di vent'anni fa.
      tibaldoOc n| Cominciano tutte così. Poi non passava mai nessuno.`],
    secchio: ['Il secchio del pozzo scende dall\'alto, vuoto, e risale. Porta solo quello che pesa meno di un rimpianto.', `| Un secchio scende dall'alto, legato a una corda che non finisce. Tocca il mare di carta, si riempie di fogli, risale.
      zelindaOc n| Ci si può salire?
      tibaldoOc n| Provato. Scende. È un secchio educato, ma ha le sue idee.`],
    regolamento: ['La regola del pozzo: «Chi cade nel pozzo ci resta finché non arriva un altro. Allora esce, e ci resta l\'altro».', `| Un cartello di legno, piantato nella carta.
      | «Trentuno, il Pozzo. Chi ci cade resta finché non arriva un altro. Allora esce, e resta l'altro.»
      zelindaOc n| Un altro. Non dice *chi*.
      | La rilegge. Da perito, le frasi scritte in fretta le ha sempre pagate bene.`] },
  { casa: ['Le case di questa città sono fatte di sedie. Dentro non c\'è nessuno: ci sono altre sedie.', `| Case di sedie, coi tetti di sedie. Alle finestre, sgabelli. Quando Zelinda parla si girano tutte, piano, verso di lei.
      zelindaOc n| Buongiorno.
      | Un migliaio di gambe si rimette a posto, con un rumore di fine messa.`],
    poltrona: ['Una sedia grande come un campanile. Da lassù qualcuno guardava se arrivava una barca.', `| Una sedia alta come un campanile. Sul sedile c'è una coperta, un cannocchiale, e il segno di qualcuno.
      | Cartellino: «M. R., un figlio in marina. Quattro anni».
      tibaldoOc t| La conoscevo, la signora. Adesso va in montagna. Dice che il mare non le dice niente.`],
    sgabello: ['Uno sgabello da corridoio. Il cartellino dice: «Il dottore. Una notte sola». È il più consumato di tutti.', `| Uno sgabello basso, da corridoio. Il legno è consumato fino al bianco.
      | Cartellino: «Il dottore che esce e dice qualcosa. Una notte sola».
      zelindaOc n| Una notte. E guarda com'è ridotto.
      pancraziaOc n| Ci sono notti molto lunghe. Quello il Conte l'ha pagato il doppio.`] },
  { piatti: ['Due piatti, due bicchieri. Il secondo piatto è coperto da un altro piatto, a rovescio, perché resti caldo.', `| Due piatti, due bicchieri, il tovagliolo buono. Il secondo piatto è coperto con un altro piatto, a rovescio.
      zelindaOc n| (Lo faceva sempre. Io arrivavo alle tre, alle quattro. E sotto era ancora caldo.)`],
    calendario: ['Sul calendario le domeniche sono cerchiate. Tutte, per nove anni, senza saltarne una.', `| Un calendario della ferramenta. Le domeniche sono cerchiate in rosso.
      | Zelinda alza il foglio. Sotto ce n'è un altro, e un altro. Nove anni di domeniche. In qualcuna c'è scritto, piccolo: «venuta».
      zelindaOc t| Non sono tante.`],
    pentola: ['L\'acqua bolle. La pasta è lì accanto, pesata, e non è stata buttata: si butta quando si sentono i passi.', `| L'acqua bolle. La pasta è lì accanto, già pesata, dentro un piatto.
      | Non è stata buttata. Mamma la buttava quando sentiva i passi sulle scale. Mai prima. Diceva che così non scuoceva nessuno dei due.`] },
];
// ---------------------------------------------------------------- Chi c'è in giro, atto per atto: a la prima volta, b le altre
export const GENTE68 = [
  { conteOc: { a: `conteOc n| Ho settantun anni, signora Arpa, e nessun erede. Vorrei sapere quanto vale, prima di decidere a chi lasciarlo.
      zelindaOc n| Un pavimento dipinto? Tre, quattrocento corone. Di più se lo stacca intero.
      conteOc f| Lei ha guardato la prima casella. Ce ne sono altre sessantadue.
      | Lo dice come si dice «le faccio vedere il giardino».`, b: `conteOc n| Faccia con comodo. Qui nessuno ha fretta. È la cosa che mi è riuscita meglio.` },
    pancraziaOc: { a: `| Un'oca con un nastro blu e un fischietto. Sta in piedi accanto al tabellone, come un usciere.
      pancraziaOc n| Pancrazia. Arbitro, custode e regolamento vivente. Buongiorno.
      zelindaOc s| Lei parla.
      pancraziaOc n| Anche lei. Andiamo avanti.
      pancraziaOc n| Una cosa sola: io rispondo sempre la verità, ma ogni domanda costa un giro. Quindi ci pensi bene.
      zelindaOc n| Quanto bene?
      pancraziaOc g| Un giro.`, b: `pancraziaOc n| No, non sono in vendita. Me lo chiedono tutti, verso Natale.` } },
  { leandraOc: { a: `| Una ragazza seduta dritta, col cappello in grembo. Non si volta: guarda i binari.
      zelindaOc n| Aspetta il treno?
      leandraOc n| Aspetto *uno* sul treno. Quello delle sei.
      zelindaOc n| Chi?
      leandraOc f| Tibaldo. Fa il postino. Ha le orecchie a sventola, e ha detto: torno con quello delle sei.
      | La pioggia le sale intorno, piano, senza bagnarla.
      zelindaOc n| E da quanto aspetta?
      leandraOc n| Che ore sono?
      zelindaOc n| Le sei meno cinque.
      leandraOc f| Allora da poco.`, b: `leandraOc n| Se lo vede, gli dica che il panino è col formaggio. Così allunga il passo.` } ,
    pancraziaOc: { a: `zelindaOc n| Posso dirle che non arriva?
      pancraziaOc n| Può. Glielo hanno detto in quattro.
      zelindaOc n| E lei?
      pancraziaOc n| Ha offerto a tutti metà del panino.
      zelindaOc n| (In vent'anni ho stimato di tutto. Una cosa così non saprei da che parte prenderla.)`, b: `pancraziaOc n| Le piume, prima che lo chieda, si asciugano dal basso.` } },
  { abelardoOc: { a: `| L'oste è l'unico coi piedi dove li ha Zelinda. Spolvera il lampadario con una scopa, dal basso.
      abelardoOc n| Benvenuta! Si figuri che c'è ancora chi sostiene che il pavimento sia *quello*.
      | Indica il letto, sopra di loro.
      zelindaOc n| Chi?
      abelardoOc a| Mio fratello Ildebrando. Abbiamo costruito la locanda in due. Io da qui, lui da lì. Ci siamo incontrati a metà, e nessuno dei due ha voluto girarsi.
      zelindaOc n| E adesso?
      abelardoOc n| Adesso aspetto che venga a dire che aveva torto. Gli tengo la stanza.
      zelindaOc n| È da tanto?
      abelardoOc t| La minestra l'ho già riscaldata parecchie volte.`, b: `abelardoOc n| Se dice «avevamo torto tutti e due» va bene lo stesso. Ma non glielo faccia sapere.` } ,
    pancraziaOc: { a: `zelindaOc n| Chi dei due è a testa in giù?
      pancraziaOc n| Questa è una domanda. Costa un giro.
      zelindaOc n| Allora non gliel'ho fatta.
      pancraziaOc f| Sta imparando.`, b: `pancraziaOc n| Le oche il problema non ce l'hanno. Dove si atterra, quello è sotto.` } },
  { tibaldoOc: { a: `| Un uomo pesca, seduto in una barca fatta con una raccomandata. Ha una divisa da postino, e due orecchie importanti.
      tibaldoOc s| Un'altra pedina! Oh, no. Cioè: *oh, sì*. Cioè: mi dispiace molto per lei.
      zelindaOc n| Perché?
      tibaldoOc n| Perché adesso io esco, e resta lei. È la regola. Undici anni, che aspetto. E adesso che è arrivata mi sembra una carognata.
      | Rimette giù la canna. Non si alza.
      tibaldoOc n| Facciamo che non l'ho vista.
      zelindaOc n| Ma lei che cosa ci fa, qui dentro?
      tibaldoOc t| Cercavo una cosa. Non era mia, era per una persona. ...Lasci stare. Le piace il pesce di carta?`, b: `tibaldoOc n| Oggi abboccano le cartoline. Le raccomandate vogliono la firma.` } },
  { settimiaOc: { a: `| Sotto una sedia c'è una bambina accovacciata, con le mani sulla bocca.
      settimiaOc n| *Shh.* Se no mi trovano.
      zelindaOc n| Chi?
      settimiaOc n| Mio fratello. Sta contando fino a cento.
      zelindaOc n| E a quanto è arrivato?
      | La bambina ci pensa. Si vede che ci ha già pensato altre volte.
      settimiaOc t| È lento, a contare.
      @wait 500
      | Zelinda posa la valigetta. Si china, con le ginocchia che scricchiolano, e infila la testa sotto la sedia.
      zelindaOc n| Trovata.
      @wait 500
      settimiaOc s| ...
      settimiaOc r| Ci hai messo *tantissimo!*
      | Schizza fuori e corre, ridendo, verso un muro che dev'essere la tana. Non ci arriva: a metà strada non c'è più.
      | Resta la sedia. È una sedia normale, e non si gira più verso nessuno.
      pancraziaOc s| Questo... non è nel regolamento.`, b: `| Una sedia normale. Zelinda ci passa accanto in punta di piedi lo stesso.` } ,
    tibaldoOc: { a: `tibaldoOc n| Io la posta qui la porterei volentieri. Il guaio è che non c'è un campanello. Solo sedie.
      zelindaOc n| E a chi la porterebbe?
      | Tibaldo si tasta la tasca della divisa, quella col bottone. Il bottone è chiuso.
      tibaldoOc t| A nessuno. Era così, per dire.`, b: `tibaldoOc n| Quella rossa mi ha fatto l'occhiolino. Le sedie non hanno occhi, lo so. Però me l'ha fatto.` },
    pancraziaOc: { a: `zelindaOc n| Chi ci stava seduto, qui?
      pancraziaOc n| Nessuno. Sono le sedie di chi doveva arrivare.
      | Lo dice piano. È la prima volta che abbassa la voce.`, b: `pancraziaOc n| Non si sieda. Non è vietato. È che poi le viene comodo.` } },
  { ernestaOc: { a: `| È di spalle, davanti ai fornelli. Il grembiule a quadri, quello con la bruciatura a forma di stivale.
      | Non si gira. Ha tre anni di meno, e i capelli ancora mezzi neri.
      ernestaOc n| Siediti, che è pronto.
      zelindaOc t| (Non lo dice a me. Lo dice a chi arriva la domenica.)
      | Zelinda resta in piedi. Dalla finestra si sente una corriera che non c'è.`, b: `ernestaOc n| Siediti, che è pronto.` } },
];
// ---------------------------------------------------------------- L'inizio: la villa, il pavimento, l'incarico
export async function apertura(C) {
  await palco(C, 'villa', 700);
  await D(C, `
    | Villa Quondam, ultimi giorni d'inverno. Zelinda Arpa è arrivata per stimare un'eredità, con un metro, una lente e un'ora di ritardo.
    conteOc n| La aspettavo per le otto.
    zelindaOc n| Lo so. Mi scusi. La corriera...
    conteOc f| No, no. È meraviglioso. Qui non è *mai* in ritardo nessuno.
    zelindaOc n| (In vent'anni di lavoro me ne hanno dette tante. Questa no.)
    | Le mostra il salone. Non ci sono mobili. C'è un pavimento.
    | Una strada dipinta gira su sé stessa, dal muro fino al centro. Sessantatré caselle. Un gioco dell'oca grande come una piazza.
    zelindaOc n| È questo, da stimare?
    conteOc n| È questo.
    zelindaOc n| E come si stima un gioco?
    conteOc n| Come un vestito, signora. Bisogna *entrarci*.`);
}
// ---------------------------------------------------------------- Dalla villa alla casella 6
export async function prima(C) {
  await palco(C, 'uno');
  await D(C, `
    | Zelinda mette un piede sulla uno, poi l'altro. La vernice è tiepida.
    pancraziaOc n| I dadi li ha tirati il Conte, tanti anni fa. Sono usciti quelli che sono usciti. A lei tocca decidere *in che ordine* usarli.
    zelindaOc n| Allora non è fortuna.
    pancraziaOc n| No. È contabilità. Contenta?
    zelindaOc f| Moltissimo.`);
  await gioca(C, 0);
  await palco(C, 'arrivo', 700);
  await D(C, `
    | Il salone non c'è più. C'è una stazione, di sera, sotto un cielo color ardesia. E piove dal basso.
    zelindaOc s| ...
    | Tocca una colonna. Fredda. Batte due volte con le nocche.
    zelindaOc n| Ghisa. Vera.
    pancraziaOc n| Che cosa si aspettava?
    zelindaOc n| Un trucco.
    pancraziaOc n| I trucchi sono al piano di sotto. Qui ci abitano.`);
}
// ---------------------------------------------------------------- La stazione: chi arriva dopo ricomincia
export async function seconda(C) {
  await palco(C, 'binario');
  await D(C, `
    @sfx fischio
    | Un treno, alla fine, arriva. Leandra si alza in piedi, si aggiusta il cappello. Le porte si aprono.
    | Scendono tre segnaposti di legno, alti due metri. Rosso, verde e giallo. Leandra si risiede.
    leandraOc n| Non era questo.
    pancraziaOc n| Ah. Le altre pedine. Giocano da un pezzo, e non hanno mai vinto. Sono un po' tese.
    zelindaOc n| Che cosa vogliono?
    pancraziaOc n| La casella. In due non ci si sta. Chi perde ricomincia dalla uno.
    zelindaOc n| E lei, da che parte sta?
    | L'oca si toglie il fischietto, e lo appende a un ombrello.
    pancraziaOc d| L'arbitro non può giocare. Ma può *cadere addosso* a qualcuno.`);
  await lotta(C, 'pedineOc', DUE);
  await palco(C, 'binario');
  await D(C, `
    | I tre segnaposti rotolano sul binario e si allontanano, con dignità. Il treno se ne va vuoto.
    leandraOc n| Domani è quello buono.
    zelindaOc n| Come fa a dirlo?
    leandraOc f| Oggi non lo era.
    | Zelinda apre il taccuino delle stime, alla voce «stazione». Resta con la matita per aria, e lo richiude.`);
  await gioca(C, 1);
  await palco(C, 'locanda', 700);
  await D(C, `
    | Una locanda appesa nel buio. Le stanze sono a testa in giù, coi letti in alto, le sedie in alto, le scarpe in alto in fila.
    abelardoOc f| Una singola? Le do la quattro. Per dormire ci si butta.`);
}
// ---------------------------------------------------------------- La locanda: si esce per una scala che va nella direzione sbagliata
export async function terza(C) {
  await palco(C, 'scala');
  await D(C, `
    | La scala sale verso il pavimento degli altri. O scende. Dipende da chi la racconta.
    abelardoOc n| Se in giro vede mio fratello, non gli dica che lo aspetto. Gli dica che la minestra si fredda.
    zelindaOc n| Non fa prima a girarsi lei?
    abelardoOc n| Certo che faccio prima. È per questo che non lo faccio.
    | A metà scala Zelinda si ferma. Ne ha viste tante, di case. Lo capisce dai cuscini, quando una stanza è per qualcuno.
    zelindaOc n| Mia madre faceva così. La domenica. Io arrivavo sempre tardi, e lei teneva il piatto in caldo.
    pancraziaOc n| Faceva?
    zelindaOc n| Tre anni fa sono arrivata alle quattro, e la tavola era sparecchiata. «Ah, sei tu», mi ha detto. «C'è del pane.»
    zelindaOc n| Gentile. Come con un rappresentante.
    | Fa un gradino, poi un altro.
    zelindaOc n| Uno si stufa, a un certo punto. È normale. Adesso ci vado per le feste.
    | Pancrazia apre il becco. Poi lo richiude. Per un arbitro è una fatica.`);
  await gioca(C, 2);
  await palco(C, 'pozzo', 700);
  await D(C, `
    @sfx wind
    | Zelinda cade per un po'. Non si fa male: atterra su qualcosa che fruscia.
    | È un mare. Un mare di carta scritta, con le onde piegate a mano. Lontano, sopra, c'è un cerchio di luce grande come una moneta.`);
}
// ---------------------------------------------------------------- Il pozzo: «finché non arriva un altro»
export async function quarta(C) {
  await palco(C, 'oche');
  await D(C, `
    zelindaOc n| Pancrazia. La regola dice: chi c'è esce, quando arriva un altro.
    pancraziaOc n| Sì.
    zelindaOc n| Un altro *giocatore*?
    pancraziaOc n| Dice «un altro». È scritta male. Me ne lamento da anni.
    zelindaOc n| E un'oca è un altro?
    | Silenzio. Il secchio si ferma a mezz'aria.
    pancraziaOc n| Un'oca è... tecnicamente...
    | Dall'alto si affaccia un becco. Poi un altro. Nel tabellone, di oche, ce ne sono quattordici.
    @sfx borsa
    | Ne cade una. Tibaldo esce. Ne cade un'altra: esce Zelinda. Ne cade un'altra: esce la prima. E poi tutte, in fila, una dentro e una fuori.
    tibaldoOc s| Undici anni! *Undici anni*, e bastava leggere bene!
    zelindaOc n| Non se la prenda. Ci campo, con quelli che non leggono bene.
    | L'ultima resta giù, da sola. Si guarda intorno, trova la canna da pesca, e si accomoda. Sembra contenta.`);
  await palco(C, 'sedie', 700);
  await D(C, `
    | Alla quarantadue di solito c'è un labirinto. Questo è fatto di sedie. Case, strade, un campanile: solo sedie, e nessuno seduto.
    tibaldoOc n| Sono undici anni che voglio sedermi su una sedia. Adesso non mi va.${vistoOc('t1leandraOc') ? `
    | Zelinda lo guarda. La divisa, le orecchie.
    zelindaOc n| (Il postino. Quello delle sei.)
    zelindaOc n| Tibaldo... alla casella sei c'è una ragazza col cappello.
    tibaldoOc s| Alla *sei*? Io la sei l\'ho saltata. Ho fatto nove, e sono andato dritto alla dieci.
    | Si siede per terra, piano, in mezzo a tutte quelle sedie.
    tibaldoOc t| Ventitré caselle. Era ventitré... no. Venticinque. Era venticinque caselle più indietro.
    zelindaOc n| Che cosa ci fa lì?
    tibaldoOc t| Non è lei. Lei ha una merceria in paese, sta benissimo. Quella è... *quello che aspettava*.` : ''}`);
}
// ---------------------------------------------------------------- La città di sedie: con che cosa pagano
export async function quinta(C) {
  await palco(C, 'cartellino');
  await D(C, `
    | In fondo alla strada c'è una sedia da cucina, impagliata, con una gamba aggiustata col fil di ferro. Zelinda quel fil di ferro lo conosce.
    | Ce l'ha messo lei. Aveva undici anni.
    | Cartellino: «E. Arpa. La figlia, la domenica. Nove anni».
    @wait 600
    zelindaOc d| Pancrazia. Con che cosa pagano, il Conte?
    pancraziaOc n| Questa domanda costa un giro.
    zelindaOc n| Se lo prenda.
    pancraziaOc n| Il Conte presta corone. Chi non ne ha da ridare, paga con un'*attesa*. Una sola, quella che vuole lui. Firma, e non aspetta più.
    zelindaOc n| E poi?
    pancraziaOc n| E poi niente. Escono leggeri. Qualcuno fischietta. Qui dentro rimane il resto.
    tibaldoOc t| Io ero in ritardo di due anni. Sono sceso dal treno, sono entrato in merceria, e lei mi ha detto: «Buonasera. Desidera?»`);
  await D(C, `
    | Zelinda tiene il cartellino fra due dita. Gli studi di una figlia. Nove anni di domeniche.
    zelindaOc t| Non si era stufata.
    | Stacca il cartellino. Tutte le sedie della città, insieme, smettono di scricchiolare.
    pancraziaOc s| Quello non si stacca!
    zelindaOc d| È una stima. Sto verificando la merce.`);
  await lotta(C, 'sedieOc', TRE);
  await palco(C, 'cartellino');
  await D(C, `
    | Le sedie tornano al loro posto. Una zoppica.
    tibaldoOc n| E adesso dove va?
    | Dietro il cartellino c'è un numero: cinquantotto.
    pancraziaOc n| Alla cinquantotto c'è lo Scheletro. Chi ci arriva ricomincia da capo. Non ci va nessuno volentieri.
    zelindaOc n| Io ci sono già stata. Tutte le domeniche.`);
  await gioca(C, 3);
  await palco(C, 'ingresso', 700);
  await D(C, `
    | Una porta con lo spioncino. Quattro scalini, il terzo che balla. Non c'è niente di strano, in questa casella. È la più strana di tutte.
    | Tibaldo e Pancrazia restano sul pianerottolo. Pancrazia si pulisce le zampe sullo zerbino.`);
}
// ---------------------------------------------------------------- La cucina: a tavola con chi aspetta, poi il Dado
const PRANZO = [
  { dice: 'Sei in ritardo.', risp: ['«Di quanto?»', '«Scusa. Il lavoro.»', '«Lei non è mia madre.»'], r: [
    'ernestaOc n| Un po\'. L\'acqua bolle ancora, quindi va bene.', 'ernestaOc n| Lo so, il lavoro. Mangi, almeno? ...Non rispondere, si vede.', '| La donna ci pensa, con la pasta in mano.\n      ernestaOc n| No. Lei adesso sarà fuori, a fare quello che vuole. Io sono la domenica. Siediti lo stesso.'],
    t: '| Butta la pasta. Nove minuti, dice la scatola. Lei la scola a otto.' },
  { dice: 'Non serve che dici niente. Mi basta sentire la porta.', risp: ['«Perché non mi hai mai detto di venire prima?»', '«Che cosa facevi, mentre aspettavi?»', '«Mi dispiace.»'], r: [
    'ernestaOc n| E tu saresti venuta prima. E saresti andata via prima.', 'ernestaOc f| Ah, tutto! La maglia, la radio. Aspettare è la metà bella. Uno stira, e intanto sta aspettando.', 'ernestaOc n| Di che? Tu arrivavi. C\'è gente che ha una sedia grande così, e non arriva nessuno.'],
    t: '| Le versa l\'acqua. Un dito meno dell\'orlo, come si fa coi bambini.' },
];
export async function sesta(C) {
  await palco(C, 'tavola'); S.flags.cenaOc = [];
  await D(C, `| Zelinda si siede. La sedia ha una gamba aggiustata col fil di ferro. Regge.\n    ernestaOc n| Sei in ritardo.`);
  for (const [i, q] of PRANZO.entries()) { if (i) await D(C, `ernestaOc n| ${q.dice}`); let r = -1; for (let k = 0; k < 2 && r < 0; k++) r = await tavola({ chi: 'ernestaOc', dice: q.dice, risp: q.risp, passo: k, passi: 2 }); S.flags.cenaOc.push(r); await D(C, r < 0 ? q.t : q.r[r]); }
  await D(C, `
    | Mangiano. È il ragù della domenica, un po' troppo salato. Era sempre un po' troppo salato.
    @wait 600
    ernestaOc n| Il secondo piatto è per il viaggio. L'ho coperto.
    | Un piatto, con un altro piatto sopra, a rovescio. Scotta.
    zelindaOc n| Posso portarlo via?
    ernestaOc n| È tuo. È da un po' che è pronto.
    @sfx quake
    | Zelinda lo prende con due mani. Il lampadario trema. Sul pianerottolo, qualcosa di molto grosso sale le scale. Rotolando.`);
  await palco(C, 'dado');
  await D(C, `
    | Fuori non c'è più il pianerottolo. C'è il salone, enorme, con tutte le caselle. E in mezzo un dado di legno alto come una carrozza.
    pancraziaOc n| Il Dado del banco. Quello che sta in una casella, in quella casella *resta*. Non è cattivo. È fiscale.
    tibaldoOc n| Quanto può fare, al massimo?
    pancraziaOc n| Sei. Ma con convinzione.
    zelindaOc d| Tibaldo, mi tenga il piatto. Dritto.
    tibaldoOc d| Ho portato pacchi per dodici anni, signora. Non se ne accorgerà nemmeno il sugo.`);
  await lotta(C, 'dadoOc', TRE);
  await palco(C, 'dadoG');
  await D(C, `
    | Il Dado oscilla su uno spigolo. Ci pensa a lungo. Poi si ferma, e la faccia in alto è un cinque.
    pancraziaOc n| Cinquantotto più cinque.
    zelindaOc n| Sessantatré.
    | Il piatto è intero. È ancora caldo.`);
  await ultima(C);
}
// ---------------------------------------------------------------- La 63: chi arriva trova chi lo aspetta
async function ultima(C) {
  await palco(C, 'ultimaCasella', 800);
  await D(C, `
    | L'ultima casella è vuota. Un pavimento bianco, e il Conte seduto su uno sgabello. C'è posto per molta gente.
    conteOc n| Precisa. Complimenti. Quanto vale, allora?
    zelindaOc a| Lei si è preso le domeniche di mia madre.
    conteOc n| Me le ha date. Le dovevano fare molto male: quando è uscita di qui cantava. Escono tutti così. Io presto denaro, e tolgo un peso. Conosce una banca più gentile?
    zelindaOc n| E perché non le butta?
    | Il Conte si guarda le mani.
    conteOc n| La regola della sessantatré è semplice: chi arriva in fondo trova chi lo aspetta. Io ci sono arrivato quarant'anni fa. Con un sei e un tre. Ero così contento.
    @wait 500
    conteOc n| Ho aspettato un'ora buona, prima di capire.
    conteOc n| Allora ho pensato che le attese degli altri, quelle che a loro davano fastidio... Le ho messe nelle stanze migliori. Non è come averne una propria. Però, la sera, la casa è piena.`);
  await D(C, `
    | Pancrazia non fischia. Tibaldo guarda per terra.
    conteOc n| Non mi pento, sa. Non credo di aver fatto male i conti. Volevo solo che li controllasse qualcuno.
    | Zelinda posa il piatto sulle ginocchia. Nel taccuino, alla voce «totale», non c'è ancora scritto niente.`);
  const terza = saChi(); await D(C, terza ? `zelindaOc n| (Un treno delle sei. Una minestra. Una bambina sotto una sedia: ho detto «trovata», e non c'era più niente da aspettare.)` : `zelindaOc n| (Là dentro ce n'erano altre, di persone. A qualcuna non ho nemmeno chiesto chi aspettava.)`);
  const n = await C.choose('Che cosa ne fa, Zelinda, delle attese?', ['«Io mi riprendo la mia.» Un piatto solo.', '«Le apra tutte.» Ognuno si riprende la sua.', ...(terza ? ['«Un\'attesa si può finire.» Una per una.'] : [])]);
  S.flags.finOc = n; await [mia, tutte, finite][n](C); await fineOc(C, n);
}
async function mia(C) {
  await D(C, `
    conteOc n| È regolare. Il debito era suo, lo può riscattare. Che cosa mi dà?
    zelindaOc n| La stima. Il pavimento vale quattrocento corone. Il resto non si vende, perché nessuno sa di averlo perso.
    | Il Conte annuisce, e fa un segno su un registro.
    conteOc n| Se passa di qui, qualche volta...
    zelindaOc n| Non glielo prometto. Lo sa meglio di me, che cosa succede a prometterlo.`);
  await palco(C, 'casaVera', 700);
  await D(C, `
    | È un martedì. Zelinda sale quattro scalini, e il terzo balla.
    ernestaVOc n| Ah, sei tu. C'è del pane.
    | Le mette davanti il piatto coperto. Ernesta lo guarda. Alza quello di sopra, piano, perché scotta.
    @wait 800
    | Sta lì un bel po', col vapore in faccia.
    ernestaVOc a| Ma ti sembra l'ora di arrivare?
    zelindaOc t| No.
    ernestaVOc n| Tre anni, Zelinda.
    zelindaOc t| Lo so.
    | Ernesta prende l'altro piatto. L'acqua, sul fuoco, bolle già.`);
}
async function tutte(C) {
  await D(C, `
    zelindaOc d| Le apra tutte. Stasera.
    conteOc n| Non mi ringrazieranno. Non ringrazieranno nemmeno lei.
    zelindaOc n| Non sono qui per i ringraziamenti. Sono un perito. La merce non corrisponde alla ricevuta.
    | Il Conte guarda la casa piena, un'ultima volta. Poi batte le mani, due colpi, come si fa coi piccioni.`);
  await palco(C, 'paeseNotte', 700);
  await D(C, `
    @sfx wind
    | Quella notte in paese si accende una finestra. Poi un'altra. Poi tutte.
    | Una donna in vestaglia attraversa la piazza coi capelli sciolti. Va alla stazione, perché sono le sei meno cinque di qualunque giorno. Dietro di lei, un postino corre più forte che può.
    leandraVOc a| *Tibaldo!* Tredici anni!
    tibaldoOc t| Lo so! Lo so! Il panino com'è?
    | Una vecchia che adesso va in montagna si è fermata alla finestra che dà sul mare. A lei non arriverà nessuno, e adesso lo sa di nuovo.
    @wait 700
    | Qualcuno ha maledetto Zelinda, quella notte. Qualcuno le ha baciato le mani. Un paio di volte è stata la stessa persona.
    | La mattina dopo, alla fermata, avevano già rimesso la panchina.`);
  await palco(C, 'casaVera', 700);
  await D(C, `
    ernestaVOc n| Ho acceso l'acqua. Non so perché, è mercoledì.
    zelindaOc n| Buttala, la pasta. Sono arrivata.`);
}
async function finite(C) {
  await D(C, `
    zelindaOc n| Lei è partito da un'idea sbagliata. Che un'attesa si possa solo tenere, o togliere.
    conteOc n| E che altro si può fare?
    zelindaOc n| *Arrivare.*
    | Il Conte non dice niente per un pezzo. È la prima voce del registro a cui non aveva pensato.
    zelindaOc d| Tibaldo. Che ore sono?
    tibaldoOc s| Le... Le sei meno due!
    zelindaOc d| La casella è la sei. Da qui si va in discesa. *Corra!*`);
  await palco(C, 'treno', 700);
  await D(C, `
    @sfx fischio
    | Il treno delle sei è in perfetto orario. Scende un uomo solo, con una divisa da postino e il fiatone.
    leandraOc f| Hai fatto tardi.
    tibaldoOc t| Un po'.
    leandraOc n| È col formaggio.
    | Gli dà il panino. La pioggia si ferma a mezz'aria, come se dovesse decidere. Poi, per la prima volta, cade.`);
  await palco(C, 'trenoGiu', 700);
  await D(C, `
    | Non c'è più nessuno, sul marciapiede. Sulla panchina resta un cappello. Tibaldo lo porta in paese quella sera stessa, in una merceria, a una signora che lo prova e dice: *strano, è della mia misura*.`);
  await palco(C, 'fratelli', 700);
  await D(C, `
    | Per Ildebrando c'è voluto di più. Zelinda l'ha trascinato per la manica fin sulla scala, e lì l'ha girato di peso.
    ildebrandoOc a| Io dico solo che il pavimento era *di là*.
    abelardoOc n| La minestra si fredda.
    ildebrandoOc n| ...Forse un po' avevo torto.
    abelardoOc f| Forse un po' anch'io. Siediti. No, *qui*.
    | La locanda si è spenta una stanza alla volta. L'ultima è stata la cucina.
    | Ci hanno messo tutta la primavera. Quelle che si potevano finire, le hanno finite. Le altre, Zelinda è andata a chiedere. Qualcuno ha detto: ridatemela, è mia.`);
  await palco(C, 'invito', 700);
  await D(C, `
    | Alla fine è rimasta una casella sola, bianca, e un signore su uno sgabello.
    conteOc n| La casa è vuota. Come prima.
    zelindaOc n| Domenica, all'una. Quattro scalini, il terzo balla. Mia madre fa il ragù. È un po' salato.
    conteOc s| ...E se non dovessi venire?
    zelindaOc n| Allora si fredda. Lei lo copre con un piatto.
    @wait 800
    conteOc n| All'una.
    zelindaOc n| All'una.`);
  await palco(C, 'casaVeraC', 700);
  await D(C, `
    | È arrivato alle undici, col cappello buono e le paste. Ha aspettato giù, vicino alla panchina, che si facesse l'una.
    | Dice che sono state le due ore più lunghe della sua vita. L'ha detto a tutti. L'ha raccontato per mesi.
    ernestaVOc n| E Zelinda?
    conteOc f| È in ritardo.
    | Lo dice come si dice: *è bel tempo*.
    @sfx passo
    | Passi sulle scale. Il terzo scalino. Ernesta butta la pasta.`);
}
async function fineOc(C, n) {
  chiudi('oca', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500);
  await C.card('Fine', storia('oca').fini[n]); await C.theEnd();
}
export const passi = [prima, seconda, terza, quarta, quinta, sesta];
