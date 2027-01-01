// Compagni che ricordano. ATTENZIONE: contiene la trama.
// MEMORIE: conversazioni al falò che cambiano secondo una scelta fatta prima (`k` è il fatto, `v` i testi per ogni valore). Senza quel fatto, per esempio in una partita vecchia, non compaiono.
// VOCI: una frase detta camminando, senza fermare il gioco (src/voci.js). chi: deve essere nel gruppo che si vede; map; se: quando vale.
import { S } from '../state.js';
import { CHATS } from './chats.js';
const F = k => S.flags[k], da = (k, c = 'cap2') => () => !!F(c) && F(k) !== undefined;
const M = (id, t, who, k, c, v) => CHATS.push({ id, t, who, if: da(k, c), k, v, get txt() { return v[F(k)] ?? Object.values(v)[0]; } });

M('mBiscotti', 'Una scatola di latta', ['celeste'], 'biscotti', 'cap2', [
  `celeste n| Quel giorno mi hai chiesto chi avresti trovato.
aren n| E lei non me l'ha detto.
celeste n| Ti ho detto di non avere paura che ti conoscesse. È già molto, per una che di solito parla del tempo.
| Gira il viso verso il fuoco, dove sente il caldo.
celeste f| L'hai trovata?
aren n| Sì.
celeste n| E hai avuto paura?
aren t| Tutti i giorni.
celeste f| Bene. Allora ci tieni.`,
  `aren n| Celeste. Li ho portati.
| È una scatola di latta, ammaccata da una parte. Dentro ci sono undici biscotti. Uno è rotto.
celeste s| ...Che cos'è questo rumore?
aren n| Biscotti. Li avevo promessi.
| La vecchia ne prende uno. Lo annusa. Lo tiene in mano a lungo, senza morderlo.
celeste t| Novantanove volte ho immaginato che sapore avessero.
nives n| E com'è?
| Celeste mastica piano, molto seria.
celeste r| Terribile! Sono secchi come sassi!
celeste f| Dammene un altro.`]);
M('mFrase', 'Cose non dette', ['zaira'], 'detto', 'fine2', {
  0: `zaira n| La frase sulla pietra. L'avevi letta e ti sei tenuto tutto in tasca.
aren n| Avevo paura di quello che avreste pensato.
zaira g| Tesoro, io vivo di quello che la gente si tiene in tasca. Lo vedo da come cammina.
aren s| Lo sapevi?
zaira n| Sapevo che pesava. Che cosa fosse no. Quello non si ruba, si aspetta.
zaira f| La prossima volta svuotale prima. Fa meno male alla schiena.` ,
  1: `zaira n| Io quella frase non l'avrei letta a nessuno.
aren n| «Non fidarti di me.» Con la mia firma sotto.
zaira n| Appunto. Uno che ti dice di non fidarti, e te lo dice in faccia. Sai quanti ne ho conosciuti?
aren n| Quanti?
zaira f| Con te, uno.
| Gli rende il coltello che gli aveva preso dalla cintura mentre parlavano.
zaira g| Però sta' più attento.` });
M('mLuce', 'La luce accesa', ['kasimir'], 'aperta', 'fine2', {
  true: `kasimir n| Quando avete acceso la luce della Rocca, ho pensato: è un errore. Un segnale così lo vede tutto l'Impero.
aren n| L'ha detto?
kasimir n| No. Ero con voi da poco. Non mi sembrava educato.
| Guarda le finestre, dall'altra parte dell'acqua.
kasimir t| Poi ho pensato che, se una notte mi fossi perso, avrei voluto che qualcuno facesse quell'errore.`,
  false: `kasimir n| Abbiamo tenuto spenta la luce della Rocca. Tatticamente, ineccepibile.
aren t| C'era gente, là fuori.
kasimir n| Sì.
| Non aggiunge «ma». Aspetta che Aren lo faccia da solo, e Aren non lo fa.
kasimir n| All'accademia insegnano a prendere queste decisioni. Non insegnano dove metterle dopo.
kasimir f| Io le metto in una lettera che non spedisco. Se le serve della carta, ne ho.` });
M('mTrappole', 'Odore di giusto', ['runa'], 'trappole', 'cap2', [
  `runa n| Grigio ha un amico nuovo. Un lupo giovane, zoppo.
aren n| Zoppo per una trappola?
runa n| Una vecchia. Quelle che avete tolto non hanno preso nessuno.
| Il lupo giovane è fermo oltre la luce del fuoco. Non viene avanti. Non va via.
runa f| Lui non sa che siete stati voi. Io gliel'ho detto. Ha detto: vedremo.
aren f| Mi sembra onesto.`,
  `runa n| Ti ricordi il patto? Tu togli le trappole. Io ti insegno a trovare da mangiare.
aren n| E ho imparato.
runa n| No. Mangi le bacche rosse come se fossero tutte uguali.
| Gliene mette in mano due. Sembrano identiche.
runa n| Una è buona. Una ti fa vedere i nonni.
aren s| Quale?
runa f| Seconda lezione. Annusa.`]);
M('mPorte', 'Quattro cardini', ['goran'], 'goranScelta', 'cap2', [
  `| Goran sta guardando un cardine. È storto di un pelo. Quello che ha fatto con Brando, il primo giorno.
aren n| Lo rifà?
goran n| No.
| Lo gira. Lo unge. Lo rimette al suo posto.
goran n| Quel giorno non avete detto niente. Tutti dicono qualcosa.
aren n| Non sapevo che cosa dire.
goran f| Per questo è venuto bene.`,
  `goran n| Cinquantatré persone. Avevi detto tante porte quante ne volevo.
aren n| Quante ne ha fatte?
goran n| Quarantuno.
| Lascia passare il numero. Lo conoscono tutti e due.
goran n| Le altre le faccio larghe. Che ci passi anche chi porta qualcuno in braccio.`]);
M('mPassaggio', 'Il prezzo del passaggio', ['dragan'], 'draganScelta', 'cap3', [
  `dragan r| Un ballo! Mi avevi promesso un ballo! Ho contrabbandato di tutto, ma un ballo mai!
aren n| E com'è andata?
dragan n| Benissimo. Ho perso una scarpa, un bottone e il filo del discorso con una contessa.
| Si guarda lo stivale.
dragan t| Sai che cosa pesa più di tutto, in una stiva? Le cose che uno non vede l'ora di raccontare e non ha a chi.
dragan f| Adesso ce l'ho, a chi.`,
  `dragan n| Ti avevo chiesto un equipaggio che, a guardare giù, non pensasse alla zia.
aren n| E l'ha avuto?
dragan r| Macché! Brando pensa alla zuppa, Nives alle bende, e tu guardi giù come se cercassi una casa!
| Ride. Poi smette, ma senza tristezza.
dragan f| È il miglior equipaggio che abbia mai avuto. Non dirlo a nessuno. Io lo dirò a tutti.`,
  `dragan n| Quella cosa che mi hai chiesto quando ero appeso. Perché non avevo lasciato la nave.
aren n| Aveva detto che una volta ha lasciato qualcos'altro.
dragan n| Ho detto così? Che chiacchierone.
| Beve. La tazza è vuota da un pezzo.
dragan t| Era un porto. Con dentro una persona. Le dissi: torno per cena. Avevo anche fame davvero.
aren n| Può ancora tornarci.
dragan f| Lo dici come se fosse una rotta. ...Fammela vedere, un giorno, sulla carta.`]);
M('mDomanda', 'La spada è una domanda', ['saya'], 'sayaScelta', 'cap3', [
  `saya n| Lei sente ancora la campana?
aren n| Quasi tutte le notti.
saya n| Anch'io, adesso. Prima no. Credo di averla presa da lei.
aren s| Come un raffreddore?
saya s| Mi scusi.
aren f| Perché si scusa?
saya n| Perché mi fa piacere. In due si sente meno forte.`,
  `saya n| Lei mi aveva chiesto: e se il maestro non volesse essere trovato?
aren n| Non era una domanda gentile.
saya n| No. Era utile. Ci ho dormito sopra undici notti.
| Appoggia la lama sulle ginocchia, piatta.
saya t| Aveva ragione lei. Non voleva. Ma non voleva perché non ricordava che qualcuno lo stesse cercando.
saya f| Allora si può andare lo stesso. Bisogna solo bussare piano.`,
  `| Saya porge ad Aren una scodella di riso. Poi una seconda. Poi resta lì a guardarlo.
aren s| Che cosa c'è?
saya n| Ha mangiato?
aren n| ...Sì. Adesso sì.
saya f| Bene. Lo chiedo a uno al giorno. Il maestro diceva che la spada è una domanda. Io ho cambiato domanda.
saya n| Funziona meglio. Nessuno si difende.`]);
M('mRegistro', 'Osservazioni sul ladro di fratelli', ['selene'], 'seleneScelta', 'cap3', [
  `selene n| Lei disse: gli abbiamo aperto una porta.
aren n| E lei disse che lo dicono anche i ladri di cavalli.
selene n| Ho verificato. In tutto l'archivio dell'Inquisizione, nessun ladro ha mai restituito un cavallo più allegro di prima.
| Gira la pagina, allinea la matita al bordo.
selene f| Ho dovuto creare una categoria nuova. Per ora c'è solo lei.`,
  `selene n| Mi aveva invitata a controllare. Ho controllato.
aren n| E allora?
selene n| Trecentododici annotazioni. Lei russa, perde a carte e divide sempre in parti disuguali, tenendo la più piccola.
aren s| L'ha scritto?
selene n| È un reato molto strano. Lo commette ogni sera.
selene f| Il controllo prosegue.`]);
M('mCopione', 'La scena tagliata', ['amalia'], 'amaliaScelta', 'cap3', [
  `amalia n| «Allora questa volta cambi il finale.» Me l'avete detto voi, davanti allo specchio.
aren n| E lei ha detto che il pubblico odia quando si cambia.
amalia n| L'ho rubata, quella frase. La uso con tutti. Con le guardie, con il cuoco, con il cavallo.
| Piega un foglio che non è un copione: è bianco.
amalia f| Sapete la cosa più spaventosa? Dopo il finale cambiato, nessuno mi ha dato la battuta dopo. Tocca a me.`,
  `amalia n| Mi avevate scritturata da attrice. Nome in piccolo.
aren f| In piccolissimo. In fondo, dopo il lupo.
amalia r| Dopo il lupo!
| Ride finché le lacrime non rovinano il trucco. Il trucco non se lo sistema.
amalia t| In ventidue anni il mio nome è stato scritto solo su monete e sentenze. Dopo il lupo è bellissimo.`,
  `amalia n| Quella sera mi avete chiesto che cosa avrei voluto dire davvero. E io non lo sapevo.
aren n| Adesso lo sa?
amalia n| Ho provato davanti allo specchio. Venivano solo monologhi.
| Guarda gli altri, intorno al fuoco. Brando raschia la pentola. Nives gli ruba il cucchiaio.
amalia f| «C'è posto?» Era questo. Due parole. Che spreco, ventidue anni di dizione.`]);
M('mTrapezio', 'Che cosa ci guadagniamo', ['milo'], 'miloScelta', 'cap3', [
  `milo n| Avevi detto: il pubblico più importante del mondo.
aren n| Ti ha deluso?
milo n| All'inizio sì. Pensavo a dei re. Invece siete voi, che guardate sempre con la bocca piena.
mela f| Però guardate fino alla fine.
milo r| E Fosco ha applaudito! Con i guanti! È come un re, ma con la zuppa!`,
  `milo n| Il letto che scricchiola. Quello che mi avevi promesso.
aren n| Lo faccio sistemare da Goran?
milo a| No!
| Abbassa la voce, come se il letto potesse sentire.
milo n| Se scricchiola, vuol dire che è fermo lui e mi muovo io. Nei carri era il contrario.
mela f| Si è affezionato a un rumore. Non dirglielo.`,
  `mela n| Quando ci hai chiesto di venire, hai chiesto a me che cosa volevo.
aren n| E tu hai detto: degli amici. Rumorosi.
| Dall'altra parte del fuoco Brando e Dragan litigano su come si taglia una cipolla. Si sente fino al bosco.
mela r| Hai esagerato.
milo n| Mela, ma tu li volevi per te o per me?
mela f| Shh. Sto ascoltando.`]);
M('mCuscino', 'Dati di seconda mano', ['vera'], 'veraScelta', 'cap4', [
  `vera n| Le ricorda la pagina bianca? C'era scritta una parola sola. «Chi.»
aren n| L'aveva scritta la sua mano, senza chiederle il permesso.
vera n| Ne ha scritta un'altra. Stanotte.
| Gira il taccuino verso il fuoco. C'è scritto «Grazie».
aren s| A chi?
vera f| Vede? Impara in fretta anche lei. Non mi ha chiesto «a che cosa».`,
  `vera n| Lei aveva detto: la cerchi insieme a noi.
aren n| Le abbiamo rovinato il metodo.
vera n| Completamente. Per trent'anni ho avuto un silenzio perfetto. Adesso ogni volta che formulo un'ipotesi qualcuno mi mette in mano una scodella.
| Guarda la scodella. È vuota.
vera f| L'errore di misura è aumentato. I risultati pure. Non me lo spiego e non ho intenzione di indagare.`,
  `vera n| Lei mi disse che avevo paura. Le risposi che uno scienziato ha ipotesi.
aren n| E l'ipotesi era che non avrebbe più dormito.
vera n| Smentita. Stanotte ho dormito quattro ore.
nives s| Quattro?
vera n| Una pietra mi ha detto di spegnere la candela. Era preoccupata. Mi è sembrato scortese insistere.`]);
M('mStorta', 'Undici monete e un cavallo', ['oreste'], 'leandroScelta', 'cap4', [
  `oreste n| Quel giorno, sotto l'albero, vi siete seduti tutti. Nessuno ha detto una parola.
aren n| C'era quella barzelletta.
oreste r| Del vescovo! Quarant'anni che la sbaglia nello stesso punto!
| Ride e tossisce, e ride perché tossisce.
oreste f| Sapete perché la racconta così lunga? Perché così la gente resta seduta.`,
  `| Goran passa accanto al fuoco e lascia cadere una lastrina di pietra sulle ginocchia di Oreste. C'è inciso un nome. È storto di due dita.
oreste s| ...
goran n| La prova. L'altra è più grande.
oreste f| È orrenda! È pendente! Si arrabbierebbe come un gallo!
| La infila sotto la corazza, dalla parte sinistra.
oreste t| Grazie, mastro.`,
  `oreste n| Voi vi siete presentato. A un albero. Con il cognome.
aren n| Mi sembrava il minimo.
oreste n| Quarant'anni, e la gente mi diceva: poveretto, parla con un amico che non c'è. Voi gli avete detto «piacere».
| Raschia il fondo della scodella. Ci sono delle verdure, spinte tutte da una parte.
aren g| Non le mangia.
oreste a| Quello spione.`]);
M('mNome', 'Una faccia fra tante', ['corvo'], 'corvoNome', 'cap4', [
  `corvo n| Stamattina qualcuno mi ha chiamato con quel nome.
aren n| Tobia? Io no. Giuro.
corvo n| Lo so. Sono stato io. Davanti all'acqua, per vedere se si girava qualcuno.
aren n| E si è girato?
| Corvo ci pensa. È una cosa seria.
corvo f| Con un po' di ritardo.`,
  `| Corvo ha la maschera storta. Si vede un occhio, e mezzo sorriso.
aren n| Ti è scivolata.
corvo n| No. L'ho messa come quel giorno. Mi avete detto: noi sappiamo chi sei.
corvo n| In undici anni ho avuto quattro nomi e tre paghe. Mai una frase così corta.
aren n| Quindi la tieni storta?
corvo f| Solo qui. Fuori sono un professionista.`,
  `corvo n| Devo presentarvi il mio primo rapporto da dipendente dell'isola.
| È un foglio solo. C'è scritto: «Oggi nessuno ha sparato. La zuppa era di fagioli.»
aren n| È breve.
corvo n| È il più lungo periodo di pace che abbia mai documentato. Volevo gustarmelo.
brando n| Ma i fagioli erano duecentosei?
corvo s| ...Li ha contati anche lei?`]);
M('mLanterne', 'Il conto delle pietre', ['ottavia'], 'luci', 'fine4', {
  spegni: `ottavia n| Undici luci. La notte che le avete spente ho fatto il calcolo: con meno nove, statisticamente, perdevamo tre persone.
aren t| E non me l'hai detto?
ottavia n| Stavo per farlo. Poi si sono messi tutti a dormire nella stessa stanza. Non avevo previsto la stanza.
| Cancella un numero dal foglio. Lo cancella bene.
ottavia f| Zero. Ho dovuto aggiungere una voce al metodo. L'ho chiamata «come i lupi».`,
  usa: `| Ottavia sfoglia un registro grosso, che non è il suo. È quello delle lanterne.
ottavia n| «Agnese, lavandaia.» «Uno che non ricorda il nome, ma sa fare le reti.» Ogni sera, prima di accenderle, qualcuno chiede. E qualcuno scrive.
aren t| Non è giusto lo stesso.
ottavia n| No. Ma è la prima volta che vedo un esercito di duecento anime dove nessuno è un numero.
ottavia n| Fino a primavera, avevi detto. L'ho scritto in copertina. Così qualcuno te lo ricorda.` });
M('mGiri', 'Due giri', ['ilaria'], 'padreScelta', 'fine4', [
  `| Ilaria ha la sciarpa rossa al collo. La toglie. La piega. La rimette ad Aren, due giri, senza chiedere.
aren n| Te l'avevo data.
ilaria n| La tengo di notte. Di giorno serve a te: senza, non sai dove mettere le mani.
aren f| Me l'ha già detto qualcuno.
ilaria f| Celeste. Lo dice ogni volta. Ha sempre ragione, ed è insopportabile.`,
  `aren n| Ciao, Ilaria.
| Lei si ferma con la scodella a metà strada.
ilaria n| È la terza volta, oggi.
aren s| Le stai contando?
ilaria f| Io sì. Ne avevo un po' di arretrate.
| Beve. Ci mette molto, dietro la scodella.
ilaria t| Ciao, papà.`,
  `ilaria n| Avevi detto che non mi perdonavi Ponteluce.
aren n| È ancora così.
ilaria n| Bene.
| Non lo dice con amarezza. Lo dice come si controlla che una porta sia chiusa bene.
ilaria n| Se tu mi avessi perdonata subito, avrei pensato che non avevi capito. Così invece cammino con qualcuno che sa tutto, e cammina lo stesso.
aren n| Hai mangiato?
ilaria f| ...Quella è scorretta.`]);

M('mValzer', 'Tre fratture sospette', ['nives'], 'nivesBallo', 'cap2', {
  2: `| Nives si massaggia un piede, seduta su una cassa.
aren s| Ti sei fatta male?
nives n| Tu mi hai fatto male. Alla festa. Quando cambia il tempo lo sento ancora.
aren t| Mi dispiace.
nives f| Non scusarti. È l'unico dolore di quella notte che mi piace sentire.
| Batte il tacco per terra, piano. Uno, due, tre.
nives g| Al prossimo ballo porto gli stivali da neve.`,
  1: `nives n| «Domani chiediamo spiegazioni.» Te lo ricordi?
aren t| Sì.
nives t| Da allora non lo dico più, domani. Dico un giorno preciso. Martedì. Venerdì. Mi sembra che così sia più difficile portarmelo via.
aren n| E adesso che cosa dici?
| Lei ci pensa. Dall'altra parte del fuoco Brando canticchia un valzer, malissimo.
nives f| Adesso, Aren. Fammi posto.` });
M('mValico', 'Cinque respiri', ['brando'], 'valicoIlaria', 'cap3', [
  `brando n| «Torna con noi.» Su quel passo. Con quattromila uomini che guardavano.
aren t| Non ha funzionato.
brando n| Ragazzo, la capitana a una domanda risponde prima che tu abbia finito di farla. Quella volta ci ha messo cinque respiri. Li ho contati.
aren s| Perché?
brando t| Perché io ero ancora arrabbiato, e contare aiuta.
brando f| Cinque respiri non sono un no.`,
  `aren n| Le ho chiesto la verità. Ha risposto che l'ultima volta le avevo creduto.
brando n| Ci ho pensato tutto l'inverno, a quella frase.
aren n| E che cosa vuol dire?
brando n| Non lo so. Però so com'è fatta una che mente per farti male. Non ti guarda le mani per vedere se hai i guanti.
| Attizza il fuoco.
brando t| Lei te le ha guardate.`,
  `brando n| Al valico non le hai detto niente. Neanche una parola.
aren n| Non me ne veniva una giusta.
brando n| Io avevo quarantun nomi in gola. Li aveva già detti lei, tutti.
| Restano zitti tutti e due. Dura parecchio, e non pesa.
brando f| Ecco. Così. Te l'ha insegnato qualcuno, a stare zitto bene.
aren n| Lei dice che non è stata lei.
brando g| Allora sono stato io.`]);
M('mTrave', 'Visto da sopra', ['corvo'], 'corvoScelta', 'fine4', [
  `aren n| Ti avevo chiesto da che parte stai.
corvo n| E io avevo risposto: sopra.
| È seduto per terra, accanto al fuoco, con la schiena contro una cassa. Qualcuno gli ha messo una coperta sulle ginocchia. Non l'ha tolta.
aren g| Adesso non sei sopra.
corvo s| ...
corvo n| È una posizione provvisoria.
| Lo dice ogni sera.`,
  `corvo n| Mi avevate chiesto quanto vi costavo. Ho rifatto il conto.
aren n| Una zuppa.
corvo n| Trentaquattro zuppe. Una coperta. Tre partite a carte perse apposta da Brando, che crede di non farsi notare.
aren s| Siamo in debito noi?
| Corvo sposta le carte che ha in mano. Una ha un angolo piegato.
corvo f| No. È questo che non torna. Di solito, a questo punto, qualcuno mi chiede qualcosa in cambio.`,
  `corvo n| Una volta mi avete chiesto perché la maschera.
aren n| Hai detto che senza, la gente ti parla. Con, ti racconta.
corvo n| Devo correggere il rapporto. Ieri Nives mi ha raccontato un'ora di cose sue. Io la maschera l'avevo in mano, la stavo pulendo.
aren f| E tu che cosa hai fatto?
corvo n| Ho continuato a pulirla. Finché non ha finito.
corvo f| Era pulita da un pezzo.`]);

// ---------------------------------------------------------------- Le voci lungo la strada
const fatto = id => S.flags['i_' + id] === 2, prima = c => !F(c);
export const VOCI = [
  { id: 'v43', chi: 'nives', map: 'ponteluce', se: () => F('villaggioVisto') && !S.flags.i_visite && prima('sera') && prima('cap2') && (!F('minieraOk') || F('teo')), t: 'L\'oste, sulla porta, gira la testa da una parte sola. Mi piacerebbe dargli un\'occhiata.' },
  { id: 'v44', chi: 'nives', map: 'rovine', se: () => fatto('visite') && prima('ione'), t: 'Berto adesso sarà a casa. Chissà se gliel\'ha già detto.' },
  { id: 'v1', chi: 'nives', map: 'miniera', se: () => fatto('gatto'), t: 'Se c\'è un altro gatto, stavolta ci parli tu.' },
  { id: 'v2', chi: 'brando', map: 'ponteluce', se: () => fatto('pesi') && prima('fuoco'), t: 'Da quando la pesa è a posto, qui mi danno sempre due uova in più. Non chiedo.' },
  { id: 'v3', chi: 'zaira', map: 'ponteluce', se: () => F('zairaFine') && prima('fuoco'), t: 'Sai che è la prima città dove entro dalla porta?' },
  { id: 'v4', chi: 'nives', map: 'rocca', se: () => F('cap2') && F('salvata') === 'celeste' && prima('cap3'), t: 'Quella notte hai scelto una casa. Io lo so che pensi all\'altra.' },
  { id: 'v5', chi: 'nives', map: 'rocca', se: () => F('cap2') && F('salvata') === 'minatori' && prima('cap3'), t: 'I minatori tossiscono ancora. Tossiscono, però.' },
  { id: 'v6', chi: 'brando', map: 'varco', se: () => F('goranScelta') !== undefined, t: 'Undici anni a fare un giro largo per non passare di qui. Era più corta la strada dritta.' },
  { id: 'v7', chi: 'runa', map: 'brina', se: () => F('trappole') !== undefined, t: 'Grigio cammina in mezzo al sentiero. Prima, qui, camminava solo di lato.' },
  { id: 'v8', chi: 'goran', map: 'varco', se: () => F('goranScelta') !== undefined, t: 'Ventisei. Buongiorno.' },
  { id: 'v9', chi: 'fosco', map: 'portoventa', se: () => F('evasione'), t: 'Se vedete un esattore, ditemelo con calma. Sto tenendo in mano le uova.' },
  { id: 'v10', chi: 'brando', map: 'portoventa', se: () => fatto('fischio'), t: 'Senti? Stanno fischiando la pasta. Adesso ho fame io.' },
  { id: 'v11', chi: 'zaira', map: 'portoventa', se: () => fatto('pegni') && F('r_fuori'), t: 'Sul registro c\'è scritto «evaporate». È il furto più bello che non ho fatto io.' },
  { id: 'v12', chi: 'nives', map: 'portoventa', se: () => fatto('pegni') && !F('r_fuori'), t: 'Il rio è ancora tutto annodato. Mai visto un custode lavorare così bene per non farsi trovare.' },
  { id: 'v13', chi: 'kasimir', map: 'vostrad', se: () => F('fine3'), t: 'Da bambino contavo le ciminiere per addormentarmi. Oggi ne fumano due di meno.' },
  { id: 'v14', chi: 'selene', map: 'vostrad', se: () => F('seleneScelta') !== undefined, t: 'Tre persone mi hanno salutata per nome. Dovrei indagare.' },
  { id: 'v15', chi: 'latta', map: 'vostrad', se: () => fatto('pacco'), t: 'RILEVATO CARILLON. ANZI, NO: MEZZO. L\'ALTRA METÀ È AD ALTARIVA.' },
  { id: 'v16', chi: 'amalia', map: 'altariva', se: () => F('amaliaScelta') !== undefined, t: 'Il mio ritratto l\'hanno appeso storto. Finalmente mi somiglia.' },
  { id: 'v17', chi: 'nives', map: 'altariva', se: () => fatto('fiori'), t: 'Il soldato ha smesso di starnutire. Diagnosi confermata.' },
  { id: 'v18', chi: 'milo', map: 'circo', se: () => F('melaScelta') !== undefined, t: 'Qui c\'erano due sbarre. Io ne vedevo due. È la cosa più vera che c\'era.' },
  { id: 'v19', chi: 'saya', map: 'rocca', se: () => F('fine3') && F('junScelta') !== undefined, t: 'Stamattina il maestro ha spazzato tre volte lo stesso gradino. È venuto benissimo.' },
  { id: 'v20', chi: 'dragan', map: 'brina', se: () => F('draganScelta') !== undefined, t: 'Quel buco fra gli alberi l\'ho fatto io. Con una nave. Va raccontato meglio.' },
  { id: 'v21', chi: 'oreste', map: 'bivio', se: () => F('oresteScelta') !== undefined, t: 'Il guanto è ancora sulla tomba. Vuol dire che è educato: aspetta che torni io.' },
  { id: 'v22', chi: 'brando', map: 'bivio', se: () => fatto('atto'), t: 'Due tazze sul pozzo. Una rossa e una blu. Litigano ancora, ma da seduti.' },
  { id: 'v23', chi: 'nives', map: 'bivio', se: () => fatto('gregge'), t: 'La Badessa mi ha guardata. Mi sento come quando ho sbagliato l\'esame di anatomia.' },
  { id: 'v24', chi: 'vera', map: 'studio', se: () => fatto('conta'), t: 'I cassetti dal novecento in su stanno zitti. Ascoltano chi vince.' },
  { id: 'v25', chi: 'vera', map: 'lume', se: () => F('fine4'), t: 'Trent\'anni quassù. Non mi ero mai accorta che si vedessero le case.' },
  { id: 'v26', chi: 'corvo', map: 'vetraia', se: () => F('corvoNome') !== undefined, t: 'La strada giusta è a destra. È strano dirlo e basta.' },
  { id: 'v27', chi: 'latta', map: 'rocca', se: () => F('luci') === 'spegni', t: 'LUCI ACCESE: UNDICI. TUTTE VOLONTARIE. HO CHIESTO.' },
  { id: 'v28', chi: 'latta', map: 'rocca', se: () => F('luci') === 'usa' && F('fine4'), t: 'OGNI SERA CHIEDO IL NOME A UNA. STASERA TOCCA ALLA TERZA A SINISTRA.' },
  { id: 'v29', chi: 'ottavia', map: 'rocca', se: () => F('aperta') === true && F('fine2') && prima('cap4'), t: 'La luce si vede da due valli. Ho smesso di considerarlo un difetto.' },
  { id: 'v30', chi: 'ottavia', map: 'rocca', se: () => F('aperta') === false && F('fine2') && prima('cap4'), t: 'Nessuna luce, nessun inseguitore. Però stanotte ho lasciato una candela alla finestra. Piccola.' },
  { id: 'v31', chi: 'ilaria', map: 'rocca', se: () => F('ilaria5'), t: 'Una bambina mi ha chiesto se resto a cena. Non avevo una risposta pronta.' },
  { id: 'v32', chi: 'nives', map: 'ponteB', se: () => F('ilaria5Scelta') === 2, t: 'Il foglio ce l\'ha lei. Mi sento la tasca vuota. Non so se è un bene.' },
  { id: 'v33', chi: 'celeste', map: 'ponteB', se: () => 1, t: 'Terza casa dopo il ponte. Non la vedo, ma lei vede me.' },
  { id: 'v34', chi: 'zaira', map: 'ponteB', se: () => F('zairaFine'), t: 'Da quella finestra, là, una volta, ho rubato un pane. Me lo avevano lasciato apposta.' },
  { id: 'v35', chi: 'brando', map: 'ponteB', se: () => F('biscotti') === 1, t: 'Celeste ha ancora la scatola dei biscotti. È vuota. Dice che è piena.' },
  { id: 'v36', chi: 'milo', map: 'ponteB', se: () => F('fratelloScelta') !== undefined, t: 'Mela dice che questo posto le piace. Dice che qui è normale essere un po\' trasparenti.' },
];
export const vocePronta = m => VOCI.find(v => v.map === m && !(S.voci || []).includes(v.id) && S.party.includes(v.chi) && v.se());
