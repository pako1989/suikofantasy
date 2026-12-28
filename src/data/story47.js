// Sotto la terza asse: dialoghi, nascondigli e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Una casa in quattro tempi: oggi (Edda, che deve demolirla), trent'anni fa (Ermina), sessanta (Albina), novanta (Gerlando, che l'ha fatta). Le cose vanno solo avanti: si nascondono. Le parole vanno solo indietro: nel sonno.
// Quello che è stato aperto non cambia più: guardare da fuori non fa danni, aprire sì (S.flags.apertiAs). Dove si è in S.flags.attoAs (0-5), che cosa si sa in S.flags.saAs (FATTI), dove si è nascosto e com'è andata in S.flags.nascAs (NASCOSTI, schermo in nascondi.js).
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { nascondi } from '../nascondi.js';

export const PALCHI47 = {};
const palco = (C, id) => PALCHI47[id](C);
// Chi arriva a metà scena, e la culla che se ne va
const entra = (C, look, x, y, dir, o) => { const e = C.spawn(look, x, y, dir, { nopet: 1, solid: 0, ...o }), v = e || C.W.get(look); if (v) { v.a = 0; v.fadeTo = 1; } return C.wait(500); };
const vaVia = async C => { const p = C.W.stage.prop('cullaVera'); if (!p) return; for (let i = 0; i < 40 && p.y < 300; i++) { p.x -= 1.6; p.y += 2; await C.wait(45); } C.W.stage.props = C.W.stage.props.filter(q => q !== p); };
export const NOMI47 = { eddaAs: 'Edda', olmoGAs: 'Signor Olmo', olmoAs: 'Olmo', erminaAs: 'Ermina', leaAs: 'Lea', albinaAs: 'Albina', generaleAs: 'Generale', gerlandoAs: 'Gerlando', albinaAsV: 'Albina', eddaAsV: 'Edda', dirceAs: 'Dirce', requisAs: 'Soldato', ladroAs: 'Ladro di pietre', sciacalloAs: 'Sciacallo' };
export const attoAs = () => S.flags.attoAs || 0, sa = k => !!S.flags.saAs?.[k], impara = k => { (S.flags.saAs ||= {})[k] = 1; }, aperto = k => !!S.flags.apertiAs?.[k], nascosto = i => S.flags.nascAs?.[i];

// ---------------------------------------------------------------- Che cosa si sa della casa: i posti di cui parla, e il testo per lo schermo dei nascondigli
export const FATTI = {
  fuoco: [['trave'], 'Il tetto è bruciato, una volta. La trave è annerita, sotto due mani di vernice vecchia.'],
  fango: [['cantina', 'asse'], 'Trent\'anni fa l\'acqua è arrivata alta come il petto. Quello che stava in basso è marcito.'],
  ladri: [['camino'], 'Dodici anni fa hanno rubato il marmo e smontato i mattoni uno per uno.'],
  macerie: [['pozzo'], 'Dopo l\'alluvione l\'hanno riempito di macerie. È tappato.'],
  ceppo: [['noce'], 'L\'hanno tagliato dieci anni fa. Resta il ceppo.'],
  pietra: [['architrave'], 'È di pietra. In una casa è l\'ultima cosa che cade.'],
  spento: [['camino'], 'L\'inverno dei soldati il camino è spento: la legna l\'hanno presa loro.'],
  bevono: [['cantina'], 'La notte dei soldati, in cantina ci sono i soldati. E il vino.'],
  cortile: [['pozzo', 'noce'], 'La notte dei soldati, in cortile non si può mettere piede.'],
  assi: [['asse'], 'Prima che nascesse Albina, suo padre ha rifatto il pavimento. Quello che c\'era sotto l\'ha buttato.'],
  siede: [['gradino'], 'Olmo, quando ha paura, si siede sul settimo gradino. Lo conosce a memoria.'],
  piccolo: [['trave', 'architrave'], 'Olmo ha dieci anni. Lassù non ci arriva.'],
  pece: [['trave'], 'Sotto le tegole ci sono paglia e pece. Al primo fulmine brucia tutto.'],
  acceso: [['camino'], 'Ermina il camino lo accende tutte le sere, da vent\'anni.'],
  acqua: [['asse', 'cantina', 'pozzo', 'noce'], 'La notte dell\'alluvione l\'acqua arriva al quarto gradino.'],
  finestrella: [['architrave'], 'Dalla finestrella sulla scala un adulto lo tocca con la mano.'],
  ginocchio: [['trave'], 'Dopo l\'alluvione Ermina ha un ginocchio rotto. Sulla trave non ci sale più nessuno.'],
  murata: [['cantina', 'pozzo'], 'Il Comune sta facendo murare le cantine e riempire i pozzi.'],
  gira: [['gradino'], 'Olmo sul settimo gradino ci sta tutto il giorno. Se trova la chiave, la gira ogni sera finché si rompe.'],
};
const note = L => { const R = {}; for (const k in FATTI) if (sa(k) && L.includes(k)) for (const p of FATTI[k][0]) (R[p] ||= []).push(FATTI[k][1]); return R; };

// ---------------------------------------------------------------- Le tre cose da nascondere
export const NASCOSTI = [
  () => ({ titolo: 'Una chiave di ferro', dice: 'Deve arrivare ad Albina, fra trent\'anni: una notte, con i soldati in casa e nessuna voglia di fare rumore.', note: note(['fuoco', 'pece', 'spento', 'bevono', 'cortile', 'assi', 'pietra', 'piccolo']), no: { gradino: 'La scala non c\'è ancora. Gerlando sale con quella a pioli.' }, posti: {
    camino: [2, '| Nel camino, dietro il quarto mattone. Trent\'anni di fuliggine non le hanno fatto niente. Una chiave è di ferro: ha visto di peggio.'],
    trave: [0, '| Il fulmine cade quindici anni dopo. La trave brucia fino all\'alba. Della chiave resta una goccia di ferro, che un bambino si porta via credendola una stella.'],
    asse: [0, '| Il padre di Albina rifà il pavimento, trova una chiave che non apre niente, e la butta nel pozzo. Fa anche un bel rumore.'],
    cantina: [1, '| La trova un soldato, in cantina, mentre cerca un cavatappi. Prova ad aprirci una bottiglia. Poi, offeso, la tira su per la botola.\n| Albina la raccoglie da terra. Ha fatto un rumore da campana.'],
    architrave: [1, '| Cade da sola, il giorno della comunione di Albina, in testa al prete. Da allora sta appesa in cucina, con un nastro.\n| Albina deve attraversare tutta la stanza, per prenderla. L\'asse scricchiola.'],
    pozzo: [0, '| È in fondo al pozzo. I soldati, intorno al pozzo, giocano a carte.'], noce: [0, '| Il noce ci è cresciuto sopra. La chiave è dentro l\'albero, adesso. L\'albero è in mezzo ai soldati.'], gradino: [0, '| Non c\'è.'] } }),
  () => ({ titolo: 'Un foglio piegato in quattro', dice: 'Deve arrivare a Olmo, fra trent\'anni: avrà ancora dieci anni, e l\'acqua in casa. È carta.', note: note(['fuoco', 'fango', 'spento', 'pietra', 'siede', 'piccolo', 'acceso', 'acqua', 'cortile']), posti: {
    gradino: [2, '| Olmo ha paura, e si siede dove si siede sempre. Il legno sotto di lui fa *cloc*. Un gradino pieno non fa *cloc*.\n| Il foglio è asciutto. C\'è anche una briciola, vecchia di trent\'anni.'],
    trave: [1, '| Olmo lo trova quattro anni dopo, il giorno che finalmente ci arriva. Corre per tutta la strada. Ma quattro anni sono tanti, e chi scriveva ha già cambiato paese.'],
    architrave: [0, '| Trent\'anni di pioggia. Quando Olmo è abbastanza alto da arrivarci, il foglio è bianco. Si vede solo una A.'],
    camino: [0, '| È bruciato la prima sera che Ermina ha acceso il fuoco. Lei si ricorda ancora: quella volta il fumo sapeva d\'inchiostro.'],
    asse: [0, '| È sott\'acqua. Le parole escono dalla fessura una alla volta, blu, e se ne vanno sotto la porta.'], cantina: [0, '| La cantina è un lago. Il foglio, da qualche parte, è diventato lago anche lui.'], pozzo: [0, '| Era un foglio. Era un pozzo.'], noce: [0, '| Uno scoiattolo ci ha foderato la tana. Era una tana bellissima.'] } }),
  () => ({ titolo: 'La stessa chiave', dice: 'Deve arrivare a Edda, fra trent\'anni. E fino ad allora non la deve trovare Olmo.', note: note(['ladri', 'macerie', 'ceppo', 'pietra', 'fango', 'finestrella', 'ginocchio', 'murata', 'gira']), no: { ...(sa('ginocchio') ? { trave: 'Con quel ginocchio, no.' } : {}) }, posti: {
    architrave: aperto('architrave') ? [0, '| Edda alza la mano, e poi la abbassa. Lì ha già guardato, ieri sera. Era vuoto, e quello che si è guardato resta com\'è.\n| Ci guarda lo stesso. È vuoto.'] : [2, '| Fra la pietra e il muro c\'è una fessura che ieri sera Edda ha visto, e non ha toccato. Ci infila due dita.\n| È lì. Fredda, e nemmeno impolverata.'],
    gradino: [1, '| Olmo l\'ha trovata a dodici anni. L\'ha girata tutte le sere, per un anno. Poi si è storta.\nolmoGAs t| Non gliel\'ho mai detto. A nessuno.\n| Se la sfila dal collo. La porta lì da ventotto anni.'],
    trave: [0, '| La trave, dodici anni fa, l\'hanno portata via i ladri. Quella che c\'è adesso è un palo del telegrafo.'], camino: [0, '| Dodici anni fa i ladri hanno smontato il camino mattone per mattone. Uno di loro, da allora, ha una chiave che non apre niente.'],
    asse: [0, '| Sotto la terza asse c\'era solo la lettera. Edda ci ha già guardato. Quello che si è guardato resta com\'è.'], cantina: [0, '| La cantina è murata, e dietro il muro c\'è il fango. La chiave c\'è di sicuro. Ci vorrebbero tre giorni.'], pozzo: [0, '| Sotto undici carri di macerie. Edda fa il conto. Quattro giorni, col mulo.'], noce: [0, '| Il noce è stato venduto a un falegname. Da qualche parte c\'è una credenza che tintinna.'] } }),
];
async function mette(C, i) { const r = await nascondi(NASCOSTI[i]()); (S.flags.nascAs ||= [])[i] = r.v; (S.flags.doveAs ||= [])[i] = r.k; return r; }
const trova = (C, i) => ((S.flags.trovAs ||= [])[i] = 1, D(C, NASCOSTI[i]().posti[S.flags.doveAs[i]][1]));

// ---------------------------------------------------------------- Quello che si vede guardando, un tempo alla volta: [testo, fatti che si imparano, che cosa c'è aprendo (solo oggi)]
export const COSE47 = [
  {
    trave: ['Guarda', `| La trave del tetto. Edda alza la lampada. Sotto la vernice, il legno è nero come il pane dimenticato.\neddaAs n| Qui è bruciato tutto. Prima dei miei nonni, se ne avessi.`, ['fuoco'], '| Sale sulla cassa e passa la mano sopra la trave. Un nido vuoto. Un chiodo.'],
    camino: ['Guarda', `| Un camino senza marmo e senza mezza spalla. I mattoni li hanno tolti uno per uno, con pazienza.\neddaAs n| Ladri bravi. Dodici anni fa, a giudicare dalla malta. Le malte non sanno mentire.`, ['ladri'], '| Infila il braccio nella cappa fino alla spalla. Fuliggine. Molta fuliggine. Adesso ce n\'è di meno nella cappa.'],
    gradino: ['Guarda', `| La scala ha undici gradini. Il settimo è consumato nel mezzo, come una sella.\neddaAs n| Uno che sale non consuma il mezzo. Uno che si siede, sì. Per anni.`, [], '| Solleva l\'asse del gradino. Vuoto. Ma pulito: qualcuno, qui, è arrivato prima.'],
    cantina: ['Guarda', `| La botola è murata. Sul muro, all'altezza del petto, c'è una riga di fango secco che fa il giro della stanza.\neddaAs n| Trent'anni fa. La grande piena.\n| La guarda un momento più del necessario.`, ['fango'], '| Due colpi di mazza, e un mattone cede. Dietro c\'è solo fango, duro come un\'opinione.'],
    architrave: ['Guarda', `| Sopra la porta c'è l'architrave: un pezzo solo, di pietra. Sopra, fra la pietra e il muro, c'è una fessura.\neddaAs n| Di solito lo tiro giù a mano, per ultimo. Gli chiedo anche scusa.`, ['pietra'], '| Edda si allunga e infila due dita nella fessura. Vuota.\n| E adesso, chissà perché, le dispiace di averci guardato.'],
    pozzo: ['Guarda', `| Un pozzo pieno di macerie fino all'orlo. Ci è cresciuta sopra una margherita.\neddaAs n| Undici carri. Ordinanza del Comune, dopo la piena.`, ['macerie'], '| Toglie tre pietre. Sotto ce ne sono altre tre. È un pozzo molto coerente.'],
    noce: ['Guarda', `| Un ceppo largo come una tavola. Edda conta gli anelli col pollice.\neddaAs n| Ottanta. Tagliato dieci anni fa. Era nato con la casa.\n| Tira fuori di tasca un pezzetto di legno scuro, intagliato a foglia. Dietro c'è inciso il suo nome. Lo appoggia sul ceppo. Stesso legno, stessa vena.\neddaAs s| ...Il mondo è pieno di noci.`, ['ceppo'], '| Nel ceppo c\'è un buco, e nel buco una noce. Pianta un\'altra noce lì accanto, senza sapere perché.'],
  },
  {
    camino: ['Guarda', `| Il camino è spento da tre settimane. La legna l'hanno presa i soldati, e anche la sedia della nonna.\nalbinaAs n| Se la sono portata via accesa.`, ['spento']],
    cantina: ['Ascolta', `| Da sotto la botola vengono delle voci. Una canta. Una piange perché l'altra canta.\nalbinaAs n| Hanno trovato il vino. Fra poco cercheranno il resto.\n| Il «resto» ha dieci anni, ed è seduto sulla scala.`, ['bevono']],
    finestra: ['Guarda', `| Dalla finestra si vede il cortile. C'è un fuoco. Accanto al pozzo quattro soldati giocano a carte, e sotto il noce ce ne sono altri due.\nalbinaAs n| Prendono i maschi dai dieci anni in su. Per tirare i carri. Olmo li ha compiuti martedì.`, ['cortile']],
    asse: ['Guarda', `| Le assi sono chiare e larghe. Le ha rifatte il babbo, prima che nascesse lei. Quella che scricchiola è la terza.\nalbinaAs n| Sotto le vecchie aveva trovato un ditale e un soldo falso. Li ha buttati. Diceva che portava male tenere le cose degli altri.`, ['assi']],
  },
  {
    trave: ['Guarda', `| Il tetto è quasi finito. Sotto le tegole Gerlando ha messo paglia e pece.\ngerlandoAs n| Costa poco e tiene caldo.\n| Alza il naso. Odora di fiammifero.\ngerlandoAs n| ...Molto caldo.`, ['pece']],
    pioli: ['Guarda', `| Una scala a pioli. Quella vera la farà un falegname, quando ci saranno i soldi per un falegname.\ngerlandoAs n| Undici gradini. A Dirce l'ho promessa. Ci voglio sentire scendere qualcuno, la mattina.`, []],
    orologio: ['Guarda', `| Un orologio da tasca, aperto sul tavolo. La cerimonia era alle dieci. Sono le undici.\ngerlandoAs t| Un'ora. Dicono che un'ora non è niente.\ngerlandoAs n| Chi lo dice non ha mai aspettato qualcuno con i fiori in mano.`, []],
  },
  {
    camino: ['Guarda', `| Il fuoco è acceso. L'acqua arriva ai piedi del camino e il fuoco, da dentro, la guarda malissimo.\nerminaAs n| In vent'anni non l'ho mai lasciato spegnere una sera. Non comincio per un po' di pioggia.`, ['acceso']],
    cantina: ['Guarda', `| La botola galleggia. Intorno alla botola, galleggia tutto il resto.\nerminaAs n| Santa pazienza. Il pozzo dev'essere uscito. Fino al quarto gradino, a occhio. E sale.`, ['acqua']],
    finestrella: ['Guarda', `| A metà scala c'è una finestrella che dà sopra la porta. Ermina ci passa il braccio, per sentire quanto piove.\n| La mano tocca la pietra dell'architrave. Piove tantissimo.`, ['finestrella']],
  },
  {
    culla: ['Guarda', `| Edda posa sul tavolo il suo pezzetto di legno. Il signor Olmo lo guarda, e deve sedersi.\nolmoGAs n| Dove l'ha preso?\neddaAs n| Era attaccato alla cesta in cui m'hanno trovata. A valle. Sono arrivata per posta fluviale.\n| Lo dice sempre così. Di solito la gente ride.\nolmoGAs t| Non era una cesta.`, []],
    gradino: ['Guarda', `| Il settimo gradino. Il signor Olmo ci passa sopra la mano senza guardare, come si fa con un cane vecchio.\nolmoGAs n| Qui ci sono stato seduto per otto anni. Aspettavo che il muro bussasse.`, []],
    segni: ['Guarda', `| Le croci di gesso che Edda ha fatto ieri. Una per ogni muro da buttare giù.\n| Ne cancella una col gomito. Poi si guarda il gomito, come se avesse fatto tutto lui.`, []],
  },
  {
    cantina: ['Guarda', `| Due uomini del Comune mescolano la malta. Cantine murate, pozzi riempiti: ordinanza.\nerminaAs n| E chi l'ha fatta, l'ordinanza? Uno che abita in collina.`, ['murata']],
    trave: ['Guarda', `| La trave. Ermina ci saliva a stendere le erbe. Adesso guarda la trave, poi guarda il ginocchio fasciato.\nerminaAs n| È finita, noi due.`, ['ginocchio']],
  },
];

// ---------------------------------------------------------------- Oggi, la sera
export async function apertura(C) {
  await palco(C, 'sera0'); C.music('memoria'); await C.fade(0, 1500);
  await D(C, `| Il bivio di Tre Carpini. Di carpini ce n'è uno. Accanto c'è una casa, e davanti alla casa una donna con una mazza.
    eddaAs n| Muri portanti: quattro. Tetto: stanco. Domattina alle sei la metto a dormire.
    olmoGAs n| La mette... a dormire.
    eddaAs n| «Buttare giù» lo dicono quelli che hanno fretta. Io sono Edda. Trecentododici case, nessun ferito. Nemmeno un gatto.
    olmoGAs n| Lo so. Ho chiesto apposta di lei.
    | È un uomo sui quarant'anni, con il cappotto abbottonato fino in cima. Sta in mezzo alla strada. Da quando è arrivato non ha fatto un passo verso la porta.
    eddaAs n| Non entra?
    olmoGAs n| No, grazie. Ci sono già stato.
    @wait 400
    olmoGAs n| La stanza col camino. Il muro di destra. Lo lasci per ultimo.
    eddaAs n| È marcio?
    olmoGAs t| Non lo so. È quello che vorrei sapere.`);
  await palco(C, 'asse0'); C.sfx('knock'); await C.fade(0, 900);
  await D(C, `| Edda fa come sempre: posa la mazza, saluta la casa, e cammina avanti e indietro per sentire dove suona vuoto.
    | Una. Due. *Cloc.*
    eddaAs n| La terza asse. È sempre la terza asse.
    @sfx door ; wait 400
    | Sotto c'è una busta. È gialla di trent'anni, e la carta è asciutta. Sulla busta c'è scritto a mano:
    | «A Edda, che domani mi butta giù.»
    @wait 1200
    eddaAs s| ...
    eddaAs n| Trecentododici case. Questa è la prima che mi scrive.`);
  await D(C, `| «*Non aver paura. Siediti, se la sedia regge.*
    | *Le cose, qui dentro, vanno solo avanti: le nascondi, e arrivano a chi viene dopo. Le parole invece vanno solo indietro, e solo se dormi con la mano sul muro.*
    | *Stasera guarda tutto. Guarda bene, da fuori. Ma non aprire. Quello che nessuno ha aperto può ancora riempirsi. Quello che hai aperto resta com'è.*
    | *Il muro giusto è quello che bussa.*»
    | Non c'è firma. C'è una macchia di unto a forma di cuore, o di patata.
    eddaAs n| È uno scherzo.
    @sfx knock ; wait 500 ; sfx knock ; wait 700
    | Il muro di destra bussa.
    eddaAs s| È uno scherzo *molto* ben costruito.`);
}
const primaNotte = async C => {
  await palco(C, 'muro0'); C.music('cella'); await C.fade(0, 700);
  await D(C, `| Edda appoggia la mano sul muro. È caldo. I muri, di notte, a novembre, non sono caldi.
    eddaAs n| Cinque minuti. Poi vado a dormire in locanda, come le persone che non ricevono posta dalle case.
    @wait 700
    | Si addormenta in piedi. È una cosa che sanno fare i muratori e i cavalli.`);
  await palco(C, 'sera60'); await C.fade(0, 1200);
  await D(C, `| La stessa stanza. Il camino ha ancora il marmo. Sulla scala c'è un bambino, vicino alla porta c'è un'oca, e una ragazza di diciassette anni sta contando le voci in cantina.
    albinaAs n| Sei. No, sette. Uno russa.
    olmoAs n| Albina? Hai detto qualcosa?
    albinaAs n| No.
    olmoAs n| Una signora ha detto «permesso».
    | Edda, che dorme sessant'anni più in là, si morde la lingua.`);
};

// ---------------------------------------------------------------- Sessant'anni fa
const seraSoldati = async C => {
  await palco(C, 'nicchia60'); C.music('cella'); await C.fade(0, 600);
  await D(C, `albinaAs n| Olmo. Facciamo un gioco.
    olmoAs n| Non è un gioco. Hai la voce dei giochi, ma le mani no.
    | Albina si mette le mani in tasca.
    albinaAs n| Dietro questo muro c'è un posto. Lo diceva la nonna. Il muratore che ha fatto la casa ci ha murato un'ora.
    olmoAs s| Un'ora *intera*?
    albinaAs n| Quella che ha passato ad aspettare la sposa. Era così lunga che non sapeva dove metterla. Se ci entri, dentro passa un'ora sola. E fuori nessuno ti trova.
    olmoAs n| E tu?
    albinaAs f| Io ti apro. Un'ora la so contare.
    | Passa le dita sull'intonaco. C'è una fessura dritta, e una serratura piccola, piena di calce.
    albinaAs t| Ci vuole la chiave.
    @sfx knock ; wait 300 ; sfx knock ; wait 500
    | Qualcuno sta salendo dalla cantina. Ha gli stivali, e poco equilibrio.
    olmoAs t| Dov'è la chiave?
    | Albina chiude gli occhi, con la mano sul muro. Non sta pregando. Sta *ascoltando*.
    eddaAs d| Aspetta. Non aprire niente. Non guardare da nessuna parte. Dammi un momento.`);
  await palco(C, 'mattina90'); C.music('villaggio'); await C.fade(0, 1300);
  await D(C, `| Novant'anni fa. C'è il sole. La casa ha ancora i ponteggi e odora di calce, e in mezzo alla stanza c'è un uomo vestito da sposo.
    gerlandoAs n| Chi ha parlato?
    eddaAs n| Io. Sono... una collega.
    gerlandoAs s| Muratrice?
    eddaAs n| Dall'altra parte.
    | Gerlando si guarda intorno, non vede nessuno, e annuisce. Oggi è già il giorno più strano della sua vita: una voce in più non lo sposta.
    gerlandoAs t| Se è una collega, mi dica lei. Quanto si aspetta, prima di sentirsi ridicoli?`);
};

// ---------------------------------------------------------------- Novant'anni fa
const murareLora = async C => {
  await palco(C, 'nicchia90'); C.music('ninna'); await C.fade(0, 600);
  await D(C, `gerlandoAs n| In ogni casa si mura qualcosa, sa? Porta bene. Un soldo. Un gatto, i cattivi. Mio nonno murò la propria ombra, e camminò storto fino alla fine.
    eddaAs n| E lei?
    gerlandoAs t| Io questa. Non la voglio più.
    | Mette l'orologio nella nicchia, fermo sulle undici. Dentro c'è un'ora intera: dalle dieci alle undici, con tutti i fiori. Chiude lo sportello e lo intonaca. Lo fa benissimo, purtroppo.
    gerlandoAs n| Ho fatto una chiave. Chi mura un'ora senza chiave è un pazzo.
    @sfx door ; wait 400`); await entra(C, 'dirceAs', 8.2, 6.8, 'right');
  await D(C, `dirceAs f| SONO IN RITARDO!
    | Sulla porta c'è una ragazza con il velo di traverso, uno stivale solo, e un'asina.
    dirceAs n| Il ponte era giù. Ho fatto il giro. Poi l'asina ha visto un'altra asina. Poi ho perso uno stivale. Poi l'ho *ritrovato*, ma era un altro. Tu che hai fatto?
    gerlandoAs n| ...
    gerlandoAs n| Niente. Ho murato una cosa.
    dirceAs n| Bella?
    gerlandoAs t| Era un'ora che non mi serviva.`);
  await D(C, `@sfx crollo ; wait 500
    dirceAs s| Gerlando, sposarsi con tutti quei signori sul tetto è un'usanza vostra?
    | Sul tetto ci sono dei signori. Stanno sfilando le tegole nuove, e le passano a quelli di sotto.
    gerlandoAs a| Ladri di pietre!
    dirceAs f| Tienimi il velo.`); C.music('battaglia'); await C.battle('ladriAs'); C.music('ninna'); await C.fade(0, 600);
  await D(C, `| Dirce si toglie una tegola dai capelli. È il matrimonio più bello che sia mai stato visto da un'asina.
    dirceAs n| Allora? Mi sposi o la mettiamo giù a tegole?
    gerlandoAs f| Un momento. Devo nascondere una chiave.
    dirceAs s| Per chi?
    gerlandoAs n| Per una che nasce fra tredici anni. Mi ha detto una collega.
    | Dirce lo guarda a lungo. Poi alza le spalle: è arrivata in ritardo di un'ora, con un'asina. Non è nella posizione di fare domande.`); await mette(C, 0);
  await palco(C, 'trova60'); C.music('cella'); await C.fade(0, 1100);
  await D(C, `| Sessant'anni fa. Gli stivali sono in cima alla scaletta.\n    eddaAs d| ${{ camino: 'Nel camino. Quarto mattone', trave: 'Sulla trave', asse: 'Sotto l\'asse', cantina: 'In cantina', architrave: 'Sull\'architrave', pozzo: 'Nel pozzo', noce: 'Nel noce' }[S.flags.doveAs[0]]}. Piano.`); await trova(C, 0); const v = nascosto(0);
  await D(C, v ? `| La serratura gira. Dentro c'è buio, un orologio, e un odore di fiori freschissimi.
    olmoAs s| Sa di matrimonio.
    albinaAs n| Tieni tu la chiave. Si apre anche da dentro. Ci vediamo fra un'ora.
    olmoAs n| La conti bene?
    albinaAs t| Sono bravissima, a contare.` : `| Albina guarda il muro, la botola, il fratello. Poi prende l'attizzatoio.
    albinaAs d| Scusi, nonna.
    @sfx smash ; wait 500
    | Lo sportello cede. Si sente fino alla collina. Dentro c'è buio, un orologio, e un odore di fiori. Per terra, sotto l'orologio, c'è una seconda chiave.
    eddaAs s| Ne aveva fatte *due*?
    | Novant'anni fa, un muratore prudente arrossisce.
    albinaAs n| Tienila tu. Si apre anche da dentro. Ci vediamo fra un'ora.
    olmoAs n| La conti bene?
    albinaAs t| Sono bravissima, a contare.`);
  await D(C, `@sfx door ; wait 600
    | Lo sportello si chiude. L'intonaco torna liscio, come l'acqua quando smette di aver visto un sasso.`); await C.vanish('olmoAs'); await entra(C, 'requisAs', 7.4, 7.2, 'right');
  await D(C, `requisAs n| Signorina. Risulta un fratello.
    albinaAs n| Risulta male.
    ${v === 2 ? 'requisAs n| Non s\'è sentito niente, infatti. Però il sergente dice di guardare lo stesso.' : 'requisAs n| E quel rumore?\n    albinaAs n| Sono una ragazza rumorosa.\n    | Dalla botola ne salgono altri. Col rumore si sono svegliati tutti, anche quello che russava.'}
    | L'oca si alza. Si chiama Generale. È l'unico grado che in quella casa si rispetti.`); C.music('battaglia'); await C.battle(v === 2 ? 'soldatiAs' : 'soldatiTAs'); C.remove('requisAs'); C.music('triste'); await C.fade(0, 700);
  await D(C, `| Li ha battuti. Non serve a molto: in cortile ce ne sono altri, e il sergente ha un taccuino.
    | «Una che mena così sa anche cucinare», dice il sergente. «All'alba viene con noi, a Sella di Mezzo.»
    @wait 600
    | Albina si siede davanti al muro, e conta. Un'ora. La conta giusta, fino all'ultimo secondo. Poi bussa.
    @sfx knock ; wait 900
    | Non risponde nessuno.
    albinaAs t| Olmo. È ora.
    @wait 1000
    eddaAs t| Dentro ne passa una sola. Fuori... Oh, no.`);
  await palco(C, 'notte30'); C.music('brina'); await C.fade(0, 1400);
  await D(C, `| Trent'anni fa. La stessa stanza, con venti centimetri d'acqua. Piove da nove giorni.
    leaAs r| Mamma, il gatto di porcellana sa nuotare!
    erminaAs n| Santa pazienza, Lea. La bambina.
    leaAs n| Dorme. È nata in mezzo a una piena, le sembrerà tutto normale.
    | In mezzo alla stanza c'è una culla di noce, legata con una corda alla ringhiera. Sulla testiera è intagliata una foglia.
    @wait 800
    | Edda guarda la foglia. In tasca, nel sonno, la mano le si chiude.`);
};

// ---------------------------------------------------------------- Trent'anni fa
const bussano = async C => {
  await palco(C, 'nicchia30'); C.music('cella'); await C.fade(0, 600);
  await D(C, `@sfx knock ; wait 500 ; sfx knock ; wait 500
    erminaAs s| Il muro bussa.
    leaAs n| Digli che è aperto.
    @sfx door ; wait 700`); await entra(C, 'olmoAs', 10.8, 5, 'down');
  await D(C, `| L'intonaco si apre come uno sportello. Ne esce un bambino con una chiave in mano, asciutto, che odora di fiori.
    olmoAs n| Ho contato anch'io. Mi viene un'ora e quattro minuti.
    | Guarda la stanza. Guarda l'acqua. Guarda due donne che non ha mai visto.
    olmoAs t| Dov'è Albina?
    @wait 900
    | Ermina abita lì da vent'anni. Sa di chi era la casa. Fa il conto, e le si vede in faccia il momento in cui le torna.
    erminaAs t| Siediti un momento, piccolo.
    | Lui sale sette gradini, e si siede. Lei non glielo aveva indicato.
    olmoAs t| Mi ha lasciato scritto qualcosa. Lei lascia sempre scritto.
    eddaAs d| Albina. *Albina*, mi senti? Scrivigli. Adesso.`);
  await palco(C, 'alba60'); C.music('triste'); await C.fade(0, 1200);
  await D(C, `| Sessant'anni fa. È quasi l'alba. Il sergente ha concesso il tempo di un caffè, e il caffè non c'è.
    albinaAs t| Chi sei?
    eddaAs n| Una che butta giù le case.
    albinaAs t| È vivo?
    eddaAs n| È asciutto. Ha detto che hai sbagliato di quattro minuti.
    | Albina ride. Le esce malissimo, tutta storta, e deve appoggiarsi al muro.
    albinaAs n| Quando esce?
    eddaAs t| Fra trent'anni. Avrà ancora dieci anni.
    @wait 900
    albinaAs d| Allora mi serve un foglio.
    | Scrive in fretta, in piedi. «*Sono a Sella di Mezzo. Ti aspetto lì. Se ci metti tanto non importa, tu vieni. Lavati il collo.*»
    | Lo piega in quattro.`); await mette(C, 1);
  await palco(C, 'scala30'); C.music('brina'); await C.fade(0, 1100);
  const v = nascosto(1); await trova(C, 1);
  await D(C, v === 2 ? `| Olmo legge muovendo le labbra. Arriva in fondo, e si tocca il collo.
    olmoAs t| È lavato.
    erminaAs t| È lavatissimo. Domani ci andiamo. A Sella di Mezzo ci si va in mezza giornata, se c'è una strada.
    olmoAs n| Quanti anni ha, adesso?
    erminaAs n| Quarantasette.
    | Lui ci pensa. È una cifra enorme. Ma ha dieci dita, e comincia da lì.` : v ? `| Ma quello succederà fra quattro anni. Stanotte Olmo si tasta le tasche, guarda sotto il gradino, guarda sotto di sé.
    olmoAs t| Ha detto che apriva lei.
    erminaAs t| ...Vieni qui.` : `| Stanotte Olmo si tasta le tasche, guarda sotto il gradino, guarda sotto di sé. Non c'è niente.
    olmoAs t| Ha detto che apriva lei.
    | Ermina non sa che cosa rispondere. Gli mette addosso il suo scialle. È lunghissimo, e lui ci sparisce dentro.`);
  await D(C, `@sfx crollo ; wait 600
    leaAs a| Mamma! Alla porta!
    | Una barca è entrata dalla porta. Nelle case vuote, quando c'è la piena, ci va chi porta via le cose. Solo che questa non è vuota.`); await entra(C, 'sciacalloAs', 9.2, 8.8, 'up');
  await D(C, `sciacalloAs n| Buonasera. Credevamo foste annegati.
    erminaAs a| Si nuota benissimo, invece!
    | Uno di loro vuole la corda della culla. È una buona corda. La taglia prima di guardare a che cosa è legata.
    leaAs s| NO!`); C.music('battaglia'); await C.battle('pienaAs'); C.remove('sciacalloAs'); C.music('triste'); await C.fade(0, 700);
  await D(C, `| La barca se ne va a pezzi. Ma la porta è spalancata, e la corrente entra da una parte ed esce dall'altra.
    | La culla gira una volta su sé stessa, con molta calma. Poi esce.`); await vaVia(C);
  await D(C, `leaAs t| EDDA!
    @wait 1400
    | Quel nome Edda lo porta da trent'anni. Non aveva mai saputo chi gliel'avesse messo.
    @wait 800
    | Lea si butta. L'acqua la riporta dentro, contro il muro di destra. Le arriva alla gola. Fra lei e la scala ci sono sei metri, e una trave che gira.
    olmoAs a| Lì! Lì dentro è asciutto!
    | Olmo, dal gradino, le tira la chiave. Lea la prende al volo. Apre, guarda sua madre.
    leaAs t| Un'ora sola. Trovala tu, mamma. Io arrivo.
    @sfx door ; wait 900
    | Lo sportello si chiude. La chiave è rimasta fuori, nella toppa, e il muro torna liscio.`); await C.vanish('leaAs');
  await palco(C, 'notte0'); C.music('memoria'); await C.fade(0, 1500);
  await D(C, `| Edda si sveglia con la mano sul muro. È ancora notte. È ancora novembre. Ha la faccia bagnata, e in casa non piove da trent'anni.
    | Sulla porta c'è il signor Olmo. Ha fatto un passo. Uno solo. È dentro.
    olmoGAs t| ...Ha bussato?`);
};

// ---------------------------------------------------------------- Oggi, la notte
const verita = async C => {
  await palco(C, 'parla0'); C.music('memoria'); await C.fade(0, 600);
  await D(C, `eddaAs n| Lei ha quarant'anni.
    olmoGAs n| Settanta, all'anagrafe. Ho dovuto discuterne con parecchi uffici.
    eddaAs n| E sapeva chi sono.
    olmoGAs t| L'ho cercata per dodici anni. Ermina lo ha fatto per diciotto, prima di me. Una bambina, una culla, un fiume. A valle ci sono quaranta paesi.
    olmoGAs t| Poi ho sentito di una demolitrice che chiede scusa alle case. Ermina la chiedeva alle pentole.
    eddaAs a| E invece di dirmelo mi ha *assunta*?
    olmoGAs t| Mi ero preparato un discorso. Cominciava con «sua madre è dentro un muro». Non sono mai riuscito ad andare avanti.
    @wait 700
    | Silenzio. Edda si siede sul secchio della calce.
    eddaAs t| Quanti anni ha?
    olmoGAs n| Ventiquattro. Dentro passa un'ora, fuori trent'anni. Poi lo sportello si apre, un minuto solo. Stamattina alle sei. Per questo le ho detto alle sei.
    eddaAs s| Io ne ho *trenta*.
    olmoGAs f| Con mia sorella ci si abitua. Quasi.
    ${nascosto(1) === 2 ? '| Lo dice al presente. Edda se ne accorge.' : nascosto(1) ? 'olmoGAs t| O almeno, credo. Quando sono arrivato a Sella di Mezzo, era partita da un anno. Aveva lasciato detto: «In città, con un\'oca».' : 'olmoGAs t| Lo immagino, almeno. Non l\'ho mai trovata.'}`);
  await D(C, `eddaAs d| Bene. La chiave.
    olmoGAs t| Non c'è. Ermina l'ha nascosta. Io l'avrei girata tutte le sere, e se si gira prima l'ora si rompe. Mi ha detto soltanto: «La troverà chi deve».
    eddaAs n| E non le ha chiesto dove?
    olmoGAs n| Avevo dieci anni. Le ho chiesto se c'era la minestra.
    | Edda si alza e rimette la mano sul muro.
    eddaAs n| Allora glielo chiedo io.`);
  await palco(C, 'giorno29'); C.music('ninna'); await C.fade(0, 1300);
  await D(C, `| Trent'anni fa, tre settimane dopo la piena. La stanza si asciuga. C'è una corda tagliata, appesa a un chiodo. Nessuno la tocca.
    | Ermina è seduta davanti al muro con un ginocchio fasciato. Fa la calza. Parla al muro, come tutti i giorni.
    erminaAs n| ...e allora gli ho detto: la minestra si mangia anche se è verde. Giusto?
    eddaAs t| Giusto.
    @wait 1200
    | I ferri si fermano.
    erminaAs t| Tu non sei Lea.
    eddaAs t| No.
    erminaAs t| Hai la voce di uno che ha mangiato polvere. Che mestiere fai?
    eddaAs n| Butto giù le case.
    @wait 600
    erminaAs t| Sei arrivata. Da qualche parte sei *arrivata*.
    | Riprende la calza. Sbaglia undici punti di fila, e non ne disfa nemmeno uno.`);
};

// ---------------------------------------------------------------- La lettera, e poi la mattina
const lettera = async C => {
  await palco(C, 'asse29'); C.music('ninna'); await C.fade(0, 600);
  await D(C, `erminaAs n| Allora. Lo sportello si apre fra trent'anni. Io ne avrei ottantacinque. Ci arrivo?
    | Edda non risponde.
    erminaAs n| Ho capito. Santa pazienza. Tanto le scale non le facevo più volentieri.
    eddaAs t| Nonna.
    @wait 900
    | È una parola che non aveva mai usato. Le esce impolverata, ma intera.
    erminaAs d| Dimmi dove, e che cosa le succede, a questa casa. Tu lo sai. Io so solo cucinare.`); await mette(C, 2);
  await D(C, `| Poi Ermina prende un foglio. Ci pensa molto. Le parole non sono il suo mestiere, e la penna è piena d'unto.
    | «*A Edda, che domani mi butta giù.*»
    eddaAs t| Perché non hai firmato?
    erminaAs n| Perché se firmo tu scappi. Una casa che scrive è strana. Una nonna che scrive fa paura.
    | Solleva la terza asse, e ci mette la busta. Poi appoggia la mano sul muro. Dall'altra parte, trent'anni dopo, ce n'è un'altra.
    erminaAs t| Mangi?
    eddaAs t| Abbastanza.
    erminaAs n| Che vuol dire no.`);
  await palco(C, 'sei0'); C.music('lume'); await C.fade(0, 1300);
  await D(C, `| Le sei meno dieci. Fuori sta per fare chiaro.\n    eddaAs d| So dov'è.`); await trova(C, 2); const v = nascosto(2);
  await D(C, `${v === 2 ? 'olmoGAs s| Trent\'anni. Ci sono passato sotto tutti i giorni.' : v ? 'eddaAs n| È storta.\n    olmoGAs t| Lo so.\n    | Edda la appoggia sul ceppo e le dà un colpo di mazza. Uno solo, piccolissimo. Trecentododici case, e il colpo migliore è questo.' : 'eddaAs t| Non c\'è.\n    olmoGAs t| Manca un minuto.\n    | Edda guarda il muro. Poi guarda la mazza. La guarda in un modo che la mazza non aveva mai visto.\n    eddaAs c| Scusami, casa.'}
    @sfx bell ; wait 500 ; sfx bell ; wait 500
    | Le sei. Lo sportello si disegna da solo sull'intonaco.
    ${v ? '| Edda gira la chiave.' : '| Edda alza la mazza.'}
    @sfx quake ; wait 700
    | E la casa si alza in piedi.
    | È piena di croci di gesso, e c'è una donna con una mazza davanti all'unica cosa che le importi. È comprensibile.
    olmoGAs s| Si sta... *difendendo*!
    | Edda entra lo stesso. Dentro c'è un'ora. E in un'ora murata, si scopre, ci sta tutta la gente che ci ha messo una mano.`); entra(C, 'gerlandoAs', 7.8, 6.2, 'right'); entra(C, 'albinaAs', 8.8, 7.8, 'right'); await entra(C, 'erminaAs', 12.6, 8.2, 'left');
  await D(C, `gerlandoAs n| Collega.
    albinaAs n| Sei più bassa di come parli.
    erminaAs t| E più magra. Lo sapevo.`); C.music('boss'); await C.battle('casaAs'); C.music('speranza'); await C.fade(0, 700);
  return finale(C);
};

// ---------------------------------------------------------------- I finali
export const versoAs = () => !nascosto(2) ? 3 : nascosto(1) === 2 ? 1 : 2;
const ESCE = `| Ne esce una ragazza di ventiquattro anni, fradicia, con un orologio in mano.
    leaAs n| Un'ora precisa. L'ho contata. Mamma, la bambina...
    | Vede una donna impolverata, più grande di lei, con una mazza e una foglia di legno.
    @wait 1200
    | Lea guarda la foglia. L'aveva intagliata lei: la punta a sinistra le era venuta storta.
    leaAs t| ...Quanto ci ho messo?
    eddaAs t| Un po'.
    leaAs t| Hai mangiato?
    eddaAs r| Siete *tutte* così?
    | Poi non dice più niente, perché sua madre è più bassa di lei, ed è zuppa, e la sta tenendo stretta come si tiene una culla quando la corda non c'è più.`;
const FINI = () => ({
  1: [['esce0', ESCE], ['dopo0', `| Alle sette, sulla strada, arriva un carro. Lo guida un'oca. O almeno, l'oca è davanti.
@arriva
    | Ne scende una donna di settantasette anni, con il collo dritto. Guarda il signor Olmo. Gli gira il colletto.
    albinaAsV n| Lavato?
    olmoGAs f| Lavato.
    albinaAsV n| Trent'anni, ci ha messo. E poi altri trenta, tutte le mattine, a raccontarmi com'era il buio. Allora? Chi è uscito, stavolta?
    @wait 600
    | In cucina ci sono quattro persone e un'oca. Lea ha ventiquattro anni e una figlia di trenta. Olmo ne ha quaranta e una sorella di settantasette. Per fare i posti a tavola ci vuole un foglio.
    eddaAs n| E la casa? Io sono stata pagata per metterla a dormire.
    olmoGAs n| Le ho pagato la notte. La notte è finita.
    | Edda cancella le croci. Con la manica, una per una. All'ultima si ferma, prende il gesso, e la trasforma in una finestra.
    eddaAs f| Trecentododici. E una in piedi.
    @wait 700
    | Quella sera, sotto la terza asse, mette un foglio. Dentro c'è scritto soltanto: «*Mangiato. Tutte.*»
    | Le cose vanno solo avanti. Ma si addormenta con la mano sul muro e, trent'anni prima, una donna che fa la calza perde il conto dei punti, e ride.`]],
  2: [['esce0', ESCE], ['dopo0', `| In cucina fanno il conto degli anni, e non torna. Ci riprovano con i fagioli. Lea è la più giovane, ed è la madre. Bisogna cominciare da lì.
    | Il signor Olmo è rimasto sulla porta. Guarda l'orologio fermo sulle undici.
    olmoGAs t| Lei aveva detto: «Ti apro io».
    @wait 600
    ${nascosto(1) ? `eddaAs n| «In città, con un'oca.» Quanti forni ha girato, a cercarla?
    olmoGAs t| Tutti.
    eddaAs n| E le oche?
    olmoGAs s| ...Le *oche*?` : `eddaAs n| Sella di Mezzo.
    olmoGAs s| Come?
    eddaAs n| Il foglio. L'ha scritto davanti a me. «Sono a Sella di Mezzo. Se ci metti tanto non importa, tu vieni.» E poi: «Lavati il collo».`}
    | Il signor Olmo si siede sul settimo gradino. Ha settant'anni, o quaranta, o dieci. Dipende da dove lo si guarda.`], ['strada0', `| Ci vanno tutti e tre, col carro della calce. ${nascosto(1) ? 'Non chiedono di una donna: chiedono di un\'oca. Di una donna non si ricorda nessuno. Di quell\'oca hanno ancora i segni.' : 'A Sella di Mezzo non c\'è più. Ma lì si ricordano dell\'oca.'} Dall'oca si va a un forno, dal forno a un mercato, dal mercato a una strada in salita.
    | Sette porte. Alla settima, dietro, qualcosa soffia. È il soffio di uno che ha un grado.
    olmoGAs t| E se non mi riconosce?
    leaAs f| Ti faccia vedere il collo.
    @sfx knock ; wait 500 ; sfx knock ; wait 900
    | Dentro, qualcuno smette di impastare. Una voce di settantasette anni dice piano, a sé stessa:
    | «Un'ora e quattro minuti.»
    @sfx door ; wait 900`]],
  3: [['chiuso0', `| Dentro, Edda l'ha vista. Per un momento. Una ragazza fradicia, con un orologio in mano, che guardava dalla sua parte.
    | Poi il minuto è finito. Lo sportello è tornato muro.
    @wait 900
    olmoGAs t| Altri trenta.
    | Edda appoggia la mano sull'intonaco. È caldo.
    @sfx knock ; wait 700
    | Da dentro, qualcuno bussa. Una volta. Come si bussa per dire: *non importa, tu dormi*.
    eddaAs d| Signor Olmo. Quanto vuole, per la casa?
    olmoGAs s| Non l'aveva da buttare giù?
    eddaAs n| Trecentododici le ho messe a dormire. Per una posso restare sveglia io.`], ['trenta0', `| Rifà il tetto, senza pece. Rifà il camino. Pianta un noce accanto al ceppo. Al posto della porta che c'era ne mette una che non si apre con la corrente.
    | Fa scrivere sul cancello: «Edda. Case in piedi».
    | Passano gli anni, uno per volta, come passano a tutti gli altri. Ogni sera cena davanti al muro, e racconta. Il ponte nuovo. Il noce che ha fatto la prima noce. Il signor Olmo che ha imparato a ballare, e non doveva.
    @wait 900
    | La chiave la trova il nono anno. Non dice dove. Ride per un'ora.`], ['ultima0', `| Trent'anni dopo. Le sei meno un minuto. Edda ne ha sessanta, e si è messa il vestito buono. Ha apparecchiato per tre. In tavola c'è la minestra, ed è verde.
    @sfx bell ; wait 700 ; sfx door ; wait 1000
@arriva
    | Ne esce una ragazza di ventiquattro anni, fradicia, con un orologio in mano.
    leaAs n| Un'ora precisa. Mamma, la bambina...
    | Vede una donna con i capelli grigi e le mani piene di calce, che le porge un asciugamano caldo. Lo scaldava da trent'anni.
    @wait 1000
    | Ha la foglia di legno appuntata sul vestito.
    leaAs t| ...Quanto ci ho messo?
    eddaAsV f| Niente. Ho appena apparecchiato.`]],
});
async function finale(C) {
  await D(C, `| La casa si ferma. Guarda Edda per ultima. La guarda dalle finestre, che è il modo in cui guardano le case.
    | Dal soffitto si stacca un po' di polvere, e le cade sui capelli. Piano. Come una mano.
    eddaAs t| ...Ciao.
    | Quelli di prima sono già di spalle. Gerlando deve sposarsi. Albina ha un carro che la aspetta. Ermina ha la minestra sul fuoco.
    erminaAs t| È verde. Ma si mangia.`);
  const f = versoAs(); await C.fade(1, 800); for (const [i, [q, t]] of FINI()[f].entries()) { await palco(C, q); C.music(['speranza', 'ninna', 'memoria'][f === 3 ? 2 - Math.min(i, 2) : i % 2]); await C.fade(0, 1100); if (q === 'esce0') { C.sfx('door'); await D(C, `| Lo sportello si apre.`); await entra(C, 'leaAs', 10.8, 5, 'down'); } if (q === 'dopo0' && f === 1) { const [a, b] = t.split('\n@arriva'); await D(C, a); entra(C, 'generaleAs', 9.6, 9, 'right'); await entra(C, 'albinaAsV', 11.4, 8.8, 'up'); await D(C, b); } else if (q === 'ultima0') { const [a, b] = t.split('@arriva'); await D(C, a); await entra(C, 'leaAs', 10.8, 5, 'left'); await D(C, b); } else await D(C, t); await C.fade(1, 900); }
  chiudi('casa', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('casa').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const passi = [primaNotte, seraSoldati, murareLora, bussano, verita, lettera];
export const OBIETTIVI47 = ['Guarda la casa da fuori, senza aprire. Poi vai al muro che bussa', 'Guarda dove sono i soldati, poi porta Olmo al muro', 'Dai un\'occhiata al cantiere, poi vai alla nicchia', 'Guarda dove arriva l\'acqua, poi vai al muro', 'Parla col signor Olmo', 'Guarda che cosa succede alla casa, poi vai alla terza asse'];

// ---------------------------------------------------------------- Chi c'è in giro
const due = (a, b) => C => D(C, (S.met[a.slice(0, 40)] = (S.met[a.slice(0, 40)] ?? -1) + 1) ? b : a);
export const GENTE47 = [
  { olmoGAs: due(`eddaAs n| Lei in questa casa ci ha abitato.\nolmoGAs n| Otto anni.\neddaAs n| E la vuole giù.\nolmoGAs t| Voglio sapere che cosa c'è dentro. È diverso. Solo che ho una paura tremenda della risposta.`, `olmoGAs n| Alle sei. Non un minuto dopo, per cortesia.`) },
  { olmoAs: async C => { impara('siede'); impara('piccolo'); return due(`olmoAs n| Quando ho paura mi siedo qui. Il settimo è l'unico che non scricchiola.\nalbinaAs n| E adesso hai paura?\nolmoAs n| No. Sono solo *seduto*.\n| Allunga una mano verso la trave, come fa ogni giorno. Gli mancano due spanne. Come ogni giorno.`, `olmoAs n| I soldati quanti sono?\nalbinaAs n| Pochi.\nolmoAs n| Pochi quanti?\nalbinaAs n| ...Quattordici.`)(C); }, generaleAs: due(`| L'oca guarda la botola senza battere ciglio. Morde tutti. Morde anche Albina, ma a lei chiede scusa dopo.`, `| L'oca soffia. In questa casa è la cosa più simile a un esercito.`) },
  {},
  { leaAs: due(`leaAs f| Senti come piove! Sembra che applaudano.\nerminaAs n| Lea, abbiamo il divano in giardino.\nleaAs n| Lo so. È la prima volta che prende aria.\n| Ride quando ha paura. Ermina lo sa, e sente che stasera ride moltissimo.`, `leaAs n| La culla l'ho intagliata io. La foglia mi è venuta storta. Lei dirà che è una barca.`) },
  {}, // il signor Olmo: parlargli fa andare avanti la storia (scene47.js)
  { olmoAs: async C => { impara('gira'); return due(`| Il bambino è seduto sul settimo gradino. In mano ha la chiave. La gira nell'aria.\nolmoAs n| Se la giro adesso, si apre?\nerminaAs n| Adesso si rompe.\nolmoAs n| E adesso?\nerminaAs n| Olmo.\nolmoAs t| ...E adesso?`, `olmoAs n| E adesso?`)(C); } },
];
