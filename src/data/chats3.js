// Dialoghi facoltativi del capitolo 3. Stesso formato di chats.js.
import { S } from '../state.js';
import { CHATS } from './chats.js';
const F = k => !!S.flags[k], cap3 = k => () => F('cap3') && (!k || F(k)), prima = () => F('milo') && !F('specchi');
CHATS.push(
  { id: 'occhio', t: 'L\'occhio del capitano', who: ['dragan', 'nives'], bond: null, if: cap3(), txt: `nives n| Devo pulire quella cicatrice. Stia fermo.
dragan r| L'ho persa per amore! L'occhio, dico. Lei era una contessa, il marito un arciere...
nives n| Ieri era un'aquila.
dragan n| L'aquila era del marito.
nives n| Queste sono schegge di un portello di sgancio. Ne ho viste, a Forte Falco. Vengono dalle aeronavi da guerra di Kharsa.
| Il capitano smette di muoversi. Smette anche di essere il capitano.
dragan c| La leva era a destra. Bastava tirarla. Sotto c'era un paese con tre luci accese. L'ho bloccata con la mano e l'ho strappata via, e un pezzo se n'è andato per conto suo.
dragan t| L'altra nave, dietro di me, la leva l'ha tirata.
| Nives finisce la medicazione. Ci mette più tempo del necessario.
nives n| A chi chiede dirò dell'aquila.
dragan f| ...Corazzata.
nives f| Corazzata.` },
  { id: 'stufe', t: 'Lezione di volo', who: ['dragan', 'latta'], bond: 'fiancata', if: cap3(), txt: `teo n| Quindi se si spegne la caldaia destra?
dragan n| Si vira a sinistra.
teo n| E se si spegne la sinistra?
dragan n| Si canta.
teo s| Perché?
dragan f| Perché stai cadendo, e a cadere in silenzio viene la malinconia.
latta n| HO COMPOSTO UNA CANZONE PER L'OCCASIONE.
teo n| Latta, non cadremo.
latta n| È MOLTO BREVE. SI INTITOLA «AAAAH».
dragan r| Questo ragazzo di ferro ha talento!` },
  { id: 'caduta', t: 'Guardare giù', who: ['dragan'], bond: 'discesa', if: cap3('volo'), txt: `aren n| Il suo equipaggio. Tornerà?
dragan n| No. Ma quando atterro gli mando la paga. Metà. L'altra metà la tengo per il formaggio.
aren n| Non è arrabbiato?
dragan n| Figliolo, scappare è un diritto. L'ho fatto anch'io, da qualcosa. Chi scappa da una nave che brucia non è un vigliacco. È uno che ha fatto bene i conti.
aren n| E chi resta?
dragan f| Uno che i conti non li sa fare. Vedo che a bordo siamo in parecchi.` },
  { id: 'scuse', t: 'Chiedere scusa prima', who: ['saya', 'brando'], bond: null, if: cap3('saya'), txt: `brando n| Perché ti scusi prima di combattere?
saya n| Perché dopo, a volte, non c'è più nessuno a cui dirlo.
| Brando posa il mestolo.
brando t| Io ho cominciato dopo. Undici anni dopo. Ho mandato buste.
saya n| Hanno risposto?
brando n| Una persona sola. Mi ha dato un martello da tenere fermo.
| Saya ci pensa. Poi si inchina, fino in fondo, davanti al suo mestolo.
saya n| Allora si può anche dopo. Grazie. Non lo sapevo.
brando f| Mangia, ragazzina. La minestra non accetta scuse.` },
  { id: 'taglio', t: 'Una spada senza nome', who: ['saya', 'goran'], bond: 'ferroest', if: cap3('saya'), txt: `goran n| Bella lama. Chi l'ha fatta?
saya n| Non lo so. Era del maestro. Prima era di qualcun altro.
goran n| È stata rotta. Qui. E rifatta.
saya s| Si vede?
goran n| No. Si sente. Le cose rotte e rifatte suonano più basse.
| Dà un colpetto alla lama con l'unghia. Il suono resta nell'aria a lungo.
saya n| È un difetto?
goran n| È il motivo per cui regge.` },
  { id: 'passi', t: 'Il passo che non c\'è', who: ['saya'], bond: 'respiro', if: cap3('saya'), txt: `saya n| Lei poggia il piede sinistro come uno che ha paura di svegliare qualcuno.
aren n| Me lo dicono tutti, del sinistro.
saya n| Non lo corregga.
aren s| No?
saya n| Il maestro diceva: togli un difetto a uno spadaccino e avrai uno spadaccino. Lasciaglielo, e avrai lui.
aren f| Questa l'ha detta davvero il maestro?
saya n| ...No. L'ho pensata adesso.
saya s| È la prima. È strano. Me la scriva, per favore.` },
  { id: 'tazzina', t: 'Fratello e sorella', who: ['selene', 'kasimir'], bond: 'casavohl', if: cap3('selene'), txt: `selene n| Hai le maniche rammendate con il filo sbagliato.
kasimir n| Me le ha rammendate una signora del campo. Il filo era quello che aveva.
selene n| È verde.
kasimir n| Lo trovo allegro.
| Selene guarda la manica come guarderebbe un testimone reticente. Poi si toglie un guanto, prende l'ago dalla scatola di Nives e si siede.
kasimir s| Che fai?
selene n| Pareggio l'altra. Se devi essere ridicolo, sii simmetrico.
kasimir f| Quando eravamo piccoli mi cucivi i bottoni.
selene n| Li strappavi apposta.
kasimir n| ...Lo sapevi?
selene t| Sono un'inquisitrice, Kasimir. Lo sono sempre stata.` },
  { id: 'registro', t: 'Il registro di Selene', who: ['selene'], bond: null, if: cap3('selene'), txt: `aren n| Cosa scrive, ogni sera?
selene n| Irregolarità. «Ore sette: il cuoco parla alla pentola. Ore otto: la pentola è stata ascoltata.»
aren f| È grave?
selene n| Sto raccogliendo gli elementi.
| Volta pagina. Aren fa in tempo a leggere. «Ore nove: la bambina mi ha regalato una lanterna. È quadrata. Motivo: ignoto. Provvedimento: tenuta.»
selene n| Quella pagina è riservata.
aren n| Certo.
selene c| Il motivo... secondo lei qual è?
aren n| Credo che lei le piaccia.
| L'Inquisitrice prende la penna. Resta sospesa. Poi scrive, molto piccolo: «Da verificare.»` },
  { id: 'copione', t: 'Note di regia', who: ['amalia', 'ottavia'], bond: 'colpostato', if: cap3('amalia'), txt: `amalia n| Il suo piano ha un difetto di ritmo, al secondo atto.
ottavia n| È un'operazione strategica. Non ha un secondo atto.
amalia n| Tutto ha un secondo atto. È quello in cui le cose vanno bene e il pubblico si preoccupa.
ottavia n| Io non ho un pubblico.
amalia g| Davvero? Quando ha ragione, aspetta sempre un secondo prima di sedersi. Per l'applauso.
| Ottavia, che si stava sedendo, resta a metà.
ottavia t| ...Si nota molto?
amalia f| Solo dal palco.
| E applaude. Piano, con due dita. Ottavia si siede.` },
  { id: 'piatti', t: 'Mani di principessa', who: ['amalia', 'nives'], bond: 'applauso', if: cap3('amalia'), txt: `nives n| Ha rotto undici piatti.
amalia n| Dodici. Uno l'ho nascosto.
nives n| Perché insiste a lavarli?
amalia n| Perché quando finisco sono puliti. Lei non ha idea di quanto sia raro. In ventidue anni non ho mai finito niente.
| Nives le prende le mani, le gira, trova tre tagli e una vescica.
nives n| Queste si finiscono così.
amalia s| Sono i miei primi calli?
nives f| Il primo. Gli altri sono tagli.
amalia r| Posso tenerlo?` },
  { id: 'corda', t: 'Il segreto del trapezio', who: ['milo'], bond: null, if: prima, txt: `aren n| Come fate a non avere paura?
milo n| Ma io ce l'ho! Tantissima! È solo che poi guardo Mela, e lei ha già le braccia aperte.
mela n| Io guardo le mani di Milo. Se tremano, conto fino a tre.
aren n| E se cadesse?
| Per una volta nessuno dei due finisce la frase dell'altro.
mela n| Non cade.
milo f| Visto? Lei lo sa sempre.
| Più tardi Aren ripensa a quella risposta. Mela non aveva guardato il trapezio. Aveva guardato in basso, come chi misura una distanza che conosce.` },
  { id: 'scodella', t: 'Una scodella fredda', who: ['milo', 'fosco'], bond: null, if: prima, txt: `fosco n| Giovane Aren. In ventidue anni ho cucinato per persone che stavano per morire, e per persone che fingevano di stare bene. Tutte assaggiano. Almeno per educazione.
aren n| Mela non mangia?
fosco c| La signorina mi fa sempre i complimenti. Descrive il vapore. Descrive il colore. Mai il sale.
aren n| Forse non vuole offenderla.
fosco n| Sì. Forse è questo.
| Rimescola piano una pentola che non ne ha bisogno.
fosco t| Domani metto più rosmarino. Il rosmarino si sente anche da lontano.` },
  { id: 'vento', t: 'Neve appena caduta', who: ['milo', 'runa'], bond: null, if: cap3('specchi'), txt: `mela n| Tu lo sapevi. Il lupo lo sapeva.
runa n| Sì.
mela n| Perché non l'hai detto?
runa n| Non me l'hai chiesto. E poi non era un segreto mio.
| Grigio si alza, gira tre volte su se stesso, e si sdraia. Esattamente dove, se Mela avesse un peso, le scalderebbe i piedi.
runa f| Dice che non hai odore, ma fai compagnia. È più importante.
mela r| Milo! Il lupo mi ha scelta!
milo r| Non vale! Io gli ho dato una salsiccia!` },
  { id: 'dita3', t: 'Tre che si tengono per mano', who: ['milo', 'ione'], bond: 'girotondo', if: cap3('specchi'), txt: `ione n| Anche tu ti ricordi un posto che non c'è più.
mela n| Un carro giallo. Una corda. Tu?
ione t| Tanti carri. Tante corde.
| Milo le guarda tutte e due, una con i piedi sull'erba che non si piega, l'altra che non ha mai freddo.
milo n| È una gara a chi è più triste? Perché io ho dieci anni di compleanni da rifare e nessuna torta.
ione s| Si possono rifare?
milo d| Certo che si possono rifare! Mela, quanti ne hai?
mela n| Non lo so.
milo f| Allora ne compi uno oggi. Uno vero. Il primo.
| Soffiano in tre su una candela sola. Si spegne. Nessuno saprà mai chi dei tre sia stato.` },
  { id: 'lanternaV', t: 'Chi si tiene per mano', who: ['ottavia'], bond: 'gambetto', if: cap3('fine3'), txt: `ottavia n| Ho provato a scriverlo. Il ballo. L'uomo. Le due mani alzate. Stamattina il foglio era bianco.
aren n| Tutto?
ottavia n| Tutto. Allora l'ho raccontato a Holt. Lui lo sa ancora. Lina lo sa ancora. Quando qualcuno me lo racconta, torna anche a me.
aren n| Quindi non bisogna scriverlo.
ottavia d| Bisogna dirselo. Ogni sera. È la strategia più inefficiente che abbia mai proposto.
ottavia f| Comincio io. C'era una sala con cento specchi, e tu ballavi malissimo.` },
);
