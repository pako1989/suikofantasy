// Cinque chiavi: dialoghi, indizi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Cinque persone scendono in una miniera allagata, ognuna con una chiave. Una lavora per il Consorzio, e a ogni partita è un'altra: sta in S.flags.trKc (chi non è ancora toccato su questo dispositivo ha la precedenza).
// Gli indizi si calcolano da due tabelle: TRATTI (mano, lampada, suole) e VERG (chi altri, quella notte, non era dove dice). Basta la lampada insieme a un'altra cosa qualunque: lo controlla test/cinque.cjs.
// A che punto si è in S.flags.attoKc (0-4), cose viste in visKc, segni sul taccuino in segniKc, chi si accusa in accKc (id, o 'nessuno'), mani libere in liberaKc, firma in firmaKc, chi resta indietro in dietroKc.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { visti, scrivi } from './finali.js';
import { taccuino } from '../taccuino.js';
import { ui, auto } from '../ui.js';

export const PALCHI58 = {};
const palco = async (C, id, ms = 500) => { await PALCHI58[id](C); await C.fade(0, ms); };
export const NOMI58 = { zelmiraKc: 'Zelmira', bartoloKc: 'Bartolo', laviniaKc: 'Lavinia', medardoKc: 'Medardo', placidaKc: 'Suor Placida', sestoKc: 'Sesto', ravelliKc: 'Ispettore Ravelli', uomoKc: 'Uomo del Consorzio', scafaKc: 'Palombaro del Consorzio' };
export const QUATTRO = ['bartoloKc', 'laviniaKc', 'medardoKc', 'placidaKc'];
export const attoKc = () => S.flags?.attoKc || 0, vistoKc = k => !!S.flags?.visKc?.[k], trKc = () => S.flags?.trKc || QUATTRO[0];
const N = k => NOMI58[k], fem = k => k === 'laviniaKc' || k === 'placidaKc', gioca = f => { ui.endSay(); return f; };
// [mancino, lampada a olio, suole chiodate]
export const TRATTI = { bartoloKc: [1, 1, 1], laviniaKc: [0, 1, 0], medardoKc: [1, 0, 0], placidaKc: [0, 0, 1] };
// Per ogni colpevole, chi altri quella notte non era dove dice
export const VERG = { bartoloKc: 'medardoKc', medardoKc: 'laviniaKc', laviniaKc: 'placidaKc', placidaKc: 'bartoloKc' };
const T = i => TRATTI[trKc()][i], assente = k => k === trKc() || k === VERG[trKc()];
// Tocca a chi non è ancora toccato; quando sono toccati tutti e quattro si ricomincia da capo, ma mai lo stesso due volte di fila
export function pesca() { const v = visti(); let L = v.chiaviKc || []; const ult = L[L.length - 1]; if (L.length >= 4) L = []; const q = QUATTRO.filter(k => !L.includes(k) && (k !== ult || L.length)), k = auto.traditore || q[Math.floor(Math.random() * q.length)]; S.flags.trKc = k; scrivi({ ...v, chiaviKc: [...L.filter(x => x !== k), k] }); return k; }

// ---------------------------------------------------------------- Il taccuino
const SA = {
  bartoloKc: ['Taglia il pane con la sinistra.', 'La sua lampada va a olio, e fuma.', 'Stivali da miniera, con i chiodi.'],
  laviniaKc: ['Scrive con la destra.', 'Ha una lampada a olio, nuova. Fuma anche quella.', 'Scarpe da città, suola liscia.'],
  medardoKc: ['Mescola le carte con la sinistra.', 'La sua lampada è un\'ecolite: luce fredda, niente fumo.', 'Scarpe da ballo, suola liscia.'],
  placidaKc: ['Mescola la minestra con la destra.', 'Gira con un\'ecolite, avvolta in un fazzoletto.', 'Scarponi da montagna, con i chiodi.'],
};
const POSTI = { bartoloKc: ['in cucina, ad accendere la stufa', 'La stufa'], laviniaKc: ['allo scrittoio, a ricopiare un documento', 'Lo scrittoio'], medardoKc: ['al tavolo, a fare un solitario', 'Il tavolo da gioco'], placidaKc: ['in cappella, a dire il rosario', 'La cappella'] };
// Gli indizi: chi va d'accordo con ciascuno. `v` è la cosa che si deve aver guardato
export const INDIZI58 = {
  cavo: { v: 'cavo', t: () => T(0) ? 'Il cavo dell\'argano l\'ha tagliato una mano sinistra.' : 'Il cavo dell\'argano l\'ha tagliato una mano destra.', va: k => TRATTI[k][0] === T(0) },
  lume: { v: 'lume', t: () => T(1) ? 'Il segnale nel pozzo l\'ha fatto una lampada a olio.' : 'Il segnale nel pozzo l\'ha fatto un\'ecolite.', va: k => TRATTI[k][1] === T(1) },
  polvere: { v: 'polvere', t: () => `Due posti hanno ancora la polvere intatta: ${QUATTRO.filter(assente).map(k => POSTI[k][1].toLowerCase()).join(' e ')}. Chi diceva di esserci non c'era.`, va: assente },
  fango: { v: 'fango', t: () => T(2) ? 'La valvola l\'ha chiusa qualcuno con le suole chiodate.' : 'La valvola l\'ha chiusa qualcuno con le suole lisce.', va: k => TRATTI[k][2] === T(2) },
};
export const sospetti = L => QUATTRO.filter(k => L.every(i => INDIZI58[i].va(k)));
const haPolvere = () => QUATTRO.every(k => vistoKc('p' + k));
const trovato = k => k === 'polvere' ? haPolvere() : vistoKc(k);
export const pagina = accusa => ({
  titolo: 'Il taccuino dei sospetti', accusa, segni: S.flags.segniKc ||= {},
  dice: accusa ? 'Una di queste persone lavora per il Consorzio. Chi?' : 'Tocca un volto per rileggere che cosa sai. Accanto a ogni indizio segna chi può essere stato e chi no.',
  gente: QUATTRO.map(k => ({ id: k, n: N(k), sa: vistoKc('t0' + k) ? SA[k] : ['Non ci hai ancora parlato.'] })),
  indizi: Object.entries(INDIZI58).filter(([k]) => trovato(k)).map(([k, q]) => ({ k, t: q.t() })), nessuno: 'Non accuso nessuno',
});
export const apriTaccuino = () => gioca(taccuino)(pagina(0));

// ---------------------------------------------------------------- La casa dell'argano
export async function apertura(C) {
  pesca(); await palco(C, 'casa', 1200);
  await D(C, `| La Fonda era una miniera d'argento. Da vent'anni è una miniera d'acqua.
    | Una notte il lago ci è entrato dentro. Il Consorzio ha fatto una corona di fiori, ha chiuso il cancello e ha scritto sul giornale: «Nessuna vittima».
    | Stasera, nella casa dell'argano, ci sono cinque persone che non si conoscono. Hanno tutte la stessa lettera in mano.
    zelmiraKc n| «Le pompe reggono fino all'alba. Portate la vostra chiave. In fondo c'è una porta, e da soli non si apre.» Senza firma.
    medardoKc g| Uguale. Speravo in un errore personale.
    laviniaKc n| Avvocata Lavinia Serra. Buonasera. La mia chiave viene da un fascicolo. Non chiedete quale.
    bartoloKc n| Bartolo. Ho scavato qui per trent'anni. La chiave era di mio fratello.
    placidaKc f| Suor Placida. La mia era del cappellano. Ho portato la minestra.
    medardoKc n| Medardo. La mia l'ho vinta a carte.
    @wait 500
    laviniaKc n| E lei?
    | Zelmira fa la palombara: va a prendere le cose che la gente lascia cadere in acqua. Ha una fiocina, i capelli ancora umidi e un cognome che in paese nessuno dice volentieri.
    zelmiraKc n| Zelmira Tagliavia.
    @wait 700
    | Bartolo smette di tagliare il pane.
    bartoloKc a| La figlia del pompista.
    zelmiraKc d| Sì. Quello che ha aperto la valvola sbagliata. Quello che ha allagato tutto. Lo so, me l'hanno spiegato. Ogni giorno, per vent'anni.
    zelmiraKc t| È morto a ottobre. L'ultima cosa che ha detto è stata: «Non era la valvola».
    @wait 700
    placidaKc n| Minestra?`);
  await palco(C, 'ladra'); C.music('lama');
  await D(C, `| Più tardi. I cappotti sono appesi in fila accanto alla porta. Uno di loro si muove.
    zelmiraKc a| Ehi.
    zaira s| Ah. Tesoro. Che sorpresa.
    | Una ragazza con il nastro nei capelli e la mano nella tasca di Zelmira. Fuori dalla tasca, fra due dita, la chiave.
    zaira g| Cinque cappotti, cinque chiavi identiche, e nessuno che sappia che cosa aprono. Io rubo, non faccio indovinelli. Tieni.
    | Gliela rimette in mano. Poi abbassa la voce.
    zaira n| Un consiglio, perché hai la faccia di una che non ruba. In una di quelle tasche c'è una borsa con il sigillo del Consorzio. Piena. L'ho lasciata lì: quelli i soldi li contano, e poi vengono a riprenderseli.
    zelmiraKc s| In quale tasca?
    zaira n| Era buio. Erano cappotti.
    @wait 500
    zaira n| Una di quelle persone è pagata per farti tornare su a mani vuote. Io, al tuo posto, guarderei le mani. Le mani non sanno mentire. Le mie, per esempio, sono bellissime.
    @sfx passo
    | E non c'è più. Dalla dispensa manca un salame.`);
  C.remove('zaira'); await D(C, `| Zelmira apre il taccuino dove di solito segna le profondità. Volta pagina e scrive quattro nomi.`);
}
export const COSE58 = [
  { lettera: ['La lettera dice «da soli non si apre». Non dice perché.', `| Le cinque lettere, una accanto all'altra. La stessa calligrafia, lenta, di chi ha imparato tardi a scrivere.
    | «Le pompe reggono fino all'alba.»
    zelmiraKc n| Chi scrive sa far andare le pompe.`],
    foto: ['Nella fotografia del turno di notte qualcuno ha contato i minatori a matita.', `| La squadra di notte, l'estate prima dell'acqua. Quaranta uomini e un cane. In un angolo c'è suo padre, il più magro, con una chiave inglese più grande di lui.
    | Sopra alcune teste c'è un puntino a matita. Zelmira li conta. Undici.`],
    lago: ['Dalla finestra si vede il lago. In mezzo ci sono delle bolle.', `| Il lago, di notte. Al centro salgono delle bolle, in fila, sempre nello stesso punto.
    zelmiraKc n| Aria. Là sotto c'è ancora posto per dell'aria.`] },
  { cavo: ['cavo', () => `| Il cavo dell'argano. Tre dita di canapa e acciaio. Non si è spezzato: qualcuno l'ha segato fin quasi in fondo, e al resto ha pensato il peso.
    | Zelmira mette la mano dove l'avrebbe messa chi tagliava. Con la destra non riesce. Prova con la sinistra.
    ${T(0) ? '| Con la sinistra il coltello segue il taglio da solo.\n    zelmiraKc n| Una mano sinistra.' : '| Nemmeno. Riprova con la destra, girandosi dall\'altra parte. Ecco: adesso il coltello segue il taglio da solo.\n    zelmiraKc n| Una mano destra.'}`],
    medaglie: ['Ai ganci delle lampade mancano undici medagliette.', `| La parete delle lampade. Chi scende prende una lampada e lascia al gancio la sua medaglietta. Chi risale la riprende. Così si sa sempre chi è sotto.
    | Ventinove ganci hanno la medaglietta. Quaranta uomini, ventinove medagliette.
    zelmiraKc n| Le hanno riprese in undici.
    bartoloKc n| ...O le hanno tolte.
    | L'ha detto guardando da un'altra parte.`],
    avviso: ['Regola della Fonda: la quinta porta si chiude solo in cinque.', `| Un avviso sotto vetro. «QUINTA PORTA. Si manovra solo con cinque chiavi, girate insieme. Caposquadra, ingegnere, contabile, cappellano, pompista. Perché nessuno possa mai decidere da solo.»
    zelmiraKc n| Pompista. Papà.`] },
  { lume: ['lume', () => `| Il pozzo dell'aria. Sale dritto fino al bosco sopra il lago. Qualcuno ci ha messo una lampada, per farsi vedere da fuori. Adesso non c'è più, ma il posto è quello.
    ${T(1) ? '| La pietra intorno è nera. Fuliggine grassa, ancora tiepida.\n    zelmiraKc n| Olio.' : '| La pietra è pulita. Niente fumo, niente fuliggine. Solo un po\' di polvere lucida, fredda, che resta sulle dita.\n    zelmiraKc n| Un\'ecolite.'}`],
    pbartoloKc: ['pbartoloKc', () => assente('bartoloKc') ? `| La cucina. Bartolo ha detto che era qui ad accendere la stufa. La stufa è gelida, e sullo sportello c'è uno strato di polvere intero, senza una ditata.` : `| La cucina. La stufa è ancora calda. Davanti c'è della legna spaccata da poco, e una tazza lavata male.`],
    plaviniaKc: ['plaviniaKc', () => assente('laviniaKc') ? `| Lo scrittoio del capoturno. Lavinia ha detto che ricopiava un documento. La sedia è rovesciata da vent'anni, e la polvere ci è cresciuta sopra come muschio.` : `| Lo scrittoio del capoturno. La polvere è stata tolta con un fazzoletto, in un rettangolo perfetto. C'è una goccia d'inchiostro ancora umida.`],
    pmedardoKc: ['pmedardoKc', () => assente('medardoKc') ? `| Il tavolo da gioco dei minatori. Medardo ha detto che faceva un solitario. Sul panno non c'è un segno: solo polvere, liscia come una tovaglia.` : `| Il tavolo da gioco dei minatori. Sul panno impolverato ci sono sette file di rettangoli puliti. Un solitario. Non gli è riuscito.`],
    pplacidaKc: ['pplacidaKc', () => assente('placidaKc') ? `| La cappella. Suor Placida ha detto che diceva il rosario. L'inginocchiatoio è coperto di polvere. Nessuno ci si è inginocchiato, stanotte.` : `| La cappella. Sull'inginocchiatoio ci sono due segni tondi, puliti, a distanza di ginocchia. E una briciola di pane.`],
    branda: ['Undici brande hanno ancora la coperta. Le altre sono state svuotate.', `| Quaranta brande. Ventinove sono nude: chi se n'è andato si è portato via la coperta. Undici sono ancora fatte. Sotto un cuscino c'è una calza con dentro tre monete e un dente da latte.
    zelmiraKc t| Nessuno torna a prendersi una cosa così, e nessuno dice niente?`] },
  { fango: ['fango', () => `| La valvola grande. Qualcuno l'ha chiusa a mano mentre tutti guardavano da un'altra parte. Intorno c'è fango fresco, e nel fango una fila di impronte.
    ${T(2) ? '| Puntini. Tanti, tondi, in file regolari.\n    zelmiraKc n| Chiodi. Suole chiodate.' : '| Impronte lisce, larghe. In una si legge perfino la marca del calzolaio, al contrario.\n    zelmiraKc n| Suole lisce.'}`],
    registroP: ['Le pompe, quella notte, non le ha fermate suo padre.', `| Il quaderno delle pompe. La calligrafia di suo padre, dritta come un tubo.
    | «Ore 2.10. Acqua al quarto livello. Valvole tutte chiuse. NON È LA VALVOLA. Il lago ha sfondato il soffitto: avevano scavato troppo in alto. Glielo avevo scritto tre volte.»
    @wait 700
    | «Ore 2.40. Ci chiamano alla quinta porta. In cinque.»
    | Dopo non c'è più niente. Le pagine dopo sono strappate.
    zelmiraKc t| Vent'anni, papà. Potevi dirmelo in vent'anni.`],
    tubo: ['Un tubo di ferro scende oltre la quinta porta. Ha delle ammaccature a gruppi di tre.', `| Un tubo che scende e sparisce nel muro, verso la quinta porta. Dalla parte bassa ci sono delle ammaccature. Tre vicine. Uno spazio. Tre vicine.
    placidaKc c| ...
    | Suor Placida si fa il segno della croce. Lo fa al contrario, poi se ne accorge e lo rifà.`] },
  { nomi: ['Undici nomi, incisi con un chiodo. Sotto, nove tacche.', `| I nomi sono incisi con un chiodo. Si vede che si davano il cambio: ogni nome ha una mano diversa.
    | Accanto a «Primo» qualcuno ha disegnato una casa. Accanto a «Tazio», un cane.
    zelmiraKc n| Il cane della fotografia.
    | Le tacche dei giorni sono nove. Le prime sono dritte. L'ultima l'ha fatta una mano piccola.`],
    camino: ['Il camino vecchio: largo una persona e mezza. Da lì sono usciti in nove.', `| In fondo, dietro le macerie, la roccia si apre in un buco nero. Da dentro arriva un filo d'aria. Sa di pino.
    zelmiraKc n| A quindici anni ci passava comodo.
    | A ventotto, un po' meno. Si misura le spalle con la mano. Ci passa.`] },
];
const due = (a, b) => ({ a, b });
export const GENTE58 = [
  { bartoloKc: due(`| Bartolo taglia il pane con la sinistra, a fette grosse. Accanto ha una vecchia lampada a olio che fuma.
    bartoloKc n| Stivali chiodati, figliola. Laggiù si scivola. Quelli sono di gomma?
    zelmiraKc n| Io di solito nelle cose ci nuoto.
    bartoloKc t| Ecco. Laggiù pure.`, `bartoloKc n| Tuo padre era bravo. Con le pompe, dico.
    | Sembra che voglia aggiungere qualcosa. Taglia altro pane.`),
    laviniaKc: due(`| Lavinia prende appunti con la destra, senza guardare il foglio. Scarpe lucide, suola sottile. Una lampada a olio col cartellino del prezzo ancora attaccato.
    zelmiraKc n| Con quelle scarpe?
    laviniaKc n| Mi hanno sempre detto che si va in tribunale vestiti da vittoria.
    zelmiraKc n| È una miniera.
    laviniaKc n| Quasi tutti i tribunali lo sono.`, `laviniaKc n| Tagliavia. Ho letto il suo fascicolo. Quello di suo padre. È molto corto, per una colpa così grande.`),
    medardoKc: due(`| Medardo mescola un mazzo con la mano sinistra, da solo, senza accorgersene. Ha le scarpe da ballo. Al collo, invece della lampada, una piccola ecolite che fa una luce fredda.
    medardoKc g| Scegli una carta. No, non quella.
    zelmiraKc n| Da chi l'hai vinta, la chiave?
    medardoKc n| Da uno che perdeva. Sono i migliori.`, `medardoKc n| Le serrature sono come le persone. Se le ascolti, ti dicono dove si sono fatte male.`),
    placidaKc: due(`| Suor Placida mescola la minestra con la destra e con la sinistra scaccia Medardo dal pane. Sotto la tonaca ha un paio di scarponi chiodati da montagna. In tasca, dentro un fazzoletto, brilla un'ecolite.
    placidaKc f| Mangia. In fondo a una miniera si prega meglio a stomaco pieno.
    zelmiraKc n| Lo dice il Vangelo?
    placidaKc n| ...Una parte.`, `placidaKc n| Ho ventidue bambini a casa. Li ho lasciati con la più grande, che ha nove anni ed è severissima.`) },
  { bartoloKc: due(`bartoloKc a| Quel cavo l'avevo controllato io! Stasera!
    zelmiraKc n| Prima o dopo cena?
    bartoloKc n| ...Prima. Dopo sono andato a fumare.`, `bartoloKc n| Non si risale di qui. C'era un camino vecchio, dalle parti della quinta porta. Ma nessuno l'ha mai trovato. Che io sappia.`),
    laviniaKc: due(`laviniaKc n| Riassumo. L'uscita non c'è più. Le pompe si fermano all'alba. E una persona, fra noi, l'ha fatto apposta.
    zelmiraKc n| Lo dice con molta calma.
    laviniaKc n| È il mestiere. Dentro sto gridando.`, `laviniaKc n| Se devo sospettare di qualcuno, comincio da chi mi è simpatico. Così mi tolgo il pensiero.`),
    medardoKc: due(`medardoKc n| Bella mano. Quattro innocenti e un baro. Di solito so sempre chi è il baro.
    zelmiraKc n| Perché sei bravo?
    medardoKc g| Perché sono io.
    @wait 400
    medardoKc n| Era una battuta. ...Era una battuta *stasera*.`, `medardoKc n| Non guardare le facce. A carte la faccia è la prima cosa che si impara a tenere ferma.`),
    placidaKc: due(`placidaKc n| Undici medagliette. Quando arrivano a undici, le cose che mancano, non sono cose.
    zelmiraKc n| Il giornale ha scritto: nessuna vittima.
    placidaKc t| Il giornale lo stampa il Consorzio.`, `placidaKc n| Chi ha tagliato quel cavo, adesso, è chiuso quaggiù con noi. O è molto stupido, o qualcuno deve venirlo a prendere.`) },
  { bartoloKc: due(`bartoloKc n| Mentre arrivavano? Ero in cucina, ad accendere la stufa. Uno si addormenta freddo, sotto una montagna.
    | Lo dice guardandosi gli stivali.`, `bartoloKc n| In cucina. Te l'ho detto. La stufa.`),
    laviniaKc: due(`laviniaKc n| Dov'ero? Domanda legittima. Allo scrittoio del capoturno. Ricopiavo un documento.
    zelmiraKc n| Quale?
    laviniaKc n| Uno che non le piacerà. Ne riparliamo in fondo.`, `laviniaKc n| Allo scrittoio. È a verbale.`),
    medardoKc: due(`medardoKc n| Al tavolo dei minatori, a fare un solitario. Ho perso.
    zelmiraKc n| Contro te stesso?
    medardoKc g| È uno che bara.`, `medardoKc n| Un solitario. Chiedi pure al re di coppe.`),
    placidaKc: due(`placidaKc n| In cappella. Dicevo il rosario.
    zelmiraKc n| Tutto?
    placidaKc n| Le parti che so.`, `placidaKc n| In cappella, cara. Dove vuoi che stia una suora?`) },
  { bartoloKc: due(`bartoloKc t| Là in fondo c'è la quinta porta.
    zelmiraKc n| Ci sei mai stato?
    bartoloKc n| Ci sono passato davanti. Una volta.
    | Ha le mani in tasca. Le tasche tremano.`, `bartoloKc c| Fa' quello che devi fare, figliola. Ma in fretta.`),
    laviniaKc: due(`laviniaKc n| Ha intenzione di accusare qualcuno. Lo vedo da come tiene la matita.
    zelmiraKc n| E se sbaglio?
    laviniaKc t| Io ho sbagliato due volte, in tribunale. Hanno un nome tutte e due. Glielo dico solo perché lo sappia prima.`, `laviniaKc n| Si può anche non accusare nessuno. Ma nemmeno quello è gratis.`),
    medardoKc: due(`medardoKc n| Prima di scendere mi sono detto: se va male, scappo. È la mia specialità.
    zelmiraKc n| E adesso?
    medardoKc t| Adesso non c'è più il montacarichi. Mi tocca essere una persona.`, `medardoKc n| Se accusi me, fallo guardandomi. A carte è educazione.`),
    placidaKc: due(`placidaKc n| Qualunque cosa ci sia dietro quella porta, dopo mangiamo tutti insieme. È rimasta della minestra.
    zelmiraKc n| Anche con chi ha chiuso la valvola?
    placidaKc c| La minestra non fa domande. È il suo bello.`, `placidaKc n| Se devi puntare il dito, cara, prima asciugatelo. Fa più effetto.`) },
  { sestoKc: due(`sestoKc n| Tuo padre veniva all'argano, ogni tanto. Si sedeva. Non diceva niente.
    zelmiraKc s| Ti aveva riconosciuto?
    sestoKc n| No. Mi portava l'olio e chiedeva se andavano, le pompe. Poi restava lì un'ora a sentirle.
    @wait 600
    sestoKc t| L'ultima volta gliel'ho detto. Come mi chiamo. È stato a settembre.
    zelmiraKc t| ...È morto a ottobre.
    sestoKc n| Rideva. Non l'avevo mai visto ridere. Mi ha detto: «Allora la chiave la do a Zelmira».`, `sestoKc n| Quando siete pronti, c'è una cosa sotto questa cassa. L'ho tenuta all'asciutto.`),
    bartoloKc: () => dopo('bartoloKc', `bartoloKc t| Io Aldo lo conoscevo. Gli dovevo due bicchieri di vino.
    zelmiraKc n| Aldo è uno dei nove.
    bartoloKc c| Allora glieli devo ancora.`, `bartoloKc n| Mia figlia lo sa da stanotte. Cioè: non lo sa ancora. Ma quando torno su, lo sa.`),
    laviniaKc: () => dopo('laviniaKc', `laviniaKc n| Omissione, falso in atto pubblico, abuso, frode. Sto contando solo quello che vedo da qui.
    zelmiraKc n| Contano anche i nostri padri?
    laviniaKc t| Sì. Ho provato a contare senza. Non torna.`, `laviniaKc n| Mio padre scrisse «sono stato solo io». Vent'anni, per una parola. Bastava un «noi».`),
    medardoKc: () => dopo('medardoKc', `medardoKc n| Mio padre mi ha insegnato a giocare. Diceva: non puntare mai quello che non è tuo.
    | Guarda il muro.
    medardoKc t| Mi sono sempre chiesto da dove gli venisse.`, `medardoKc n| Nove su undici. A nessun tavolo ho mai visto una mano così.`),
    placidaKc: () => dopo('placidaKc', `placidaKc c| Mio zio è morto convinto di andare all'inferno.
    zelmiraKc t| E adesso?
    placidaKc n| Adesso gli dico una messa. Anche se non sono capace. Mi arrangio.`, `placidaKc n| Ho contato: siamo in sei, e la pentola è di sopra. È un'ingiustizia.`) },
];
// Dietro la porta: chi è stato scoperto, o accusato a torto, ha altro da dire
const SCOP = { bartoloKc: `bartoloKc t| Mi hanno pagato per non farti aprire questa porta. E dietro c'era Aldo, *vivo*.
    bartoloKc c| Ho rischiato di non saperlo mai. Per tenere un segreto.`, laviniaKc: `laviniaKc t| Un mese fa mi hanno detto che qui dentro non c'era niente, solo debiti vecchi. Ho finto di crederci. Fingo molto bene, è una deformazione.
    laviniaKc c| Se serve qualcuno che dica in tribunale chi mi ha pagato, e quanto, io ho le ricevute.`, medardoKc: `medardoKc t| Novecento corone. Guarda quel muro e dimmi quanto fa a testa.
    zelmiraKc n| Ottantuno, e un po'.
    medardoKc c| L'avevo già fatto, il conto. Speravo di avere sbagliato.`, placidaKc: `placidaKc t| Ventidue contro della carta, dicevo. Non era carta. Era gente.
    zelmiraKc n| Non potevi saperlo.
    placidaKc c| Potevo chiedere.` }, TORTO = k => `${k} n| Ho sentito quello che hai detto di sopra. Hai sbagliato persona.
    zelmiraKc t| Lo so.
    ${k} n| Va bene. Cioè, no. Però prima guardiamo questo.
    | Restano a guardare il muro, vicini, senza che la cosa sia ancora a posto.`;
const dopo = (k, a, b) => due(S.flags.accKc !== k ? a : k === trKc() ? SCOP[k] : TORTO(k), b);
export const OBIETTIVI58 = ['Parla con tutti, poi sali sul montacarichi', 'Guarda il cavo e parla con gli altri, poi prendi le scale', 'Guarda in giro: chi ha fatto il segnale? Poi scendi alle pompe', 'Guarda intorno alla valvola, poi decidi al tavolo', 'Parla con Sesto, poi guarda sotto la cassa'];
// Prima di uno scontro: in quattro si combatte, una persona resta con le lampade
async function chiResta(C) { const i = await C.choose('In quattro si combatte. Chi resta indietro, con le lampade?', QUATTRO.map(N)); S.flags.dietroKc = QUATTRO[i]; }

// ---------------------------------------------------------------- Primo livello: le lampade
async function livello1(C) {
  await palco(C, 'gabbia', 900);
  await D(C, `| Il montacarichi scende piano. Cinque persone, cinque lampade, spazio per tre.
    medardoKc n| Chi sta sul mio piede?
    laviniaKc n| Lo contesto.
    placidaKc n| Chi manovra, là sopra?
    bartoloKc n| Uno che si chiama Sesto. Tiene in ordine l'argano. Parla poco.
    zelmiraKc n| Da quanto lo conosci?
    bartoloKc n| Da... Non lo so. È sempre stato lì.
    @wait 500
    | Il primo livello odora di ferro e di pioggia vecchia.`);
  await palco(C, 'lampade1');
  await D(C, `@sfx wind
    | Dal soffitto si stacca qualcosa. Poi un altro qualcosa. Hanno le ali come lame di sega, e da vent'anni nessuno gli accende una luce in faccia.
    medardoKc a| Spegnete tutto!
    bartoloKc a| NO! Accendete tutto!`);
  await chiResta(C); await C.battle('lampadeKc'); healAll();
  await palco(C, 'lampade2');
  await D(C, `placidaKc f| Tutti interi? Contatevi le dita. Io intanto taglio il pane.
    @wait 500
    @sfx smash ; shake 5
    @wait 700
    | Un urlo di ferro, lungo. Il montacarichi vuoto passa davanti alla galleria, cadendo. Il tonfo arriva dopo. Molto dopo.
    @wait 700
    medardoKc s| Quello era il montacarichi.
    laviniaKc n| Quello *era* il montacarichi.
    | La cima del cavo pende dalla puleggia. Bartolo la prende, la guarda, la lascia andare come se scottasse.
    bartoloKc a| È segato.
    zelmiraKc n| Il pezzo tagliato è rimasto quassù con noi. L'ha fatto qualcuno che è sceso.
    @wait 600
    | Nessuno guarda nessuno. Ci riescono benissimo.`);
}
// ---------------------------------------------------------------- Secondo livello: il dormitorio
async function livello2(C) {
  await palco(C, 'letti', 900);
  await D(C, `| Il secondo livello. Il dormitorio del turno di notte. Quaranta brande, una cucina, una cappella grande come un armadio.
    bartoloKc n| Più in basso c'è acqua. Bisogna aspettare che le pompe la tirino giù. Un'ora.
    placidaKc n| Allora si riposa.
    laviniaKc n| Con una persona che ci ha appena tagliato la strada?
    placidaKc n| Si riposa *male*.
    @wait 500
    | Si sparpagliano. In quattro direzioni diverse, come gente che ha bisogno di stare sola. Zelmira si siede su una branda e ascolta l'acqua che scende.`);
  await palco(C, 'uomini');
  await D(C, `@sfx passo
    @wait 500
    | Mezz'ora dopo. Passi. Non dalle scale: dal pozzo dell'aria.
    uomoKc n| Ecco il segnale. Avevano detto secondo livello.
    scafaKc n| E la roba?
    uomoKc n| In fondo. Prima però questi si fermano qui. Quello che è dei nostri non si tocca.
    zelmiraKc s| ...
    | *Quello che è dei nostri.* Zelmira batte la fiocina sul ferro della branda.
    @sfx bell
    zelmiraKc a| SVEGLIA!
    | Arrivano di corsa, uno da ogni parte. Hanno tutti il fiatone.`);
  await chiResta(C); await C.battle('dormitoKc'); healAll();
  await palco(C, 'letti2');
  await D(C, `uomoKc t| ...Ci avevano detto quattro vecchi e una pescivendola.
    zelmiraKc n| *Palombara.*
    | Quelli che stanno in piedi si portano via gli altri, su per il pozzo.
    laviniaKc n| Hanno parlato di un segnale. Uno di noi li ha chiamati.
    medardoKc n| Io guarderei chi *non* hanno picchiato.
    ${S.flags.dietroKc === 'placidaKc' ? 'placidaKc n| Io ero dietro con le lampade. Contatemi pure.' : 'placidaKc a| A me hanno strappato la manica!'}
    bartoloKc n| ${S.flags.dietroKc === 'placidaKc' ? 'Per ora contiamo tutti.' : 'La manica non è picchiare.'}
    @wait 500
    zelmiraKc d| Basta. Dov'eravate, tutti quanti, nell'ultima mezz'ora?`);
}
// ---------------------------------------------------------------- Terzo livello: le pompe
async function livello3(C) {
  await palco(C, 'pompe1', 900);
  await D(C, `| Il terzo livello. Quattro pompe grandi come vacche, che respirano tutte insieme.
    | La regina è suo padre. Cioè: la pompa più grande. Lui la chiamava così, la Regina, e la domenica le portava l'olio.
    zelmiraKc c| Ciao. Sei ancora qui.
    @sfx knock
    @wait 700
    | La Regina tossisce. Poi si ferma. Una dopo l'altra, si fermano anche le altre.
    bartoloKc s| La valvola! Qualcuno ha chiuso la valvola!
    laviniaKc s| L'acqua sta salendo!
    zelmiraKc d| La riapro io. Voi tenete lontano *quello*.
    | *Quello* è uscito dalla vasca di scarico. Ha molte zampe e pochissima voglia di avere ospiti.`);
  await chiResta(C); await C.battle('pompeKc'); healAll();
  await palco(C, 'pompe2');
  await D(C, `| Zelmira gira la valvola con tutte e due le mani. La Regina ci pensa. Poi ricomincia, piano, come una nonna che si alza dalla sedia.
    @sfx heal
    placidaKc c| Sia ringraziato il cielo. E l'olio.
    zelmiraKc a| Si chiude in cinque giri. *Cinque.* Uno di voi è stato qui davanti il tempo di farne cinque, mentre io guardavo la porta.
    @wait 700
    | In fondo alla sala c'è una scala. In fondo alla scala c'è una porta tonda, alta due volte Bartolo, con cinque serrature.
    laviniaKc n| Ne servono cinque. Se una di queste mani lavora per loro, prima di infilare la chiave vorrei sapere quale.`);
}
// ---------------------------------------------------------------- L'accusa
const SCOPERTO = {
  bartoloKc: `bartoloKc c| Sì.
    | Non si difende. Si siede sul bordo di una pompa, e sembra che lo stesse aspettando da un pezzo.
    bartoloKc t| Ho una figlia. Fa la maestra. Crede che io, quella notte, avessi la febbre. Loro sanno che non è vero. Mi hanno detto: porti su il registro, e lei non lo saprà mai.
    zelmiraKc n| Che cosa non deve sapere?
    bartoloKc c| Apri quella porta, e lo vedi.`,
  laviniaKc: `laviniaKc n| La mano, la lampada. Bene. Io avrei chiesto anche le scarpe.
    | Si toglie gli occhiali. Senza, ha dieci anni di meno e molta meno sicurezza.
    laviniaKc t| Mi hanno pagato gli studi. Tutti, dal primo quaderno. L'ho scoperto un mese fa. Credevo che fosse una borsa per merito.
    laviniaKc c| Mi hanno presentato il conto. Una notte di lavoro, e siamo pari. Non ho mai perso una causa sapendo così bene di avere torto.`,
  medardoKc: `medardoKc g| Bella mano.
    | Posa il mazzo sul tavolo. Le carte sono segnate, tutte.
    medardoKc t| Devo novecento corone a gente che non scrive lettere. Il Consorzio ha comprato il debito. Così, tutto insieme, come si compra una cassa di mele.
    medardoKc n| La chiave non l'ho vinta a carte. A carte ho perso tutto il resto. Quella era di mio padre.`,
  placidaKc: `placidaKc t| Posso finire di chiudere la pentola?
    | La chiude. Ci mette molto.
    placidaKc t| Ventidue bambini. La casa è loro, del Consorzio. I letti, il tetto, il latte. Mi hanno detto: se quel registro esce, noi chiudiamo tutto, anche il latte.
    placidaKc c| Ho fatto un conto. Ventidue vivi, contro della carta. Mi sembrava facile. Non ho dormito neanche una notte, da quando è facile.`,
};
const SBAGLIATO = {
  bartoloKc: `bartoloKc s| Io?
    | Non grida. Sarebbe stato meglio.
    bartoloKc t| Ho mentito, sì. Non era di mio fratello, la chiave. Un fratello non ce l'ho mai avuto. Ma il cavo no. Il cavo *no*.`,
  laviniaKc: `laviniaKc n| Le sue prove?
    | Le ascolta tutte, in piedi. Poi annuisce.
    laviniaKc t| È sbagliato. Capita. Ho mentito su una cosa sola: non mi chiamo Serra. Serra era mia madre. L'altro cognome l'ho lasciato fuori dalla porta. Se lo tenga, per dopo.`,
  medardoKc: `medardoKc g| Ah. Certo. Il baro.
    | Sorride. È il sorriso di uno a cui è già successo, e molte volte.
    medardoKc t| Una bugia l'ho detta. La chiave non l'ho vinta. Era di mio padre. Ma dirlo faceva... figlio di mio padre.`,
  placidaKc: `placidaKc s| Cara. No.
    | Si toglie il velo. Sotto ha i capelli corti e la faccia di una che non è mai stata in convento.
    placidaKc t| Non sono una suora. Quello è vero. Ero la nipote del cappellano, e quando lui è morto i bambini avevano bisogno di una suora. Ce n'era solo il vestito.`,
};
async function accusa(C) {
  const r = await gioca(taccuino)(pagina(1)); if (r === null) return 'resta'; const tr = trKc(); S.flags.accKc = r;
  await palco(C, 'accusa');
  if (r === 'nessuno') {
    S.flags.liberaKc = 0;
    await D(C, `| Zelmira guarda i quattro nomi. Chiude il taccuino.
      zelmiraKc n| Non lo so. E se non lo so, non lo dico.
      laviniaKc n| Quindi andiamo giù tutti. Anche chi ci ha tagliato la strada.
      zelmiraKc n| Anche.
      medardoKc n| È la cosa più onesta e più stupida che abbia sentito stasera.
      | In quattro la guardano con sollievo. Uno di quei sollievi è di troppo.`);
  } else if (r === tr) {
    await D(C, `| Zelmira gira il taccuino e lo appoggia sul tavolo, davanti a ${N(r)}.
      zelmiraKc n| Il cavo. Il segnale. La valvola.
      @wait 900
      ${SCOPERTO[r]}
      @wait 700
      | Gli altri si sono allontanati di un passo, tutti insieme. Come si fa con il fuoco.`);
    S.flags.liberaKc = await C.choose(`${N(r)} ha ancora la sua chiave in mano. Che cosa si fa?`, ['Mani libere. Cinque serrature, cinque persone', 'Prendere la chiave, e legare quelle mani']) === 0 ? 1 : 0;
    await D(C, S.flags.liberaKc ? `zelmiraKc n| Tienila. La giri tu.
      laviniaKc s| ${r === 'laviniaKc' ? 'Perché?' : 'Tagliavia, è una follia.'}
      zelmiraKc n| Mio padre l'hanno accusato in cinque minuti. Nessuno gli ha chiesto perché. Per vent'anni ho aspettato che qualcuno glielo chiedesse.
      @wait 700
      | ${N(r)} non ringrazia. Però smette di guardare le scale.` : `| ${N(r)} porge la chiave dalla parte giusta, come si porge un coltello. Non dice niente mentre annodano la corda.
      zelmiraKc n| Vieni giù con noi. Però quelle le tieni ferme.
      | Suona come l'avrebbe detto il Consorzio. Non voleva.`);
  } else {
    S.flags.liberaKc = 0;
    await D(C, `| Zelmira gira il taccuino e lo appoggia sul tavolo, davanti a ${N(r)}.
      zelmiraKc n| Il cavo. Il segnale. La valvola.
      @wait 900
      ${SBAGLIATO[r]}
      @wait 700
      | Zelmira rilegge gli indizi. Uno non torna. L'aveva visto, e ci era passata sopra, perché aveva fretta di avere un nome.
      | Suo padre l'avevano accusato così.
      zelmiraKc t| ...Scusa.
      | ${N(r)} si alza e va verso le scale per prima cosa, per non doverle rispondere.`);
  }
  await porta(C);
}

// ---------------------------------------------------------------- La quinta porta
const PADRI = { bartoloKc: `bartoloKc c| Il caposquadra ero io.
    | È la prima volta che lo dice ad alta voce.`, laviniaKc: `laviniaKc t| L'ingegnere era mio padre. Mi ha lasciato una lettera. «Ho girato la chiave. Gli altri non lo sanno, che ho capito subito. Sono stato solo io.»`, medardoKc: `medardoKc s| ...Anche il mio. Il contabile. «Sono stato solo io.» Le stesse parole.`, placidaKc: `placidaKc t| Mio zio, il cappellano, lo diceva nel sonno. Tutte le notti. Solo io, solo io.` };
async function porta(C) {
  const tr = trKc(), lega = S.flags.accKc === tr && !S.flags.liberaKc, altri = QUATTRO.filter(k => k !== 'bartoloKc');
  await palco(C, 'porta1', 900); C.music('memoria');
  await D(C, `| La quinta porta. Ferro, bulloni, e cinque serrature in cerchio. Sopra, una targa: «PARATIA STAGNA. Ferma l'acqua».
    | Zelmira infila la chiave e la gira a destra, come si gira ogni chiave. Non si muove.
    zelmiraKc n| È bloccata.
    @wait 500
    medardoKc n| Aspetta. Fammi ascoltare.
    | Medardo appoggia l'orecchio al ferro. Resta così un po' troppo a lungo.
    medardoKc s| Non è bloccata. È già girata. Queste chiavi non *aprivano* la porta.
    @wait 700
    | La serratura è da questa parte. Il catenaccio è da questa parte. Tutto quello che serve per chiuderla è fuori.
    zelmiraKc s| Chiudevano. Cinque chiavi per chiudere.
    @wait 900
    | Suo padre. *Ci chiamano alla quinta porta. In cinque.*
    zelmiraKc t| Undici medagliette. Undici brande.
    @wait 1100
    | Il tubo nel muro ha delle ammaccature. Tre colpi. Uno spazio. Tre colpi.
    ${PADRI.bartoloKc}
    bartoloKc t| L'acqua era al quarto livello. Se passava la porta, prendeva gli altri ventinove. Avevamo un minuto. Dietro ce n'erano undici. Bussavano.
    bartoloKc c| Abbiamo girato la chiave. Tutti e cinque. Poi il Consorzio ci ha fatto firmare un foglio: dietro quella porta non c'era nessuno. E una pensione.
    @wait 1000
    ${altri.map(k => PADRI[k]).join('\n    @wait 500\n    ')}
    @wait 900
    | Zelmira apre la bocca. Suo padre non aveva allagato niente. Avrebbe potuto dirlo ogni giorno, a chiunque.
    zelmiraKc t| Si è preso la colpa della valvola. Per non dover raccontare questa.
    @wait 1000
    | Vent'anni. Cinque famiglie nello stesso paese, a cento passi l'una dall'altra, e ognuna convinta di essere l'unica.
    | Per tutta la notte Zelmira ha cercato una persona che mentiva. Mentivano tutti. Tutti la stessa bugia.`);
  await palco(C, 'porta2');
  await D(C, `${S.flags.liberaKc ? `| Cinque serrature. Cinque mani. ${N(tr)} infila la chiave per ${fem(tr) ? 'ultima' : 'ultimo'}, e guarda Zelmira.
    zelmiraKc d| Al contrario. Insieme. Al tre.` : lega ? `| Cinque serrature, quattro persone con le mani libere. Zelmira ne tiene due, con le braccia larghe. La quinta gira male, a scatti, e qualcosa dentro si storce.
    zelmiraKc d| Al contrario. Al tre. Come viene.` : `| Cinque serrature. Cinque mani. Una esita, solo un attimo. Zelmira non vede quale.
    zelmiraKc d| Al contrario. Insieme. Al tre.`}
    @sfx time
    @wait 600
    @sfx smash ; shake 4
    @wait 900
    | La porta si apre verso l'interno. Non esce acqua.
    | Esce *luce*.`);
  await palco(C, 'dentro', 1200); C.music('speranza');
  await D(C, `sestoKc n| Ci avete messo vent'anni.
    @wait 900
    | L'uomo dell'argano. Quello che parla poco. È seduto su una cassa rovesciata, con una lampada fra i piedi, come uno che aspetta un treno.
    zelmiraKc s| Tu eri *sopra*. Il cavo...
    sestoKc n| C'è un camino vecchio, in fondo. Si passa strisciando. Io lo conosco bene: ci sono uscito a quindici anni.
    @wait 900
    | Dietro di lui c'è un muro. Sul muro, incisi con un chiodo, undici nomi. Sotto, delle tacche. Nove giorni.
    | E in fondo una riga storta: «USCIAMO DAL CAMINO. SIAMO IN NOVE. PRIMO E TAZIO RESTANO QUI».
    bartoloKc s| Nove. Nove sono *vivi*?
    sestoKc n| Otto, adesso. Lazzaro è morto l'inverno scorso. Di vecchiaia. Era molto contento, di morire di vecchiaia.
    placidaKc t| Perché non l'avete detto a nessuno?
    sestoKc n| Quando siamo usciti il giornale diceva: nessuna vittima. Se tornavamo, eravamo nove problemi. Ce ne siamo andati, ognuno con un nome nuovo. Io sono rimasto. Qualcuno doveva dare l'olio alle pompe.
    @wait 700
    zelmiraKc n| Le lettere le hai scritte tu. Che cosa vuoi da noi? Che chiediamo scusa?
    | Sesto ci pensa. Si capisce che ci ha pensato molto, e che la risposta gli sembra ancora un po' strana.
    sestoKc n| No. Avevate un minuto. Io l'avrei girata, quella chiave. Ce lo siamo detti tutti, qua dentro, già la seconda notte.
    sestoKc t| Volevo solo che qualcuno la girasse dall'altra parte.`);
}
const CONTRO = { bartoloKc: 'ravellibartoloKc', laviniaKc: 'ravellilaviniaKc', medardoKc: 'ravellimedardoKc', placidaKc: 'ravelliplacidaKc' };
async function ravelli(C) {
  const tr = trKc(), lega = S.flags.accKc === tr && !S.flags.liberaKc, contro = !S.flags.liberaKc && !lega;
  await palco(C, 'offerta'); C.music('varco');
  await D(C, `| Sesto tira fuori un libro da sotto la cassa. È avvolto in tela cerata. Il registro dei turni: quaranta nomi, quella data, e undici crocette fatte a penna dal Consorzio.
    sestoKc n| Questo è rimasto qui dentro. È l'unico posto dove non l'hanno cercato.
    ravelliKc n| Infatti. Grazie.
    @wait 600
    | Sulla scala c'è un uomo con i guanti chiari e tre lampade alle spalle. Non ha corso. Ha aspettato che aprissero.
    ravelliKc n| Ispettore Ravelli, Consorzio della Fonda. Vi ringrazio per la porta: ci serviva qualcuno con le chiavi.
    ${contro ? `| Poi fa un cenno, e ${N(tr)} attraversa la stanza. Si mette dalla parte di Ravelli. Non guarda nessuno.
    zelmiraKc s| Eri tu.
    ${tr} c| ${{ bartoloKc: 'Ho una figlia, Zelmira.', laviniaKc: 'Hanno pagato tutto quello che sono.', medardoKc: 'Ero già venduto prima di scendere.', placidaKc: 'Ventidue bambini. Contali anche tu.' }[tr]}` : ''}
    ravelliKc n| Sono una persona pratica. Quel registro costerebbe al Consorzio trecentomila corone. Io ne ho mille per ciascuno di voi. E un foglio da firmare. I vostri padri l'hanno trovato molto comodo.
    @wait 600
    sestoKc n| Scegliete voi. Io ho scelto vent'anni fa, e ho scelto di stare zitto. Non ve lo consiglio.`);
  S.flags.firmaKc = await C.choose('Il registro è nelle mani di Zelmira. Ravelli aspetta, con la penna.', ['«Questo esce di qui.»', 'Prendere la penna, e firmare']);
  if (S.flags.firmaKc) return finale(C);
  await D(C, `zelmiraKc d| Mio padre ha firmato, e poi non ha più dormito. Questo esce di qui.
    ravelliKc n| Peccato. La valvola, prego.
    @sfx knock
    | Da qualche parte sopra di loro la Regina tossisce, e si ferma.
    ${S.flags.liberaKc ? `${tr} d| Lo so io come si ferma quello. Gli ho dato retta per un mese.` : ''}
    ravelliKc n| Avete circa un quarto d'ora d'aria. Io so nuotare.`);
  if (S.flags.liberaKc) await chiResta(C);
  C.music('boss'); await C.battle(contro ? CONTRO[tr] : S.flags.liberaKc ? 'ravelliKc' : 'ravelliLKc'); healAll();
  await finale(C);
}

// ---------------------------------------------------------------- I tre finali
export const versoKc = () => S.flags.firmaKc ? 3 : S.flags.liberaKc ? 1 : 2;
const FINI = () => { const tr = trKc(), n = N(tr), acc = S.flags.accKc, male = acc && acc !== 'nessuno' && acc !== tr;
  const legato = acc === tr && !S.flags.liberaKc;
  return {
    1: [['camino', `| Il camino vecchio è largo quanto una persona e mezza. Si sale strisciando, uno dietro l'altro, con l'acqua che fa compagnia.
      | ${n} sta in fondo alla fila. Tiene il registro sopra la testa, con tutte e due le mani, finché non le sente più.
      zelmiraKc n| Dammi, faccio io.
      ${tr} n| No. Questo lo porto su io.`], ['piazza', `| Domenica, in piazza. Il Consorzio ha mandato quattro avvocati. ${tr === 'laviniaKc' ? 'Lavinia ne ha salutati tre per nome.' : 'Lavinia ha portato la merenda.'}
      | Zelmira sale sul bordo della fontana. Apre il registro alla data giusta. Non è brava a leggere in pubblico.
      zelmiraKc n| Turno di notte. Quelli dietro la quinta porta. ...Aldo Ferri.
      @wait 900
      | Silenzio. Poi, in fondo, un vecchio col cappello in mano. Ha preso due treni.
      | «Presente.»
      @wait 900
      zelmiraKc n| Fausto Luna.
      | «Presente.»
      zelmiraKc n| Sesto Marin.
      sestoKc f| Presente.
      @wait 700
      | Per tre nomi non risponde nessuno. Primo. Tazio. Lazzaro. Allora, dopo un momento, risponde la piazza.
      @wait 1000
      | ${n} ha raccontato la sua parte, tutta, prima degli altri. Adesso siede sullo scalino. Dopo un po' Bartolo ${tr === 'bartoloKc' ? 'sente una mano sulla spalla. È una maestra di scuola. Ha sentito tutto. Non toglie la mano.' : `${fem(tr) ? 'le' : 'gli'} si siede accanto, e divide il pane in due. Con la sinistra.`}
      placidaKc n| Minestra?
      @wait 700
      | Zelmira chiude il registro. Sul muro del municipio, da vent'anni, c'è scritto TAGLIAVIA, con sotto una parola brutta. Qualcuno sta già grattando.
      zelmiraKc c| Non era la valvola, papà.`]],
    2: [['camino', `| Il camino vecchio è largo quanto una persona e mezza. Si sale strisciando, con l'acqua alle caviglie, poi alle ginocchia.
      ${legato ? `| ${n} non può nuotare con le mani legate. Zelmira ha posato il registro su un gradino e ha sciolto il nodo, in fretta, con l'acqua alla vita.
      | Il gradino, adesso, non c'è più.` : `| Ravelli è scappato per le scale. Prima di seguirlo, ${n} ha dato un colpo solo, piccolo, al libro in mano a Zelmira.
      | Non è nemmeno caduto forte. Ha galleggiato un momento, aperto, e i nomi si sono sciolti nell'acqua uno per uno.`}
      zelmiraKc t| No. No, no, no.
      sestoKc n| Sali.
      zelmiraKc a| Era l'unica *prova*!
      sestoKc n| Sali, Zelmira.`], ['ganci', `| Il Consorzio ha scritto sul giornale: «Nessuna vittima, nessun registro».
      | Non c'è un processo. Non c'è una piazza. In primavera la Fonda è tutta acqua, fino in cima.
      @wait 900
      | Però nella casa dell'argano c'è una parete nuova, con quaranta ganci. Ventinove medagliette vecchie. E undici nuove, che ${tr === 'medardoKc' ? 'Sesto' : 'Medardo'} ha inciso una per una, sbagliandone due.
      ${male ? `| ${N(acc)} è ${fem(acc) ? 'venuta l\'ultima volta' : 'venuto l\'ultima volta'} a novembre. Ha appeso la sua, ha salutato tutti e a Zelmira ha fatto un cenno. È già qualcosa.` : legato ? `| ${n} non è mai ${fem(tr) ? 'venuta' : 'venuto'}. Ogni mese, però, arriva un pacco senza mittente: olio per pompe. Non c'è più nessuna pompa.` : `| ${n} nessuno l'ha più ${fem(tr) ? 'vista' : 'visto'}. Zelmira ogni tanto ci pensa. Non sa se avrebbe dovuto accorgersene. Sa che nessuno di loro si era accorto degli altri.`}
      @wait 900
      | Ogni sera, prima di chiudere, Zelmira legge gli undici nomi. Li sa a memoria. Per otto di loro, da qualche parte, c'è uno che a quell'ora alza la testa senza sapere perché.
      sestoKc n| Non è un processo.
      zelmiraKc n| No.
      sestoKc n| Però sono undici ganci.`]],
    3: [['firma', `| La penna è bella. Scrive bene. Il foglio dice che dietro quella porta non c'era nessuno.
      | Firmano ${legato ? 'in quattro, e per il quinto firma Ravelli' : 'tutti e cinque'}. Le stesse cinque righe, nello stesso ordine, dei loro padri.
      | Sesto non dice niente. Prende la lampada e torna verso il camino.
      zelmiraKc t| Dove vai?
      sestoKc n| Quando uscite, chiudete voi.
      @wait 900
      @sfx smash
      | Cinque chiavi. Girano benissimo, da quella parte.`], ['riva', `| Mille corone sono tante. Zelmira ha una barca nuova e un tetto che non perde.
      | In paese nessuno dice più niente di suo padre. Il Consorzio ha chiesto gentilmente, e la scritta sul muro è sparita in un pomeriggio.
      @wait 900
      | Gli altri quattro li incrocia al mercato. Si salutano. Parlano del tempo, a lungo, con molta attenzione.
      @wait 900
      | Le pompe sono ferme da mesi. In mezzo al lago non ci sono più bolle.
      | La notte, però, Zelmira dorme con la mano appoggiata al muro di casa. Dentro il muro passa un tubo. Viene da chissà dove.
      @wait 1100
      @sfx knock
      @wait 1400
      zelmiraKc c| È il gelo. È il ferro, che si stringe col gelo.
      | È giugno.`]],
  }; };
async function finale(C) {
  const f = versoKc(); for (const [i, [q, t]] of FINI()[f].entries()) { await C.fade(1, 900); await PALCHI58[q](C); C.music([['speranza', 'festa'], ['triste', 'memoria'], ['varco', 'triste']][f - 1][i]); await C.fade(0, 1100); await D(C, t); }
  await C.fade(1, 1200); chiudi('cinque', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('cinque').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const passi = [livello1, livello2, livello3, accusa, ravelli];
export const CHIEDE58 = ['Scendere? Dopo non si torna su fino all\'alba.', 'Scendere al secondo livello?', 'Scendere alle pompe?', '', 'Prendere quello che c\'è sotto la cassa?'];
