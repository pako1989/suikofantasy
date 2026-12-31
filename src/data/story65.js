// Buonasera a tutti e tre: dialoghi, segreti e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Candelora, una città a mezza strada fra Altariva e Portoventa. Quindici anni fa, durante la prima della stagione, è caduto il lampadario del teatro. Lucilla Serra lo accendeva: le dissero che aveva fatto due morti, e scappò. Non era morto nessuno.
// Che cosa è successo davvero: Cardone aveva venduto una catena usata con un anello rifatto; la contessa Eufemia aveva fatto abbassare il lampadario di due braccia, per farsi vedere il vestito; Serafino aveva pagato il controllo solo sulla carta. Ognuno conosce soltanto il suo pezzo, e crede di essere l'unico. Vieri, il suggeritore, che l'aveva cresciuta, le disse dei morti per farla fuggire prima che la arrestassero. È lui che ha scritto la lettera, quindici anni dopo.
// A che punto si è in S.flags.attoCn (0-2, i tre giorni), ore rimaste in oreCn, faccia in facciaCn, che cosa si è lasciato al cambio in restoCn, sospetto in sospCn, colloqui in dettoCn ('chi:faccia'), prove in proveCn, cose viste in visCn, quante volte si è usata ogni faccia in usoCn, chi le vuole bene in caroCn, finale in finCn.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';

export const PALCHI65 = {};
const palco = async (C, id, ms = 500) => { await PALCHI65[id](C); await C.fade(0, ms); };
export const NOMI65 = { lucillaCn: 'Lucilla', artemisiaCn: 'Donna Artemisia', doraCn: 'Dora', onorinaCn: 'Onorina', eufemiaCn: 'Contessa Eufemia', cardoneCn: 'Cardone', serafinoCn: 'Serafino', vieriCn: 'Vieri', brunettoCn: 'Brunetto', pippoCn: 'Pippo', zampaCn: 'Zampa' };
const F = k => S.flags?.[k];
export const FACCE = ['artemisiaCn', 'doraCn', 'onorinaCn'], ORE = 4;
export const NOMEF = { artemisiaCn: 'donna Artemisia', doraCn: 'Dora delle candele', onorinaCn: 'la signorina Onorina' };
export const attoCn = () => F('attoCn') || 0, vistoCn = k => !!F('visCn')?.[k], faccia = () => F('facciaCn') || 'doraCn', ore = () => F('oreCn') ?? ORE;
export const prove = () => Object.keys(F('proveCn') || {}), sospetto = () => F('sospCn') || 0;
export const obiettivo = () => { const o = ore(); return `Fai parlare chi sa, con la faccia giusta\n${o > 1 ? `Restano ${o} ore` : o ? 'Resta un\'ora' : 'È sera: vai all\'orologio'}`; };
export const cara = () => { const u = F('usoCn') || {}; return FACCE.reduce((a, k) => (u[k] || 0) > (u[a] || 0) ? k : a, FACCE[1]); };

// ---------------------------------------------------------------- Che cosa si guarda in piazza. [quello che resta scritto, quello che succede]
export const COSE65 = [
  { insegna: ['«Cardone, metalli e catene». Tiene la porta aperta anche d\'inverno. Dice che riconosce i clienti dal naso.', `| «Cardone. Metalli, catene, serrature.» La porta è spalancata, e fa freddo.
      lucillaCn n| Lo faceva anche allora. Diceva: «Il ferro buono non puzza». Annusava le chiavi. Annusava anche le persone.`],
    ventagli: ['La contessa Eufemia guarda le mani prima della faccia. Lo fa con tutti, dal re in giù.', `| Un manifesto della contessa Eufemia: «Ricevimento del giovedì. Si prega di portare i guanti».
      lucillaCn n| Le mani. Guardava quelle, sempre. A me diceva: «Poverina, che dita. Si vede che lavori».`],
    locandina: ['«Riapre il Teatro Lauri, a quindici anni dalla disgrazia». Serafino Lauri sente uno scalino che scricchiola dall\'ultima fila.', `| «Dopo quindici anni riapre il Teatro Lauri, con il suo nuovo, magnifico lampadario.»
      | Sotto, più piccolo: «Direzione Serafino Lauri, che non ha mai perso un passo».
      lucillaCn n| È vero. Stava a occhi chiusi in platea e diceva chi era entrato in scena. Dal passo.`] },
  { proverbio: ['Qui, quando uno rovina tutto, si dice: «Ha fatto come la Lucilla».', `| Un bambino fa cadere una pila di piatti. La madre alza gli occhi al cielo.
      | «Bravo. Hai fatto come la Lucilla.»
      @wait 700
      | Lui chiede chi è, la Lucilla. Lei ci pensa.
      | «Nessuno. Si dice così.»`],
    targa: ['Sulla targa del teatro ci sono i nomi dei presenti di quella sera. Trecentododici. Nessuno con la croce accanto.', `| Una targa di ottone: «A ricordo della sera del lampadario. Presenti in sala». Trecentododici nomi, in ordine alfabetico, perché ognuno ci teneva.
      | Li legge tutti. Ci mette un quarto d'ora. Cerca due croci.
      lucillaCn t| Nessuna. Neanche una gamba rotta. C'è scritto: «Un signore ha perso il cappello».`],
    corda: ['La corda del vecchio lampadario è ancora lì, tagliata a pezzi. La vendono come portafortuna, due corone al palmo.', `| Un banco vende pezzi di corda. «Quella vera! Del lampadario! Porta fortuna!»
      lucillaCn n| Fortuna a chi?
      | L'uomo ci pensa seriamente. Nessuno gliel'aveva mai chiesto.`] },
  { argano: ['Il lampadario nuovo pesa il doppio di quello vecchio. Per tirarlo su ci vogliono quattro persone. Per tenerlo, pure.', `| Dietro il teatro c'è l'argano nuovo. È bloccato. «Finché non arriva il pezzo si tira a mano», c'è scritto col gesso. «In quattro. Mai in tre.»`],
    banco: ['Stasera Serafino Lauri dà una cena. Ha ordinato ottantotto candele. Quelle del vecchio lampadario.', `| Il banco delle candele, quello di Dora. Sul conto c'è scritto: «Cena di casa Lauri, ottantotto».
      lucillaCn n| Ottantotto. Il numero se l'è ricordato.`],
    lettera: ['«Non è morto nessuno. Nessuno.» La carta odora di olio di lampada. Chi scrive fa la *esse* come la insegnano ai suggeritori: grande, per leggerla al buio.', `| Si siede sulla panca e la tira fuori dal mantello, piegata in quattro. L'ha letta tante volte che si apre da sola.
      | «Non è morto nessuno. Nessuno.» Senza firma.
      | Odora di olio di lampada. E le *esse* sono enormi, come le scrive chi deve leggere al buio.
      lucillaCn s| ...Come le scrive chi suggerisce.`] },
];
// Che cosa si può dimenticare quando si cambia faccia, e chi se ne accorge
export const RESTI = [['Le mani', 'eufemiaCn', 'le mani'], ['L\'odore', 'cardoneCn', 'l\'odore'], ['Il passo', 'serafinoCn', 'il passo']];
const SCOPRE = {
  eufemiaCn: `| La contessa abbassa gli occhi. Guarda le mani. Le guarda troppo a lungo.
      eufemiaCn n| Che curioso. Avrei giurato di averle già viste. Altrove.`,
  cardoneCn: `| Cardone arriccia il naso. Annusa una volta. Poi un'altra, piano.
      cardoneCn n| Quest'odore l'ho già sentito. Oggi. Ma addosso a un'altra persona.`,
  serafinoCn: `| Serafino è di spalle. Alza un dito.
      serafinoCn n| Aspetti. Rifaccia quei tre passi. ...No, niente. Mi era sembrata un'altra.`,
};
// ---------------------------------------------------------------- I colloqui: a chi si parla, con quale faccia. La faccia giusta dà la prova
export const GIUSTA = { eufemiaCn: 'doraCn', cardoneCn: 'onorinaCn', serafinoCn: 'artemisiaCn' };
export const PROVE65 = { eufemiaCn: 'La contessa Eufemia aveva fatto abbassare il lampadario di due braccia. Voleva che si vedesse il vestito.', cardoneCn: 'Cardone aveva venduto la catena per nuova. Era usata, con un anello rifatto.', serafinoCn: 'Serafino ha firmato il controllo della catena senza farlo. I soldi erano già finiti nei costumi.' };
export const PARLA = {
  eufemiaCn: {
    artemisiaCn: `eufemiaCn f| Donna Artemisia! Finalmente una che beve il vino prima di lodarlo.
      artemisiaCn n| E dopo averlo bevuto preferisco non lodarlo.
      | La contessa ride. È una risata arrugginita: si sente che non la usa.
      artemisiaCn n| Mi parlavano di quella sera. Del lampadario.
      eufemiaCn n| Ah, no, cara. Fra signore non si parla di disgrazie. Certe cose si dicono solo a chi non conta.
      | Guarda la porta di servizio.
      eufemiaCn t| Resti ancora un po'. Dopo le sei non viene più nessuno.`,
    doraCn: `doraCn n| Le candele, signora. Dove le metto?
      eufemiaCn n| Dove vuoi. Tanto le accendo per me sola.
      | Dora sistema. La contessa parla, senza guardarla, come si parla a un gatto.
      eufemiaCn n| Un lampadario così grande, e stava in alto, in alto. Avevo un vestito d'argento, quella sera. Sei mesi di lavoro. Da lassù non si vedeva niente. Così ho detto a Serafino: abbassalo. Due braccia. Che cosa vuoi che siano?
      @wait 600
      eufemiaCn t| Due braccia. Con la fune corta la catena lavorava di traverso. L'ho chiesto a un ingegnere, anni dopo. «Per curiosità.»
      doraCn n| ...E l'ha detto a qualcuno?
      eufemiaCn n| A chi? Avevano già trovato la ragazza. Lascia pure i cerini.`,
    onorinaCn: `| Onorina indica una crepa sul soffitto del salotto. Tira fuori un pennello.
      eufemiaCn n| Ah, quella del teatro. Quella che non parla. Si accomodi.
      | Restano in silenzio per un'ora. Una dipinge, l'altra guarda. A un certo punto la contessa apre la bocca, e poi la richiude.
      eufemiaCn n| No. Lei mi guarda. Non si può dire una cosa a una che ti guarda così.
      | Fa portare due tazze lo stesso.` },
  cardoneCn: {
    artemisiaCn: `cardoneCn f| Illustrissima! Catene nuove, garantite! Senta che odore di onestà!
      artemisiaCn n| Garantite come quella del teatro?
      | Il sorriso resta dov'è. Dietro, però, si spegne la luce.
      cardoneCn n| Quella era perfetta. Ho la carta. Ho sempre la carta, con chi sa leggere. E adesso, se permette, chiudo.
      | Tira fuori un registro, e se lo mette sotto il braccio. Lo tiene come si tiene una cosa che morde.`,
    doraCn: `doraCn n| Buongiorno. Mi servirebbe un gancio.
      cardoneCn n| Tre corone. Due, se è usato e non lo dici in giro.
      doraCn n| Vende roba usata?
      cardoneCn n| Vendo roba. Senti, ragazza. Al mercato si parla. Io ho una regola sola: quello che dico a uno che parla, prima o poi lo ricompro. E caro.
      | Un bambino, dietro il banco, conta le viti. Alza gli occhi e guarda le candele.
      pippoCn n| Quella storta quanto costa?
      doraCn n| Quella storta è già tua.`,
    onorinaCn: `| Onorina posa sul banco un anello di ferro. È vecchio, annerito. L'ha trovato in teatro, fra le assi.
      cardoneCn s| ...Dove l'ha preso?
      | Lei fa segno: sotto il palco. Poi si tocca le labbra e scuote la testa. *Non parlo.*
      | Cardone va a chiudere la porta. È la prima volta, da quando ha il negozio.
      cardoneCn t| Lei non può dirlo a nessuno. Vero? A nessuno.
      | Lo dice come se fosse una fortuna. E poi gli viene fuori tutto insieme.
      cardoneCn t| Veniva da un pozzo. La catena. Usata vent'anni. Un anello l'avevo rifatto io, e l'avevo fatto bene. Per un pozzo. L'ho venduta per nuova. Duecento corone. Lei lo sa quanto dura, duecento corone?
      cardoneCn c| Quindici anni.`,},
  serafinoCn: {
    artemisiaCn: `serafinoCn f| Donna Artemisia! Una mecenate! Le mostro i conti, vuole? Alle mecenati piacciono i conti.
      artemisiaCn n| Solo quelli sbagliati.
      | Serafino ride, poi vede che lei no.
      artemisiaCn n| Metto mille corone sul lampadario nuovo. Ma prima mi dica quanto avevate speso per far controllare quello vecchio.
      serafinoCn n| Quaranta. C'è la ricevuta.
      artemisiaCn n| Una bella firma. È la sua. Anche quella del fabbro è la sua.
      @wait 700
      serafinoCn t| ...I costumi erano finiti il giorno prima. O la seta o il fabbro. Ho pensato: ha retto trent'anni, reggerà una sera.
      serafinoCn t| Ha retto un atto e mezzo.`,
    doraCn: `serafinoCn n| Candele? Ottantotto. Tutte uguali. No, non parli, mi lasci sentire.
      | Chiude gli occhi. Dora cammina per la platea con la cassetta sulla pancia.
      serafinoCn f| Bene. Lei cammina come una che ha sempre fretta di andarsene. Le do un consiglio: non faccia teatro.
      doraCn n| E quella che accendeva le candele prima?
      serafinoCn n| Di soldi e di disgrazie parlo solo con chi mette i soldi. Si sbrighi con quella cassetta.`,
    onorinaCn: `| Onorina è sul ponteggio, a rifare le stelle del soffitto. Sotto, Serafino prova un discorso.
      serafinoCn n| «A quindici anni dalla tragica negligenza di...» No. «Dalla tragica fatalità...» No.
      | Cancella. Riscrive. Cancella.
      brunettoCn n| Direttore, non dica niente. Accenda e basta.
      serafinoCn n| Tu dipingi. E lei, lassù, faccia meno rumore coi piedi! Sento che mi giudica!` },
};

// Chi si incontra in piazza, giorno per giorno. Parlare qui non costa tempo. Una battuta per la faccia che gli piace (f), una per le altre (n), una per chi torna (b)
export const GENTE65 = [
  { vieriCn: { k: 'onorinaCn', f: `| Un vecchio spazza gli scalini del teatro. Vede passare Onorina, e si toglie il cappello.
      vieriCn n| Anche lei lavora senza parlare. Io parlo tutta la sera, e nessuno deve sentirmi. Faccio il suggeritore. Facevo.
      | Le porge uno sgabello. È basso, da lampionaia. Poi si accorge di averlo in mano, e lo rimette via.`, n: `| Un vecchio spazza gli scalini del teatro. Sono puliti. Continua lo stesso.
      vieriCn n| Attenzione al settimo, che balla. No... Mi scusi. Lei l'ha già saltato.
      | È vero. L'ha saltato senza pensarci.`, b: `vieriCn n| Io vivo nella buca del suggeritore. Ci si sta bene. Si vedono solo le scarpe.` },
    pippoCn: { k: 'doraCn', f: `pippoCn n| Le candele costano tre corone, ma il sego lo paghi mezza. Ho fatto il conto. Sei una ladra.
      doraCn n| Sei del mestiere?
      pippoCn n| Lavoro da Cardone.
      doraCn n| Allora sei del mestiere.
      | Il bambino ride, e si copre subito la bocca. Da Cardone si paga una multa, se si ride.`, n: `| Un bambino conta delle viti, seduto davanti al negozio di Cardone. Non alza la testa.
      pippoCn n| Centododici. Se parlo perdo il conto. Centododici. Ecco, l'ho perso.`, b: `pippoCn n| Cardone dorme col registro sotto il cuscino. Dice che è comodo. Non è comodo: gli viene il collo storto.` } },
  { vieriCn: { k: 'doraCn', f: `vieriCn n| Una candela, per piacere. Una sola. La accendo ogni sera in teatro, in mezzo alla platea.
      doraCn n| Per chi?
      vieriCn n| Per chi le accendeva tutte.
      | Paga con una moneta sola, molto più grande di quello che costa. Non vuole il resto.`, n: `vieriCn n| Lei è nuova di qui, vero? Le avranno raccontato della Lucilla.
      vieriCn t| Non creda a tutto. Era una che tornava indietro a vedere se aveva spento.`, b: `| Il vecchio spazza. Quando lei è lontana, smette.` },
    brunettoCn: { k: 'onorinaCn', f: `brunettoCn f| Signorina Onorina! Le ho portato il blu. Quello buono. L'ho rubato al mare di «Naufragio per amore», tanto lì è sempre notte.
      | Lei guarda il barattolo. Poi guarda lui, che ha blu anche sulle orecchie.
      brunettoCn n| Lo prendo per un sì. Con lei li prendo tutti per dei sì. Mi sono abituato bene.`, n: `brunettoCn n| Ha visto la signorina del soffitto? Non parla mai. L'altro giorno le ho raccontato la mia vita, e a metà mi sono accorto che non era granché. Però lei è rimasta.`, b: `brunettoCn n| Le stelle le vuole tutte diverse. Le ha disegnate a mano. Le ho chiesto quante. Ha fatto segno: aspetta e vedrai.` } },
  { vieriCn: { k: 'artemisiaCn', f: `| Il vecchio guarda la signora elegante, poi le sue scarpe. Le guarda da intenditore.
      vieriCn n| Donna Artemisia. Si ricordi di respirare, prima delle battute lunghe.
      artemisiaCn n| ...Prego?
      vieriCn n| Niente. Lo dico a tutti. È l'abitudine.`, n: `vieriCn n| Stasera c'è la cena, domani la prima. Ho lucidato la buca. Ho ritrovato un copione di quindici anni fa, aperto a metà del secondo atto.
      vieriCn t| Non l'ha mai chiuso nessuno.`, b: `vieriCn n| Vada, vada. Io da qui non mi muovo. È quello che so fare.` },
    pippoCn: { k: 'doraCn', f: `pippoCn n| Ti ho tenuto il banco. Ho cacciato un piccione e un signore.
      doraCn n| Il signore che cosa voleva?
      pippoCn n| Comprare. Ma aveva una faccia che non mi piaceva.
      pippoCn n| Senti. Tu quando vai via, me lo dici prima? Gli altri me l'hanno detto dopo.`, n: `pippoCn n| Dora non c'è. Se la vedi, dille che ho venduto quella storta. No. Dille che l'ho *comprata*.`, b: `pippoCn n| Lo sai che Dora e la signorina che non parla non si sono mai viste insieme? Le ho aspettate apposta.` } },
];
// ---------------------------------------------------------------- L'inizio
export async function apertura(C) {
  await palco(C, 'arrivo', 1100); C.music('memoria');
  await D(C, `| Candelora, d'inverno. Una città di scale, a mezza strada fra Altariva e il mare. In cima c'è un teatro chiuso da quindici anni.
    | Una donna sale con una valigia. Dentro la valigia ce ne sono altre due.
    lucillaCn n| Centosei scalini. Ne ricordavo di meno.
    | Quindici anni fa era la lampionaia del teatro. Accendeva il lampadario, ottantotto candele, stando in cima a una scala. Una sera, a metà del secondo atto, il lampadario è caduto.
    | «Sono morti in due», le dissero. «È colpa tua. Scappa.»
    | È scappata. Ha portato quei due con sé per quindici anni, in ogni città, a tavola, a letto. Non ha mai saputo i nomi.
    @wait 700
    | Un mese fa le è arrivata una lettera. Due righe.
    lucillaCn c| «Non è morto nessuno. Nessuno.»
    @wait 900
    lucillaCn d| Tre persone hanno firmato che ero stata io. Voglio sapere perché.
    | Nessuno parla volentieri con la Lucilla. Così ha portato qualcun altro.`);
  await palco(C, 'burattini', 700);
  await D(C, `| In piazza c'è un teatrino di burattini, sbarrato da anni. Dentro ci sta una persona, uno specchio e tre vestiti.
    | *Donna Artemisia.* Ricca, annoiata, viene da lontano. La ricevono tutti, e nessuno le dice niente di spiacevole.
    | *Dora delle candele.* Sta al mercato. Entra da ogni porta di servizio, e nessuno la guarda.
    | *La signorina Onorina.* Restaura il soffitto del teatro. Non parla. La raccomanda il Teatro delle Vanità di Altariva, in una lettera scritta molto bene e del tutto falsa.
    lucillaCn n| Tre giorni. Poi riapre il teatro.
    | Cambiarsi costa un'ora, e non si riesce mai a sistemare tutto. Qualcosa di prima resta sempre addosso.`);
}

// ---------------------------------------------------------------- Bussare, cambiarsi
export async function colloquio(C, chi) {
  const f = faccia(); S.flags.oreCn = ore() - 1; (S.flags.usoCn ||= {})[f] = (F('usoCn')[f] || 0) + 1; await palco(C, chi); C.music(chi === 'eufemiaCn' ? 'ninna' : chi === 'cardoneCn' ? 'rovine' : 'teatro');
  if (F('restoCn') === chi) { S.flags.sospCn = sospetto() + 1; await D(C, SCOPRE[chi]); S.flags.restoCn = ''; }
  await D(C, PARLA[chi][f]); (S.flags.dettoCn ||= {})[chi + ':' + f] = 1;
  if (GIUSTA[chi] === f) { (S.flags.proveCn ||= {})[chi] = 1; await palco(C, 'fuori'); await D(C, `| Fuori, all'aria, ${NOMEF[f]} si toglie quello che può. Per un momento non è nessuna delle tre.
      lucillaCn n| ${({ eufemiaCn: 'Un vestito d\'argento.', cardoneCn: 'Duecento corone.', serafinoCn: 'O la seta o il fabbro.' })[chi]}
      ${prove().length === 1 ? 'lucillaCn t| Crede di essere l\'unica persona colpevole. Quindici anni, e non l\'ha mai detto a chi poteva ripeterlo.' : prove().length === 2 ? 'lucillaCn n| E sono già due. E nessuno sa dell\'altro.' : 'lucillaCn d| Tre. Ognuno ha tolto un pezzo piccolo. Poi hanno trovato una persona sola su cui appoggiarlo.'}`); }
}
export async function cambio(C) {
  const altre = FACCE.filter(k => k !== faccia()), r = await C.choose('Chi esce dal teatrino? (Un\'ora.)', [...altre.map(k => NOMEF[k][0].toUpperCase() + NOMEF[k].slice(1)), 'Resto così']); if (r === 2) return false;
  await C.fade(1, 400); S.flags.oreCn = ore() - 1; const L = await C.choose('Non c\'è tempo per tutto. Che cosa resta di prima?', RESTI.map(q => q[0])); S.flags.restoCn = RESTI[L][1]; S.flags.facciaCn = altre[r]; return true;
}

// ---------------------------------------------------------------- Le sere
const BENE = {
  artemisiaCn: `| La contessa Eufemia aspetta sul portone, al freddo, senza scialle.
      eufemiaCn n| Donna Artemisia. Ho fatto portare un'altra poltrona. Una comoda. Non per stasera, in generale.
      artemisiaCn n| Riparto fra due giorni, contessa.
      eufemiaCn t| Ripartono tutti. È solo che lei, quando qualcosa non le piace, lo dice. È una cosa che finisce per mancare.`,
  doraCn: `| Pippo, il ragazzino di Cardone, è seduto accanto al banco delle candele. Lo aspetta da un'ora, il banco, come se potesse scappare.
      pippoCn n| Ne ho vendute quattro. Ho detto che facevano passare la tosse.
      doraCn n| E la fanno passare?
      pippoCn n| No. Ma una signora ha detto che ho una bella voce. Domani ci sei?
      doraCn n| ...Domani sì.
      pippoCn n| E dopodomani?`,
  onorinaCn: `| Brunetto, il pittore, pulisce i pennelli. Parla sempre lui. Dice che gli viene bene, con lei.
      brunettoCn n| Io quella sera c'ero. Avevo vent'anni, dipingevo le nuvole. Tutti dicono che la Lucilla era ubriaca. Non era ubriaca. Contava le candele sottovoce, come sempre. Io l'ascoltavo dalle nuvole.
      | Onorina ha un pennello in mano. Non lo muove.
      brunettoCn t| Non l'ho detto a nessuno. Mi hanno chiesto delle nuvole, e ho risposto delle nuvole. Ecco. Adesso l'ho detto a te.`,
};
export const sere = [
  async C => {
    const f = faccia(); await palco(C, 'vicolo'); C.music('rovine');
    await D(C, `| È buio. ${NOMEF[f][0].toUpperCase() + NOMEF[f].slice(1)} scende verso la locanda, e dietro di lei qualcuno fa gli stessi scalini.
      | Sono in ${sospetto() ? 'tre' : 'due'}. Hanno le mani di chi solleva casse.
      | «Cardone vuole sapere chi è che fa domande.»
      ${f === 'artemisiaCn' ? 'artemisiaCn n| Una signora. Che si è portata il ventaglio.' : f === 'doraCn' ? 'doraCn n| Una che vende candele. Vi faccio vedere come si accendono.' : '| Onorina non risponde. Onorina non risponde mai. Si sfila dalla cintura un filo d\'oro da doratore, e lo tende.'}`);
    S.party = [f]; await C.battle(sospetto() ? 'vicolo2Cn' : 'vicoloCn', { noflee: 1 }); S.party = ['lucillaCn']; healAll();
    await palco(C, 'vicolo', 400); C.music('memoria');
    await D(C, `| Scappano. Uno perde il cappello. Lei lo raccoglie, lo spolvera e lo appende a un lampione.
      lucillaCn n| Se manda qualcuno per una domanda, la domanda era giusta.`);
  },
  async C => {
    await palco(C, 'burattini'); C.music('villaggio');
    await D(C, `| Il teatrino dei burattini. Lucilla si toglie l'ultima faccia, e trova tre buste. Gliele hanno date in tre punti diversi della città.
      | «Donna Artemisia, la prego di onorarmi a cena, domani sera. Serafino Lauri.»
      | «Per Dora, quella delle candele. Domani sera a casa mia, dalla porta di dietro. S. L.»
      | «Gentile signorina Onorina, il suo soffitto merita un brindisi! Domani, a cena. Serafino.»
      @wait 900
      lucillaCn s| Tutte e tre.
      | Rilegge le ore. Le otto. Le otto. Le otto.
      lucillaCn r| ...Dovrò mangiare moltissimo.`);
    const k = cara(); S.flags.caroCn = k; await palco(C, 'bene' + FACCE.indexOf(k)); C.music('ninna'); await D(C, BENE[k]);
    await D(C, `@wait 600
      | Più tardi, da sola, si guarda nello specchio del teatrino.
      lucillaCn t| Non è a me che l'hanno detto.`);
  },
];

// ---------------------------------------------------------------- La cena
const SBAGLIO = [`| Entra la persona sbagliata. Dieci facce si voltano. Serafino guarda la sedia, poi la porta, poi il vino.`, `| «Ma non era uscita di là?» chiede qualcuno. «Qui è pieno di porte», risponde qualcun altro. Per un pelo.`, `| Un attimo di silenzio, di quelli che pesano. Poi cade una forchetta, e ringrazia il cielo per la forchetta.`];
const CHIAMA = [
  ['serafinoCn n| E dov\'è la mia mecenate? Un posto a capotavola per lei!', 'artemisiaCn', `artemisiaCn n| Arrivo quando il vino è già aperto. È una forma di prudenza.
      eufemiaCn f| Qui, cara! Accanto a me! Ho mandato via un vescovo!`],
  ['| Una corrente d\'aria. Metà delle candele si spegne. «Le candele!» grida il cuoco. «Dov\'è quella delle candele?»', 'doraCn', `| Donna Artemisia si è alzata un momento, per l'emicrania. Dalla cucina entra Dora, col grembiule allacciato al contrario.
      doraCn n| Ottantotto. Le conto mentre le accendo, se non disturba.
      | Le conta sottovoce. In fondo alla tavola, Brunetto smette di masticare.`],
  ['serafinoCn n| E adesso un brindisi all\'artista del soffitto! Signorina Onorina! Dove si è nascosta?', 'onorinaCn', `| Dora è corsa a prendere altri cerini. Dalla porta del giardino entra Onorina, con la vernice sul naso e una scarpa di Dora.
      | S'inchina. Tutti applaudono. Pippo, sotto il tavolo, guarda la scarpa.
      pippoCn n| (Uh.)`],
];
export async function ultima(C) {
  await palco(C, 'cena', 900); C.music('valzer');
  await D(C, `| Casa Lauri, le otto. Una tavola lunga, tre porte, e dietro ogni porta un pezzo di corridoio in cui ci si può cambiare, se si è molto veloci.
    | Lucilla è molto veloce. È anche in ritardo su sé stessa.`);
  for (const [i, [t, giusta, poi]] of CHIAMA.entries()) { await D(C, t); const r = await C.choose('Chi entra?', FACCE.map(k => NOMEF[k][0].toUpperCase() + NOMEF[k].slice(1))); if (FACCE[r] !== giusta) { S.flags.sospCn = sospetto() + 1; await D(C, SBAGLIO[i]); } await C.fade(1, 250); for (const k of FACCE) if (C.W.get(k)) C.remove(k); C.spawn(giusta, ...[[12.6, 11.4, 'up'], [8, 12, 'right'], [17.2, 11.6, 'left']][i]); await C.fade(0, 300); await D(C, poi); }
  await D(C, `| Il dolce. Serafino si alza col bicchiere in mano. È felice, ed è un peccato.
    serafinoCn f| Amici! Domani il teatro riapre! E questa rinascita ha tre madri. Chi ci ha messo i soldi, chi ci ha messo la luce e chi ci ha messo il cielo. Le voglio qui, tutte e tre! Insieme!
    @wait 1100
    | Tutti guardano le porte. Sono tre.
    @wait 1100`); C.music('triste');
  await C.fade(1, 500); for (const k of FACCE) if (C.W.get(k)) C.remove(k); C.W.hero.hidden = false; await C.fade(0, 900);
  await D(C, `| Se ne apre una sola. La donna che entra ha il vestito di una signora, il grembiule di una venditrice, e le mani sporche d'oro. La faccia è un'altra, e non l'ha invitata nessuno.
    | Non guarda la tavola. Guarda la contessa. Guarda il mercante. Guarda il padrone di casa.
    lucillaCn n| Buonasera a tutti e tre.
    @wait 900
    | A Eufemia cade il ventaglio.
    eufemiaCn s| ...La Lucilla.
    ${sospetto() > 2 ? `cardoneCn a| Lo sapevo! Me lo sentivo nel naso! Zampa, la porta!
    | La porta era già chiusa. La aspettavano.` : `cardoneCn a| Zampa! Fermala! Prima che parli!`}
    | Lei è già in corridoio, poi in strada, poi sugli scalini del teatro. Centosei scalini. Se li ricorda tutti.`);
  await palco(C, 'scontro', 700); C.music('rovine');
  await D(C, `| Il palco, al buio. Zampa ha chiuso l'uscita. Ha con sé degli uomini, e tutto il tempo che vuole.
    zampaCn n| Cardone paga bene, signora. Non è niente di personale.
    | Dietro di lei c'è lo specchio del trucco. Ci sono le tre valigie, aperte.
    lucillaCn n| Tu quante persone vedi?
    zampaCn n| Una.
    lucillaCn d| Conta meglio.`);
  S.party = [...FACCE]; await C.battle(sospetto() > 2 ? 'teatro2Cn' : 'teatroCn', { noflee: 1 }); S.party = ['lucillaCn']; healAll();
  await palco(C, 'corda', 800); C.music('triste');
  await D(C, `| Zampa resta seduto per terra a contare. Gli viene sempre un numero diverso.
    | Nella lotta si è spezzato il fermo dell'argano. In alto qualcosa geme. È il lampadario nuovo, il doppio di quello vecchio, e la sua corda corre via.
    | I primi ad arrivare sono loro tre, senza fiato, dagli scalini. Lucilla è già lì sotto, in mezzo alla platea. Non si sposta.
    lucillaCn d| Reggete.
    @sfx scricchiolio ; shake .5
    | Eufemia prende la corda coi guanti di seta. Cardone la prende dietro di lei. Serafino dietro di lui. Tiene. Scivola di un palmo. Tiene.
    serafinoCn s| Non bastiamo! Ci vogliono quattro persone!
    @wait 700`);
  C.spawn('vieriCn', 9, 11.4, 'right'); await C.wait(300); await C.walk('vieriCn', 15.6, 9.8); C.face('vieriCn', 'left');
  await D(C, `| Dalla buca del suggeritore esce un vecchio. Posa il copione. Prende la corda.
    vieriCn n| Quattro.`);
  await D(C, `lucillaCn s| Vieri...
    | L'aveva cresciuta lui, fra le quinte. Le aveva insegnato a leggere coi copioni, con delle *esse* enormi.
    vieriCn t| La lettera te l'ho scritta io.
    lucillaCn n| Lo so. Le *esse*.
    vieriCn t| Allora sai anche il resto.
    @wait 900
    | Lo sa da un giorno. Faceva finta di no, come si fa con un gradino rotto.
    lucillaCn t| Tu mi hai detto che erano morti.
    vieriCn t| Stavano venendo ad arrestarti. Tu non saresti mai scappata: volevi restare ad aiutare. Dovevo dirti una cosa così grossa da farti correre. L'ho pensata in un minuto.
    vieriCn c| E poi ci ho messo quindici anni a trovare il coraggio di scriverne due righe.
    @sfx scricchiolio ; shake .3
    cardoneCn a| La corda!
    | Quattro persone, una corda, un lampadario. Lei sotto. Se uno lascia, cade. Lo sanno tutti e quattro.`);
  const L = ['Aprire le porte, e dirlo a tutta la città', 'Farlo posare, e andarsene']; if (prove().length === 3) L.push('Salire ad accenderlo');
  const s = await C.choose('Lucilla guarda in alto.', L); S.flags.finCn = s + 1; await FINI[s](C); return fine(C, s);
}
const cheCosa = { artemisiaCn: 'La contessa è passata', doraCn: 'Pippo è passato', onorinaCn: 'Brunetto è passato' }, caro = () => F('caroCn') || 'doraCn';
const FINI = [
  async C => {
    C.sfx('bell'); C.music('memoria');
    await D(C, `| Va alla porta e tira la campana del teatro. Quella delle prime. Mezza città è già sugli scalini, in camicia da notte.
      lucillaCn d| Entrate. C'è posto. Questi quattro non possono applaudire: hanno le mani occupate.
      | Parla dal centro della platea, senza alzare la voce. Racconta quello che sa. Dove non sa, guarda la corda, e uno dei quattro abbassa gli occhi. Basta quello.
      | Dura un quarto d'ora. È lunghissimo, un quarto d'ora, con una corda in mano.
      | Alla fine qualcuno ride. Poi ridono in tanti. Ridono di loro, come per quindici anni hanno riso di lei. Stesso suono.
      @wait 800
      | Lucilla lo riconosce. Non le piace come aveva pensato.`);
    await palco(C, 'piazza', 900); C.music('speranza');
    await D(C, `| La contessa ha chiuso il salotto. Cardone ha chiuso il negozio, e stavolta anche la porta. Serafino suona l'organetto due città più in là. Vieri è rimasto nella buca: nessuno gli dà più niente da suggerire.
      | A Candelora adesso, quando uno la fa grossa, si dice: «Ha tenuto la corda».
      | Lucilla ha riavuto il nome. Glielo hanno anche scritto su una targa. ${cheCosa[caro()]} a leggerla, e poi ha chiesto in giro ${({ artemisiaCn: 'se donna Artemisia era partita senza salutare', doraCn: 'dov\'era finita Dora', onorinaCn: 'se la signorina Onorina aveva lasciato un indirizzo' })[caro()]}.
      lucillaCn n| È partita.
      | Non le ha creduto. Non ha detto niente, però. A Candelora ci si mette un po', a dire le cose.`);
  },
  async C => {
    C.music('memoria');
    await D(C, `lucillaCn n| Giù. Piano.
      | Lo posano in mezzo alla platea. Ci mettono dieci minuti, senza guardarsi. Poi restano lì, con le mani rosse, tutti e quattro.
      lucillaCn n| Contessa, lei crede che sia stato il suo vestito. Cardone crede che sia stata la sua catena. Serafino, la sua firma. Vi siete nascosti gli uni dagli altri per quindici anni. A cena. Ogni giovedì.
      | Si guardano. È la prima volta.
      lucillaCn n| Adesso avete qualcuno con cui parlarne.
      vieriCn t| E tu?
      lucillaCn n| Io ne avevo due. Morti. Mi hanno fatto compagnia per quindici anni, e da un mese non ci sono più. Mi devo abituare.`);
    await palco(C, 'arrivo', 900); C.music('speranza');
    await D(C, `| Parte all'alba, con una valigia sola. Le altre due le ha lasciate nel teatrino dei burattini.
      | Non ha chiesto scuse. Però una settimana dopo, a Candelora, hanno tolto la targa coi trecentododici nomi e ne hanno messa una più corta. «Il lampadario lo abbiamo fatto cadere noi.» Quattro firme. Una ha le *esse* enormi.
      ${({ artemisiaCn: '| La contessa tiene ancora la poltrona comoda. Il giovedì non ci fa sedere nessuno.', doraCn: '| Pippo ha trovato una candela storta sul davanzale. Non l\'ha accesa. Dice che la tiene per quando torna.', onorinaCn: '| Brunetto ha trovato un pennello pulito fra i suoi. Le stelle del soffitto sono ottantotto. Le ha contate sottovoce.' })[caro()]}
      | Sugli scalini, a metà, Lucilla si accorge che sta canticchiando.`);
  },
  async C => {
    C.music('memoria');
    await D(C, `| Prende la scala. Quella vecchia, quella sua. La appoggia al bordo del lampadario.
      serafinoCn s| Che cosa fa? È pazza? Se molliamo...
      lucillaCn n| Allora non mollate.
      | Sale. In tasca ha i cerini di Dora. Accende la prima.
      lucillaCn n| Ottantotto. Ci vuole un po'. Potreste raccontarmi qualcosa. Uno per volta. Ad alta voce, che qui in alto si sente male.
      @wait 900
      eufemiaCn t| ...Avevo un vestito d'argento.
      | Dodici. Tredici. Quattordici.
      cardoneCn t| Veniva da un pozzo. La catena.
      serafinoCn s| Da un pozzo?! E io che... Io non l'ho fatta controllare! Ho firmato io!
      eufemiaCn s| E io l'avevo fatto *abbassare*...
      | Si guardano, uno dietro l'altro, con le mani sulla stessa corda. Quindici anni di giovedì a cena insieme. Quarantuno. Quarantadue.
      vieriCn t| E io le ho detto che erano morti.
      | Nessuno molla. È strano: adesso pesa meno.
      @wait 700
      lucillaCn n| Ottantasette. Ottantotto.`); C.music('speranza'); C.W.stage.addProp('lampaAccCn', 12.4, 9.6, { id: 'acceso', nofoot: 1 }); const v = C.W.stage.prop('lampa'); if (v) C.W.stage.props = C.W.stage.props.filter(p => p !== v); C.env('festa'); C.sfx('bell'); await C.wait(900);
    await D(C, `| Il teatro si accende tutto insieme: l'oro, i palchi, le stelle nuove sul soffitto. L'ultima volta che l'ha visto così aveva vent'anni.
      | Dalla porta, uno per volta, entra la gente. In prima fila ${({ artemisiaCn: 'arriva la poltrona comoda, portata a braccia da due camerieri', doraCn: 'si siede Pippo, con una candela storta', onorinaCn: 'Brunetto non si siede. Guarda in alto, e muove le labbra: sta contando' })[caro()]}.
      ${({ artemisiaCn: `eufemiaCn n| Artemisia. È una faccia che le donava. Ma è venuta a trovarmi lei, vero? Lei, voglio dire.
      lucillaCn n| Il vino faceva schifo, contessa.
      eufemiaCn f| ...Eccola.`, doraCn: `pippoCn n| Avevi la scarpa di Dora.
      lucillaCn n| Sì.
      pippoCn n| E come ti chiami?
      lucillaCn f| Lucilla.
      pippoCn n| Come quella che rovina tutto?
      lucillaCn n| Come quella che accende.`, onorinaCn: `brunettoCn n| Quindici anni fa ti fermavi sempre al sessanta. Per riposare il braccio.
      lucillaCn n| E tu dalle nuvole dicevi «sessantuno».
      brunettoCn s| ...Parli.
      lucillaCn f| Mi hai lasciato poco spazio.` })[caro()]}
      @wait 700
      | Non li ha perdonati. L'ha detto chiaro, scendendo dalla scala. Però la corda l'ha legata lei, insieme a loro, con cinque nodi.
      | A Candelora si dice ancora: «Fare come la Lucilla». Vuol dire arrivare in cima, al buio, e accendere tutto.`);
  },
];
async function fine(C, n) {
  chiudi('maschere', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500);
  await C.card('Fine', storia('maschere').fini[n]); await C.theEnd();
}
