// Un Vohl a tavola: dialoghi, cene e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Due anni prima della storia principale. Fatti che valgono: casa Vohl ha ventidue finestre e una luce sola (story3.js); a Passo Lungo Kasimir ha riportato giù centoventi persone (chats.js); «Mio padre diceva che parlo troppo» (story.js); «un Vohl seduto è una sedia sprecata» (story5.js). Il mantello della notte di temporale Kasimir lo capirà solo nel capitolo 5: qui non deve capirlo.
// Che cosa è successo davvero: l'ordine di tenere il passo lo aveva firmato il generale. Poi ne ha mandato un altro, «scendete», che non è mai arrivato: la linea era interrotta. Kasimir ha disobbedito a un ordine che suo padre aveva già ritirato. Il padre a tavola non fa domande perché Kasimir non sa mentire: finché tace, nessuno sa niente.
// A che punto si è in S.flags.attoVt (0-2, una cena per giorno), cose viste in visVt, silenzi portati in fondo in zittoVt, confessioni in confVt, com'è andato il duello in duelVt (1 vinto), finale in finVt.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { tavola } from '../tavola.js';

export const PALCHI63 = {};
const palco = async (C, id, ms = 500) => { await PALCHI63[id](C); await C.fade(0, ms); };
export const NOMI63 = { padreVt: 'Generale Vohl', trudeVt: 'Trude', hankeVt: 'Signora Hanke', dornVt: 'Commissario Dorn' };
export const attoVt = () => S.flags?.attoVt || 0, vistoVt = k => !!S.flags?.visVt?.[k], zitto = () => S.flags?.zittoVt || 0;
// Il terzo finale c'è solo per chi non ha mai confessato davanti a Selene, e ha saputo tacere almeno tre volte
export const puoLeggere = () => !S.flags?.confVt && zitto() >= 3;

export const OBIETTIVI63 = ['Rivedi la casa, poi siediti a tavola', 'Gira per casa, poi siediti a tavola', 'Parla con tutti, poi siediti a tavola'];

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE63 = [
  { ritratti: ['Nella sala ci sono i ritratti di tutti i Vohl. Sono tutti in piedi. C\'è anche il mio.', `| I ritratti dei Vohl. Nove generazioni, tutti in piedi. Il pittore aveva chiesto al generale di sedersi. Il pittore non lavora più qui.
      | L'ultimo a destra è Kasimir a diciotto anni. Sembra uno che sta per chiedere scusa.
      kasimir n| Il chiodo è storto.
      | Lo raddrizza. È sempre stato storto. Lo raddrizza ogni volta che torna.`],
    sedia: ['A tavola ci sono quattro sedie. Siamo in tre da undici anni.', `| Il tavolo è apparecchiato per tre, ma le sedie sono quattro.
      | Quella vicino alla stufa è di sua madre. Non la sposta nessuno. Non ne parla nessuno. Trude le toglie la polvere tutti i venerdì.`],
    finestre: ['Ventidue finestre, e una luce sola. Di notte mio padre fa il giro e controlla che siano chiuse.', `| Fuori è già buio. Ventidue finestre, e una luce sola: a casa Vohl l'olio si conta.
      trudeVt n| Il signor generale fa ancora il giro, sa? Tutte le notti. Dice che controlla le finestre.
      kasimir n| Sono sempre chiuse.
      trudeVt n| E lui sempre controlla. Si ferma un po' davanti alle vostre stanze. Lì, si vede, le finestre sono più difficili.`] },
  { carta: ['Sulla carta di Passo Lungo ci sono centoventi spilli. Sono tutti dalla parte della valle.', `| Sul muro, accanto allo studio, c'è la carta di Passo Lungo, con gli spilli. Ogni spillo, un uomo.
      | Nei bollettini gli spilli stanno sul passo. Qui qualcuno li ha tolti e li ha rimessi uno per uno in fondo alla valle. Sono centoventi. Kasimir li conta due volte.
      kasimir n| ...Un esercizio, suppongo.`],
    stivali: ['Gli stivali di mio padre sono bagnati fino alla caviglia. Questa notte è uscito.', `| Gli stivali del generale, accanto alla porta. Lucidi, come sempre. Ma il cuoio è bagnato, e c'è della neve nel tacco.
      trudeVt n| È uscito alle quattro. È andato all'ufficio del telegrafo, che a quell'ora è chiuso.
      kasimir n| E che cosa ha fatto?
      trudeVt n| Ha aspettato che aprisse.`],
    pianoforte: ['Il pianoforte è chiuso a chiave da undici anni. La chiave è nella serratura.', `| Il pianoforte di sua madre. È chiuso a chiave, e la chiave è nella serratura.
      | Nessuno ha mai detto che non si può aprire. È che bisognerebbe parlarne.
      kasimir n| Sol. Il sol era scordato.
      | Appoggia un dito sul coperchio, all'altezza giusta. Il legno non suona.`] },
  { ordine: ['L\'ordine di tenere Passo Lungo «fino all\'ultimo uomo» è firmato A.V. Le iniziali di mio padre.', `| Sullo scrittoio del generale, bene in vista, c'è la copia dell'ordine. «Passo Lungo va tenuto fino all'ultimo uomo.» Data, ora, timbro.
      | In fondo, due iniziali: A.V.
      @wait 600
      kasimir t| ...Lo sapevo. Conosco la sua A. Ce l'avevo in tutte le pagelle.
      | Quando l'ha firmato, il generale sapeva quale compagnia c'era lassù? L'elenco è spillato dietro. Il primo nome è «Vohl, K.».`],
    telegramma: ['Un telegramma tornato indietro: «PASSO LUNGO. SCENDETE. SUBITO. VOHL». Non recapitato.', `| Nel cestino c'è un foglio, piegato bene. Nessuno piega bene una cosa che butta via.
      | «PASSO LUNGO. SCENDETE. SUBITO. VOHL.» Sopra, un timbro: «NON RECAPITATO. LINEA INTERROTTA».
      @wait 900
      | La data è quella del dodici. L'ora è tre ore dopo l'altro ordine, e un'ora prima che Kasimir decidesse da solo.
      kasimir s| ...
      | Lo rimette nel cestino. Piegato bene, dalla stessa parte.`],
    torta: ['La signora Hanke ha lasciato una torta. Sul biglietto c\'è scritto «per il posto».', `| Su un tavolino, vicino alla cucina, c'è una torta di mele, un po' bruciata da un lato. Il biglietto dice: «Grazie per il posto».
      trudeVt n| Il signor generale ne ha mangiate due fette. In piedi, stanotte, con la candela. Io non ho visto niente.`] },
];

// ---------------------------------------------------------------- Con chi si parla. a la prima volta, b le altre
export const GENTE63 = [
  { trudeVt: { a: `trudeVt f| Signorino! È magro. È *trasparente*. Che cosa vi danno, lassù?
      kasimir f| Rape, Trude.
      trudeVt a| Rape! A un Vohl!
      kasimir n| Le rape non sanno chi siamo. È la loro qualità migliore.`, b: `trudeVt n| Vada a lavarsi le mani. Capitano o non capitano.` },
    selene: { a: `| Selene è in piedi vicino alla finestra, con la divisa bianca. È nuova. Ha ancora le pieghe della scatola.
      kasimir s| Inquisitrice! Dal lunedì?
      selene n| Dal martedì. Il lunedì ho interrogato il sarto.
      kasimir n| Ti sta bene.
      selene n| Lo so. È regolamentare.
      @wait 500
      selene n| Kasimir. Adesso, se sento una cosa, la devo scrivere. Anche in casa. Anche se è una sciocchezza.
      kasimir n| Me ne ricorderò.
      selene t| È per questo che te lo dico.`, b: `selene n| Hai un bottone cucito male. Vieni qui.` } },
  { trudeVt: { a: `trudeVt n| Lo sente? Non parla nessuno. Undici anni che servo a tavola in una casa dove si sentono i cucchiai.
      kasimir n| Non abbiamo niente di interessante da dire.
      trudeVt n| Eh, no. Io porto i piatti: vedo chi guarda chi. Avete tutti e tre una cosa da dire, e aspettate che la dica un altro.`, b: `trudeVt n| Quando nessuno risponde, signorino, lui poi una cosa la dice. Ci vuole pazienza. È come il brodo.` },
    selene: { a: `| Selene rilegge gli appunti della cena. Sono quattro pagine.
      kasimir s| Hai scritto *la cena*?
      selene n| Ore otto e dieci: il generale chiede del viaggio. Ore otto e undici: silenzio. Ore otto e quattordici: minestra.
      kasimir n| È un documento molto noioso.
      selene n| È l'intenzione.`, b: `selene n| «Ore otto e venti: mio fratello non dice niente.» L'ho scritto tre volte. Era importante.` },
    padreVt: { a: `| Il generale è davanti alla finestra, dritto. Fuori c'è il giardino, sotto la neve. Guarda la siepe.
      kasimir n| Buongiorno, signore.
      padreVt n| Capitano.
      @wait 700
      | Resta lì. Anche Kasimir resta lì. Passano forse tre minuti. A casa Vohl è una conversazione.
      padreVt n| La siepe va potata.
      kasimir n| Sì, signore.
      | Il generale fa per andarsene. Poi si ferma accanto a lui, un momento, e gli toglie un filo dalla spalla. Con due dita, come si toglie la neve da un davanzale.`, b: `padreVt n| La siepe.
      kasimir n| Me ne occupo io, signore.` } },
  { selene: { a: `selene n| Dorn è bravo. Ti farà una domanda sola, e poi starà zitto. La gente riempie i silenzi. È così che li prende.
      kasimir n| E tu come fai a saperlo?
      selene n| Gliel'ho insegnato io, martedì.
      @wait 500
      selene t| Non riempirlo, Kasimir.`, b: `selene n| Stasera scrivo io. Dorn detta, io scrivo. Ho una calligrafia molto lenta, quando voglio.` },
    trudeVt: { a: `trudeVt n| Stasera siete in quattro, con quel signore. Gli do la sedia zoppa.
      kasimir n| Abbiamo una sedia zoppa?
      trudeVt g| Da stamattina.`, b: `trudeVt n| Mangi, stasera. Chi ha la bocca piena non dice sciocchezze.` },
    padreVt: { a: () => `padreVt n| Il fianco sinistro. ${S.flags.duelVt ? 'Oggi era coperto. Quasi.' : 'Lo lasci ancora scoperto.'}
      kasimir n| Sì, signore.
      padreVt n| ...Stasera vieni a tavola in divisa.
      | È strano: di solito, in licenza, la divisa non si porta. Kasimir sta per chiedere perché. Poi vede che anche suo padre ha messo la sua, con tutte le medaglie. Non lo fa mai.`, b: `padreVt n| Alle otto.` } },
];

// ---------------------------------------------------------------- Le cene. sil: quello che succede a ogni silenzio (l'ultimo chiude il discorso); risp: [frase, seguito, 1 se è una confessione]
export const CENE = [
  [{ chi: 'padreVt', dice: '«Il viaggio.»', sil: [`selene n| Il treno delle sei è in ritardo da un mese. Ho scritto alle ferrovie.`, `trudeVt f| Ecco la minestra! Il signorino il doppio, che è trasparente.
        | Il generale allunga la mano, e gira il manico del mestolo verso Kasimir. Mezzo palmo. Nessuno lo nota, tranne Kasimir, che non sa che cosa farsene.`],
      risp: [['«Buono, signore.»', `kasimir n| Buono, signore.
        padreVt n| Bene.
        | Il discorso sul viaggio è finito. È stato uno dei più lunghi dell'anno.`], ['«Lungo. Il treno si è fermato due ore nella neve, e c\'era una signora con un\'oca...»', `kasimir f| Lungo. Il treno si è fermato due ore nella neve, e una signora aveva un'oca, e l'oca...
        padreVt n| Parli troppo.
        | Lo dice senza alzare gli occhi. Però smette di mangiare finché Kasimir non ha finito la storia dell'oca. Kasimir se ne accorge solo dopo.`]] },
    { chi: 'padreVt', dice: '«A Passo Lungo nevica ancora?»', sil: [`padreVt n| A novembre nevica sempre.
        | Si è risposto da solo. Non succede mai.`, `selene n| I giornali dicono centoventi rientrati su centoventi. È un numero curioso, per un passo da tenere fino all'ultimo uomo.`, `padreVt n| I giornali contano male.
        | Selene lo scrive. «I giornali contano male.» Guarda suo padre, poi la frase, poi di nuovo suo padre.`],
      risp: [['«Nevicava, quando siamo scesi.»', `kasimir n| Nevicava, quando siamo scesi.
        | «Scesi.» Selene alza la matita. Il generale tossisce. Tossisce molto forte, per uno che non è raffreddato.
        padreVt n| Il sale, Selene.
        | La matita si abbassa.`], ['«Sempre, signore.»', `kasimir n| Sempre, signore.
        padreVt n| Bene. La neve pulisce.`]] },
    { chi: 'selene', dice: '«Chi ha dato l\'ordine di scendere?»', sil: [`| Il cucchiaio del generale si ferma a metà strada. Poi riparte.`, `padreVt n| Selene. A tavola non si interroga.
        selene n| Era una domanda.
        padreVt n| Le domande hanno un'altra faccia.`, `trudeVt n| Lo strudel! È venuto storto. È buono uguale.
        | Selene chiude il quaderno. Kasimir capisce che stava trattenendo il fiato, e che non era il solo.`],
      risp: [['«L\'ho dato io.»', `kasimir d| L'ho dato io.
        @wait 900
        | Selene appoggia la matita. Non ha scritto. La guarda, come se fosse di qualcun altro.
        selene t| Non dovevi dirlo a me.
        padreVt n| ...Trude. Lo strudel.`, 1], ['«Non posso dirlo.»', `kasimir n| Non posso dirlo.
        selene n| «Non posso» o «non voglio»?
        padreVt n| Sono due verbi. Mangia.`]] }],
  [{ chi: 'hankeVt', dice: '«Mio figlio dice che lassù lei ha detto una frase. Che frase era?»', sil: [`| Il generale guarda il figlio. È la prima volta, in due giorni, che lo guarda mentre sta per parlare, e non dopo.`, `hankeVt f| Non importa. Lui se l'è scritta sulla manica. Con l'inchiostro buono, che non va più via.`, `selene n| «Ritirarsi è avanzare verso i vivi.» Trattato sulle ritirate, pagina quarantuno. L'ha scritto una stratega della Lega. In accademia lo fanno studiare perché se ne rida.
        padreVt n| Io non ho riso.
        | Selene non scrive neanche questa.`],
      risp: [['«Ritirarsi è avanzare verso i vivi.»', `kasimir n| «Ritirarsi è avanzare verso i vivi.»
        hankeVt t| Ecco. Quella.
        | Il generale appoggia il coltello. È una frase del nemico, e in accademia la fanno studiare perché se ne rida. Nel suo studio ce n'è una copia, dietro la storia della cavalleria. È sottolineata.`], ['«Che faceva freddo, signora.»', `kasimir n| Che faceva freddo, signora.
        hankeVt r| Mio figlio l'ha detta meglio.`]] },
    { chi: 'padreVt', dice: '«Un soldato tiene il posto. È l\'unica cosa che gli si chiede.»', sil: [`hankeVt t| Mio marito l'ha tenuto, il posto. Sei anni fa. È ancora lì.`, `| Il generale posa il tovagliolo.
        padreVt n| Lo so, signora. Compagnia Hanke, terzo battaglione. L'ordine era mio.
        @wait 700
        hankeVt n| Sì. C'erano le iniziali.`, `padreVt n| ...
        padreVt t| Stasera tutti e due i miei figli mangiano a casa.
        | Lo dice al sale. Poi si alza, e va a controllare una finestra.`],
      risp: [['«Sì, signore.»', `kasimir n| Sì, signore.
        | La signora Hanke lo guarda. Non è arrabbiata. È solo un po' più sola di prima.`], ['«E se il posto non serve più a niente?»', `kasimir d| E se il posto non serve più a niente, signore?
        | Il silenzio, stavolta, è del generale.
        padreVt n| Allora ci vuole qualcuno che lo dica. E di solito è quello che perde i gradi.`]] },
    { chi: 'selene', dice: '«Domani a cena viene il commissario Dorn. Vuole un nome.»', sil: [`selene n| Se mi dici una cosa, io la devo scrivere. Lo sai.`, `selene t| Quindi non dirmela.`, `padreVt n| La signorina ha ragione. Passate il pane.
        | Il pane fa il giro del tavolo. Lo prendono tutti e quattro, anche chi non ne vuole.`],
      risp: [['«Glielo darò. Sono stato io.»', `kasimir d| Glielo darò. L'ordine di scendere l'ho dato io, e lo darei di nuovo.
        hankeVt t| ...Oh, figliolo.
        | Selene chiude gli occhi. Quando li riapre è l'Inquisitrice.
        selene n| Ore nove e sei. Agli atti.`, 1], ['«Non sono affari vostri.»', `kasimir n| Non sono affari vostri.
        selene n| Lo sono diventati quando hai scritto centoventi su centoventi. Nessuno scrive un numero così senza volere che qualcuno glielo chieda.`]] }],
  [{ chi: 'dornVt', dice: '«Capitano Vohl. Mi racconti la sera del dodici.»', sil: [`dornVt n| Prendo nota: il capitano tace.
        padreVt n| Prenda nota anche del sale. Manca.`, `| Il commissario sposta il peso sulla sedia. La sedia fa un rumore, e lui smette di sorridere.
        trudeVt n| È la sedia degli ospiti.`, `dornVt n| ...Fa piuttosto freddo, in questa casa.
        | L'ha riempito lui, il silenzio. Selene lo scrive, con una calligrafia bellissima e molto lenta.`],
      risp: [['«Nevicava. L\'ordine era di tenere.»', `kasimir n| Nevicava. L'ordine era di tenere.
        dornVt n| E avete tenuto?
        kasimir n| Per quattro giorni.
        dornVt n| Gliene avevano chiesti di più.`], ['«Non ricordo.»', `kasimir n| Non ricordo.
        | Lo sanno tutti che non è vero. Kasimir Vohl diventa rosso dal colletto in su, e ci mette otto secondi.
        dornVt n| Non è molto pratico, vero?`]] },
    { chi: 'dornVt', dice: '«L\'ordine di tenere era firmato. Vuole dirmi da chi?»', sil: [`| Sul tavolo, la mano del generale si apre. È vuota. Resta lì, col palmo in su, vicino al piatto di Kasimir.`, `padreVt n| Da me.
        dornVt s| Generale, non occorre che lei...
        padreVt n| Sapevo quale compagnia era lassù. Lo scriva. Con la data.`, `| Selene ha smesso di scrivere.
        selene t| ...Lo sapevi.
        padreVt n| Un Vohl non si può togliere da un elenco perché è un Vohl. Se lo toglievo, ne mettevo un altro.`],
      risp: [['«Lo chieda a chi lo ha firmato.»', `kasimir n| Lo chieda a chi lo ha firmato.
        dornVt n| È un'idea.
        padreVt n| È seduto qui davanti. Può fare presto.`], ['«Dal comando.»', `kasimir n| Dal comando.
        padreVt n| Ha un nome, il comando. Lo metta, commissario. Vohl, con l'acca.`]] }],
];
async function turno(C, t) {
  for (let i = 0; i < t.sil.length; i++) {
    const r = await tavola({ chi: t.chi, dice: t.dice, risp: t.risp.map(x => x[0]), passo: i, passi: t.sil.length });
    if (r >= 0) { if (t.risp[r][2]) S.flags.confVt = 1; return D(C, t.risp[r][1]); }
    await D(C, t.sil[i]);
  }
  S.flags.zittoVt = zitto() + 1;
}
const cena = async (C, n) => { for (const t of CENE[n]) await turno(C, t); };

// ---------------------------------------------------------------- L'inizio
export async function apertura(C) {
  await palco(C, 'arrivo', 1100); C.music('memoria');
  await D(C, `| Vostrad, novembre. Il capitano Kasimir Vohl torna a casa in licenza. Tre giorni.
    | Si pulisce gli stivali prima di entrare. Tre volte.
    trudeVt f| Signorino!
    padreVt n| Capitano.
    kasimir n| Generale.
    @wait 700
    | Il padre è in cima alla sala, in piedi. Il figlio è sulla porta, in piedi. Sono stati lontani otto mesi.
    padreVt n| Si cena alle otto.
    kasimir n| Sì, signore.
    | Il generale fa un passo verso di lui. Poi sembra ricordarsi di qualcosa, e va a controllare una finestra.
    selene n| Benvenuto a casa. Hai i capelli fuori ordinanza.
    kasimir f| Anche tu mi sei mancata.
    | Di Passo Lungo, nessuno ha detto niente. Lo ha notato solo lui. O almeno, lui crede.`);
}

// ---------------------------------------------------------------- Dopo ogni momento libero, la cena
export const passi = [
  async C => {
    await palco(C, 'cena1'); C.music('ninna');
    await D(C, `| Le otto. Tre piatti, quattro sedie. Il generale resta in piedi finché non sono seduti tutti. Poi si siede anche lui, ma sul bordo.
      trudeVt n| Buon appetito.
      | Si sentono i cucchiai.
      | A tavola, in casa Vohl, si può rispondere. Oppure si può stare zitti, e vedere chi parla al posto tuo.`);
    await cena(C, 0);
    await palco(C, 'corridoio', 700); C.music(null);
    await D(C, `| Notte. Kasimir non dorme: il materasso è troppo morbido, e nessuno russa.
      | Nel corridoio ci sono dei passi. Lenti, regolari. Una finestra. Un'altra finestra. Si fermano davanti alla sua porta.
      @wait 1200
      | Kasimir si siede sul letto. Potrebbe dire «avanti». Prova a pensare a che cosa direbbe dopo.
      | I passi ricominciano. Le finestre, in quel corridoio, sono due. Lui ne ha contate cinque.`);
  },
  async C => {
    await palco(C, 'cena2'); C.music('ninna');
    await D(C, `| Alle otto meno cinque suonano alla porta. È una donna col cappotto della domenica e una borsa stretta davanti.
      hankeVt n| Mi scusi. Cercavo il capitano Vohl. Mio figlio è... era con lui, a Passo Lungo. È tornato. Volevo solo dirglielo.
      | Nessuno sa che cosa fare. In quella casa non suona nessuno.
      padreVt n| Trude. Un piatto.
      trudeVt s| Ma, signor generale... le sedie...
      padreVt n| Un posto c'è.
      @wait 900
      | Sposta lui la sedia vicino alla stufa. Quella. Undici anni, e fa un rumore come tutte le altre.`);
    await cena(C, 1);
    await palco(C, 'giardino', 900); C.music('triste');
    await D(C, `| L'alba del terzo giorno. Un colpo alla porta, uno solo. Kasimir scende in giardino, e c'è suo padre con due lance da allenamento.
      padreVt n| In guardia.
      kasimir s| Signore, sono le sei.
      padreVt n| Sei e quattro. In guardia.`);
    S.flags.duelVt = await C.duel('padreVt') === 'win' ? 1 : 0; await palco(C, 'giardino', 400); C.music('triste');
    await D(C, S.flags.duelVt ? `| La lancia del generale cade nella neve. Si china a raccoglierla. Ci mette più del dovuto, e Kasimir vede che la mano gli trema.
      padreVt n| Il fianco sinistro lo copri, adesso.
      kasimir n| Me l'ha insegnato un sergente, signore.
      padreVt n| Bravo sergente.` : `| La punta della lancia si ferma sul fianco sinistro di Kasimir. Non lo tocca nemmeno.
      padreVt n| Il fianco sinistro. È lo stesso di quando avevi nove anni.
      kasimir n| Sì, signore.
      padreVt n| Trovati qualcuno che te lo copra.`);
    await D(C, `@wait 700
      padreVt n| Stasera Dorn ti farà una domanda. Tu non sai mentire. Non hai mai imparato. L'hai preso da tua madre.
      | È la prima volta in undici anni che la nomina. La siepe, la neve e Kasimir aspettano il resto.
      padreVt n| Quindi non rispondere.`);
  },
];

// ---------------------------------------------------------------- La terza cena e i tre finali
export async function ultima(C) {
  await palco(C, 'cena3'); C.music('ninna');
  await D(C, `| Le otto della terza sera. Il commissario Dorn è un uomo gentile. Ha portato dei fiori. Ha appoggiato il cappello su una lettera di arresto senza il nome.
    dornVt n| Che bella tavola. Non vorrei disturbare. È una cosa di cinque minuti.
    | Selene ha davanti il verbale. Il generale ha addosso tutte le medaglie. La sedia di Dorn ha una gamba più corta delle altre.`);
  await cena(C, 2);
  await D(C, `@wait 600
    dornVt n| Bene. Allora mi resta una domanda sola.
    | Appoggia la penna, incrocia le mani, e sorride.
    dornVt n| L'ordine di tenere, il generale. E l'ordine di scendere?
    @wait 1200
    | Si sentono i cucchiai. Poi non si sentono più nemmeno quelli.`);
  const L = ['«L\'ho dato io.»', 'Tacere.']; if (puoLeggere()) L.push('Alzarsi, e dire centoventi nomi.');
  const s = await C.choose('Che cosa fa Kasimir?', L); S.flags.finVt = s + 1; await FINI[s](C); return fine(C, s);
}
const letto = () => vistoVt('telegramma');
const FINI = [
  async C => {
    C.music('memoria');
    await D(C, `| Kasimir si alza in piedi. Un Vohl certe cose le dice in piedi.
      kasimir d| L'ho dato io. Il dodici, alle undici di sera. Nessuno me l'ha suggerito, e nessun altro ne sapeva niente.
      dornVt n| Capisce che cosa significa?
      kasimir d| Centoventi persone a casa. Lo so a memoria, signore. Potrei elencargliele.
      @wait 700
      | Suo padre non dice una parola. Ha la mano destra in tasca, chiusa su qualcosa. ${letto() ? 'Kasimir sa che cos\'è. Lo guarda, e fa di no con la testa: un movimento piccolissimo.' : 'Kasimir la vede, e non sa che cosa sia.'}
      padreVt c| ...
      dornVt n| Selene, scriva. Il capitano è degradato a tenente. Resta in servizio. L'Impero non può permettersi di processare uno che ha riportato indietro *tutti*: qualcuno potrebbe chiedere degli altri passi.
      | Selene scrive. La calligrafia, stavolta, non è bella per niente.`);
    await palco(C, 'porta', 900); C.music('speranza');
    await D(C, `| La mattina dopo, sulla porta. Il treno è alle sette.
      padreVt n| Tenente.
      kasimir n| Generale.
      | Il generale gli stacca dalle spalle le mostrine da capitano. Lo fa piano, un punto alla volta, con le forbicine di sua moglie. Potevano farlo in caserma.
      padreVt n| Hai parlato troppo.
      kasimir n| Sì, signore.
      @wait 900
      padreVt n| ...L'hai detto bene.
      | ${letto() ? 'Quando il treno parte, Kasimir trova nella tasca del cappotto un telegramma, piegato bene. Lo aveva già letto. Lo rilegge fino a Collalto.' : 'Quando il treno parte, il generale è ancora sulla porta. Ha in mano un foglio piegato bene, e lo guarda come si guarda un treno perso.'}`);
  },
  async C => {
    C.music('triste');
    await D(C, `| Kasimir tace.
      | Uno. Due. Tre. Il commissario sorride e aspetta. È bravissimo, ad aspettare.
      @wait 1100
      padreVt n| Anche quello.
      dornVt s| Come?
      padreVt n| Anche l'ordine di scendere. È mio.
      | Mette sul tavolo un foglio piegato bene. «PASSO LUNGO. SCENDETE. SUBITO. VOHL.» Con la data del dodici.
      ${letto() ? '| Kasimir lo aveva già letto. Sentirlo appoggiare su quel tavolo, davanti a tutti, è un\'altra cosa.' : 'kasimir s| ...Signore?'}
      dornVt n| Ma qui c'è scritto «non recapitato».
      padreVt n| La linea era interrotta. L'ordine no. Il capitano ha obbedito prima di riceverlo. È un ragazzo puntuale.
      @wait 900
      dornVt n| Generale. Lei ha annullato un ordine dell'Imperatore per... per suo figlio.
      padreVt n| Per centoventi. Gli altri centodiciannove hanno un padre anche loro.`);
    await palco(C, 'scale', 900); C.music('speranza');
    await D(C, `| Gli tolgono il comando la sera stessa. Con molto rispetto. Gli lasciano la casa, le medaglie e le finestre.
      | A Kasimir abbassano il grado, perché qualcuno deve pur aver sbagliato qualcosa. Tenente.
      | Alle due di notte il generale fa il giro. Una finestra. Un'altra. Poi trova il figlio seduto sugli scalini.
      padreVt n| Un Vohl seduto è una sedia sprecata.
      kasimir n| Sì, signore.
      @wait 1200
      @pose padreVt sit
      | Il generale si siede accanto a lui. Sul bordo.
      | Restano lì fino a quando fa chiaro. Non si dicono niente. Kasimir, stavolta, riesce a sentire quasi tutto.
      | Non ne parleranno mai più. Anzi, col tempo, il generale smetterà di parlare con chiunque. Ma nella casa con una luce sola, quella notte, le finestre accese erano due.`);
  },
  async C => {
    C.music('memoria');
    await D(C, `| Kasimir si alza. Non guarda il commissario. Guarda il muro, all'altezza dei ritratti.
      kasimir d| Adler, Josef. Soldato semplice. A casa.
      kasimir d| Amsel, Karl. Trombettiere. A casa.
      kasimir d| Bauer, Emil...
      dornVt n| Capitano. Le ho chiesto un nome.
      kasimir d| ...caporale. A casa.
      @wait 700
      | Continua. Li sa a memoria, tutti, col grado. Dopo ogni nome dice «a casa».
      | Alla lettera H si ferma un momento.
      kasimir f| Hanke, Tomas. Soldato semplice. A casa. Sua madre fa una torta di mele.
      | Al quarantesimo nome la signora Trude smette di fingere di sparecchiare. Al settantesimo il commissario posa la penna.
      selene n| Continua a scrivere, commissario? O continuo io? Per ora ho «cena, tre ore, molti nomi». Nessuno di loro mi risulta morto. Non so di quale reato si tratti.
      @wait 900
      | È quasi mezzanotte.
      kasimir n| Zeller, Anton. Cuoco. A casa. Centodiciannove.
      padreVt n| Ne manca uno.
      kasimir n| ...Signore?
      | Il generale si alza in piedi.
      padreVt t| Vohl, Kasimir. A casa.`);
    await palco(C, 'porta', 1000); C.music('speranza');
    await D(C, `| Il verbale di Selene Vohl, Inquisitrice da quattro giorni, è di una riga: «Cena in famiglia. Nessun rilievo».
      | Il commissario Dorn l'ha firmato. Ha chiesto solo che il capitano diventasse tenente, per avere qualcosa da riportare indietro. E una fetta di torta.
      selene n| Ho scritto il falso. Al mio quarto giorno.
      kasimir n| Era una cena in famiglia.
      selene t| ...Sì. Quindi era vero. Devo rivedere i miei criteri.
      @wait 600
      padreVt n| Tenente.
      kasimir n| Generale.
      | Il generale gli toglie della neve dalla spalla. Non nevica.
      | Sul treno Kasimir apre un quaderno e comincia una lettera per sua sorella. Non sa che cosa scrivere. Così le racconta di un'oca.`);
  },
];
async function fine(C, n) {
  chiudi('tavola', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500);
  await C.card('Fine', storia('tavola').fini[n]); await C.theEnd();
}
