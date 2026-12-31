// Cose spaiate, capitolo 3: Dove sta il nord. ATTENZIONE: viene dopo «Il mondo dopo» e i capitoli 1 e 2, e ne contiene la trama.
// Una bussola che non segna il nord ma qualcuno, sempre con un giorno di ritardo (insegui.js). Dragan non sta mai fermo, e per farsi trovare bisogna.
// Fermi in «Rotta Malanotte» (story10.js) e nel capitolo 3 (chats3.js): i tre lumi, la leva strappata, l'altra nave, il fiocco, «il vento», la mezza forma. Qui l'equipaggio ritorna.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { CHATS } from './chats.js';
import { visti, scrivi } from './finali.js';
import { chiudi, storia } from './storie.js';
import { insegui } from '../insegui.js';
import { Audio } from '../audio.js';

export const PALCHI54 = {};
const palco = (C, id) => PALCHI54[id](C), V = () => S.flags.mondo === 'venti';
// Tre fischi. O quattro, dipende da chi conta
const fischi = async (C, n, f = 1180) => { for (let i = 0; i < n; i++) { Audio.nota(f * (i % 2 ? 1.12 : 1)); await C.wait(300); } await C.wait(600); };
export const NOMI54 = { bambinaNs: 'Ninetta' };
export const atto = () => S.flags?.attoNs || 0, visto = k => !!S.flags?.visNs?.[k], visteDi = a => Object.keys(COSE54).filter(k => COSE54[k].a === a), quante = a => visteDi(a).filter(visto).length;
export const votoNs = () => S.flags?.vNs ?? 0, vero = () => F('assiNs') && F('fermoNs');

// ================================================================ La carta: chi insegue chi
export const CARTA54 = { titolo: 'Farsi trovare', chi: 'Loro', noi: 'ponte', loro: 'mercato', max: 7, ronda: { n: 'Dogana', giro: ['mercato', 'pini', 'ponte', 'gola', 'locanda', 'cresta'] },
  dice: 'Ogni sera loro fanno una tappa verso il posto dove voi eravate il giorno prima. Bisogna trovarsi nello stesso posto, lo stesso giorno.',
  luoghi: { pini: { n: 'I Sei Pini', x: 50, y: 11 }, mercato: { n: 'Il Mercato', x: 83, y: 24 }, cresta: { n: 'La Cresta', x: 50, y: 37, aperto: 1 }, ponte: { n: 'Ponte Corto', x: 17, y: 28, aperto: 1 }, faro: { n: 'Il Faro', x: 85, y: 61, aperto: 1 }, locanda: { n: 'L\'Ancora', x: 50, y: 62 }, gola: { n: 'La Gola', x: 15, y: 62, aperto: 1 }, treluci: { n: 'Treluci', x: 30, y: 88 }, molo: { n: 'Molo Basso', x: 72, y: 88, aperto: 1 } },
  strade: [['pini', 'mercato'], ['pini', 'ponte'], ['pini', 'cresta'], ['mercato', 'faro'], ['cresta', 'locanda'], ['ponte', 'gola'], ['faro', 'locanda'], ['locanda', 'gola'], ['gola', 'treluci'], ['treluci', 'molo'], ['molo', 'faro'], ['locanda', 'molo'], ['mercato', 'cresta']],
  perso: { ronda: 'La dogana è arrivata nello stesso posto, con due moduli. Tocca ripartire da Ponte Corto.', tempo: 'È finita la legna. Tocca ripartire da Ponte Corto.', incrocio: 'Vi siete passati accanto, a quote diverse. Loro adesso sono dove eravate voi.' },
  fatto: 'Una vela, piccola, molto lontana. Per una volta è lei che si avvicina.', aiuto: 'La legna è finita davvero. Restate a Treluci, seduti. È quello che dovevate fare dall\'inizio.' };

// ================================================================ Le cose da guardare. a: l'atto (0 Mercato, 1 Sei Pini, 2 l'Ancora, 3 Treluci)
export const COSE54 = {
  banco: { a: 0, l: 'Guarda', t: `| Un banco di spaghi, ganci e bulloni. Sul legno c'è un conto fatto col gesso, e pagato. «Cime: 12. Chiodi: 40. Uno era storto: 39.»
    vera n| Hanno pagato trentanove chiodi e ne hanno restituito uno. Che precisione. Mi commuovo.
    | Il capitano guarda il sette del totale. Ha una codina, in basso, come un gatto seduto.
    dragan n| ...
    vera n| Lo riconosce?
    dragan f| Mai visto un sette in vita mia.` },
  ormeggio: { a: 0, l: 'Guarda', t: `| L'ormeggio di ieri. Due solchi nel legno, vicini e paralleli. Vera ci passa il pollice.
    vera n| Due chiglie piccole, legate insieme. Una nave fatta con due barche. Non dovrebbe volare.
    dragan n| Lo dicono di tutte.
    vera n| Pende a destra. In coda c'era un peso tondo, molto pesante. Una ruota. O un formaggio.
    dragan s| ...Un formaggio?
    vera n| Era un esempio.` },
  pallone: { a: 0, l: 'Ascolta', t: `| Un venditore di palloni parla da solo, o con i palloni.
    | «Una donna con gli occhiali. Mi fa: avete visto un uomo che racconta fandonie? Signora, dico, questo è un mercato. E lei: *più* fandonie.»
    vera n| Hanno un metodo di ricerca eccellente.` },
  elenco: { a: 1, l: 'Leggi', t: `| Un foglio inchiodato al tronco più grosso, all'altezza degli occhi di una persona non alta.
    | «Pini danneggiati: sei. Vele: due. Buchi nella neve, a forma di uomo: uno. Causa: il vento.»
    vera n| Non è possibile. Guardi le corde: la nave è scesa in linea retta, governata, con il fuoco a prua. Il vento non c'entra niente.
    dragan c| No.
    vera n| Allora chi ha scritto questo si è sbagliato.
    @wait 500
    dragan n| No, dottoressa. Non si è sbagliata mai.` },
  cima: { a: 1, l: 'Guarda', t: `| Una cima pende da un ramo, a venti metri. In fondo c'è ancora il nodo.
    dragan r| Qui sono rimasto appeso undici ore! O undici giorni. A testa in giù il tempo va all'indietro.
    vera n| Ieri qualcuno ci è salito. La corteccia è fresca. Si è appeso allo stesso ramo.
    dragan n| E perché?
    vera n| Per vedere che cosa vedeva lei, suppongo.
    @wait 600
    | Il capitano guarda in su. Per un po' non gli viene niente da dire, che per lui è un sintomo.` },
  fuoco: { a: 1, l: 'Guarda', t: `| I resti di un fuoco. Quattro posti nella neve, in cerchio. Anzi, cinque: uno l'hanno spazzato, ma non ci si è seduto nessuno.
    vera n| Hanno tolto la neve da un posto e l'hanno lasciato vuoto. È uno spreco di energia.
    dragan t| È educazione.` },
  sedia: { a: 2, l: 'Guarda', t: `| In fondo alla tavola lunga c'è una sedia. Davanti, un bicchiere pieno fino all'orlo. Il legno sotto è macchiato a cerchi, uno dentro l'altro, come un albero.
    vera n| Posso contarli?
    dragan n| No.
    vera n| Sono molti.
    dragan t| Ho detto no, dottoressa.` },
  lettera: { a: 2, l: 'Leggi', t: `| Dietro il bancone c'è una lettera incorniciata. È tornata indietro undici volte: i timbri coprono l'indirizzo. «Al Capitano. Ovunque sia. Se non c'è, più avanti.»
    | «Caro capitano, il formaggio l'abbiamo preso noi perché fuori dalla nave soffriva di solitudine.»
    vera n| Un formaggio non soffre di solitudine.
    dragan f| Questa l'ha scritta una che non sa mentire. Guardi che fatica. Si sente il sudore.` },
  registro: { a: 2, l: 'Leggi', t: `| Un registro, lasciato aperto apposta. Una riga per ogni giovedì. «Paga capitano: mezza, trattenuta. Motivo: assente.»
    | Le righe vanno avanti per pagine. La calligrafia non cambia mai. Solo i sette, ogni tanto, hanno la coda più lunga.
    vera n| Le deve parecchi soldi.
    dragan n| No. Mi tiene il conto aperto. È diverso. Quando si vuole che uno non torni, il conto si chiude.` },
  cantina: { a: 3, l: 'Guarda', t: `| Su uno scaffale lungo tutta la parete ci sono le forme. Una per anno, dorate, ognuna con tre stelline sulla crosta. Fra la penultima e l'ultima c'è un posto vuoto, spolverato.
    vera n| Ne manca una.
    dragan c| Quella è già stata ritirata. Da uno che non lo sapeva.
    vera n| E le altre? Per chi sono?
    @wait 700
    | Sotto ogni forma c'è un cartellino. Non è azzurro. È carta da scuola, scritta da un bambino diverso ogni anno. «Per la nave che è tornata indietro.»
    vera n| Capitano. Le sta tremando la mano.
    dragan n| È il freddo.
    vera n| Quattordici gradi.
    @wait 500
    vera n| ...È il freddo. Lo annoto.` },
  libri: { a: 3, l: 'Guarda', t: `| Una cassa davanti alla scuola. Libri nuovi, senza biglietto. Una bambina ci è seduta sopra, e legge.
    bambinaNs n| Arriva ogni febbraio. Nessuno sa chi la manda. La maestra dice che è qualcuno che ha un debito.
    dragan n| E tu che cosa dici?
    bambinaNs n| Che sceglie bene. Quest'anno c'è un drago.
    | Il capitano rigira la cassa. Sotto c'è un timbro raschiato via. Un artigliere di Kharsa in congedo, forse. Un uomo che stava dietro, in una notte di febbraio, e non ha strappato niente.
    dragan t| ...Allora ci pensa anche lui.
    vera n| Chi?
    dragan n| Quello che mi stava dietro.` },
  lapide: { a: 3, l: 'Guarda', t: `| I tre lumi. Di giorno sono tre pali con un vetro in cima. Alla base di quello in mezzo i bambini hanno fatto dei segni col gesso: navi, molte, tutte girate dalla stessa parte.
    vera n| Vanno via.
    dragan n| Tornano indietro. Non è lo stesso.` },
};
// Quello che si legge tornandoci sopra
export const GIA = { banco: 'Trentanove chiodi, pagati. Il sette ha sempre la coda.', ormeggio: 'Due solchi paralleli. Due barche, una nave.', pallone: 'Il venditore sta raccontando a un pallone verde di una signora con gli occhiali.', elenco: '«Causa: il vento.»', cima: 'La corda dondola piano, senza nessuno.', fuoco: 'Quattro posti, e uno vuoto.', sedia: 'Il bicchiere è pieno. Se si sfiora il tavolo, trabocca.', lettera: 'Undici timbri. L\'ultimo dice: «Destinatario sempre altrove».', registro: '«Motivo: assente.»', cantina: 'Una forma per anno. Il posto vuoto è spolverato.', libri: 'La bambina gira pagina. Non alza la testa.', lapide: 'Navi di gesso, tutte girate verso casa.' };
export const meta = () => { if (F('rosaFattaNs')) return `Riaccendi i tre lumi\nAccesi: ${accesi()} su 3`; const a = atto(), n = quante(a), q = visteDi(a).length; return a < 3 ? `${['Cerca le tracce di ieri al Mercato delle Nuvole', 'Cerca le tracce di ieri fra i Sei Pini', 'Cerca le tracce di ieri all\'Ancora Asciutta'][a]}\nTrovate: ${n} su ${q}` : tutto() ? 'Quando sei pronto, torna da Marfa' : `Aspetta. Fermo, se ci riesci\nIn paese: ${fatte()} su 5`; };
export const fatte = () => quante(3) + (S.flags?.pancaNs ? 1 : 0) + (S.flags?.levaNs ? 1 : 0), tutto = () => fatte() === 5;

// ================================================================ 1. L'ago
export async function inizio(C) {
  await C.card('Cose spaiate', 'Capitolo tre: Dove sta il nord', 3600); await palco(C, 'nave'); C.music('malanotte'); await C.fade(0, 1200); const w = visti();
  await D(C, `| La Malanotte, ormeggiata a una nuvola ferma. Da quando con le pietre ${V() ? 'si chiede il permesso' : 'si è smesso'}, le stufe vanno a legna. Tossiscono uguale.
    | ${w.spaiate ? 'Un mese fa' : 'Un mese fa, a Ponteluce, era sparita la metà di qualcosa a tutti. Zaira ha rimesso le cose a posto, ma'} ognuno ha ricevuto un cartellino azzurro, con scritto che cosa gli manca. ${w.spaiate?.c2 !== undefined ? 'Brando la sua risposta l\'ha trovata.' : 'Brando ha trovato la sua: una risposta, dietro un muro.'} E dietro quel muro Selene ha raccolto una bussola.
    | Il cartellino dice: «Dragan. Manca il nord.»
    dragan r| E io le dico: contessa, il nord è una questione di opinioni! E lei...
    vera n| Capitano. Io sono qui per la bussola.
    dragan n| Stavo creando l'atmosfera.
    vera n| L'atmosfera c'è già. Siamo a tremila metri.
    @wait 400
    | La dottoressa Vera Lumen ha portato un baule di strumenti, un ombrello e una scarpa sola. Nella scarpa c'è il tè.
    vera n| Ho misurato l'ago per quattro giorni. Non segna il nord. Non segna un luogo. Segna una cosa che si sposta alla velocità di una nave, e di notte si ferma a dormire.
    dragan n| Una balena.
    vera n| Le balene non dormono di notte.
    dragan n| Lei non conosce le balene.
    vera n| L'ho anche aperta. Guardi.
    | Dentro la bussola c'è mezzo ago. È stato tagliato per il lungo, con molta cura. Una metà sola, che trema appena.
    vera n| Se questo cerca l'altra metà, allora da qualche parte c'è un'altra bussola. E qualcuno la tiene in mano.
    @wait 700
    | Il capitano guarda l'ago. Poi il timone. Il timone, da solo, tira un po' a sinistra. Lui lo rimette dritto senza accorgersene, come si fa con un cappello.
    dragan f| Qualcuno mi cerca! Una creditrice, una dogana o una zia. Sono sempre loro.
    vera n| E noi che facciamo?
    dragan r| Quello che faccio da tutta la vita, dottoressa. *Si va!*
    @sfx wind ; shake .4`);
  await C.fade(1, 900); await mercato(C);
}
async function mercato(C) {
  await C.card('Il Mercato delle Nuvole', 'Dove segnava l\'ago', 3000); await palco(C, 'mercato'); C.music('valzer'); await C.fade(0, 1000);
  await D(C, `vera n| L'ago dice che sono qui.
    | L'ago, in quel momento, si gira dall'altra parte.
    vera s| Erano qui.
    zefira r| Dragan! Sei in ritardo di un giorno. Come sempre, nella vita.
    dragan f| Zefira. Splendida. Chi c'era, ieri?
    zefira n| Una barca fatta con due barche. Gente tua. Cioè, gente che ti cerca. Di solito è la stessa cosa.
    dragan n| Nomi?
    zefira g| Una storia per una storia, è la regola del Mercato. Ne vuoi una vera? Me ne devi una vera.
    @wait 800
    | Il capitano apre la bocca. Ne ha centoventi. Ne cerca una vera, e gli resta la bocca aperta.
    dragan n| ...Facciamo che mi guardo intorno.
    zefira n| Fa' pure. È tutto dove l'hanno lasciato.`);
  C.obj(meta());
}
// Quando si è guardato tutto si riparte da soli
export async function versoPini(C) {
  await palco(C, 'nave'); C.music('malanotte'); await C.fade(0, 800);
  await D(C, `vera n| Dati raccolti: una nave doppia, una donna con gli occhiali, un sette con la coda. Lei la conosce.
    dragan n| Conosco un sacco di sette.
    vera n| Ha raccontato la storia dell'occhio cinque volte in due giorni. Oggi nessuna.
    dragan f| Risparmio la voce.
    vera n| Ho una teoria.
    dragan n| La tenga lì, dottoressa. Le teorie, lassù, prendono freddo.
    @wait 500
    | L'ago si ferma. Segna un punto a nord, in mezzo ai boschi. Il capitano non guarda la carta. Quel posto lo sa a memoria, anche a testa in giù.`);
  await C.fade(1, 900); S.flags.attoNs = 1; await C.card('Selva di Brina', 'Sei pini', 3000); await palco(C, 'pini'); C.music('brina'); await C.fade(0, 1000);
  await D(C, `| Una radura. Sei pini, piegati in fuori come le dita di una mano aperta. In mezzo non cresce niente.
    vera n| Qui è dove...
    dragan f| Qui ho parcheggiato.
    vera n| E l'ago dice che ieri erano qui. Prima al Mercato, dove lei va ogni mese. Poi qui. Capitano, vanno in tutti i posti dove è stato lei.
    dragan n| Allora hanno buon gusto.`);
  C.obj(meta());
}
export async function versoAncora(C) {
  await palco(C, 'nave'); C.music('ninna'); await C.fade(0, 800);
  await D(C, `| Notte. Il capitano non dorme. Non dorme nemmeno la dottoressa: sta misurando il capitano che non dorme.
    vera n| Quattro persone. E un posto spazzato.
    @wait 500
    dragan n| Si chiama Beatrice. Se la chiami così, ti butta di sotto. Undici anni che teneva i conti. Poi c'è uno che sente quattro fischi quando sono tre. Uno che dà un nome ai cannoni. E uno che è sordo, e sente tutto.
    vera n| Il suo equipaggio. Ma lei dice sempre che è in licenza.
    dragan f| È una lunga licenza.
    vera n| Saltarono quando prese fuoco una vela. L'ha raccontato lei. Fu il vento.
    @wait 900
    | Il capitano guarda la lampada di prua. Ha un vetro nuovo.
    dragan c| Così c'è scritto.`);
  await C.fade(1, 900); S.flags.attoNs = 2; await C.card('L\'Ancora Asciutta', 'Un venerdì', 3000); await palco(C, 'osteria'); C.music('villaggio'); await C.fade(0, 1000);
  await D(C, `@emote carmela !
    carmela s| CAPITANO!
    | Un vassoio cade. Nessuno lo raccoglie. Carmela gli dà uno schiaffo, poi un bacio, poi un altro schiaffo, perché dispari porta bene.
    carmela t| Ieri! Erano qui IERI! Era giovedì! Se arrivava un giorno prima...
    dragan n| Chi?
    carmela a| Come, chi! Mio marito! La Bice! Tutti! È un mese che girano con una bussola che è arrivata per posta. Dicono: indica il capitano. Vanno dove dice, e lei è appena andato via!
    @wait 700
    vera s| Un momento. La *loro* bussola indica *lui*?
    carmela n| Mio marito dice di sì. Però conta fino a quattro saltando il due, quindi non lo so.
    | Vera si siede. Tira fuori il gesso. Comincia a scrivere sul tavolo dell'osteria, tra i bicchieri.
    vera n| Capitano, si guardi intorno. A me serve un minuto. Anzi, ventitré.`);
  C.obj(meta());
}

// ================================================================ 2. Si sono passati accanto
export async function nube(C) {
  await palco(C, 'nube'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `vera n| Martedì loro erano al Mercato. Mercoledì al Mercato c'eravamo noi, e loro erano ai Sei Pini. Giovedì noi ai Sei Pini, e loro all'Ancora.
    vera n| L'ago non dice dove sono. Dice dov'erano *ieri*. Anche il loro.
    dragan n| Quindi?
    vera n| Quindi non li stiamo seguendo, capitano. *Ci* stiamo seguendo. In due. In tondo.
    @wait 900
    dragan d| Allora basta andare più forte!
    vera s| No, è esattamente il contrario di...
    dragan a| Legna! Tutta! Reggetevi al cappello!
    @sfx wind ; shake .8 ; wait 500
    | La Malanotte si butta in avanti, dentro una nuvola grossa come una città. Bianco davanti, bianco dietro. Le stufe cantano tutte e due, che non succedeva da anni.
    | E in mezzo al bianco, sotto di loro, qualcosa scricchiola. Legno contro legno. Una voce che dà ordini. Un mestolo che batte.
    @emote dragan ! ; wait 500
    | Il capitano si mette due dita in bocca.
    | Tre fischi.`); await fischi(C, 3); await C.wait(900); await fischi(C, 4, 1560); await D(C, `| Dal bianco, piccoli, già lontani, ne rispondono quattro.
    dragan s| GEGIO!
    @wait 700
    | Quando la nuvola finisce, sotto c'è solo la valle. L'ago gira su sé stesso e si ferma, preciso, sul punto da cui sono partiti.
    vera t| Ci siamo passati sopra. Sessanta metri. Forse meno.
    dragan t| ...Ha contato male. Sta bene.
    @wait 800
    @sfx smash ; shake .5
    greta n| MALANOTTE! In nome della Dogana Unificata!
    sassi n| Per cortesia!
    dragan c| Mi mancavano solo loro.`);
  await C.fade(1, 400); await palco(C, 'dogana'); C.music('lama'); await C.fade(0, 500);
  await D(C, `greta n| Greta Halm e il cavalier Sassi. Una nave sola, un modulo solo, due firme. È la pace, capitano, si adegui.
    sassi n| Le sue multe di Kharsa e quelle di Valmora sono state sommate. Abbiamo dovuto comprare un quaderno.
    vera n| Eccesso di velocità?
    greta n| Eccesso di *tutto*.
    dragan f| Signori, la dottoressa ha un baule pieno di acidi e nessuna pazienza.
    vera n| È vero. Una però è minestra.
    greta n| Agenti!`);
  await C.battle('unificataNs'); set('nubeNs');
  await D(C, `sassi n| Ci ritiriamo. In ordine alfabetico.
    greta n| Facciamo il giro della valle, sempre lo stesso, tappa per tappa. Se la ritroviamo fermo in un posto dove passiamo noi, sequestriamo la nave.
    sassi n| Glielo diciamo per correttezza.
    @walk greta 15.4 8.6 70 ; walk sassi 15.4 11.4 70 ; sparisci greta ; sparisci sassi
    @wait 500
    vera n| Persone molto precise. Peccato.`);
  await C.fade(1, 600); await palco(C, 'nave'); C.music('memoria'); await C.fade(0, 800);
  await D(C, `| Vera stende la carta sul ponte e la ferma con la scarpa del tè.
    vera n| Due che si inseguono così non si trovano mai. Si scambiano di posto. Serve che uno dei due stia fermo.
    dragan n| E noi glielo diciamo.
    vera n| Come? Non sanno dove siamo. Lo sanno *ieri*. Dobbiamo stare fermi noi.
    @wait 800
    | Il capitano ride. Poi vede che lei non ride.
    dragan n| Fermi... quanto?
    vera n| Finché arrivano. Serve un posto al riparo, dove la dogana non passa.
    | Il dito di Vera gira sulla carta. Ponte Corto: vento. La Gola: vento. Il Faro: niente ormeggio. L'Ancora: dogana. Scende, scende, e si ferma in basso a sinistra.
    vera n| Qui c'è un paese. Treluci. È riparato, è fuori dal giro. È perfetto. Perché ci ha fatto una croce sopra?
    @wait 1100
    dragan n| Da quella parte siamo già stati.
    vera n| Lo dice anche il timone. Tira a sinistra da quando siamo partiti.
    @wait 700
    | Il capitano guarda la croce. L'ha fatta lui, a matita, e l'ha ripassata ogni anno.
    dragan c| Faccia vedere quella carta.`);
  let r = await insegui(CARTA54); S.flags.vNs = r.v;
  await D(C, [`| Tre volte ripartono, tre volte lui trova una ragione per non andare in quel posto. Alla fine finisce la legna, e il vento, che ha più buon senso, li porta a sinistra.
    dragan n| Va bene! *Va bene.* Ho capito.`, `| Alla seconda volta il capitano smette di discutere. Mette le mani sul timone, e poi le toglie. La Malanotte gira a sinistra da sola, piano, come un cavallo che sa la strada di casa.`, `dragan n| Non c'è un altro modo.
    vera n| No.
    dragan n| L'ho visto subito, sa? Speravo che lei non lo vedesse.
    | Toglie le mani dal timone. La Malanotte gira a sinistra da sola, piano, come un cavallo che sa la strada di casa.`][r.v]);
  await C.fade(1, 1000); await arrivo(C);
}

// ================================================================ 3. Treluci
async function arrivo(C) {
  S.flags.attoNs = 3; await C.card('Treluci', 'Centonove abitanti. Nessuna fretta', 3400); await palco(C, 'arrivo'); C.music('ninna'); await C.fade(0, 1200);
  await D(C, `| Neve, tre tetti, tre pali con un vetro in cima. Una donna anziana sta spalando lo stesso metro di strada da prima che la nave comparisse. Non alza la testa.
    marfa n| Ha fatto presto. La aspettavamo per l'anno prossimo.
    dragan f| Signora Marfa! La gamba del timone sta benissimo, la saluta.
    @arriva livia 23.6 17.6 left ; walk livia 19.4 16 80
    livia s| Capitano!
    | Livia Serrani, maestra, corre con il gesso ancora in mano. Gli lascia cinque dita bianche sulla giacca. Poi fa un passo indietro e lo guarda come un compito.
    livia n| È dimagrito. Sta per dire che è la moda.
    dragan s| ...È la moda.
    livia n| Loro passano ogni mese. Bice mi chiede: «È venuto?» E io devo dire la verità. Ogni mese. Lo sa quanto è faticoso?
    @wait 600
    dragan n| Siamo qui per stare fermi, signorina. Ordine della dottoressa.
    vera n| Tempo previsto: due giorni.
    livia n| Lui? *Due giorni?*
    | Le due donne lo guardano insieme. È una sensazione che il capitano conosce, e che gli era mancata moltissimo.
    marfa n| La panca è lì. Si comincia da seduti.`);
  C.obj(meta());
}
export async function panca(C) {
  await palco(C, 'panca'); C.music('ninna'); await C.fade(0, 600);
  await D(C, `| Una panca, davanti al fuoco. Marfa sbuccia patate. Il capitano è seduto da quasi un minuto.
    dragan n| Bella giornata.
    marfa n| Nevica.
    @wait 700
    | Un minuto e dieci. Il ginocchio destro ha cominciato a muoversi per conto suo.`);
  let su = 0; for (const [q, si, no] of [['Ci sarebbe da controllare l\'ormeggio.', `dragan n| Vado un attimo a...\nmarfa n| L'ormeggio tiene.\n| Si risiede. L'ormeggio, in effetti, tiene.`, `| L'ormeggio terrà. O non terrà. Il capitano mette le mani sotto le gambe.`], ['Ci sarebbe da spaccare la legna.', `dragan n| La legna, almeno...\nmarfa n| L'ho spaccata a settembre.\ndragan n| ...A settembre.\nmarfa n| Quando ha detto che arrivava.`, `| Il fuoco fa un rumore piccolo. Lui non l'aveva mai sentito. Di solito, a quel punto, sta già parlando.`], ['Qualcuno, laggiù, potrebbe aver bisogno di una storia.', `dragan n| Le ho mai raccontato di quando...\nmarfa n| Sì.\n| Non è vero. Però basta.`, `@wait 800\n| Neve. Patate. Il coltello che gira. Nessuno dice niente, e non succede niente di male.\ndragan t| È sempre così, qui?\nmarfa n| Quasi sempre. Una notte no.`]]) { const r = await C.choose(q, ['Alzarsi', 'Restare seduto']); if (!r) su++; await D(C, r ? no : si); }
  S.flags.pancaNs = 1; if (su < 2) set('fermoNs');
  await D(C, F('fermoNs') ? `| Quando le patate finiscono è passata un'ora. Il ginocchio si è fermato da solo, da un pezzo.
    marfa n| Ha visto? Non è morto nessuno.
    @wait 900
    marfa t| ...Scusi. Non volevo dire quello.
    dragan c| Lo so che cosa voleva dire.
    | Lei gli mette in mano una patata. È calda. Non gliela spiega.` : `marfa n| Lei sta seduto come uno che ha lasciato la porta aperta.
    dragan f| È una vita che la lascio aperta, signora. Fa corrente.
    | Si alza per l'ultima volta. La panca, senza di lui, sembra più riposata.`);
}
export async function leva(C) {
  await palco(C, 'leva'); C.music('ninna'); await C.fade(0, 600);
  await D(C, `| La Malanotte, sulla neve. A poppa, accanto al timone, ci sono tre assi inchiodate in croce. Sotto c'è una leva. O un pezzo di leva.
    vera n| Me lo chiedevo dal primo giorno. «È lì per bellezza», mi ha detto.
    dragan n| È vero. Non fa niente.
    vera n| Non fa niente perché è rotta. Il perno è strappato, non tagliato. Ci vogliono quattrocento chili, o molta paura.
    @wait 900
    | Il capitano si passa un dito sotto la benda. Un gesto da niente, come chi si gratta.
    vera n| L'aquila era molto forte.
    dragan c| Fortissima.
    | Vera chiude il taccuino. Non ha scritto. Posa sul ponte un martello, dalla parte del manico verso di lui, e trova qualcosa da misurare molto più in là.
    @walk vera 13 10.6 60`);
  const r = await C.choose('Tre assi, sei chiodi. Li ha piantati lui, la notte che ha comprato la nave.', ['Schiodare le assi', 'Lasciarle dove sono']);
  if (r) await D(C, `| Il martello resta dov'è. Il capitano ci appoggia sopra il cappello, un momento, perché non prenda freddo.
    dragan n| Un'altra volta, bella.`);
  else { set('assiNs'); C.sfx('smash'); await C.wait(500); await D(C, `| Il primo chiodo grida. Il secondo un po' meno. Il sesto viene via con le dita.
    | Sotto non c'è un mostro. C'è un mozzicone di ferro, storto, con cinque ammaccature. Sono dita.
    dragan n| Me la ricordavo più grande.
    @wait 700
    | Le tre assi se le mette sotto il braccio. È legno buono, asciutto. Sarebbe un peccato non farci niente.`); }
  S.flags.levaNs = 1;
}

// ================================================================ 4. La notte
export async function notte(C) {
  await palco(C, 'notte'); C.music('triste'); await C.fade(0, 1100);
  await D(C, `| La seconda sera. Il vento gira. Vera guarda l'ago, poi il cielo, poi di nuovo l'ago.
    vera n| Se ho fatto bene i conti sono là, dietro la cresta. Un'ora.
    livia n| Con questo buio non vedono il paese.
    marfa n| Vedono i lumi.
    @wait 600
    @sfx wind ; wait 300`); for (const [i, k] of ['lume1', 'lume2', 'lume3'].entries()) { C.swap(k, 'lumeD0'); C.sfx('wind'); await C.wait(500 - i * 60); }
  await D(C, `| Il primo lume si spegne. Poi il secondo. Poi il terzo. Non è stato il vento. Il vento non va in fila.
    @emote marfa !
    marfa s| Chi c'è?!`); C.spawn('voceCs', 20.4, 11.8, 'down', { solid: 0 }); await D(C, `@cam 21 12.6 800 ; wait 400
    | Accanto all'ultimo palo c'è un cappuccio. E un guanto bianco, uno solo, che regge le tre fiammelle spente come se fossero uova.
    voceCs n| Acqua. Acqua. Fuochino... No. Peccato.
    vera d| È lei. La signora delle risposte. Lei ha tagliato l'ago.
    voceCs n| Con le forbici buone. È stato un lavoraccio. Da un mese vi tengo a un giorno di distanza, e voi che cosa fate? Vi *sedete*.
    dragan n| Signora. Lassù c'è gente mia. È buio e c'è la montagna.
    voceCs t| Lo so. Mi dispiace. Non mi piacciono, queste. Mi piacciono le altre: i guanti, i cucchiai.
    @wait 800
    voceCs n| Però ogni volta che due si ritrovano, di là si svuota un cassetto. E quando si svuota l'ultimo, chi li tiene si spegne. Io lo so che cosa chiede la gente. La gente chiede: *ridammelo*. Nessuno chiede mai a chi lo stai togliendo.
    vera n| Di là *dove*? Chi è che si spegne?
    | La signora la guarda. Per un attimo il cappuccio si inclina, come fanno i bambini quando riconoscono qualcuno e non possono dirlo.
    voceCs f| Lei profuma ancora di tè. Che bello.
    vera s| Ci conosciamo?
    voceCs n| Ancora no. Cioè, sì. Uffa.
    @wait 900
    dragan n| Signora, io una volta ho dato fuoco a una vela.
    @emote livia !
    dragan n| Per far scendere cinque persone che non volevano scendere. Avevo ragione, sa? Si sono salvate tutte. Ed è la cosa più stupida che ho fatto. Perché non gliel'ho *chiesto*.
    @wait 700
    dragan n| Lei sta tenendo la lampada vicino al fiocco. Glielo riconosco dalla mano.
    @wait 1100
    | Il guanto trema. Una fiammella, fra le dita, prova a riaccendersi. Lei la chiude nel pugno.
    voceCs t| È tardi. Lui a quest'ora ha già apparecchiato.
    @sfx quake ; flash ; sparisci voceCs
    @wait 300
    | Dove c'era lei, la neve comincia a girare. Il mezzo ago salta fuori dalla bussola di Vera e ci vola dentro. Altri aghi escono dal buio. Decine. Tutti quelli che ha tagliato.
    vera s| È una rosa dei venti! Quella vera! Finché gira, nessuno trova più niente!
    livia d| I bambini in cantina! Marfa!
    marfa n| Ci vanno da soli, la strada la sanno.
    dragan d| Signorina. Una volta le ho chiesto di pilotare. Stasera le chiedo di fare l'appello.
    livia d| Presente.`);
  await C.battle('rosaNs'); set('rosaFattaNs'); C.music('ninna');
  await D(C, `| La neve cade tutta insieme, come una tovaglia. Per terra restano degli aghi, dritti, uno accanto all'altro. Segnano tutti la stessa parte.
    vera n| Nord. Quello vero. Erano tutti nord.
    @wait 600`); await fischi(C, 4, 1400); await D(C, `livia s| Quattro fischi! Sono sopra di noi!
    marfa n| E i lumi sono spenti. L'olio se l'è preso la signora.
    @wait 800`);
  await D(C, F('assiNs') ? `| Il capitano ha tre assi sotto il braccio. Legno buono. Asciutto. È lì dalla notte che ha comprato la nave.
    dragan n| ...Dottoressa. Mi passa la scarpa? Il tè no. L'altra, quella coi fiammiferi.
    | Una per palo. Non sono belli, come lumi. Ma sono tre.` : `| Il capitano guarda la legna di Marfa, spaccata a settembre. Ne prende tre pezzi, i più grossi.
    marfa n| Ecco a che cosa serviva.
    | Una per palo. Non sono belli, come lumi. Ma sono tre.`);
}
// Poi i tre lumi si riaccendono a mano, uno per uno, nell'ordine che si vuole
export const LUMI54 = ['lume1', 'lume2', 'lume3'], accesi = () => LUMI54.filter(k => S.flags.lumiNs?.[k]).length;
export const lume = k => async C => {
  (S.flags.lumiNs ||= {})[k] = 1; C.swap(k, 'lumeD1'); C.sfx('fire'); const n = accesi();
  await D(C, `@wait 300\n| ${['Il legno prende al secondo fiammifero. Una luce sola, da lassù, può essere qualunque cosa.', 'Due. Adesso è una riga. Una riga la fa solo qualcuno.', 'Tre.'][n - 1]}`);
  if (n === 1) await fischi(C, 1, 1400); if (n === 3) return true;
};
export async function scelta(C) {
  await palco(C, 'notte'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `@wait 400
    | Tre luci in fila, piccole. Da lontano devono sembrare tantissime.
    | In alto, qualcosa scricchiola e gira. A sinistra. Una vela fatta di due vele esce dal buio, storta come un cappello.
    @wait 700
    livia n| Capitano. Ha fatto un passo indietro.
    dragan n| Io?
    livia n| Due.`);
  const L = [['Lasciare un appuntamento, con una data vera', 0], ['Sedersi a tavola e raccontarne una bella', 1], ...(vero() ? [['Restare in piedi e raccontare quella vera', 2]] : [])], v = L[await C.choose('Fra un minuto toccano terra. Il timone, dietro di lui, è ancora tiepido.', L.map(q => q[0]))][1];
  set('finaleNs', v); await C.fade(1, 900); await [settembre, vento, treLuci][v](C); await chiusura(C, v);
}

// ================================================================ I tre finali
const scendono = `| La barca doppia tocca la neve con un rumore di pentole. La prima a scendere ha gli occhiali e un registro sotto il braccio. Non corre. Bice non ha mai corso in vita sua. Però ha allacciato male il cappotto.`;
async function settembre(C) {
  await palco(C, 'tavola0'); C.music('triste'); await C.fade(0, 1100);
  await D(C, `${scendono}
    @arriva gegio 24 17.4 left ; walk gegio 20.9 15.4 90
    gegio s| Dov'è?! Dov'è, dov'è?
    livia n| Era qui. La nave è partita adesso. ...Non guardatemi così, sto dicendo la verità.
    @wait 800
    | Sulla tavola di Marfa c'è un cappello. Sotto il cappello, mezza bussola, un biglietto, e la paga di due anni. Intera.
    bice n| ...
    | «Bice. Tre storie sull'occhio, tre sul fiocco, e tu lo sai quale è la buona. L'hai scritta sbagliata apposta. Grazie. Non sono capace di dirtelo in faccia stasera. Il quattro settembre, alle sette, all'Ancora. *Di quest'anno.* Tieni il cappello in pegno.»
    gegio t| È un'altra balla.
    | Bice prende il cappello. Dentro, sul nastro, c'è scritto un numero, col sudore di tutta una vita.
    bice n| No. Senza cappello non ci va nemmeno in bagno.
    tarcisio n| E il formaggio?
    bice n| Metà. Fino al quattro settembre.
    @wait 900`); await C.fade(1, 1000); await C.card('Quattro settembre', 'Le sette meno cinque', 3200); await palco(C, 'ancora0'); C.music('speranza'); await C.fade(0, 1000);
  await D(C, `| All'Ancora la sala è piena e nessuno parla. Il bicchiere, in fondo alla tavola, è pieno. Bice guarda l'orologio come si guarda un debitore.
    bice n| Meno quattro.
    @wait 700 ; sfx door
    | Sulla porta c'è un uomo spettinato. Nessuno l'aveva mai visto senza cappello. Sembra uno appena sveglio, o appena arrivato.
    dragan n| Sono in anticipo. Non so come si fa.
    @wait 1000
    bice n| Si entra, capitano. E si chiude la porta. Fa corrente.`);
}
async function vento(C) {
  await palco(C, 'tavola'); C.music('festa'); await C.fade(0, 1100);
  await D(C, `${scendono}
    bice n| Capitano.
    dragan f| Bice! Ma che sorpresa! Passavate di qui?
    bice n| Da ventinove giorni.
    @wait 600
    | Nessuno sa chi abbraccia per primo. Quando si sciolgono, Tarcisio ha perso un bottone e Nanni ha addosso la benda di qualcuno.
    nanni n| Eh.
    dragan t| Eh. Anch'io, Nanni.
    | Poi si mangia. Sulla tavola di Marfa arriva mezza forma, avvolta in una vela. Dalla cantina ne arriva un'altra. Combaciano male e sono buone tutte e due.
    gegio n| Capitano, e il fiocco? Com'è andata, poi, con il fiocco?
    @wait 900
    | La forchetta del capitano si ferma. Livia guarda Bice. Bice guarda il pane.
    dragan r| Il fiocco! Allora: c'era questa contessa. No, un'anguilla. Un'anguilla *contessa*...
    | Ridono tutti, prima ancora di sapere perché. È una balla magnifica. Dura quaranta minuti e ha dentro due matrimoni.
    @wait 600
    vera n| Non torna niente. L'anguilla muore a metà e poi paga il conto.
    bice n| Lo so.
    vera n| E lei scrive?
    | Bice ha aperto il registro. Scrive piano, con la coda sul sette.
    bice f| «Il vento.» Con lui è sempre stato il vento. Uno tira dove tira, poi torna.
    @wait 800
    | Sotto il tavolo, senza guardarla, il capitano le passa la mezza bussola. Lei ci mette accanto la sua. Fanno *tic*.`);
}
async function treLuci(C) {
  await palco(C, 'tavola'); C.music('ninna'); await C.fade(0, 1100);
  await D(C, `${scendono}
    bice n| Capitano.
    dragan n| Bice. Aspetta. Prima che dica qualcosa di bello.
    @wait 900
    | È in piedi. C'è tutto il paese, e c'è tutto l'equipaggio, e per una volta nella storia del cielo nessuno sta aspettando di ridere.
    dragan n| Non è stato il vento.
    @wait 900
    dragan n| Il fiocco l'ho acceso io, con la lampada. Voi non volevate scendere, e io avevo una paura che non vi so dire. Vi ho gridato addosso. Poi ho raccontato in giro che eravate in licenza.
    @wait 700
    dragan t| E a voi, signora Marfa. Io qui c'ero già stato. Una notte di febbraio, tanto tempo fa. Ero quello a destra, alla leva.
    @wait 1200
    | Non fa ridere nessuno. È cortissima. Non c'è dentro nemmeno un'aquila.
    @wait 900
    marfa n| Lo so.
    dragan s| ...Lo sa?
    marfa n| Dalla prima volta che è venuto. È sceso per ultimo e ha contato i bambini.
    livia n| Io del fiocco l'avevo capito. Mi scusi.
    tarcisio n| La tela si è accesa dal basso. Un cuoco certe cose le vede.
    nanni n| Eh.
    | Nanni non ha sentito una parola. Ha guardato le facce. Fa sì con la testa.
    @wait 600
    gegio s| COME NON È STATO IL VENTO?!
    @wait 700
    | E allora sì, ridono. Ride anche Marfa, con una patata in mano. Gegio chiede a tutti, uno per uno, da quando lo sapevano.
    | Bice no. Bice ha aperto il registro a una pagina vecchia. C'è scritto «il vento», e la riga dopo va un po' storta. Gli porge la penna.
    bice n| Corregga lei. È sua.
    | Lui scrive. Non sa fare i sette. Lei gli sposta la mano, e la coda viene bene.
    @wait 900
    marfa n| Adesso scendete in cantina, giovanotti. Che c'è una consegna arretrata. Quella con le stelline.
    dragan t| Sono troppe, signora.
    marfa f| Sono una all'anno. Le altre cose, in un anno, sono molte di più.`);
}
async function chiusura(C, v) {
  await C.fade(1, 900); await palco(C, 'alba'); C.music('memoria'); await C.fade(0, 1100);
  await D(C, `| ${v ? 'Mattina. Dormono tutti, uno sull\'altro, come gatti. Il capitano russa seduto. Non si è mosso per tutta la notte.' : 'Mattina. Vera è rimasta a Treluci, a finire le misure. La Malanotte è un punto, molto in alto. Per la prima volta non tira a sinistra.'}
    | Vera raccoglie gli aghi dalla neve, li conta, li ringrazia. Sotto l'ultimo palo c'è una cosa che non è un ago.
    vera n| Una scheda.
    | Cartoncino azzurro, un foro in basso, per l'asticella. Uno schedario ne ha migliaia, così. La scrittura preme sempre uguale.
    | «*Lumen, Vera. Manca la dodici.*»
    @wait 1100
    vera s| La...
    | Si siede nella neve. ${V() ? 'Trentuno anni di pietre' : 'Trentuno anni di pietre che non parlano più'}, e le ha numerate tutte. La dodici le aveva fatto compagnia un inverno intero, quando aveva la febbre. Poi l'ha consumata. L'ha detto a una persona sola. Ci pensa ogni giorno.
    @wait 900
    | Gira la scheda. Dietro c'è un timbro, con una data. Vera la legge, pulisce gli occhiali, la rilegge.
    vera n| È un errore. È fra *trentatré* anni.
    @wait 700
    | E sotto, stampato, un orario.
    | «Ufficio Cose Spaiate. Si riceve tutti i giorni, fino alle otto. Poi si cena.»
    @sfx bell ; wait 600`); C.prop('portaCs', 23.6, 13.4, { nofoot: 1 }); await D(C, `@cam 22.4 14.4 900 ; wait 300
    | In fondo alla piazza, dove ieri c'era solo neve, c'è una porta. Non c'è una casa, intorno. È azzurra. È socchiusa.
    @wait 800
    vera d| Buongiorno. Un momento. Prendo il tè.`);
  await C.fade(1, 1200); await C.card('Cose spaiate', `Fine del capitolo tre: ${storia('spai3').fini[v]}`, 4800);
  const w = visti(); w.spaiate = { ...w.spaiate, mondo: S.flags.mondo, c3: v }; scrivi(w); chiudi('spai3', v); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ La gente
export const zefiraN = [`zefira n| Pagano tutto. Contano il resto due volte. Sono clienti terribili.`, `zefira n| Quella con gli occhiali ha lasciato una cosa detta. «Se passa, gli dica che il conto è aperto.» L'ha detto come se fosse una minaccia. Non lo era.`];
export const carmelaN = [`carmela n| Il giovedì cenano qui. Il venerdì ripartono. Da un mese non cambiano mai. ...Oggi è venerdì, capitano.`, `carmela f| Gegio quel giorno ha detto di sì quattro volte. Io ho capito dopo che le contava.`];
export const liviaN = [`livia n| I bambini vogliono sapere dell'occhio. Ho detto che chiedano a lei. Io non sono all'altezza.`, `livia n| La lettera l'ho scritta io. Ho mentito su un formaggio e non ho dormito per tre notti.`];
export const nottiN = { livia: [`livia n| Girano sopra di noi. Senza lumi non sanno dove scendere.`, `livia n| Sbrighiamoci, capitano. Ho detto *sbrighiamoci*. Non ho detto di correre.`], marfa: [`marfa n| I bambini sono in cantina. Contano i fischi.`, `marfa n| L'olio si ricompra. Intanto accenda quelli.`] };
export const marfaN = [`marfa n| Se cerca qualcosa da fare, non c'è. È questo, il punto.`, `marfa n| Il mio Ettore non è mai uscito dal paese. Adesso la sua gamba ha visto mezzo mondo. Gli racconto dove siete stati. Invento, eh.`];

CHATS.push(
  { id: 'nsOcchio', storia: 'spai3', t: 'Versione diciotto', who: ['dragan', 'vera'], bond: null, if: () => atto() >= 1, txt: `vera n| Ho un elenco. L'occhio: aquila, sei volte. Duello, quattro. Dadi, tre. Contessa, tre. Un gelato, una.
dragan r| Il gelato era fortissimo.
vera n| Ogni versione ha un elemento costante. Lei sta a destra.
@wait 700
dragan n| ...In tutte?
vera n| Anche in quella del gelato.` },
  { id: 'nsScarpa', storia: 'spai3', t: 'L\'altra scarpa', who: ['dragan', 'vera'], bond: null, if: () => atto() >= 2, txt: `dragan n| Dottoressa, e lei? Che cosa le manca?
vera n| Il mio cartellino è arrivato bagnato. Si leggeva solo il nome.
dragan n| E non le dispiace?
vera n| Ho una scarpa col tè e una coi fiammiferi. Cammino in calze da ventidue anni. Se mi manca qualcosa, capitano, statisticamente l'ho messa io da qualche parte.` },
);
