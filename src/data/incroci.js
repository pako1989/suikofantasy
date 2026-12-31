// Gli incarichi che si incrociano: quando due favori precisi sono finiti tutti e due, le persone aiutate si conoscono fra loro e fanno qualcosa insieme. ATTENZIONE: contiene la trama.
// Si aggiungono ai ritorni di tracce.js, che restano come sono: prima si ascoltano quelli, poi sulla persona `chi` torna il segno «!» e parte la scena, una volta sola (S.flags.incroci).
// Ogni voce: id, inc (i due incarichi), chi (chi la fa partire: id di una voce di TRACCE), con (chi deve esserci), posti (dove si mettono durante la scena), cose e gente (arredi e persone che ci sono solo lì), noi (dove sta il gruppo), txt («§» da solo su una riga: passa del tempo, a schermo nero, e `tra` sistema chi è in scena), poi (dopo), dia (la riga in più nel Diario, per tutti e due).
// Un incrocio vuole due persone che stanno alla Rocca nello stesso momento della storia: lo controlla test/tracce.cjs.
import { S } from '../state.js';
import { F } from './story.js';
export const INCROCI = [
  // Il dottore col ginocchio rotto, il suo cavallo e un mugnaio che dorme dieci ore
  { id: 'giro', inc: ['visite', 'ruota'], chi: 'cavalloV', con: ['amedeoT'], noi: [27, 21.2, 'right'], posti: { amedeoT: [32.6, 21.8, 'left'] }, cam: [30.2, 21.8],
    dia: 'Il cavallo del dottore ha trovato un malato che diceva di stare bene. Poi ne ha trovato un altro.',
    txt: () => `| Il cavallo si è fermato a metà del giro. Davanti a lui c'è Amedeo, con l'aria di uno fermato a un posto di blocco.
amedeoP n| Io stavo solo passando.
| Prova a passare. Il cavallo fa un passo di lato. Amedeo ci rinuncia.
nives n| Come dorme, signor Amedeo?
amedeoP n| Benissimo. ${F('o_detto') ? 'Fermo la ruota, sto lì un\'ora ad ascoltare, e poi la faccio ripartire.' : 'Dieci ore. E la mattina ho le gambe di uno che ha fatto le scale.'}
nives n| E dopo${F('o_detto') ? ' riesce a prendere sonno' : ' si sente riposato'}?
@wait 500
amedeoP t| ...No.
| Il cavallo sbuffa. Sembra che scriva qualcosa.
nives n| Allora le do una cura. Tutti i giorni, a quest'ora, si siede vicino alla sua ruota e non fa niente. Un'ora. Di giorno, però.
amedeoP n| E chi controlla?
nives n| Lui.
@wait 400
| Il cavallo non guarda più Amedeo. Guarda lei.
nives s| Che c'è? Io sto bene.
aren n| Quando hai dormito, l'ultima volta?
nives n| ...Che giorno è?
amedeoP f| Venga, dottoressa. La ruota è piccola, ma fa rumore per due.
§
| Un'ora dopo la ruota gira. Amedeo dorme con la testa sul muro. Nives dorme con la testa su Amedeo.
aren f| Tutti e due.
| Il cavallo li guarda ancora un momento. Poi riparte: ha mezzo giro da finire.`,
    tra: C => { C.place('amedeoT', 32.4, 22.2, 'down'); C.pose('amedeoT', 'sitc'); C.place('nives', 33.3, 22.2, 'down'); C.pose('nives', 'sitc'); },
    poi: `| Il cavallo passa davanti a Nives e tira dritto. È la prima volta.` },
  // L'ufficio Pesi e Misure trova un giorno che non torna
  { id: 'tara', inc: ['pesi', 'farina'], chi: 'ferrFa', con: ['egistoT'], noi: [19.2, 18.2, 'right'], posti: { ferrFa: [20.8, 17.4, 'right'], egistoT: [24.4, 17.2, 'left'] }, cose: [['bilanciaCs', 22.5, 17.4]], cam: [21.2, 17.8],
    dia: 'L\'Ufficio Pesi e Misure ha pesato la dispensa della Rocca. C\'era più di quello che c\'era scritto.',
    txt: () => `| Egisto si è messo in mezzo alla sala, dove c'è più luce, con la bilancia e i sacchi della dispensa. Ferrando pela la stessa rapa da un pezzo.
egisto n| Verifica di routine. Il registro dice undici giorni. I sacchi ne pesano dodici.
cuoco n| La bilancia è vecchia.
egisto n| La bilancia è l'unica cosa qui dentro che non può mentire. Ho riprovato tre volte. Avanza un giorno.
@wait 400
aren n| È un problema, se avanza?
egisto n| Per la legge è un errore come un altro.
cuoco t| ...L'ho messo via io. ${S.flags.fa_detto === 2 ? 'Lo sanno in quattro. Con lei cinque.' : 'Lo sanno tutti. Però ogni sera lo rimetto via lo stesso.'}
| Egisto si toglie gli occhiali. Li ripiega con cura, e li infila in tasca.
egisto n| Signor Ferrando, quando si pesa un sacco si toglie il peso del sacco. Lo sa come si chiama?
cuoco n| Tara.
egisto n| Tara. Non è merce e non si vende. Ma senza, la farina finisce per terra.
@wait 500
| Scrive una riga nel registro. Poi lo gira, perché Ferrando possa leggere.
cuoco n| «Undici giorni. Più la tara.»
egisto f| Adesso è in regola. Se un ispettore glielo chiede, è il peso del sacco.
cuoco s| E chi è, l'ispettore?
egisto n| Io. Torno fra un mese, e non ci vedo bene.`,
    poi: `cuoco f| Undici giorni, più la tara. Lo dico ad alta voce, adesso. Suona proprio bene.` },
  // Il nome in un angolo della coperta, e il gatto che dorme in quell'angolo
  { id: 'capra', inc: ['lana', 'gatto'], chi: 'normaT', con: ['prioreT'], noi: [23.4, 22.4, 'right'], posti: { prioreT: [26.6, 21.4, 'left'] }, cam: [25, 21.6],
    dia: 'Finalmente si sa che cos\'è una capra di mare. È arancione, e dorme molto.',
    txt: `| Norma è in piedi davanti alla coperta. Sull'angolo con il suo nome dorme Priore.
norma n| Volevo solo rivederlo.
nives n| Provi a spostarlo.
norma n| Ho provato. Mi ha guardata come guardo io chi chiede lo sconto.
| Aren prende il gatto. Il gatto diventa lunghissimo, ma non si sposta.
aren n| È peggio di Brando la mattina.
| Norma si china. Stacca dalla coperta un ciuffo di pelo arancione. Lo tira fra due dita, lo gira, lo guarda in controluce.
norma s| Fibra lunga. Calda. Tiene il colore.
nives n| Signora Norma. La capra di mare...
norma n| Esiste.
nives g| L'ha mai vista?
@wait 500
norma n| ...No. Me l'ha venduta così uno di Vostrad. Vent'anni che lo dico, e nessuno che mi abbia mai chiesto di che colore è.
| Priore apre un occhio. Uno solo.
norma f| È arancione. Ecco. Adesso lo so.
| Fila il ciuffo con le dita, e lo cuce nell'angolo, accanto alla seconda enne. Priore la lascia fare, poi ci si rimette sopra.
aren f| Venti corone?
norma r| Per questa? Trenta!`, poi: `norma f| Me l'hanno già chiesta in due, la lana di capra di mare. Ho detto che dipende da come si sveglia.` },
  // Un quadrato di gesso e un punto saltato
  { id: 'punto', inc: ['numero', 'lana'], chi: 'cassaMT', con: ['zitaT'], noi: [11.4, 21.2, 'up'], posti: { zitaT: [12.8, 18.8, 'left'] }, cam: [12, 20.2],
    dia: 'Nella coperta di Nonna Zita c\'è un buco fatto apposta. Di notte ci passa la luce.',
    txt: `| La coperta è arrivata fino ai quadrati di gesso. Nonna Zita è seduta sulla cassa, con l'ago fermo a mezz'aria.
aren n| Si è finito il filo?
zita n| Il filo c'è. Chiedo a tutti un filo di quello che hanno addosso, lo sai. Al ragazzo ho preso un pezzo di sciarpa. Poi c'era sua sorella.
@wait 500
zita t| E lei mi fa: «Io non ho niente addosso, signora. Sono solo luce.» E si è pure scusata.
nives n| Potrebbe usare un filo bianco. O d'oro.
zita n| Sarebbe un filo mio. No.
| Guarda la coperta. Guarda il quadrato con scritto «Mela». Conta con le labbra, e poi salta un punto.
aren s| Così resta un buco.
zita n| Grande come una nocciola. Vieni, tieni su.
| Aren solleva il lembo. Dall'altra parte, verso il fuoco, qualcuno di verde sta provando un inchino.
@wait 600
| Sul gesso, proprio dentro il quadrato, si accende un puntino. Si sposta piano, a destra e a sinistra, insieme a lei.
nives f| Si vede.
zita f| Certo che si vede. Una coperta senza buchi va bene per chi dorme. Questa è per chi c'è.`,
    poi: `| Dal buco nella coperta passa un filo di luce verde. Fa il giro dei quadrati, uno per uno. Non ne pesta nemmeno uno.` },
  // Il fischio e la barca, nella nebbia
  { id: 'rotta', inc: ['fischio', 'pegni'], chi: 'luciettaT', con: ['bettinaT'], noi: [21, 28.6, 'right'], posti: { bettinaT: [23, 28.8, 'left'], luciettaT: [22.6, 30, 'up'] }, cam: [22.4, 28.8],
    dia: 'Una fischia e una rema. Nella nebbia, così, si trova la strada anche a occhi chiusi.',
    txt: () => `luciettaP a| Non riesco a tornare indietro!
aren n| Sei già qui.
luciettaP n| Ci sono arrivata per sbaglio! Là fuori c'è gente che chiama, da tutte le parti. Io so remare, ma il bianco è uguale davanti e dietro.
bettina n| Girati.
luciettaP n| Come?
bettina n| Voltami le spalle e chiudi gli occhi.
| Bettina fischia. Tre frasi. L'ultima nota la tiene lunga.
bettina n| Dove sono?
| Lucietta alza un braccio, a occhi chiusi, e indica Bettina. Preciso.
luciettaP s| ...Eh!
bettina f| Momolo tornava così. Le notti di nebbia lasciava il remo e mi stava a sentire. Quando non mi sentiva più, voleva dire che era ora di girare la barca.
@wait 400
luciettaP d| Se la sento sto tornando. Se non la sento, vado a prendere qualcuno. Lei però non smetta mai.
bettina n| Ho smesso per due anni. Mi è bastato.
§
| Il fischio va avanti per un'ora. Poi, dal bianco, qualcuno batte il remo contro il legno: tre colpi, a tempo.
| ${F('r_fuori') ? 'Escono dalla nebbia sette barche, una dietro l\'altra. Tengono tutte lo stesso ritmo.' : 'Esce dalla nebbia la Pazienza, bassa sull\'acqua. A bordo ci sono undici persone e una capra.'}
luciettaP r| Bettina! C'è uno che dice che suo nonno remava con Momolo!
bettina t| E com'era, a remare?
| Un ragazzo, dalla prua, ci pensa. Poi fischia. Tre frasi, l'ultima nota lunga.
@wait 600
bettina f| Stonava anche suo nonno.`,
    poi: `luciettaP n| Quando non la sento più, giro la barca. L'altra volta mi sono girata che la sentivo ancora. Così, per sicurezza.` },
  // Il carillon a cui manca una nota, e chi sa contare fino a cento
  { id: 'nota', inc: ['pacco', 'conta'], chi: 'assistenteT', con: ['ottokarT', 'mirtaT'], noi: [21.2, 18.8, 'up'], posti: { ottokarT: [20, 16.8, 'right'], mirtaT: [21.2, 16.4, 'down'], assistenteT: [22.6, 16.8, 'left'] }, cam: [21.3, 17.4],
    dia: 'Il carillon di Mirta ha di nuovo quattordici note. Una la fa un cassetto.',
    txt: `| Mirta ha posato il carillon per terra, accanto al cassetto. Ottokar ha la chiave in mano, e la guarda da tutte e due le parti.
ottokar t| Lo so che è mia. È che cosa apre, che non mi viene.
mirta n| Non apre, nonno. Suona.
| Gira lei. La canzone parte, piccola piccola.
nonnaC n| Uno. Due. Tre.
assistente s| Signora Rina, che cosa conta?
nonnaC n| Le note, giovanotto. Io conto quello che c'è. Sei. Sette.
| Ottokar ascolta la voce che esce dal cassetto. A ogni numero muove un dito, come se avvitasse qualcosa.
nonnaC n| Dieci.
ottokar s| ...Un orso. Prima del carillon ti avevo fatto un orso.
mirta r| Con un occhio solo!
nonnaC n| Undici. Dodici.
@wait 700
| Qui la nota manca. C'è un pezzetto di silenzio, dove la rotella gira a vuoto.
bimboC r| *Ih!*
@wait 400
nonnaC n| Duccio.
bimboC n| Lì c'è il solletico! Si sente!
| Mirta guarda il cassetto con la bocca aperta. Non l'aveva detto a nessuno di loro.
nonnaC f| E allora tredici. E quattordici.
| La canzone finisce. È intera. Nessuno si muove, per paura che si rompa.
ottokar f| Quarant'anni di mestiere, e la nota giusta stava in un cassetto.
bimboC n| Di nuovo! Però adesso conto io!`,
    poi: `assistente f| Sessantuno volte di fila. Alla nota che manca ridono in due posti diversi, nello stesso momento. Non so come si misura, ma lo sto misurando.` },
  // Un nome sopra ogni finestra
  { id: 'lume', inc: ['stelle', 'fiori'], chi: 'tildeT', con: ['vesnaT'], noi: [21.2, 18.8, 'up'], posti: { tildeT: [20, 16.6, 'right'], vesnaT: [22.8, 16.8, 'left'] }, gente: [['pastoreF', 21.4, 15.8, 'down', { pose: 'sit' }], ['nonnaF', 24.6, 18.2, 'left']], cam: [21.3, 17.4],
    dia: 'I biglietti di Tilde sono finiti sulla carta di Vesna. Sopra ogni finestra, adesso, c\'è un nome.',
    txt: `| Vesna ha portato qui la sua carta. Tilde ci appoggia sopra i biglietti, uno per ogni sasso.
tilde n| Io ho i nomi, lei ha le finestre. Ci siamo dette: proviamo a metterli insieme.
vesna n| Lui però non sa né l'uno né l'altra.
| Seduto davanti alla carta c'è un uomo con la barba. Tiene un biglietto bianco fra due dita.
vesna n| Che luce lasciava accesa, la sera?
| «Nessuna», dice l'uomo. «Io la spegnevo.»
tilde s| E perché?
@wait 500
| «Perché lei tornava tardi. E non volevo che vedesse che la stavo aspettando.»
@wait 700
| Tilde prende la matita. Ci pensa. Sul biglietto scrive: «Quello che aspettava al buio». Vesna lo posa sulla carta, in un punto dove non c'è nessun sasso.
| Dall'altra parte della sala una donna alza la testa.
| «Bruno», dice. «Ti si vedeva la pipa.»
@wait 800
| L'uomo non si gira subito. Prima si liscia la barba.
nives t| ...
vesna f| Tilde. Me ne servono altri. Di quelli bianchi.
tilde f| Quanti?
vesna n| Tutti quelli che hanno spento la luce.`,
    poi: `tilde f| Cinquantadue finestre, e dieci buie. Per quelle buie faccio il mazzo più grande.` },
  // Quarantuno pecore e un pozzo diviso a metà
  { id: 'sorso', inc: ['gregge', 'atto'], chi: 'remigioT', con: ['carrettiereT', 'pastoraT', 'badessaT'], noi: [18.6, 18, 'right'], posti: { remigioT: [20.2, 16.8, 'right'], carrettiereT: [24, 16.8, 'left'], badessaT: [22.5, 16.8, 'left'], pastoraT: [22.4, 15.2, 'down'] }, cose: [['secchioDr', 21.4, 17]], cam: [21.4, 17.2],
    dia: 'La Badessa ha diritto d\'acqua, a vita, per iscritto. Da quale metà del pozzo si discute ancora.',
    txt: () => `remigioB a| Ha bevuto dalla mia metà!
carrettiereB a| Dalla mia! L'ho vista io!
| In mezzo c'è un secchio. Dentro il secchio c'è il muso della Badessa.
pastora n| Se è per l'acqua, ve la ripago.
remigioB s| Ripagare?
carrettiereB s| Ma che ripagare!
aren n| Aspettate. State litigando per chi le ha dato da bere?
remigioB n| È una questione di principio. La bestia più rispettata del Bivio sceglie la mia acqua, e lui se la vuole prendere.
carrettiereB n| Ha sentito il profumo. La sua sa di carta.
| La Badessa alza la testa. La campanella suona una volta. I due tacciono.
@wait 500
| Prende il secchio per il manico, coi denti. Fa due passi, lo posa esattamente a metà fra l'uno e l'altro, e ricomincia a bere.
nives r| Sentenza.
${F('a_resta') ? '| Dalla lanterna una voce si schiarisce. Chiede che sia messo agli atti.\n' : ''}remigioB n| ...In tondo?
carrettiereB n| In tondo. Scrivi: «Alla Badessa, diritto d'acqua. Finché campa.»
remigioB n| «E alle altre quaranta.»
carrettiereB n| «E a chi le accompagna.» Sbagli sempre a lasciare fuori la gente.
| La pastora si toglie il cappello. Non dice niente. Poi si china e tiene fermo il foglio, perché la Badessa ci metta sopra lo zoccolo.
aren f| È la prima firma su cui siete d'accordo.
remigioB n| Un po' storta.
carrettiereB n| Storta, sì.
@wait 400
| Si guardano, spaventati.`,
    poi: `remigioB n| Abbiamo detto la stessa cosa. Due volte, contando adesso. Speriamo che passi.` },
];
export const visto = q => (S.flags.incroci || []).includes(q.id);
