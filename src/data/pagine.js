// Lettere e pagine nascoste nelle mappe: piccole storie del mondo, da rileggere nel Diario. ATTENZIONE: contiene la trama.
// Ogni voce: id, cap, map/x/y dove si trova, t titolo, n com'è fatta, txt testo, se (condizione come in diario.js), perso: da quel fatto in poi il posto non si raggiunge più.
// Le pagine dei posti perduti non spariscono: arrivano alla Rocca, nella cesta di Pico.
import { S, give } from '../state.js';
import { ITEMS } from './chars.js';
import { ui, el, esc, auto } from '../ui.js';
import { STORY, D } from './story.js';
import { MAPS } from './maps.js';
import { vale } from './diario.js';
export const PAGINE = [
  // --- Capitolo 1 ---
  { id: 'forte', cap: 1, map: 'forte', x: 4, y: 24, perso: 'fine', t: 'Inventario delle cucine', n: 'Un foglio unto, appeso a un chiodo che non c\'è più.', txt: `Pentole: nove. Mestoli: undici. Tredici, se conto quelli storti.
Rape: basta.
Sale: poco. Timo: finito a marzo. Chi mi porta del timo mangia per primo, chi mi porta altre rape mangia le sue.
Coltelli: sette. Ieri erano otto. Solvane, se lo usi per temperare le matite lo so.
Piatti: sessantadue. Ne risultano sempre due di meno, e due di meno devono risultare. Sono dalla capitana. Non chiedete a me. Io una volta l'ho chiesto a lei.
Ferrando` },
  { id: 'tullio1', cap: 1, map: 'bosco', x: 27, y: 5, perso: 'fine', t: 'Da Tullio a Bea, prima', n: 'Una lettera con un timbro: «Respinta al confine».', txt: `Cara Bea,
la strada per Vostrad è chiusa. Dicono per una settimana. Lo dicono da un mese.
Il carro sta bene, la mula sta bene, io ho mangiato il tuo pane fino all'ultimo pezzo, e anche quello dopo l'ultimo, che era duro come un cardine. L'ho tenuto in bocca finché non è tornato pane.
Ti avevo promesso di riportarti il cesto entro l'estate. Tecnicamente è ancora estate, se uno non guarda fuori.
Non venderlo a nessun altro, il posto vicino al forno. Mi ci siedo meglio che altrove.
Tullio` },
  { id: 'conta', cap: 1, map: 'ponteluce', x: 20, y: 5, perso: 'fine', t: 'Filastrocca per fare la conta', n: 'Scritta col gesso su una lavagnetta da scuola.', txt: `Uno per il ponte, due per il mulino,
tre per chi torna e quattro per il vino.
Cinque per la luna, sei per la campana:
chi sente la settima ricomincia la settimana.

(Sotto, con un'altra calligrafia.)
La maestra chiede a Lina chi gliel'ha insegnata. Lina dice: nessuno, la sapevo già. Pico dice: anch'io. Anche il cane del mugnaio, dice Pico, ma secondo me esagera.` },
  { id: 'regole', cap: 1, map: 'locanda', x: 15, y: 9, perso: 'fine', t: 'Regolamento del Ponte Storto', n: 'Appeso dietro la porta, storto anche lui.', txt: `Uno. Il ponte è dritto. È la locanda che pende. Chi scommette il contrario paga da bere a tutti.
Due. Le biglie rotolano verso la cucina. Quello che arriva in cucina è della cucina.
Tre. Chi parla di politica paga doppio. Chi ne parla sottovoce paga triplo, perché devo anche ascoltarlo.
Quattro. Letti: sei. Posti per dormire: undici. Il gallo non è incluso nel prezzo e non è negoziabile.
Cinque. La macchia di vino sull'insegna è lì da quando ho aperto. Non si pulisce. Ci ho provato. Torna.
Gualtiero` },
  { id: 'turno', cap: 1, map: 'miniera', x: 38, y: 9, perso: 'fine', t: 'Quaderno del turno di notte', n: 'Un quaderno da minatore, con la copertina di tela cerata.', txt: `Lunedì. Tutto a posto. I cristalli fanno rumore. Berto dice che è l'acqua.
Martedì. L'acqua, stanotte, ha tossito.
Mercoledì. Ho provato a rispondere. Ho detto «buonasera», così, per educazione. Si sono abbassati un poco, come fa uno quando gli sposti la candela dagli occhi.
Giovedì. Non ho scavato. Ho detto che la vena era secca.
Venerdì. Berto ha guardato la vena, poi ha guardato me. Ha scritto «secca» anche lui.` },
  { id: 'rilievo', cap: 1, map: 'rovine', x: 32, y: 25, perso: 'fine', t: 'Rilievo di una scala', n: 'Una mappa disegnata bene, su carta che si sbriciola. Le «r» sono tutte sbagliate.', txt: `Corridoio est: quarantotto passi. Il soffitto regge.
Scala a destra: dodici gradini. Il tredicesimo sembra esserci e non c'è. Attenzione al piede sinistro.
Sala tonda: tre piedistalli. Prima il sole. Prima il sole. PRIMA IL SOLE.
Porta grande: si apre. Si apre sempre.
Quando lei si sveglia, dille subito il tuo nome. Lo sa già, ma le fa piacere.

(L'ultima riga è stata cancellata con molta forza. Si legge lo stesso.)
La prossima volta farò più in fretta.` },
  // --- Capitolo 2 ---
  { id: 'favola1', cap: 2, map: 'rocca', x: 10, y: 19, se: 'cap2', t: 'La favola della tessitrice, inizio', n: 'Dal quaderno di Maestro Orso, salvato dal fuoco insieme agli occhiali.', txt: `La raccontava mio nonno, l'inverno, sempre uguale.
C'era una volta una tessitrice così brava che la gente le portava di tutto. Le portarono la lana, e fece coperte. Le portarono la nebbia, e fece tende. Alla fine le portarono i giorni.
«Questi sono delicati», le dissero. «Se un filo si rompe bisogna fare un nodo.»
«Un nodo si vede», disse lei.
Qui mio nonno si fermava, si versava da bere e giurava di non ricordare il resto. Non sapeva mentire. Si versava da bere due volte.` },
  { id: 'tullio2', cap: 2, map: 'brina', x: 6, y: 10, se: 'brinaVista', t: 'Da Tullio a Bea, seconda', n: 'La busta è rigida di gelo. Dentro c\'è anche una briciola.', txt: `Cara Bea,
ho provato dai boschi. La mula è più intelligente di me e si è fermata prima. Ho incontrato una ragazza con un lupo, che mi ha annusato e ha detto: «Tu odori di pane.» Le ho risposto che non ne ho più da mesi. Ha detto: «Non hai capito.»
Mi ha indicato la strada per tornare indietro. Il lupo mi ha accompagnato fino al fiume, a venti passi, con una certa disapprovazione.
Le lettere te le scrivo lo stesso. Quando riaprono la strada te le porto tutte insieme, così risparmio sul francobollo.
Tullio` },
  { id: 'festaV', cap: 2, map: 'varco', x: 15, y: 9, se: 'varcoVisto', t: 'Programma della Festa d\'Inverno', n: 'Un manifesto bruciato da un lato. La data è di undici anni fa.', txt: `VARCO GRIGIO SALUTA LA NEVE
Alle tre, gara di torte. La signora Berni è pregata di lasciarne vincere un'altra.
Alle quattro, corsa delle slitte. Fino al fiume, non dentro il fiume.
Alle cinque, mele caramellate: Ilse, anni sette. «La prima è gratis, così tornate.»
Alle sei Mastro Ferro balla. Si accettano scommesse.
Alle otto lanterne, e poi tutti a casa, che domani si lavora.` },
  { id: 'bea1', cap: 2, map: 'portoventa', x: 4, y: 5, se: 'portoVisto', t: 'Da Bea a Tullio, fermo posta', n: 'Una lettera mai ritirata, con dodici timbri di mora.', txt: `Tullio,
mi hanno detto che a Portoventa la posta si ferma, e che per ritirarla si paga. Quindi se leggi questa lettera hai speso dei soldi per me, e finalmente siamo pari per il cesto.
Qui il pane si fa la mattina, perché il pomeriggio il forno serve a scaldare i bambini del quartiere. Vengono in diciotto. Uno si addormenta sempre dentro la madia. L'ho infarinato, per sbaglio, due volte.
Il tuo posto vicino al forno, lo ammetto, l'ho dato a loro. Ma ci stai anche tu. Si stringono.
Bea` },
  { id: 'conto', cap: 2, map: 'cella', x: 33, y: 18, perso: 'evasione', t: 'Conto dell\'ospite numero ventisette', n: 'Carta intestata della Casa del Debito, con il bordo dorato.', txt: `Debito iniziale: corone trenta.
Letto, giorni quaranta: ottanta.
Coperta: dodici. Restituzione della coperta: tre.
Finestra, con vista sul muro: venti.
Reclamo per la vista: cinque.
Compilazione del presente conto: quattro.
Debito attuale: corone centocinquantaquattro.
La direzione ringrazia, e ricorda all'ospite che il pagamento anticipato non dà diritto all'uscita anticipata.` },
  { id: 'biglietto', cap: 2, map: 'valico', x: 36, y: 19, perso: 'battaglia', t: 'Biglietto in una giubba rossa', n: 'Cucito dentro la fodera, perché non si bagnasse.', txt: `Se mi trovate, mi chiamo Emil Brandt e sono di Vostrad, quartiere delle Fonderie.
Dall'altra parte, con la giubba verde, c'è mio cugino Dino. È alto, ha le orecchie grandi, e corre male. Se avete lui e non me, ditegli che la canna da pesca è sua.
Se avete me e non lui, non diteglielo.
Se non avete nessuno dei due, allora questo biglietto lo butto io, e la canna da pesca ce la giochiamo a carte.` },
  // --- Capitolo 3 ---
  { id: 'formaggio', cap: 3, map: 'aeronave', x: 27, y: 9, se: 'volo', t: 'Lettera dell\'equipaggio della Malanotte', n: 'Infilata sotto un barile. Odora di stagionato.', txt: `Caro capitano,
il formaggio lo abbiamo preso noi. Tutto. Non volevamo che lo trovasse così, cioè che non lo trovasse.
Quando il fiocco ha preso fuoco lei ha gridato «calma!», e in undici anni non l'aveva mai gridato. Ci siamo spaventati moltissimo.
La paga è arrivata. Metà. Abbiamo capito il messaggio, e la prossima volta le lasciamo la crosta.
Se riparte, ci chiami. Suoni tre volte. Siamo tutti all'osteria del porto, tranne Gegio, che si è sposato, e che dice di suonare quattro.
I suoi ragazzi` },
  { id: 'bea2', cap: 3, map: 'vostrad', x: 3, y: 10, se: 'saya', t: 'Da Bea a Tullio, mai spedita', n: 'Scritta sul retro di un tagliando per la fila del calore.', txt: `Tullio,
oggi avevo il numero centosei. Ieri centodieci. Il forno si è spento martedì: la pietra pesava come sempre, e poi non pesava più.
Una signora in fila mi ha chiesto se eri mio marito, perché dicevo il tuo nome. Le ho detto: no, è uno che mi deve un cesto. Ha detto: ah, peggio.
Non te la spedisco. La posta non passa, e comunque suona troppo triste, e io non sono triste, ho soltanto freddo. Sono due cose diverse. A Vostrad lo insegnano a scuola.
Bea` },
  { id: 'ciminiere', cap: 3, map: 'caldaie', x: 9, y: 20, perso: 'trono', t: 'I nomi delle ciminiere', n: 'Un elenco inciso su una lastra di rame, a mani diverse.', txt: `Le cento ciminiere di Vostrad non hanno numeri, hanno nomi. Lo sanno solo i fuochisti.
La Zoppa. Il Vescovo. Le Due Sorelle. Tosse di Zio. Quella che Fischia. Il Tenore.
(Quasi tutti i nomi hanno accanto una data, e una tacca di campanella.)
Senza data ne restano sette: Nonna. Bellagamba. Il Notaio. La Zoppa, che non muore mai. Pentolino. Agosto.
La settima l'abbiamo chiamata Pazienza. È l'ultima arrivata. Chi legge, quando passa, la saluti.` },
  { id: 'critica', cap: 3, map: 'altariva', x: 10, y: 6, se: 'amalia', t: '«La Principessa Inutile», la recensione', n: 'Ritaglio della Gazzetta di Altariva, usato per incartare del pesce.', txt: `Terza replica al Teatro delle Vanità, e terza delusione.
L'interprete principale continua a non convincere. Il gesto con cui firma decreti senza leggerli è forzato: nessuna sovrana lo farebbe con tanta naturalezza. Inverosimile anche la scena in cui chiede ai banchieri il permesso di avere freddo.
Il pubblico ha riso molto. In prima fila una signora non ha riso affatto, e prendeva appunti.
Si segnala un buon mal di gola del suggeritore.
Due stelle.` },
  { id: 'valletti', cap: 3, map: 'galleria', x: 12, y: 6, perso: 'fine3', t: 'Istruzioni per i valletti', n: 'Un cartoncino elegante. Qualcuno ha aggiunto delle righe a matita.', txt: `Gli ospiti non toccano gli specchi. I valletti li spolverano di spalle.
Se un ospite chiede l'ora, guardare l'orologio e non il suo riflesso. Il riflesso va avanti.
Se nella sala risultano più ospiti che inviti, contare di nuovo. Se risultano ancora di più, servire da bere a tutti.

(A matita.)
La cornice nella stanza a nord è vuota. NON è rotta. È vuota.
Il signore con il cappuccio dà la mancia. Nessuno si ricorda mai quanta.` },
  { id: 'carnet', cap: 3, map: 'terrazza', x: 8, y: 12, perso: 'fine3', t: 'Un carnet di ballo', n: 'Un libriccino con la matita legata a un nastro. La calligrafia è dritta come una fila di soldati.', txt: `Primo valzer: nessuno.
Secondo: nessuno.
Terzo: contate le uscite. Cinque.
Quarto: un ambasciatore. Rifiutato.
Quinto: ricontate le uscite. Quattro.
Sesto: nessuno.
Settimo: guardarli ballare.
Lui le ha pestato un piede.

(Più sotto, in piccolo, come se la matita non fosse d'accordo.)
Non era mai successo.` },
  // --- Capitolo 4 ---
  { id: 'avviso', cap: 4, map: 'lume', x: 12, y: 7, se: 'vera', t: 'Avviso alla popolazione', n: 'Stampato in due colori. Corretto a mano, in due colori.', txt: `La Commissione per il Riscaldamento, unita e concorde, (in rosso: «concorde?») rende noto quanto segue.
La foresta detta Vetraia è di proprietà comune. (In verde: «Più nostra.» In rosso: «Più vostra di chi?»)
Il taglio inizierà all'alba. (In verde: «Quale alba?» In rosso: «La nostra. Da noi si alza prima.»)
I cittadini che sentissero delle voci sono pregati di non rispondere.

(In fondo, senza colore, a matita.)
Io ho risposto. Era gentile. Voleva sapere come andava il raccolto.` },
  { id: 'favola2', cap: 4, map: 'studio', x: 21, y: 6, se: 'vera', t: 'La favola della tessitrice, seguito', n: 'Una scheda del catalogo di Vera. Pietra numero duemiladuecentotré.', txt: `Trascrizione fedele. La pietra parla solo la sera, e solo se si è già cenato.
«...così, quando un filo si rompeva, la tessitrice non faceva il nodo. Disfaceva tutto e ricominciava. Il disegno veniva ogni volta più bello. I fili venivano ogni volta più corti.
E la gente le diceva: signora, adesso basta, è bello così.
E lei: ne manca uno.»
Ho chiesto come finisce. La pietra ha taciuto per tre giorni. Il quarto ha detto: «Non lo so. A quel punto mi addormentavo.»
Nota: ho pianto. Causa: polvere.` },
  { id: 'tullio3', cap: 4, map: 'bivio', x: 44, y: 5, se: 'oreste', t: 'Da Tullio a Bea, terza', n: 'Una lettera piegata a barchetta.', txt: `Cara Bea,
dicono che c'è una tregua. Ho contato i carri che passano: rossi da una parte, verdi dall'altra, tutti pieni di asce. Per essere una tregua porta parecchio da fare.
Un vecchio cavaliere, sotto un pero, mi ha chiesto se mi ricordavo di un certo Leandro. Gli ho detto di no. Mi ha ringraziato lo stesso, e mi ha chiesto di te. Gli ho parlato di te per due ore. Alla fine piangevamo tutti e due, e la mula.
Mi ha detto: «Vada adesso. Io ho aspettato il momento giusto.»
Parto domani. Ho il cesto.
Tullio` },
  { id: 'ufficio', cap: 4, map: 'vetraia', x: 12, y: 36, se: 'voci', t: 'Biglietti fra due reclute', n: 'Un foglietto passato avanti e indietro tante volte. Metà in rosso, metà in verde.', txt: `«Il tuo formaggio è migliore.»
«Il tuo pane, però.»
«Mia figlia ha messo un dente. Beppe.»
«Auguri! Qui nessuna novità. Fa freddo.»
«Hanno detto che domani ci mettono uno di fronte all'altro.»
«L'ho sentito.»
«Che si fa?»
«Io tiro alto.»
«Alto quanto?»
«Parecchio. Tu?»
«Anch'io. Mi raccomando, chiudi gli occhi, così non si vede che lo fai apposta.»` },
  { id: 'ambulatorio', cap: 4, map: 'pozzo', x: 25, y: 28, se: 'cento', t: 'Regole di un ambulatorio', n: 'Sotto un velo di vetro, come un fiore in un libro. Lo strato è uno di quelli in alto.', txt: `Uno. Si entra anche senza soldi. Si esce solo quando lo dico io.
Due. Chi dice «non è niente» passa per primo.
Tre. I bambini tengono in mano la lampada. Così hanno qualcosa da fare, e la paura la tiene la lampada.
Quattro. Vietato morire dopo le otto, che ho sonno.
Cinque. Chi ha avuto un braccio steccato con due cucchiai non paga. È uno solo. Lui sa chi è.
Sesta e ultima. Se arrivate e non ci sono, sono sul tetto. A quarant'anni ho deciso che le stelle vanno guardate sdraiati.
Dott. N. K.` },
  { id: 'favola3', cap: 4, map: 'cuore', x: 5, y: 14, se: 'fronte', t: 'La favola della tessitrice, quasi alla fine', n: 'Incisa su una foglia di vetro, con una calligrafia minuscola.', txt: `Un giorno uno dei fili disse alla tessitrice: «Guarda che, quando mi disfi, io me lo ricordo.»
«I fili non ricordano», disse lei.
«Hai ragione», disse il filo. «Allora come mai, quando arrivi a me, vai piano?»
La tessitrice guardò le sue mani. Era vero. Andavano piano.
Non le veniva in mente da quanto tempo.` },
  // --- Capitolo 5 ---
  { id: 'ponte', cap: 5, map: 'ponteB', x: 20, y: 27, se: 'bianca', t: 'Tullio e Bea', n: 'Un foglio solo, fermato con un sasso. Accanto ci sono un cesto e due tazze. Una fuma ancora.', txt: `«Sono sul ponte da stamattina. Il ponte è pieno di soldati fermi. Ho chiesto permesso. T.»
«Sono sul ponte da stamattina. Non ti vedo. Ti ho portato del pane. B.»
«Io vedo il pane.»
«Io vedo il cesto.»
«Sarà che siamo sullo stesso ponte in due giorni diversi.»
«Allora io resto qui, e tu resta lì. Prima o poi coincide.»

(Il resto è scritto da due mani insieme, e non si capisce quasi niente. C'è una macchia di farina a forma di gomito.)` },
  { id: 'mele', cap: 5, map: 'ponteB', x: 47, y: 23, se: 'bianca', t: 'Mele caramellate', n: 'Il cartello di una bancarella. È qui, ma nell\'aria trema un poco, come le cose che sono successe solo una volta.', txt: `MELE CARAMELLATE
di Ilse, anni diciotto. Prima avevo la bancarella a Varco Grigio. Mi sono spostata per l'aria.
La prima è gratis, così tornate.
I soldati pagano metà. I mercenari pagano il doppio. Quello grosso che piange ogni volta non paga.
Si accettano ordini per la Festa d'Inverno, al Varco, come tutti gli anni.
Mastro Ferro balla alle sei. Quest'anno ha studiato.` },
  { id: 'manuale', cap: 5, map: 'scala', x: 3, y: 38, se: 'vigilia', t: 'Manuale dell\'automa', n: 'Trentasette pagine di schemi. La prima è la sola senza disegni.', txt: `Istruzioni per chi lo troverà.
Uno. Accenderlo è facile. Il difficile è non farlo cadere dalle scale, dopo.
Due. Se chiede «hai già cenato?», non è un guasto. Rispondere la verità.
Tre. Se ripete una domanda, vuol dire che la risposta non gli è piaciuta.
Quattro. Tiene il conto delle risate. Non dirgli che lo sai.
Cinque. Nel petto c'è posto per una pietra sola. Ci metto la mia, quando sarà il momento. Così, se là fuori c'è ancora quel bambino con il cacciavite, qualcuno gli dice di mettersi una coperta.
T. R., cinquantadue anni, mani ancora ferme` },
  { id: 'smarriti', cap: 5, map: 'scala', x: 25, y: 28, se: 'vigilia', t: 'Oggetti smarriti', n: 'Una lista lunghissima, su una striscia di carta che scende per tre gradini. Le «r» sono tutte sbagliate.', txt: `Un paio di guanti. Secondo mondo.
La strada più corta per il mulino. Nono.
Il sapore della minestra di quello grosso. Quattordicesimo.
Un disegno, carboncino e succo di more. Ventesimo. SE LO TROVATE, PER FAVORE.
Le ultime due note di una canzone. Trentatreesimo.
Il nome di quello grosso. Cinquantesimo.
Un cane? Avevamo un cane?
Il motivo per cui ho cominciato questa lista. Settantottesimo.

(In fondo, molto sotto, una riga recente.)
Ha ballato. Questa non la perdo.` },
  { id: 'casa', cap: 5, map: 'casaP', x: 3, y: 10, se: 'casa5', t: 'Cose da fare prima dell\'inverno', n: 'Un foglio sul davanzale, con due calligrafie che si fanno i dispetti.', txt: `Lo spiffero della porta.
La gamba del tavolo. (Mi piace storta.)
Chiedere al mugnaio la farina, e chiedere scusa al mugnaio.
Sciarpa: accorciarla. (No. Ci cresce dentro.)
Imparare a fare la treccia. (Non ridere.) (Non sto ridendo.) (Hai saltato un passaggio.)
Misurarla sullo stipite. Dice che è più alta di ieri. (È in punta di piedi.) (Lo so. Segna lo stesso.)` },
  { id: 'favola4', cap: 5, map: 'porte', x: 4, y: 14, se: 'soglia3', t: 'La favola della tessitrice, la fine', n: 'L\'ultima pagina di un libro per bambini. Il libro non c\'è.', txt: `Allora la tessitrice, per la prima volta, chiese ai fili che cosa volessero.
Nessuno glielo aveva mai chiesto, e ci misero un po'. Poi il più corto disse: «Vorremmo provare noi.»
Lei aprì le mani. Aveva paura che cadessero tutti.
E i fili, da soli, si annodarono.

(Sotto, tre calligrafie diverse.)
«Non finiva così.»
«A casa mia sì.»
«I nodi si vedono.» «Sì. È quello il bello.»` },
];
const mie = () => S.pagine ||= [];
export const trovata = id => (S.pagine || []).includes(id);
// Pagine di posti ormai lontani, che aspettano nella cesta della Rocca
export const smarrite = () => PAGINE.filter(p => p.perso && S.flags[p.perso] && !trovata(p.id));
// Posti in cui manca ancora qualcosa, fra quelli già visitati
export const mancanti = () => { const o = {}; for (const p of PAGINE) if (!trovata(p.id) && (p.perso && S.flags[p.perso] || vale(p.se || APERTE[p.map]))) { const k = p.perso && S.flags[p.perso] ? S.flags.cap2 ? 'Cesta di Pico, alla Rocca' : null : MAPS[p.map].name; if (k) o[k] = (o[k] || 0) + 1; } return Object.entries(o); };
const APERTE = { forte: 'missione', bosco: 'boscoVisto', ponteluce: 'villaggioVisto', locanda: 'villaggioVisto', miniera: 'minieraVista', rovine: 'rovineViste', cella: 'cellaVista', valico: 'valicoVisto', caldaie: 'selene', galleria: 'ballo', terrazza: 'ballo' };
export const foglio = p => `<small>${esc(p.n)}</small><h3>${esc(p.t)}</h3>${p.txt.split('\n').map(r => r ? `<p>${esc(r.trim())}</p>` : '<hr>').join('')}`;
// Mostra una pagina a tutto schermo. Si chiude con un tocco, dopo un attimo, per non saltarla per sbaglio
const mostra = p => auto.on ? auto.log?.('', p.txt) : new Promise(res => {
  ui.endSay(); const d = el('div', '#foglio', '', ui.root), f = el('div', 'carta', foglio(p), d), b = el('button', 'btn pri', 'Metti nel Diario', d), t0 = performance.now(); f.scrollTop = 0;
  const via = () => { if (performance.now() - t0 < 500) return; d.remove(); ui.adv = null; res(); }; b.onclick = via; ui.adv = via;
});
async function raccogli(C, p, prop) {
  C.sfx('ok'); await mostra(p); if (!trovata(p.id)) mie().push(p.id); if (prop) { C.W.stage.props = C.W.stage.props.filter(q => q !== prop); } C.sfx('chest'); ui.toast(`Lettere e pagine: <b>${mie().length} di ${PAGINE.length}</b>`); C.save();
}
// Anche le perle dei forzieri rimasti in posti chiusi
const CHIUSI = { bosco: 'fine', miniera: 'fine', rovine: 'fine', valico: 'battaglia' };
export const perleC = () => Object.keys(CHIUSI).filter(m => S.flags[CHIUSI[m]]).flatMap(m => MAPS[m].chests.filter(c => c[0] === 'pe' + m && !S.chests[c[0]]));
async function cesta(C) {
  const P = perleC(); if (P.length) { await D(C, `| Sotto le carte, avvolt${P.length > 1 ? 'e una per una' : 'a'} in un fazzoletto, ${P.length > 1 ? 'ci sono delle perle' : 'c\'è una perla'}. Sul fazzoletto c'è scritto: «Rotolav${P.length > 1 ? 'ano' : 'a'} giù dalla cascata. Non ${P.length > 1 ? 'sono caramelle' : 'è una caramella'}, ho controllato.»`); for (const c of P) { S.chests[c[0]] = 1; give(c[3]); } C.sfx('chest'); ui.toast(`Hai trovato: <b>${P.map(c => ITEMS[c[3]].name).join(', ')}</b>`); C.save(); }
  const L = smarrite(), pico = S.flags.cap5 ? '' : 'bimbo n| ';
  if (!L.length) return D(C, `| Una cesta di vimini, con un cartello: «Carte trovate. Se è tua, prendila. Se non è tua, leggila piano.» Per adesso non c'è niente di nuovo.`);
  if (!S.flags.cestaVista) { S.flags.cestaVista = true; await D(C, `| Una cesta di vimini piena di carte. Sopra, un cartello scritto con molta cura: «Carte trovate. Se è tua, prendila. Se non è tua, leggila piano.»\n${pico || '| '}${pico ? 'La gente scappa e si porta dietro i fogli sbagliati. Io li metto qui. Alcuni arrivano anche giù dalla cascata. Li asciugo sul sasso.' : 'I fogli sono asciutti. Qualcuno li ha stesi uno per uno.'}`); }
  for (;;) { const Q = smarrite(); if (!Q.length) return; const R = Q.slice(0, 5), r = auto.on ? 0 : await C.choose(`Fogli che non hai ancora letto: ${Q.length}.`, [...R.map(p => p.t), 'Basta così']); if (!R[r]) return; await raccogli(C, R[r]); }
}
const prima = STORY.dress;
export const CESTA = [14, 18.6];
STORY.dress = (m, W) => {
  prima(m, W); const st = W.stage;
  for (const p of PAGINE) if (p.map === m && !trovata(p.id) && vale(p.se)) { const q = st.addProp('foglio', p.x, p.y, { id: 'pag_' + p.id, nofoot: 1 }); q.act = { l: 'Raccogli', run: C => raccogli(C, p, q) }; }
  if (m === 'rocca' && S.flags.cap2) st.addProp('cesta', ...CESTA, { id: 'cesta' }).act = { l: 'Fruga', run: cesta };
};
