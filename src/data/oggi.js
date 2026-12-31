// Quello che si dice adesso: compagni e abitanti parlano di quello che è appena successo. ATTENZIONE: contiene la trama dei capitoli 3, 4 e 5.
// OGGI: id di chi parla (senza la F o la A finali) → [condizione come nel Diario, battute], in ordine di tempo. Vale solo l'ultima vera, e le vecchie non si recuperano.
// I compagni e chi ha un mestiere dicono la novità una volta, poi quello di sempre; gli altri ripetono la novità, che è più vera di quello che dicevano prima.
// Nel capitolo 5 valgono solo le voci che lo nominano. Chi parla della tregua vuole anche una voce per dopo (`fine4`). Sentite: S.flags.oggi. Che ci sia qualcuno da ascoltare alla Rocca lo dice src/daffare.js. Prova test/oggi.cjs.
import { S } from '../state.js';
import { CHARS } from './chars.js';
import { STORY, D } from './story.js';
import { vale } from './diario.js';
export const OGGI = {
  // ---------------------------------------------------------------- Compagni, alla Rocca
  nives: [
    ['cap3', `nives n| Fosco ha messo l'aglio in tutto. Metà dei tossitori è guarita per disperazione.\nnives f| Non dirgli che ho scritto «zuppa» sull'elenco delle medicine.`],
    ['trono', `nives n| Un uomo morto da dieci settimane, e nessuno che sia andato a tastargli il polso.\nnives t| Tutti sapevano che stava male. È la parte che non mi va giù.`],
    ['fine3', `nives n| Ho visitato Jun tre volte. Sta benissimo. Ha solo una stanza vuota, dove prima c'era della gente.\nnives t| Per quella non ho bende.`],
    ['cento', `nives n| Di notte cucivo alla luce di una pietra. Punti dritti, sempre. Qualcuno mi teneva la lampada, e io non l'ho mai ringraziato.`],
    ['luci=usa', `nives n| La stufa è calda. Ho chiesto il nome alla pietra, come ha detto Vera. Si chiama Ottorino.\nnives t| Adesso ogni volta che metto su l'acqua mi sembra di disturbarlo.`],
    ['luci=spegni', `nives n| Dormiamo tutti nella stessa stanza. Quaranta tossi. Le riconosco al buio, una per una.\nnives f| La peggiore è Holt che finge di non averla.`],
    ['fine4', `nives n| La capitana ha una spalla brutta, e dice che non è niente. Le ho lasciato una tazza calda sulla sedia.\nnives c| Quando sono tornata era vuota. Nessuna delle due ha commentato.`]],
  brando: [
    ['cap3', `brando n| Fosco sostiene che lo stufato si mescola solo in senso orario. Siamo due uomini adulti.\nbrando f| Ne abbiamo discusso fino alle tre.`],
    ['trono', `brando n| Ordini firmati da un morto. Nella Compagnia ne ho ricevuti di peggiori.\nbrando t| Però chi li dava, almeno, poi doveva guardarci in faccia.`],
    ['fine3', `brando n| Mela ha detto di non mettere il piatto per lei, che tanto si spreca. Io l'ho messo.\nbrando f| Un posto vuoto a tavola non è uno spreco. È un posto.`],
    ['cento', `brando c| In un altro mondo la locanda ce l'avevo. Dicono che la minestra era buona.\nbrando f| Lo so che non ero proprio io. Ma lo sto raccontando a tutti.`],
    ['fine4', `brando n| Stamattina ho apparecchiato per la capitana. Un piatto. Poi ci ho ripensato, e ne ho messi due.\nbrando t| Ha guardato il secondo per un pezzo.`]],
  latta: [
    ['cap3', `latta n| INVERNO, SETTIMANA DIECI. TEO HA COSTRUITO UNO SPALANEVE. LO SPALANEVE SONO IO.`],
    ['trono', `latta n| UNA PIETRA CHE RIPETE LE FRASI DI UN MORTO. HO CONTROLLATO LE MIE FRASI. SEMBRANO MIE.\nlatta t| HO CONTROLLATO UNA SECONDA VOLTA.`],
    ['fine3', `latta n| LA SIGNORINA MELA HA CHIESTO SE ANCH'IO, QUALCHE VOLTA, MI SENTO TRASPARENTE. HO RISPOSTO: SONO DI LAMIERA.\nlatta t| HA RISO. NON ERA UNA BATTUTA. LA CONSERVO LO STESSO.`],
    ['lumi', `latta n| TEO MI HA CHIESTO SE MI MANCA QUALCOSA DI PRIMA. HO CERCATO A LUNGO.\nlatta f| IL CACCIAVITE.`],
    ['fine4', `latta n| IL RINTOCCO SI SENTE ANCORA. NELLE ORECCHIE NO, NON NE HO. NEL PETTO.\nlatta t| TEO DORME CON LA MANO LÌ SOPRA. DICE CHE È PER CONTROLLARE IL MOTORE.`]],
  ione: [
    ['cap3', `ione n| Pico mirava a Holt, con la palla di neve. Ha preso me.\nione f| Tutti hanno smesso di respirare. Allora ne ho tirata una anch'io. Ha preso Holt.`],
    ['trono', `ione t| Quella voce dietro la tenda non parlava da sola. Aspettava che qualcuno le rispondesse.\nione n| Gliel'ho augurata, una buona notte. Non se n'è accorto nessuno.`],
    ['fine3', `ione n| Il piede destro non mi fa più male. Quello che mi hai pestato al ballo.\nione t| Un po' mi dispiace.`],
    ['cento', `ione n| Adesso lo sanno tutti, che me le ricordo. Nessuno chiede niente. Però mi portano delle coperte. Ne ho sette.\nione f| Non dirlo a nessuno, ma mi piace.`],
    ['fine4', `ione n| Le faccio la treccia, la sera. Mi viene storta. Ieri volevo disfarla e ricominciare.\nione t| Mi ha fermato la mano. Vuole quella.`]],
  zaira: [
    ['cap3', `zaira g| Con la neve restano le impronte. Per una del mio mestiere è una stagione orribile.\nzaira n| Cammino all'indietro. Grigio mi guarda e si vergogna per me.`],
    ['dragan', `zaira f| Una nave che vola. Sai quante dogane ci passano sotto? Mi sono commossa.\nzaira g| Con dignità. In un angolo. Contando le dogane.`],
    ['fine3', `zaira n| Un palazzo pieno d'argento, e sono uscita con un cucchiaio. È per Pico. Il suo cacciavite si era piegato.`],
    ['cento', `zaira n| Novantanove mondi. Ho chiesto a Ione se in tutti ti ho rubato la borsa. Ha detto di sì.\nzaira f| Ha detto anche: mai tutta. ...Vedi? È carattere.`],
    ['fine4', `zaira n| La capitana sta in una stanza con la porta aperta, e non esce.\nzaira t| Ho passato la vita ad aprire porte. È la prima che non so scassinare.`]],
  kasimir: [
    ['cap3', `kasimir n| Con questo freddo, a casa, le galline dormivano in cucina. Mio padre non l'ha mai saputo.\nkasimir f| Vi prego di non riferirglielo.`],
    ['selene=dentro', `kasimir f| Mia sorella ha letto le mie lettere. Le ha messe in ordine di data, e ha corretto gli errori in rosso.\nkasimir c| Non sono mai stato così contento di avere sbagliato.`],
    ['trono', `kasimir t| Ho salutato quella tenda ogni mattina, per anni. Schiena dritta, lancia in alto.\nkasimir n| I miei compagni la salutano ancora. Bisognerebbe dirglielo con garbo.`],
    ['fine3', `kasimir n| La tregua è firmata, e io resto un disertore. Holt dice che alla Rocca vale come titolo di studio.`],
    ['cento', `kasimir n| Novantanove volte, e in tutte ho portato questa lancia. Le davo del voi per abitudine.\nkasimir c| Adesso mi sembra il minimo.`],
    ['fine4', `kasimir t| Hanno rotto la tregua. Ho riletto il regolamento, per vedere che cosa si fa in questi casi. C'è scritto: «Attendere ordini.»\nkasimir d| L'ho richiuso.`]],
  goran: [
    ['cap3', `goran n| Freddo.\naren n| Un po', sì.\ngoran n| Tieni.\n| È un cardine. È ancora caldo. Sta giusto in una tasca.`],
    ['dragan', `goran n| La nave tira a sinistra.\naren n| Si può aggiustare?\ngoran n| Sì.\n| Aspetta un momento.\ngoran n| Ma lui ci è affezionato.`],
    ['fine3', `goran n| Specchi.\naren n| Che cosa hanno?\ngoran n| Si rompono. Le porte no.`],
    ['cento', `goran n| Novantanove saldature. Mie.\n| Si guarda le mani, una per volta.\ngoran f| Tenevano.`],
    ['fine4', `goran n| Quella campana. Bronzo buono.\naren n| E poi?\ngoran t| Colata male.`]],
  runa: [
    ['cap3', `runa n| Quando nevica Grigio vuole uscire. Anch'io. Gli altri ci guardano dalla porta.\nruna f| Ci guardano uguale, me e lui. Mi piace.`],
    ['dragan', `runa n| Grigio non si fida della nave. Sta sdraiato con le orecchie indietro fino a terra.\nruna n| Poi scende per primo e fa finta di niente.`],
    ['fine3', `runa n| Al palazzo c'erano duecento persone e un odore solo. Paura, con sopra i fiori.\nruna n| Qui è meglio. Qui si sente chi è chi.`],
    ['voci', `runa n| Nella selva ci sono delle pietre che non ho mai calpestato. Grigio ci girava intorno, e io dietro.\nruna t| Lui lo sapeva già.`],
    ['fine4', `runa n| Grigio ha ululato prima della campana. Non dopo.\nruna t| Certe cose le sente quando stanno ancora prendendo fiato.`]],
  fosco: [
    ['cap3', `fosco n| Con la farina che resta si fa un pane piccolo. Con un po' di pazienza si fa un pane piccolo e bello.\nfosco f| La gente ha fame di tutti e due.`],
    ['fine3', `fosco n| Quella scodella col rosmarino non si lava. È della signorina Mela. Passa, si ferma un momento, e va via.\nfosco c| Per un cuoco è già un complimento.`],
    ['cento', `fosco f| La signorina Mela ha chiesto il bis. Poi il tris. Poi si è scottata la lingua e ha chiesto scusa alla minestra.\nfosco c| Ventidue anni di cucina, giovane Aren. Non ero preparato.`],
    ['fine4', `fosco n| La signora nella stanza aperta non toccava cibo. Le ho mandato una pesca sciroppata. Settembre, in un vasetto.\nfosco f| Il vasetto è tornato pulito.`]],
  ottavia: [
    ['cap3', `ottavia n| Secondo i miei conti finiremo l'inverno con nove giorni di scorte. Secondo Fosco, undici.\nottavia n| Lui conta anche l'ottimismo. Sto cercando di capire con quale formula.`],
    ['trono', `ottavia n| Chi vende il grano a due eserciti, e chi parla al posto di un morto? Le tenevo su due fogli diversi.\nottavia d| Stanotte ho unito i fogli.`],
    ['fine3', `ottavia t| Ho avuto torto davanti a due governi. Ho chiesto a Holt di metterlo a registro.\nottavia f| Ha scritto: «Ottavia: presente.»`],
    ['cento', `ottavia n| Novantanove partite, sempre la stessa apertura. Qualunque principiante, a un certo punto, cambierebbe mossa.\nottavia d| Ecco. Cambiamola.`],
    ['fine4', `ottavia n| Avevo previsto undici modi in cui la tregua poteva finire. Questo era il settimo.\nottavia t| Speravo di sbagliarmi. Ultimamente ci avevo preso gusto.`]],
  celeste: [
    ['cap3', `celeste f| La neve non la vedo, la sento tacere. Tutti gli inverni sapevo già quando smetteva.\nceleste r| Oggi ho chiesto a Runa che tempo fa. Io! Ho chiesto che tempo fa!`],
    ['fine3', `celeste n| Il signor Jun e io siamo una bella coppia. Lui non si ricorda ieri, e io per una vita mi sono ricordata domani.\nceleste f| Ci troviamo bene a metà. Oggi.`],
    ['cento', `celeste n| Ho smesso di contare le tacche. Adesso conto i cucchiai, dopo cena. È un altro mestiere.\nceleste f| Manca sempre quello di Pico.`],
    ['fine4', `celeste n| Quella ragazza cammina come te. Leggera a destra, pesante a sinistra. L'ho riconosciuta dal corridoio.\nceleste c| Gliel'ho detto. È rimasta ferma un bel po'.`]],
  // ---------------------------------------------------------------- Compagni, a bordo
  dragan: [
    ['trono', `dragan n| Sotto questa nave ho portato di tutto. Formaggi, duchi, un orso. Una verità mai.\ndragan r| Pesa più dell'orso!`],
    ['fine3', `dragan n| Di notte sento camminare sul ponte, leggero leggero. È la ragazza. Sulla brina non lascia neanche un segno.\ndragan f| Le ho messo fuori una sedia. Con una coperta. Per bellezza.`],
    ['cento', `dragan n| Ho chiesto a Ione se negli altri mondi avevo tutti e due gli occhi. Ha detto: «A volte.»\ndragan r| E come li perdevo? «Ogni volta raccontavi una cosa diversa.» Ah! Che costanza!`],
    ['fine4', `dragan n| Hanno rotto la tregua, e i cannoni guardano in su. Il primo che spara alla mia nave paga il fiocco.\ndragan t| ...Tieniti forte, ragazzo. Non sto scherzando, e mi secca.`],
    ['cap5', `dragan n| Stamattina volevo chiamare il nostromo. Il nome ce l'avevo qui, sulla punta della lingua. Anni, che ce l'ho in bocca.\ndragan t| Ho fischiato. Fischiare me lo ricordo.`]],
  saya: [
    ['fine3', `saya n| Ogni mattina il maestro dice: «Saya. Che bel nome.» Sempre con lo stesso stupore.\nsaya f| Mi scusi, ma comincio a crederci.`],
    ['cento', `saya n| Novantanove rintocchi. Allora la campana c'era davvero, e lui l'ha sentita.\nsaya c| Per tre anni ho pensato che fosse una scusa. Oggi gli ho chiesto perdono. Non sapeva di che cosa. Me lo ha dato.`],
    ['fine4', `saya n| Quando ha suonato, il maestro si è alzato e ha guardato la porta. Come quella volta.\nsaya t| Gli ho tenuto la manica. Senza chiedere scusa.`],
    ['cap5', `saya t| Stamattina il mio nome l'ho detto due volte. Una a lui.\nsaya n| L'altra a me.`]],
  selene: [
    ['trono', `selene n| Ho interrogato mezza Vostrad in cerca di un bugiardo. E ogni sera facevo rapporto a una tenda.\nselene c| Dovrò rivedere il mio metodo.`],
    ['fine3', `selene n| Ho riletto i miei verbali. In quattordici c'è scritto: «per ordine dell'Imperatore».\nselene t| Ho comprato dell'inchiostro. Li correggo uno alla volta.`],
    ['vera', `selene n| Ho chiesto alla spia le ricevute. Me le ha date in ordine di data, con il bollo.\nselene a| È l'uomo più disonesto che io conosca, e non trovo un errore.`],
    ['fine4', `selene n| Ho scritto a Vostrad che una tregua non si rompe per lettera. Mi hanno risposto.\nselene a| Per lettera.`],
    ['cap5', `selene n| Ho fatto l'elenco di tutti noi, in ordine alfabetico. Lo rileggo a ogni ora.\nselene t| C'è una riga vuota. Io non lascio mai righe vuote.`]],
  amalia: [
    ['fine3', `amalia n| Ho firmato una cosa vera. Una sola, in tutta la vita. Mi tremava la mano.\namalia f| In scena mi trema molto meglio.`],
    ['cento', `amalia n| Novantanove repliche, e il pubblico che ogni volta si dimentica la trama.\namalia r| Benvenuti a teatro.`],
    ['fine4', `amalia n| La mia tregua è durata un inverno. È più di qualunque mia commedia.\namalia t| Con le commedie, almeno, alla fine si alzavano tutti.`],
    ['cap5', `amalia t| Ho dimenticato una battuta. Io. La recito da quando avevo sei anni.\namalia n| Comincia con un nome.`]],
  milo: [
    ['fine3', `milo n| Mela dice...\nmela n| ...\nmilo t| Dice che qualche volta le frasi posso finirle anch'io. Mi sto allenando.\nmela f| ...è negato.`],
    ['cento', `milo r| Ha mal di piedi! Ha fame! Si è scottata la lingua! È insopportabile!\nmela r| ...è bellissimo.`],
    ['fine4', `milo n| Quando ha suonato ci siamo presi per mano. Nello stesso momento.\nmela n| ...io un po' prima.`],
    ['cap5', `milo n| La tengo per mano anche quando dorme.\nmela f| ...sono io che tengo lui. Ma lasciaglielo dire.`]],
  vera: [
    ['cento', `vera n| Novantanove strati. In una colonna avevo scritto «calcare». Ho cancellato «calcare».\nvera t| Ho scritto «gente». Nella colonna non ci stava.`],
    ['fine4', `vera n| Dopo la campana le pietre della Rocca si sono zittite tutte insieme. Non è silenzio. È ascolto.\nvera t| L'ho annotato. Poi ho sottolineato. Non sottolineo mai.`],
    ['cap5', `vera n| Ho perso una scarpa. Nel forno non c'è.\nvera t| Il problema è un altro. Non sono più sicura che fossero due.`]],
  oreste: [
    ['cento', `oreste n| Quarant'anni a tenergli il posto sotto quel pero. Adesso che so com'è andata, glielo tengo lo stesso.\noreste f| Solo, mi siedo più vicino.`],
    ['fine4', `oreste f| Un cavallo legato al pero. In ritardo di quarant'anni, e gli manca un ferro. Tipico.\noreste n| Adesso mi deve solo undici monete. Quelle gliele lascio.`],
    ['cap5', `oreste n| Adesso capita anche a voi, vedo. Vi manca un nome, e gli altri vi guardano come matti.\noreste f| Vi insegno io come si fa. Si apparecchia lo stesso.`]],
  corvo: [
    ['vertice', `corvo n| Da quando sapete delle mappe mi guardate tutti negli occhi. È scomodissimo.\ncorvo g| Avevo preparato una faccia sola.`],
    ['fine4', `corvo n| Ho mandato le dimissioni a Kharsa e a Valmora. Hanno risposto che con la guerra gli serve qualcuno di affidabile.\ncorvo t| Non mi avevano mai offeso così.`],
    ['cap5', `corvo n| Mi sono scritto i vostri nomi dentro la manica. Quelli veri, per una volta.`]],
  // ---------------------------------------------------------------- Gente della Rocca
  teo: [
    ['cap3', `teo n| Con l'acqua mezza ghiacciata la ruota gira la metà. Quindi ho fatto due ruote. Adesso girano la metà in due.`],
    ['dragan', `teo s| Il capitano mi fa toccare tutto! Il motore, le vele, la caldaia! C'è un posto dove manca una leva. Gli ho chiesto cosa faceva.\nteo n| Ha detto: «Niente. Da quando non c'è, niente.»`],
    ['fine3', `teo n| Mela non pesa. Cioè, la bilancia dice zero. Ho dato un colpo alla bilancia.\nteo t| Latta ha detto di non dirglielo. Ha detto che lo sa.`],
    ['lumi', `teo n| Gli ho chiesto se vuole che lo chiami con l'altro nome. Quello di quando era un signore.\nteo f| Ha detto: «LATTA È CORRETTO. LO HAI SCELTO TU.»`],
    ['fine4', `teo n| Ho chiesto a Latta da che parte veniva la campana. Ha detto: «TUTTA.» Non è una parte.\nteo t| Quando risponde così vuol dire che ha paura anche lui.`],
    ['cap5', `teo n| Ho inciso il nome su ogni bullone. Il mio, quello di Latta, quello di Pico. I bulloni non si dimenticano.\nteo t| Ne ho trovato uno con un nome che non so. L'ho stretto lo stesso.`]],
  mercante: [
    ['cap3', `mercante n| Con la neve i prezzi scendono. Scivolano, diciamo. Poi vado giù e li riporto su.`],
    ['fine3', `mercante f| C'è la tregua! Merce di guerra a metà prezzo. Quella di pace a prezzo pieno: è rarissima.`],
    ['lumi', `mercante n| Pietre non ne vendo più. Candele, olio, zolfanelli. Ci guadagno la metà.\nmercante c| Però dormo.`],
    ['fine4', `mercante n| Avevo già scritto i cartellini di pace. Li ho rimessi nel cassetto.\nmercante t| Non li butto. Era una bella calligrafia.`],
    ['cap5', `mercante n| Sul quaderno dei debiti ci sono dei soldi e non c'è il nome. Io i nomi li scrivo sempre.\nmercante t| L'ho cancellato, il debito. Chiunque fosse.`]],
  minatore: [
    ['cap3', `minatore n| La seconda uscita, la terza, oppure il bagno. Abbiamo messo ai voti.\nminatore f| Il bagno è quasi pronto.`],
    ['fine3', `minatore n| Tregua. Undici uomini, undici picconi, e nessuno che ci chieda di scavare una trincea.\nminatore f| Stamattina abbiamo scavato una panca.`],
    ['voci', `minatore t| Trent'anni a picconare le vene azzurre. E dentro c'era gente.\nminatore c| Stamattina i miei li ho contati due volte. Poi ho chiesto scusa al muro.`],
    ['fine4', `minatore n| Quando è suonata, la grotta ha risposto. L'ho sentita in mano, nel manico del piccone.\nminatore t| Ho contato i miei. Tutti. Ho ricontato.`]],
  donna: [
    ['cap3&salvata=celeste', `donna n| Berto contava i suoi ad alta voce. Io li conto piano, quando dormono.\ndonna t| Stasera c'erano tutti. Avevo messo su l'acqua per uno in più.`],
    ['cap3&salvata=minatori', `donna s| Stanotte Berto ha smesso di russare. Mi sono svegliata di colpo.\ndonna f| Era andato a guardare la neve. Gli ho tirato una scarpa. Poi l'altra, così rientrava asciutto.`],
    ['fine3', `donna n| Tregua. È una parola corta. Ho chiesto a Holt quanto dura.\ndonna n| Ha detto: finché uno non se la dimentica. Allora ogni tanto la ripeto.`],
    ['fine4', `donna n| Lina ha disegnato un quadratino in più. Pulendo il muro ne ho cancellato un angolo.\ndonna c| L'ho rifatto uguale. Non diteglielo.`]],
  jun: [
    ['cento', `jun n| Stamattina ho messo fuori due ciotole. Poi è arrivata la ragazza, e mi ha detto come si chiama.\njun f| Le mani, qualche volta, si alzano prima di me.`],
    ['fine4', `jun n| Ho sentito una campana, e mi sono alzato. Dovevo andare da qualche parte.\njun f| Poi qualcuno mi ha tenuto la manica. Allora mi sono seduto.`]],
  sergente: [
    ['fine3', `sergente n| Ho annunciato la tregua ai miei, in fila per due. Hanno rotto le righe.\nsergente c| È la prima volta che faccio finta di non vedere.`],
    ['fine4', `sergente n| Sul registro ho scritto la data due volte. Per sicurezza. Ieri era ieri, giusto?\nsergente n| Bene. Allora oggi è oggi. Riposo.`]],
  bimba: [
    ['fine3', `bimba n| Mela mi ha detto un segreto: che ci si vede un po' attraverso.\nbimba f| Le ho detto: anche le lanterne.`],
    ['fine4', `bimba n| I quadratini erano finiti, e allora ne ho fatto un altro.\nbimba f| Il gesso ce l'ho. Se serve ne faccio ancora.`]],
  bimbo: [['fine4', `bimbo s| La campana l'ho sentita nei denti! In quello che dondola, di più!\nbimbo f| Adesso non dondola più. È caduto. Guarda!`]],
  oste: [['fine4', `oste n| Per la pace avevo messo da parte una bottiglia. L'ho lasciata sullo scaffale, davanti a tutte.\noste f| Così, quando serve, non la devo cercare.`]],
  fabbro: [['fine4', `fabbro n| Goran ha finito tutte le porte. Ha ricominciato dalla prima. Dice che è per controllare.\nfabbro t| Non è per controllare.`]],
  // ---------------------------------------------------------------- Vostrad
  vedova: [
    ['fine3', `vedova n| La fila è lunga uguale. Però oggi ridevamo in due, io e quella davanti.\nvedova f| Quello dietro ci ha chiesto che cosa c'era da ridere. Poi ha riso anche lui.`],
    ['fine4', `vedova t| Quella davanti a me stamattina non c'era. Ha un figlio in età di leva.\nvedova n| Le tengo il posto.`]],
  filaK: [
    ['fine3', `filaK n| Oggi sono il trentotto. Se la tregua tiene, prima o poi vedo com'è fatta la porta.`],
    ['fine4', `filaK n| Stamattina niente numeri. Il carbone serve ai cannoni.\nfilaK t| Il trentotto si legge ancora. Non mi lavo il polso.`]],
  fuochista: [
    ['fine3', `fuochista n| Un'altra ciminiera spenta. La campanella ha perso il batacchio, e la suono con un cucchiaio.\nfuochista f| Si sente lo stesso, se uno ci tiene.`],
    ['fine4', `fuochista n| Ne hanno riaccese due, per la fonderia dei cannoni. Non ho suonato niente.\nfuochista t| Per quando si accende non c'è nessuna usanza.`]],
  imperiale: [
    ['fine3', `imperiale n| Alla firma, un valmorano batteva i denti. Gli ho prestato i guanti del tenente.\nimperiale f| Me li ha restituiti. Lavati. Non so a chi raccontarlo.`],
    ['fine4', `imperiale n| Mi hanno ridato la lancia. Durante la tregua ci avevo steso i panni.\nimperiale t| C'è ancora una molletta. Non l'ho tolta.`]],
  vecchioV: [
    ['fine3', `vecchioV n| Il naso di gesso sul muro c'è ancora. Adesso qualcuno, sotto, ci ha scritto «grazie».\nvecchioV n| Senza la «i». Di notte passo io e la aggiungo.`],
    ['fine4', `vecchioV n| Visto, giovanotto? «Quando finisce questa.» La domanda era giusta.\nvecchioV t| Avevo quasi smesso di farla.`]],
  pellicciaio: [
    ['fine3', `pellicciaioK n| Con la tregua comprano meno. La gente si scalda a parlare. È concorrenza sleale.`],
    ['fine4', `pellicciaioK n| Primavera, e vendo pellicce come a gennaio. Dicono che nelle trincee fa freddo.\npellicciaioK t| Oggi non ho gridato.`]],
  // ---------------------------------------------------------------- Altariva
  impresario: [
    ['fine3', `impresario n| La nuova stagione apre con «La tregua», in tre atti. Il terzo non è scritto.\nimpresario n| Non per arte. È che nessuno sa come va a finire.`],
    ['fine4', `impresario t| Il terzo atto me l'hanno scritto loro, stamattina. È identico al primo.\nimpresario n| La critica dirà che è realistico.`]],
  dama: [
    ['fine3', `dama s| Ero al ballo, caro! Cento specchi rotti, a sette anni di guai l'uno. Ho fatto il conto.\ndama f| Conviene non pensarci. Il vaso, comunque, è sano.`],
    ['fine4', `dama t| Mio marito ha cambiato opinione. È tornato a quella di prima della tregua.\ndama n| Il vaso l'ho avvolto in una coperta. Il marito no.`]],
  gondoliere: [
    ['fine3', `gondoliere n| Raccolgo schegge di specchio col retino. Dentro ci si vede un momento prima.\ngondoliere r| Mi ci sono visto cadere in acqua. Ho detto: impossibile! Oé, che fredda.`],
    ['fine4', `gondoliere n| Oggi porto solo soldati. Seduti dritti, come candele. Ho provato a cantare.\ngondoliere t| Due si sono messi a piangere. Il giro gliel'ho fatto gratis.`]],
  mercenario: [
    ['fine3', `mercenario n| Mia madre ha invitato a cena uno con la giubba rossa. Si è seduto con la schiena dritta come un palo.\nmercenario f| Al secondo piatto si è appoggiato.`],
    ['fine4', `mercenario n| Ho rimesso la giubba verde. Mia madre non ha sparecchiato. Ha detto: tanto torni.\nmercenario t| La giubba stringe. A casa si mangiava.`]],
  strilloA: [
    ['fine3', `strilloA f| Notizie fresche! Tregua! Specchi rotti! Un signore con la maschera che era due signori! Un soldo l'una!\nstrilloA n| L'ultima non la vuole nessuno. Dicono che me la sono inventata.`],
    ['fine4', `strilloA t| Notizie. Un soldo.\nstrilloA n| ...No, questa la do gratis. Tanto la sapete.`]],
  merciaia: [
    ['fine3', `merciaiaA n| Maschere a metà prezzo. Dopo quel ballo nessuno si fida più nemmeno della propria faccia.`],
    ['fine4', `merciaiaA n| Oggi chiedono solo bende. Il prezzo delle bende l'ho scritto grande.\nmerciaiaA c| È basso. Voglio che si veda.`]],
  // ---------------------------------------------------------------- Monte Lume e il Bivio
  assistente: [['fine4', `assistente n| Quella notte le quattromila pietre si sono accese tutte insieme. Ho cominciato a prendere appunti.\nassistente t| Poi ho posato la penna. Certe cose si guardano e basta.`]],
  recluta: [['fine4', `recluta t| Hanno richiamato Beppe, quello in verde. Mi ha lasciato il suo sgabello.\nrecluta n| Il sergente ha chiesto di chi è. Gli ho detto: occupato.`]],
  pastora: [['fine4', `pastora n| L'altra notte le pecore hanno alzato la testa tutte insieme, verso la foresta. E hanno belato.\npastora t| Intonate. Quarant'anni che ho pecore.`]],
  viandanteB: [['fine4', `viandanteB n| Mia sorella è tornata a vedere la foresta. Dice che è solo vetro, adesso. Che ci si è specchiata.\nviandanteB f| E ha risposto lei: «Sto bene, grazie.»`]],
};
const nudo = n => (n.id || n.look).replace(/[AF]$/, ''), chiave = n => OGGI[n.id || n.look] ? n.id || n.look : nudo(n);
// La novità che vale adesso per una persona: il suo numero in elenco, oppure -1
export const ultima = k => { const L = OGGI[k]; if (!L || S.storia) return -1; const i = L.findLastIndex(q => vale(q[0])); return i >= 0 && S.flags.cap5 && !/cap5/.test(L[i][0]) ? -1 : i; };
export const nuova = k => { const i = ultima(k); return i >= 0 && !(S.flags.oggi?.[k] > i); };
// Chi, in questa mappa, ha qualcosa di nuovo da dire
export const novelle = m => STORY.npcs(m).filter(n => n.oggi && nuova(n.oggi));
const POSTI = ['rocca', 'aeronave', 'vostrad', 'altariva', 'lume', 'studio', 'bivio']; // non nelle soste dei finali, che hanno già le loro battute
const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (S.storia || !POSTI.includes(m)) return L;
  for (const n of L) {
    const k = chiave(n); if (!OGGI[k] || !n.talk || n.pose) continue; const prima = n.talk; n.oggi = k;
    n.talk = async C => {
      const i = ultima(k); if (i < 0) return prima(C); const fresca = nuova(k), solita = !!CHARS[k]?.sk || n.verb;
      if (!fresca && solita) return prima(C); if (fresca) (S.flags.oggi ||= {})[k] = i + 1;
      await D(C, OGGI[k][i][1]); if (n.verb) return prima(C);
    };
  }
  return L;
};
