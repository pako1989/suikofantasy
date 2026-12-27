// Dialoghi facoltativi tra compagni, ai cristalli di riposo. Ognuno rafforza il legame della combo indicata.
// who: chi deve essere nel gruppo reclutato; if: quando è disponibile; bond: combo che migliora
import { S } from '../state.js';
const F = k => !!S.flags[k], cap1 = () => !F('sera') && !F('fine'), cap2 = k => () => F('cap2') && (!k || F(k));
export const CHATS = [
  { id: 'sciarpa', t: 'Nives e la sciarpa', who: ['nives'], bond: 'rugiada', if: () => cap1() && F('partenza'), txt: `nives n| Fammi vedere la sciarpa. Si sta scucendo.
aren n| Ha quindici anni. Avrà diritto a scucirsi.
nives n| Ago.
aren g| Ti porti un ago per cucire ferite e lo usi sulla lana?
nives n| È lo stesso punto. Cambia solo chi si lamenta.
| Lavora in silenzio, a testa bassa. Il filo che usa è blu, l'unico che ha.
aren n| Si vedrà la riparazione.
nives f| Certo che si vede. Così la prossima volta che fai lo scemo ti ricordi chi ti ha ricucito.` },
  { id: 'medico', t: 'Perché medica?', who: ['nives'], bond: 'rugiada', if: () => cap1() && F('brando'), txt: `aren n| Tu tiravi meglio di tutti, all'addestramento. Potevi stare in prima linea.
nives n| Ci sono stata. Una volta. Avevamo sedici anni, tu eri a letto con la febbre.
aren s| Il convoglio del nord? Mi hai detto che non era successo niente.
nives t| Ho colpito un ragazzo a una gamba. Un colpo perfetto. Poi mi sono messa a correre verso di lui con le bende.
nives n| Il sergente mi gridava di tornare indietro. Io premevo sulla ferita che avevo fatto io.
aren n| È sopravvissuto?
nives n| Zoppica. Mi ha scritto due volte. La seconda per invitarmi al suo matrimonio.
nives f| Holt mi ha fatto cambiare reparto il giorno dopo. Ha detto: «Hai già scelto, Kosel. L'ho visto dalla direzione in cui correvi.»` },
  { id: 'mestoli', t: 'I mestoli di Brando', who: ['brando', 'nives'], bond: 'urto', if: () => cap1() && F('brando'), txt: `nives n| Brando. Perché hai cinque mestoli e un solo paio di calzini?
brando n| Questa è Agnese. Per i brodi. Questa è Rosa, per le salse. Il piccolo è Tommaso, ed è un incompreso.
nives s| Hai dato un nome ai mestoli.
brando n| Tu non dai un nome ai bisturi?
| Nives apre la bocca, la richiude, e sposta la valigetta dietro la schiena.
brando g| Come si chiamano?
nives n| ...Uno. Solo uno. Si chiama Pazienza.
brando r| Ah! E lo perdi spesso?` },
  { id: 'martello', t: 'Il peso del martello', who: ['brando'], bond: 'maglio', if: () => cap1() && F('villaggioVisto'), txt: `aren n| Posso provare ad alzarlo?
brando n| Il martello? Prego. Piega le ginocchia.
| Aren piega le ginocchia. Poi la schiena. Poi l'orgoglio.
aren s| Ma come fai a... è attaccato al terreno!
brando f| No. Sei tu che provi a sollevarlo tutto insieme. Lui non vuole essere sollevato. Vuole andare da qualche parte. Tu gli dici solo dove.
aren n| Vale anche per le persone?
brando n| Vale soprattutto per quelle grosse e testarde.
brando t| Il difficile non è farlo partire, ragazzo. È decidere di non farlo arrivare. A me è riuscito una volta sola.` },
  { id: 'dita', t: 'Mani di medico, mani di ladra', who: ['zaira', 'nives'], bond: null, if: cap1, txt: `zaira n| Belle mani, dottoressa. Ferme. Saresti una borseggiatrice magnifica.
nives n| E tu avresti dovuto fare la chirurga.
zaira g| Ci ho pensato. Poi ho scoperto che ai chirurghi chiedono dove hanno studiato.
nives n| Quel taglio sul palmo è infetto da almeno tre giorni.
zaira n| Quale taglio?
nives n| Quello che nascondi dando sempre la mano sinistra. Siediti.
zaira s| ...Di solito sono io quella che nota le cose.
nives n| Lo so. Fa male?
zaira n| No.
nives n| Bugia. Bene. Se fa male, si può ancora curare.` },
  { id: 'regolatre', t: 'La regola numero tre', who: ['zaira'], bond: 'gemelle', if: cap1, txt: `aren n| Regola uno: mai rubare a chi ha meno di te. Regola due: i debiti si pagano. La tre?
zaira g| La tre te la dico quando te la meriti.
aren n| Ti ho difesa da quattro creditori.
zaira n| Era la numero due.
aren n| Ti ho lasciato l'ultima fetta di pane.
zaira n| ...Me l'hai lasciata?
aren n| Pensavi di averla rubata?
| Zaira guarda il pane che ha in mano. Ci pensa un po'. Poi lo spezza a metà.
zaira n| La tre è: non affezionarti a chi divide il pane in parti uguali.
zaira f| Per questo faccio sempre io le parti. Tieni.` },
  { id: 'colleghi', t: 'Conti in sospeso', who: ['zaira', 'brando'], bond: null, if: cap1, txt: `zaira n| Quanto devi in tutto, omone?
brando n| Undicimila e quattrocento. Corona più, corona meno.
zaira s| Undicimila?! Ma cosa hai comprato, un campanile?
brando n| Ventisei famiglie. Quattrocentoquaranta a testa, ogni anno.
| Zaira smette di giocare con la moneta.
zaira n| Quei banditi nel bosco... non ti cercavano per il gioco.
brando n| Avevo chiesto un prestito per essere puntuale. Cattiva idea. Però puntuale.
zaira n| Sai che potrei insegnarti almeno nove modi di non pagare?
brando f| Ne conosco dieci. Il decimo è morire, e non mi fido di chi mi farebbe la spesa.` },
  { id: 'bentornato', t: 'Bentornato, Aren', who: ['latta'], bond: null, if: cap1, txt: `aren n| Latta. Perché mi hai detto «bentornato»?
latta n| PERCHÉ ERI ASSENTE. ORA SEI PRESENTE.
aren n| Ma non ci siamo mai incontrati.
latta n| CORRETTO.
teo n| È inutile, ci ho provato anch'io. Tutte e due le risposte gli risultano vere.
aren n| Può una macchina ricordare una cosa che non è successa?
teo n| Una macchina no. Un errore di calibrazione sì. È un errore di calibrazione.
latta t| TEO. QUANDO DICI UNA COSA TRE VOLTE, IL TUO BATTITO AUMENTA.
teo s| L'ho detta due!
latta n| LA TERZA STAVA ARRIVANDO.` },
  { id: 'menulatta', t: 'Il menù di Latta', who: ['latta', 'brando'], bond: 'cannone', if: cap1, txt: `brando n| E il ragazzo di ferro cosa mangia?
teo n| Non mangia, Brando. È un automa.
latta n| VORREI UNA PORZIONE.
teo s| Latta, non hai uno stomaco!
latta n| HO UNO SPORTELLO.
| Brando riempie una scodella, la appoggia con cura dentro lo sportello e lo richiude.
latta f| TEMPERATURA INTERNA: PIÙ ALTA. VALUTAZIONE: CENA.
brando r| Finalmente uno che capisce la cucina!
teo n| Dovrò smontare tutto per pulirlo.
latta n| DOMANI. STASERA È CENA.` },
  { id: 'febbre', t: 'Una visita di controllo', who: ['latta', 'nives'], bond: null, if: cap1, txt: `nives n| Teo. Quando hai dormito l'ultima volta?
teo n| Tecnicamente chiudere gli occhi per ricaricare le idee...
latta n| CINQUANTUNO ORE.
teo a| Traditore!
nives n| Lingua. Bene. Occhi. Male. Adesso ti sdrai lì.
teo n| Non posso! Se mi addormento e lui si spegne di nuovo...
| Nives non risponde subito. Si siede accanto all'automa e gli prende un polso di ferro tra le dita, come farebbe con chiunque.
nives n| Polso regolare. Resto io di guardia. Se cambia qualcosa ti sveglio.
latta n| IL MIO POLSO NON ESISTE.
nives n| Zitto. Sto lavorando.` },
  // --- capitolo 2 ---
  { id: 'pietra', t: 'Quello che dice la pietra', who: ['nives'], bond: 'rugiada', if: cap2(), txt: `nives n| Ho cercato di copiare la tua firma. Per vedere se si può falsificare.
aren n| E allora?
nives n| Ventidue tentativi. Viene sempre troppo leggibile.
aren g| Lo prendo come un complimento.
nives n| Aren. Se un giorno diventi quello che ha scritto quella frase, me ne accorgo?
| È la prima volta che le sente la voce così piccola.
aren n| Tu ti accorgi quando ho la febbre prima che ce l'abbia io.
nives f| È vero. Allora siamo a posto. Dammi la mano, che controllo il polso.
aren n| Ma sto bene.
nives n| Lo so.` },
  { id: 'odori', t: 'Che odore ha', who: ['runa', 'nives'], bond: null, if: cap2(), txt: `nives n| Quindi tu riconosci le malattie dall'odore.
runa n| La febbre sa di ferro. La paura sa di latte andato. Il cuore stanco sa di foglie.
nives s| Io ci ho messo sei anni di studio per arrivare a metà di questa lista.
runa n| Tu li curi, però. Io so solo che stanno male. È peggio.
| Nives tira fuori un quaderno e una matita.
nives n| Ricomincia dalla febbre. Lentamente.
runa f| Tu sai di sapone e di gente che si è svegliata.
nives f| ...Questo non lo scrivo. Ma grazie.` },
  { id: 'pulce', t: 'Il fratello maggiore', who: ['runa'], bond: 'branco', if: cap2(), txt: `aren n| Perché dici che Grigio è il maggiore? Avrà sei anni.
runa n| Quando mi hanno lasciata nel bosco lui c'era già.
| Lo dice come si dice che ore sono.
runa n| Era piccolo così. Io ero più piccola. Mi ha dormito sopra per tutto l'inverno, così non diventavo neve.
aren n| Io sono stato trovato davanti a un forte. Con addosso una sciarpa troppo grande.
runa n| Chi ti ha dormito sopra?
| Aren si tocca la sciarpa. Pensa a due mani fredde che sistemano un nodo.
aren t| ...Una persona che adesso non so più chi è.
runa n| Però non sei diventato neve.` },
  { id: 'temprare', t: 'Il ferro e il manico', who: ['goran', 'brando'], bond: 'doppiomaglio', if: cap2(), txt: `goran n| Il tuo martello è sbilanciato.
brando n| Lo so. Da undici anni.
goran n| Lo sistemo.
brando n| No. Lascialo così. Quando pesa male, mi ricordo.
| Goran prende il martello, lo gira, lo soppesa. Poi incide una linea sottile sul manico, con la punta di un chiodo.
goran n| Ricordarsi va bene. Farsi male alla spalla no.
brando s| Che linea è?
goran n| Impugna lì. Pesa uguale. Fa meno male.
| Brando prova. Resta in silenzio per un pezzo.
brando t| ...Vale solo per il martello?
goran n| Prova.` },
  { id: 'ricetta', t: 'Una questione di rosmarino', who: ['fosco', 'brando'], bond: null, if: cap2('evasione'), txt: `fosco n| Lei mette l'aglio in camicia.
brando n| Certo che lo metto in camicia. Non sono un barbaro.
fosco c| La tolgo sempre, io. L'aglio deve avere il coraggio delle proprie azioni.
brando a| Il coraggio! Così brucia!
fosco n| Se lo si abbandona. Io non abbandono mai l'aglio.
| Discutono per un'ora. Nessuno dei due alza la voce. Alla fine c'è una pentola sola e due uomini che si asciugano gli occhi.
aren n| State piangendo?
brando n| Cipolla.
fosco n| Cipolla.
| Non c'è nessuna cipolla.` },
  { id: 'lame', t: 'Mestieri di prima', who: ['fosco', 'zaira'], bond: 'cenabuio', if: cap2('evasione'), txt: `zaira n| Fai girare il coltello come uno che conosco. Conoscevo.
fosco n| La Scuola di Vetro, terzo piano, finestra che non chiudeva.
zaira s| ...Tu sei il Sarto. Dicevano che eri morto.
fosco n| Lo speravo. Poi ho assaggiato una pesca, a settembre, sul davanzale di un uomo che dovevo uccidere. Era una pesca meravigliosa.
zaira n| E lui?
fosco f| Gli ho chiesto dove l'avesse comprata.
| Zaira ride. Poi smette.
zaira n| Io da lì me ne sono andata a undici anni. Dalla finestra che non chiudeva.
fosco t| Lo so. Ero io che la lasciavo aperta.` },
  { id: 'undici', t: 'Undici mosse avanti', who: ['ottavia'], bond: 'gambetto', if: cap2('evasione'), txt: `ottavia n| Mossa tua.
aren n| Non sto giocando.
ottavia n| Certo che stai giocando. Hai spostato la tazza a sinistra per vedere la porta. Dormi con la schiena al muro. Tu ti aspetti un attacco, e viene da dentro.
aren t| ...È complicato.
ottavia n| È una pietra che dice di non fidarsi di te. Me l'ha raccontato Holt, poi Nives, poi Holt un'altra volta.
ottavia n| Vuoi il mio parere professionale? Chi vuole tradirti non lascia un biglietto. Chi lascia un biglietto sta chiedendo aiuto.
aren s| A chi?
ottavia n| A te, idiota. Mossa tua.` },
  { id: 'protocollo', t: 'Manuale di guerra, capitolo sette', who: ['ottavia', 'kasimir'], bond: 'falange', if: cap2('evasione'), txt: `kasimir n| Perdonate. Voi siete la Rell del «Trattato sulle ritirate»?
ottavia n| Purtroppo.
kasimir s| L'ho studiato in accademia! Lo so a memoria! «Ritirarsi è avanzare verso i vivi.»
ottavia n| L'ho scritto a ventitré anni, ubriaca, per vincere una scommessa.
| Kasimir accusa il colpo con grande compostezza.
kasimir n| ...Ha salvato la mia compagnia a Passo Lungo. Centoventi persone.
| Questa volta è Ottavia a non trovare una risposta pronta. Le succede forse una volta l'anno.
ottavia t| Centoventi?
kasimir n| Potrei elencarvele.
ottavia n| ...Sì. Per favore.` },
  { id: 'sportello', t: 'Viti di ricambio', who: ['goran', 'latta'], bond: 'ricambi', if: cap2(), txt: `goran n| Questa piastra chi l'ha battuta?
teo n| Io! Cioè, la prima volta era storta. Anche la seconda.
goran n| E la terza?
teo n| La terza è quella.
| Goran passa il pollice sul bordo. Annuisce una volta. Teo smette di respirare.
goran n| Onesta.
latta n| TRADUZIONE: COMPLIMENTO. TEO, RESPIRA.
teo r| L'hai sentito?! Ha detto «onesta»!
goran n| Lo sportello, però, cigola.
latta n| È VOLUTO. COSÌ TEO SA DOVE SONO, DI NOTTE.
| Goran rimette via l'olio senza dire niente.` },
  { id: 'freddo', t: 'Neve di un altro anno', who: ['ione', 'runa'], bond: 'disgelo', if: cap2(), txt: `ione n| Hai detto che non odoro di niente.
runa n| È vero.
ione t| Fa paura?
runa n| No. La neve appena caduta non odora di niente. È solo che non ha ancora toccato nessuno.
| Ione guarda le sue mani. Poi, piano, ne appoggia una sulla testa di Grigio. Il lupo chiude gli occhi.
runa f| Ecco. Adesso sai un po' di lupo.
| Ione si annusa la manica. Ride. È un suono così raro che al campo si voltano tutti.` },
  { id: 'tacche', t: 'I conti di Celeste', who: ['celeste', 'ione'], bond: 'meridiana', if: cap2('fine2'), txt: `celeste n| Vieni qui, bambina. Tu e io siamo le sole a ricordarci delle altre volte.
ione t| Lei ricorda tutto?
celeste n| No, cara. Io contavo solo i passi. Tu invece hai tenuto le facce. È molto peggio.
ione c| Perché non l'ha detto a lui?
celeste n| E tu?
| La cascata riempie il silenzio per tutte e due.
celeste f| Ecco. Allora stiamo zitte insieme. In due pesa meno.` },
  { id: 'capoholt', t: 'La lettera di Kasimir', who: ['kasimir'], bond: 'croce', if: cap2(), txt: `aren n| Un'altra lettera a tua sorella?
kasimir n| La diciannovesima. Le racconto cose innocue. Il tempo, il cibo, le galline.
aren n| E perché non le spedisci?
kasimir n| Perché se arriva una lettera, arriva anche chi la legge prima di lei.
| Piega il foglio in quattro, con gli angoli perfetti.
kasimir n| Quando tutto sarà finito gliele porterò di persona. Un pacco di lettere noiosissime. Voglio vederla sbadigliare.
aren f| È un buon piano.
kasimir f| È l'unico che non ho scritto in codice.` },
];
// Conversazioni ancora da ascoltare in questo momento
// Le storie a parte (S.storia) hanno le loro conversazioni
// Al falò se ne propongono quattro alla volta: per prima un'intesa nata combattendo, poi un ricordo, poi le altre in ordine
export const alFalo = () => { const L = chatsNow(), a = L.find(c => c.legame), b = L.find(c => c.k); return [...new Set([a, b, ...L].filter(Boolean))].slice(0, 4); };
export const chatsNow = () => CHATS.filter(c => c.storia === S.storia && !(S.chat ||= {})[c.id] && c.who.every(id => S.roster[id]) && c.if());
