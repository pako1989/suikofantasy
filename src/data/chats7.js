// Altre conversazioni al falò, per chi nella storia principale parla di meno. ATTENZIONE: contiene la trama. Stesso formato di chats6.js, stessa prova (test/incontri.cjs).
import { S } from '../state.js';
import { CHATS } from './chats.js';
const F = k => !!S.flags[k], dopo = k => () => F(k);
export const INCONTRI2 = [
  { id: 'jTurno', t: 'Turno di guardia', who: ['runa', 'kasimir'], if: dopo('cap2'), txt: `| Mezzanotte. Kasimir fa la guardia, dritto come un palo. Grigio gli si siede accanto, dritto come un lupo.
runa n| Grigio chiede perché stai in piedi.
kasimir n| Riferite che lo prevede il regolamento.
runa n| Dice che così ti vedono tutti.
kasimir s| È... un'osservazione corretta.
| Il lupo si sdraia, chiude gli occhi e lascia fuori un orecchio solo. L'orecchio gira piano, per conto suo.
runa n| Lui fa così. Dorme tutto tranne quello che serve.
kasimir n| E se sente qualcosa?
runa n| Si sveglia il resto.
| Kasimir apre il registro dei turni e scrive. Poi mostra la riga al lupo, che la annusa.
kasimir n| «Seconda guardia: Grigio. Grado: fratello maggiore.» Avete obiezioni?
runa f| Dice che adesso puoi dormire anche tu. Ha detto «puoi». È un ordine.` },
  { id: 'jRosso', t: 'Di che colore è', who: ['celeste', 'goran'], if: dopo('fine2'), txt: `| Celeste siede accanto all'incudine, dove l'aria scalda la faccia. Goran batte. Lei tiene il conto dei colpi.
celeste n| Hai smesso.
goran n| È pronto.
celeste n| Come lo sai?
goran n| Dal colore.
celeste f| E di che colore è?
goran n| Rosso.
| Celeste aspetta. È bravissima ad aspettare.
goran n| Rosso... chiaro. Come una finestra, quando torni a casa tardi e non sei ancora arrivato. Poi si scurisce. Allora devi sbrigarti.
| Il martello resta a mezz'aria. Goran sembra il più sorpreso di tutti.
celeste n| Ventuno.
goran n| Colpi?
celeste f| Parole, caro. Tutte in una volta. Non le raccolgo, le lascio lì: magari ti servono ancora.
| Il ferro ormai è grigio. Goran lo rimette nel fuoco. Per la prima volta in vita sua, non gli sembra di aver perso tempo.` },
  { id: 'jTestimone', t: 'Una confessione', who: ['latta', 'selene'], if: dopo('fine3'), txt: `selene n| La mia penna è sparita alle otto e dieci. Tu registri tutto. Chi l'ha presa?
latta n| SONO STATO IO.
| Dietro l'automa, Teo smette di respirare. Dal taschino gli spunta qualcosa di nero, con il cappuccio d'argento.
selene n| Perché?
latta n| PER SCRIVERE.
selene n| Tu non scrivi.
latta n| VOLEVO COMINCIARE.
teo t| ...Mi serviva il pennino. Per il contatto della spalla. Quella che cigola a lui. Volevo rimetterla prima di...
selene n| Silenzio. Il testimone sta parlando.
| Selene guarda i due fari accesi. In tutta la carriera nessuno le ha mai mentito così male, né senza guadagnarci niente.
latta t| È LA MIA PRIMA BUGIA. NON SO DOVE ARCHIVIARLA.
selene n| La archivio io. «Confessione spontanea. Falsa. Motivo eccellente.»
| Tende la mano verso Teo. Poi ci ripensa, e la abbassa.
selene c| La penna la rivoglio domani. Con la spalla che funziona.` },
  { id: 'jAmmaccatura', t: 'Dove il ferro fa la gobba', who: ['celeste', 'latta'], if: dopo('cap3'), txt: `celeste n| Posso farti una faccia?
latta n| NE HO GIÀ UNA.
celeste f| Una per me. Con le mani.
| L'automa si abbassa. Le dita di Celeste trovano una vite, un bordo, una piccola conca.
celeste n| E questa?
latta n| CADUTO DA UNA SCALA. TEO DICEVA CHE LA SCALA ERA SOLIDA.
teo n| Era solida! Era corta!
celeste n| E quest'altra?
| Teo guarda da un'altra parte.
latta n| MARTELLO. GIORNO QUARANTA. NON FUNZIONAVO. TEO ERA MOLTO ARRABBIATO. POI HA PIANTO PER DUE ORE, APPOGGIATO LÌ.
teo t| La posso raddrizzare in un minuto. Gliel'ho detto mille volte.
latta n| RICHIESTA RESPINTA MILLE VOLTE. IL GIORNO QUARANTUNO SEI TORNATO.
| Celeste lascia il palmo sull'ammaccatura. Ci sta giusta la fronte di un bambino.
celeste f| Ecco. Adesso so che faccia hai.` },
  { id: 'jUlulato', t: 'Lezione di canto', who: ['runa', 'amalia'], if: dopo('fine3'), txt: `amalia n| Ho fatto la regina, la strega e il cadavere. Mi manca il lupo.
| Si schiarisce la voce, alza il mento alla luna e ulula. È un ululato magnifico, con un tremolo in fondo.
| Grigio inclina la testa. Poi guarda Runa.
runa n| Hai detto: «Ho perso una scarpa.»
amalia s| Una scarpa?
runa n| Però l'hai detto benissimo.
amalia d| Di nuovo. Mi corregga.
runa n| No. Non farlo bello. Pensa a qualcuno che è lontano, e chiamalo.
| Questa volta Amalia non alza il mento. Resta zitta a lungo, e quello che esce è corto, un po' rotto, e lei si copre subito la bocca.
| Dal bosco, dopo un po', rispondono in tre.
amalia s| Che cosa hanno detto?
runa f| «Qui.»
amalia t| E io? Che cosa avevo detto?
runa n| Quello che chiedono tutti. «C'è qualcuno?»` },
  { id: 'jGancio', t: 'Portata massima', who: ['milo', 'goran'], if: dopo('melaSalva'), txt: `milo n| Ci serve un gancio per il trapezio! Quello vecchio reggeva solo me!
goran n| Quanto pesate.
milo n| Io come un sacco di farina. Lei...
| Milo si volta. Mela si guarda i piedi.
mela s| Non lo so. Non ho mai pesato niente.
| Il fabbro va a prendere la bilancia del ferro, quella grande. Toglie la polvere dal piatto con la manica. Poi, visto che c'è, anche con un panno.
goran n| Sali.
| Mela sale. Il piatto scende. Lei resta con le braccia aperte, come in cima a un filo.
mela f| È sceso! Milo! È sceso per me!
goran n| Due incudini piccole e un martello.
mela r| Un martello! Hai sentito? Anche un martello!
| La sera dopo il gancio è pronto. È grosso il doppio di quello che serve.
milo n| Ma questo ne regge tre.
goran n| Sì.
| Mela tocca il ciondolo di Milo, dove il verde è più caldo. Nessuno dei tre dice che è troppo grosso.` },
  { id: 'jInchino', t: 'Prima o dopo', who: ['milo', 'amalia'], if: dopo('melaSalva'), txt: `milo n| Ma perché voi principesse vi inchinate all'inizio?
amalia n| È l'etichetta. Si entra, ci si inchina, e tutti ti guardano per vedere se sbagli.
mela n| Noi alla fine. Quando non si è rotto niente.
milo n| Prima non vale! Non hai ancora fatto nulla!
| Amalia apre la bocca per spiegare quattro secoli di cerimoniale. La richiude.
amalia t| Ventidue anni di inchini. Tutti prima.
mela d| Allora ti manca il numero. Che cosa sai fare?
amalia n| Lavare un piatto.
milo f| Vai!
| Amalia lava un piatto. Lo fa sul serio: davanti, dietro, il bordo. Lo alza alla luce del fuoco e non c'è una macchia. I gemelli trattengono il fiato.
mela n| Adesso.
| La principessa di Valmora posa il piatto e si inchina. Applaudono in due, ma da come si raddrizza sembrano molti di più.` },
  { id: 'jPresa', t: 'Quello che manca nel calcolo', who: ['latta', 'milo'], if: dopo('melaSalva'), txt: `teo n| Ho finito! Slancio, altezza, attrito dell'aria. Il triplo salto è matematicamente possibile.
latta n| CONFERMO. MARGINE DI ERRORE: UN PALMO.
milo r| Un palmo! Ma è tantissimo!
teo s| È pochissimo! Con un palmo in meno si cade!
mela n| Fammi vedere. Dove sono io?
| Teo scorre il foglio, su e giù. Ci sono frecce, numeri, un disegnino di Milo con i capelli dritti.
teo n| Tu non... il calcolo è per uno che salta.
mela n| E chi lo prende?
| Silenzio. Teo cancella. Riscrive. Aggiunge due braccia, molto lunghe, in cima al foglio.
teo n| Ma quanto si allungano?
mela f| Quanto serve.
teo a| Non è un numero!
latta n| CORREZIONE. È IL PALMO.` },
  { id: 'jNumerate', t: 'Chi tiene il conto', who: ['selene', 'vera'], if: dopo('cento'), txt: `| Selene ha chiesto di vedere il registro delle pietre. Vera glielo ha dato come si consegna un'arma.
vera t| Duecentodue. Quelle consumate sono in rosso. Può arrestarmi. Avrei preparato la borsa.
selene n| Che cosa c'è nella borsa?
vera n| Calze. Spaiate.
| Selene legge fino all'ultima riga. Data, peso, colore, quanto era durato il caldo.
selene n| Nel mio ufficio chi aveva qualcosa da nascondere non lo numerava. Scriveva «varie».
vera n| Io non sapevo che erano persone.
selene c| Io sì. Le mie avevano un nome e un cognome. Firmavo, e la porta si chiudeva. Le ho contate anch'io, ma dopo.
| Restano a guardare il fuoco. Nessuna delle due dice all'altra che non è colpa sua. Se ne accorgerebbero tutte e due.
selene n| Ha una penna nera?
vera n| Sempre.
selene n| Lasci una riga vuota sotto ogni numero. Se un giorno sapremo come si chiamavano, ci serve lo spazio.` },
  { id: 'jPosto', t: 'Come si lascia un posto', who: ['kasimir', 'oreste'], if: dopo('oreste'), txt: `kasimir n| Ser Oreste. Una domanda tecnica. Voi avete tenuto un posto per quarant'anni.
oreste n| Quarant'anni e un inverno.
kasimir n| E poi ve ne siete andato. Come si fa?
| Il cavaliere si liscia un baffo. Poi l'altro, per giustizia.
oreste n| Si piegano le coperte. Si dà l'acqua ai fiori. E si dice a chi resta dove si va.
kasimir t| Io una notte ho lasciato una lancia, un reggimento e un padre. Non ho avvisato nessuno.
oreste n| Avevate fretta?
kasimir n| Avevo paura di cambiare idea.
oreste f| Allora avvisateli adesso. Non è mai tardi per l'educazione.
| Kasimir si volta verso nord, dove non si vede niente. Batte i tacchi.
kasimir d| Tenente Vohl. Lascio il posto. Sono qui.
| Il nord non risponde. Oreste gli tocca il gomito e gli mostra una coperta, già piegata.
oreste n| Vedete? Metà del lavoro era fatta.` },
];
CHATS.push(...INCONTRI2);
