// Il Crepuscolo delle Corone: dialoghi, scelte e conseguenze. ATTENZIONE: contiene tutta la trama di questa storia.
// Posizioni, inneschi e abitanti stanno in scene13.js. Formato delle battute: vedi story.js.
// È un altro impero, molto lontano da quello del gioco: qui non deve comparire niente che ne anticipi la trama.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';

export const PALCHI13 = {};
const palco = (C, id) => PALCHI13[id](C);
export const NOMI13 = { cancE: 'Il Cancelliere', marE: 'Maresciallo Ferrante', leoneE: 'Leone', nellaE: 'Nella', tobiaE: 'Tobia', teclaE: 'Tecla', guardiaE: 'Guardia', predoneE: 'Sciacallo' };
// I fogli depennati: la Cancelleria li vendeva come carta da pacchi. Con almeno quattro si apre un finale in più
export const FOGLI = {
  sapone: ['Settimo Riva, fornaio', 'Forte Cicogna. Depennato. Avvolgeva un pezzo di sapone.'],
  aquilone: ['Lena Corvi, levatrice', 'Forte Cicogna. Depennata. Volava benissimo.'],
  tavolo: ['Ivo e Matteo Sarti, gemelli', 'Forte Cicogna. Depennati con una riga sola, per risparmiare inchiostro.'],
  cassetto: ['Anita Bruni, tamburina, anni quindici', 'Forte Cicogna. Depennata. Adesso ne avrebbe ventisei.'],
  barca: ['Caspian Crest, fabbro', 'Forte Cicogna. Depennato. Protesta.'],
};
export const foglio = k => !!S.flags.fogli?.[k], quantiFogli = () => Object.keys(S.flags.fogli || {}).length, BASTANO = 4;
export const prendi = (C, k) => { (S.flags.fogli ||= {})[k] = 1; C.sfx('chest'); ui.toast(`Un foglio depennato: <b>${FOGLI[k][0]}</b>`); };

// ================================================================ 1. La strada
export async function strada(C) {
  await C.card('Il Crepuscolo delle Corone', 'Solenza, l\'ultima sera dell\'impero', 4000); await palco(C, 'strada'); C.music('triste'); await C.fade(0, 1200);
  await D(C, `| Domani all'alba l'esercito della Lega entrerà a Solenza. Lo sanno tutti. L'hanno scritto anche sui muri, con l'orario.
    | Sulla strada c'è una fila di carri lunga due miglia. Vanno tutti da una parte.
    @walk aethel 13 9 45
    | Uno solo va dall'altra.
    nellaE n| Giovanotto! Solenza è di là.
    aethel n| Lo so.
    nellaE n| No, dico: è di là, e noi veniamo di qua. Quando si vede una fila così, di solito ci si fa una domanda.
    aethel n| Me la sono fatta.
    nellaE n| E?
    aethel n| Devo leggere una cosa. In archivio. Prima che lo brucino.
    | La donna lo guarda come si guarda uno che rientra in una casa in fiamme perché ha lasciato sul fuoco il caffè.
    nellaE n| Dev'essere un bel libro.
    aethel t| È un elenco.
    @emote nellaE !
    predoneE n| Buonasera! Dogana volontaria. Si paga metà di quello che si ha.
    nellaE a| Abbiamo un baule di lenzuola.
    predoneE n| Allora un lenzuolo sì e uno no.
    @walk aethel 16 9 70
    | Aethelgard si mette in mezzo. Lo fa senza pensarci, come gli altri si tolgono il cappello.
    aethel n| Lasciate passare la signora.
    predoneE g| E tu chi saresti?
    aethel n| Nessuno. Ho un documento che lo dice.`);
  await C.battle('stradaE'); C.remove('predoneE'); C.remove('p2');
  await D(C, `| I due se ne vanno di corsa, nella direzione giusta, con tutti gli altri.
    nellaE n| Sai menare le mani. Eri soldato?
    aethel n| Capitano. Undici anni fa.
    nellaE n| E poi?
    aethel t| Poi ho aperto una porta.
    | Lei aspetta il resto. Il resto non arriva. Allora gira il carro.
    aethel s| Signora. Dove va?
    nellaE n| Indietro. Ho dimenticato le lenzuola buone.
    aethel n| Domani arriva la Lega.
    nellaE f| Appunto. Vuoi che ci arrendiamo con quelle vecchie?`);
  await porta(C);
}
async function porta(C) {
  await palco(C, 'porta'); C.music('speranza'); await C.fade(0, 1000); C.area('Solenza', 'Capitale dell\'impero, ancora per nove ore');
  await D(C, `| Le bandiere del palazzo sono a mezz'asta. Tutte e trentasei.
    aethel n| Chi è morto?
    tobiaE n| Non l'hanno detto. Stamattina il Cancelliere le ha fatte abbassare e basta.
    tobiaE n| Io faccio il portiere da quarant'anni. Le ho viste a mezz'asta per due imperatori e un cavallo. Il cavallo era molto amato.
    tobiaE n| Ma stavolta ho contato: ci siamo tutti.
    @arriva guardiaE 24 14 left ; emote tobiaE !
    guardiaE n| Aethelgard? Capitano Aethelgard?
    aethel n| Non più.
    guardiaE n| Il Cancelliere la aspetta. Ha fatto preparare il tè.
    aethel s| Non sapeva che venivo.
    guardiaE n| Ha detto: «Se in tutto l'impero c'è un uomo che stasera entra invece di uscire, è lui. Due zollette».
    @passo nellaE aethel 1
    nellaE n| Capitano, se uno ti invita a prendere il tè mentre brucia casa sua, o è molto educato o è lui che ha acceso il fuoco.
    nellaE n| Il lavatoio passa sotto il muro del palazzo. Se vuoi entrare senza dire grazie a nessuno, ti serve solo una cesta di panni in testa.`);
  const r = await C.choose('Aethelgard manca da undici anni. Come rientra?', ['Dalla porta principale, a prendere il tè', 'Dal lavatoio, con una cesta in testa']); set('via', r ? 'lavatoio' : 'invito');
  await (r ? lavatoio : te)(C); C.obj('Entra nell\'Archivio: il palazzo in mezzo alla piazza, quello con il fumo');
}
async function te(C) {
  await palco(C, 'te'); C.music('consiglio'); await C.fade(0, 900);
  await D(C, `| Il Cancelliere ha settantaquattro anni, un ministero vuoto e una teiera piena. Serve lui, perché non è rimasto nessun altro.
    cancE n| Due zollette. Sbaglio?
    aethel n| Non prendo più zucchero.
    cancE t| Ah. Allora qualcosa le abbiamo tolto davvero.
    | Sul tavolo c'è una pila di registri. Lui ne prende uno, controlla che i bordi siano pari, e lo mette nella stufa.
    aethel a| Sta bruciando l'impero.
    cancE n| Lo sto archiviando. Un impero si giudica da come finisce, capitano. Questo finirà in ordine.
    aethel n| Voglio il registro di Forte Cicogna.
    @wait 500
    | Il Cancelliere gira il cucchiaino. Il tè non ne ha bisogno.
    cancE n| Perché?
    aethel t| Perché ho aperto quella porta, e il forte è caduto. Me l'ha detto lei, in tribunale. Non mi ha mai detto i nomi.
    aethel n| Voglio sapere chi ho ucciso. Uno per uno. Poi me ne vado.
    cancE c| ...
    cancE n| Le do un consiglio, invece. Stasera vada a dormire. Domani si svegli in un paese dove quel processo non c'è mai stato.
    cancE n| Le offro undici anni, capitano. Mi creda, a chiunque altro sto dando molto meno.
    aethel d| No, grazie.
    | Il Cancelliere annuisce. Sembra quasi contento.
    cancE n| Il tè però lo finisca. È l'ultimo.
    | Uscendo, Aethelgard tiene la porta alla guardia che entra. La guardia ci mette un po' a capire che cosa deve fare. Poi corre dal Maresciallo a riferire.`);
}
async function lavatoio(C) {
  await palco(C, 'lavatoio'); C.music('villaggio'); await C.fade(0, 900);
  await D(C, `| Nel lavatoio ci sono nove donne, due uomini e tutte le lenzuola di Solenza.
    nellaE n| Piega quello. No, non così. Da militare, su.
    aethel n| Che cosa sono?
    nellaE n| Bandiere bianche.
    @wait 400
    nellaE n| Una per finestra. Trecento finestre. Mia madre diceva: puoi perdere tutto, ma non stendere mai roba grigia.
    | Aethelgard piega. Angolo con angolo, bordo con bordo. Per un po' nessuno parla.
    nellaE n| Che porta era?
    aethel n| Quella di un forte. Fuori c'erano duecento persone che scappavano. C'era neve. Avevo un ordine, col sigillo: non aprire per nessun motivo.
    nellaE n| E hai aperto.
    aethel t| Bussavano.
    | Nella prende il lenzuolo e lo mette sulla pila. È piegato meglio di tutti gli altri. Non glielo dice.
    aethel n| Al processo dissero che era stato per quello. Che il forte era caduto perché la porta era aperta. Quaranta soldati.
    aethel t| Non mi diedero mai i nomi.
    nellaE n| E sei venuto a prenderli stasera.
    aethel n| Domani saranno cenere.
    nellaE d| Allora muoviti. Se poi ti serve una mano, fatti sentire. Qui siamo in undici e abbiamo i battipanni.`);
}

// ================================================================ 2. L'Archivio
export async function lettura(C) {
  await palco(C, 'lettura'); C.music('lama'); await C.fade(0, 900); C.area('L\'Archivio dell\'Impero', 'Sei miglia di scaffali. Stamattina erano nove');
  await D(C, `| Dentro fa un caldo da forno. È perché c'è un forno.
    vespera n| È chiuso.
    aethel n| La porta era aperta.
    vespera n| La porta è aperta perché ho perso le chiavi. È chiuso lo stesso.
    | È seduta per terra, in mezzo ai libri, e infila fogli sotto il vestito. Ne ha già parecchi. Fa rumore quando respira.
    aethel n| Che cosa sta facendo?
    vespera n| Ingrasso.
    @wait 400
    vespera t| Ne bruciano un carro ogni mezz'ora. Io ne salvo nove pagine per volta. Ho fatto i conti. Non me li chieda.
    aethel n| Cerco il registro di Forte Cicogna.
    @emote vespera !
    | La ragazza smette di infilare fogli.
    vespera n| Chi è lei?
    aethel n| Uno che deve leggere quaranta nomi.
    | Lei lo guarda in faccia, poi le spalle, poi la mano, che sta ancora tenendo la porta aperta perché non sbatta.
    vespera n| Vespera Vane. Archivista di terza classe. Di prima, da stamattina: gli altri sono scappati.
    vespera n| So dove sta la frontiera. Ma ci sono le guardie del Maresciallo, tra gli scaffali. Portano i registri al forno.
    aethel n| Quante?
    vespera n| Tre. Sono lì da stanotte. Nessuno si è ricordato di dargli il cambio.
    vespera g| Sa una cosa sulle guardie, signor Quaranta Nomi? Se arriva qualcuno da dietro, con la voce giusta, e dice che il turno è finito, loro ci credono. È da dodici ore che aspettano di sentirlo.`);
  await C.join('vespera', S.roster.aethel.lv); set('archivio'); C.obj('Cerca il registro di Forte Cicogna tra gli scaffali in fondo. Alle spalle, le guardie si possono mandare a casa');
}
export const aCasa = async (C, n) => D(C, [`aethel n| Soldato. Il turno è finito.\nguardiaE s| ...Davvero? Da quando?\naethel n| Dalle sei.\n| Posa il registro. Si siede per terra. Dopo un po' si mette a ridere, piano, con la testa tra le mani.\nguardiaE f| Io ho una bambina. Ha i denti nuovi. Vado a vedere i denti.`,
  `vespera n| Matricola?\nguardiaE n| Centoquattro.\nvespera n| Centoquattro, lei risulta in licenza da ieri.\nguardiaE t| Da IERI?`,
  `aethel n| Vada a casa.\nguardiaE n| E se il Maresciallo chiede?\nvespera n| Gli dica che c'è scritto.\nguardiaE n| E c'è scritto?\n| Vespera lo scrive.`][Math.min(n, 2)]);
export const visto = async (C, n) => D(C, n ? `guardiaE a| Ancora voi! Fermi!` : `guardiaE a| Alt! L'archivio è chiuso!\nvespera n| Gliel'ho detto anch'io.`);
export async function scaffale(C, k) {
  if (k === 'sc1') { await D(C, `| «VITTORIE.» Sette ripiani. I libri sono magnifici, rilegati in rosso, e non li ha mai aperti nessuno.\nvespera n| Qui non c'è. Un impero non nasconde le cose tra le bugie. Le bugie le guardano tutti.`); return false; }
  if (k === 'sc3') { await D(C, `| «SEGRETI DI STATO.» Il ripiano è vuoto. C'è solo un biglietto: «Bruciati per primi. Il M.»\nvespera n| I segreti sono la prima cosa che si cerca. Se io volessi far sparire quaranta persone, le metterei dove uno si addormenta.`); return false; }
  await D(C, `| «SPESE MINUTE.» Candele, colla, sapone, mangime per i piccioni. Duecento volumi grigi.
    vespera n| Nessuno ha mai finito di leggere una pagina di questi. Nemmeno chi l'ha scritta.
    @wait 300
    | Eccolo. «Forte Cicogna. Coperte: 40. Calze: 40 paia. Paga: 40.» Poi una riga nera, tirata col righello.
    | E sotto, in una calligrafia bellissima: «Caduti. Nulla è dovuto».`); return true;
}
export async function registro(C) {
  await palco(C, 'registro'); C.music('triste'); await C.fade(0, 700);
  await D(C, `| Mancano i nomi. Al loro posto c'è il taglio pulito di una lama: le pagine sono state portate via.
    vespera n| Le pagine depennate non si bruciavano. Si vendevano a peso. Carta da pacchi, per il mercato.
    aethel s| ...Carta da pacchi.
    vespera n| È buona carta.
    | Aethelgard passa il dito sulla riga. Si ferma sulla data.
    aethel n| Che giorno c'è scritto qui?
    vespera n| Nove febbraio.
    aethel n| No.
    vespera n| È un nove. Io i nove li conosco.
    @passo aethel vespera -1
    aethel t| Io ho aperto la porta il dieci.
    @wait 900
    | Il forno, in fondo alla sala, fa il rumore di uno che respira.
    vespera n| Li hanno dati per morti un giorno prima.
    aethel n| Prima che aprissi. Prima della neve. Prima che bussasse qualcuno.
    vespera t| Non mandavano più rifornimenti. Tenerlo costava. Così l'hanno... tolto. E poi serviva qualcuno che l'avesse perso.
    | Undici anni. Li ha passati tutti a contare quaranta persone senza faccia, la sera, prima di dormire.
    aethel a| Chi l'ha scritto?`);
  const r = await C.choose('Vespera non risponde. Guarda la pagina. Ha le dita macchiate di inchiostro.', ['«È la sua calligrafia.»', '«Non deve dirmelo.»', 'Aspettare']); set('vespera', r);
  await D(C, [`vespera c| Sì.`, `vespera t| Sì, invece. È la mia.`, `| Aspetta. È una cosa che sa fare.\nvespera t| È la mia calligrafia.`][r]);
  await D(C, `vespera t| Avevo diciannove anni. Ero la più brava a scrivere, e mi dettero un foglio da copiare in bella. Mi dissero che era un'esercitazione.
    vespera t| Ho pensato: che belle maiuscole. Capisce? Ho guardato le maiuscole.
    vespera n| L'ho capito due anni dopo. Da allora entro qui di notte e cerco le pagine. Ne ho trovate di altri forti, di altri paesi. Di Cicogna mai.`);
  await D(C, [`aethel n| Undici anni fa ho sbagliato anch'io, convinto di fare bene.\nvespera n| Lei non ha sbagliato.\naethel n| L'ho saputo un minuto fa.`, `aethel n| Le hanno dato una penna e le hanno detto che era un gioco.\nvespera a| Non mi scusi. Per favore. È più comodo se è arrabbiato.\naethel n| Lo sono. Non con lei.`, `| Lui le porge il registro. Lei non lo prende. Allora lui se lo mette sotto il braccio e le porge l'altra mano.\naethel n| Si alzi. Non abbiamo finito.`][r]);
  await D(C, `@sfx quake
    marE a| CHIUDETE LE PORTE! Tutto al forno, e chi è dentro resta dentro!
    vespera s| Il Maresciallo Ferrante. Ha fretta. Stanotte si è messo tutte le medaglie.
    aethel n| Un'altra uscita?
    vespera n| La botola della cisterna. Porta sotto il palazzo. C'è acqua, è buio, e ci vive qualcosa.
    aethel n| Lei nuota?
    vespera n| Sono imbottita di carta, capitano. Galleggio.`);
  set('registro'); C.obj('Scendi nella botola, accanto al forno. Prima, se vuoi, cerca ancora qualche foglio depennato');
}

// ================================================================ I fogli depennati: cinque, dove uno li userebbe
export async function sapone(C) { await D(C, `nellaE n| Tieni. Sapone. Hai la faccia di uno che ha dormito in un fosso.
    aethel n| Era un bel fosso.
    | Il sapone è avvolto in un foglio scritto a mano. Un nome, e sopra una riga nera, tirata col righello.
    aethel s| Dove ha preso questa carta?
    nellaE n| Al mercato. La Cancelleria la vende a peso. È buona, non si scioglie.`); prendi(C, 'sapone'); }
export async function aquilone(C) {
  if (foglio('aquilone')) return D(C, `teclaE f| Quello con scritto «resa» vola meglio! Tira sempre verso l'alto!`);
  if (!F('avviso')) { set('tecla'); return D(C, `teclaE n| Non toccare. È il mio aquilone.
    | È fatto con un foglio scritto a mano, due canne e molta colla. In mezzo c'è un nome. Sopra il nome, una riga nera.
    aethel n| Potrei avere quel foglio?
    teclaE n| E poi con che cosa volo?
    aethel n| Con un altro foglio.
    teclaE n| Dev'essere grande. E inutile. Se è utile, poi i grandi lo rivogliono.`); }
  await D(C, `aethel n| Questo va bene?
    teclaE n| «Avviso alla cittadinanza. Domani all'alba l'impero cessa. Si prega di non correre.» È utile?
    aethel n| No.
    teclaE f| È GRANDISSIMO!`); prendi(C, 'aquilone');
}
export async function avviso(C) { await D(C, `| «Avviso alla cittadinanza. Domani all'alba l'impero cessa. Si prega di non correre.» È un foglio enorme, stampato su un lato solo.`); if (F('tecla') && !F('avviso')) { set('avviso'); C.sfx('chest'); await D(C, `| Aethelgard si guarda intorno, e lo stacca. È il secondo reato della sua vita.`); } }
export async function tavolo(C) { await D(C, `| La scrivania zoppica. Sotto la gamba corta c'è un foglio piegato in otto.
    vespera a| Ci ho scritto sopra per sei anni. SOPRA.
    | Due nomi, lo stesso cognome, una riga sola.
    vespera t| Erano gemelli. Avranno pensato di risparmiare.`); prendi(C, 'tavolo'); }
export async function cassetto(C) { await D(C, `| Il cassetto è foderato di carta, perché le matite non rotolino.
    vespera n| Aspetti. Quella non è fodera.
    aethel t| «Tamburina. Anni quindici.»
    | Lo stacca dal legno piano piano, come un cerotto.`); prendi(C, 'cassetto'); }
export async function barca(C) { await D(C, `| Una barchetta di carta gira in tondo contro la passerella. Qualcuno, di sopra, l'ha messa nello scolo per vedere dove andava.
    vespera s| Caspian. C'è scritto Caspian Crest.
    caspian n| Fa' vedere. «Arruolato il dodici febbraio. Depennato il dodici febbraio.» Hanno fatto presto.
    | Legge due volte. Poi tira fuori un mozzicone di matita e scrive, sotto: «Protesto. C. Crest.»`); prendi(C, 'barca'); }

// ================================================================ 3. La cisterna
export async function fabbro(C) {
  await palco(C, 'fabbro'); await C.fade(0, 700);
  await D(C, `| In fondo alla passerella c'è una lanterna. Accanto alla lanterna c'è un uomo che si strizza le calze.
    caspian n| Altolà. Chi va là?
    aethel n| E lei chi è?
    caspian n| L'ho chiesto prima io, ma sono raffreddato. Fabbro Caspian Crest, in servizio. Vengo a consegnare un rapporto.
    vespera n| Dalle fogne?
    caspian n| Alla porta mi hanno detto che risulto morto. Ai morti non danno il lasciapassare.
    @emote vespera ! ; emote aethel !
    caspian n| Il rapporto è il numero cinquecentosettantadue. Uno alla settimana, tutti i lunedì. I primi cinquecentosettantuno non hanno avuto risposta, e i ragazzi hanno detto: Caspian, vai a vedere se si è rotta la cassetta della posta.
    | Dal cappotto tira fuori una busta. È asciutta. Lui no.
    caspian n| «Forte Cicogna. Presenti: quaranta. Morale: discreto. Nemico: non pervenuto. Si richiedono calze.»
    @wait 1200
    | L'acqua gocciola. Aethelgard ha smesso di respirare.
    aethel s| Quanti?
    caspian n| Quaranta. Trentanove, adesso che ci sono io qui. Tengono il forte.
    vespera t| La guerra è finita da dieci anni.
    @emote caspian ?
    caspian s| ...Ah.
    | Ci pensa. Si guarda le calze.
    caspian n| Ecco perché non veniva nessuno.
    @passo aethel caspian -1.5
    | Aethelgard si è girato verso il muro. Appoggia una mano sulla pietra, poi la fronte. Le spalle gli tremano, ma non fa rumore.
    caspian n| Il suo amico sta bene?
    vespera f| Sì. Credo che sia la prima volta.
    caspian n| Il forte non è mai caduto, se è questo che si dice in giro. L'ha tenuto su quella notte lì, quella della neve. Io ero fuori.
    aethel n| ...Fuori?
    caspian n| In mezzo ai duecento. Con mia sorella, e un'incudine sulla schiena. Non chieda perché l'incudine. Quando si scappa, uno prende quello che ha.
    caspian n| Bussavamo da un'ora. Il capitano aprì. Aveva l'ordine di non farlo, lo sapevano tutti, glielo si leggeva in faccia. Tenne la porta finché non fu passata l'ultima vecchia. Si chiamava Ada e camminava pianissimo.
    caspian t| La mattina dopo vennero a prenderlo. Noi restammo. Chi sapeva fare qualcosa si arruolò: qualcuno doveva pur tenerla, quella porta.
    caspian n| Lo cerco da undici anni. Volevo dirgli una cosa.`);
  const r = await C.choose('Caspian strizza l\'altra calza.', ['«Sono io.»', '«Che cosa vuole dirgli?»', 'Non dire niente']); set('detto', r === 0); set('fabbro', r);
  await D(C, [`| Caspian lo guarda. Alza la lanterna. La abbassa.
    caspian s| Aveva la barba.
    aethel n| Me l'hanno tolta loro.
    | Il fabbro si mette sull'attenti, scalzo, in due dita d'acqua.
    caspian d| Fabbro Crest, signore. Duecento entrati. Duecentosei, adesso. Sono nati dei bambini.
    | Aethelgard non sa dove mettere le mani. Alla fine gliene tende una.
    caspian f| Era questo che volevo dirle. Il numero.`,
    `caspian n| Un numero. Ma lo dico a lui.
    aethel t| Forse non vuole sentirlo.
    caspian n| Forse. Però io le cose le consegno.`,
    `| Aethelgard apre la bocca. La richiude. Vespera lo guarda, e non dice niente neanche lei, ma in un altro modo.
    caspian n| Be'. Prima o poi spunta. Uno così non può essersi perso.`][r]);
  await D(C, `caspian n| Adesso però vorrei una risposta al rapporto. Me ne basta una. Chi comanda, di sopra?
    vespera n| Stasera? È una bella domanda.
    caspian d| Allora vengo a farla con voi.`);
  await C.join('caspian', S.roster.aethel.lv); C.give('calzeE', 1); set('caspian'); C.obj('Sali la scala in cima alla cisterna');
}
export async function sbarramento(C) {
  await palco(C, 'sbarro'); await C.fade(0, 500);
  await D(C, `| In cima alla scala c'è una grata. Dietro la grata ci sono tre lanterne.
    guardiaE a| Ordine del Maresciallo! Dal basso non sale nessuno!
    caspian n| Buonasera. C'è una cassetta per i reclami?
    guardiaE n| Lei non è quello morto?
    caspian d| Un po' meno di prima.`);
  await C.battle('sbarroE'); for (const k of ['guardiaE', 'g2', 'g3']) C.remove(k);
  await D(C, `| La grata è vecchia. Caspian la prende con due mani, la solleva dai cardini e la appoggia al muro, dritta, con cura.
    caspian n| Il ferro non ha colpa.
    | Aethelgard gliela tiene, perché non cada, finché sono passati tutti.
    @wait 300
    | Caspian lo guarda un momento di troppo.`);
}

// ================================================================ 4. La sala delle tre corone
export async function sala(C) {
  await palco(C, 'sala'); C.music('ninna'); await C.fade(0, 1000); C.area('La sala delle tre corone', 'Trono dell\'impero');
  await D(C, `| I mobili hanno già le lenzuola addosso. Ci sono bauli aperti, un guanto solo, un piatto con mezza pera.
    vespera n| La corte è partita stamattina. Sessanta carrozze.
    caspian n| Chi porta via la pera e lascia il trono?
    aethel n| Zitti. Qui c'è qualcuno.
    | Un rumore piccolo. Qualcosa di metallo che rotola, si ferma, e viene ripreso.`); C.obj('Guarda dietro il trono');
}
export async function leone(C) {
  await palco(C, 'leone'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `| Dietro il trono c'è un bambino. Ha nove anni, un cappotto con troppi bottoni, e in mano una corona. La sta facendo rotolare come un cerchio.
    leoneE n| Siete la Lega?
    aethel n| No.
    leoneE n| Peccato. Avevo preparato la faccia.
    @passo aethel leoneE 1 ; pose aethel sit
    aethel n| Che faccia?
    @wait 300
    leoneE d| Questa.
    aethel n| È una buona faccia.
    leoneE n| Sono Leone Nono, Signore delle Tre Corone, eccetera. Dell'eccetera c'è una lista. Lei si deve inchinare, credo. Ma se è già seduto va bene così.
    vespera s| Maestà. La corte è partita da dieci ore.
    leoneE n| Lo so. La zia credeva che fossi nella carrozza del Maresciallo. Il Maresciallo credeva che fossi in quella della zia.
    leoneE n| Io ero in bagno.
    @wait 700
    | Nessuno ride. Caspian si toglie il cappotto e glielo mette sulle spalle. Pesa più della corona.
    caspian n| Ha mangiato, Maestà?
    leoneE n| Il Cancelliere mi ha portato la minestra. È tornato indietro. È l'unico.
    leoneE t| Poi ha abbassato le bandiere. Gli ho chiesto chi era morto. Ha detto: «Lei, Maestà. Ma non si preoccupi, è solo per stasera».`);
  const r = await C.choose('Il bambino aspetta che qualcuno gli spieghi.', ['«Vuole nasconderla.»', '«Che cosa vorrebbe fare, lei?»', '«Le va un pezzo di pera?»']); set('leone', r);
  await D(C, [`leoneE n| Da chi?\naethel n| Da domani.\n| Leone ci pensa. Fa rotolare la corona fino al piede di Aethelgard.\nleoneE n| Allora questa è meglio che la tenga lei. Fa rumore.`,
    `leoneE s| Io?\n| Guarda gli altri, per vedere se è una domanda a trabocchetto.\nleoneE n| Nessuno me l'ha mai chiesto. Posso pensarci?\naethel n| Quanto le serve.\nleoneE n| Grazie. Di solito mi danno il foglio già scritto.`,
    `| La dividono in quattro. La fetta più grande va al bambino. È un errore di tutti e tre.\nleoneE f| Era della zia. La zia conta sempre le fette.\ncaspian n| Dica che è stata la Lega.`][r]);
  await D(C, `@sfx door ; arriva cancE 24 18 up
    @walk cancE 22.6 9.4 60 ; emote cancE !
    | Dalla porta di servizio entra un vecchio con una pila di registri fin sotto il mento. Vede quattro persone sedute dietro un trono. Si ferma.
    cancE n| Un momento solo. Finisco questi e sono da voi.
    | Va alla stufa. Si rimbocca le maniche, che sono pulitissime.`);
  set('trovato'); C.obj('Parla con il Cancelliere, vicino alla stufa. Dopo, non si torna indietro');
}
export async function finale(C) {
  await palco(C, 'tavolo'); C.music('consiglio'); await C.fade(0, 800);
  await D(C, `| Il Cancelliere è seduto accanto alla stufa, con una pila di registri a destra e una più bassa a sinistra. Non alza gli occhi.
    cancE n| Capitano. ${S.flags.via === 'invito' ? 'Il tè si è raffreddato.' : 'Mi hanno detto che è entrato dalla lavanderia. Mi sembra giusto. È il posto più pulito che abbiamo.'}
    aethel a| Nove febbraio.
    @wait 700
    | La mano del Cancelliere si ferma a metà strada tra la pila e la stufa.
    cancE c| Ah. L'ha trovato.
    aethel a| Mi ha lasciato credere per undici anni di averli uccisi.
    cancE t| Sì.
    caspian n| Rapporto numero cinquecentosettantadue, signore. Presenti: quaranta. Si richiedono calze.
    | Il Cancelliere guarda la busta. La prende con due dita. La legge. La rilegge.
    cancE s| Sono vivi?
    caspian n| Abbastanza.
    @pose cancE sit
    | Non dice niente per parecchio tempo. Quando ricomincia ha la voce di un uomo molto più vecchio.
    cancE t| Non c'erano i soldi per il pane. Dovevo togliere un forte. Ho scelto il più lontano, perché era il più facile da non guardare. Poi lei aprì quella porta, e io ebbi qualcuno a cui dare la colpa.
    cancE t| Le ho rubato undici anni, capitano, perché tornavano i conti.
    @sfx door
    marE a| Commovente.`);
  C.music('guerra');
  await D(C, `@arriva marE 15 19 up ; arriva guardiaE 13.4 20 up ; cam 16 15 700
    marE n| Sessanta carrozze, e il ragazzino era qui. Dietro la sedia. Cancelliere, lei è un uomo pieno di sorprese.
    cancE a| Maresciallo. Lei è in congedo.
    marE g| Lo sono da domani. La Lega paga bene. Una villa, una pensione, e tengo le medaglie. In cambio vogliono una cosa piccola. Alta così.
    @passo leoneE aethel 1.5
    leoneE t| Ma lei mi ha insegnato ad andare a cavallo.
    marE n| Niente di personale, Maestà.
    | Aethelgard non sguaina subito. Prima fa due passi, e si mette tra il Maresciallo e il bambino. In mezzo. Come davanti a una porta.
    aethel d| Questa resta chiusa.`);
  if (S.flags.via === 'lavatoio') await D(C, `@sfx smash ; arriva nellaE 12 21 up
    nellaE a| Eccoli! Quello con la fiaccola è mio!
    | Undici battipanni entrano dalla porta di servizio. L'addetto alle fiamme aveva un piano di fuga. Non comprendeva Nella.`);
  else await D(C, `marE n| La sua visita me l'hanno riferita, capitano. Ho portato un uomo in più. E una torcia.`);
  await C.battle(S.flags.via === 'lavatoio' ? 'maresE1' : 'maresE2'); C.remove('guardiaE'); C.remove('nellaE'); C.pose('marE', 'sit'); C.music('consiglio');
  await D(C, `| Il Maresciallo è seduto per terra. Le medaglie sono finite sotto i mobili. Ne raccoglie una, la guarda, e non si ricorda per che cosa gliel'hanno data.
    marE t| Ha tenuto la porta anche a me, quella volta. Al tribunale. Uscivo io, e lei era in catene, e mi ha tenuto la porta.
    aethel n| Usciva. Era più comodo.
    @sparisci marE`);
  set('ora'); C.obj('Resta un\'ora. Quando vuoi, ascolta il Cancelliere');
}
// Dopo il Maresciallo si torna liberi: la decisione si prende parlando di nuovo con il Cancelliere
export async function dilemma(C) {
  await palco(C, 'tavolo'); C.music('triste'); await C.fade(0, 700);
  await D(C, `@cam 20 12 900
    | Fuori comincia a schiarire. Dalla pianura arriva un rumore basso, regolare. Sono tamburi, o carri, o tutti e due.
    cancE n| Resta un'ora. Restano questi. Prima di dirmi che cosa sono, mi lasci dire che cosa c'è dentro.
    cancE n| C'è Forte Cicogna. Ci sono altri undici forti e sei paesi, tolti con la stessa riga. Se la Lega li trova, tutti sapranno. Il suo nome sarà pulito, capitano. Il mio sarà quello giusto.
    vespera n| E allora perché bruciarli?
    cancE n| Perché ci sono anche i disertori. Quattrocento. Con scritto in quale fienile dormono, e chi gli porta la cena. Ci sono quelli che hanno parlato male di noi, e quelli che hanno parlato bene. Domani serviranno tutti e due gli elenchi.
    cancE t| E c'è un ritratto. A olio. Un bambino di nove anni, molto somigliante.
    @wait 600
    leoneE n| Quindi sono morto per quello. Per non farmi trovare.
    cancE c| Era l'unica cosa che so fare, Maestà. Togliere un nome da un elenco. Per una volta volevo farlo a fin di bene.
    | Il Cancelliere spinge la pila verso Aethelgard. Poi appoggia le mani sulle ginocchia.
    cancE n| Decida lei. Io ho già deciso abbastanza.`);
  const b = quantiFogli() >= BASTANO, L = ['Bruciare tutto: chi si nasconde resta nascosto', 'Salvare tutto: la verità, intera, anche quella che fa male', ...(b ? ['Chiedere a Leone (hai i fogli depennati)'] : [])];
  const r = await C.choose('Una stufa, un\'ora, e tutto quello che un impero sapeva di sé.', L); set('finaleE', ['cenere', 'archivio', 'decreto'][r]);
  await [cenere, archivio, decreto][r](C); await epilogo(C);
}
async function cenere(C) {
  await D(C, `| Aethelgard prende il registro di Forte Cicogna. Lo tiene un momento. Pesa come un pane.
    vespera t| Se brucia quello, per la legge lei resta colpevole.
    aethel n| Se brucia tutto, non resta neanche la legge.
    @sfx fire
    | Va nella stufa per primo. Gli altri lo seguono, uno alla volta, senza fretta. Il ritratto lo mette Leone. Gli fa la faccia, prima.
    vespera n| Undici anni che salvo pagine.
    aethel n| Quante ne sa a memoria?
    @wait 500
    vespera s| ...Tutte.
    aethel n| Allora non le ha bruciate nessuno.
    caspian ${F('detto') ? 'f' : 'd'}| ${F('detto') ? 'Al forte lo sanno già, capitano, che cosa ha fatto. Non gliel\'ha detto un registro.' : 'Capitano. Perché è lei, il capitano. Me ne sono accorto alla grata: a palazzo nessuno tiene la porta a nessuno.\n    aethel s| Da allora lo sa?\n    caspian f| Aspettavo che finisse di decidere se dirmelo. Duecentosei, signore. Era questo il numero. Quelli che sono entrati, più i bambini.'}`);
}
async function archivio(C) {
  await D(C, `aethel n| La stufa si spegne.
    cancE t| Pagheranno anche quelli che non c'entrano.
    aethel n| Lo so. Per questo ci diamo un'ora di vantaggio.
    vespera d| Quattrocento nomi. Io leggo, voi correte.
    @sfx door
    | Vespera legge ad alta voce, dalla finestra, con una dizione perfetta. Sotto, in piazza, chi ha un cavallo ascolta il suo paese e parte. Qualcuno arriverà in tempo. Non tutti.
    | Lei li legge lo stesso, fino all'ultimo. Quando ha finito non ha più voce.
    leoneE n| E io?
    aethel n| Il ritratto resta. È la verità anche quello.
    | Leone lo guarda a lungo. Poi prende la penna del Cancelliere e gli disegna i baffi.
    leoneE n| Adesso somiglia allo zio.
    caspian ${F('detto') ? 'f' : 'd'}| ${F('detto') ? 'Duecentosei, capitano. Adesso c\'è scritto anche qui. Ce l\'ho messo io, in fondo. Con un errore.' : 'Ci manca una riga, su Cicogna. «Il capitano ha fatto bene.» La scrivo io, capitano. Perché è lei, vero? Tiene le porte a tutti.\n    aethel c| ...Sì.\n    caspian f| Duecentosei, signore. Glielo dovevo.'}`);
}
async function decreto(C) {
  await D(C, `| Aethelgard mette sul tavolo i fogli depennati. Uno sa di sapone. Uno ha ancora lo spago dell'aquilone.
    aethel n| Maestà. Ha avuto tempo di pensarci?
    leoneE n| Un po'. Posso chiedere una cosa? Io comando ancora?
    vespera n| Per quarantacinque minuti.
    leoneE d| Allora mi serve una penna. E uno sgabello.
    @walk leoneE 21 13.6 50 ; face leoneE up
    | Sale sullo sgabello. Con la lingua tra i denti, comincia a scrivere. Ogni tanto chiede come si scrive una parola. Il Cancelliere gliela dice, piano.
    leoneE n| «Noi, Leone, eccetera. Primo. Quelli di Forte Cicogna, e degli altri forti, e dei sei paesi, non sono morti. Ci siamo sbagliati. Scusate.»
    leoneE n| «Secondo. Possono andare a casa. Con le calze.»
    @emote caspian !
    leoneE n| «Terzo. Il capitano ha fatto bene ad aprire.» È giusto, bene? O si dice benissimo?
    | Aethelgard non riesce a rispondere.
    vespera f| Bene va benissimo.
    leoneE n| «Quarto.»
    @wait 600
    leoneE t| Il quarto lo può scrivere lei, signorina? Ha una bella calligrafia. Deve venire dritta.
    | Vespera prende la penna. Le trema la mano. È la prima volta.
    leoneE n| «Leone Nono non c'è mai stato.»
    @wait 1000
    | Lei tira la riga. Undici anni fa ne ha tirata una uguale. Questa la fa ridere e piangere, e viene storta, ed è la più bella che abbia mai fatto.
    leoneE n| È il mio primo decreto. Com'è?
    cancE t| Breve, Maestà. I migliori sono brevi.
    leoneE f| È anche l'ultimo. Adesso posso togliermela?
    | La corona la prende Aethelgard. La mette sul trono, dove sta benissimo da sola. Poi bruciano il resto: i fienili, gli elenchi, il ritratto. Il decreto e i fogli no.
    caspian ${F('detto') ? 'f' : 'd'}| ${F('detto') ? 'Una risposta. Cinquecentosettantadue rapporti, e una risposta. La faccio incorniciare.' : '«Il capitano ha fatto bene.» Se lo tenga lei, il foglio, signore. È indirizzato a lei.\n    aethel s| ...Da quando lo sa?\n    caspian f| Dalla grata. Nessuno tiene la porta a un fabbro. Duecentosei, capitano. Volevo dirle il numero.'}`);
}
async function epilogo(C) {
  const f = S.flags.finaleE; await palco(C, 'alba'); C.music('speranza'); await C.fade(0, 1400);
  await D(C, `| All'alba la Lega entra a Solenza. Trova le strade spazzate, trecento lenzuola alle finestre, bianchissime, e un vecchio seduto sui gradini con una teiera.
    cancE n| Buongiorno. Sono il Cancelliere. Credo che stiate cercando me.
    nellaE n| E pulitevi i piedi.
    | ${{ cenere: 'Chiesero dell\'imperatore. Nessuno ne sapeva niente. Una lavandaia giurò che non ne avevano mai avuto uno: solo tanti bottoni da attaccare.', archivio: 'Chiesero dell\'imperatore. Gli diedero il ritratto. Cercarono a lungo un bambino con i baffi.', decreto: 'Chiesero dell\'imperatore. Il Cancelliere mostrò il decreto, quarto comma. Era in regola. C\'era anche il bollo.' }[f]}`);
  await palco(C, 'forte'); C.music('villaggio'); await C.fade(0, 1400);
  await D(C, `| Tre settimane dopo, molto più a nord, qualcuno bussa alla porta di un forte che per undici anni non è esistito.
    @wait 500
    | Sono in quattro. Un fabbro con quaranta paia di calze. Una donna con i capelli azzurri e le tasche piene di fogli. Un bambino di nove anni che ha chiesto di imparare a fare il pane.
    leoneE n| Bussiamo?
    caspian n| È aperta. È sempre aperta. È un capriccio nostro.
    | Il quarto è rimasto un passo indietro. Guarda la porta. È più piccola di come se la ricordava.
    vespera n| Capitano. Entra?
    aethel t| Non so come si fa. Di solito la tengo.
    @wait 700
    | Allora il bambino va avanti, spinge il battente con tutte e due le mani, e ci appoggia contro la schiena perché non si chiuda.
    leoneE f| Prego.
    @walk aethel 15 7 34
    | ${{ cenere: 'Vespera, la sera, cominciò a scrivere i nomi a memoria. Quaranta, poi gli altri undici forti, poi i sei paesi. Ci mise un inverno. Senza nemmeno una riga nera.', archivio: 'Dei quattrocento, trecentododici arrivarono in tempo a casa di qualcun altro. Vespera tenne il conto anche degli altri. Ogni anno, il nove febbraio, li legge ad alta voce.', decreto: 'Il decreto lo appesero in cucina, tra il calendario e le cipolle. Sotto, col gesso, ognuno dei quaranta scrisse «presente». Il fornaio Settimo lo scrisse due volte, perché quel giorno era molto contento.' }[f]}`);
  await C.card('Il Crepuscolo delle Corone', `Finale: ${storia('corone').fini[['cenere', 'archivio', 'decreto'].indexOf(f)]}`, 4600); chiudi('corone', ['cenere', 'archivio', 'decreto'].indexOf(f)); S.obj = ''; S.flags.finita = 1; C.save(); await C.fade(1, 900); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'eMani', storia: 'corone', t: 'Inchiostro', who: ['vespera'], bond: 'noteamargine', if: () => F('registro'), txt: `vespera n| Non va via. L'inchiostro buono non va via mai. Ho provato con il limone, con la cenere, con la pomice.
aethel n| Io ho una spada con cui non ho mai ucciso quaranta persone.
vespera n| È un modo di consolarmi?
aethel n| Ci sto lavorando.
| Lei guarda la spada, poi le proprie dita.
vespera f| Quando ha finito me lo dica. Lo trascrivo.` },
  { id: 'eIncudine', storia: 'corone', t: 'L\'incudine', who: ['caspian'], bond: 'cardini', if: () => F('caspian'), txt: `aethel n| Perché l'incudine?
caspian n| Mia sorella prese i figli. Io presi quella. Pensavo: i figli camminano, l'incudine no.
aethel n| Pesa.
caspian n| Da morire. Ma sa una cosa? Quando arrivi in un posto dove nessuno ti conosce e appoggi per terra un'incudine, capiscono tutti che hai intenzione di restare.
| Aethelgard ci pensa per un pezzo. In undici anni non ha mai appoggiato niente.` },
  { id: 'eRapporti', storia: 'corone', t: 'Cinquecentosettantuno', who: ['vespera', 'caspian'], bond: 'duecopie', if: () => F('caspian'), txt: `vespera n| I suoi rapporti arrivavano.
caspian s| Arrivavano?
vespera t| In una cesta, sotto le scale. Con una riga nera sopra il mittente. Nessuno li apriva.
caspian n| E lei?
@wait 400
vespera n| Io sì, di notte. Credevo che li inventasse qualcuno, per ridere. Il centododici era il mio preferito.
caspian f| Quello della capra!
vespera f| Quello della capra.` },
);
