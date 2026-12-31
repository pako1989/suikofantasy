// Ladri di ricordi: dialoghi, sogni, tracce e serrature. ATTENZIONE: contiene tutta la trama di questa storia.
// Fatta a sogni: ogni sogno ha le sue tracce (TRACCE), una serratura con tre giri (SERRE) e un ricordo da restituire (ricordo).
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';

export const PALCHI18 = {};
const palco = (C, id) => PALCHI18[id](C);
export const NOMI18 = { tilla: 'Tilla', osmano: 'Osmano', quinto: 'Quinto', alviseW: 'Alvise, fornaio', severaW: 'Giudice Severa', bereniceW: 'Berenice', ninoW: 'Nino', leteW: 'Dottoressa Lete', lampW: 'Il lampionaio' };
// I sogni, in ordine. La quarta traccia di ognuno è nascosta: chi le trova tutte ha una scelta in più
export const SOGNI = { pane: { t: 'Il pane della domenica', chi: 'Alvise, fornaio', mappa: 'sognoAW' }, scuola: { t: 'Il compito in classe', chi: 'Giudice Severa', mappa: 'sognoBW' }, filo: { t: 'La donna degli ombrelli', chi: 'Berenice', mappa: 'sognoCW' }, camera: { t: 'La stanza in fondo', chi: 'Tilla', mappa: 'sognoDW' } };
export const TRACCE = {
  pane: { tazze: ['Due tazze', 'Una è sbeccata, sua. L\'altra ha un segno di rossetto.'], sacco: ['Il sacco di sale', '«Di più, Alvise. DI PIÙ.» La scrittura non è la sua.'], scarpe: ['Un biglietto del ballo', '«Valido per due. San Rocco, dopo il pane.»'], disco: ['Il grammofono', 'Il disco gira al contrario. Finisce con l\'inizio del valzer.'] },
  scuola: { banco: ['Il banco in seconda fila', 'Inciso con il compasso: «S + L, amiche fino alla pensione».'], foglietto: ['Il bigliettino', 'Le date della guerra, piccole piccole. Le «S» sono le stesse delle sentenze.'], registro: ['Il registro', '«Pini Lalla. Espulsa. Non ha detto niente.»'], cartolina: ['Una cartolina', 'Mai aperta. Un indirizzo: vicolo delle Oche, 9. È a due strade da qui.'] },
  filo: { ombrello: ['L\'ombrellino rosso', 'Serviva a stare in equilibrio. Adesso ne vende di neri.'], manifesto: ['Il manifesto', '«Berenice! Senza rete! E ride!»'], fazzoletto: ['Il fazzoletto', 'Le lacrime sono di chi guardava. Lei, cadendo, rideva ancora.'], soglia: ['La soglia', 'Consumata nel mezzo. Ogni mattina ci si ferma sopra, in punta di piedi.'] },
  camera: { disegno: ['Un disegno', 'Una bambina e un cavaliere. «Io e Quinto facciamo la guardia.»'], bicchiere: ['Un bicchiere d\'acqua', 'Portato a metà del corridoio, e lasciato lì.'], coperta: ['Il castello', 'Una coperta, due sedie. Da dentro si sente tossire, piano.'], lume: ['Il lumino', 'Qualcuno l\'ha acceso dopo. La bambina dormiva già.'] },
};
export const traccia = (k, t) => !!S.flags.tr?.[k + '.' + t], quante = k => Object.keys(TRACCE[k]).filter(t => traccia(k, t)).length, tutte = k => quante(k) === 4, reso = k => S.flags.resi?.[k], bene = () => ['pane', 'scuola', 'filo'].filter(k => reso(k) === 2).length;
const trova = (k, t) => { if (traccia(k, t)) return; (S.flags.tr ||= {})[k + '.' + t] = 1; ui.toast(`Traccia: <b>${TRACCE[k][t][0]}</b>`); };
export const SONNO = 5, sonno = () => S.flags.sonno ?? SONNO, dormi = () => { S.flags.sonno = SONNO; };
export async function disturba(C) { S.flags.sonno = sonno() - 1; C.sfx('quake'); C.shake(.4); ui.toast(sonno() > 0 ? `Chi dorme si gira nel letto. Sonno: <b>${sonno()}</b> su ${SONNO}` : 'Chi dorme si sta svegliando!'); }
// Tre giri di chiave: domanda, risposte, quale è vera, che cosa si sente quando è vera
export const SERRE = {
  pane: [['Primo giro. «Quante tazze, la domenica?»', ['Una. Vive da solo.', 'Due.', 'Tre, per gli ospiti.'], 1, 'Dentro la serratura qualcuno posa un cucchiaino.'], ['Secondo giro. «Che cosa manca, nel pane?»', ['Il lievito', 'La pazienza', 'Il sale'], 2, 'Odore di crosta. Si apre un poco.'], ['Terzo giro. «E dopo il pane?»', ['Si ballava', 'Si dormiva', 'Si facevano i conti'], 0, 'Tre quarti. Un piede batte il tempo, di là.']],
  scuola: [['Primo giro. «Chi sedeva accanto a me?»', ['Nessuno', 'Lalla', 'La prima della classe'], 1, 'Una sedia si avvicina a un\'altra sedia.'], ['Secondo giro. «Di chi era il bigliettino?»', ['Di Lalla', 'Del professore', 'Mio'], 2, 'La porta diventa rossa fino alle orecchie. Se una porta avesse le orecchie.'], ['Terzo giro. «E lei che cosa disse?»', ['Niente', 'La verità', 'Che l\'avrebbe pagata'], 0, 'Silenzio. Lo stesso di allora.']],
  filo: [['Primo giro. «Che cosa tenevo in mano?»', ['Un\'asta', 'Un ombrellino rosso', 'La mano di qualcuno'], 1, 'Un colpo di vento, da sotto.'], ['Secondo giro. «Che cosa c\'era, sotto?»', ['Niente', 'Una rete', 'Un materasso'], 0, 'La serratura trattiene il fiato.'], ['Terzo giro. «Perché sono caduta?»', ['Qualcuno mi ha spinta', 'Avevo paura', 'Ridevo'], 2, 'Una risata, dall\'altra parte. Si interrompe a metà.']],
  camera: [['Primo giro. «Chi faceva la guardia?»', ['Nessuno', 'Quinto', 'La mamma'], 1, 'Quinto si mette sull\'attenti, senza sapere perché.'], ['Secondo giro. «Dove andavo, con il bicchiere?»', ['In cucina', 'Da lei', 'A letto'], 1, 'Un passo di piedi scalzi. Poi si ferma.'], ['Terzo giro. «E perché non sono arrivata?»', ['Avevo sonno', 'Non mi importava', 'Avevo paura'], 2, 'La chiave che Tilla porta al collo è calda.']],
};
export const giro = k => S.flags.giri?.[k] || 0;
// Prova ad aprire. Ogni risposta falsa disturba chi dorme. Torna vero quando la porta è aperta
export async function apri(C, k) {
  if (!giro(k)) await D(C, k === 'camera' ? `| Una porta piccola, bianca, con le impronte di una mano di bambina ad altezza di bambina.` : `| Una porta in piedi da sola, con la serratura che respira. Tilla ci appoggia l'orecchio.\ntilla n| Le serrature dei sogni non vogliono una chiave. Vogliono la verità. Fanno tre domande, e le risposte sono nelle tracce.`);
  while (giro(k) < 3) {
    const [q, L, v, ok] = SERRE[k][giro(k)], r = await C.choose(q, [...L, 'Guardarsi ancora intorno']); if (r === 3) return false;
    if (r !== v) { await disturba(C); if (sonno() > 0) await D(C, [`tilla n| No. Ha scricchiolato male.`, `quinto n| Mia signora, la porta si è offesa.`, `osmano c| Piano. *Ninna nanna, ninna oh...* Piano, che si sveglia.`][sonno() % 3]); return false; }
    (S.flags.giri ||= {})[k] = giro(k) + 1; C.sfx('door'); await D(C, `| Clac. ${ok}`);
  }
  return true;
}
const rendi = (k, b) => { (S.flags.resi ||= {})[k] = b ? 2 : 1; S.flags.lavoro = null; ui.toast(b ? 'Ricordo restituito. Nel modo giusto' : 'Ricordo restituito'); };

// ================================================================ 1. La bottega
export async function inizio(C) {
  await C.card('Ladri di ricordi', 'Lungosonno, città che va a letto presto', 3800); await palco(C, 'bottega'); C.music('ninna'); await C.fade(0, 1200);
  await D(C, `| «Osmano. Materassi. Si provano.» L'insegna non dice altro, perché il resto è illegale.
    | Tilla Sarti ha aperto casseforti in sei città. Poi, per sbaglio, ha aperto il sogno di uno che dormiva. Da allora lavora di notte, in un negozio di materassi.
    osmano n| È arrivato uno. Ha guardato il letto e gli sono venuti gli occhi lucidi.
    tilla n| Magari è il prezzo.
    alviseW t| Scusate. Dicono che voi... sì, insomma. Che le cose perse, a volte, le ritrovate.
    osmano n| Che cosa ha perso?
    alviseW t| È questo il guaio. Non lo so.
    | Si chiama Alvise e fa il pane. Un anno fa è andato alla Casa Lete, in fondo alla via, quella con le tende bianche. Ci si va quando un ricordo fa troppo male. Si esce leggeri, e senza.
    alviseW n| E sto bene! Sto benissimo. Solo che la domenica apparecchio due tazze. E vivo da solo.
    alviseW t| E il pane non sa più di niente.
    @emote tilla …
    tilla n| Alla Casa Lete dicono che i ricordi li tolgono. Non è vero. Li chiudono a chiave, e la porta resta dentro di lei.
    tilla n| Lei dorme, noi entriamo nel suo sogno, troviamo la porta e le riportiamo il ricordo. Il resto lo decide lei.
    osmano f| Si stenda. È lana di prima tosatura. Le canto una cosa.`);
  S.flags.lavoro = 'pane'; dormi(); C.obj('Accompagna Alvise al letto di prova ed entra nel suo sogno'); set('aperto');
}
// I clienti che arrivano dopo. Si parla con loro in bottega
export const cliente = {
  scuola: async C => { await D(C, `severaW a| Questo locale non ha l'uscita di sicurezza.
    osmano n| È un negozio di materassi, giudice. Male che vada si atterra sul morbido.
    severaW n| Severa Montalto, giudice da trent'anni. Mai avuto un dubbio. Ne vado fiera.
    | Posa sul banco una sentenza. È scritta con una grafia dritta come una riga. In fondo, dove dovrebbe esserci la sua firma, c'è scritto «Lalla Pini».
    severaW t| La firmo io. Guardo la mano. E la mano scrive questo. È la sesta, questa settimana.
    tilla n| Chi è Lalla Pini?
    severaW a| Non esiste nessuna Lalla Pini! ...Ho controllato. Con una certa urgenza.
    osmano n| È stata alla Casa Lete, giudice?
    severaW n| Quarant'anni fa. Ero una ragazza. La dottoressa Lete era già così. Identica.
    @emote osmano ?`); S.flags.lavoro = 'scuola'; dormi(); C.obj('Entra nel sogno della giudice, dal letto di prova'); },
  filo: async C => { await D(C, `ninoW n| Non è per me. È per mia zia. Paga la zia? No, pago io. Ho diciotto corone e un ombrello.
    bereniceW f| Nino esagera! Io sto benissimo. Vendo ombrelli. Guardi che belli: neri. Vanno su tutto.
    | Berenice ha sessant'anni e le spalle di chi ha fatto altro, prima. Per attraversare la bottega mette un piede esattamente davanti all'altro. Non se ne accorge.
    ninoW t| Era la più grande funambola di tutta la costa. C'è un manifesto, in soffitta. Io gliel'ho mostrato. Ha detto: «Che bella signora. Chi è?»
    bereniceW f| Una bella signora davvero!
    tilla n| Lei vuole ricordare?
    bereniceW n| Io, cara, volevo solo un cuscino.
    | Ha già chiuso gli occhi. Nino guarda Tilla. Tilla guarda il letto.
    tilla t| Non mi piace. Di solito chi si stende sa perché.`); S.flags.lavoro = 'filo'; dormi(); C.obj('Entra nel sogno di Berenice, dal letto di prova'); },
};

// ================================================================ 2. Entrare
export async function entrata(C, k) {
  if (k === 'pane') {
    C.place('alviseW', 9, 7.2, 'down'); C.pose('alviseW', 'sit'); C.place('osmano', 11.2, 8.2, 'left'); await C.fade(0, 700); await D(C, `| Osmano canta. Ha una voce grande come un armadio, e la usa pianissimo. Alvise dorme alla seconda strofa.
      tilla n| Al solito. Io chiudo gli occhi, tu mi tieni il polso, e si va.
      | Tilla non sogna. Non ha mai sognato, che lei sappia. Osmano dice che è per questo che funziona: chi non ha sogni suoi trova posto in quelli degli altri.
      | Osmano, invece, non dorme da undici anni. Il sogno lo lascia passare da sveglio, come si fa con i portieri.`);
    await palco(C, 'pane'); C.music('sogno'); await C.fade(0, 1000);
    await D(C, `| Un mare. In mezzo al mare, una zattera di assi da forno. Le tazze sono alte come una persona. C'è odore di lievito fino all'orizzonte.
      osmano n| Be'. Il mio negozio è più piccolo.
      @emote quinto !
      quinto d| ALT! Chi va là! Parola d'ordine!
      | Ha una corona di cartone, un mantello che è una coperta a quadri, e una spada di legno. Ha anche una faccia serissima.
      tilla s| E tu da dove esci?
      quinto n| Quinto. Cavaliere. In servizio. Faccio la guardia ai sogni, signora. A tutti, uno per notte. Sto cercando il mio.
      osmano n| Il tuo sogno?
      quinto n| La persona che mi sogna. Ce n'era una. Mi ha dato un ordine, e poi si è svegliata. Io però sono rimasto.
      tilla n| E che ordine era?
      | Quinto apre la bocca. La richiude. Si guarda la spada.
      quinto t| ...È un ordine importantissimo. Me lo ricorderò subito.
      tilla g| Un cavaliere che ha dimenticato la missione. Sei nel posto giusto.`);
    await C.join('quinto', 3); set('quintoC');
  } else if (k === 'scuola') {
    await palco(C, 'scuola'); C.music('sogno'); await C.fade(0, 1000);
    await D(C, `| Nuvole, e sulle nuvole una scuola senza pareti. I banchi arrivano fin dove si vede. C'è un orologio. Segna sempre cinque minuti alla fine.
      quinto d| Mia signora! Sono arrivato prima io! Ho già consegnato in bianco!
      tilla n| Osmano. Che cos'hai addosso?
      osmano s| ...La camicia da notte. E tu il grembiulino.
      tilla a| Non lo dire a nessuno.
      | Una voce, da tutte le parti: «COMPITO IN CLASSE. MATERIA: GEOGRAFIA DEL MARTEDÌ. CHI COPIA SARÀ ESPULSO».
      osmano t| Non ho studiato.
      tilla n| Non esiste, la geografia del martedì.
      osmano t| Ecco, vedi. Tu hai studiato.`);
  } else if (k === 'filo') {
    await palco(C, 'filo'); C.music('sogno'); await C.fade(0, 1000);
    await D(C, `| Notte. Stelle anche sotto. Una passerella sottile, poi un'altra, poi un'altra. Da qualche parte un'orchestra accorda gli strumenti e non comincia mai.
      osmano t| Io peso centotrenta chili.
      tilla n| È un sogno.
      osmano t| Lo dica alla passerella.
      quinto n| Mia signora, qui sono già stato. Tanto tempo fa. C'era una donna che ci passeggiava sopra e rideva. Era il sogno più bello di tutta la città.
      quinto t| Adesso sono tutti così. Vuoti in mezzo. Ogni notte uno in più.
      tilla n| La Casa Lete ha molti clienti.
      quinto t| Ieri ho chiesto a un signore se si ricordava di me. Mi ha guardato le mani. Mi ci ha guardato *attraverso*.`);
  }
}

// ================================================================ 3. Tracce
const G = (k, t, txt) => async C => { await D(C, txt); trova(k, t); };
export const guarda = {
  pane: {
    tazze: G('pane', 'tazze', `| Due tazze grandi come tinozze. La prima è sbeccata. La seconda ha un segno di rossetto sull'orlo.\nosmano n| Alvise si mette il rossetto?\ntilla n| No, Osmano.`),
    sacco: G('pane', 'sacco', `| Un sacco di sale, e sopra, con il gesso: «Di più, Alvise. DI PIÙ.» Sotto, più piccolo: «Fidati.»\nquinto n| È un ordine. Gli ordini si riconoscono dalle maiuscole.`),
    scarpe: G('pane', 'scarpe', `| Un biglietto infilato fra due assi. «Gran Ballo di San Rocco. Valido per due.» A matita: «dopo il pane, prima di dormire».\ntilla f| Ballavano con la farina addosso.`),
    disco: G('pane', 'disco', `| Il grammofono suona al contrario. La fine è un rumore di porta. Poi la musica risale, risale, e in fondo c'è l'inizio del valzer.\nosmano n| Sentito così, finisce bene.\ntilla n| ...Già. Sentito così.`),
  },
  scuola: {
    banco: G('scuola', 'banco', `| «S + L, amiche fino alla pensione.» Inciso con il compasso, profondo.\nquinto n| Che cos'è la pensione?\nosmano n| Un posto dove si dorme. Più o meno.`),
    foglietto: G('scuola', 'foglietto', `| Un bigliettino piegato in sedici. Date, battaglie, un re con un numero.\ntilla n| Queste «S» le ho già viste. Sono dritte come righe.\nosmano n| Sulla sentenza.\ntilla n| Sulla sentenza.`),
    registro: G('scuola', 'registro', `| Il registro di classe. Una sola pagina, scritta mille volte. «Pini Lalla. Trovata in possesso di bigliettino. Interrogata, non ha detto niente. Espulsa.»\nosmano t| Aveva quindici anni.\ntilla n| Tutte e due.`),
    cartolina: G('scuola', 'cartolina', `| In fondo al cassetto della cattedra, sotto i gessi, una cartolina ancora nella busta. «Vicolo delle Oche, 9. Se passi di qui. L.»\nquinto s| Non l'ha mai aperta!\ntilla n| No. Però se la porta nel cassetto da quarant'anni.`),
  },
  filo: {
    ombrello: G('filo', 'ombrello', `| Un ombrellino rosso, piccolo, da equilibrio. Non ripara dalla pioggia. Non è mai servito a quello.\nosmano n| Quelli che vende sono tutti neri.`),
    manifesto: G('filo', 'manifesto', `| «BERENICE! Senza rete! E RIDE!» La donna del manifesto ha gli occhi chiusi e un piede nel vuoto.\nquinto f| È lei. È la signora che passeggiava.`),
    fazzoletto: G('filo', 'fazzoletto', `| Un fazzoletto bagnato, con le iniziali di un'altra persona. Poi un altro. Poi trecento.\ntilla n| Pianto degli spettatori. E lei?\nosmano n| Ascolta. Laggiù. Mentre cade.\n| Ride. Le è venuto da ridere, a metà del filo, e ha perso il passo. Tutto qui.`),
    soglia: G('filo', 'soglia', `| La soglia di un negozio di ombrelli, in mezzo alle stelle. È consumata esattamente al centro, dove si appoggia la punta di un piede.\ntilla n| Ogni mattina. Si ferma qui, e non sa perché.\ntilla t| Una parte di lei non ha firmato niente.`),
  },
  camera: {
    disegno: G('camera', 'disegno', `| Un disegno appeso basso. Una bambina con una chiave al collo, e un tipo con la corona. «IO E QUINTO FACCIAMO LA GUARDIA.»\n@emote quinto !\nquinto s| Quello sono io.\ntilla s| Quella... Anch'io ho una chiave.\nquinto t| Mia signora. La sua cos'apre?\ntilla t| Non lo so. Ce l'ho da sempre.`),
    bicchiere: G('camera', 'bicchiere', `| Un bicchiere d'acqua, sul pavimento, a metà strada. Pieno fino all'orlo. Chi lo portava camminava con molta attenzione.\nosmano t| Alla porta mancano ancora sei passi.\ntilla c| Lo so.`),
    coperta: G('camera', 'coperta', `| Una coperta a quadri su due sedie. È un castello. È la stessa stoffa del mantello di Quinto.\n| Da dentro si sente una tosse, dall'altra parte del muro. E una vocina: «Quinto, non sento niente. Tu senti qualcosa?»\nquinto t| Ho detto di no. È stata la mia unica bugia.`),
    lume: G('camera', 'lume', `| Un lumino da notte. È acceso. Sulla base c'è un po' di cera di un'altra candela: qualcuno è entrato, con la luce in mano, e ha acceso anche questa.\nosmano n| La bambina dormiva già.\ntilla s| Allora chi?`),
  },
};
export const sveglia = async C => { if (await C.choose('Una sveglia, grande come un vitello. Il campanello trema già.', ['Toccarla', 'Allontanarsi in punta di piedi']) === 1) return; await disturba(C); if (sonno() > 0) await D(C, `| DRIIIN.\ntilla a| CHI L'HA TOCCATA?\nquinto n| ...Il nemico, mia signora.`); };
export async function cacciati(C) { await D(C, `| Il sogno si piega come un lenzuolo. Un piede sbatte contro il comodino. Un comodino vero.\n@wait 400\nosmano n| Buono, buono. Era solo il gatto. *Ninna nanna, ninna oh...*\ntilla n| Non abbiamo un gatto.\nosmano n| Infatti dorme.`); dormi(); }

// ================================================================ 4. Restituire
export const ricordo = {
  async pane(C) {
    await palco(C, 'paneF'); C.music('memoria'); await C.fade(0, 800);
    await D(C, `| Dietro la porta c'è una cucina piccola, alle sei di mattina. Una donna con le mani nella farina.
      | È Nora, sua moglie. Assaggia l'impasto con la punta del dito. Fa una smorfia. «Di più, Alvise.» Lui ne mette ancora. «Di PIÙ.»
      | Poi c'è il valzer, con il grembiule. Poi c'è un inverno, e Nora malata. Una sedia accanto al letto. E una domenica mattina in cui lui apparecchia per due, e si accorge che è rimasto solo.
      osmano t| Ecco che cosa faceva male.
      quinto d| Mia signora. Dalle tende. Viene qualcosa.
      | È bianco, morbido, educato. Ha la forma di un cuscino e nessuna faccia. Dove passa, la cucina perde un colore.
      tilla d| Quieti. Le lascia la Casa Lete, a guardia dei ricordi chiusi. Non fanno male. Fanno *niente*. È peggio.`);
    await C.battle('paneW'); C.music('memoria');
    const T = tutte('pane'), r = await C.choose('Il ricordo è intero. C\'è Nora che balla, e c\'è l\'inverno in cui è morta.', ['Dargli solo i giorni belli', 'Dargli tutto, com\'è stato', ...(T ? ['Dargli tutto, al contrario: il dolore prima, il ballo alla fine'] : [])]), b = r === 2;
    await C.fade(1, 500); await palco(C, 'sveglio'); C.music(b ? 'speranza' : 'ninna'); await C.fade(0, 900);
    await D(C, [`| Alvise si sveglia fischiettando. Fischietta per un'ora. Poi chiede chi fosse quella signora che balla così bene, e perché non viene mai a trovarlo.
      osmano t| Tilla.
      tilla t| Lo so.
      | Il resto glielo racconta Osmano, a voce, seduto sul bordo del letto. Ci mette tutta la notte. Si poteva fare meglio.`, `| Alvise si sveglia e non dice niente. Si siede sul bordo del letto. Piange come si piange a un anno di distanza, tutto insieme, con gli arretrati.
      alviseW t| Nora. Si chiamava Nora. Come ho fatto a...
      osmano t| Faceva male.
      alviseW t| Sì. Adesso fa di nuovo male.
      | Ringrazia. Paga. Sulla porta si ferma a respirare, come chi porta un peso su per le scale.`, `| Prima l'inverno. Poi la sedia. Poi, risalendo, il valzer, la farina, il primo «di più». Nora ventenne che entra in negozio e dice: «Questo pane è sciapo».
      | Alvise si sveglia. Ha la faccia bagnata e ride.
      alviseW f| Era *sciapo*! La prima cosa che mi ha detto! Era sciapo davvero!
      tilla f| Lo è anche adesso, se posso permettermi.
      alviseW r| Nora. Si chiamava Nora. Fa malissimo. Posso... avete del sale? Devo andare a fare il pane.`][r]);
    rendi('pane', b);
    await D(C, `| Fuori albeggia. Tilla si gira la chiave fra le dita. La porta al collo da sempre, legata a uno spago. Non apre niente. Ha provato.
      osmano n| E il cavaliere?
      tilla n| Quando mi sono svegliata, non c'era più. È roba di sogno. Resta di là.
      osmano n| Ha detto che ti aspetta. Che è un cavaliere e ha tempo.
      tilla n| Che tipo.`);
    C.obj('In bottega sta per arrivare un\'altra cliente');
  },
  async scuola(C) {
    await palco(C, 'scuolaF'); C.music('memoria'); await C.fade(0, 800);
    await D(C, `| Un'aula, di quelle vere. Due ragazze in seconda fila, Severa e Lalla. Il professore ha un bigliettino in mano. «Di chi è?»
      | È caduto fra i due banchi. È di Severa. Lo sa lei, e lo sa anche Lalla.
      | Severa guarda la lavagna. Conta fino a dieci. Aspetta che qualcuno dica qualcosa. Lalla la guarda. Poi si alza, prende la cartella, ed esce. Non sbatte nemmeno la porta.
      osmano t| È lei che ha copiato. E da trent'anni fa la giudice.
      tilla n| Da trent'anni non ha un dubbio. Adesso so perché.
      | La voce, da tutte le parti: «SILENZIO IN AULA». I banchi vuoti si voltano. Hanno la forma di cuscini.
      quinto d| In guardia! E... mia signora? La capitale del martedì?
      tilla d| Mercoledì.
      quinto s| Lei è un GENIO!`);
    await C.battle('scuolaW'); C.music('memoria');
    const T = tutte('scuola'), r = await C.choose('Il ricordo è piccolo e brucia. Severa dorme con i pugni chiusi.', ['Ritoccarlo: il bigliettino era di Lalla', 'Restituirlo com\'è stato', ...(T ? ['Restituirlo, insieme alla cartolina di Lalla'] : [])]), b = r === 2;
    await C.fade(1, 500); await palco(C, 'sveglioS'); C.music(b ? 'speranza' : 'ninna'); await C.fade(0, 900);
    await D(C, [`| Severa si sveglia serena. Prende una sentenza, la firma. «Severa Montalto.» Perfetta.
      severaW n| Un lavoro ben fatto.
      | Sulla porta si ferma. Si guarda la mano. La mano sta scrivendo qualcosa sulla maniglia, col dito.
      tilla t| Non ha funzionato.
      osmano n| Le mani non le freghi.
      | Tilla le corre dietro in strada e le racconta la verità, sotto un lampione. È il modo peggiore. Ma è la verità.`, `| Severa si sveglia. Resta seduta, con la schiena dritta, per un tempo lunghissimo.
      severaW t| Ho condannato quattrocentododici persone. A ognuna ho detto: «Lei sapeva quello che faceva.»
      osmano n| E lei lo sapeva?
      severaW t| Avevo quindici anni. ...Sì.
      | Esce. Le luci del tribunale restano accese fino a mattina: sta rileggendo tutto, dalla prima.`, `| Severa si sveglia. Ha in mano una busta che prima non c'era, o che forse era in borsa da quarant'anni.
      severaW s| È a due strade da qui. È sempre stata a *due strade da qui*.
      tilla n| Che cosa le dirà?
      severaW t| Che il bigliettino era mio.
      osmano n| Lo sa.
      severaW t| Lo so che lo sa! È per questo che ci vado!
      | Dalla finestra la vedono attraversare la via, quasi di corsa. Si ferma davanti a una porta. Alza la mano. La abbassa. La alza.
      @wait 600
      | La porta si apre prima che bussi.`][r]);
    rendi('scuola', b); await visita(C);
  },
  async filo(C) {
    await palco(C, 'filoF'); C.music('triste'); await C.fade(0, 800);
    await D(C, `| Un filo, da un capo all'altro della notte. In mezzo c'è una donna seduta, con le gambe nel vuoto. Non è un ricordo. È Berenice, ed è sveglia.
      bereniceW n| Buonasera. Chi vi ha chiamati?
      tilla s| Lei non dovrebbe... I sognatori non si accorgono mai di noi.
      bereniceW f| Cara, ho camminato per trent'anni a venti metri da terra. Io mi accorgo di tutto.
      bereniceW n| So che c'è una porta, lì dietro. L'ho chiusa io. Dopo la caduta il filo mi mancava troppo, e ho preferito non saperne più niente.
      bereniceW n| Quindi, con tutto il garbo: che cosa ci fate voi, con le mani nella mia serratura?
      @emote osmano …
      osmano t| ...Ha ragione.
      quinto d| Mia signora! Arrivano! E stavolta sono arrabbiati!
      | Le Quieti salgono dal buio come schiuma. Non guardano Tilla. Guardano Berenice: è sveglia, dentro il suo sogno, e questo non è previsto.`);
    await C.battle('filoW'); C.music('triste');
    const T = tutte('filo'), r = await C.choose('La porta è aperta di un dito. Berenice aspetta una risposta.', ['Spalancarla. Nino ha pagato', 'Richiuderla e andarsene', ...(T ? ['Darle la chiave: decide lei'] : [])]), b = r === 2;
    await D(C, [`| Tilla apre. La luce esce tutta insieme: gli applausi, il filo, il vuoto, la risata, il vuoto.
      bereniceW t| Ah.
      bereniceW t| Poteva almeno chiedere.
      tilla t| Sì.`, `| Tilla appoggia la schiena alla porta finché non sente lo scatto.
      bereniceW f| Grazie. Gentile.
      | Però non si alza. Guarda la porta. Mette un piede davanti all'altro, senza accorgersene.
      quinto n| Mia signora, ha chiuso. Ma piange da un occhio solo.`, `tilla n| Ogni mattina lei si ferma sulla soglia del negozio. In punta di piedi. Lo sapeva?
      bereniceW s| ...È uno scalino.
      tilla n| Non c'è nessuno scalino.
      | Tilla sfila la chiave dalla serratura. È la prima volta che apre una cosa e non ci guarda dentro. La mette in mano a Berenice, e le chiude le dita.
      tilla n| Io so aprire le cose. Non vuol dire che siano mie. Quando vuole lei. Anche mai.
      | Berenice guarda la chiave. Poi il filo. Poi, piano, le scappa da ridere.
      bereniceW r| Oh, no. Ecco. Ecco come sono caduta!`][r]);
    await C.fade(1, 500); await palco(C, 'sveglioB'); C.music(b ? 'speranza' : 'ninna'); await C.fade(0, 900);
    await D(C, [`| Berenice si sveglia. Ricorda tutto. Bacia Nino sulla fronte, compra il cuscino, ed esce. Cammina rasente al muro.
      ninoW t| Volevo che tornasse lei. Non volevo che... Le ho chiesto se era contenta? Non gliel'ho chiesto.
      osmano n| Vai con lei. Portale l'ombrello. Quello rosso.`, `| Berenice si sveglia, fresca come un uovo, e compra il cuscino.
      ninoW a| Non avete fatto niente!
      tilla n| No.
      ninoW t| ...Lei non voleva?
      tilla n| Non lo sa. Chiediglielo tu, ogni tanto. Senza manifesto.`, `| Berenice si sveglia con il pugno chiuso. Lo apre. È vuoto, ma lei ci guarda dentro lo stesso, e lo richiude con cura.
      bereniceW n| Nino. Domani mi porti in soffitta. Il manifesto lo voglio guardare *seduta*.
      ninoW f| Sì, zia!
      bereniceW g| E tingiamo un ombrello. Uno solo. Vediamo come si vende.
      osmano n| Quanto le devo per il cuscino? Voglio dire. Quanto mi deve?`][r]);
    rendi('filo', b); await sera(C);
  },
};

// ================================================================ 5. La dottoressa
async function visita(C) {
  await palco(C, 'lete'); C.music('lama'); await C.fade(0, 700);
  await D(C, `| Suona il campanello della bottega. Non c'è vento. Una signora in bianco sta provando un materasso con due dita.
    leteW n| Troppo duro. La gente dorme male, sul duro. Pensa.
    osmano n| Dottoressa Lete.
    leteW f| Mi hanno detto che qualcuno apre le mie porte. Lavori delicati, sa? Li faccio a mano. Per ognuno trovo il posto giusto, e la chiave la butto.
    tilla d| La gente non dimentica. Apparecchia per due. Firma con il nome di un'altra.
    leteW n| Piccoli rumori. Una casa, di notte, ne fa. Meglio che urlare, no?
    | Si avvicina. Guarda Tilla come si guarda un vestito che si è cucito anni prima.
    leteW s| Oh. ...Come sei cresciuta.
    @emote tilla !
    tilla s| Ci conosciamo?
    leteW n| No, cara. È proprio il punto.
    | Il campanello suona di nuovo. Sul materasso, dove ha appoggiato le dita, non è rimasto il segno.
    osmano t| Tilla. Quella chiave. Chi te l'ha data?
    tilla t| Te l'ho detto. Ce l'ho da sempre.
    osmano t| Nessuno ha niente da sempre.`);
  C.obj('Riposati, poi torna in bottega: c\'è chi aspetta');
}
async function sera(C) {
  await palco(C, 'notte'); C.music('malanotte'); await C.fade(0, 700);
  await D(C, `| Verso sera la via si riempie di lumini bianchi. Uno per finestra. Li distribuisce la Casa Lete, gratis, con un biglietto.
    | «NOTTE SERENA. Accendete e dormite. Domattina non farà più male niente. A nessuno.»
    osmano s| Vuole togliere i ricordi a tutti? A tutta la città, in una notte?
    tilla n| Quante cose fanno male, in una città?
    osmano t| Quasi tutte quelle belle.
    | Tilla prende un lumino, lo gira. La fiamma non scalda. Per la prima volta nella sua vita le viene sonno.
    quinto n| ...signora... Mia signora...
    @emote tilla !
    tilla s| Quinto?! Sei... io sono sveglia.
    osmano n| Con chi parli?
    | Nel vetro della finestra c'è una corona di cartone. Si vede male. Si vede attraverso.
    quinto t| Stanno chiudendo i sogni. Tutti. Io non ho più dove stare. Il mio ordine, mia signora! L'ho quasi... È dietro la porta con le tende bianche. È sempre stato lì.
    tilla d| Osmano. Prendi il cuscino.
    osmano d| Quale?
    tilla d| Quello grosso.`);
  set('sera'); C.obj('Vai alla Casa Lete, in fondo alla via, a est');
}
export async function archivio(C) {
  await palco(C, 'archivio'); C.music('cella'); await C.fade(0, 900);
  await D(C, `| Scaffali fino al soffitto. Migliaia di boccette, ognuna con una luce dentro, ognuna con un nome. Fanno un rumore. Bisogna stare fermi per sentirlo: è gente che parla piano nella stanza accanto.
    leteW n| Non dovreste essere svegli.
    osmano n| È una vita che me lo dicono.
    leteW f| Guardate. Che ordine. Qui dentro nessuno piange. Sapete quante volte mi hanno ringraziata? Tutte. Non ne hanno mai saputo il motivo, ma mi hanno ringraziata.
    tilla d| E lei? Che cosa si è tolta?
    | La dottoressa indica il primo scaffale, in alto. C'è una boccetta con la polvere sopra. L'etichetta dice «Candida Lete». È la numero uno.
    leteW n| Non ne ho idea. Funziona *benissimo*.
    @wait 600
    leteW n| La tua è là. Lettera S. Sette anni appena compiuti. Sei entrata da sola, con le scarpe slacciate. Hai detto: «Per favore, mi toglie una cosa?»
    tilla s| ...Io?
    leteW n| Non avevi soldi. Hai pagato con quello che avevi. Un amico, mi pare. Uno di quelli che i bambini si inventano.
    tilla s| ...Quinto.
    | Su uno scaffale basso, ad altezza di bambina, c'è una boccetta con lo spago. Lo spago è lo stesso della chiave.
    | «Sarti Domitilla. La stanza in fondo.»
    osmano t| Tilla. Non è obbligatorio.
    tilla n| Lo so. Non lo era nemmeno per Berenice.`);
  const r = await C.choose('La boccetta è tiepida. La chiave al collo pesa.', ['«L\'ho chiusa io. La apro io.»', '«Ho paura.»']);
  await D(C, r ? `osmano n| Anch'io. Sono undici anni che non dormo. Mi si è addormentato un bambino in braccio, una volta, e ho avuto paura di svegliarlo. Non ho più smesso.\ntilla s| Non me l'avevi mai detto.\nosmano f| Non me l'avevi mai chiesto. Dai. Ti canto una cosa.` : `leteW a| Hai *chiesto* di non aprirla! Hai detto per favore!\ntilla d| Avevo sette anni. Dicevo per favore anche ai gatti.\nosmano n| Mettiti comoda. Ho portato il cuscino.`);
  await D(C, `| Tilla gira la chiave nel tappo. Gira. Dopo vent'anni e sei città, gira.
    | E Tilla Sarti, che non sogna mai, sogna.`);
  await palco(C, 'camera'); C.music('sogno'); await C.fade(0, 1400);
  await D(C, `| Un corridoio. Lunghissimo, come sono i corridoi a sette anni. Le mattonelle bianche e nere. In fondo, una porta piccola.
    quinto s| Mia signora...
    | Quinto è lì, solido, a colori. Si guarda le mani. Poi guarda lei. La guarda *dal basso*, come se si aspettasse qualcuno più piccolo.
    quinto t| Mia signora. Qui io ci abitavo.
    ${bene() ? `| Lungo il corridoio c'è qualche luce accesa. ${[reso('pane') === 2 && 'Una sa di pane salato.', reso('scuola') === 2 && 'Una sa di gesso, e di una porta che si apre.', reso('filo') === 2 && 'Una è rossa, e ride.'].filter(Boolean).join(' ')} Qualcuno, in città, non ha spento il lumino: l'ha acceso per loro.` : '| Il corridoio è buio. In città dormono tutti.'}`);
  if (bene()) { C.give('pozione2', bene()); C.give('tisana', bene()); }
  dormi(); S.flags.lavoro = 'camera'; set('camera'); C.obj('Arriva alla porta in fondo al corridoio');
}

// ================================================================ 6. La stanza in fondo
export async function finale(C) {
  await palco(C, 'fondo'); C.music('triste'); await C.fade(0, 1000);
  await D(C, `| La porta è aperta. Dietro non c'è la stanza. C'è il bianco.
    leteW n| Te l'avevo riempito bene. Vedi? Non c'è più niente da vedere.
    | Il bianco si muove. È fatto di lenzuola, di cuscini, di «su, non pensarci». È tutta la quiete di Lungosonno, quarant'anni di porte chiuse, e ha fame dell'ultima.
    tilla t| Lì dietro mia madre stava morendo. L'ultima sera mi ha chiamata, e io non sono andata. Ho fatto finta di giocare.
    tilla t| È questo, che volevo dimenticare.
    leteW n| E ti ho dato retta. Sono stata gentile. Io sono sempre stata *gentile*.
    osmano d| Dottoressa. Si sposti. Il ragazzo deve passare.
    quinto d| Mia signora! L'ORDINE! Me lo ricordo!
    | La spada di legno non è più di legno. Quinto non è più alto di prima, ma il corridoio, intorno a lui, sembra finalmente della misura giusta.
    quinto d| «Quinto, fai la guardia alla porta. Non fare entrare il niente.»`);
  if (bene()) for (const k of S.party) S.roster[k].ps = Math.min(100, (S.roster[k].ps || 0) + 20 * bene());
  await C.battle('quieteW'); await palco(C, 'stanza'); C.music('memoria'); await C.fade(0, 1400);
  await D(C, `@wait 500
    | Il bianco cade a terra, ed è un lenzuolo. Un lenzuolo normale, a righe.
    | La stanza è piccola. Un letto grande. Una finestra. Tilla arriva sulla soglia. A sette anni si era fermata a metà corridoio, con il bicchiere in mano.
    tilla t| Dodici passi. Ne avevo fatti sei.
    quinto n| Mia signora. Posso fare rapporto?
    tilla t| ...Quale rapporto?
    quinto n| Quello di quella notte. Lei dormiva. Io no. I cavalieri fanno la guardia.
    @wait 700
    quinto n| Alle due e un quarto si è aperta la porta. È uscita una signora con una candela. Camminava piano, si teneva al muro. Ha contato i passi anche lei. Dodici.
    quinto n| È venuta al castello. Ha sollevato la coperta. Lei dormiva, mia signora, con la bocca aperta e un piede fuori.
    quinto t| La signora ha riso. Piano, per non tossire. Ha detto: «Ti ho sentita giocare tutta la sera. È stata la sera più bella.»
    @emote tilla …
    tilla t| Lei... mi sentiva?
    quinto t| Attraverso il muro. Ha detto che era come avere la radio.
    quinto n| Poi si è tolta una cosa dal collo, e gliel'ha messa. Uno spago. Ha detto: «È della scatola dei biscotti. Così domani non li cerca.»
    | Tilla ha la chiave in mano. Vent'anni. Sei città. Ha provato quella chiave in ogni serratura che ha incontrato.
    tilla t| ...Dei *biscotti*.
    quinto t| Poi mi ha guardato. Di solito mi vedeva solo lei, mia signora. Ma sua madre mi ha guardato proprio qui, e ha detto: «La lascio a te.»
    quinto t| Era un ordine. Solo che il giorno dopo lei è andata alla Casa Lete, con le scarpe slacciate. E quando è tornata non mi conosceva più.
    osmano t| Accidenti a me e a quando ho smesso di portare il fazzoletto.`);
  const T = bene() === 3 && tutte('camera'), r = await C.choose('La stanza è lì. La luce della candela arriva fino alla soglia.', ['Entrare', 'Lasciare la porta socchiusa', ...(T ? ['«Riposo, cavaliere. Stanotte la guardia la faccio io.»'] : [])]); S.flags.finaleW = ['entra', 'socchiusa', 'guardia'][r];
  await D(C, [`| Tilla fa l'ultimo passo.
    | Sul letto c'è una donna giovane, più giovane di lei. Non dice niente: i ricordi non parlano se non hanno già parlato. Però ha un braccio fuori dalle coperte, con la mano aperta, dalla parte della porta. Lo teneva così ogni notte.
    | Tilla si siede. Ci mette dentro la sua. Ci sta.
    @wait 900
    tilla t| Ho portato l'acqua, mamma. In ritardo.
    | Resta finché la candela non è finita. Quando si volta, Quinto è sull'attenti, e gli tremano le ginocchia.
    quinto t| Missione compiuta. Mia signora. Adesso io... dove vado?
    tilla f| Come, dove vai? Io stanotte ho sognato. Vuol dire che domani sogno di nuovo.
    quinto s| ...E mi sogna?
    tilla f| Presentati alle dieci. Parola d'ordine: biscotti.`, `| Tilla allunga una mano. Tocca lo stipite. Poi la ritira.
    tilla t| Stasera no. Stasera ho già tanta roba.
    osmano n| Va benissimo.
    tilla n| Però non la chiudo. Quella donna, sul filo... Si può sapere che c'è una porta, e lasciarla così. Con un po' di luce che esce.
    | Accosta il battente. Resta aperto di due dita. La luce della candela disegna una riga sul pavimento, fino ai suoi piedi.
    quinto d| Faccio la guardia, mia signora. Finché vuole. Anche vent'anni.
    tilla f| Magari meno.
    quinto f| Anche meno.
    | Quando si sveglia, la prima cosa che racconta a Osmano è un sogno. È suo. Ci mette un'ora. È il sogno di una riga di luce.`, `| Quinto resta sull'attenti. Poi capisce. Gli cade la corona sugli occhi.
    quinto t| Mia signora... non ho mai... Vent'anni. Non mi sono seduto neanche una volta.
    tilla t| Lo so. Si vede. Vieni qui.
    | Alza la coperta a quadri. Il castello è piccolo. Ci stanno in due, stretti, con i piedi fuori.
    | Tilla prende la spada di legno e se la mette sulle ginocchia. Dall'altra parte del muro, qualcuno tossisce. Lei non si tappa le orecchie. Comincia a raccontare, ad alta voce, perché si senta: di casseforti, di un fornaio, di una giudice che corre, di una donna che ride.
    | Dietro il muro, dopo un po', la tosse smette. Qualcuno ascolta la radio.
    @wait 900
    quinto c| Mia signora... era questo, il pezzo che mancava?
    tilla f| Dormi, cavaliere.
    | Dorme. Con la bocca aperta e un piede fuori. Osmano, in corridoio, si siede per terra, appoggia la testa al muro, e per la prima volta dopo undici anni chiude gli occhi.`][r]);
  await mattina(C, r);
}
async function mattina(C, r) {
  await C.fade(1, 900); await palco(C, 'mattina'); C.music('speranza'); await C.fade(0, 1200);
  await D(C, `| La mattina dopo a Lungosonno fa male tutto, come al solito. La gente si alza, si stira, sospira. Qualcuno litiga. Qualcuno mette su il caffè per due e si ricorda perché.
    | Davanti a ogni porta c'è una boccetta con una luce dentro: il ricordo di chi ci abita. E un biglietto scritto a mano: «È sua. Quando vuole. Anche mai.»
    osmano n| Ne abbiamo consegnate tremila. Ho i piedi come due cuscini.
    tilla n| Ne è avanzata una.
    | È la numero uno, con la polvere sopra. La sua padrona, la dottoressa Lete, è seduta sulla panchina, in bianco, con le mani in grembo. Non sa bene che cosa fare delle mani.
    leteW t| E se dentro c'è una cosa terribile?
    tilla n| Può darsi.
    leteW t| E se invece è bella?
    tilla n| Allora fa ancora più male. Però poi uno ci mette il sale.
    @wait 600
    leteW n| ...Domani. La apro domani.
    osmano f| Domani va bene. Se le serve un letto, da noi si provano.
    ${reso('filo') === 2 ? '| In fondo alla via, nella vetrina degli ombrelli, in mezzo ai neri ce n\'è uno rosso. Una signora esce, si ferma sulla soglia, in punta di piedi. Poi ride, e scende dal gradino che non c\'è.' : ''}
    ${reso('pane') === 2 ? '| Dal forno arriva un odore che sveglia anche i gatti. Alvise ha messo fuori un cartello: «Oggi: salato».' : ''}
    | Tilla ha comprato una scatola di latta. L'ha riempita di biscotti e l'ha chiusa a chiave. La chiave è quella. Gira benissimo.
    tilla f| Che ore sono?
    osmano n| Le nove. Di mattina.
    tilla f| Ho sonno.
    osmano s| *Tu?*
    tilla f| ${['Ho un appuntamento alle dieci.', 'C\'è uno che mi aspetta davanti a una porta.', 'Devo dare il cambio alla guardia.'][r]}`);
  await C.card('Ladri di ricordi', `Finale: ${storia('ricordi').fini[r]}`, 4600); chiudi('ricordi', r); set('finita'); S.obj = ''; C.save(); await C.fade(1, 900); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'wInsonne', storia: 'ricordi', t: 'Uno che non dorme', who: ['osmano'], bond: 'bottegaW', if: () => F('aperto'), txt: `tilla n| Vendi materassi e non dormi. È come un pasticciere a dieta.
osmano n| Li collaudo. Poi mi alzo.
tilla n| E la notte che fai?
osmano n| Ascolto gli altri che respirano. È un bel rumore. Dovresti provarlo.` },
  { id: 'wCorona', storia: 'ricordi', t: 'La corona di cartone', who: ['quinto'], bond: 'guardiaW', if: () => F('quintoC') && S.party.includes('quinto'), txt: `tilla n| La corona. Chi te l'ha fatta?
quinto d| Un'artista di corte, mia signora. Aveva le forbici con la punta tonda.
tilla n| È storta.
quinto f| È il mio lato migliore.` },
  { id: 'wPeso', storia: 'ricordi', t: 'Centotrenta chili', who: ['osmano', 'quinto'], bond: 'ninnaW', if: () => reso('pane') && S.party.includes('quinto'), txt: `quinto n| Signor Osmano, lei è un gigante?
osmano n| Sono un materassaio.
quinto n| I giganti dicono sempre così.
osmano f| Vuoi salire sulle spalle?
quinto d| Un cavaliere non... Sì. Per la visuale.` },
);
