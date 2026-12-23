// Statue, lapidi, librerie, fontane: piccole cose da guardare negli ambienti. ATTENZIONE: contiene la trama.
// Per ogni mappa: tipo di oggetto e i testi, nell'ordine in cui gli oggetti sono messi in maps*.js. Un testo può essere una funzione; '' lascia muto quell'oggetto.
import { S } from '../state.js';
import { STORY, D } from './story.js';
const F = k => S.flags[k];
const LEGGI = new Set(['lapide', 'libreria', 'manifesto', 'tomba', 'scrivania', 'cassetti', 'stufa', 'trave', 'maestra', 'motoreN', 'bracere', 'strato']);
export const OSSERVA = {
  ufficio: {
    libreria: [`| Manuali di tattica, in ordine di altezza. In mezzo c'è un libro di fiabe. È l'unico senza polvere.`, `| Registri della Compagnia, un anno per volume. Sul primo: «Reclute: 9. Coperte: 6.»`],
    scrivania: [`| Rapporti in pile perfette e una scacchiera a metà partita. Tocca al bianco. Toccava al bianco anche ieri.`],
    stendardoB: [`| Il falco della Compagnia. Visto da sotto sembra un pollo molto sicuro di sé.`] },
  forte: {
    statua: [`| Un falco di bronzo ad ali aperte. «Compagnia del Falco. Chi cade, lo si rialza.» Sotto, col gesso: «Dario: tre volte, questa settimana.»`],
    stendardoB: ['', `| La bandiera della Compagnia. È stata rammendata così tante volte che ormai è soprattutto rammendo.`] },
  bosco: {
    pilastroR: [`| Un pezzo di colonna, in mezzo al bosco. Nessuna strada, nessun muro. Solo la colonna.`, `| Sulla pietra c'era una scritta. Il muschio cresce dappertutto, tranne lì.`, `| Un'altra colonna spezzata. Qualcuno ci ha appoggiato un cestino da merenda e se l'è dimenticato.`] },
  ponteluce: {
    pozzo: [`| Inciso sul bordo: «Acqua buona. Se fate l'eco, contate fino a tre. Se risponde prima, tornate a casa.»`],
    lapide: [`| «Ada, mugnaia. Diceva sempre: ancora un sacco e poi mi siedo.»`, `| «Piero, minatore. La miniera l'ha restituito. Il mare, dove voleva andare, non l'ha mai visto.»`, `| Una pietra senza nome, con un fiore fresco. Qui un fiore lo portano a tutti.`] },
  locanda: {
    libreria: [`| Il registro degli ospiti. «Letto comodo, pavimento in salita.» «Mi è rotolata via la cena.» «Torneremo.»`],
    stufa: [`| Sopra la stufa: «Il ponte è storto. L'oste no. Pagare prima.»`] },
  miniera: {
    trave: [`| Inciso sulla trave: «Giorni senza incidenti: 0.» Lo zero è stato ripassato molte volte.`, '', `| Tacche, una per turno. Le ultime vanno tutte storte dalla stessa parte: verso il fondo.`],
    macerie: [`| Il crollo. Le pietre sono cadute verso l'esterno, come se qualcuno avesse spinto da dentro.`] },
  rovine: {
    pilastroR: [`| La colonna è spezzata, ma il pezzo che manca non c'è. Nemmeno in briciole.`],
    pilastro: [`| Le incisioni non sono consumate dal tempo. Sono state cancellate, una lettera alla volta, con pazienza.`] },
  rocca: {
    pilastroR: [`| Una colonna antica. In basso i bambini di Ponteluce ci segnano l'altezza.`, `| Qualcuno ha appeso un chiodo a una colonna di milleduecento anni. Al chiodo c'è un mestolo.`],
    sacchi: [`| Sacchi di farina, contati e ricontati. Su ognuno c'è un numero. Il sette manca, e nessuno ne vuole parlare.`] },
  brina: {
    totem: [`| Un palo con la testa di cervo e una sciarpa rossa. La sciarpa è fatta a mano, e ogni inverno si allunga di una riga.`, `| Un altro palo con la testa di cervo. In basso, nel legno, ci sono due impronte: una mano piccola e una zampa grande.`],
    stendardoK: [`| La bandiera di Kharsa, dura di gelo. Non sventola. Sta sull'attenti.`],
    bracere: [`| Un biglietto legato al manico: «Turno di legna: Ivo. Turno di lamentele: tutti.»`] },
  varco: {
    lapide: [`| Cinque nomi e una data. Undici anni fa.`, `| Tre nomi. La data è la stessa.`, `| Due nomi, e lo spazio per un terzo che non è mai arrivato. La data è la stessa.`, `| La data è la stessa. Qualcuno, d'inverno, viene a togliere la neve da ogni lettera.`],
    rudere: [`| Il muro non c'è quasi più. La porta sì. Si apre, si chiude, e non cigola.`, `| Sotto la cenere vecchia spunta un pezzo di festone di carta. È ancora rosso.`],
    pozzo: [`| Il secchio è nuovo, la corda è nuova. Il pozzo serve una persona sola.`] },
  portoventa: {
    fontana: [`| «Una moneta: un desiderio. Due monete: un desiderio esaudito. Reclami allo sportello. Sportello: tre monete.»`],
    scacchiera: [`| Una partita lasciata a metà. Un cartellino: «Si paga a mossa.»`],
    stendardoV: [`| La bandiera della Lega. In un angolo c'è ancora il cartellino del prezzo.`],
    panca: [`| «Prima mezz'ora gratuita.» La panchina è inclinata, così nessuno arriva alla mezz'ora.`] },
  cella: {
    libreria: [`| Il registro dei debiti. «Letto: due corone. Coperta: una. Domanda su quanto manca: una.»`],
    scacchiera: [`| Pezzi fatti con la mollica. Il nero vince in undici mosse. Le mosse sono scritte sul muro, per chi ha fretta.`],
    scrivania: [`| Una pila di ricevute. L'ultima è per una candela. Serviva a scrivere le altre.`] },
  valico: {
    stendardoK: [`| La bandiera di Kharsa. L'orlo è cucito due volte: chi l'ha fatto sapeva che vento c'è quassù.`],
    stendardoV: [`| La bandiera della Lega, verde e nuovissima. È cucita per stare in una piazza.`],
    barricata: [`| Sul legno, a coltello: «Aldo è stato qui.» Sotto, un'altra mano: «Anche noi. Fa freddo pure da questa parte.»`] },
  aeronave: {
    maestra: [`| Regole di bordo, inchiodate all'albero. «Uno: il timone tira a sinistra. Due: anche il capitano.»`],
    motoreN: [`| Un biglietto sul motore: «NON contate i chiodi mentre siamo in volo.»`],
    calderone: [`| La minestra di bordo. Quando la nave vira, vira anche lei.`] },
  vostrad: {
    statua: [() => F('trono') ? `| L'aquila dell'Impero, in bronzo. La neve sulla testa c'è ancora. Però adesso qualcuno le ha messo una coperta sulle ali.` : `| L'aquila dell'Impero, in bronzo. La neve le copre la testa. Nessuno la toglie, perché nessuno ha l'ordine di farlo.`],
    bracere: [`| «Cinque minuti a testa. I bambini, dieci.» Il dieci è stato corretto in quindici, a matita.`],
    panca: [`| Alla panchina mancano due assi. Sono state segate con cura, da qualcuno che si vergognava.`] },
  caldaie: {
    quadro: [`| Il ritratto di un ufficiale in rosso. Ha l'aria di chi ha sentito uno spiffero.`, `| Un altro ritratto: stessa posa, stesso viso. Cambia solo la data. In mezzo, sul muro, i segni di altre cornici. Quelle erano di legno.`],
    caldaia: [`| Una targa: «Caldaia Uno. Accesa dal primo inverno.» È tiepida.`, `| Sulla caldaia, col gesso, c'è una colonna di numeri che scende. In fondo la mano ha smesso di scrivere.`] },
  altariva: {
    fontana: [`| Una targa di marmo: «Dono del popolo riconoscente.» Più in basso, più piccolo: «Rata quattro di sessanta.»`],
    manifesto: [`| «Teatro delle Vanità. Questa sera: La Principessa.» Sotto, un ritaglio di giornale: «La protagonista? Poco credibile nel ruolo.»`, `| «Teatro delle Vanità. Vietato lanciare ortaggi.» Più piccolo: «Gli ortaggi si comprano all'ingresso.»`],
    panca: [`| Una panchina con vista sul canale. Due iniziali incise, e una terza grattata via.`],
    stendardoV: [`| La bandiera della Lega. Ne hanno appesa una ogni venti passi, per essere sicuri.`] },
  specchi: {
    specchio: [`| «Si prega di non toccare gli specchi.» C'è un'impronta. È dalla parte sbagliata.`, `| Aren si aggiusta il colletto. Allo specchio sta meglio.`],
    orchestra: [`| Gli strumenti riposano, uno accanto all'altro. Lo spartito è aperto su un valzer lento. A margine: «Più piano. Qui qualcuno si parla.»`] },
  galleria: {
    cornice: [`| Una cornice vuota. La targhetta dice: «Ritratto di famiglia.»`],
    telo: [`| Sotto il telo c'è uno specchio. Il telo si muove appena, e la finestra è chiusa.`] },
  terrazza: {
    panca: [`| Una panchina per due. È consumata solo da un lato.`, `| Qualcuno ha lasciato qui un paio di scarpe da ballo. Hanno fatto bene.`] },
  lume: {
    telescopio: [`| Non punta il cielo. Punta la valle. Nella lente si vede un pero, piccolissimo.`],
    carroP: [`| Un carretto vuoto, foderato di lana. Un cartellino: «Trasporto pietre. Niente scossoni. Soffrono.»`] },
  studio: {
    cassetti: [`| «Dall'uno al novantanove. Anziane. Parlare piano.»`, `| «Dal cento al quattrocento. Socievoli.»`, `| «Dal quattrocento all'ottocento. Oggi non si sentono in vena.»`, `| «Dal novecento al milleuno. Stanno litigando. NON toccare.»`, `| «Dal milledue in poi.» Il cassetto è pieno. Qualcuno ha aggiunto una coperta.`],
    scrivania: [`| Appunti ovunque. «Il tè è nella scarpa sinistra.» «Trovare la scarpa sinistra.»`],
    grammofono: [`| Un'etichetta: «Musica per le pietre. Gli ospiti possono restare, se stanno zitti.»`],
    telescopio: [`| Un foglietto sulla lente: «Non spostare. Sto guardando dove sarà.»`],
    libreria: [`| Quaranta quaderni, tutti uguali. Sul dorso: «Ipotesi», «Ipotesi», «Ipotesi». Sull'ultimo: «Mah».`] },
  bivio: {
    tomba: [() => F('cento') ? `| Una pietra sotto il pero. Adesso c'è un nome, inciso da poco: «Leandro». Sopra, in fila, undici monete.` : `| Una pietra liscia sotto il pero. Nessun nome, nessuna data. L'erba intorno è tagliata da poco.`],
    pozzo: [`| «Acqua per i cavalli. Anche per i cavalieri, se chiedono.»`],
    carroP: [`| Un carro fermo da anni. Una gallina ci ha fatto il nido, e ha tutta l'aria di avere i documenti in regola.`] },
  vetraia: {
    grandeV: [() => F('fine4') ? `| Il tronco più vecchio. È tiepido, e silenzioso come una casa dopo una festa.` : `| Il tronco più vecchio della foresta. Appoggiando l'orecchio si sente come una stanza piena, dietro una porta.`] },
  pozzo: {
    martelli: [() => F('cento') ? `| Novantanove martelli, in fila. Uno pendeva storto. Adesso no.` : `| Martelli, appesi in fila. Tanti. Sono tutti consumati nello stesso punto.`],
    strato: [`| Uno strato di vetro, spesso come una mano. Dentro, piccolissima, c'è una finestra accesa.`, `| Un altro strato. È identico a quello sopra, tranne una crepa.`] },
  cuore: {
    grandeV: [`| Le radici non affondano nella terra. Vanno verso l'alto, come se il cielo fosse più sicuro.`] },
  ponteB: {
    pozzo: [`| L'acqua del pozzo riflette tre cieli diversi. In uno sta nevicando.`],
    dardo: [`| Una freccia ferma a mezz'aria. Non è mai caduta. Non è mai neanche arrivata.`] },
  casaP: {
    libreria: [`| Un libro di fiabe consumato agli angoli. Aren l'ha già visto. Era in un ufficio, in mezzo ai manuali di tattica.`],
    tavolaA: [`| La tavola è apparecchiata per tre. La minestra fuma.`],
    lettino: [`| Un letto piccolo. La coperta è rimboccata bene da un lato, e di fretta dall'altro.`] },
  scala: {
    fuso: [`| Un fuso alto come un campanile. Gira così piano che sembra fermo. O forse è il contrario.`],
    agoP: [`| Un ago grande come un albero. La cruna è consumata.`],
    rocchetto: [`| Un rocchetto vuoto. Sul legno, la stessa tacca ripetuta novantanove volte.`] },
};
const prima = STORY.dress;
STORY.dress = (m, W) => {
  prima(m, W); if (m === 'ponteluce' && F('fuoco')) return;
  for (const k in OSSERVA[m] || {}) W.stage.props.filter(p => p.k === k).forEach((p, i) => { const t = OSSERVA[m][k][i]; if (t && !p.act) p.act = { l: LEGGI.has(k) ? 'Leggi' : 'Osserva', piano: 1, run: C => D(C, typeof t === 'function' ? t() : t) }; });
};
