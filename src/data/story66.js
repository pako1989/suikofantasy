// Fermi così: dialoghi, frasi e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Sassalbo, un paese sotto un passo di montagna. Venticinque anni fa nove persone restarono bloccate undici giorni in un rifugio, con Cosima, la fotografa. Scesero in otto. Alla moglie di Elmo, il falegname, dissero tutti la stessa frase: «È sceso dall'altra parte, verso il mare».
// Che cosa è successo davvero: Elmo è morto la decima notte, di polmonite. L'ha chiesto lui, di dire che se n'era andato: Adalgisa arrabbiata mangia, spacca la legna, litiga; Adalgisa vedova si siede. L'ultima mattina gli altri otto l'hanno messo in posa in mezzo a loro. Nelle foto con la posa lunga chi respira viene mosso: lui è l'unico nitido. Poi Cosima gli ha graffiato il viso, sulla stampa, perché dalla vetrina non lo riconoscesse nessuno.
// Da allora ognuno degli otto, un mese per uno, lascia qualcosa sullo scalino di Adalgisa. Lei l'ha sempre saputo: chi scappa si porta il cappello buono, e lui l'aveva lasciato sul tavolo.
// Le lastre di Cosima sono all'ecolite: tengono l'ultima frase che ognuno ha detto prima dello scatto.
// A che punto si è in S.flags.attoPs (0-5: pari in paese, dispari dentro una lastra), cose viste in visPs, com'è andato il registro in regPs (0-2 per lastra), finale in finPs.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { appaia } from '../appaia.js';

export const PALCHI66 = {};
const palco = async (C, id, ms = 500) => { await PALCHI66[id](C); await C.fade(0, ms); };
export const NOMI66 = { neddaPs: 'Nedda', adalgisaPs: 'Adalgisa', attilioPs: 'Attilio', mafaldaPs: 'Mafalda', ildaPs: 'Ilda', palmiraPs: 'Palmira' };
const F = k => S.flags?.[k];
export const attoPs = () => F('attoPs') || 0, vistoPs = k => !!F('visPs')?.[k];
export const saTutto = () => vistoPs('cappello') && vistoPs('scalino');
export const OBIETTIVI66 = ['Chiedi in paese della fotografia\nPoi accendi la lampada, nello studio', 'Ascolta chi sta partendo\nPoi torna dalla parte della macchina', 'Chiedi in paese che cosa è successo lassù\nPoi accendi la lampada, nello studio', 'Ascolta chi è nel rifugio\nPoi torna dalla parte della macchina', 'Fai le ultime domande in paese\nPoi accendi la lampada, nello studio', 'Ascolta chi è in posa\nPoi torna dalla parte della macchina'];

// ---------------------------------------------------------------- Che cosa si guarda. In paese [nota, testo]; nelle lastre, chi è fermo e che cosa stava dicendo
export const COSE66 = [
  { vetrina: ['La stampa in vetrina: nove persone davanti a un rifugio, un viso graffiato via. Dietro, la scrittura di Cosima: «Nove in posa. Quaranta secondi».', `| La vetrina dello studio. La stampa è lì da stamattina. Nove persone in fila davanti a un rifugio, nella neve. Un viso è graffiato via, con cura, con la punta di uno spillo.
      | Dietro c'è scritto, a matita: «Nove in posa. Quaranta secondi».
      neddaPs n| (Quaranta secondi. Con quella luce, per forza. Chi respira viene mosso. Vengono bene solo i sassi.)`],
    cappello: ['Alla finestra di Adalgisa c\'è un cappello da uomo, di feltro buono, sulla sua forma di legno. Non c\'è polvere.', `| La finestra di Adalgisa. Dentro, sul tavolo, un cappello da uomo. Feltro buono, nastro di seta, sulla sua forma di legno.
      neddaPs n| (Venticinque anni, e non c'è un filo di polvere.)`] },
  null,
  { scalino: ['Ogni primo del mese, sullo scalino di Adalgisa, qualcuno lascia qualcosa: uova, legna, sapone, una candela. Lei li segna su un calendario. Sono otto cose, e tornano sempre nello stesso ordine.', `| Lo scalino di Adalgisa. Oggi è il primo del mese, e c'è un cestino. Sei uova, avvolte una per una nella carta di giornale.
      | Appeso allo stipite c'è un calendario, segnato a penna. Uova. Legna. Miele. Sapone. Candele. Un paio di calze. Farina. Un pesce.
      | Poi di nuovo uova. Otto cose, sempre nello stesso ordine, per venticinque anni.
      neddaPs n| (Un marito scappato che manda le uova?)`],
    lapide: ['Sul muro della chiesa c\'è la lapide dei morti di montagna. Il nome di Elmo non c\'è.', `| Il muro della chiesa, coi nomi di chi è rimasto in montagna. Li legge tutti.
      neddaPs n| (Elmo non c'è. Certo che non c'è. È sceso verso il mare.)
      | Fra due nomi, però, lo scalpellino ha lasciato uno spazio. Giusto una riga.`] },
  null,
  { panca: ['Una panca di Elmo, il falegname. Sotto, a matita: «Per Adalgisa, che non sta mai seduta».', `| Una panca davanti alla chiesa. È la più bella del paese. Sotto l'asse c'è una scritta a matita, da falegname.
      | «Per Adalgisa, che non sta mai seduta.»`],
    retro: ['Cosima ha messo da parte una quarta lastra, avvolta nella carta nera: «Non aprire. Non è per noi».', `| In vetrina, dietro la stampa, Nedda trova una quarta lastra. È avvolta nella carta nera, legata con lo spago.
      | «Non aprire. Non è per noi.»
      neddaPs s| (Quattro. La quarta non l'aveva mai nominata.)`] },
  null,
];
export const GENTE66 = [
  { attilioPs: { a: `neddaPs n| Attilio, lei c'era. In questa foto.
      | Attilio fa la guida. Faceva. Adesso vende corde, e in montagna ci manda gli altri. Guarda la stampa, e poi una corda.
      attilioPs n| Undici giorni. Nevicava di traverso.
      neddaPs n| E il marito di Adalgisa?
      attilioPs n| È sceso dall'altra parte, verso il mare.`, b: `attilioPs n| È sceso dall'altra parte, verso il mare. L'ho già detto.` },
    mafaldaPs: { a: `mafaldaPs f| Nedda! Hai gli occhi di una che non ha mangiato. Siediti.
      neddaPs n| Mi racconta del rifugio?
      | Mafalda continua a pulire lo stesso bicchiere.
      mafaldaPs n| Fagioli. Undici giorni di fagioli. Li contavamo.
      neddaPs n| Ed Elmo?
      mafaldaPs n| È sceso dall'altra parte, verso il mare.
      neddaPs n| (Le stesse parole. Una per una.)`, b: `mafaldaPs n| Mangia qualcosa. Le fotografie non scappano.` } },
  { m1: `| Un uomo giovane, le corde sulla spalla, un braccio alzato verso il passo.
      | «Tre ore. Quattro, se Livio si ferma a guardare le piante. Il tempo tiene.»
      neddaPs n| (Attilio. Aveva la voce di uno che non ha mai sbagliato una nuvola.)`,
    m2: `| Una donna con una marmitta grande come lei.
      | «Ho preso i fagioli. Troppi. Vedrai che me li fate riportare indietro.»`,
    m3: `| Una ragazza sui quindici anni, un piede sulla slitta. Ride. Ha una trombetta di latta in mano.
      | «Io vado davanti! Chi arriva ultimo porta la marmitta!»`,
    m4: `| Un uomo alto, con la giacca da falegname. Guarda indietro, verso le case.
      | «Ditele di tenermi la minestra in caldo. E che il cappello buono l'ho lasciato sul tavolo, che col vento lo perdo.»
      neddaPs n| (Elmo. Eccolo. Ha una bella faccia. Di quelle che non sanno di essere in una fotografia.)` },
  { palmiraPs: { a: `| Palmira, la levatrice, ha fatto nascere metà del paese. Alla gente parla come se avesse appena cominciato a respirare.
      neddaPs n| C'era anche lei, lassù.
      palmiraPs n| C'ero.
      neddaPs n| Stava male qualcuno?
      palmiraPs t| ...Chi te l'ha detto?
      neddaPs n| Nessuno.
      palmiraPs n| È sceso dall'altra parte, verso il mare. Vai a casa, Nedda. Copriti il collo.`, b: `palmiraPs n| Il collo.` },
    mafaldaPs: { a: `| Mafalda sta uscendo dal vicolo di Adalgisa. Ha un cestino vuoto, e lo nasconde dietro la schiena. È un cestino molto grande.
      neddaPs n| Le uova sono sue.
      mafaldaPs s| Quali uova?
      neddaPs n| Mafalda.
      mafaldaPs t| Uova. A una donna sola servono, le uova. Che male c'è? Non glielo dire. Lei crede... Lascia che creda.`, b: `mafaldaPs t| Io ho gennaio. E settembre. Poi si ricomincia.` } },
  { m1: `| L'uomo delle corde è seduto contro la porta. Non sembra più giovane.
      | «Ho detto io che il tempo teneva. L'ho detto io.»`,
    m2: `| La cuoca è china su un tavolo, e fa tanti mucchietti.
      | «Nove a testa oggi, otto domani. Se qualcuno non ha fame lo dica adesso, che li divido.»`,
    m3: `| Una donna coi capelli raccolti, in ginocchio accanto a una branda. Ha l'orecchio sulla schiena del falegname.
      | «Questo non è un raffreddore, Elmo. Respira. Ancora.»
      neddaPs n| (Palmira. Con le mani più ferme che ha.)`,
    m4: `| Il falegname, sulla branda. È sudato, e fuori è inverno. La sua coperta ce l'ha la ragazza che dorme lì accanto.
      | «I miei fagioli dateli alla bambina. E smettetela di guardarmi così, che poi mi preoccupo.»` },
  { ildaPs: { a: `| Ilda porta la posta. Ha quarant'anni, e cammina ancora davanti a tutti.
      ildaPs n| Aspettavo che lo chiedessi a me. Gli altri l'hanno imparata a memoria, la frase. A me hanno detto di stare zitta. Avevo quindici anni.
      neddaPs n| E sei stata zitta venticinque anni.
      ildaPs t| La mattina della foto mi hanno messa accanto a lui. Palmira mi ha detto: «Tienilo per il braccio, che non scivoli». Io l'ho tenuto. Faceva freddo. Lui stava dritto, dritto.
      | Si aggiusta la borsa. È già a posto.
      ildaPs n| Guarda la terza lastra. Guarda bene chi è venuto mosso.`, b: `ildaPs n| Io ho il miele. Marzo e novembre. Vado, che è tardi.` },
    attilioPs: { a: `attilioPs n| Mi hanno detto che accendi la lampada, la sera.
      neddaPs n| Lei dice che il tempo teneva.
      | La corda gli cade di mano. È la prima volta che Nedda gli vede cadere qualcosa.
      attilioPs t| ...Si sente anche quello?
      neddaPs n| L'ultima frase di ognuno. Solo l'ultima.
      attilioPs t| Allora sai che non sono andato più su. Adesso sai anche perché.`, b: `attilioPs t| Vai, vai. Tanto ormai.` } },
  { m1: `| La guida. Ha un braccio dietro la schiena dell'uomo accanto. Nella luce si vede due volte: ha respirato.
      | «Più dritto. Così. Scusami, Elmo.»`,
    m2: `| La cuoca. Il viso è una nuvola: ha pianto, mentre Cosima contava.
      | «Pettinatelo. Ci teneva, ai capelli.»`,
    m3: `| Palmira guarda l'obiettivo come si guarda una porta che si deve chiudere. È mossa appena. Ha respirato piano, per rispetto.
      | «Abbiamo promesso. Tutti. Anche tu, Ilda.»`,
    m5: `| La ragazza. Tiene il falegname per il braccio, con tutte e due le mani. Trema, e nella lastra il tremito è diventato un alone.
      | «È freddo.»`,
    m4: `| Il falegname è in mezzo agli altri, col colletto abbottonato bene. Guarda poco sopra la macchina.
      | Nedda aspetta. Avvicina l'orecchio.
      @wait 1200
      | Niente. Non c'è nessuna frase.
      @wait 800
      | Lo guarda meglio. Gli altri sono tutti un poco sfocati: spalle, mani, fiato. Lui no. Gli si possono contare i bottoni. Gli si possono contare le ciglia.
      neddaPs t| (Quaranta secondi. Chi respira viene mosso.)
      @wait 900
      neddaPs c| (È l'unico nitido.)` },
];

// ---------------------------------------------------------------- Il registro: di chi è ogni frase. In fondo resta un nome senza frase
export const REGISTRI = [
  { titolo: 'Il registro del rifugio: la partenza', dice: 'Cosima teneva un registro. Di chi è ogni frase? Un nome resterà senza.', na: 'Le frasi', nb: 'I nomi', mai: 'Non può averlo detto.', aiuto: 'Il registro di Cosima è chiaro: basta seguirlo con il dito.', fatto: 'Resta Cosima. Nella lastra non si sente: stava dietro la macchina.', forse: 'Potrebbe. Ma il registro dice un\'altra cosa.',
    A: { a: { t: '«Il tempo tiene.»', k: { porta: 'chi parla porta le corde' } }, b: { t: '«Ho preso i fagioli. Troppi.»', k: { porta: 'chi parla porta una marmitta' } }, c: { t: '«Chi arriva ultimo porta la marmitta!»', k: { porta: 'chi parla porta una trombetta' } }, d: { t: '«Il cappello buono l\'ho lasciato sul tavolo.»', k: { porta: 'chi parla non porta niente in testa' } } },
    B: { w: { t: 'Cosima, fotografa: treppiede e lastre', k: { porta: 'un treppiede' } }, x: { t: 'Elmo, falegname: a capo scoperto', k: { porta: 'chi parla non porta niente in testa' } }, y: { t: 'Ilda, quindici anni: una trombetta di latta', k: { porta: 'chi parla porta una trombetta' } }, z: { t: 'Attilio, guida: le corde', k: { porta: 'chi parla porta le corde' } }, v: { t: 'Mafalda, cuoca: una marmitta', k: { porta: 'chi parla porta una marmitta' } } }, va: { a: 'z', b: 'v', c: 'y', d: 'x' } },
  { titolo: 'Il registro del rifugio: il sesto giorno', dice: 'La scrittura di Cosima è più piccola: risparmiava l\'inchiostro. Di chi è ogni frase?', na: 'Le frasi', nb: 'I nomi', mai: 'Non può averlo detto.', aiuto: 'Il registro dice dove stava ognuno: basta seguirlo con il dito.', fatto: 'Resta Ilda. Nella lastra non si sente: dormiva, con due coperte.', forse: 'Potrebbe. Ma il registro dice un\'altra cosa.',
    A: { a: { t: '«L\'ho detto io che il tempo teneva.»', k: { posto: 'chi parla sta contro la porta' } }, b: { t: '«Nove a testa oggi, otto domani.»', k: { posto: 'chi parla sta al tavolo' } }, c: { t: '«Questo non è un raffreddore.»', k: { posto: 'chi parla sta in ginocchio' } }, d: { t: '«I miei fagioli dateli alla bambina.»', k: { posto: 'chi parla sta sulla branda, sveglio' } } },
    B: { w: { t: 'Elmo: a letto da tre giorni. Scherza', k: { posto: 'chi parla sta sulla branda, sveglio' } }, x: { t: 'Mafalda: sempre al tavolo. Conta', k: { posto: 'chi parla sta al tavolo' } }, y: { t: 'Ilda: dorme. Ha due coperte, una non è sua', k: { posto: 'chi dorme non parla' } }, z: { t: 'Attilio: alla porta. Non viene via', k: { posto: 'chi parla sta contro la porta' } }, v: { t: 'Palmira: in ginocchio da stamattina', k: { posto: 'chi parla sta in ginocchio' } } }, va: { a: 'z', b: 'x', c: 'v', d: 'w' } },
  { titolo: 'Il registro del rifugio: l\'undicesimo giorno', dice: 'Ci sono solo i nomi, in fila, da sinistra a destra. Di chi è ogni frase?', na: 'Le frasi', nb: 'I nomi', mai: 'Non può averlo detto.', aiuto: 'Il registro dice come sono venuti, uno per uno.', fatto: 'Resta Elmo. Non dormiva, e non stava dietro la macchina.', forse: 'Potrebbe. Ma il registro dice un\'altra cosa.',
    A: { a: { t: '«Più dritto. Così. Scusami.»', k: { mosso: 'chi parla è venuto doppio' } }, b: { t: '«Pettinatelo.»', k: { mosso: 'chi parla è venuto come una nuvola' } }, c: { t: '«Abbiamo promesso. Tutti.»', k: { mosso: 'chi parla è venuto mosso appena' } }, d: { t: '«È freddo.»', k: { mosso: 'chi parla ha un alone' } } },
    B: { w: { t: 'Attilio: doppio. Ha respirato', k: { mosso: 'chi parla è venuto doppio' } }, x: { t: 'Ilda: un alone. Tremava', k: { mosso: 'chi parla ha un alone' } }, y: { t: 'Elmo: nitido', k: { mosso: 'chi è nitido non parla' } }, z: { t: 'Palmira: mossa appena', k: { mosso: 'chi parla è venuto mosso appena' } }, v: { t: 'Mafalda: una nuvola. Piangeva', k: { mosso: 'chi parla è venuto come una nuvola' } } }, va: { a: 'w', b: 'v', c: 'z', d: 'x' } },
];
const registro = async (C, n) => { const r = await appaia(REGISTRI[n]); (S.flags.regPs ||= [])[n] = r.v; };

// ---------------------------------------------------------------- Le scene
export async function apertura(C) {
  await palco(C, 'studio', 1100); C.music('memoria');
  await D(C, `| Sassalbo, ultimo paese prima del passo. Lo studio fotografico di Cosima Ferri è aperto da quarant'anni. Cosima no: è morta in autunno, e ha lasciato tutto a Nedda, la sua aiutante.
    | Tutto vuol dire una macchina a soffietto, tremila lastre, e nessuna spiegazione.
    neddaPs n| «Ricordi vari.» «Ricordi vari.» «Non so.» Grazie, Cosima. Molto ordinata.
    | Stamattina ha messo in vetrina una vecchia stampa, presa da una scatola di latta. Nove persone nella neve. Le sembrava bella.
    @sfx bussa
    | La donna che entra ha sessant'anni e le maniche rimboccate, in pieno inverno. Non saluta. Indica la vetrina.
    adalgisaPs a| Quello col viso graffiato. Ha la giacca di mio marito.
    neddaPs s| ...Suo marito?
    adalgisaPs n| Elmo. Falegname. Venticinque anni fa è andato su con quelli lì, e la tormenta li ha chiusi dentro undici giorni. Sono scesi in otto.
    neddaPs n| Mi dispiace.
    adalgisaPs a| Non è morto. È *scappato*. È sceso dall'altra parte, verso il mare. Me l'hanno detto tutti e otto. Uno così non si piange. Uno così si aspetta sulla porta, con la scopa.
    | Guarda la stampa. Conta le persone col dito, una volta, e poi un'altra.
    adalgisaPs n| Cosima mi diceva che di quei giorni non aveva foto.`);
  await D(C, `| Nella scatola di latta ci sono tre lastre. Sono pesanti, e brillano un poco, di un azzurro che non sta mai fermo.
    neddaPs n| Queste sono all'ecolite. Cosima la macinava, e la stendeva sul vetro. Non prende solo la luce. Prende anche... Ecco. Se si accende la lampada dietro, ci si può entrare.
    adalgisaPs n| Entrare.
    neddaPs n| È tutto fermo. Ma di ognuno si sente l'ultima cosa che ha detto, prima dello scatto. Solo quella.
    | Adalgisa si tira giù le maniche, piano, prima una e poi l'altra.
    adalgisaPs d| Allora ascoltalo. Voglio sapere che faccia aveva, quando ha deciso.
    | Alla porta si gira.
    adalgisaPs n| E togli quella roba dalla vetrina. No. Lasciala.`);
}
const entra = t => async C => { await palco(C, 'studioN'); C.music('ninna'); C.sfx('fire'); await D(C, t); };
export const passi = [
  entra(`| Di sera, nello studio. Nedda infila la prima lastra nel telaio, e accende la lampada dietro.
    | Sull'etichetta c'è scritto: «La partenza».
    neddaPs n| Non toccare niente, diceva Cosima. Tanto non si può. Ma tu non toccare lo stesso.
    | La luce attraversa il vetro. L'odore è di neve, di ferro, di fagioli.`),
  async C => { await palco(C, 'studioN'); C.music('ninna'); await D(C, `| Nedda spegne la lampada. Lo studio sembra più buio di prima.`); await registro(C, 0); await D(C, `| Partivano per tre ore. Avevano una trombetta e troppi fagioli.
    neddaPs n| Uno che vuole scappare non chiede che gli tengano la minestra in caldo.
    | Lo dice alla macchina a soffietto. È rimasta l'abitudine di parlare con qualcuno, in quella stanza.`); },
  entra(`| La seconda lastra è graffiata ai bordi. L'etichetta dice: «Il sesto giorno».
    neddaPs n| (Quando si resta chiusi insieme per undici giorni, chi è che pensa a fare una fotografia?)
    | Poi si ricorda di com'era Cosima. Quando aveva paura, metteva a fuoco.`),
  async C => { await palco(C, 'studioN'); C.music('ninna'); await D(C, `| La lampada è spenta da un po'. Nedda ha ancora le dita fredde.`); await registro(C, 1); await D(C, `neddaPs t| Al sesto giorno stava male. Come fa, uno così, a scendere da solo dall'altra parte?
    @wait 700
    | Nessuno risponde. In vetrina, il viso graffiato guarda la strada.`); },
  entra(`| La terza lastra è avvolta in un fazzoletto. È l'unica che Cosima abbia fasciato.
    | «L'undicesimo giorno. In posa.»
    | Nedda tiene il fiammifero acceso finché non le scotta le dita. Poi ne prende un altro.`),
];
export async function ultima(C) {
  await palco(C, 'studioN'); C.music('triste');
  await D(C, `| Nedda spegne la lampada. Resta seduta. Il registro è aperto davanti a lei, e bisogna finirlo.`);
  await registro(C, 2);
  await palco(C, 'palmira'); await D(C, `| Palmira è sulla porta. Forse è lì da molto. Si è tolta le scarpe, per non fare rumore, come nelle case dove qualcuno dorme.
    palmiraPs t| La decima notte. Era polmonite. L'ho tenuto seduto fino all'alba, che sdraiato non respirava.
    neddaPs t| Perché in posa? Perché in mezzo a voi?
    palmiraPs n| Perché non ce n'era neanche una. Di fotografie sue. Ci sembrava brutto.
    @wait 900
    neddaPs n| E la frase? Il mare?
    palmiraPs t| Quella è sua. Ce l'ha fatta imparare lui. Il miele, le uova, la legna... quello no. Quello è venuto dopo. Uno alla volta. Per anni non ci siamo neanche detti che lo facevamo tutti.
    | Posa sul tavolo una mano aperta. È vicina alla quarta lastra, quella nella carta nera. Non la tocca.
    palmiraPs n| Il perché è lì dentro. L'ha voluta fare Cosima, quella notte, quando lui ha cominciato a parlare. Noi non l'abbiamo mai aperta.
    palmiraPs t| Tu sei giovane, Nedda. Che cosa le dirai, domani?`);
  await palco(C, 'studioG', 800); C.music('memoria');
  await D(C, `@sfx bussa
    | Mattina. Adalgisa entra senza aspettare risposta. Ha le maniche rimboccate.
    adalgisaPs n| Allora. Che faccia aveva?
    | Sul tavolo ci sono la stampa, il registro chiuso, e la lastra nella carta nera.`);
  const L = ['«È morto lassù. La decima notte.»', '«Rideva. Aveva proprio la faccia di uno che scappa.»']; if (saTutto()) L.push('Darle la quarta lastra, e la lampada');
  const s = await C.choose('Che cosa le dice?', L); S.flags.finPs = s + 1; await FINI[s](C); return fine(C, s);
}
const FINI = [
  async C => {
    C.music('triste');
    await D(C, `neddaPs t| Aveva la febbre. Ha dato la coperta a una ragazza, e i fagioli a tutti. È morto la decima notte. C'era Palmira.
      | Adalgisa non si siede. Guarda la stampa. Appoggia il pollice sul viso graffiato, e lo tiene lì.
      adalgisaPs n| Otto persone.
      neddaPs n| L'aveva chiesto lui.
      adalgisaPs n| Otto persone, per venticinque anni, mi hanno guardata in faccia al mercato.
      | Ringrazia. Paga la stampa, anche se Nedda non vuole. Conta le monete due volte.`);
    await palco(C, 'porte', 900);
    await D(C, `| Quel giorno Adalgisa fa il giro del paese. Bussa a otto porte. A Mafalda restituisce un cestino. A Ilda un vasetto, lavato bene. Ad Attilio una corda da stendere. Non dice niente a nessuno.
      | Da allora sullo scalino, il primo del mese, non c'è più nulla.
      | A primavera sul muro della chiesa la riga vuota ha un nome. Gli otto vengono tutti. Stanno in fondo, vicini, come in posa.
      | Lei è davanti, da sola. A un certo punto, senza voltarsi, si sposta un poco sulla panca.
      @wait 900
      | C'è posto per uno. Ci mettono un po' a decidere chi.`);
  },
  async C => {
    C.music('memoria');
    await D(C, `| Lo dice in fretta. Le esce anche un mezzo sorriso, ed è la cosa di cui si vergognerà di più.
      adalgisaPs n| Rideva.
      neddaPs n| Rideva.
      | Adalgisa la guarda a lungo. Le guarda le mani.
      adalgisaPs a| Lo sapevo. Lo *sapevo*! Che razza di... Con quella giacca, poi! Gliel'avevo rammendata io!
      | Esce sbattendo la porta. Per strada la si sente fino alla fontana. Litiga con il sindaco, che non c'entra niente.`);
    await palco(C, 'scalinoS', 900); C.music('speranza');
    await D(C, `| La stampa adesso sta sul comò di Adalgisa, girata verso il muro. Ogni tanto lei la volta, le dice due parole, e la rigira.
      | A dicembre spacca da sola la legna per tutto l'inverno.
      | Il primo del mese, prima dell'alba, Nedda sale il vicolo con una candela in tasca. Nove cose, adesso, sempre nello stesso ordine.
      | Sullo scalino trova Mafalda, col cestino. Si guardano. Nessuna delle due dice buongiorno.
      mafaldaPs t| Che cosa le hai detto?
      neddaPs c| È sceso dall'altra parte. Verso il mare.`);
  },
  async C => {
    C.music('triste');
    await D(C, `| Nedda scioglie lo spago. Mette la lastra nel telaio. Poi le porge i fiammiferi.
      neddaPs n| Io non l'ho aperta. C'è scritto che non è per noi.
      | Adalgisa prende i fiammiferi. Nedda esce, e chiude la porta. Aspetta in strada, al freddo, e non guarda dentro.`);
    await palco(C, 'notte', 1200);
    await D(C, `| La decima notte. Sono tutti fermi. Adalgisa cammina fra di loro con le maniche rimboccate, e si ferma davanti alla branda.
      | «Non ditele che sono morto. Se sono morto si siede, e chi la rialza più. Ditele che sono scappato. Che sono uno stupido. Adalgisa arrabbiata mangia, spacca la legna, campa cent'anni.»
      @wait 900
      | È più lunga di una frase. Cosima aveva tenuto aperto finché aveva potuto.
      | «...E il cappello buono, che se lo tenga. A me stava largo.»
      @wait 1200
      adalgisaPs c| Ti stava benissimo.`);
    await palco(C, 'studioG', 1000); C.music('memoria');
    await D(C, `| Quando apre la porta, ha gli occhi rossi e i fiammiferi ancora in mano.
      adalgisaPs n| Lo sapevo.
      neddaPs s| ...Che cosa?
      adalgisaPs n| Uno che scappa si porta il cappello buono. L'ho capito la prima sera.
      neddaPs s| Ma allora... Venticinque anni con la scopa sulla porta!
      adalgisaPs n| E che dovevo fare? Il primo del mese mi arrivano le uova. Il mese dopo la legna. Otto persone che dicono le bugie così male, tutte con le stesse parole. Ci tenevano tanto.
      @wait 700
      adalgisaPs t| Se glielo dicevo, smettevano di venire.`);
    await palco(C, 'posa', 1000); C.music('speranza');
    await D(C, `| Il primo del mese, sullo scalino, chi arriva con la legna trova la porta aperta, una tavola lunga, e tutti gli altri già seduti con la faccia di chi è stato scoperto.
      adalgisaPs n| La minestra è in caldo. Da un po'.
      | Prima che faccia buio, Nedda mette tutti in fila davanti alla casa. Pianta il treppiede.
      neddaPs n| Quaranta secondi. Fermi così!
      | Adalgisa sta in mezzo. Ha in testa un cappello da uomo, di feltro buono.
      @sfx knock ; wait 1400
      | Non sta fermo nessuno. Mafalda ride al sesto secondo, Attilio si gratta il naso, Ilda guarda chi arriva ultimo.
      | La lastra è da buttare. Nedda la stampa lo stesso, e la mette in vetrina. Dietro, a matita, ci scrive:
      | «Nove in posa. Tutti mossi.»`);
  },
];
async function fine(C, n) {
  chiudi('posa', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500);
  await C.card('Fine', storia('posa').fini[n]); await C.theEnd();
}
