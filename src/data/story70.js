// Non correre: dialoghi, scoperte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Ilde Marani conta la gente per l'Ufficio del Censo. A Selvarupe ne dichiarano ventitré, e i piatti sono trentaquattro. Di notte non si esce, perché nel bosco gira il Mugghio.
// La prima verità: il Mugghio è un costume. Trampoli, pelli e un corno: da nove anni tiene lontana la leva, e nasconde undici ragazzi che sono scappati. Chi viene preso la prima notte si sveglia nel suo letto, con le scarpe pulite.
// La seconda: il costume è appeso al chiodo da stamattina, e qualcosa ha seguito Ilde fino alla porta. Nove anni di corno hanno chiamato una bestia vera. Il corno viene da una di loro, trovata morta al lago.
// Che cosa vuole: non caccia. Riporta indietro chi scappa, come si fa coi piccoli del branco. Chi corre viene preso e rimesso al suo posto, nella radura del lago: è lì che sta radunando la sua mandria, e lì di notte si gela.
// A che punto si è in S.flags.attoNc (0-5: pari di giorno, dispari una notte da attraversare), cose viste in visNc (t<atto><chi>: con chi si è parlato), quante volte si è stati presi in presaNc, finale in finNc. La ricerca sulla mappa è src/caccia.js.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';

export const PALCHI70 = {};
const palco = async (C, id, ms = 500) => { await PALCHI70[id](C); await C.fade(0, ms); };
export const NOMI70 = { ildeNc: 'Ilde', osvaldaNc: 'Osvalda', delmoNc: 'Delmo', ginestraNc: 'Ginestra', carmineNc: 'Carmine', aldinaNc: 'Aldina', rovoNc: 'Rovo', isottaNc: 'Tenente Isotta', levaNc: 'Soldato', nascostoNc: 'Ragazzo', vetturinoNc: 'Vetturino', mugghioNc: 'Il Mugghio', mugghioFNc: 'Il Mugghio' };
const F = k => S.flags?.[k];
export const attoNc = () => F('attoNc') || 0, vistoNc = k => !!F('visNc')?.[k], prese = () => F('presaNc') || 0;
export const OBIETTIVI70 = ['Sali in camera, quando sei pronta per la notte', 'Arriva al fienile, in cima al paese. Piano', 'Scendi al ponticello, quando sei pronta per la notte', 'Segui il sentiero fino alla carbonaia. Piano', 'Esci dal cancello, quando siete pronti', 'Attraversa il bosco fino al lago. Non correre'];
// La terza strada vuole sapere tre cose: che cosa fa a chi scappa, da dove viene il corno, e dove andavano gli altri
export const TRE70 = ['agnello', 'corno', 'passata'], saTre70 = () => TRE70.every(vistoNc);
const SQUADRA = ['ildeNc', 'carmineNc', 'delmoNc', 'aldinaNc'], lotta = async (C, id) => { S.party = SQUADRA; healAll(); await C.battle(id); S.party = ['ildeNc']; healAll(); };

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE70 = [
  { piatti: ['I piatti sulla rastrelliera sono trentaquattro. Gli abitanti dichiarati sono ventitré.', `| Una rastrelliera di piatti ancora bagnati. Ilde li conta senza volerlo. Lo fa con tutto: scalini, bottoni, preti.
      | Trentaquattro.
      ildeNc n| Quanti siete, in paese?
      osvaldaNc n| Ventitré. C'è scritto sul foglio.
      ildeNc n| E i piatti?
      osvaldaNc n| Ne rompo tanti.`],
    stivali: ['Vicino alla stufa ci sono undici paia di stivali da ragazzo, umidi. In paese non ha visto neanche un ragazzo.', `| Stivali messi ad asciugare. Undici paia, tutti di misura grande, tutti col fango fresco.
      ildeNc n| (Da quando sono qui ho visto vecchi, donne e una bambina.)
      | Uno ha la suola rifatta con cura. Dentro, a inchiostro, c'è una lettera sola: R.`],
    censo: ['Nell\'ultimo censimento, nove anni fa, a Selvarupe erano sessantuno. L\'anno dopo la leva ne ha presi quattordici. Ne sono tornati due.', `| Il registro vecchio, quello di nove anni fa. Se l'è portato da Altariva, avvolto nella cerata.
      | «Selvarupe: sessantuno anime.»
      | Sotto, un'altra mano ha aggiunto la leva dell'anno dopo. Quattordici partiti. Due tornati.
      ildeNc t| (E da allora, nove visite dell'esercito, e nove rapporti uguali. «Zona pericolosa. Non pernottare.»)`] },
  { orma: ['L\'impronta del Mugghio è larga come un paiolo. Ce ne sono trenta, e sono tutte dello stesso piede.', `| Qualcuno ha messo un'asse sopra una pozza di fango. Ilde la sposta col piede.
      | Sotto c'è un'impronta larga come un paiolo. Più avanti un'altra. Ne misura sei, col metro.
      ildeNc n| (Stessa lunghezza. Stessa unghia scheggiata. È sempre lo stesso piede.)
      ildeNc n| (Un animale con una zampa sola. Oppure un falegname con uno stampo solo.)`],
    lana: ['Il ciuffo rimasto sullo steccato è pelo di capra, cucito con lo spago da sacchi.', `| Un ciuffo di pelo nero è rimasto preso a un chiodo, a due metri e mezzo da terra.
      | Ilde sale su un ceppo e lo stacca. Viene via insieme a un pezzo di tela. E a un punto croce.
      ildeNc n| (Fatto bene, anche.)`],
    ciotole: ['Alla fontana c\'erano undici ciotole appena sciacquate. Chi ci ha mangiato, l\'ha fatto dopo mezzanotte.', `| Undici ciotole capovolte sul bordo della fontana. L'acqua ci è gelata sopra solo a metà.
      ildeNc n| (Le hanno lavate prima dell'alba. Undici paia di stivali, undici letti, undici ciotole.)
      | Tira fuori la matita. Poi la rimette via, senza aver scritto niente.`] },
  { agnello: ['L\'agnello scappato è stato riportato nel recinto, di notte, sano. Sul dorso ha due solchi umidi, larghi, che non hanno rotto la pelle.', `| L'agnello di Ginestra è nel recinto. Tre giorni fa era scappato nel bosco, e nessuno ci sperava più.
      aldinaNc n| Stamattina era lì. Il cancello è chiuso da dentro. Lo hanno posato da *sopra*.
      | Ilde gli passa una mano sul dorso. Il pelo è schiacciato in due solchi larghi, ancora umidi. La pelle è intatta.
      ildeNc n| (L'ha preso in bocca. E l'ha rimesso a posto.)`],
    corno: ['Il corno Delmo lo ha tagliato da una bestia morta, al lago, dieci anni fa. È grande e consumato: una femmina vecchia, dice Aldina.', `| Il corno è lungo come un braccio, ed è freddo. Di notte, dice Delmo, sembra tiepido.
      delmoNc n| Lo trovai al lago, dieci inverni fa. C'era una carcassa sotto la neve. Pensai a un cervo. Un cervo *grosso*.
      aldinaNc n| Era una femmina. Vecchia. Quelle, in un branco, fanno da madre a tutti.
      ildeNc n| E voi l'avete suonato per nove anni.
      delmoNc t| Tutte le notti che veniva la leva. E anche le altre, per tenerci in esercizio.`],
    passata: ['Aldina ricorda la Passata: ogni inverno, da bambina, sentiva i branchi andare a nord, oltre il Valico Bianco. Tre notti di cammino.', `| Sul muro della legnaia ci sono delle tacche, vecchissime. Aldina ci mette il dito senza guardare.
      aldinaNc n| Le facevo io da piccola. Una per ogni bestia della Passata. Venivano a dicembre, in fila, e andavano a nord, di là dal Valico Bianco.
      ildeNc n| E dov'è che si fermavano?
      aldinaNc n| Mio padre li seguì una volta. Tre notti, sempre al passo. *Se corri*, diceva, *ti rimettono in fila*.
      | L'ultima tacca è di sessant'anni fa.`] },
];
// ---------------------------------------------------------------- Chi c'è in giro: a la prima volta, b le altre
export const GENTE70 = {
  0: { osvaldaNc: { a: `osvaldaNc n| Zuppa di cavolo, letto, coperta doppia. La finestra si chiude da dentro, e resta chiusa.
      ildeNc n| Per il freddo?
      osvaldaNc n| Anche.
      | Versa un mestolo, poi un altro. Il paiolo basterebbe per una caserma.
      ildeNc n| Aspetta gente?
      osvaldaNc n| Io cucino sempre troppo. È un difetto di famiglia.`, b: `osvaldaNc n| Mangi, che si raffredda. E poi su, e a dormire.` },
    delmoNc: { a: `| Il sindaco è anche falegname. Ha la segatura nelle sopracciglia.
      delmoNc n| Ventitré, signora Marani. Le ho preparato l'elenco. Così domattina riparte presto.
      ildeNc n| Di solito le conto io, le persone.
      delmoNc n| Le abbiamo già contate noi. Con comodo.
      | Zoppica un po', da tutte e due le gambe. Come chi scende da una barca.`, b: `delmoNc n| Se stanotte sente un verso, è il vento. Se lo sente vicino, è il vento vicino.` },
    ginestraNc: { a: `ginestraNc n| Tu sei quella che conta?
      ildeNc n| Sono quella che conta.
      ginestraNc n| Il Mugghio l'hai contato?
      ildeNc n| Quanto è alto?
      | La bambina alza un braccio. Poi sale sulla panca, e lo alza di nuovo.
      ginestraNc n| Sente solo chi corre. Me l'ha detto la nonna. Se cammini piano ti prende per un albero.
      osvaldaNc n| *Ginestra.* A letto.`, b: `ginestraNc n| Io lo so quanti siamo davvero. Però non te lo dico, perché so contare solo fino a trenta.` },
    aldinaNc: { a: `| Una vecchia fila la lana nell'angolo più lontano dalla stufa. Dice che al caldo ci si addormenta.
      aldinaNc n| Hai la faccia di una che ha contato cose brutte.
      ildeNc n| I morti. Sei anni, per l'esercito. Poi ho chiesto di passare ai vivi.
      aldinaNc n| E com'è?
      ildeNc n| Mentono di più.`, b: `aldinaNc n| I morti stanno fermi, eh? Ai vivi, il conto non torna mai due volte.` } },
  2: { osvaldaNc: { a: () => prese() ? `osvaldaNc n| Dormito bene?
      ildeNc n| Mi sono svegliata nel mio letto. Con le scarpe pulite.
      osvaldaNc n| È una casa ordinata.
      ildeNc n| Mi ci ha messa una bestia alta tre metri.
      osvaldaNc n| Allora è una bestia ordinata.` : `osvaldaNc n| Dormito bene?
      ildeNc n| Nel fienile. Undici letti, ancora caldi.
      osvaldaNc n| Le capre.
      ildeNc n| Rifatti, con le coperte piegate.
      osvaldaNc n| Sono capre ordinate.`, b: `osvaldaNc t| Signora Marani. Se uno le chiede un favore, lei deve scriverlo per forza?` },
    carmineNc: { a: `| Il boscaiolo spacca legna con un braccio e mezzo. L'altro mezzo l'ha lasciato alla leva.
      carmineNc n| Uno dei due tornati, sì. L'altro è il cane del sindaco. No, scherzo. L'altro è morto a marzo.
      ildeNc n| Mi dispiace.
      carmineNc n| Lo scriva giusto, allora. Si chiamava Ivano, e c'è gente che lo mette ancora fra i partiti.
      | Ilde apre il registro e lo scrive. Carmine guarda la matita finché non ha finito.`, b: `carmineNc n| Stasera torno alla carbonaia, a dare un'occhiata. Lei non ci venga. ...Glielo dico due volte?` },
    ginestraNc: { a: `| Ginestra guarda il bosco dallo steccato. Tiene in mano una corda senza niente in fondo.
      ginestraNc t| È scappato Bottone. Il mio agnello. Ieri notte, quando ha suonato.
      ildeNc n| Quando ha suonato chi?
      ginestraNc s| Nessuno.
      | Pausa.
      ginestraNc n| Però era più lontano del solito. E ha suonato *due volte*. Di solito una.`, b: `ginestraNc n| Se lo vedi, è bianco, e risponde a Bottone. Non corrergli dietro, se no scappa.` },
    aldinaNc: { a: `aldinaNc n| Stanotte hai camminato piano. Le tavole del ballatoio le ho sentite io, ma ho l'orecchio buono.
      ildeNc n| Non mi chiede dove andavo?
      aldinaNc n| Qui nessuno chiede dove va la gente. È la cosa migliore che abbiamo.
      | Torna a filare. Poi si ferma.
      aldinaNc n| Il secondo corno, stanotte. L'hai sentito anche tu, vero? Bene. Credevo d'essere io.`, b: `aldinaNc n| La lana nera non la filo mai. Chi me la chiede sa perché.` } },
  4: { rovoNc: { a: `| Un vecchio con la barba bianca spazza la neve. La barba è di lana, e gli pende da un orecchio.
      rovoNc n| Oggi sono Ivano, buonanima. Così il conto torna. Di solito sono Rovo, il figlio di Osvalda.
      | Ilde gli rimette a posto la barba, prima che si volti la tenente.
      ildeNc n| Da quanto stai nel fienile?
      rovoNc n| Tre anni. Due mesi prima della chiamata il postino s'era rotto una gamba, e la cartolina l'ho portata io. Era la mia.
      rovoNc t| Lo so che cosa pensa. Che un altro ci è andato al posto mio. Lo penso tutte le sere.`, b: `rovoNc n| I gemelli sono scappati per paura della tenente. Si scappa sempre dalla cosa sbagliata.` },
    isottaNc: { a: `| La tenente Isotta ha un taccuino, tre soldati e nessuna voglia di essere qui.
      isottaNc n| Lei è l'Ufficio del Censo. Bene. Stasera mi dà il numero, e se sono più di ventitré, gli altri vengono via con me.
      ildeNc n| Il numero non è ancora finito.
      isottaNc n| Di solito finiscono. ...Ho perso dodici ragazzi all'autunno, signora Marani. Me ne servono altri dodici. Se crede che mi piaccia, può scrivere anche questo.`, b: `isottaNc n| Le bestie dei boschi le conosco. Hanno paura dei fucili. Tutte.` },
    osvaldaNc: { a: `osvaldaNc t| Ginestra è uscita stamattina a cercare l'agnello. L'agnello è qui. Lei no.
      ildeNc n| E i gemelli?
      osvaldaNc t| Hanno visto le divise e sono scappati dalla finestra. *Correvano.* Li ho sentiti gridare fino al ponte, e poi basta.
      | Ha lavato trentaquattro piatti. Tre li ha messi da parte, sul davanzale.`, b: `osvaldaNc t| Tre. Non le dico altro. Lei i numeri li capisce.` },
    delmoNc: { a: `delmoNc n| Io volevo solo che si fermassero a dormire da un'altra parte. Tutto qui. Due trampoli e una pelle di capra.
      ildeNc n| Ha funzionato.
      delmoNc t| Ha funzionato *troppo*.
      | Ha i trampoli sulle ginocchia. Sta togliendo i chiodi, uno per uno, e li mette in fila.`, b: `delmoNc n| Se c'è da farsi inseguire, vado io. So camminare da bestia. È tutto quello che so fare, a questo punto.` } },
};
export const genteNc = n => Object.keys(GENTE70[n] || {});

// ---------------------------------------------------------------- L'arrivo
export async function apertura(C) {
  await palco(C, 'arrivo', 800);
  await D(C, `
    | Fine novembre. Il carro si ferma cinquanta passi prima della prima casa, e non va oltre.
    vetturinoNc n| Selvarupe. Scenda, che io torno giù.
    ildeNc n| È quasi buio. Non si ferma a dormire?
    vetturinoNc n| Qui? *No.*
    | Le passa la borsa, i due registri e la canna per misurare. Sta già girando il cavallo.
    vetturinoNc n| Un consiglio, gratis. Se stanotte sente un corno, stia dentro. Se è fuori, si metta contro un albero. E qualunque cosa veda...
    ildeNc n| Scappo?
    vetturinoNc d| No. *Non corra.*`);
  await palco(C, 'locanda');
  await D(C, `
    osvaldaNc n| Lei è quella del censimento. L'aspettavamo domani. Di *mattina*.
    ildeNc n| Ilde Marani. Conto e riparto. Quanti siete?
    delmoNc n| Ventitré.
    | L'ha detto prima che lei finisse la domanda.`);
}
// ---------------------------------------------------------------- La prima notte: chi porta da mangiare a chi
export async function notte1(C) {
  await palco(C, 'camera');
  await D(C, `
    | Mezzanotte passata. Ilde non dorme: sta facendo una sottrazione. Trentaquattro meno ventitré.
    @sfx passo
    | Sotto la finestra passa Osvalda, senza lume. Porta un paiolo con tutte e due le mani. Va verso il fienile, in cima al paese.
    ildeNc n| (Undici.)
    @sfx quake
    @wait 500
    | Poi, dal bosco, arriva un suono. Basso. Si sente più nella pancia che nelle orecchie.
    | In tutto il paese, uno dopo l'altro, si spengono i lumi.
    ildeNc n| (Ho contato morti per sei anni. Non mi faccio fermare da un corno.)
    ildeNc n| (Piano, non mi sente. E se mi vede, ferma come un albero, finché non se ne va. Per nascondersi, qui, è pieno di carri e legnaie.)
    | Si mette le scarpe in mano, e scende.`);
}
export async function presa1(C) {
  await palco(C, 'preso1', 300);
  await D(C, `
    @sfx quake
    | Una cosa alta tre metri le chiude la strada. Pelo nero, corna larghe come una porta. Puzza di capra.
    ildeNc s| ...
    | Ilde fa un passo indietro, trova un gradino dove non c'era, e batte la testa.`);
  await palco(C, 'camera', 600);
  await D(C, prese() > 1 ? `| Il suo letto. Le scarpe pulite. Stavolta sul comodino c'è anche una tisana.\n    ildeNc n| (Comincio a trovarla insistente, questa bestia.)` : `
    | Si sveglia nel suo letto, rimboccata fino al mento. Ha un panno fresco sulla fronte. È ancora notte.
    | Accanto alla porta ci sono le sue scarpe. Qualcuno le ha pulite.
    ildeNc n| (Le bestie, in genere, non lucidano le scarpe.)
    | Se le rimette in mano, e scende di nuovo.`);
}
export async function fienile(C) {
  await palco(C, 'fienile', 600);
  await D(C, `
    | Dentro è buio, e fa caldo. Il caldo di una stanza dove fino a un minuto fa c'era gente.
    | Undici pagliericci. Undici ciotole, che fumano ancora.
    ildeNc n| Sono sola. Non ho armi. Ho una matita.
    | Nessuno risponde. Ma undici persone che trattengono il fiato, in un fienile, si sentono benissimo.
    @sfx quake
    @wait 400
    | Il corno, di nuovo. Vicino. Da sopra, dalle travi, qualcuno sussurra.
    rovoNc n| Signora. Chiuda la porta. Per piacere.
    | Ilde la chiude. Fuori, qualcosa di grande si ferma ad aspettare. Poi se ne va, zoppicando un po' da tutte e due le gambe.
    @wait 700
    @sfx quake
    | E allora, da molto più lontano, il corno suona un'altra volta.
    rovoNc s| ...Quello non era lui.`);
}
// ---------------------------------------------------------------- La seconda notte: la carbonaia
export async function notte2(C) {
  await palco(C, 'ponticello');
  await D(C, `
    | Al tramonto Carmine è passato con due sacchi di pane, e ha preso il sentiero della carbonaia. Pane per undici.
    ildeNc n| (Li hanno spostati. Per colpa mia.)
    | Dal bosco arriva odore di neve. E qualcos'altro, sotto. Muschio, e animale bagnato. Niente capra.
    ildeNc n| (Trampoli, spago e punto croce. Stanotte lo so, che cosa sei.)
    ildeNc n| (Però piano lo stesso.)`);
}
export async function presa2(C) {
  await palco(C, 'preso2', 300);
  await D(C, `
    @sfx quake
    | Qualcosa la prende per la schiena del cappotto, e la alza da terra.
    ildeNc a| Basta così! Lo so che siete in due, là dentro! Si vede la cuci...
    | Non c'è nessuna cucitura.
    @wait 600
    | Ilde smette di muoversi. Smette anche di respirare.
    | La cosa aspetta. Un fiato caldo le scioglie la brina sul collo. Poi la posa in piedi, piano, dov'era partita. E se ne va.`);
  if (prese() < 2) await D(C, `ildeNc s| (Quanto era alto, quel trampolo?)`);
}
export async function carbonaia(C) {
  await palco(C, 'carbonaia', 600);
  await D(C, `
    | La porta si apre prima che lei bussi. Dentro ci sono undici ragazzi, Carmine, Aldina e il sindaco.
    | Nessuno scappa. Non c'è un'altra porta.
    ildeNc n| Trentaquattro.
    delmoNc t| ...Trentaquattro.
    ildeNc n| Chi me lo racconta?
    osvaldaNc n| Io. Quello seduto là è mio figlio.
    | Dalla prima leva ne tornarono due su quattordici. Prima della seconda, Delmo costruì un paio di trampoli.
    delmoNc n| L'idea era di spaventare un sergente. *Uno*. Mi venne bene.
    delmoNc n| Il giorno dopo erano andati via tutti. E allora l'anno dopo l'ho rifatto.
    carmineNc n| Io faccio le gambe, quando lui ha la sciatica.
    aldinaNc n| La cucitura è mia.
    ildeNc n| L'ho vista. Complimenti.`);
  await palco(C, 'chiodo');
  await D(C, `
    | È appeso al chiodo, dietro la porta. La pelle di capra, le corna di legno, i trampoli. Sgonfio, sembra un cappotto.
    ildeNc n| Mi ha fatto correre un bello spavento, stanotte. Chi c'era sotto?
    | Delmo guarda Carmine. Carmine guarda Delmo.
    carmineNc n| Sotto a che?
    ildeNc n| Al costume. Mi è venuto dietro dal ponte. L'ho avuto alle spalle fino a quella porta.
    delmoNc s| Signora. Quello è appeso lì da stamattina. Ad asciugare.
    @wait 900
    | Nessuno si muove. Il pelo di capra gocciola sul pavimento. Una goccia. Un'altra.
    @sfx scricchiolio
    | Qualcosa, fuori, sta girando intorno alla casa.`);
  await palco(C, 'lupi', 400);
  await D(C, `
    @sfx smash
    | La porta si spalanca. Sono lupi. Quattro, col pelo dritto e la coda fra le gambe.
    carmineNc a| Dietro di me!
    aldinaNc n| Non ce l'hanno con noi. Guardategli gli occhi.
    ildeNc s| *Scappano*.`);
  await lotta(C, 'lupiNc');
  await palco(C, 'soglia', 600);
  await D(C, `
    | I lupi si infilano sotto le panche, accanto ai ragazzi. Nessuno li manda via.
    | Ilde guarda fuori. Fra gli alberi c'è un posto dove le stelle non si vedono. È largo come una casa, e respira.
    delmoNc t| Da nove anni suono quel corno. Non mi ero mai chiesto che cosa vuol dire.
    aldinaNc n| Per noi: *andate via*.
    ildeNc n| E per lui?
    @sfx quake
    @wait 700
    | Il verso riempie tutto il bosco. A sentirlo così vicino, non è un ruggito. Sembra una domanda.
    aldinaNc t| Per lui, credo: *vieni*.`);
}
// ---------------------------------------------------------------- La terza notte: il lago
export async function notte3(C) {
  await palco(C, 'cancello');
  await D(C, `
    | Il sole è sceso alle quattro. Al cancello sono in cinque: Ilde, Carmine, Delmo, Aldina e la tenente.
    isottaNc n| Tre civili dispersi. Tre fucili. Lo trovo, gli sparo e torno per cena.
    ildeNc n| Lei non ha capito quant'è grande.
    isottaNc n| E lei non ha capito quant'è grande un fucile. *In marcia!* Di corsa!
    aldinaNc s| No...
    | I tre soldati partono nella neve, con le lanterne che ballano. Il bosco li prende uno alla volta. Prima una luce, poi l'altra, poi l'altra.
    @wait 700
    | Non si sente uno sparo.
    ildeNc d| Vado avanti io, e voi dietro, lontani. Al passo. Se mi prende, fermatevi dove siete.
    carmineNc n| E se prende noi?
    ildeNc n| Allora fate gli alberi.`);
}
export const presa3 = async C => {
  await palco(C, 'preso3', 300);
  await D(C, `
    @sfx quake
    | La neve si alza da terra. No: è lei che si alza dalla neve.
    | Ilde lascia andare le braccia. Conta. Uno, due, tre. A otto la cosa la posa vicino al cancello, e con il muso le dà una spintina. *Lì.*
    ildeNc n| (Mi ha rimessa a posto.)`);
};
export async function lago(C) {
  await palco(C, 'radura', 700);
  await D(C, `
    | La radura è in riva al lago gelato. In mezzo alla neve c'è una fila di persone sedute, spalla contro spalla.
    | I gemelli. I tre soldati, senza fucili. In fondo, Ginestra, con una coperta fatta di rami. Sono vivi. Hanno le labbra blu.
    ginestraNc n| Non alzatevi. Se uno si alza, lo rimette giù.
    ildeNc n| Vi ha fatto male?
    ginestraNc n| Ci *conta*. Ogni tanto passa, e ci annusa la testa. Uno, due, tre...
    | A Ilde viene in mente una donna che, alla fine di ogni giornata, conta i bottoni.
    ildeNc s| È la sua mandria. Chi scappava, lui l'ha riportato indietro.
    aldinaNc t| E i cuccioli si tengono all'aperto. Con il pelo che hanno loro. A mezzanotte questi saranno morti di freddo, e lui non capirà perché.`);
  await palco(C, 'fucili', 500);
  await D(C, `
    isottaNc a| Giù! Tutti giù! Ho la linea di tiro!
    | La tenente arriva dal sentiero con altri tre uomini. Sono la retroguardia. Hanno i fucili puntati sul buio, e in mezzo c'è la fila.
    ildeNc a| Ci sono i *suoi*, lì in mezzo!
    isottaNc n| Sparo alto!
    carmineNc n| L'ho già sentita, questa. Ero dall'altra parte.
    ildeNc d| Carmine. Quei fucili per terra.`);
  await lotta(C, 'levaNc');
  await palco(C, 'arriva', 500);
  await D(C, `
    | Un fucile, cadendo, spara. Il colpo va in alto, verso niente. Il rumore va dappertutto.
    levaNc s| Via! *Via!*
    | Corrono. Tutti e tre.
    ildeNc s| Fermi!
    @sfx quake
    | Il lago scricchiola da una riva all'altra. Poi, dal bosco, esce. Ha le corna larghe come una stanza, e la neve non gli cade di dosso.
    | È vecchio. Ha un occhio bianco. Guarda i soldati che corrono, poi la fila, poi loro quattro, in mezzo.
    delmoNc n| Che facciamo?
    ildeNc d| Stiamo qui. Davanti ai bambini. E non corre *nessuno*.`);
  await lotta(C, 'mugghioNc');
  await palco(C, 'fermo', 600);
  await D(C, `
    | Si ferma lui. Ha il fiato corto, che fuma. Quattro persone gli sono rimaste davanti, e nessuna è scappata.
    | Non gli era mai successo. Non sa che cosa si fa.
    @sfx quake
    | Il verso è piccolo, stavolta. Guarda il corno che Delmo porta a tracolla.
    aldinaNc t| È quella voce che cerca. L'hanno lasciato indietro da cucciolo, e la prima voce che ha sentito in tutta la vita è stata la nostra.
    isottaNc n| ...Era una trappola per *me*, quella voce.
    | La tenente è seduta nella neve, senza fucile. Guarda Ilde.
    isottaNc n| Lei che cosa scrive, in quel registro?`);
  const op = ['Portarlo sul ghiaccio, e lasciare che si rompa', 'Rompere il corno, e dire la verità'], tre = saTre70(); if (tre) op.push('Suonare, e camminare verso nord');
  const f = S.flags.finNc = await C.choose('Che cosa fa Ilde?', op); await FINALI[f](C);
}
// ---------------------------------------------------------------- I tre finali
const fine = async (C, n, righe) => {
  await C.wait(500); await D(C, righe.map(r => '| ' + r).join('\n')); chiudi('correre', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500);
  await C.card('Fine', storia('correre').fini[n]); await C.theEnd();
};
const FINALI = [async C => {
  await palco(C, 'ghiaccio', 700);
  await D(C, `
    | Prende il corno dalle mani di Delmo, e scende sul lago. Al passo. Dietro di lei il ghiaccio è spesso un palmo. Più avanti, un dito.
    @sfx quake
    | Suona. Lui le va dietro subito. Non guarda dove mette i piedi: guarda lei.
    ildeNc t| (Non correre. Non farlo capire. Non correre.)
    | Ilde pesa cinquantadue chili. Il ghiaccio la regge. Lei si ferma, e si volta.
    @sfx smash
    @wait 900
    | Non lotta quasi per niente. Finché ha la testa fuori dall'acqua, la guarda, e aspetta che lei gli dica che cosa deve fare.`);
  await palco(C, 'mattina', 800);
  await D(C, `
    | Li portano tutti a casa prima di mezzanotte. Sei coperte, sei tazze, tre piatti presi dal davanzale.
    isottaNc n| Il bosco è pericoloso. Lo scrivo io. ...Ventitré, ha detto?
    ildeNc n| Ventitré.
    | Quella notte Selvarupe dorme con le finestre aperte. Delmo riappende il costume, che adesso è di nuovo l'unico.
    delmoNc n| La settimana prossima lo suono piano.
    aldinaNc t| Suonalo quanto vuoi. Non risponde più nessuno.`);
  await fine(C, 0, ['A Selvarupe, d\'inverno, il corno si sente ancora.', 'Ilde ha chiesto di tornare a contare i morti.', 'Nel registro ne ha scritto uno in più, senza nome.']);
}, async C => {
  await palco(C, 'rompe', 700);
  await D(C, `
    | Ilde posa il corno su un sasso. Guarda Delmo. È lui che alza l'accetta.
    @sfx smash
    | Il Mugghio fa un passo avanti. Annusa i pezzi. Ne tocca uno col naso, e lo sposta di un dito, come per vedere se si alza.
    @wait 700
    | Poi si volta, e se ne va nel bosco. Senza voce da seguire, va dove capita.
    ildeNc n| Tenente. Sono trentaquattro. Undici li hanno tenuti nascosti qui, con un costume e tanta paura.
    osvaldaNc s| Signora Marani!
    ildeNc t| Ho contato per sei anni gente che non poteva più rispondere. Questi possono. Allora glielo si *chiede*.`);
  await palco(C, 'mattina', 800);
  await D(C, `
    | All'alba, nella locanda, la tenente glielo chiede. È la prima volta in vita sua, e non le viene bene.
    | Rovo si alza per primo. Poi altri tre.
    rovoNc n| Così la sera penso ad altro.
    isottaNc n| Gli altri sette non li ho visti. Ho visto una bestia rimettermi in fila tre uomini, e nessuno era morto. Io, in autunno, non ho saputo fare altrettanto.
    | Osvalda lava trentaquattro piatti. Ne tiene quattro sul davanzale.`);
  await fine(C, 1, ['Dei quattro partiti da Selvarupe, ne sono tornati quattro. Ci hanno messo due anni.', 'Sul vecchio chiodo della carbonaia adesso c\'è un cappotto vero.', 'Ogni tanto, d\'inverno, un agnello scappato si ritrova nel recinto.']);
}, async C => {
  await palco(C, 'nord', 700);
  await D(C, `
    ildeNc n| Aldina. Suo padre quanto ci mise?
    aldinaNc n| Tre notti. Sempre al passo.
    | Ilde si mette il corno a tracolla. A Delmo lascia i registri. Tutti e due.
    isottaNc s| Vuole andarci *a piedi*? Con quello dietro?
    ildeNc n| È l'unica cosa che sappiamo di lui. Va dietro a chi suona, e chi cammina non lo tocca.
    @sfx quake
    | Suona. Il Mugghio alza la testa. Passa accanto alla fila, li annusa uno per uno, da Ginestra ai soldati. Sei. Ci sono tutti.
    ginestraNc n| Li lascia a noi?
    aldinaNc t| Li lascia a noi.`);
  await palco(C, 'cammino', 900);
  await D(C, `
    | La prima notte Ilde conta i passi. La seconda smette.
    | Quando si ferma lei, si ferma lui. Si stende contro vento, e nevica dall'altra parte.
    ildeNc n| Lo sai che non ho mai chiesto a nessuno se voleva essere contato?
    | Un occhio bianco si chiude. L'altro resta aperto. È il suo turno.
    @wait 600
    | La terza notte, di là dal Valico Bianco, Ilde suona. E le rispondono in quaranta.
    @sfx quake
    @wait 800
    | Lui non corre. Va al passo, fino in fondo, e si mette in fila.`);
  await palco(C, 'mattina', 800);
  await D(C, `
    | Torna a Selvarupe dopo una settimana, senza corno. La tenente l'ha aspettata.
    isottaNc n| Allora. Il numero.
    ildeNc n| Ventitré residenti. E una nota: «Bestia vera, vista e misurata dalla sottoscritta. Prende chi corre. Si sconsiglia di farci marciare un esercito».
    | La tenente legge due volte. Poi conta i piatti sulla rastrelliera. Si vede che li conta.
    isottaNc n| È tutto vero?
    ildeNc n| La nota sì.
    | Isotta firma.`);
  await fine(C, 2, ['La leva non è più passata da Selvarupe: lo sconsigliava un documento.', 'Aldina, a dicembre, ha ricominciato a fare le tacche.', 'La prima Passata ne contava quarantuno.']);
}];
export const passi70 = [notte1, fienile, notte2, carbonaia, notte3, lago], presa70 = { 1: presa1, 3: presa2, 5: presa3 };
