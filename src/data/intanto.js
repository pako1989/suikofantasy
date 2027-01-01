// «Intanto»: quello che fanno i compagni in città mentre Aren non guarda. Scene brevi e facoltative della storia principale, senza premi. ATTENZIONE: contiene la trama.
// INTANTO: id, map, t (dove, per l'avviso: «Intanto, al molo»), se (quando; che i compagni di `chi` ci siano si controlla da solo), chi: [aspetto, x, y, direzione], cam, txt (stringa o funzione).
// Aren non c'è, e nessuno parla di lui come se ascoltasse. Una scena vale nel momento in cui ci si passa: prima di scrivere, guardare che cosa si sa già. Motore in src/intanto.js, prova test/intanto.cjs.
import { S } from '../state.js';
const F = k => !!S.flags[k], fra = (a, b) => () => F(a) && !(b && F(b)), mai = k => () => !F(k);
export const INTANTO = [
  { id: 'listino', map: 'ponteluce', t: 'in piazza', se: mai('furto'), chi: [['brando', 16, 18, 'up'], ['nives', 17.6, 18.2, 'left']], cam: [16.8, 17],
    txt: `| Brando è fermo davanti al listino della locanda. Lo legge dall'alto in basso, e poi dal basso in alto.
brando s| Otto corone. Per uno stufato.
nives n| Magari è buono.
brando n| Nessuno stufato è buono otto corone. Il mio, in un giorno di gloria, arriva a tre.
nives n| Il tuo ha steso un sergente.
brando n| Il sergente era stanco.
| Nives si avvicina al foglio, e mette il dito su una riga in piccolo.
nives g| «Pane compreso.»
brando t| ...Il pane compreso. Ecco come fanno.` },

  { id: 'gabbiano', map: 'portoventa', t: 'sul molo', se: fra('portoVisto'), chi: [['latta', 15.4, 20.2, 'down'], ['teo', 17.2, 20.4, 'left'], ['brando', 13.6, 20.6, 'right']], cam: [15.4, 19],
    txt: `| Latta è fermo in mezzo al molo, con le braccia un po' aperte. Ha un gabbiano sulla testa.
latta n| DA QUANTO TEMPO È LÌ.
teo n| Mezz'ora. Non muoverti, che se no si offende.
latta n| IO NON MI MUOVO. SONO UN PALO.
brando n| Lo dice con orgoglio.
| Il gabbiano si gira due volte, come fanno i cani, e si siede.
teo s| Oh, no. Brando. Secondo te sta facendo quello che penso?
brando n| È un uovo, ragazzo.
| Nessuno parla, per un po'.
latta n| TEO. È CALDO.
| Ci vogliono un cesto, due sciarpe e la pazienza di un pescatore per trasferire la famiglia. Latta chiede di essere avvisato quando nasce.` },

  { id: 'guardare', map: 'portoventa', t: 'fra le bancarelle', se: fra('portoVisto'), chi: [['zaira', 26.6, 20, 'left'], ['ione', 24.8, 20, 'right']], cam: [25.7, 18.8],
    txt: `zaira n| Lezione uno. Se vuoi guardare una cosa, guarda quella accanto.
ione n| Perché?
zaira n| Perché nessuno ti chiede mai che cosa ci fai davanti alla cosa accanto.
| Ione guarda con molta attenzione un cesto di cipolle. Il venditore la ringrazia, commosso, e gliene regala una.
zaira s| ...Io ci ho messo tre anni.
ione n| Che cosa dovevo guardare, davvero?
zaira n| Il borsellino che aveva alla cintura.
ione n| Era vuoto. Aveva la faccia di chi ha un borsellino vuoto.
| Zaira ci pensa su. Poi torna indietro, e compra due cipolle. Le paga troppo, e non aspetta il resto.
zaira a| Non dirlo a nessuno.` },

  { id: 'pesce', map: 'portoventa', t: 'dove si vende il pesce', se: fra('portoVisto'), chi: [['runa', 41, 21.2, 'right'], ['goran', 43, 21, 'left']], cam: [42, 19.8],
    txt: `| Runa passa davanti ai banchi del pesce, e Grigio le cammina attaccato. Davanti a ogni cassa si ferma, e la scarta.
runa n| Ieri. L'altro ieri. Questo ha mentito anche da vivo.
| Il pescivendolo apre la bocca. Poi vede il lupo, e la richiude.
goran n| Quale.
runa n| Quello piccolo, in fondo. Sa di stamattina.
goran n| È piccolo.
runa n| Siamo in due che mangiano poco e uno che mangia te.
| Goran guarda Grigio. Grigio guarda Goran. Goran ne prende sei.
goran n| Per sicurezza.` },

  { id: 'spezie', map: 'portoventa', t: 'dallo speziale', se: fra('fosco'), chi: [['fosco', 18.6, 16.2, 'up'], ['nives', 20.2, 16.4, 'left']], cam: [19.4, 15],
    txt: `| Fosco e Nives escono dalla stessa bottega con lo stesso pacchetto. Se ne accorgono tutti e due nello stesso momento.
nives n| Belladonna.
fosco n| Belladonna.
| Una signora che passava decide di passare altrove.
nives n| Io, per gli occhi. Una goccia, a chi ha preso un colpo in testa.
fosco n| Io per smettere di averne paura, signorina. La tengo in cucina, in alto, con l'etichetta grande. Ogni mattina la guardo e non la uso.
nives n| E funziona?
fosco f| Da quattro giorni.
| Nives gli toglie il pacchetto di mano, lo soppesa, e glielo ridà.
nives n| Te ne hanno data meno. Torna dentro e fatti fare il peso giusto. Anche le buone intenzioni vanno dosate.` },

  { id: 'inchini', map: 'vostrad', t: 'vicino alla stufa grande', se: fra('saya'), chi: [['saya', 21.6, 22.6, 'right'], ['latta', 23.6, 22.6, 'left'], ['teo', 25.2, 23.2, 'left']], cam: [23.4, 21.4],
    txt: `| Saya ha urtato Latta con il gomito. Si inchina.
saya n| Chiedo scusa.
| Latta ci pensa. Poi si inchina anche lui, con un rumore di cassetto.
latta n| CHIEDO SCUSA.
saya s| Ma no. Sono stata io.
| E si inchina di nuovo, più in basso. Latta prende le misure, e scende di un dito in più.
teo n| No. No, no. Latta, non è una gara.
latta n| NON LO È. MA STO VINCENDO.
| Passa un tempo che a Vostrad basta a fare una fila. Dietro di loro, infatti, se n'è formata una.
saya f| Lei ha delle maniere bellissime. Chi gliele ha insegnate?
latta n| LEI. ADESSO.` },

  { id: 'rimedio', map: 'vostrad', t: 'al riparo dal vento', se: fra('dragan'), chi: [['dragan', 19.2, 28.2, 'right'], ['nives', 21, 28.2, 'left']], cam: [20.1, 27],
    txt: `dragan n| Con questo freddo, dottoressa, in aria c'è un rimedio solo.
nives n| Sentiamo.
dragan n| Grappa. Uno la beve, e poi la alita sugli altri. Scalda tutto l'equipaggio.
nives n| È la cosa più malsana che abbia mai sentito.
dragan f| Non si è mai ammalato nessuno!
nives n| Perché erano svenuti. Apri la bocca.
| Il capitano apre la bocca, per abitudine al comando. Nives ci mette dentro un cucchiaio di qualcosa di verde.
dragan s| ...Che cos'è?
nives n| Ortica. Scalda, e non si può alitare su nessuno, perché passa la voglia di aprire la bocca.
| Per un quarto d'ora, a Vostrad, c'è un silenzio nuovo.` },

  { id: 'fornaio', map: 'vostrad', t: 'dal fornaio', se: fra('selene'), chi: [['kasimir', 9.4, 20.6, 'up'], ['zaira', 11, 20.8, 'left']], cam: [10.2, 19.4],
    txt: `| Kasimir è fermo davanti a una finestra con la luce accesa. Dentro qualcuno batte la pasta su un tavolo.
zaira n| La svaligiamo o la guardiamo?
kasimir n| Da bambino uscivo di nascosto, per venire qui. Il fornaio mi dava un pane storto, e diceva che era un errore.
zaira n| E tu pagavi?
kasimir s| Naturalmente. Sempre.
zaira n| Allora non era un errore. Ne sbagliava uno al giorno, apposta.
| Kasimir apre la bocca. Poi conta, con le dita, un certo numero di anni.
kasimir t| Millecento pani storti.
| Zaira sbuffa. Bussa alla finestra, e alza due dita. Escono due pagnotte storte, tutte e due.
zaira g| Mangia, signorino. Questo si chiama avere un complice.` },

  { id: 'cappello', map: 'altariva', t: 'dal cappellaio', se: fra('amalia'), chi: [['amalia', 43.4, 23.6, 'right'], ['goran', 45.2, 23.6, 'left']], cam: [44.3, 22.2],
    txt: `| Amalia ha tre cappelli in mano e uno in testa. Goran è stato scelto perché ha le spalle larghe e ci si appoggiano le scatole.
amalia f| Allora? Questo dice «mistero» o dice «lutto»?
goran n| Dice pollo.
| Amalia va allo specchio della vetrina, e si guarda a lungo.
amalia n| ...È vero. Dice pollo.
amalia n| E questo?
goran n| Pollo bagnato.
amalia s| E questo?
| Goran ci mette più tempo. Poi, con due dita, le raddrizza la tesa.
goran n| Questo sta su.
amalia f| Ventidue anni di critici, e mi serviva un fabbro. Lo prendo. Anzi, prendo il pollo, per il secondo atto.` },

  { id: 'ringhiera', map: 'altariva', t: 'alla fontana', se: fra('milo'), chi: [['milo', 31.4, 20.4, 'right'], ['mela', 30, 20.8, 'right'], ['brando', 33.2, 20.6, 'left']], cam: [31.6, 19],
    txt: `milo f| È facilissimo! Basta camminare come se la riga...
mela f| ...fosse larga quanto una strada!
| Per terra hanno tirato una corda. È appoggiata sulle pietre, non c'è nemmeno un dito di vuoto.
brando n| Io peso come tutti e due messi insieme.
mela n| La corda non lo sa.
milo n| Se glielo dici, però...
mela n| ...ci rimane male.
| Brando ci sale sopra. Fa quattro passi, con le braccia larghe e la lingua fra i denti. Al quinto cade, da un'altezza di niente, con un rumore notevole.
brando n| È scivolosa.
milo r| È per terra!
brando d| Da capo. Chi ride paga da bere, e voi due bevete latte.` },

  { id: 'caffe', map: 'altariva', t: 'al tavolino d\'angolo', se: fra('amalia'), chi: [['fosco', 17.6, 31.8, 'right'], ['kasimir', 19.4, 32, 'left']], cam: [18.5, 30.6],
    txt: `| Fosco ha ordinato un caffè. Lo guarda da un po'.
kasimir n| Non è di suo gusto?
fosco n| È perfetto. È questo che mi disturba. Me lo ha portato un ragazzo che canticchiava.
kasimir n| Mi sembra una buona cosa.
fosco n| In ventidue anni, signor Vohl, nessuno mi ha mai dato le spalle mentre avevo una tazza davanti. Lui sì. Si è voltato e ha continuato a cantare.
| Kasimir pensa a che cosa si dice in questi casi. Il regolamento non lo prevede.
kasimir n| Posso sedermi?
fosco s| ...Accanto a me?
kasimir n| Ho una tazza anch'io. E ho le spalle stanche.
| Si siede di lato, a guardare chi passa. Fosco gli mette lo zucchero. Uno solo. Kasimir lo beve senza nemmeno annusarlo.` },

  { id: 'statua', map: 'altariva', t: 'davanti alla statua', se: fra('oreste'), chi: [['oreste', 20.6, 14.2, 'left'], ['saya', 22.3, 14.6, 'left']], cam: [20.9, 13],
    txt: `| Ser Oreste ha la mano sull'elsa. Davanti a lui c'è un vaso con un cespuglio tagliato a forma di cavaliere.
oreste d| Messere, mi avete guardato di traverso!
saya n| Ser Oreste. Credo che sia un bosso.
oreste n| Lo so, signorina. Ma a settantun anni ci si allena con chi sta fermo.
| Saya considera la cosa. Poi si mette accanto a lui, sfila la spada di due dita, e si inchina al cespuglio.
saya n| Le chiedo scusa in anticipo.
oreste f| Ah! Magnifico. Visto come è impallidito?
saya f| È il vento.
oreste n| È sempre il vento, signorina. E intanto, in cinquant'anni, non mi ha mai battuto nessun cespuglio.` },

  { id: 'pedinare', map: 'vostrad', t: 'dietro un angolo', se: fra('corvo'), chi: [['corvo', 30.2, 24.4, 'left'], ['vera', 28.4, 24.6, 'right']], cam: [29.3, 23.2],
    txt: `corvo n| Dottoressa. Mi sta seguendo da venti minuti.
vera s| No!
corvo n| Ha un cappotto giallo, e a ogni angolo saluta i sassi.
vera n| ...Volevo sapere come si fa. Lei lo fa così bene. È una ricerca.
corvo n| Regola uno. Non si cammina dietro a una persona. Si va dove sta andando lei, e si arriva prima.
vera n| E come si fa a sapere dove va?
corvo n| Si guarda che scarpe ha.
| Vera guarda le scarpe di lui. Poi le proprie. Dalla sinistra esce un filo di vapore.
vera n| Io vado a prendere un tè.
corvo g| Visto? Lo sapevo già. Gliel'ho ordinato.` },

  { id: 'biglietto', map: 'altariva', t: 'alla porta del teatro', se: fra('vera'), chi: [['ottavia', 24.6, 14.6, 'right'], ['dragan', 26.4, 14.6, 'left']], cam: [25.5, 12.6],
    txt: `| Ottavia ha in mano due biglietti, e li tiene come si tiene una prova.
ottavia n| Fila settima. Al centro, vicino al corridoio, lontano dalla colonna. Ho studiato la pianta.
dragan n| E l'altro?
ottavia n| È avanzato.
dragan s| A te non è mai avanzato niente in vita tua.
ottavia n| È un errore di calcolo. Succede.
| Il capitano si toglie il cappello, e si liscia la barba con la mano bagnata nella fontana.
dragan f| E che cosa si vede?
ottavia n| Una tragedia in cinque atti. Muoiono tutti.
dragan n| Bene. Allora ti tengo il posto. Per l'errore di calcolo.
| Ottavia guarda da un'altra parte. Dalla parte in cui non c'è niente da guardare.` },
];
// Quelle pronte in questa mappa (o ovunque, senza mappa): i compagni ci sono tutti, il momento è quello, non si sono ancora viste
export const pronteI = m => S.storia ? [] : INTANTO.filter(q => (!m || q.map === m) && !S.flags.intanto?.[q.id] && q.chi.every(([k]) => S.roster[k === 'teo' ? 'latta' : k === 'mela' ? 'milo' : k]) && q.se());
