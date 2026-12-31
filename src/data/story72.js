// Mezza tacca: dialoghi, scoperte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Ponteluce, sessantacinque anni prima della storia principale. Orso (Maestro Orso, story.js: «Mio nonno teneva il conto sul muro. A un certo punto ha smesso. Diceva che le tacche c'erano già») ha quattordici anni.
// Una mattina, sulla parete di casa dove si segnano le guerre, c'è una tacca nuova, e nessuna guerra. Chi l'ha fatta? Sua madre Agnese, lavandaia di tutte e due le guarnigioni: vede arrivare le guerre dai panni.
// La tacca si fa prima, e si fa a metà: se la guerra viene, si finisce; se la si ferma, resta mezza. Sulla parete ce ne sono tre intere e undici mezze. Prima di Agnese le faceva la nonna, e il nonno si è sempre preso il merito.
// Da dove viene questa guerra: dal nonno. Per un bicchiere, e per essere ascoltato, ha detto ai soldati di qua che quelli di là si preparano, e a quelli di là il contrario. Le due capitali hanno dato lo stesso ordine per la stessa alba, citando la stessa «fonte attendibile».
// Fatti da rispettare: trent'anni prima della storia principale c'è stata una guerra, e un'altra cinquant'anni prima di quella; in mezzo, niente. Questa storia sta in mezzo. La locanda è quella del Ponte Storto.
// A che punto si è in S.flags.attoMt (0-3), cose viste in visMt (t<atto><chi>: con chi si è parlato), segni sul taccuino in segniMt, chi si accusa in accMt, com'è andato il discorso col tenente in dettoMt (0-2), finale in finMt.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { taccuino } from '../taccuino.js';
import { fardire } from '../fardire.js';

export const PALCHI72 = {};
const palco = async (C, id, ms = 500) => { await PALCHI72[id](C); await C.fade(0, ms); };
export const NOMI72 = { orsoMt: 'Orso', bastianoMt: 'Nonno Bastiano', agneseMt: 'Agnese', nerioMt: 'Nerio', gualtieraMt: 'Gualtiera', canutoMt: 'Canuto', arrighiMt: 'Tenente Arrighi', yrsaMt: 'Capitana Yrsa', gradaMt: 'Sergente Grada', vidarMt: 'Alfiere Vidar', fanteMt: 'Fante', lanciereMt: 'Lanciere', bimbaMt: 'Bambina', ragazzoMt: 'Soldato di passaggio' };
const F = k => S.flags?.[k];
export const attoMt = () => F('attoMt') || 0, vistoMt = k => !!F('visMt')?.[k];
export const OBIETTIVI72 = ['Torna alla parete, quando hai un\'idea di chi ha fatto la tacca', 'Consegna la cesta al tenente Arrighi, quando hai guardato in giro', 'Consegna la cesta alla capitana Yrsa, quando hai guardato in giro', 'Siediti sul ponte con gli altri, quando hai deciso'];
// La terza strada vuole sapere tre cose: l'ordine di qua, l'ordine di là, e che cosa ha detto il nonno
export const TRE72 = ['ordineV', 'ordineK', 't3bastianoMt'], saTre72 = () => TRE72.every(vistoMt);
const lotta = async (C, id, chi) => { S.party = [...chi]; healAll(); await C.battle(id); S.party = ['orsoMt']; healAll(); };

// ---------------------------------------------------------------- Chi ha fatto la tacca
export const CINQUE = ['bastianoMt', 'agneseMt', 'nerioMt', 'gualtieraMt', 'canutoMt'], VERA = 'agneseMt';
// mano sinistra, in piedi prima delle cinque, può prendere il coltello del pane di casa
export const TRATTI72 = { bastianoMt: [0, 1, 1], agneseMt: [1, 1, 1], nerioMt: [1, 0, 1], gualtieraMt: [1, 1, 0], canutoMt: [1, 0, 0] };
const SA = {
  bastianoMt: ['Fa tutto con la destra, anche salutare.', 'Dorme tre ore per notte, da sempre.', 'Abita in casa: il coltello del pane lo usa per pulirsi le unghie.'],
  agneseMt: ['Strizza i panni con la sinistra.', 'Alle quattro è già al fiume.', 'Il coltello del pane lo tiene in cucina, avvolto in uno straccio.'],
  nerioMt: ['È mancino. Il nonno dice che gli passerà.', 'Fino alle otto non lo svegliano neanche le campane.', 'Abita in casa, e il pane lo taglia alto quattro dita.'],
  gualtieraMt: ['Versa il vino con la sinistra, e lo versa fuori.', 'Accende il forno alle quattro.', 'I suoi coltelli sono da locanda: lunghi, e contati ogni sera.'],
  canutoMt: ['Firma con la sinistra, piano, tirando fuori la lingua.', 'Da quando non ha più il mulino dorme fino a tardi, per dispetto.', 'Non mette piede in casa di Orso dalla lite sulla capra.'],
};
export const INDIZI72 = {
  taglio: { i: 0, t: 'Il taglio pende tutto da una parte: l\'ha fatto una mano sinistra.' },
  polvere: { i: 1, t: 'La polvere del muro è sotto la neve, e ha cominciato a nevicare alle cinque: chi è stato era già in piedi.' },
  coltello: { i: 2, t: 'Il coltello del pane di casa ha un dente rotto. La scheggia era nel muro.' },
};
export const sospetti72 = L => CINQUE.filter(k => L.every(i => TRATTI72[k][INDIZI72[i].i]));
export const pagina72 = () => ({
  titolo: 'Chi ha fatto la tacca?', accusa: 1, segni: S.flags.segniMt ||= {}, nessuno: 'Non lo so, chiedo a tavola',
  dice: 'La parete è di casa Orso da cinque generazioni. Una mano, stanotte, ci ha fatto un taglio. Di chi è?',
  gente: CINQUE.map(k => ({ id: k, n: NOMI72[k].replace('Nonno ', ''), sa: vistoMt('t0' + k) ? SA[k] : ['Non ci hai ancora parlato.'] })),
  indizi: Object.entries(INDIZI72).filter(([k]) => vistoMt(k)).map(([k, q]) => ({ k, t: q.t })),
});
// ---------------------------------------------------------------- Che cosa si riesce a far dire al tenente
export const COLLOQUIO72 = () => ({ titolo: 'Il tenente Arrighi', chi: 'arrighiMt', meta: 'quando si muovono', pazienza: 8, dice: '«Ah, il bucato! Grazie. Posala pure lì. No, non lì: lì ci sono... delle cose.»', basta: '«Adesso devo proprio andare. A fare. Una cosa.» E chiude la tenda, dalla parte sbagliata.', sa: [vistoMt('bende') ? 'Hanno strappato i lenzuoli per farne bende.' : 'Le lenzuola, in questi giorni, non le hanno mandate a lavare.', vistoMt('ordineV') ? 'Sul tavolo c\'è un ordine, e la data è coperta da una tazza.' : 'Sul tavolo c\'è un foglio che cerca di coprire col gomito.', 'Quando mente si aggiusta il colletto.'], da: ['camicia', 'neve', 'nerio'], quasi: ['sera'], v: {
  camicia: { n: 'La camicia buona', r: [{ dopo: 'giovedi', t: 'La camicia per giovedì mi serve stirata la *sera prima*. Cioè. Una sera qualunque.', apre: ['sera'] }, { t: 'Quella coi bottoni dorati. Mia madre vuole che la metta nelle occasioni. Non che ci sia un\'occasione.' }] },
  neve: { n: 'La neve', r: [{ t: 'Il maresciallo dice che smette per *giovedì*. Meno male. Cioè: che bello, per i bambini.', apre: ['giovedi'] }] },
  nerio: { n: 'Mio fratello Nerio', r: [{ t: 'Un ragazzo d\'oro. L\'ho messo in *prima fila*. È un onore, la prima fila.', apre: ['fila'] }] },
  giovedi: { n: 'Giovedì', r: [{ t: 'Perché tutti si interessano a giovedì? È un giorno piccolo. Viene dopo mercoledì.' }] },
  fila: { n: 'La prima fila', r: [{ t: 'La prima fila è quella che vede meglio il *ponte*. Per il panorama.', apre: ['ponte'] }] },
  ponte: { n: 'Il ponte', r: [{ t: 'Bel ponte. Storto. Ci si passa in quattro, affiancati. Così, a occhio. Non l\'ho misurato tre volte.' }] },
  sera: { n: 'La sera prima', r: [{ dopo: 'fila', t: 'Be\', la sera prima si va a letto presto, no? Perché la prima fila parte all\'alba, e il ponte... Oh, santo cielo. Non l\'ho detto.', fine: 1 }, { t: 'La sera prima mangio leggero. Lo faccio sempre, prima di... prima di mangiare.' }] },
} });

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE72 = [
  { taglio: ['Sulla parete c\'è una tacca nuova, corta. L\'ha fatta una mano sinistra.', `| La parete di casa è di calce vecchia, e ci sono sopra quattordici tacche. Il nonno le conta ai forestieri: una per guerra.
      | Da ieri notte sono quindici. L'ultima è bianca, fresca, e corta come un dito.
      | Pende tutta da una parte. Orso prova a rifare il gesto nell'aria, con la destra. Non viene. Con la sinistra viene subito.`],
    polvere: ['La polvere del taglio è sotto la neve: la tacca è di prima delle cinque.', `| Ai piedi del muro ci sono due dita di neve. Orso la sposta con la manica.
      | Sotto c'è la polvere bianca della calce. *Sotto*, non sopra.
      orsoMt n| (Ha cominciato a nevicare alle cinque. Lo so perché contavo i rintocchi.)
      | Orso conta sempre. È l'unica cosa in cui è il più grande di tutti.`],
    coltello: ['Nel muro c\'era una scheggia: è del coltello del pane di casa.', `| Sul ripiano fuori dalla cucina c'è il coltello del pane. Qualcuno l'ha lavato con molta cura. Il pane, invece, è ancora intero.
      | Alla lama manca un dente. Orso l'ha in tasca da stamattina: era infilato in fondo al taglio.
      orsoMt n| (Uno di casa. O uno che entra in casa.)`],
    corte: ['Delle quattordici tacche vecchie, tre sono lunghe e undici corte. Il nonno dice che è colpa del braccio.', `| Le tacche vecchie non sono tutte uguali. Tre arrivano fino in fondo, lunghe un palmo. Le altre undici si fermano a metà.
      orsoMt n| (Il nonno dice che gli si stancava il braccio.)
      | Undici volte su quattordici. Per uno che spaccava la legna di tutta la strada, era un braccio che si stancava parecchio.`] },
  { bende: ['I soldati di Valmora hanno strappato le lenzuola per farne bende. Nessuno è ferito.', `| Dietro il fienile c'è una cassa piena di strisce di tela, arrotolate a una a una. Sull'orlo si legge ancora il segno del bucato di sua madre.
      | Erano lenzuola. Orso conta i rotoli: centoventi.
      orsoMt n| (Non si è fatto male nessuno.)
      | *Ancora*, gli viene da pensare. È una parola che non voleva pensare.`],
    ordineV: ['L\'ordine di Valmora: prendere il ponte giovedì, prima che lo faccia Kharsa. «Fonte attendibile: un anziano del posto.»', `| Sul tavolo da campo c'è un foglio, con sopra una tazza. Orso sposta la tazza.
      | «Si ha notizia certa che Kharsa intende occupare il ponte. Lo si occupi *prima*, giovedì. Fonte attendibile: un anziano del posto.»
      | Rimette la tazza esattamente dov'era, sul suo cerchio.`],
    fila72: ['Su una porta vecchia, col gesso, hanno disegnato il ponte. Nel primo quadratino c\'è scritto «Nerio».', `| Appoggiata a una balla c'è una porta, e sulla porta qualcuno ha disegnato il ponte col gesso, storto com'è. Ci sono dei quadratini in fila, e in ogni quadratino un nome.
      | Nel primo c'è scritto «Nerio».
      | Orso guarda se c'è qualcuno. Poi, con la manica, prova a cancellarlo. Il gesso è di quello buono.`] },
  { stivali: ['I soldati di Kharsa hanno fasciato gli stivali con la lana, per camminare senza far rumore.', `| Trenta paia di stivali, in fila contro il muro. Le suole sono fasciate di lana, e la lana è cucita.
      | Sono quasi belli. Qualcuno ci ha messo anche un fiocco.
      orsoMt n| (Così non si sentono, sul legno del ponte.)`],
    ordineK: ['L\'ordine di Kharsa: prendere il ponte giovedì, prima che lo faccia Valmora. «Fonte attendibile: un vecchio del luogo.»', `| L'ordine è appeso a un chiodo, insieme alla lista del lardo. La capitana non nasconde niente: dice che si perde tempo.
      | «Risulta con certezza che Valmora prenderà il ponte. Prenderlo *prima*, giovedì. Fonte attendibile: un vecchio del luogo.»
      | Orso lo legge due volte. Poi una terza, muovendo le labbra.
      orsoMt t| (È la stessa lettera. È la stessa *lettera*.)`],
    mola: ['La capitana Yrsa ha rimesso in funzione il mulino di Canuto, di nascosto. Macina la farina per il paese.', `| La macina gira. Canuto dice in giro che i soldati gliel'hanno rotta. Invece è pulita, unta, e intorno ci sono dodici sacchi di farina legati con lo spago.
      | Su ognuno c'è un biglietto. «Per la locanda.» «Per la vedova in fondo.» «Per il mugnaio, che non lo sappia.»`] },
  { muro: ['Con la candela di lato si vede bene: le tacche corte sono mani diverse. Le ultime sono di sua madre, quelle prima di sua nonna.', `| Orso tiene la candela di lato, contro il muro, come gli ha insegnato sua madre stasera.
      | Le tacche corte non sono tutte della stessa mano. Le ultime tre pendono a sinistra. Le otto prima sono sottili, dritte: un ago, forse. O una forcina.
      | Sotto la più vecchia c'è un segno piccolissimo. Una T. *Tilde*. Sua nonna.
      | Il nonno, sulla parete, ha fatto solo le tre lunghe. Quelle le sanno fare tutti.`],
    cuneo: ['Il ponte sta su per un cuneo di quercia sotto l\'arco di mezzo. Canuto ha il mazzuolo per toglierlo.', `| Sotto l'arco di mezzo c'è un cuneo di quercia, grosso come una pagnotta. L'ha messo il bisnonno di Canuto, e da allora nessuno l'ha più toccato.
      | «Se togli quello», dice sempre Canuto, «vien giù tutto. Per questo il ponte è storto: ha paura.»
      orsoMt n| (Senza ponte non c'è niente da prendere.)`],
    lanterna72: ['Sul ponte c\'è una lanterna accesa per suo padre, che lavorava in miniera. L\'accende sua madre, ogni sera.', `| Sulla spalletta c'è una lanterna. La mette sua madre ogni sera, da quando la miniera si è tenuta suo padre.
      | Suo padre era alto due metri. L'aveva chiamato Orso il giorno che era nato, tenendolo in una mano sola. «Crescerà», diceva.
      orsoMt n| (Sto ancora aspettando.)`] },
];
// ---------------------------------------------------------------- Chi c'è in giro: a la prima volta, b le altre
export const GENTE72 = [
  { bastianoMt: { a: `| Il nonno è seduto davanti alla parete col cappello buono. Ha già raccontato la tacca a tre persone.
      bastianoMt d| Quindici! L'ho sentita arrivare nel ginocchio.
      orsoMt n| Nonno. L'hai fatta tu?
      bastianoMt n| Io ho *smesso*, lo sai. A un certo punto non serviva più. Le tacche c'erano già.
      orsoMt n| Come, c'erano già?
      bastianoMt n| Mi alzavo la mattina, e c'erano.
      | Saluta con la destra una signora che passa, per vedere se si ferma ad ascoltare.`, b: `bastianoMt n| Il ginocchio non sbaglia. Sbaglia l'altro, ogni tanto.` },
    agneseMt: { a: `| Sua madre strizza un lenzuolo. Un colpo di polso a sinistra, e l'acqua cade tutta insieme.
      orsoMt n| Hai visto la parete?
      agneseMt n| Ho visto quaranta camicie di Valmora e trentotto di Kharsa. La parete non si lava.
      orsoMt n| Il nonno dice che arriva la guerra.
      agneseMt n| Il nonno lo dice ogni volta che finisce il vino.
      | Appende il lenzuolo, e ci resta dietro un momento di troppo.`, b: `agneseMt n| Hai mangiato? Allora non chiedermi della parete. Chiedimi del pane.` },
    nerioMt: { a: `| Suo fratello Nerio ha diciannove anni e una faccia da manifesto. Sta provando un saluto militare davanti a un secchio.
      nerioMt f| Mi sono arruolato! Con Valmora! Stamattina!
      orsoMt s| Alle otto dormivi.
      nerioMt n| Alle nove. Mi danno i bottoni dorati. E se c'è la guerra, la tacca la faccio *finire* io.
      | Si accorge di aver salutato con la sinistra, e cambia mano.`, b: `nerioMt g| Tranquillo, Mezza Tacca. Ci penso io a te.` },
    gualtieraMt: { a: `| Gualtiera è l'ostessa del Ponte Storto. È alta, larga, e sta dipingendo l'insegna nuova con un bicchiere in mano.
      gualtieraMt f| Orsetto! Ti piace? In casa mia l'insegna la dipinge sempre l'oste. Col bicchiere in mano, sennò viene triste.
      orsoMt n| Si macchierà.
      gualtieraMt r| Mai successo!
      orsoMt n| Chi ha fatto la tacca, secondo te?
      gualtieraMt n| Io alle quattro ho il pane da infornare, tesoro. Però ho visto una luce, a casa vostra.`, b: `gualtieraMt n| I miei coltelli li conto ogni sera. Ci sono tutti e nove, se te lo chiedevi.` },
    canutoMt: { a: `| Canuto fa il mugnaio, o lo faceva. Da ottobre nel suo mulino ci sono i soldati di Kharsa, e nel suo fienile quelli di Valmora.
      canutoMt a| Mi hanno occupato da tutti e due i *lati*! Sono l'unico uomo al mondo invaso due volte senza una guerra!
      orsoMt n| Adesso c'è la tacca.
      canutoMt n| Ah, be'. Almeno sarà una cosa regolare.
      | Firma una ricevuta a nessuno, con la sinistra e con la lingua fuori.`, b: `canutoMt n| E la capra era *mia*. Dillo, a tuo nonno.` } },
  { nerioMt: { a: `| Nerio è di guardia al fienile. La divisa gli sta larga, e i bottoni sono di ottone.
      nerioMt n| Chi va là?
      orsoMt n| Tuo fratello.
      nerioMt n| Lo so. Devo dirlo lo stesso.
      orsoMt n| Nerio, ti hanno detto dove andate?
      nerioMt d| In prima fila!
      orsoMt t| Non ti ho chiesto *dove stai*.
      | Nerio ci pensa. Si vede il momento preciso in cui smette.`, b: `nerioMt n| Dì alla mamma che mangio.` },
    gradaMt: { a: `gradaMt n| Posa la cesta e alza le braccia, piccolo.
      orsoMt n| Sono camicie.
      gradaMt n| Quelli di là mandano le spie vestite da lavandaie. L'ho letto.
      orsoMt n| Dove?
      gradaMt n| In un rapporto. L'ho scritto io.
      | Il sergente Grada è l'unica, lì dentro, che sembra contenta.`, b: `gradaMt g| Otto anni che faccio la guardia a un ponte. *Otto*. Finalmente.` },
    fanteMt: { a: `| Un fante arrotola bende con la lingua fra i denti. Avrà vent'anni.
      fanteMt n| Una volta alla settimana, di notte, giocavamo a carte con quelli di là. In mezzo al ponte. Adesso il sergente non vuole.
      orsoMt n| E chi vinceva?
      fanteMt t| Uno che si chiama Ivo. Mi deve ancora due corone. Se giovedì me lo trovo davanti, che cosa faccio? Gliele chiedo?`, b: `fanteMt n| Non ho detto «giovedì». Hai sentito giovedì? Io no.` } },
  { yrsaMt: { a: `| La capitana di Kharsa è seduta su un sacco di farina, e sta intagliando un cavallo di legno.
      yrsaMt n| Il figlio della lavandaia. Dodici camicie, due senza un bottone. Quale delle due sei?
      orsoMt n| Come?
      yrsaMt n| Era una battuta. Mi dicono che non si capisce mai.
      | Soffia via un truciolo.
      yrsaMt n| Ho due nipoti. Da quando sono qui ne ho fatti diciannove, di cavalli. I bambini hanno smesso di ringraziare.`, b: `yrsaMt n| Se cerchi un ordine, sta al chiodo. Io le cose brutte le appendo: così non me le devo ricordare.` },
    vidarMt: { a: `| L'alfiere Vidar marcia avanti e indietro. Ha un tamburo, e una gran voglia di usarlo.
      vidarMt n| Di là affilano le baionette. Lo sappiamo da fonte *sicura*.
      orsoMt n| Di là arrotolano bende.
      vidarMt n| Bende? ...Quindi pensano di farsi male. Quindi attaccano!
      | Orso cerca un modo di rispondere, e non lo trova. Ci sono ragionamenti con una porta sola.`, b: `vidarMt d| Al terzo rullo si parte. L'ho provato col cuscino sopra.` },
    lanciereMt: { a: `| Un lanciere cuce un fiocco su uno stivale. Si vergogna un po', ma lo finisce.
      lanciereMt n| Conosci uno di là, basso, coi capelli rossi? Mi chiamo Ivo. Gli devo due corone.
      orsoMt n| Me l'ha detto.
      lanciereMt t| Digli che gliele do. Cioè, prima di giovedì.`, b: `lanciereMt n| Una volta barava. Me ne accorgevo, ma era contento.` },
    bastianoMt: { a: `| Il nonno esce dal mulino asciugandosi i baffi. Quando vede Orso, li asciuga di nuovo.
      orsoMt n| Nonno? Che cosa ci fai *qui*?
      bastianoMt n| Conversazione. Sono persone educate. Offrono.
      orsoMt n| Ieri la Gualtiera ti ha visto dal tenente.
      bastianoMt n| Offrono anche loro. Non si può mica fare torto a nessuno.
      | Se ne va verso il ponte col passo di uno che aspettano da qualche parte.`, b: `bastianoMt n| Mi stanno ad *ascoltare*, capisci? Tutti zitti. Prendono anche appunti.` } },
  { bastianoMt: { a: () => `| Il nonno è solo, davanti alla parete. Ha il cappello buono sulle ginocchia.
      orsoMt n| ${vistoMt('ordineV') || vistoMt('ordineK') ? '«Un anziano del posto.» Nonno, sei tu.' : 'Nonno. Che cosa gli hai detto, ai soldati?'}
      bastianoMt t| ...Che di là si preparavano.
      orsoMt n| A quelli di qua. E a quelli di là?
      bastianoMt t| Uguale. Cambiavo solo il *di là*.
      | Gira il cappello, cercando il davanti.
      bastianoMt t| Una volta venivano in venti a sentirmi, qui, la sera. Poi in dieci. L'inverno scorso c'eri solo tu, e contavi le crepe. Loro invece mi versavano da bere, e scrivevano. Non credevo che lo mandassero a qualcuno.`, b: `bastianoMt t| Il ginocchio non mi ha mai detto niente, Orso. È un ginocchio.` },
    gualtieraMt: { a: `gualtieraMt n| Ho chiuso la cantina e nascosto i coltelli. Tutti e nove. Poi mi sono seduta, e mi sono chiesta: e adesso?
      orsoMt n| Hai paura?
      gualtieraMt n| Ho una padella. Ma sì, anche.
      | Gli mette in mano un pezzo di pane caldo.
      gualtieraMt n| Tuo padre mi diceva sempre: il mio secondo è piccolo, ma quando ti guarda conta fino in fondo.`, b: `gualtieraMt f| Mangia. Le cose grandi si fanno a pancia piena. Anche quelle piccole.` },
    canutoMt: { a: `canutoMt n| Se tolgo il cuneo, il ponte se lo prende il fiume. Niente ponte, niente guerra. L'ho detto a tua madre.
      orsoMt n| E lei?
      canutoMt n| Ha detto: e il medico? Sta di là. E il forno? Sta di qua. E mia sorella, che è incinta?
      canutoMt t| È una settimana che ci penso. Io un mulino so come si aggiusta. Un ponte no.`, b: `canutoMt n| Il mazzuolo ce l'ho. Di' tu.` },
    agneseMt: { a: `| Sua madre conta le camicie rimaste. Le conta ad alta voce, e a un certo punto smette.
      agneseMt n| Nerio è in prima fila. Me l'hanno mandata a lavare, la sua. Ci ho cucito dentro il nome, come quando andava a scuola.
      orsoMt n| Le undici volte che l'avete fermata, come avete fatto?
      agneseMt n| Ogni volta in un modo diverso. Tua nonna una volta ha detto a tutti che c'era il colera. Io, quella del grano, ho fatto sparire i pantaloni di un reggimento.
      agneseMt t| Stavolta mi manca l'idea. Se ti viene, dilla. Non è una cosa da grandi, le idee.`, b: `agneseMt n| Non c'è un modo giusto. C'è solo prima e dopo. Adesso è ancora *prima*.` } },
];
export const genteMt = n => Object.keys(GENTE72[n]);

// ---------------------------------------------------------------- L'inizio
export async function apertura(C) {
  await palco(C, 'inizio', 800);
  await D(C, `
    | A Ponteluce, sulla parete di casa Orso, c'è una tacca per ogni guerra. Il conto lo tiene il nonno, e lo racconta a chiunque passi.
    | Una mattina d'inverno ce n'è una in più. E non c'è nessuna guerra.
    bimbaMt n| Che cosa guardi, Mezza Tacca?
    | Orso ha quattordici anni. È alto come uno di dieci, e il soprannome gliel'ha dato lei, che ne ha sette.
    orsoMt n| Una cosa che ieri non c'era.`);
}
// ---------------------------------------------------------------- Il primo giorno
export async function giorno1(C) {
  const r = await taccuino(pagina72()); if (r === null) return 'resta'; S.flags.accMt = r;
  await palco(C, 'cucina');
  await D(C, r === VERA ? `
    | A cena Orso aspetta che il nonno si addormenti sulla zuppa. Ci mette quattro cucchiai.
    orsoMt n| Mamma. La tacca l'hai fatta tu.
    | Agnese finisce di tagliare il pane. Con la sinistra. La lama, dove manca il dente, fa un piccolo salto.
    agneseMt n| Quanto ci hai messo?
    orsoMt n| Da stamattina.
    agneseMt f| Io, con tua nonna, ci misi tre anni.` : `
    | A cena Orso aspetta che il nonno si addormenti sulla zuppa. Ci mette quattro cucchiai.
    orsoMt n| ${r === 'nessuno' ? 'Mamma, non riesco a capire chi ha fatto la tacca.' : `Mamma. La tacca l'ha fatta ${{ bastianoMt: 'il nonno', nerioMt: 'Nerio', gualtieraMt: 'la Gualtiera', canutoMt: 'Canuto' }[r]}.`}
    | Agnese taglia il pane. Con la sinistra. La lama, dove manca un dente, fa un piccolo salto. Orso guarda la mano, poi il coltello, poi lei.
    orsoMt s| ...Ah.
    agneseMt f| Eccolo.`);
  await D(C, `
    orsoMt n| Ma le tacche le fa il nonno.
    agneseMt n| Il nonno ha fatto quelle lunghe. A guerra cominciata: son buoni tutti. Quelle corte le faceva tua nonna Tilde. Poi io.
    agneseMt n| La guerra la vedi dai panni, Orso. Da quante coperte chiedono, da che cosa smettono di lavare. Quando i conti non tornano, si fa mezza tacca. *Mezza*. Vuol dire: sta arrivando.
    orsoMt n| E poi?
    agneseMt n| E poi si fa di tutto perché resti così.
    @wait 700
    | Undici tacche corte. Orso le ha contate cento volte, e non le aveva mai lette.
    orsoMt n| Il nonno lo sa?
    agneseMt n| Il nonno sa che le tacche, a un certo punto, c'erano già. Non ha mai chiesto. Domattina vieni al fiume con me, che mi serve uno che sa contare.`);
  await palco(C, 'fiume', 700);
  await D(C, `
    agneseMt n| Quelli di qua. Lenzuola?
    orsoMt n| Nessuna. La settimana scorsa ventiquattro.
    agneseMt n| E quelli di là?
    orsoMt n| Trentotto camicie. Neanche un calzino di lana. Con questo freddo.
    agneseMt n| Vedi? La lana la stanno usando per qualcos'altro.
    @sfx scricchiolio
    nerioMt s| Mamma! C'è un cinghiale con addosso la *camicia del tenente*!
    | È vero. Gli sta anche bene. Dietro ce ne sono altri due, che mangiano il sapone.
    agneseMt a| Quella camicia era *stirata*.`);
  await lotta(C, 'cinghialiMt', ['orsoMt', 'agneseMt', 'nerioMt']);
  await palco(C, 'fiume');
  await D(C, `
    | Il cinghiale se ne va in maniche di camicia, offeso. Orso raccoglie da terra un bottone dorato.
    agneseMt n| Domani le ceste le porti tu. Una di qua, una di là. Nessuno guarda un ragazzo con una cesta.
    nerioMt g| Specie se è così piccolo che si vede solo la cesta.
    agneseMt n| Appunto.`);
}
// ---------------------------------------------------------------- Il secondo giorno: di qua
export async function giorno2(C) {
  const r = await fardire(COLLOQUIO72()); S.flags.dettoMt = r.v;
  await palco(C, 'tenda');
  await D(C, `
    ${r.v === 2 ? `arrighiMt s| Tu non hai sentito niente. Io non ho detto niente. Siamo d'accordo?
    orsoMt n| Giovedì all'alba. Sul ponte.
    arrighiMt t| ...Sei piccolo, ma sei terribile.` : r.v === 1 ? `| La sera prima di giovedì. Orso esce con la cesta vuota, e fa il conto sulle dita. La sera prima si dorme. Quindi si parte all'alba.
    arrighiMt n| Che bravo ragazzo. Non ha chiesto niente.` : `arrighiMt n| Che bravo ragazzo. Proprio di poche parole.
    | Sull'uscio, il fante delle bende gli tira la manica. «Giovedì all'alba», gli dice piano. «Sul ponte. Se hai qualcuno di là, avvisalo. Si chiama Ivo.»`}
    arrighiMt n| Senti. Tuo fratello. In prima fila ce l'ho messo perché me l'ha chiesto. Gli ho detto due volte di no.
    arrighiMt t| Ho ventisei anni. Questo è il mio primo ponte. L'ordine dice che se non lo prendiamo noi lo prendono loro, e poi tocca a voi. È giusto, no?
    orsoMt n| Loro hanno detto che lo prendono?
    arrighiMt n| Abbiamo una fonte attendibile.
    | Si aggiusta il colletto. Stavolta non sta mentendo: è solo che gli stringe.`);
  await palco(C, 'casaSera', 700);
  await D(C, `
    agneseMt n| Giovedì. È dopodomani.
    nerioMt d| Ho dato la parola, mamma. E la parola, a uno alto, gliela tengono in conto.
    agneseMt a| Siediti.
    nerioMt n| Non posso, sono di...
    agneseMt a| *Siediti.*
    | Si siede. In quella cucina si sono seduti anche dei colonnelli.
    agneseMt n| Orso, domani vai di là. Voglio sapere chi ha cominciato.`);
}
// ---------------------------------------------------------------- Il terzo giorno: di là
export async function giorno3(C) {
  await palco(C, 'yrsa');
  await D(C, `
    yrsaMt n| Dieci camicie. Ne mancano due.
    orsoMt n| Le ha un cinghiale.
    | La capitana lo guarda a lungo. Poi le trema un angolo della bocca.
    yrsaMt n| Tu sei uno che dice le cose come stanno. Allora anch'io. Giovedì, all'alba, tienti lontano dal ponte. Tu, tua madre, e chi riesci.
    orsoMt n| Perché lo fate?
    yrsaMt n| Perché loro lo fanno alle otto, e noi alle sei. Se fossero loro alle sei, noi lo faremmo alle quattro. Trent'anni, che faccio questo mestiere. È quasi tutto orario.
    orsoMt n| E se loro non volessero?
    yrsaMt t| Allora qualcuno mi ha raccontato una bugia. Ma chi si inventerebbe una cosa così?`);
  await palco(C, 'locanda', 700);
  await D(C, `
    | La sera, al Ponte Storto, ci sono quattro soldati in libera uscita. Due di qua e due di là. È l'ultima, e lo sanno tutti.
    gualtieraMt n| Le regole di casa. Le armi all'ingresso, i rancori pure. Chi rompe un bicchiere lo lava.
    bastianoMt d| Alla salute! Come dicevo giusto ieri al tenente...
    fanteMt n| Al tenente? A noi ha detto che *voi* vi preparavate.
    lanciereMt s| A noi ha detto che vi preparavate *voi*.
    | Il nonno guarda dentro il bicchiere, come se ci fosse un'uscita.
    gradaMt a| Tutte scuse! È una *provocazione*!
    @sfx crit
    | Il primo sgabello vola alle nove e dieci. Il secondo gli va dietro per amicizia.
    gualtieraMt a| Quello sgabello era di mia *nonna*! Agnese, chiudi la porta!`);
  await lotta(C, 'rissaMt', ['orsoMt', 'agneseMt', 'gualtieraMt']);
  await palco(C, 'locandaG');
  await D(C, `
    | Quando finisce, i soldati lavano i bicchieri. Tutti e quattro, in fila, in ordine di altezza.
    fanteMt n| Ti devo due corone. Anzi, no: me le devi tu.
    lanciereMt n| Se giovedì ci siamo tutti e due, te ne do tre.
    | Nessuno ride. Il nonno non è più al suo posto. Sul tavolo ha lasciato il bicchiere, pieno. Non era mai successo.`);
}
// ---------------------------------------------------------------- L'ultima notte, e l'alba
export async function notte(C) {
  await palco(C, 'consiglio');
  await D(C, `
    | Mercoledì, undici di sera. In mezzo al ponte ci sono una lavandaia, un'ostessa, un mugnaio, un vecchio e Orso. È tutto l'esercito di Ponteluce.
    agneseMt n| Fra sei ore ne arrivano sessanta da una parte e sessanta dall'altra.
    canutoMt n| Io il cuneo lo tolgo. Ditemi solo di sì, che di no me lo dico già da solo.
    ${vistoMt('ordineV') && vistoMt('ordineK') ? `orsoMt n| Le due lettere sono uguali. Dicono tutte e due «prima». E tutte e due dicono chi gliel'ha detto.
    | Nessuno guarda il nonno. Si sente benissimo.` : `orsoMt n| Loro dicono che cominciano gli altri. Tutti e due. Ma qualcuno gliel'ha *detto*.
    bastianoMt t| ...Io. Gliel'ho detto io. Ai due tavoli.
    | Il fiume, sotto, fa un gran rumore. O forse è che gli altri non ne fanno.`}
    bastianoMt t| Ho settantott'anni, e ho fatto una guerra per due litri di rosso.
    agneseMt n| Non l'ha ancora fatta. È mezza.
    | Poi si voltano tutti verso Orso. È una cosa che non gli è mai capitata: di solito, per guardarlo, devono prima cercarlo.`);
  const op = ['«La tacca l\'ho fatta io. Per scherzo.»', '«Canuto, prendi il mazzuolo.»']; if (saTre72()) op.push('«Nonno, domani parli tu. Per l\'ultima volta.»');
  const f = S.flags.finMt = await C.choose('Che cosa dice Orso?', op);
  await palco(C, 'alba', 900);
  await D(C, `
    | Giovedì. Alle sei meno un quarto, dalla nebbia, si sentono dei passi fasciati di lana. Dall'altra parte, i bottoni dorati.
    ${['| In mezzo al ponte ci sono quattro persone con una padella, un battipanni e una lancia presa in prestito.', '| Sotto l\'arco, Canuto ha dato il primo colpo. Gliene servono altri dodici, e un po\' di silenzio non guasterebbe.', '| Il nonno ha voluto mettersi il cappello buono. È in fondo al ponte, e viene avanti. Un passo. Poi un altro. Il ginocchio, stavolta, gli fa male sul serio.'][f]}
    nerioMt s| Orso? *Mamma?* Che cosa ci fate in mezzo al... Spostatevi! Io sono in prima fila!
    agneseMt n| Allora sei vicino. Vieni qua.
    | Nerio guarda la fila, i bottoni, sua madre. Fa quattro passi avanti, e si volta dalla parte giusta.
    gradaMt a| Chi vi ha detto di fermarvi? *Avanti!*
    vidarMt d| Terzo rullo! *Avanti!*`);
  await lotta(C, 'ponteMt', ['orsoMt', 'agneseMt', 'nerioMt', 'gualtieraMt']);
  await FINALI[f](C);
}
// ---------------------------------------------------------------- I tre finali
// La coda è la mattina in cui comincia la storia principale, alla locanda: chi non l'ha giocata vede solo un vecchio che racconta
const CODA = [
  `| Sessantacinque anni dopo, alla locanda del Ponte Storto, c'è un vecchio piccolissimo, seduto su due cuscini.
    anziano n| Mio nonno teneva il conto sul muro. A un certo punto ha smesso. Diceva che le tacche c'erano già.
    ragazzoMt n| E chi le faceva?
    | Maestro Orso beve un sorso. Ha una scheggia di coltello appesa all'orologio.
    anziano n| Eh. Non si è mai saputo.`,
  `| Sessantacinque anni dopo, alla locanda del Ponte Storto, c'è un vecchio piccolissimo, seduto su due cuscini.
    anziano n| Mio nonno teneva il conto sul muro. A un certo punto ha smesso. Diceva che le tacche c'erano già.
    ragazzoMt n| Il ponte però è nuovo. Cioè, meno vecchio.
    anziano n| È storto apposta. Se uno ha fretta di passare, rallenta.`,
  `| Sessantacinque anni dopo, alla locanda del Ponte Storto, c'è un vecchio piccolissimo, seduto su due cuscini.
    anziano n| Mio nonno teneva il conto sul muro. A un certo punto ha smesso. Diceva che le tacche c'erano già.
    ragazzoMt n| E chi le faceva?
    anziano f| Una lavandaia. Siediti, che è lunga.`];
const fine = async (C, n, righe) => {
  await C.wait(500); await D(C, righe.map(r => '| ' + r).join('\n')); await palco(C, 'coda', 900); await D(C, `${CODA[n]}
    @wait 600
    | Stamattina, prima delle cinque, ne ha fatta una. Mezza. A ottant'anni la mano non gli ha tremato.`);
  chiudi('tacca', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500); await C.card('Fine', storia('tacca').fini[n]); await C.theEnd();
};
const FINALI = [async C => {
  await palco(C, 'dopo', 700);
  await D(C, `
    orsoMt d| *L'ho fatta io!*
    | È una voce piccola, ma sul ponte rimbomba. Si fermano in centoventi.
    orsoMt n| La tacca. L'ho fatta io, col coltello del pane. Per scherzo. E il nonno ci ha creduto, e l'ha detto a voi, e voi... Era uno scherzo.
    yrsaMt n| Uno scherzo.
    arrighiMt s| Quindi la notizia certa... Il ginocchio...
    | I due comandanti si guardano da sopra la testa di un ragazzino. Una guerra per un ordine sbagliato non la ferma nessuno. Una guerra per lo scherzo di un ragazzino, invece, non la si può proprio *scrivere*.
    yrsaMt n| Tenente. Io, stamattina, facevo un'esercitazione.
    arrighiMt n| Anch'io. Che coincidenza.
    gradaMt a| Tutto qui? *Per quella mezza tacca?*
    | Ride un soldato, poi venti, poi tutti. Agnese apre la bocca. Orso le tira la manica, e fa di no con la testa.`);
  await fine(C, 0, ['Lo chiamarono Mezza Tacca per altri quarant\'anni, da tutte e due le parti del ponte. Lui si voltava sempre.', 'La sera di quel giovedì sua madre gli diede il coltello del pane, avvolto in uno straccio. Da allora le tacche le fece lui, prima delle cinque.', 'La quindicesima è ancora corta.']);
}, async C => {
  await palco(C, 'dopo', 700);
  await D(C, `
    @sfx legno
    | Sotto l'arco si sente un colpo diverso dagli altri. Pieno.
    canutoMt s| *Via dal ponte!* Tutti! Anche voi! Anche *quelli là*!
    | Centoventi soldati fanno dietrofront insieme. È la manovra più riuscita dell'anno.
    @sfx quake
    | Il ponte storto si raddrizza, per un momento. Poi si siede nel fiume.`);
  await palco(C, 'rotto', 700);
  await D(C, `
    | Quando la nebbia si alza c'è un arco di qua, un arco di là, e in mezzo l'acqua. Non c'è più niente da prendere prima degli altri.
    yrsaMt n| Tenente! Il mio ordine dice «occupare il ponte»! Il suo?
    arrighiMt n| Uguale! Le risulta un ponte?
    yrsaMt f| Nessuno!
    | Il forno è rimasto di qua, il medico di là. Agnese guarda l'acqua, e fa i conti.
    orsoMt t| Era meglio l'altra idea?
    agneseMt n| Non lo so. Tuo fratello è bagnato fino alle orecchie e si lamenta. Per stamattina mi basta.`);
  await fine(C, 1, ['Fu un inverno lungo. Il pane passava in un cesto legato a una corda, e il medico pure, due volte.', 'In primavera lo ricostruirono, metà per parte: i fanti di qua e i lancieri di là. Non si incontrarono di un palmo, e per quel palmo lo fecero storto.', 'La quindicesima tacca è ancora corta. Accanto c\'è il segno di un cuneo.']);
}, async C => {
  await palco(C, 'nonno', 700);
  await D(C, `
    | Il nonno arriva in mezzo al ponte quando non ci spera più nessuno. Si toglie il cappello.
    bastianoMt n| Buongiorno. Sono la fonte attendibile.
    | Silenzio. Da tutte e due le parti si sente frusciare la carta.
    orsoMt n| Leggetele. L'uno quella dell'altra.
    | La capitana porge il suo foglio, il tenente il suo. Leggono. Arrivano in fondo insieme, alla stessa riga.
    arrighiMt s| «Un anziano del posto.»
    yrsaMt n| «Un vecchio del luogo.»
    bastianoMt t| Di qua dicevo che erano loro, di là che eravate voi. Mi versavate da bere, e stavate a sentire. Non c'è nessuna guerra. C'ero solo io.
    @wait 800
    | Il primo a ridere è il fante coi capelli rossi. Il lanciere Ivo gli lancia due corone da una parte all'altra del ponte.
    yrsaMt n| Vecchio. Centoventi persone, stamattina.
    bastianoMt t| Lo so. Le ho contate. Me l'ha insegnato lui.
    | Poi fa una cosa che non aveva mai fatto. Prende il coltello del pane e lo porge ad Agnese, davanti a tutti.
    bastianoMt n| Le tacche corte. Le ha sempre fatte lei. E prima sua suocera. Io dormivo. Scrivetelo, questo.
    agneseMt t| ...Papà Bastiano. Si metta il cappello, che prende freddo.`);
  await fine(C, 2, ['I due rapporti di quel giovedì dicono la stessa cosa: «Niente da segnalare». La capitana ci aggiunse un cavallo di legno, per il ragazzo.', 'D\'inverno tornarono in venti, la sera, davanti alla parete. A raccontare era Agnese. Il nonno teneva la candela, di lato.', 'La quindicesima tacca è ancora corta. Sotto c\'è una A.']);
}];
export const giorni72 = [giorno1, giorno2, giorno3, notte];
