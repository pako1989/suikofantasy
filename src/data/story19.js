// Il mondo dopo, capitolo 1: dialoghi e conti. ATTENZIONE: è il seguito della storia principale e ne contiene la fine.
// Due mondi possibili, secondo il finale da cui si continua: V() è «Venti fili», altrimenti «Silenzio».
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { visti, scrivi } from './finali.js';
import { chiudi, storia } from './storie.js';

export const PALCHI19 = {};
const palco = (C, id) => PALCHI19[id](C);
export const NOMI19 = { doraX: 'Dora', pesatriceX: 'La Pesatrice', arenX: 'Aren', arenX2: 'Aren' };
export const V = () => S.flags.mondo === 'venti';
// Per ogni cosa che arriva dal fiume ne sparisce una. Le due metà si trovano separatamente
export const COPPIE = {
  sale: { a: ['Una scarpa sinistra', 'Da bambina, nuova di bottega. In paese nessuno ne ha perse.'], m: ['Il sale', 'Tutto quello della locanda, in una notte. I barattoli sono al loro posto.'] },
  minuto: { a: ['Una locandina', '«Gran Festa del Ponte Dritto.» A Ponteluce il ponte non è mai stato dritto.'], m: ['Il minuto prima di mezzogiorno', 'Dopo le undici e cinquantotto è mezzogiorno. Sara ha controllato tre volte.'] },
  parola: { a: ['Un cestino da merenda', 'Per due persone. Il pane è ancora caldo.'], m: ['Una parola', 'Quella del coso per la pioggia. Non la ricorda più nessuno.'] },
  pagina: { a: ['Due cucchiai', 'Legati insieme con una benda vecchia. Uno è un po\' storto.'], m: ['La pagina uno', 'Il quaderno di Nives comincia dalla due.'] },
};
export const arrivata = k => !!S.flags.arr?.[k], mancata = k => !!S.flags.man?.[k], coppia = k => arrivata(k) && mancata(k), coppie = () => Object.keys(COPPIE).filter(coppia).length;
const nota = (dove, k) => { const q = dove === 'arr' ? 'a' : 'm'; if (S.flags[dove]?.[k]) return; (S.flags[dove] ||= {})[k] = 1; ui.toast(`${q === 'a' ? 'È arrivato' : 'È sparito'}: <b>${COPPIE[k][q][0]}</b>`); };
export const tutteTre = () => ['sale', 'minuto', 'parola'].every(arrivata);
const dopoTrovata = () => { if (tutteTre() && !F('sera')) { set('sera'); return true; } };

// ================================================================ 1. Il ponte
export async function inizio(C) {
  await C.card('Il mondo dopo', 'Capitolo uno. Quello che porta il fiume', 4200); await palco(C, 'ponte'); C.music('villaggio'); await C.fade(0, 1400);
  await D(C, V() ? `| Un autunno dopo. Il ponte di Ponteluce è ancora storto. Ci sono state tre proposte per raddrizzarlo, e tre risse.
    | Aren fa le mappe. È un mestiere tranquillo: si va in un posto, si guarda, si disegna. Da una settimana, però, la mappa di Ponteluce non viene.
    aren a| Ventitré. Ieri le case erano ventidue. Ho contato anche il pollaio.
    ione n| Magari è cresciuta.
    aren n| Le case non crescono, Ione.
    ione f| Io fino a un anno fa non sapevo di avere le ginocchia. Non escludo niente.
    | Si sono conosciuti in primavera, su questo ponte, con un piede pestato. Da allora lei gli tiene il righello. Male.
    ione s| Aren. Lo sente anche lei, il fiume?
    aren n| Perché mi dai del lei?
    ione n| Non lo so. Era una frase da lei.
    @emote ione …
    ione n| Sta portando qualcosa. Ha il passo di uno con le braccia piene.` : `| Un autunno dopo. Il ponte di Ponteluce è ancora storto. Ci sono state tre proposte per raddrizzarlo, e tre risse.
    | Aren fa le mappe. È un mestiere tranquillo: si va in un posto, si guarda, si disegna. Da una settimana, però, la mappa di Ponteluce non viene.
    aren a| Ventitré. Ieri le case erano ventidue. Ho contato anche il pollaio.
    | Lo dice ad alta voce, verso destra. A destra c'è il parapetto. Succede, ogni tanto. Il parapetto è molto educato e non risponde.
    aren n| ...Va bene. Ventitré.
    | Sul pilone c'è il segno di cera di una lanterna. Ne parte una ogni primavera. Una sola.
    @wait 500
    | Sotto, l'acqua fa un rumore diverso dal solito. Ha il passo di uno con le braccia piene.`);
  C.sfx('door'); await D(C, `@walk brando 24.4 18.4 80
    brando a| Aren! Chi ha preso il sale?
    aren s| Quale sale?
    brando a| TUTTO il sale! Undici barattoli! Ieri sera erano pieni, stamattina sono puliti come se li avesse leccati una capra!
    aren n| C'è una capra?
    brando n| Ho controllato. Ha un alibi.
    | Brando ha la locanda, dodici tavoli e un grembiule pulito. Per lui la minestra senza sale è una faccenda di ordine pubblico.
    brando d| Tu giri, guardi, disegni. Guarda in giro. Se c'è qualcosa che non torna, qui intorno, la trovi tu.
    aren n| Ventitré case.
    brando n| Che?
    aren d| Niente. Vengo con te.`);
  C.obj('Gira per Ponteluce: cerca quello che c\'è di troppo e quello che manca'); set('giro');
}

// ================================================================ 2. Quello che c'è di troppo, quello che manca
export const trova = {
  sale: async C => { await D(C, `| Impigliata fra i sassi c'è una scarpa. Sinistra, piccola, con il fiocco. È nuova. La suola non ha mai toccato terra.
    brando n| Lina ha perso una scarpa?
    aren n| Lina ne perde una al giorno. Ma sono sempre le destre.
    | È asciutta. Era nel fiume, ed è asciutta.`); nota('arr', 'sale'); return dopoTrovata(); },
  minuto: async C => { await D(C, `| Sul palo c'è un foglio che ieri non c'era. Colori vivaci, colla fresca.
    | «PONTELUCE. GRAN FESTA DEL PONTE DRITTO. Quarantatreesima edizione. Si balla.»
    brando a| Dritto?! Chi è il deficiente?
    aren n| Quarantatré edizioni. Brando, il ponte ha un anno e mezzo.
    brando n| E non è dritto.
    aren n| E non è dritto.`); nota('arr', 'minuto'); return dopoTrovata(); },
  parola: async C => { await D(C, `| Un cestino da merenda, posato sull'erba con molta cura. Due bicchieri, due tovaglioli, una pagnotta spezzata a metà.
    brando s| È calda.
    aren n| Allora qualcuno l'ha lasciato adesso.
    brando n| Aren. Questa è la mia ricetta. Il taglio sopra lo faccio solo io. ...Io stamattina non ho fatto il pane.
    | Si guardano. Poi guardano il cestino. Nessuno dei due ha più molta fame.`); nota('arr', 'parola'); return dopoTrovata(); },
};
export const manca = {
  sale: async C => { await D(C, `| Undici barattoli, in fila, con l'etichetta. Dentro non c'è niente. Nemmeno un granello negli angoli.
    brando n| Un ladro ne fa cadere un po'. Sempre. Ne ho conosciuti.
    aren n| E allora?
    brando t| Allora non l'hanno rubato. Non c'è più e basta. È diverso.`); nota('man', 'sale'); },
  minuto: async C => { await D(C, `donna n| Aren, tu che sai contare. Quanto fa cinquantotto più uno?
    aren n| Cinquantanove.
    donna a| Ecco! Lo dico anch'io! Da tre giorni suono la campana a mezzogiorno. Alle undici e cinquantotto sputo sulle mani. Alle undici e cinquantanove prendo la corda. E invece no! Sputo sulle mani, ed è mezzogiorno!
    brando n| Sarà l'orologio.
    donna n| Ho provato con la meridiana. L'ombra fa un saltino. Così.
    | Fa vedere il saltino. È un saltino molto preciso.
    donna t| È un minuto solo, lo so. Ma era quello in cui mi preparavo.`); nota('man', 'minuto'); },
  parola: async C => { await D(C, `contadino a| Domani piove, e io sono senza... senza il... Aren, aiutami. Il coso.
    aren n| Quale coso?
    contadino a| Il tetto! Quello col manico! Che si apre!
    aren n| Ma sì. Il... 
    @emote aren …
    aren s| Il...
    brando g| Dilettanti. Si chiama...
    @emote brando …
    brando s| ...
    contadino t| Vedete? Ce l'ho in mano. Lo apro, funziona. Ma se devo chiederlo in prestito, non so come si fa.
    | Resta in piedi al sole, sotto il suo coso, con aria offesa.`); nota('man', 'parola'); },
  pagina: async C => { await D(C, `| Un quaderno di scuola, foderato bene. Sulla copertina: «Nives Kosel. Perché voglio fare il medico». La prima pagina è la numero due. Non è strappata: non c'è.
    ${V() ? `nives n| Non sono affari tuoi. ...Comincia con «e quindi». L'ho letto cento volte. E quindi *cosa*?
    aren n| Non te lo ricordi?
    nives t| È da più di un anno che ci penso. So fare tutto. Non so perché ho cominciato.` : `nives n| La settimana scorsa c'era.
    aren n| Che cosa diceva?
    nives t| È questo, il punto. So che lo sapevo. Comincia con «e quindi». E quindi *cosa*, Aren?
    | Lui lo sa. Apre la bocca. Poi guarda il quaderno, e la richiude: certe cose non è il caso di dettarle.`}`); nota('man', 'pagina'); },
};

// ================================================================ 3. La rete
export async function riva(C) {
  await palco(C, 'riva'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| Il sole va giù. Sotto il ponte c'è la rete di Ugo, quella per le trote. Stasera è tesa. Tesa tanto.
    brando n| Trota grossa.
    aren n| Brando. La trota sta contando.
    | È vero. Dalla rete viene una voce piccola, paziente.
    doraX c| Quaranta. Quarantuno. Quarantadue.
    @wait 500
    doraX c| Quarantatré.
    @pose doraX - ; emote doraX !
    doraX s| ...Dove siete?
    | È una bambina in una tinozza da bucato. Avrà sette anni. Ha una sciarpa rossa troppo lunga e un piede scalzo. Il sinistro.
    doraX f| Trovati! Ah, no. Voi non giocavate.
    aren n| A che cosa?
    doraX n| A nascondino. Si conta fino a cento con gli occhi chiusi. Io ero a quarantatré, e poi c'era il fiume.
    aren n| E chi si era nascosto?
    doraX n| Tutti.
    @sfx wind ; shake .2`);
  C.music('brina'); await D(C, `| Dietro la tinozza l'acqua si apre. Non c'è un buco: c'è il *posto* di un buco. Ha due braccia e viene verso di lei.
    brando d| Quello non è una trota.
    aren d| Dora... come ti chiami? Sali sul ponte!
    doraX s| Dora! Come fai a saperlo?
    aren s| Non lo so!`);
  await C.battle('rivaX'); C.music('ninna');
  await D(C, `| Le cose senza forma si richiudono, una alla volta. Dove stavano resta un odore di cassetto vuoto.
    doraX f| Zio Brando, sei fortissimo! Fallo ancora!
    brando s| ...Zio?
    doraX n| Hai i capelli più scuri. Ti stanno bene.
    @passo aren doraX 1
    doraX t| Ahi. Il braccio no.
    | Il braccio è gonfio dal gomito in giù. Lei lo guarda con curiosità, come se fosse di un'altra.
    brando n| Va bene. Prima si mangia, poi si capisce. Ha sempre funzionato in quest'ordine.
    | Se la mette sulle spalle. Lei gli prende un orecchio, senza guardare, come si prende la maniglia di casa propria.`);
}

// ================================================================ 4. Ventidue
export async function cena(C) {
  await C.fade(1, 700); await palco(C, 'cena'); C.music('festa'); await C.fade(0, 1000);
  await D(C, V() ? `| Quella sera, alla locanda. Il tavolo storto è apparecchiato da stamattina.
    fosco n| Ventidue coperti, signore. Ieri erano ventuno. Mi sono corretto da solo mentre piegavo i tovaglioli, e non saprei dirle il motivo.
    brando n| Io la minestra l'ho fatta per ventidue. Senza sale, ma per ventidue.
    latta n| IO E TEO ABBIAMO GIÀ CENATO. DUE VOLTE. PERÒ VOLENTIERI.` : `| Quella sera, alla locanda. Il tavolo storto è quello grande. Di solito restano sedie vuote, e nessuno dice niente.
    brando n| Ventidue scodelle. Ne faccio sempre ventuno. Stamattina ho contato, e ne avevo prese ventidue.
    aren n| Per chi è quella in più?
    brando n| Che ne so. L'ho lavata lo stesso.
    | Vicino alla finestra c'è Latta, seduto. La luce azzurra dietro il vetro è spenta da un anno e mezzo. Teo gli ha messo un tovagliolo.
    teo n| Oggi minestra, Latta. Senza sale. Fa schifo. Te lo racconto meglio dopo.`);
  await D(C, `| Dora si arrampica sulla sedia in fondo. Non chiede qual è la sua. Mangia con la sinistra e guarda tutti, uno per uno, con molta attenzione.
    doraX n| È quasi uguale.
    aren n| A che cosa?
    doraX n| A casa. Però da noi il ponte è dritto. E zio Brando fa i biscotti a forma di papera.
    brando s| Io non so fare i biscotti a forma di papera.
    doraX n| Neanche lui. Si vede che sono papere perché lo dice.`);
  await D(C, V() ? `doraX f| E c'è la signora Ione che suona l'organetto. Lei è uguale uguale.
    ione s| Io? Io non so suonare niente.
    doraX n| Dice sempre che sono in ritardo.
    @emote ione !
    | Ione appoggia il cucchiaio. Si guarda le dita. Si stanno muovendo da sole, piano, sul bordo del tavolo.
    ione n| ...Aren. Io questa canzone la so.
    aren n| Quale canzone?
    ione t| Non lo so. Ma so come finisce.` : `doraX f| E c'è la signora coi capelli blu, che suona l'organetto. Dov'è?
    | Un cucchiaio si ferma a mezz'aria. Poi un altro. Alla locanda non si sente più niente.
    @wait 700
    doraX n| Dice sempre che sono in ritardo. Oggi non c'è?
    aren t| ...No. Oggi no.
    doraX n| Domani?
    | Aren piega il tovagliolo. Lo piega ancora. Diventa piccolissimo.
    aren n| Come sta?
    doraX f| Bene! Ha le dita sempre fredde. E pesta i piedi, quando balla.
    aren f| No. Quello sono io.`);
  C.music('memoria'); await D(C, `doraX n| Ah. Ho una lettera per voi. Me l'hanno messa in tasca, credo. Io non so ancora leggere le lunghe.
    | È un foglio piegato in quattro. La scrittura è storta, veloce, con le *t* che sembrano spade. Aren la guarda e gli si secca la bocca.
    | «Se ne avanza qualcuno, fategli posto. Quando vengono a pesare, non rispondete all'appello.»
    brando n| È la tua scrittura.
    aren s| È la mia scrittura.
    brando n| E quando l'avresti scritta?
    aren s| Mai.
    | In fondo c'è una data. Il giorno è domani. L'anno non esiste.
    @wait 500`);
  await D(C, `doraX c| Uno. Due. Tre...
    | Si è addormentata con la testa sul pane. Il braccio, sulla tovaglia, è ancora più gonfio.
    brando n| Ci vuole un medico.
    ${V() ? `fosco n| Ce n'è una all'Ansa, a valle. Cura chi arriva, su una barca. Dicono che sia bravissima e che abbia un carattere tremendo.
    aren n| Kosel.
    brando n| La conosci?
    aren n| Da quando eravamo alti così. Stesso forte, stesse punizioni. Poi un giorno ci siamo ritrovati a un bivio, tutti e due con lo zaino, e nessuno dei due sapeva come ci fossimo arrivati. Ci siamo salutati. Che stupidi.` : `aren n| Nives.
    brando n| È all'Ansa da questa primavera. Non risponde alle lettere.
    aren n| Risponde. Scrive «sto bene», e sottolinea «bene».
    brando n| Ah. Allora sta male.
    | Da quando le pietre sono spente, un medico ha solo le mani. A volte non bastano. Una volta, in marzo, non erano bastate. Il giorno dopo lei aveva preso la borsa ed era scesa lungo il fiume.`}
    aren d| Domattina la portiamo laggiù.
    ${V() ? `ione n| Io resto. Se il fiume ne porta un altro, qualcuno deve pur dirgli che non è in ritardo.` : `teo n| Io resto. Se il fiume ne porta un altro, lo tiriamo su io e la rete. A Latta racconto tutto.`}`);
  await C.fade(1, 1100); await C.card('Quella notte', 'Un altro ponte, un\'altra festa', 3200);
}

// ================================================================ 4 bis. Nascondino: si guida Dora, nel suo mondo. Chi viene trovato, sparisce
export const NASCOSTI = { brando: 'botteX', ione: 'bancoX', nives: 'fienoX' };
export const trovato = k => !!S.flags.nasc?.[k], trovati = () => Object.keys(NASCOSTI).filter(trovato).length;
const LUCE = ['festa', 'festa', 'notte', 'brinaS'];
export const luceSogno = () => LUCE[trovati()];
export async function sogno(C) {
  await palco(C, 'sogno'); C.music('festa'); await C.fade(0, 1200);
  await D(C, `| Ponteluce, la sera della festa. Il ponte è dritto. Dora ha due scarpe e gli occhi coperti.
    doraX c| Novantotto. Novantanove. CENTO!
    @face doraX down
    doraX f| Chi è fuori è fuori, chi è dentro è dentro! Arrivo!
    @emote arenX …
    arenX f| Tre. Si sono nascosti in tre. Io faccio la tana.
    doraX g| Bari sempre, tu. Dimmi solo acqua o fuoco.
    arenX f| Quello posso farlo.
    | È seduto sul parapetto. Ha la sciarpa rossa, i capelli lunghi e una faccia di chi non dorme da un pezzo. Il braccio sinistro è storto. Sorride moltissimo.`);
  C.obj('Nascondino: trova chi si è nascosto');
}
// Quanto è vicino il prossimo nascondiglio
export const acqua = d => d < 6 ? 'Fuoco!' : d < 13 ? 'Fuochino.' : 'Acqua.';
export const PRESI = {
  brando: C => D(C, `@arriva brando 17.4 9.6 down
    brando r| No! Come hai fatto?!
    doraX r| Ti si vedevano le spalle! Ti si vedono sempre le spalle, zio!
    brando f| È la botte che è piccola. Vieni, ti ho tenuto una papera.
    | Le mette in mano un biscotto. Ha quattro zampe.
    doraX n| È una papera?
    brando n| È una papera.`),
  ione: C => D(C, `@arriva ione 20.2 23 down
    ione s| Oh. Eccoti. Sei in ritardo.
    doraX f| Ti ho sentita suonare!
    ione n| Non stavo suonando.
    doraX n| Con le dita. Sul banco.
    ione f| ...Allora mi sono fatta trovare da sola. Che sciocca.
    | Le sistema la sciarpa. Due giri. Ha le dita fredde, e ci mette più del necessario.
    ione t| Dora. Qualsiasi cosa succeda, tu conta. Sei bravissima a contare.`),
  nives: C => D(C, `@arriva nives 41 30.4 down
    nives a| Ho il fieno nelle MUTANDE!
    doraX r| L'hai detto!
    nives n| Non ho detto niente. È un termine medico.
    | Le controlla le ginocchia, le mani, le orecchie. Controlla tutto due volte.
    nives t| Perfetta. Sei tutta intera. ...Brava.
    doraX n| Perché piangi?
    nives n| È il fieno.`),
};
export const DOPO = { brando: `| Dora morde la papera. Quando si volta, zio Brando non c'è più.
    doraX f| Si è rinascosto! Che imbroglione!
    | L'insegna della locanda dondola. Dentro non c'è più nessuno che canta.`, ione: `| Dora fa un giro su sé stessa, per far volare la sciarpa. Alla fine del giro è sola.
    doraX n| ...Signora Ione? Non vale, se vi rinascondete!
    | L'organetto, da qualche parte, tiene una nota. Poi la lascia andare.`, nives: `| Dora chiude gli occhi per starnutire. Li riapre. C'è solo il fieno.
    doraX t| Ehi. Così non è divertente.` };
export async function tana(C, sveglio) {
  if (trovati() < 3) return D(C, [`arenX f| Io sono la tana. La tana non si trova: ci si torna.`, `arenX f| Ne mancano due. Vai, vai. Io sto qui.`, `arenX t| Ne manca una. ...Fai con calma, Dora. Non c'è fretta. Fai con tutta la calma che vuoi.`][trovati()]);
  await palco(C, 'tana'); C.music(null); await C.fade(0, 900);
  await D(C, `| La musica è finita. Le lanterne sono accese, ma non c'è nessuno sotto. Il paese arriva fino alla locanda. Dietro la locanda non c'è niente. Nemmeno il buio.
    doraX t| Li ho trovati tutti. Però poi non ci sono.
    arenX f| Perché sono bravissimi. Sai che cosa facciamo? Ricominciamo.
    doraX n| Tu ti nascondi?
    arenX n| Anch'io. Questa volta tutti. È la partita grande.
    @passo arenX doraX 1
    | Si toglie la sciarpa e gliela mette. È troppo lunga. La gira due volte, e ne avanza ancora.
    arenX f| Conta fino a cento. Con gli occhi chiusi. Chiusi bene. Non si sbircia, qualsiasi cosa senti. Promesso?
    doraX n| E se arrivo a cento e non vi trovo?
    @wait 900
    arenX t| Allora ti trova qualcun altro.
    arenX f| È una regola nuova.
    @pose doraX cast
    doraX c| Uno. Due. Tre. Quattro.`);
  await C.fade(1, 1500);
  // Qui si vede quello che vede lei: niente
  await D(C, `doraX c| Undici. Dodici. Tredici.
    @sfx door
    | Un foglio strappato. Una matita che scrive in fretta.
    doraX c| Ventisei. Ventisette. Ho sentito! Stai barando!
    | Due braccia la sollevano. Uno dei due è storto. Sotto i piedi c'è qualcosa che dondola. Una scarpa cade nell'acqua, e nessuno la raccoglie.
    doraX c| Trentanove. Quaranta.
    | Una mano sulla testa. Resta lì.
    doraX c| Quarantuno. Quarantadue.
    @wait 900
    doraX c| Quarantatré.
    @sfx bell`); C.flash(); await C.wait(900); sveglio(); await sveglia(C);
}
async function sveglia(C) {
  await palco(C, 'sveglia'); C.music('triste'); await C.fade(0, 1200);
  await D(C, `| Mattina. Dora è seduta sul letto, con il braccio in grembo. Non piange. Pensa, che è peggio.
    doraX n| Zio Aren. Tu lo sai, dove si sono nascosti?
    | Aren ha in mano la lettera. Ha passato la notte a guardarla. Le *t* che sembrano spade. La riga che sale verso destra. E, in un angolo, un cerchio umido che sulla carta si era asciugato da poco.
    aren t| ...È un posto difficile.
    doraX n| Allora sono stati bravi.
    aren t| Bravissimi.
    @wait 500
    | La casa numero ventitré, dalla finestra, si vede bene. Da stamattina ha una maniglia.`);
  await C.fade(1, 700); set('mattina'); C.obj('Porta Dora dal medico dell\'Ansa: la strada a sud, sulla riva est');
}
// La casa di troppo: è quella di Dora
export async function casa23(C) {
  if (!F('mattina')) return D(C, `| La casa numero ventitré. È bella, con le tende gialle. Non ha la maniglia. Aren è sicuro che ieri qui ci fosse un prato.`);
  await C.fade(1, 260); C.sfx('door'); C.goto('casaX', 7, 8.4, 'up'); C.save(); await C.fade(0, 300);
  if (F('casa23')) return; set('casa23'); C.scene();
  await D(C, `doraX f| È casa mia! Cioè. È casa mia *qui*.
    brando n| Come ha fatto a passare dal fiume?
    aren n| Non lo so. Forse le case sanno nuotare meglio di noi.
    doraX n| La mia sedia è quella bassa. Quella alta è di zio Aren. Lui dice che la sua è la tana.`);
}
export const casa = {
  disegno: C => D(C, `| Un disegno a pastello, appeso con quattro chiodi, perché non scappi. «LA MIA FAMILIA». Ventidue persone in fila su un ponte dritto. Si riconoscono tutte, più o meno: Brando è un quadrato.
    aren n| E questo chi è, in fondo? Senza faccia.
    doraX n| È quello col libro. Viene quando finisce la festa. Sa i nomi di tutti.
    brando n| Come si chiama?
    doraX n| Non me l'ha detto. Però mi ha chiesto il mio.`),
  muro: C => D(C, `| Sullo stipite ci sono delle tacche, con la data. Dora a tre anni. Dora a quattro. Dora a sette. Sopra, a matita, una tacca più alta. «Dora a otto, vedrai.»
    @wait 500
    | È la stessa calligrafia della lettera. Aren si stringe la sciarpa, anche se dentro non fa freddo.`),
};

// ================================================================ 5. La chiusa a contrappeso
const PESI = [['L\'ancora', 7], ['Il secchio di sabbia', 5], ['La campana rotta', 4], ['Il sasso piatto', 3]], META = 12;
export async function chiusa(C) {
  if (F('chiusa')) return D(C, `| I piatti sono pari. La passerella è giù, e cigola di soddisfazione.`);
  if (!F('chiusaVista')) { set('chiusaVista'); await D(C, `| Una bilancia grande come un carro. Da una parte c'è un blocco di pietra, con un numero: 12. Dall'altra, un piatto vuoto. La passerella è alzata.
    brando n| Una volta ci pesavano le barche. Il piatto scende, la passerella scende. Bisogna fare dodici giusto. Se è troppo, torna su.
    doraX n| Se ci salgo io?
    brando n| No.
    doraX n| Peso quattordici chili e due etti.
    aren n| Come fai a saperlo?
    doraX n| Me l'hanno detto mentre dormivo.`); }
  let su = [];
  for (;;) {
    const tot = su.reduce((a, i) => a + PESI[i][1], 0); if (tot === META) break;
    if (tot > META) { C.sfx('door'); await D(C, `| Il piatto va giù di colpo, la passerella sbatte e si rialza. Troppo. ${su.length > 2 ? 'Brando dice una parola che Dora chiede di ripetere.' : 'Si ricomincia da vuoto.'}`); su = []; continue; }
    const L = PESI.map((p, i) => [p, i]).filter(([, i]) => !su.includes(i)), r = await C.choose(`Sul piatto: ${tot}. Servono ${META}. Che cosa ci metti?`, [...L.map(([p]) => `${p[0]} (${p[1]})`), su.length ? 'Svuota il piatto' : 'Lascia stare']);
    if (r === L.length) { if (!su.length) return; su = []; continue; } su.push(L[r][1]); C.sfx('ok');
  }
  C.sfx('smash'); C.shake(.3); set('chiusa');
  await D(C, `| I due piatti dondolano, ci pensano, si fermano pari. Dall'altra parte della chiusa la passerella scende con un tonfo.
    doraX f| Ancora!
    aren n| Un'altra volta.
    | Sul blocco di pietra, sotto il 12, qualcuno ha scritto a matita una colonna di numeri. Gli ultimi sono freschi. 1 scarpa. 1 cestino. 1 bambina.`);
  C.obj('Attraversa la passerella, a est, fino all\'Ansa');
}

// ================================================================ 6. Due cucchiai
export async function nives(C) {
  await palco(C, 'nives'); C.music('villaggio'); await C.fade(0, 800);
  await D(C, `| Una barca tirata in secco, con dentro un letto, un fornello e una fila di boccette in ordine di antipatia.
    nives n| Chi è il ferito? Lei? Sul letto. Voi due, contro la parete. Non toccate niente. *Aren, ho detto niente.*
    aren s| Non ho toccato!
    nives n| Stavi per farlo.
    @walk nives 7.4 5.6 60
    ${V() ? `| Non si vedono da più di un anno. Lei non dice ciao. Gli raddrizza il bavero passando, senza accorgersene, e poi si guarda la mano.
    nives n| ...Ti sei fatto crescere i capelli. Male.` : `| Non si vedono da marzo. Lei non dice ciao. Gli raddrizza il bavero passando, e per un attimo la mano resta lì.
    nives n| Dormi?
    aren n| Abbastanza.
    nives n| Bugiardo.`}
    doraX n| Tu sei la dottoressa che dice le parolacce?
    nives s| ...Chi gliel'ha detto?
    doraX f| Tu!
    @wait 400
    nives n| È una frattura. Pulita. Va steccata. Io le stecche le ho finite ieri: è arrivato un signore che cercava una casa dove, a sentir lui, abitava da sempre. C'è un pollaio. È caduto dal pollaio.
    brando n| Ne arrivano altri?
    nives n| Cose, soprattutto. Il fiume le butta qui, sul molo. Io ci inciampo. Aren, fuori: due cose dritte, lunghe così. Fai in fretta.`); set('nives1'); C.obj('Cerca sul molo due cose dritte per steccare il braccio di Dora');
}
export async function cucchiai(C) {
  await D(C, `| Fra una gabbia per uccelli e un tamburo, avvolti in una benda ingiallita, ci sono due cucchiai di legno. Uno è un po' storto.
    aren n| Dritte, ha detto. ...Quasi.
    | Li prende. Il braccio gli fa male di colpo, il sinistro, quello che sente la pioggia. Non piove.
    ${V() ? `brando n| Che hai?
    aren n| Niente. È storto da quando ero piccolo. Me lo steccò qualcuno.
    brando n| Chi?
    aren n| Non me lo ricordo. Qualcuno non bravissimo, vista la riuscita.` : `| Avevano otto anni. Lui era caduto da un muro per far ridere lei. Lei non aveva riso. Era andata in cucina, aveva preso la prima cosa lunga che aveva trovato, e per tutta la notte aveva stretto bende.
    aren t| Brando. Li ho già visti.
    brando n| Dove?
    aren t| Addosso.`}`); nota('arr', 'pagina'); set('cucchiai'); C.obj('Porta i cucchiai a Nives');
}
export async function stecca(C) {
  await palco(C, 'stecca'); C.music('memoria'); await C.fade(0, 800);
  await D(C, `aren n| Due cose dritte.
    nives a| Sono *cucchiai*.
    aren n| Lunghi così.
    | Lei sospira, li prende, li gira. E si ferma. Il pollice le è andato da solo sul punto storto.
    @wait 600
    ${V() ? `nives n| ...Questa benda è fatta malissimo. È un nodo da bambini.
    aren n| Però ha tenuto.
    nives n| Non doveva. A guardarlo, non doveva proprio. Chi l'ha fatto non sapeva niente. Aveva solo deciso che teneva.
    @emote nives …
    | Guarda il braccio sinistro di Aren. Guarda i cucchiai. Fa due conti. Ha sempre odiato i conti che tornano senza spiegazione.
    nives s| Aren. Quando te lo sei rotto, chi...
    aren n| Non me lo ricordo. E tu?
    nives t| No. No, io no.
    | Nessuno dei due dice altro. Ma lei adesso ride piano, dal naso, come faceva al forte prima di una punizione.` : `nives t| Questi li avevo buttati.
    aren n| Li avevi restituiti alla cuoca. Ti rincorse per tutto il cortile.
    nives t| Il giorno che ho capito che cosa volevo fare. ...*E quindi.* Ecco che cos'era. E quindi.
    @wait 500
    nives t| A marzo ho perso un ragazzo, Aren. Una febbre. Con le pietre ci avrei messo un minuto. Ho pensato: allora non ero io. Erano le pietre.
    aren n| Qui le pietre non c'erano.
    nives n| Dove?
    | Lui si tira su la manica sinistra. Il braccio è storto. Funziona da quindici anni.`}`);
  await D(C, `doraX n| Fa male?
    nives n| Sì. Adesso fa male e poi passa. Non ti dico bugie. Conta.
    doraX n| Fino a quanto?
    nives d| Finché non ho finito.
    doraX c| Uno. Due. Tre...
    | Stringe la benda. Le mani di Nives sono veloci, sicure e un po' arrabbiate. Alla fine fa un nodo. È un nodo da bambini.
    doraX f| Ventuno! È dritto?
    nives f| È un po' storto. Tiene.
    @sfx bell
    @emote brando !
    | Fuori suona una campanella. Piccola, d'ottone. Quella che si suona al banco di un ufficio quando non c'è nessuno.`); set('steccata'); C.obj('Fuori suona una campanella. Quando siete pronti, uscite sul molo');
}

// ================================================================ 7. La Pesatrice
export async function pesata(C) {
  await C.fade(1, 700); await palco(C, 'pesata'); C.music('varco'); await C.fade(0, 1000);
  await D(C, `| In mezzo al molo c'è un tavolino. Sul tavolino una bilancia. Dietro, una signora in grigio, con i capelli color ottone, che non fa ombra.
    pesatriceX n| Buonasera. Vi rubo poco tempo. Un minuto, l'ho già preso.
    aren n| Lei chi è?
    pesatriceX n| Io peso. Non è un mestiere simpatico, ma qualcuno deve. Il vostro mondo, stamattina, faceva quattordici chili e due etti di troppo.
    | Guarda Dora. Lo fa con gentilezza, come si guarda un pacco con l'indirizzo sbagliato.
    doraX n| Sono io, quella?
    pesatriceX n| Sì, cara. Tu, una scarpa, un cestino. Venite da un mondo che è finito. Ce ne sono stati tanti, sai. Quando il conto si è fermato, nessuno ha pensato a quello che avanzava.
    ${V() ? `brando n| Quale conto?
    pesatriceX n| Ah. Voi non ve lo ricordate. È meglio così, credetemi.` : `nives s| Quale conto. *Quel* conto?
    pesatriceX n| Quello. Avete detto «domani», e avete fatto bene. Ma il domani è uno solo. Le briciole sono novantanove.`}
    pesatriceX n| Ogni cosa che arriva pesa, e il mondo, per stare pari, lascia cadere qualcos'altro. Il sale. Un minuto. Una parola. Oggi sono cose piccole.
    nives d| E domani?
    pesatriceX n| Domani, una persona. Non scelgo io. Cade quella più vicina al bordo.
    @wait 500
    pesatriceX n| Perciò me la date, io la rimetto dov'era, e voi riavete il sale. È giusto. Ho controllato due volte.
    aren n| Dov'era *che cosa* c'è, adesso?
    | La signora abbassa gli occhi sulla bilancia. È la prima volta che ci mette un po'.
    pesatriceX t| Niente.
    doraX n| Neanche quelli che si erano nascosti?
    @wait 700
    pesatriceX t| No, cara. Neanche loro.
    | Dora ci pensa. Poi, con la mano buona, prende il dito mignolo di Nives.
    doraX t| Allora non finisco di contare.
    @passo brando pesatriceX 1
    brando d| Signora. Io ho lavato una scodella in più. Non la rimetto via.
    nives d| È una mia paziente. Il braccio va tenuto fermo tre settimane. Qui.
    aren d| E la lettera dice di non rispondere all'appello.
    pesatriceX s| Quale lettera?
    @emote pesatriceX !
    pesatriceX n| ...Capisco. Allora devo pesare anche voi. Vi chiedo scusa in anticipo.`);
  if (!S.roster.nives) { S.roster.nives = S.flags.nivesX; delete S.flags.nivesX; await C.join('nives'); if (!S.party.includes('nives')) S.party.push('nives'); C.heal(); }
  await C.battle('pesatriceX'); await bilancia(C);
}
async function bilancia(C) {
  await palco(C, 'bilancia'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| La signora si aggiusta il colletto. Non è ferita. È spettinata, e sembra la cosa più grave che le sia capitata da secoli.
    pesatriceX n| Non si vince contro una bilancia. Si può solo stancarla.
    | Sul tavolino i due piatti si muovono ancora. Da una parte c'è una scarpa piccola, col fiocco. L'altra è vuota.
    pesatriceX n| Però posso aspettare che ci mettiate qualcosa voi. Non è previsto. Non è nemmeno vietato. Nessuno me l'aveva mai chiesto.`);
  const L = [['«Qualcosa di mio.»', 0], ['«Niente. Che resti storta.»', 1]]; if (coppie() === 4) L.push(['«Non sono due conti. È uno solo.»', 2]);
  const r = L[await C.choose('Che cosa mette Aren sull\'altro piatto?', L.map(q => q[0]))][1]; S.flags.sceltaX = r;
  await D(C, [`| Aren si sfila dalla spalla il tubo di cuoio. Dentro c'è la mappa della Marca. Ci lavora da un anno e mezzo. Mancava Ponteluce.
    brando s| Aren, no. Ci hai consumato due paia di stivali.
    aren n| Tanto non veniva.
    | La posa sul piatto. Pesa pochissimo, un foglio. Eppure il piatto scende, e scende, e si ferma pari.
    pesatriceX s| Quattordici chili e due etti.
    aren n| C'erano dentro parecchie salite.
    pesatriceX n| Non la riavrà. E ne arriveranno altri. Ha solo una mappa.
    aren d| Ne disegno un'altra. Con ventitré case.`, `aren n| Niente.
    pesatriceX s| Come sarebbe, niente?
    aren n| Che penda. Da noi pende tutto. La locanda, il ponte, il mio braccio. Tiene lo stesso.
    pesatriceX a| Una bilancia non può *pendere*.
    nives n| Ha mai provato a lasciarla stare?
    | La signora guarda i piatti. Si vede che le prudono le mani. Le tiene ferme. È uno sforzo terribile.
    @wait 700
    | La bilancia pende. Non succede niente. Un'anatra, sotto il molo, dice la sua.
    pesatriceX s| ...Non è caduto nessuno.
    brando g| Stasera la minestra è senza sale. Se vuole favorire.
    pesatriceX n| Continuerà a cadere qualcosa. Piccole cose. Dovrete tenerle d'occhio, tutti i giorni.
    aren d| Lo facciamo già.`, `aren n| Lei tiene due elenchi. Quello che arriva e quello che sparisce. Li ho fatti anch'io, in questi giorni. Li legga uno accanto all'altro.
    | Apre il taccuino sul tavolino. Due colonne, quattro righe.
    aren n| Una scarpa. Lina ne perde una al giorno, sempre la destra. Le mancava giusto una sinistra. Un cestino per due: Ugo mangia da solo da tre anni. Una festa che da noi non c'è mai stata. Due cucchiai, e una che non si ricordava più perché aveva cominciato.
    nives s| ...Aren.
    aren d| Non avanzano. Non gli avevamo ancora trovato il posto.
    | La signora legge. Torna su. Rilegge. Poi prende la scarpa dal piatto e la porge a Dora, e i due piatti vuoti si fermano pari.
    pesatriceX t| Io peso da sempre. Non mi era mai venuto in mente di chiedere a che cosa servissero.
    | Da qualche parte, a monte, undici barattoli fanno un rumore di pioggia fine. Si stanno riempiendo.`][r]);
  await D(C, `@wait 500
    | La signora chiude la bilancia in una valigetta. Dora la guarda con la testa piegata da un lato.
    doraX n| Tu dove dormi?
    pesatriceX s| Prego?
    doraX n| La notte.
    | Si capisce che nessuno gliel'ha mai domandato, e che lei una risposta non ce l'ha.
    pesatriceX n| ...Io peso soltanto. Il registro lo tiene un altro. E lui, quando un conto non gli torna, non manda una signora con la valigetta. State attenti a chi vi chiama per nome.
    pesatriceX n| Quella lettera. Non mostratela a nessuno. Chi l'ha scritta è ancora in giro. Non dovrebbe.
    @sparisci pesatriceX
    | Se ne va lungo il molo. A metà smette di esserci, con discrezione, come chi esce a teatro durante un applauso.`);
  await rientro(C, r);
}

// ================================================================ 8. Due ponti
async function rientro(C, r) {
  await C.fade(1, 900); C.heal(); await palco(C, 'ritorno'); C.music('festa'); await C.fade(0, 1000);
  await D(C, `| Due sere dopo. Dodici tavoli. Al tavolo storto, ventidue sedie, più una. Nives dice che si ferma solo finché non toglie la stecca.
    brando n| Tre settimane.
    nives n| Tre settimane.
    brando n| Ti ho dato la camera con la finestra. È tua. Per tre settimane, dico. O per il tempo che ci vuole.
    nives n| ...Senza spifferi?
    brando g| Non esageriamo.`);
  await D(C, r === 2 ? `contadino r| OMBRELLO!
    @emote brando !
    contadino r| Ombrello! Ombrello! Si chiama ombrello! Ombrello, ombrello, ombrello!
    brando r| E passatemi il SALE!
    | Lina ha due scarpe. Sono di due colori diversi, e lei dice che è la moda. Domani a mezzogiorno Sara avrà il tempo di sputarsi sulle mani.` : `contadino a| Domani piove, e il coso ha un buco.
    brando n| Quale coso?
    contadino a| Il tetto col manico!
    nives n| Chiamatelo «Ugo» e facciamola finita.
    | Da quella sera, a Ponteluce, quando piove si apre l'ugo. Il sale lo portano dal porto, a sacchi. E Sara ha imparato a sputarsi sulle mani un minuto prima. ${r === 0 ? 'Aren ha comprato un foglio nuovo, grande. Ha cominciato dalle case. Sono ventitré.' : 'Ogni mattina Aren fa il giro del paese e conta. Se manca qualcosa, la scrive. Il taccuino pende un po\' da una parte.'}`);
  await D(C, V() ? `ione n| Dora. Quella canzone. Me la insegni?
    doraX f| Ma sei *tu* che la insegni a me!
    ione f| Allora siamo a posto. Ce la insegniamo.` : `| Più tardi Dora si siede davanti a Latta. Lo guarda a lungo. Poi gli mette in grembo mezza fetta di pane.
    teo t| Non... non mangia, Dora. È spento.
    doraX n| Lo so. Da noi sono io che gli chiedo se ha già cenato.
    | Teo si volta verso la finestra. Ci resta un bel po'.`);
  await C.fade(1, 1100); set('dueponti'); await palco(C, 'dueponti'); C.music('sogno'); await C.fade(0, 1600);
  await D(C, `| La mattina dopo c'è nebbia. Aren esce presto, con il foglio e il righello, per finire Ponteluce una volta per tutte.
    @walk aren 22 20.8 40
    | Arriva al fiume. Conta. Si strofina gli occhi. Conta ancora.
    aren s| Uno. ...Due.
    @cam 27 22.4 1800
    | Accanto al ponte storto ce n'è un altro. Stesse pietre, stessi lampioni. È dritto come una riga.
    | In fondo, dove la nebbia è più fitta, c'è della musica. Gente. Lanterne, a quest'ora.
    @wait 600
    | In mezzo al ponte dritto c'è un uomo. È seduto sul parapetto, come chi fa la tana. Ha i capelli lunghi. Non ha più la sciarpa.
    @cam 29 23 1400
    @emote arenX2 !
    arenX2 n| Dimmi solo una cosa.
    @wait 700
    arenX2 t| È arrivata a cento?
    @cam 24 21.6 900
    | Aren apre la bocca. Dietro di lui, nella nebbia, qualcuno volta una pagina.
    @wait 500
    | *Aren Solvane*, legge una voce, con calma. *Presente due volte.*`);
  C.sfx('bell'); await C.fade(1, 1200); await C.card('Il mondo dopo', `Fine del capitolo uno: ${storia('dopo1').fini[r]}`, 4800);
  const v = visti(); v.seguito = { ...v.seguito, mondo: S.flags.mondo, c1: r }; scrivi(v); chiudi('dopo1', r); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'xGrembiule', storia: 'dopo1', t: 'Un grembiule pulito', who: ['brando'], bond: 'maglio', if: () => F('giro'), txt: `aren n| Ti manca mai? La spada, dico.
brando n| Ce l'ho sotto il bancone.
aren n| Per i clienti che non pagano?
brando n| Per il prosciutto. Taglia fine.
aren f| ...
brando n| Mi manca il venerdì. Il venerdì, con la spada, pagavano.` },
  { id: 'xSpalle', storia: 'dopo1', t: 'Quattordici chili', who: ['brando'], bond: 'maglio', if: () => F('mattina') && !F('nives1'), txt: `brando n| Dorme. Mi sbava nell'orecchio.
aren n| Pesa?
brando n| Quattordici chili e due etti.
| Fa qualche passo. Se la sistema meglio, piano, per non svegliarla.
brando t| Aren. In un altro posto ero suo zio. Secondo te ero bravo?
aren n| Ti ha riconosciuto dalle spalle.` },
  { id: 'xMolo', storia: 'dopo1', t: 'Quello che si butta', who: ['brando'], bond: 'maglio', if: () => F('nives1') && !F('steccata'), txt: `brando n| Una gabbia. Un tamburo. Uno scendiletto. Tutta roba buona.
aren n| Era di qualcuno.
brando n| È questo che non mi piace. Quando trovo una cosa persa, di solito, c'è uno che la cerca.` },
);
