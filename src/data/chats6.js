// Conversazioni al falò fra compagni di capitoli diversi, che altrove non si parlano. ATTENZIONE: contiene la trama. Stesso formato di chats.js.
// Quasi sempre due modi opposti di fare la stessa cosa. Prova: test/incontri.cjs.
import { S } from '../state.js';
import { CHATS } from './chats.js';
const F = k => !!S.flags[k], dopo = k => () => F(k);
export const INCONTRI = [
  { id: 'iConti', t: 'Occhi chiusi', who: ['celeste', 'runa'], if: dopo('cap2'), txt: `celeste n| Io riconosco la gente dal passo.
runa n| Io dall'odore.
celeste f| Facciamo una prova. Chi arriva?
| Qualcuno attraversa il campo in punta di piedi.
celeste n| Leggero a destra, pesante a sinistra.
runa n| Sasso vecchio. E biscotti.
celeste n| Due.
runa n| Tre. Uno è in tasca.
aren s| ...Buonasera.
celeste f| Buonasera, caro. Brando li stava contando da stamattina.
| Aren mette una mano in tasca. È vuota. Dietro di lui Grigio guarda altrove, con molta dignità, e mastica.` },
  { id: 'iMorte', t: 'Terzo atto', who: ['amalia', 'brando'], if: dopo('cap3'), txt: `amalia n| Al terzo atto muoio. Mi dica se è credibile.
| Si porta una mano alla fronte, cerca la luce del fuoco, sospira e cade benissimo.
brando n| No.
amalia s| No? Ad Altariva piangevano per dieci minuti.
brando t| Nessuno cerca la luce. Cercano qualcuno.
| Amalia, da terra, non gli chiede quanti ne ha visti. Si rialza. Lo rifà. Questa volta cade male, senza grazia, e allunga una mano di lato, verso niente.
| Brando gliela prende prima di accorgersene.
| Il fuoco scoppietta. Nessuno dei due sa a chi tocca parlare.
amalia n| ...Questa la tengo.
brando n| La scena?
amalia f| Anche la mano. Ancora un momento.` },
  { id: 'iInchino', t: 'Dopo di lei', who: ['saya', 'kasimir'], if: dopo('cap3'), txt: `| Saya si inchina a Kasimir. Kasimir, che è educato, si inchina a Saya. Nessuno dei due si rialza per primo.
aren n| Da quanto state così?
kasimir n| Dal tè.
saya n| Scusi.
kasimir n| Si figuri. Dopo di lei.
saya n| Non potrei mai.
| Passa un po' di tempo. Una falena si posa sul cappello del tenente, valuta la situazione e riparte.
saya t| Il maestro si alzava sempre prima di me. Lo faceva apposta. Così io potevo smettere.
| Kasimir pensa a una casa con ventidue finestre, dove nessuno si è mai alzato per primo.
| Poi si raddrizza. La schiena scricchiola come una porta.
kasimir f| Riposo, signorina.
saya f| ...Grazie.` },
  { id: 'iFascicolo', t: 'Pagina novanta', who: ['selene', 'zaira'], if: dopo('cap3'), txt: `selene n| Ho un fascicolo su di lei.
zaira g| Uno solo? Adesso mi offendo.
selene n| Duecento pagine. «La sospettata entra dalle finestre.»
zaira n| Le porte cigolano, tesoro.
selene n| Manca la novanta.
| Zaira guarda il soffitto. Il soffitto è il cielo. Sospira, e da una manica tira fuori un foglio piegato piccolissimo.
zaira t| C'era un indirizzo. Una casa a Ponteluce, con quattro bambini. Non volevo che qualcuno andasse a chiedere da dove arrivava il pane.
selene n| Lo so. L'ho riletta spesso, prima che sparisse.
zaira s| E non l'hai mandata a nessuno?
selene n| Nell'indice ho scritto: «Pagina illeggibile.»
zaira n| Ma tu hai una calligrafia perfetta.
selene c| Infatti è stato molto imbarazzante.` },
  { id: 'iPresenti', t: 'Tutti presenti', who: ['celeste', 'selene'], if: dopo('cap3'), txt: `celeste n| Lei entra in una stanza come chi controlla se manca qualcuno.
selene n| È il mio mestiere.
celeste n| No. Il passo è più vecchio del mestiere.
| La penna di Selene si ferma a metà di una parola.
selene t| Mio fratello si nascondeva negli armadi. Quando in casa si alzava la voce. Io giravo le stanze e lo contavo.
celeste n| Uno.
selene n| Uno. Finché tornava il conto, si poteva dormire.
celeste n| E stasera?
| Selene alza gli occhi. Fa il giro del campo, coperta per coperta.
selene n| Tutti presenti.
celeste f| Compresa lei?
| Un silenzio. Poi la penna riprende. Sul registro, in fondo all'elenco, c'è una riga in più.` },
  { id: 'iOcchio', t: 'La mano sinistra', who: ['amalia', 'dragan'], if: dopo('cap3'), txt: `dragan r| ...e fu così che il duca, con il coltello del pesce, mi portò via l'occhio!
amalia n| Il duca non regge. Troppo profumo.
dragan s| Prego?
amalia n| L'aquila era meglio. L'aquila ha una ragione per farlo. E la partita a carte? Nessuno scommette un occhio con una coppia di sette.
dragan n| Era una coppia alta!
amalia n| Lei gesticola con tutte e due le mani, quando inventa. È bravissimo. Però ieri qualcuno ha nominato un paese con le luci accese, e la sinistra si è fermata.
| Dragan guarda la propria mano come si guarda un marinaio che ha parlato troppo.
dragan t| E che cosa si fa, in teatro, in questi casi?
amalia f| Si dà alla mano qualcosa da tenere.
| Gli mette in mano una tazza. È calda.
dragan f| ...Dunque. L'aquila.
amalia f| L'aquila. Da capo.` },
  { id: 'iBugia', t: 'Lezione di bugie', who: ['vera', 'corvo'], if: dopo('cap4'), txt: `vera d| Mi insegni a dire una bugia.
corvo n| Cominciamo con una facile. Dica: «Sto bene.»
vera n| Sto be... ho dormito due ore, ho freddo e il tè è nella scarpa.
corvo n| Ci ha messo tre parole a confessare. È un primato.
vera t| È un difetto documentato.
corvo n| Riprovi. Pensi a qualcuno a cui la verità darebbe un dispiacere.
| Vera ci pensa. Si sforza così tanto che le si appannano gli occhiali.
vera d| Sto bene!
corvo s| Eccellente. Quasi ci credevo.
vera s| Ma adesso è vero. Mi è passato il freddo. È una bugia rovinata?
| Corvo apre la bocca. In undici anni di mestiere, questa non gli era mai capitata.
vera n| E lei? Lei sta bene?
corvo n| Io sto sempre...
| Si ferma. Guarda il fuoco, la minestra, la scarpa che fuma.
corvo t| Ha rovinato anche la mia.` },
  { id: 'iScatola', t: 'Una scatola senza chiave', who: ['goran', 'vera'], if: dopo('cap4'), txt: `vera n| Lei parla pochissimo. Le pietre la trovano riposante.
goran n| Quali.
vera n| Tutte. Quella nella tasca destra chiede se può stare vicino all'incudine.
| Goran non ride. Goran sposta le tenaglie e fa posto.
| La sera dopo posa sul tavolo una scatola di ferro, grande come un pugno. Dentro ha messo un pezzo di coperta.
vera s| È per lei? Per la pietra?
goran n| Fa freddo, in tasca.
| Vera la gira da tutte le parti. Il coperchio si apre con un dito, senza un rumore. Il cardine è il più piccolo che lui abbia mai fatto.
vera n| Non c'è la serratura.
goran n| No.
vera n| L'ha dimenticata?
goran n| Se vuole uscire, esce.
| Vera chiude il coperchio. Lo riapre. Poi si soffia il naso con l'inventario.` },
  { id: 'iAttendibile', t: 'Fonte attendibile', who: ['fosco', 'corvo'], if: dopo('cap4'), txt: `corvo n| «Il veleno è lento.» «Il veleno è molto lento.» «Il veleno, oggi, riposa.»
| Fosco smette di affilare il coltello.
fosco n| Sono parole mie.
corvo n| Quattro mesi di rapporti. Passavano dalle mie mani, prima di arrivare a chi la pagava. Il mestiere del postino è sottovalutato.
fosco s| Dunque lei sapeva.
corvo n| Dal terzo. «La signora ha gradito il timo.» Un avvelenatore non scrive del timo.
fosco t| Bastava una sua parola.
corvo n| Infatti l'ho scritta. In fondo a ogni foglio. «Fonte attendibile.»
| Il cuoco posa il coltello. Va alla pentola. Torna con una scodella, piena fino all'orlo, senza versarne una goccia.
corvo n| E questa che cosa significa?
fosco f| Che ha fame, signore. Si vede da qui.` },
  { id: 'iCadere', t: 'Lezione di cadute', who: ['milo', 'oreste'], if: dopo('cap4'), txt: `oreste n| Settantun anni, e ogni volta che cado mi rialzo più tardi.
milo n| Perché cade male! Lei cerca di non cadere!
oreste s| È sbagliato?
mela n| È l'errore di tutti. La terra lo capisce e si offende.
| Lo mettono davanti a un mucchio di fieno. Il cavaliere si liscia i baffi e saluta un pubblico che non c'è.
milo n| Molle! Come un sacco! Come un sacco felice!
oreste d| In guardia, fieno!
| Cade. Il fieno fa un rumore soffice. Per un momento si vedono soltanto due stivali.
mela n| Otto.
oreste n| Su dieci?
mela f| Su otto.
| Gli stivali restano dove sono.
milo n| Ser Oreste? Si è fatto male?
oreste f| No, no. È che da qui si vedono le stelle. In cinquant'anni di cadute non avevo mai pensato di restare a guardare.` },
  { id: 'iPosto', t: 'Il posto accanto', who: ['celeste', 'oreste'], if: dopo('cento'), txt: `oreste n| Quarant'anni a dire una cosa vera, signora. E tutti che mi portavano una coperta.
celeste n| Io novantanove volte. A me portavano la minestra.
oreste n| Com'era?
celeste n| Buona. Ma avrei preferito che mi credessero.
| Il cavaliere annuisce. È la prima volta che qualcuno finisce la sua frase nel modo giusto.
oreste t| Lei come faceva a esserne sicura? Di non essere solo una che sbaglia i conti?
celeste c| Non ero sicura. Facevo la tacca lo stesso.
oreste n| Io tenevo il posto. Sotto un pero.
| Celeste tasta la panca accanto a sé. Sposta lo scialle.
celeste f| Questo è libero.
oreste s| Signora, sono quarant'anni che rispondo «è occupato». Dall'altra parte non mi ci ero mai trovato.
| Si siede. Il ginocchio dice pioggia. Nessuno dei due si alza.` },
  { id: 'iSbatte', t: 'La porta che sbatteva', who: ['ilaria', 'goran'], if: dopo('ilaria5'), txt: `ilaria n| Mi hanno detto che non fai più spade.
goran n| No.
ilaria n| Bene. Mi serve un cardine.
| Il fabbro alza la testa.
ilaria n| Al forte la porta della mensa sbatteva. Tutte le notti, quando rientrava l'ultima ronda. Ho firmato undici richieste per farla riparare. Undici. La odiavo.
goran n| E adesso.
ilaria t| Adesso non dormo. C'è troppo silenzio. Non so più quando sono rientrati tutti.
| Goran lavora fino a tardi. Lima, prova, lima. Poi sbaglia qualcosa apposta, con molta cura.
goran n| Ecco.
| Ilaria lo prende. Lo muove con due dita. Fa un colpo secco, sgraziato, bruttissimo.
ilaria c| ...È lui.
goran n| Dove lo monto?
ilaria f| Sulla porta da cui si torna.` },
];
CHATS.push(...INCONTRI);
