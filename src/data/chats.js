// Dialoghi facoltativi tra compagni, ai cristalli di riposo. Ognuno rafforza il legame della combo indicata.
// who: chi deve essere nel gruppo reclutato; if: quando è disponibile; bond: combo che migliora
import { S } from '../state.js';
const F = k => !!S.flags[k], cap1 = () => !F('sera') && !F('fine');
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
];
// Conversazioni ancora da ascoltare in questo momento
export const chatsNow = () => CHATS.filter(c => !(S.chat ||= {})[c.id] && c.who.every(id => S.roster[id]) && c.if());
