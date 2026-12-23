// Dialoghi facoltativi del capitolo 4. Stesso formato di chats.js.
import { S } from '../state.js';
import { CHATS } from './chats.js';
const F = k => !!S.flags[k], dopo = k => () => F('cap4') && (!k || F(k));
CHATS.push(
  { id: 'cassetti', t: 'Quattromila cuscinetti', who: ['vera', 'latta'], bond: 'sovraccarico', if: dopo('vera'), txt: `vera n| Posso guardarti dentro? Non apro niente. Guardo soltanto.
latta n| TEO DICE CHE PRIMA BISOGNA OFFRIRE LA CENA.
teo s| Non l'ho mai detto!
latta n| L'HA DETTO IL CAPITANO DRAGAN. HO ATTRIBUITO MALE.
| Vera appoggia l'orecchio allo sportello. Resta lì. Dopo un po' chiude gli occhi.
vera s| Fa rumore.
latta n| È UN DIFETTO?
vera f| No. Fa il rumore di uno che cerca qualcosa in un cassetto e intanto fischietta.
| Teo, senza sapere perché, smette di fischiettare.` },
  { id: 'parere', t: 'Doppio parere', who: ['nives', 'vera'], bond: 'ambulatorio', if: dopo('vera'), txt: `nives n| Lei dorme due ore, mangia quando si ricorda e ha le calze spaiate.
vera n| Le calze sono un esperimento.
nives n| Su cosa?
vera n| Non lo so più. Dura da nove anni.
nives n| Facciamo così. Io le dico quando mangiare, lei mi insegna ad ascoltare le pietre.
vera s| È uno scambio iniquo. Ci guadagno io due volte.
nives f| È la prima persona, qui dentro, che se ne accorge.` },
  { id: 'traduci', t: 'Quello che dicono', who: ['ione', 'vera'], bond: 'prismaione', if: dopo('vera'), txt: `vera n| Con la tromba sento una parola su dieci. Lei quante ne sente?
ione n| Tutte. Sempre.
| La dottoressa posa il lapis.
vera c| Sempre? Anche adesso?
ione n| Adesso quella nella sua tasca dice che la minestra si fredda.
| Vera tira fuori la pietra dalla tasca. Poi guarda la minestra.
vera t| Mi dispiace. Dev'essere molto rumoroso.
ione f| No. È molto affollato. È diverso. Quando siete arrivati voi, per la prima volta, c'era affollato anche fuori.` },
  { id: 'piedino', t: 'Il piede di Leandro', who: ['oreste'], bond: 'sinistro', if: dopo('oreste'), txt: `oreste n| Chi vi ha insegnato quella guardia, giovanotto?
aren n| La mia capitana.
oreste n| E a lei chi l'ha insegnata?
aren n| Non lo so. Non l'ha mai detto. Una volta le ho chiesto dove avesse imparato, e mi ha risposto: «Da uno che inciampava.»
oreste r| Leandro inciampava sempre! Diceva che il pavimento lo rispettava troppo poco.
oreste f| Forse tutti quelli che inciampano allo stesso modo sono parenti. In qualche mondo.` },
  { id: 'inchini', t: 'Lezione di scuse', who: ['saya', 'oreste'], bond: 'duescuole', if: dopo('oreste'), txt: `saya n| Lei non chiede mai scusa, prima.
oreste n| Signorina, io chiedo permesso. «In guardia!» È un modo di bussare.
| Saya ci pensa con la massima serietà.
saya n| Io busso e poi mi scuso di aver bussato.
oreste n| E allora la porta non si apre mai del tutto.
saya s| ...No. Mai.
oreste f| Provi così. «In guardia, prego.»
saya d| In guardia. Prego.
| Una pausa.
saya n| Scusi. Era troppo forte?` },
  { id: 'ossa', t: 'Quale ginocchio', who: ['brando', 'oreste'], bond: 'vecchiaguardia', if: dopo('oreste'), txt: `oreste n| Pioggia. Domani, verso mezzogiorno. Lo dice il destro.
brando n| Il mio sinistro dice sera.
oreste n| Il sinistro è un pessimista.
brando n| Il mio ha vent'anni meno del suo!
oreste d| Allora non ha esperienza!
| Il giorno dopo piove a metà pomeriggio. Nessuno dei due ammetterà mai di aver perso.
brando r| Una birra?
oreste f| Il ginocchio dice due.` },
  { id: 'chi', t: 'Il collega', who: ['zaira', 'corvo'], bond: 'nessuno', if: dopo('corvo'), txt: `zaira g| Ti ho visto rubare la mela dal tavolo.
corvo n| Impossibile.
zaira n| Mano sinistra, mentre guardavi il soffitto. Bello stile. Un po' antiquato.
corvo n| Allora avrai visto anche che non era per me.
| Fuori, sul gradino, Lina sta mangiando una mela.
zaira t| ...No. Questo no.
corvo n| Ecco. È il trucco più difficile. Farsi scoprire il furto e nascondere il resto.
zaira f| Tesoro, tu e io dobbiamo parlare.` },
  { id: 'rapporti', t: 'Rapporto duecentosei', who: ['ottavia', 'corvo'], bond: 'falsomatto', if: dopo('corvo'), txt: `ottavia n| Ho studiato i tuoi rapporti per quattro anni. All'accademia si insegnano. «Il metodo Corvo.»
corvo s| Si insegnano?
ottavia n| Trecento pagine di analisi. Dicono che i tuoi errori seguono uno schema troppo elegante per essere casuale.
corvo n| E lo schema?
ottavia n| Nessuno l'ha mai trovato. Io ho scritto nel compito: «Forse vuole che si perdano.» Ho preso insufficiente.
| Corvo si toglie un cappello che non ha.
corvo f| Signora Rell. Lei è l'unica persona che mi abbia mai letto.` },
  { id: 'mittente', t: 'Un carico senza nome', who: ['dragan', 'corvo'], bond: 'rotta', if: dopo('corvo'), txt: `dragan n| Tu sei quello che tre anni fa mi ha pagato per portare duecento coperte a Torre Lana!
corvo n| Non so di cosa parla.
dragan n| In una torre vuota! Ho pensato: questo è matto.
corvo n| Non era vuota. Era vuota di soldati.
| Dragan smette di ridere. Poi fruga in tasca, tira fuori una borsa piccola e gliela mette in mano.
corvo n| E questa?
dragan n| La paga. Io non prendo soldi per le coperte. ...L'altra metà la tengo per il formaggio.` },
  { id: 'ombra4', t: 'Mal di piedi', who: ['milo', 'fosco'], bond: null, if: dopo('melaSalva'), txt: `| Davanti a Mela c'è una scodella. Piena. Lei la guarda come si guarda un animale che potrebbe scappare.
fosco n| Zuppa di cipolle, signorina. Molto semplice. Per cominciare.
| Mela prende il cucchiaio. Le trema un po' la mano. Ne assaggia una punta.
mela s| ...
mela s| Brucia!
fosco d| Troppo calda? Mi perdoni, io...
mela t| Brucia. Fosco. Brucia!
| E scoppia a piangere, e a ridere, e continua a mangiare. Fosco si gira a sistemare delle pentole già sistemate.
milo f| Si dice «buona».
mela r| È buona! È buonissima! Manca il sale!
fosco f| ...Finalmente. Qualcuno che me lo dice.` },
  { id: 'martelli', t: 'Il centesimo martello', who: ['goran', 'brando'], bond: null, if: dopo('cento'), txt: `goran n| Dammi il martello.
brando n| È a posto.
goran n| Lo so. Dammelo.
| Il fabbro lo mette sull'incudine. Prende uno scalpello. Un colpo solo, sul lato sinistro.
brando s| Me l'hai segnato!
goran n| Gli altri novantanove hanno una tacca sola. A destra.
| Brando passa il pollice sul segno nuovo. È storto. È vicino all'altro.
brando t| Così questo è il mio.
goran n| Così questo non finisce in fila.` },
  { id: 'zero4', t: 'Quello che resta uguale', who: ['ottavia', 'nives'], bond: null, if: dopo('cento'), txt: `nives n| Ci pensi mai? A quante volte abbiamo già avuto questa conversazione?
ottavia n| Ho fatto il calcolo. Al massimo quattro. In novantacinque mondi io e te non ci siamo mai incontrate.
nives s| Come lo sai?
ottavia n| Ho chiesto a Ione.
| Fuori piove. Lina ha lasciato una scarpa in mezzo alla stanza.
ottavia t| Mi ha detto che in quei quattro finivamo sempre per litigare sulla stessa cosa.
nives n| Quale?
ottavia f| Su chi delle due doveva riposarsi per prima.` },
  { id: 'terza', t: 'La sedia vuota', who: ['ione'], bond: null, if: dopo('fine4'), txt: `ione n| Ho una figlia che ha dieci anni più di me.
aren n| Sì. Anch'io.
ione n| È strano, vero? Lo chiedo perché su queste cose non sono mai sicura.
aren f| È abbastanza strano.
| Stanno seduti a guardare la cascata. In fondo al corridoio, piano, qualcuno canticchia cinque note. L'ultima scende.
ione f| L'ha imparata giusta.
aren n| Ione. Quella voce, dalla campana. Hai paura?
ione t| Sì. Mi parlava come si parla a una cosa che si è persa.
ione n| Però adesso, se mi chiama ancora, so cosa rispondere. Dico: aspetti. Sto facendo una treccia.` },
);
