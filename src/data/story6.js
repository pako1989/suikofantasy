// La Capitana: dialoghi, scelte e conseguenze. ATTENZIONE: contiene la trama di questa storia e quella di tutto il gioco.
// Posizioni, inneschi e abitanti stanno in scene6.js. Formato delle battute: vedi story.js.
import { S } from '../state.js';
import { D as dici, F, set } from './story.js';
import { ui } from '../ui.js';
import { addMember, healAll } from '../state.js';
import { CHATS } from './chats.js';
import { chiudi } from './storie.js';

export const PALCHI6 = {};
const palco = (C, id) => PALCHI6[id](C);
// Finché non dice come si chiama, la bambina non ha un nome neanche nelle finestre di dialogo
const D = (C, txt, o = {}) => dici(C, txt, F('nome') ? { ilariaB: { name: 'Ilaria' }, ...o } : o);
// Entra in squadra già pronta per combattere, senza annunci
export const recluta = (id, arm, acc) => { addMember(id, 22); Object.assign(S.roster[id], { wl: 5, arm, acc }); healAll(); };
export const NOMI6 = { holtG: 'Sergente', arenB: 'Bambino', arenS: 'Aren', dravec: 'Capitano Dravec', tommaso: 'Tommaso Venn', agata: 'Agata Venn', piero: 'Vecchio Piero' };
// I ricordi raccolti nelle sere libere: restano nel Quaderno e aprono risposte in più nei momenti che contano
export const RICORDI = {
  gavetta: ['La gavetta di Holt', 'Trent\'anni di zuppa, la stessa ricetta. La prima ciotola me l\'ha data lui. Non lo sa.'],
  cucchiai: ['Due cucchiai e una benda', 'Nives steccava le bambole. Poi le braccia. Dice che la differenza è che le bambole non fanno battute.'],
  piede: ['Il piede sinistro', 'Lo mette sempre un dito troppo avanti. Anche da vecchio lo metterebbe così. Non l\'ho mai visto da vecchio.'],
  gesso: ['Il gesso di Lina', 'Se finiscono i giorni, se ne disegna un altro.'],
  venn: ['La tavola dei Venn', 'Tommaso taglia il pane storto. Agata lo raddrizza. Non li avevo mai sentiti ridere.'],
  tacca: ['La tacca di Celeste', 'Novantanove. Le conta anche lei. Credevo di essere l\'unica.'],
  minestra: ['La minestra di Brando', 'Tre colpi sul bordo della pentola. Vuol dire che è buona.'],
  ninna: ['Una canzone senza parole', 'Sei note. La settima non la sa. Io sì.'],
};
export const ric = k => !!S.flags.ric?.[k], quanti = () => Object.keys(S.flags.ric || {}).length;
const ricordo = (C, k) => { (S.flags.ric ||= {})[k] = 1; C.sfx('time'); ui.toast(`Nuovo ricordo nel Quaderno: <b>${RICORDI[k][0]}</b>`); };
export const legame = (C, k) => { const b = S.bond ||= {}; b[k] = Math.min(3, (b[k] || 0) + 1); };
// Una scelta con risposte che compaiono solo se si ha il ricordo giusto: [testo, ricordo o null, esito]
const scegli = async (C, q, L) => { const V = L.filter(l => !l[1] || ric(l[1])), i = await C.choose(q, V.map(l => l[1] ? `${l[0]} (ricordo)` : l[0])); return L.indexOf(V[i]); };

// ================================================================ Prologo. Neve
export async function neve(C) {
  await C.racconto('cap1'); await palco(C, 'neve'); C.music('brina'); await C.fade(0, 1600);
  await D(C, `| Qui c'era la porta. Lì c'era il tavolo. Lì, dove adesso c'è un cumulo più alto degli altri, c'era il suo letto.
    ilariaB s| Papà?
    | La neve cade dritta. Non ha ancora capito che lì non c'è più una casa.
    ilariaB n| Mamma? La campana ha smesso.
    | Nessuno le dice di mettersi il cappotto. È così che capisce che è una cosa seria.
    ilariaB t| ...La sciarpa ce l'ho.
    | Due giri. Tocca terra lo stesso.`); C.obj('Cammina');
}
export const PASSI = [ // frasi lungo la strada del prologo
  `| I piedi li mette dove capita. Il papà diceva sempre: guarda il sinistro. Lei guarda il sinistro.`,
  `| Per farsi compagnia conta. Arriva a quarantuno, poi non sa come si va avanti, e ricomincia.`,
  `ilariaB n| Quando arrivo dico: buonasera, mi sono persa. No. Dico: buonasera, vi siete persi tutti.`,
  `| Lontano c'è una luce. È gialla, bassa, un po' storta. È la luce di qualcuno che è rimasto sveglio.`];
export const carro = C => D(C, `| Un carro mezzo sepolto. Sotto il telo c'è posto per una persona, se la persona ha sei anni.
  ilariaB n| Solo un pochino.
  | Dorme un pochino. Quando si sveglia è la stessa notte, oppure un'altra.`);
export const fienile = async C => { set('vesk'); await D(C, `| Un fienile vuoto. Sulla porta qualcuno ha inciso una parola, tanto tempo fa, con un coltello buono.
  ilariaB n| Vu. E. Esse. Kappa.
  | Non sa cosa vuol dire. La dice ad alta voce lo stesso, perché è bello sentire una voce.
  ilariaB n| Vesk.`); };
export async function forte1(C) {
  await palco(C, 'cancello'); await C.fade(0, 900); await D(C, `holtG n| Alto là! Chi va...
    @emote holtG !
    | Abbassa la lanterna. Poi la abbassa ancora un po'.
    holtG s| ...là.
    ilariaB n| Buonasera.
    holtG n| Buonasera. Da dove arrivi?
    ilariaB n| Da casa.
    holtG n| E dov'è casa?
    | Lei si volta. Dietro ci sono solo le sue impronte. La neve ha già cominciato a cancellare le prime.
    ilariaB n| Non lo so. Prima c'era.`);
  const r = await C.choose('Il sergente si accuccia. Ha la faccia di uno a cui non hanno insegnato cosa si dice adesso.', ['«Devo aspettare il mio papà.»', '«Lei ha visto una campana?»', 'Tenere stretta la sciarpa']);
  await D(C, [`holtG n| E quando torna, il papà?\nilariaB n| Quando ha aggiustato la campana.\nholtG n| Allora aspettiamo dentro. Le campane sono lunghe da aggiustare.`,
    `holtG n| Qui di campane non ce ne sono. C'è un gong per la cena. L'ha rotto il cuoco.\nilariaB n| Il mio papà le aggiusta.\nholtG n| Allora qui avrà da fare.`,
    `| Lui la guarda. Guarda la lana, i nodi, il pezzo che striscia.\nholtG n| È un bel modello. Forse un po' lungo.\nilariaB n| Devo crescere.\nholtG n| Eh. Capita a tutti.`][r]);
  await D(C, `holtG n| Come ti chiami?
    ilariaB n| Ilaria.`); set('nome');
  await D(C, `holtG n| Ilaria e poi? Devo scriverlo. Qui se non è scritto non esisti, e ti tocca dormire in cortile.
    | Ci pensa. Da qualche parte aveva un cognome. Era quello del papà. Se lo dice, se lo consuma.
    ilariaB n| ...Vesk.
    holtG n| Ilaria Vesk. Bene. Adesso esisti.
    | La zuppa scotta. Dentro c'è della rapa, e un'altra cosa che è meglio non chiedere. È la cosa più buona del mondo. Di questo mondo.
    ilariaB n| Me ne dai un altro?
    holtG s| Hai ancora fame?
    ilariaB n| No. È per chi arriva.
    | Il sergente non fa domande. Prende un secondo piatto, lo riempie, lo mette accanto al primo.
    | Restano lì tutti e due, a guardarlo fumare.`);
  C.music(null); await C.fade(1, 1400); await C.card('La Capitana', 'Quasi cento mondi dopo', 4200); set('neve'); set('sembra', 0); await carri(C);
}

// ================================================================ Capitolo 1. L'undicesima volta
async function carri(C) {
  recluta('holt', 'corazzaV', 'cardine'); C.W.followers();
  await palco(C, 'carri'); C.music('bosco'); await C.fade(0, 1000);
  await D(C, `| Bosco dei Sussurri, due ore dopo il tramonto. Tre carri coperti, dodici soldati, nessuna insegna.
    holt n| Ci siamo tutti, capitana. Olio, torce, dodici divise rosse. Dario se l'è messa al contrario.
    soldato s| È al contrario?
    holt n| Ho fatto finta di non chiedere per due giorni. Sono bravo a far finta. Ma il fiato mi è finito al ponte.
    ilaria n| Chieda.
    holt t| Quella laggiù è Ponteluce. Ci ho mangiato domenica. Cosa ci facciamo con tre carri d'olio?
    @sfx violino
    | Fra gli alberi si vedono le lanterne. Il vento porta un pezzo di violino, poi se lo riprende.`);
  const r = await C.choose('Holt aspetta. È la prima volta, in vent\'anni, che ti chiede perché.', ['«L\'aritmetica, sergente.»', '«Qualcosa che ho già fatto.»', 'Guardare le lanterne']); set('olio', r);
  await D(C, [`ilaria n| Quarantuno persone, contro trecentomila. Se stanotte questo paese brucia, la guerra comincia due mesi prima, e la ferma la neve.
    holt n| E se non brucia?
    ilaria c| Allora comincia in primavera. E la neve si scioglie.
    holt t| Io in aritmetica prendevo quattro. Non mi è mai dispiaciuto come adesso.`,
    `ilaria c| Lo faccio quasi sempre. Ormai mi viene in fretta.
    holt s| Capitana?
    ilaria n| Niente. Un modo di dire.
    holt n| Non l'ho mai sentito.
    | Neanche lei, prima di stasera.`,
    `| Quarantadue lanterne. Le conta sempre. Quarantuno nomi, e una in più, che ogni volta è per qualcuno di diverso.
    holt n| Capitana. Le sto parlando.
    ilaria c| Lo so. Mi parli ancora un momento.`][r]);
  await D(C, `| Il violino cambia. Adesso è un ballo. Lo riconosce dal piede: uno, due, tre, e poi un «ahi».
    | Sono troppo lontani per sentirlo davvero. Lo sente lo stesso.
    ilaria c| ...
    holt n| Allora?
    ilaria n| Riportate indietro i carri.
    holt s| Come?
    ilaria n| L'olio torna in cantina, le divise nel baule. Dario se la tolga, prima che ci si affezioni.
    holt f| Sissignora!
    | L'ha detto così in fretta che deve averlo tenuto in bocca dal forte fin qui.`);
  await D(C, `@walk soldatessa 13.4 7 95 ; emote soldatessa !
    soldatessa s| Capitana! Uomini nel bosco, verso est! Divise rosse!
    soldato s| Sono io! Me la sto togliendo!
    soldatessa a| Divise rosse VERE, Dario!
    | Holt guarda la capitana. La capitana non sembra sorpresa. Sembra stanca.
    ilaria n| Terza Lancia. Esploratori. Se arrivano al ponte e accendono un bengala, all'alba ne arrivano altri tremila.
    holt n| E lei come lo sa che hanno un bengala?
    ilaria n| Ce l'hanno sempre. Sergente, con me. Gli altri riportino a casa i carri. Senza rumore: laggiù stanno ballando.`);
  set('carri'); C.obj('Attraversa il bosco verso est e ferma gli esploratori prima che arrivino a Ponteluce'); C.heal(); await C.fade(1, 500); C.goto('boscoI', 14, 9.4, 'down'); C.save(); await C.fade(0, 500);
}
export async function arrivo(C) {
  set('arrivo'); await palco(C, 'arrivo'); await C.fade(0, 800);
  await D(C, `holt n| Ne ho contati otto. Ne mancano almeno quattro. Uno porta la piuma bianca: comanda lui.
    ilaria n| Aspetteranno che la musica sia alta. Si nascondono dietro le case a ovest, vicino alla fucina.
    holt n| «Si nascondono»? O «si nasconderanno»?
    ilaria n| Dieci minuti, sergente. Vado a vedere se qualcuno li ha notati.
    holt g| A vedere. Certo. Si sistemi il mantello, che sembra un'ispezione.
    | Si sistema il mantello. Sembra ancora di più un'ispezione.`);
  await C.fade(1, 300); C.goto('ponteI', 6, 18.4, 'right'); C.save(); C.obj('Attraversa la festa, fino al ponte'); await C.fade(0, 400);
}
export const FESTA = { // la gente della festa: sono i nomi che lei dice ogni sera
  tommaso: [`tommaso r| Capitana! Una mano alla corda! Se cade la lanterna cade anche mia moglie, e lei pesa di più!\nagata a| Tommaso!`, `| Tommaso Venn. Trentasei anni, falegname. Il primo della lista. Lo dice sempre per primo, così è già fatto.\ntommaso f| Domani aggiusto lo steccato. È un anno che lo dico, ma domani lo faccio.\nilaria t| ...Lo faccia.`],
  agata: [`agata n| Lei è quella del forte? Sembra una che non ha cenato.\nilaria n| Ho cenato.\nagata n| Mente male. Si vede che è onesta.`, `| Agata Venn. Trentaquattro. La seconda.\nagata f| Tenga, è pane con l'uva. Non mi ringrazi, è venuto bruciato sotto.`],
  piero: [`piero n| La chiusa scricchiola, stasera. Lo dico da trent'anni, e nessuno mi ascolta.\nilaria n| Scricchiola il terzo perno. È marcio.\npiero s| ...E lei come lo sa?\nilaria n| Me l'ha detto lei.`, `| Il vecchio Piero della chiusa. L'ultimo della lista. Non dorme mai la notte, quindi è sempre lui che dà l'allarme.\npiero f| Vado a dare un'occhiata al perno. Grazie, signorina.`],
  oste: [`oste r| Stasera si beve la riserva! Se domani finisce il mondo, almeno non finisce la birra piena!\nilaria n| Domani non finisce.\noste f| Ah no? E allora perché l'ho aperta?`, `oste f| La sua amica in fondo, quella con la benda sull'occhio... ah, è un uomo. Gli porti questa. Offre la casa.`],
  bimba: [`bimba n| Io mi chiamo Lina e ho sei anni e tre quarti. Tu quanti quarti hai?\nilaria n| Ho perso il conto.\nbimba s| Tutti? Anche i sei prima?\nilaria t| No. Quei sei me li ricordo.`, `bimba f| La tua treccia pende da una parte. Però è bella. Sembra che stia ascoltando.`],
  minatore: [`minatore r| Tutti vivi! Dal crollo! Quel ragazzo con la sciarpa ci ha tirati fuori uno per uno, e contava ad alta voce!\nilaria f| Glielo ha insegnato qualcuno.\nminatore n| Allora qualcuno ha insegnato bene.`],
  mercante: [`mercante n| Sconto lanterna: paghi uguale, ma sorrido.`],
  celeste: [`celeste n| Undici.\nilaria n| Buonasera, signora.\nceleste n| Buonasera a te. Undici volte che ti vedo a questa festa. Le altre ti sento soltanto. Di notte, il fuoco fa molto rumore.\n| Gli occhi della vecchia sono coperti da una benda. Guarda lo stesso nel punto giusto.\nceleste t| Va' a vederli ballare. È la parte bella. Poi finisce, ma intanto c'è.`],
  brando: [`brando n| Stufato. Tieni il piatto con due mani.\n| Nella pentola ci sono tre colpi di mestolo, sul bordo: ton, ton, ton.\nbrando n| Sei la capitana del ragazzo? Mangia come uno che ha paura che gli tolgano il piatto.\nilaria n| Eravamo in tanti, al forte.\nbrando n| Non era un rimprovero. Cucinare per uno così è una soddisfazione.`],
};
export async function ballo(C) {
  await palco(C, 'ballo'); C.music('valzer'); await C.fade(0, 900);
  await D(C, `| Sul ponte, in mezzo alle lanterne, un ragazzo con la sciarpa rossa sta imparando a ballare. Lo insegna una ragazza con i capelli blu, che ha imparato dieci minuti fa.
    ione n| Uno, due, tre. Non guardare i piedi.
    aren n| Se non li guardo te li pesto.
    ione r| Ahi! Appunto!
    aren s| Scusa! Era il destro?
    ione f| Il destro.
    | Lei resta dietro l'ultimo lampione, dove la luce non arriva bene. È un posto buono. Lo ha scelto con cura, molte feste fa.
    | Si vede tutto. Non si sente quasi niente. Nessuno ti chiede cosa ci fai lì.
    nives n| Cosa ci fa lì?
    @emote ilaria !
    ilaria n| Dottoressa Kosel. Ispezione.
    nives n| A una festa.
    ilaria n| Le lanterne sono a norma.
    | Nives si appoggia al lampione, dall'altra parte. Per un po' guardano tutte e due nella stessa direzione.
    nives n| Li tengo d'occhio da un'ora. Lei gli insegna i passi, lui li sbaglia, lei è contenta. Non ho mai visto una terapia così stupida funzionare così bene.
    ilaria c| Sono felici?
    nives s| ...È una domanda da rapporto?
    ilaria t| È una domanda.
    nives f| Sì, capitana. Da far venire il mal di denti.`);
  await D(C, `| La musica finisce. Aren si volta, per caso, e la vede. Lui la vede sempre.
    aren f| Capitana! È venuta!
    | Attraversa il ponte di corsa, si ferma, si ricorda di fare il saluto, lo fa con la mano sbagliata.
    aren n| Lei è Ione. Era in una cosa di vetro, sotto la miniera. È lunga da spiegare. Ione, lei è la capitana Ilaria. Mi ha insegnato tutto. Tranne a ballare.
    ione n| Piacere.
    | Si danno la mano. Quella di lei è calda. È sempre stata calda. Dura il tempo di una stretta normale, e poi forse un secondo in più.
    ione s| Noi due ci conosciamo?
    ilaria n| No.
    ione n| È strano. Ha la treccia fatta come la farei io.
    ilaria c| È un modo comune.`);
  const r = await C.choose('Aren allunga una mano. «Balla, capitana? Solo un giro. Prometto di pestarne uno solo.»', ['Ballare', '«Attento al piede sinistro.»', '«Non sono qui per ballare.»']); set('balloScelta', r);
  await D(C, [`| Un giro. È altissimo, visto da così vicino. L'ultima volta che ha ballato con lui, lei stava in piedi sulle sue scarpe.
    aren s| Ma lei è brava! Dove ha imparato?
    ilaria t| A casa.
    aren g| Non lo sapevo che ha una casa.
    ilaria f| Neanch'io, esploratore. Conti. Uno, due, tre.`,
    `aren s| Che ha il piede sinistro?
    ilaria n| Lo metti un dito troppo avanti. Quando combatti e quando balli.
    | Aren guarda il piede. Lo sposta di un dito. Poi prende Ione per mano, fa mezzo giro, e non pesta nessuno.
    ione s| Capitana! L'ha aggiustato!
    ilaria f| Dura poco. Approfittatene.`,
    `aren n| E allora per cosa?
    | È una buona domanda. Lei ne ha ventuno pronte, di risposte. Ha il mantello pieno di risposte.
    ilaria n| Per vedere se eri intero.
    aren f| Intero, capitana. Più o meno come sempre.
    ilaria t| Bene. Allora è bastato.`][r]);
  C.music('festa'); await D(C, `| Dal buio, a ovest, arriva il verso di una civetta. Poi lo stesso verso, più roco e molto offeso. È Holt. Non è mai stato bravo con le civette.
    ilaria n| Dottoressa. Ha la borsa?
    nives n| Sempre. Chi si è fatto male?
    ilaria n| Fra poco, qualcuno. Venga con me e non corra. Le feste si accorgono di chi corre.`);
  recluta('nives', 'frac', 'sigGelo'); C.W.followers(); C.sfx('join'); ui.toast('<b>Nives Kosel</b> si unisce a te'); set('ballo'); C.give('pozione4', 3); C.obj('Raggiungi Holt dietro la fucina, a sud ovest'); await C.fade(1, 400); C.goto('ponteI', 20, 18.4, 'left'); C.save(); await C.fade(0, 400);
}
export async function dravec(C) {
  await palco(C, 'dravec'); C.music('festa'); await C.fade(0, 600);
  await D(C, `holt n| Sono in quattro, forse in cinque. Hanno il bengala. Se parte, addio.
    nives s| Quelli sono soldati di Kharsa! Bisogna avvisare la piazza!
    ilaria n| No.
    nives a| Come sarebbe «no»?
    ilaria n| Se li avvisiamo, qualcuno prende un forcone. Al primo forcone c'è un morto. Al primo morto c'è una guerra. Invece fra cinque minuti c'è il ballo grande, e faranno molto rumore.
    dravec a| Chi è là?
    ilaria n| Capitana Vesk, Forte Falco. Abbassi la voce, per favore.
    dravec s| ...Prego?
    ilaria n| C'è una festa.
    | L'ufficiale guarda i suoi. I suoi guardano l'ufficiale. In accademia questo caso non c'era.
    dravec d| Terza Lancia! In guardia!
    ilaria d| Piano, ho detto.`);
  await C.battle('dravec'); await palco(C, 'dravec2'); C.music('festa'); await C.fade(0, 500);
  await D(C, `@sfx applausi\n| È finita prima della musica. Nella piazza applaudono, e per un attimo sembra che applaudano loro.
    dravec t| Perché... non ci avete uccisi?
    ilaria n| Perché poi qualcuno viene a cercarvi. Tornate dal tribuno Sarn. Ditegli che qui non c'è niente. Una miniera crollata e un vino mediocre.
    dravec n| Non mi crederà.
    ilaria n| Gli dica che gliel'ho chiesto per favore. Non è abituato. Ci penserà almeno tre mesi.
    @sparisci dravec
    holt n| Tre mesi. Un altro modo di dire?
    ilaria c| No, sergente. Quello è il numero.`);
  await D(C, `| Tornano verso il ponte. Ognuno sta mettendo la sua lanterna sull'acqua. Ione ne ha in mano una in più.
    @arriva ione 11 28.4 left ; cam 9.4 27.8 700
    ione n| Capitana. Questa avanza. Ne avevano fatte quarantadue, e loro sono quarantuno. Ho pensato che fosse la sua.
    nives n| È per chi manca. Uno ci pensa, e poi la lascia andare.`);
  const r = await C.choose('Pesa pochissimo. Dentro c\'è un mozzicone di candela, già acceso.', ['«Per mio padre.»', '«Per una casa.»', '«Per nessuno. Mi piace la luce.»']); set('lanterna', r);
  await D(C, [`ione t| È lontano?
    | In fondo al ponte, Aren sta cercando di togliere la sciarpa da un lampione.
    ilaria c| Un po'.
    ione n| Allora gliela mandiamo. L'acqua sa la strada.`,
    `ione n| Com'era?
    ilaria n| Piccola. C'era uno spiffero. Lo aggiustavano ogni autunno.
    ione f| Mi piacciono, gli spifferi. Vuol dire che la casa respira.
    | Lei deve guardare altrove, per un momento.`,
    `ione n| Anche a me piace la luce.
    | Però resta lì, e tiene la lanterna insieme a lei, con due dita, come si tiene una cosa di qualcun altro.
    ione t| Se poi le viene in mente un nome, può metterlo dopo. Funziona lo stesso.`][r]);
  C.give('lanternaI'); await D(C, `| La lanterna in più non la lasciano andare. Ione gliela mette in mano, e chiude le dita di Ilaria sopra il manico.
    ione f| La tenga. Così sa dove tornare.
    | Quarantuno luci scendono lungo il fiume. Questa volta sono solo lanterne.`); await C.fade(1, 1600); set('festa');
  await C.racconto('cap2'); await calendario(C);
}

// ================================================================ Capitolo 2. Novanta giorni
async function calendario(C) {
  await palco(C, 'calendario'); C.music('forte'); await C.fade(0, 1000);
  await D(C, `| Forte Falco, prima neve. La capitana ha chiesto un gesso alla cucina e ha disegnato novanta quadratini sul muro dell'ufficio.
    holt n| Bello. È un gioco?
    ilaria n| È quanto manca.
    holt n| A cosa?
    | Potrebbe dirgli di nuovo che è un modo di dire. Ci pensa. Poi pensa a una ciotola di zuppa.`);
  const r = await C.choose('Holt chiude la porta. «Capitana. Ho una certa età. Me lo dica dritto.»', ['Dirgli la verità', '«Lei ci crede ai sogni, sergente?»', '«Se glielo dico, muore.»']); set('verita', r);
  await D(C, [`ilaria n| Il mondo ricomincia. Quando muoiono quei due ragazzi, un uomo suona una campana e si torna indietro di vent'anni. Io resto. È la novantanovesima volta.
    | Holt non ride. Va alla finestra, guarda la neve, torna.
    holt n| E io, le altre volte, cosa dico?
    ilaria c| Quasi sempre questo.`,
    `holt n| Dipende da cosa ho mangiato.
    ilaria n| Io ne faccio uno da novantanove vite. Quei due prendono la casa vicino al mulino. Per tre mesi c'è fumo dal camino. Poi arrivano gli eserciti, e il fumo è di un altro tipo. E si ricomincia.
    holt t| Non è un sogno, vero?
    ilaria c| No.`,
    `holt n| Capitana, ho sessantun anni e le ginocchia di uno di ottanta. Muoio comunque. Vorrei sapere di cosa.
    | Così glielo dice. Tutto. Ci mette meno di quanto pensasse. Novantanove mondi stanno in mezza candela.
    holt c| ...Accidenti.`][r]);
  await D(C, `holt n| Quindi abbiamo novanta giorni.
    ilaria n| Ottantanove. Ci ho messo un po' a trovare il gesso.
    holt n| E le altre dieci volte che il paese si è salvato, lei cosa ha fatto?
    ilaria n| La prima ho chiesto aiuto. La seconda ho chiuso i valichi. La quinta li ho portati via di notte, tutti e due, legati. La nona ho rapito un tribuno. Non è mai bastato.
    holt n| E da chi mangiava, la sera?
    ilaria s| Cosa c'entra?
    holt n| C'entra. Uno che non mangia fa piani da affamato.
    | Prende il gesso. Sotto i quadratini scrive, con la sua calligrafia da registro: SERE LIBERE.
    holt n| Al Debito c'è quella ragazza degli scacchi. A nord c'è il valico. Quelli sono i giorni di lavoro. Gli altri li passa con qualcuno. È un ordine.
    ilaria n| Lei non può darmi ordini.
    holt g| Allora è un modo di dire.`);
  set('tappa', 0); set('calendario'); C.obj('Quando sei pronta, guarda il calendario sulla scrivania'); C.save();
}
export async function casa(C) {
  await palco(C, 'casa'); C.music('ninna'); await C.fade(0, 1000);
  await D(C, `| Ponteluce, la casa vicino al mulino. Hanno comprato un tavolo. Hanno comprato tre sedie, perché due sole costavano uguale.
    aren f| Capitana! Guardi! C'è un tetto!
    ione n| C'è quasi un tetto.
    aren n| Il gradino scricchiola, il camino tira, e c'è uno spiffero, ma ho già capito da dove entra. Lo aggiusto prima di primavera.
    | Ha la voce di uno che ha tutto il tempo che vuole.
    nives n| Solvane, tu non hai mai aggiustato niente in vita tua.
    aren g| Appunto. Ho risparmiato le forze.
    ione n| Venga dentro. Ho messo su l'acqua. Non so per cosa, ma bolle.
    | La porta è aperta. Dalla soglia si vede il tavolo. Si vede il punto del muro dove andrà lo stipite con le tacche. Si vede dove metteranno il letto piccolo.
    | Tre passi. Ha attraversato campi di battaglia più larghi.`);
  const r = await C.choose('Ione tiene la porta con una mano. Dentro fa caldo.', ['Fare un passo', '«Ho gli stivali sporchi.»', '«Un\'altra volta.»']); set('soglia', r);
  await D(C, [`| Un passo. Un altro. Al terzo il piede resta in aria sopra il gradino, e non scende.
    | Se entra, poi dovrà uscire. L'ha già fatto una volta, a sei anni.
    ilaria n| ...Il gradino. Scricchiola. L'ha detto lui.
    ione n| Non si rompe.
    ilaria c| Lo so.`,
    `ione n| Il pavimento è terra.
    ilaria n| È terra pulita.
    | Ione guarda il pavimento, poi gli stivali, poi lei. Non insiste. È una cosa che farà anche dopo, quando avrà una figlia che non vuole mettersi il cappotto.`,
    `ione n| Quando?
    ilaria n| Quando avete aggiustato lo spiffero.
    aren f| Allora presto!
    | Lo dice sempre. Lo ha detto dieci volte, su dieci.`][r]);
  await D(C, `ione n| Aspetti lì. Non si muova.
    | Rientra, rovista, torna con una tazza. È l'unica che hanno. Ha una scheggia sul bordo.
    ione f| Se non viene lei dalla casa, la casa viene da lei.
    | Tè. È troppo dolce. Lo beve in piedi, sulla neve, a un metro dalla porta. Lo beve fino in fondo.
    holt n| Buono?
    ilaria t| Terribile.
    | Ha ancora la tazza in mano quando se ne va. Se ne accorge al bosco. Tornano indietro a riportarla.`);
}

// ---------------------------------------------------------------- Sere libere
const S_ = {
  async holt(C) {
    await D(C, `| Il corpo di guardia. Holt mescola una pentola che nessuno ha il coraggio di guardare.
      holt n| Rapa, orzo, e il segreto.
      ilaria n| Il segreto è una crosta di formaggio. La lascia dentro dal lunedì.
      holt s| Questo non l'ho mai detto a nessuno!
      ilaria f| Me lo dice ogni volta. Di solito verso i trent'anni.
      | Lui ci pensa su. Mescola.
      holt n| Senta. In quell'altro... all'inizio. Quando è arrivata qui. Chi c'era di guardia?`);
    const r = await C.choose('Il mestolo si è fermato.', ['«Lei.»', '«Uno che non sapeva cosa dire.»']);
    await D(C, [`holt n| Io. E cosa ho fatto?\nilaria n| Mi ha dato una zuppa. Poi un'altra, per chi non c'era.\nholt t| ...`, `holt n| Un imbecille.\nilaria n| No. Non lo sapeva, e allora ha riempito un piatto. Non ho mai trovato di meglio, e ho avuto tempo di cercare.\nholt t| ...Aveva la benda sull'occhio?\nilaria f| Non ancora.`][r]);
    await D(C, `| Il sergente si volta a cercare il sale, che è davanti a lui. Lo cerca a lungo.
      holt n| Quindi è per quello, il secondo piatto.
      ilaria n| È un'abitudine.
      holt n| Stasera no. Stasera ce l'ha di fronte uno che lo mangia.
      | Mangiano. Il secondo piatto torna in cucina vuoto. È la prima volta da un tempo che non si può scrivere.`); ricordo(C, 'gavetta'); C.give('zuppaH', 2); C.give('bottoneH'); legame(C, 'portaefinestra');
  },
  async nives(C) {
    await D(C, `| L'infermeria. Nives arrotola bende. Le arrotola tutte uguali, e poi rifà quelle che non sono abbastanza uguali.
      nives n| Polso.
      ilaria n| Sto bene.
      nives n| Non le ho chiesto un'opinione. Polso.
      | Due dita, un minuto intero. Fuori nevica.
      nives s| Quarantotto. Lei ha il cuore di una che dorme. O di una statua. Quanti anni ha, capitana?
      ilaria n| Trentaquattro.
      nives n| L'ha detto anche tre anni fa.`);
    const r = await C.choose('Nives non le lascia il polso.', ['«Mi tengo in forma.»', '«E lei, perché cura la gente?»']);
    await D(C, [`nives g| Con cosa? Con le rape di Holt?\n| Poi però smette di scherzare, tutto insieme.\nnives n| Va bene. Non me lo dica. Ma quando decide di dirlo a qualcuno, io ho le mani ferme.`,
      `nives n| Avevo sette anni. Aren è caduto dal muro del forte. Il medico era ubriaco. Ho preso due cucchiai e una benda e gliel'ho steccato io.\nilaria n| È rimasto storto.\nnives a| È rimasto ATTACCATO, capitana!`][r]);
    await D(C, `nives n| Sa cosa mi fa rabbia? Che da quando c'è quella casa non ho niente da fare. Nessuna ferita. Vado lì, mangio, torno. Potrei perfino abituarmi.
      ilaria c| Si abitui.
      nives s| È un ordine?
      ilaria t| È un consiglio. Finché dura, si abitui più che può.
      | In un altro mondo, in quasi tutti gli altri, questa ragazza non le stringerà mai la mano. Ha ragione lei, in tutti.
      nives n| Capitana? Ha le dita fredde.
      ilaria n| Lo so.
      | Nives gliele chiude fra le sue, come fa con i soldati, senza pensarci. Continua a parlare di bende.`); ricordo(C, 'cucchiai'); C.give('sale', 4); legame(C, 'visitamedica');
  },
  async aren(C) {
    await D(C, `| Il campo di allenamento, sotto la neve. Aren è venuto a piedi da Ponteluce. Dice che passava di qui.
      aren n| Le lezioni valgono ancora, vero? Anche se adesso ho una casa?
      ilaria n| La casa ti ha già fatto mettere su pancia. In guardia.
      | Lui attacca. Lei para. Lui ride. Quando ride scopre il fianco, e lei ogni volta glielo tocca con il piatto della lama, piano, come si bussa a una porta.
      ilaria n| Piede.
      aren n| L'ho spostato!
      ilaria n| L'altro.
      aren g| Ah. Ne ho due. Mi confondo.`);
    C.pose('aren', 'sit'); const r = await C.choose('Aren si siede nella neve, senza fiato. «Lei da chi ha imparato?»', ['«Da uno che cadeva sempre.»', '«Da sola.»', '«Sei tu che imparerai da me.»']);
    await D(C, [`aren n| E perché cadeva?\nilaria n| Metteva il piede sinistro un dito troppo avanti.\naren r| Allora era un cretino come me!\nilaria f| ...Preciso.`, `aren t| Dev'essere stato brutto.\nilaria n| Ci si abitua.\naren n| No. Non credo. Credo che ci si metta uno sopra, come con i buchi nei muri.`, `aren s| Be'... sì. È quello che stiamo facendo.\nilaria c| Sì. Scusa. Mi era venuto al contrario.`][r]);
    await D(C, `aren n| Capitana, posso chiederle una cosa? Lei che sa tutto. Come si fa a fare il padre?
      | La spada le scivola di mano. Finisce nella neve senza rumore.
      ilaria s| ...Perché?
      aren n| Così! Non subito! Un giorno. È che non ne ho mai visto uno da vicino. Ho paura di sbagliare.
      | Lei raccoglie la spada. La pulisce. La pulisce ancora.
      ilaria n| Si aggiustano gli spifferi. Si mette la sciarpa a qualcun altro, quando fa freddo, e si dice che è per farla riposare. Si sbaglia il nome delle stelle. Si torna per cena.
      aren n| Tutto qui?
      ilaria t| È moltissimo, Aren.
      | Lui annuisce, serio, come quando prende appunti.
      @pose aren -
      | Poi si alza, e il piede sinistro è al posto giusto.`); ricordo(C, 'piede'); C.give('spillaF');
  },
  async lina(C) {
    await D(C, `| Ponteluce, il muretto del pozzo. Lina sta disegnando quadratini. Pico li colora con una rapa.
      bimba n| È per contare i giorni. Quando finiscono è primavera.
      ilaria n| Anch'io ne ho uno così.
      bimba s| Davvero? E quanti te ne mancano?
      ilaria n| Pochi.
      bimbo n| Beata te!
      | Pico ha sei denti e un cappello del padre. Vuole fare il soldato, il fornaio, oppure il ponte.`);
    const r = await C.choose('Lina le tende il gesso. «Vuoi fare tu quello di oggi?»', ['Disegnarlo dritto', 'Disegnarlo storto']);
    await D(C, [`bimba n| È troppo perfetto. Sembra una finestra.\n| Ci pensa, e ci disegna dentro una faccia che guarda fuori.\nbimba f| Ecco. Adesso c'è qualcuno.`, `bimba r| È storto come il ponte!\nbimbo f| È il più bello!\n| Era da molto che nessuno le diceva una cosa simile.`][r]);
    await D(C, `ilaria n| E se finiscono, e non è primavera?
      bimba n| Se finiscono i giorni, ne disegno un altro.
      ilaria n| Non funziona così.
      bimba n| Hai provato?
      | Novantanove volte. Ha provato ogni cosa. Questa no. Non le era venuto in mente che si potesse aggiungere.
      ilaria t| ...No.
      bimba n| Tieni. È quello corto, ma scrive.`); ricordo(C, 'gesso'); C.give('pozione5', 3);
  },
  async venn(C) {
    await D(C, `| Casa Venn, all'ora di cena. È venuta a controllare lo steccato. Lo steccato è ancora rotto.
      tommaso n| Domani! Domani lo aggiusto! Ma lei si sieda!
      agata n| Non accetta mai. Guarda che divisa. Quella si stira da sola.
      ilaria n| ...Mi siedo.
      @pose ilaria sit
      | Tommaso taglia il pane. Lo taglia storto: da una parte una fetta da gigante, dall'altra un'ostia. Agata gli prende il coltello e raddrizza.
      tommaso r| Dodici anni! Dodici anni che mi corregge il pane!
      agata r| E dodici anni che lo tagli come un ponte!
      | Ridono. Tutti e due insieme, con la bocca piena.
      | Li dice ogni sera, prima di dormire. Tommaso Venn, Agata Venn. Ha detto quei nomi migliaia di volte, e non sapeva che ridono allo stesso modo.`);
    const r = await C.choose('Agata le ha messo davanti la fetta da gigante.', ['Chiedere com\'è cominciata', 'Mangiare, e ascoltare']);
    await D(C, [`agata n| È venuto ad aggiustarmi una sedia. È tornato per sette settimane di fila. Era sempre la stessa sedia.\ntommaso f| La rompevo quando uscivo.`, `| Parlano dello steccato, della suocera, di una capra che forse è malata o forse è solo antipatica. È la conversazione meno importante che abbia mai sentito. Vorrebbe che non finisse.`][r]);
    await D(C, `agata n| Torni quando vuole. Il giovedì c'è la zuppa di farro.
      ilaria n| Giovedì.
      agata n| Anche gli altri. Ma il giovedì di più.
      | Fuori, al buio, la capitana aggiusta lo steccato. Ci mette due ore. Non ha mai aggiustato niente nemmeno lei.`); ricordo(C, 'venn'); C.give('pozione5', 2); C.gold(600);
  },
  async celeste(C) {
    await D(C, `| La casa di Celeste ha una sola finestra, e lei ci sta seduta davanti con gli occhi bendati.
      celeste n| Novantanove. E tu?
      ilaria s| ...Novantanove.
      celeste f| Bene. Allora non ho sbagliato. Siediti, cara. Il tè è per due da stamattina.
      | Restano zitte a lungo. È un silenzio comodo. Di tutte le persone del mondo, questa è l'unica a cui non deve spiegare niente.
      ilaria n| Perché non me l'ha mai detto?
      celeste n| Te lo dico ogni volta che vieni. È la terza. Le altre novantasei non sei venuta.`);
    const r = await C.choose('Celeste le cerca la mano sul tavolo, e la trova al primo colpo.', ['«Lei come fa a sopportarlo?»', '«Come va a finire?»']);
    await D(C, [`celeste n| Lavoro a maglia. E ogni mattina, anche se so chi passa, dico buongiorno come se non lo sapessi.\nceleste t| Tu invece hai smesso di salutare. Li conti e basta. È diverso.`, `celeste n| Oh, quello lo sappiamo tutte e due. Ma io ho smesso di guardare la fine. Mi piacciono i pezzi in mezzo. Oggi il fornaio ha starnutito nella farina.\nceleste f| Non era mai successo.`][r]);
    await D(C, `celeste n| Quella porta bianca, in cima. Quante volte ci sei arrivata?
      ilaria n| Quattro.
      celeste n| E bussi sempre da sola.
      ilaria a| Con chi dovrei bussare? Muoiono tutti!
      celeste n| Non ho detto che sia facile. Ho detto che bussi da sola.
      | La vecchia si slaccia dal collo un medaglione di ferro, pieno di tacche. Le fa passare il pollice sull'ultima.
      celeste t| Questa sei tu. Quella dopo, chissà.`); ricordo(C, 'tacca'); C.give('tisana4', 4);
  },
  async brando(C) {
    await D(C, `| La locanda del Ponte Storto, dopo la chiusura. In cucina c'è un uomo grande che litiga con una cipolla.
      brando n| È chiuso. Ah, è lei. È chiuso lo stesso. Si sieda.
      | Gualtiero gli ha dato la cucina. Aren gli ha dato una sedia fissa a cena. Per la prima volta in vita sua, Brando Tarsk ha un indirizzo.
      brando n| I creditori non sanno dove cercarmi. Nessuno guarda mai in una cucina onesta.
      ilaria n| Cosa fa, da uno a cui la vita va finalmente bene?
      brando n| Sto attento. Mi aspetto il colpo.
      | Assaggia. Batte il mestolo sul bordo della pentola: ton, ton, ton.
      brando f| Tre colpi. Vuol dire che è buona. Era di mia madre. Se i colpi erano due, si mangiava pane.`);
    const r = await C.choose('Brando le mette davanti un coltello e un mucchio di cipolle.', ['Tagliare le cipolle', '«E se il colpo arriva?»']);
    await D(C, [`| Le taglia tutte uguali, veloci, una dietro l'altra.\nbrando s| Accidenti. Dove ha imparato?\nilaria n| Ho avuto molte sere.\nbrando n| E adesso piange.\nilaria t| Sono le cipolle.\nbrando n| Certo. Servono a quello.`, `brando n| Allora arriva mentre sto cucinando per qualcuno. Mi è già andata peggio.\n| Lo dice senza nessuna tristezza. Aggiunge il sale.`][r]);
    await D(C, `| Mangiano in piedi, dalla pentola. Fuori un soldato di ronda sente l'odore e si ferma. Brando apre la finestra e gli passa un piatto. Il soldato ha la giacca rossa.
      ilaria s| È di Kharsa.
      brando n| È magro. Viene tutte le sere. Dice che da lui, su, al nord, ne muoiono quaranta per notte. Di freddo. Non lo sapeva?
      | Lo sapeva. Sapeva il numero. Non sapeva che mangiasse la minestra tenendo il piatto con due mani.`); ricordo(C, 'minestra'); C.give('zuppaH'); C.give('grappa', 4);
  },
  async ione(C) {
    await D(C, `| La riva del fiume, verso sera. Ione stende i panni. Il vento glieli toglie, lei li rimette, e nessuno dei due sembra seccato.
      ione n| Capitana. È venuta per lo spiffero? Non l'ha ancora aggiustato.
      ilaria n| Passavo.
      ione f| Passano tutti di qui. È il bello di stare vicino a un ponte.
      | Mentre lavora canticchia. Sei note. Poi si ferma, torna indietro, e ricomincia.
      ione n| Ce l'ho in testa da quando mi sono svegliata. Non so da dove viene. Mi manca la fine.`);
    const r = await C.choose('La settima nota è un\'ottava più bassa. Si canta chiudendo gli occhi.', ['Tacere', '«Forse non ha una fine.»', 'Aiutarla a stendere']);
    await D(C, [`| Tacere è una cosa che sa fare molto bene. Conta i panni. Sono undici. Uno è una sciarpa rossa.\nione t| Lei la conosce, vero? Ha trattenuto il fiato nel punto giusto.\nilaria c| ...No.`, `ione n| Tutte le canzoni hanno una fine.\nilaria n| Alcune si cantano finché l'altro si addormenta.\n| Ione resta con una molletta in mano.\nione s| È una ninna nanna. Certo che è una ninna nanna. Come ho fatto a non capirlo?`, `| Lavorano una accanto all'altra. Le mani di Ione prendono, scuotono, stendono. Le sue le vanno dietro, sullo stesso tempo.\nione n| Chi le ha insegnato a stendere così? Dall'orlo?\nilaria n| Mia madre.\nione f| Aveva ragione. Si stira da sola.`][r]);
    await D(C, `ione n| Posso dirle una cosa sciocca? La treccia. Pende.
      ilaria n| Lo so. Da dietro non mi vedo.
      ione n| Se si siede gliela rifaccio. Ci metto un minuto.
      | Un minuto. Un sasso, la riva, il sole basso. Basterebbe sedersi.
      | Se si siede, poi non si alza più. E qualcuno deve pure stare in piedi.
      ilaria t| Un'altra volta.
      ione f| Quando vuole. Io sono qui.
      | Se ne va prima che la canzone ricominci. Dal ponte la sente lo stesso. Alla sesta nota, senza accorgersene, muove le labbra per fare la settima.`); ricordo(C, 'ninna'); C.give('mantelloB');
  },
};
// Chi si può andare a trovare: [nome sul calendario, prima tappa in cui è disponibile]
export const VISITE = { holt: ['Holt, al corpo di guardia', 1], nives: ['Nives, in infermeria', 1], aren: ['Aren, che «passava di qui»', 1], lina: ['Lina e Pico, al pozzo di Ponteluce', 1], venn: ['Tommaso e Agata, a cena', 4], celeste: ['Celeste, alla finestra', 4], brando: ['Brando, in cucina', 7], ione: ['Ione, sulla riva', 7] };
export const visita = async (C, id) => { await palco(C, 's_' + id); C.music({ holt: 'forte', nives: 'legame', aren: 'legame', lina: 'villaggio', venn: 'villaggio', celeste: 'consiglio', brando: 'rocca', ione: 'ninna' }[id]); await C.fade(0, 800); await S_[id](C); (S.flags.viste ||= {})[id] = 1; };

// ---------------------------------------------------------------- Giorno 60. La Casa del Debito
export async function debito(C) {
  await palco(C, 'debito'); C.music('cella'); await C.fade(0, 900);
  await D(C, `| Portoventa, la Casa del Debito. Qui chi non può pagare lavora finché non ha pagato anche il lavoro.
    nives n| Ripetiamo. Siamo entrate dalla porta di servizio, senza permesso, in una prigione della Lega. Per una ragazza che gioca a scacchi.
    ilaria n| È l'unica persona che mi abbia mai battuta.
    holt n| E ci serve una che vince?
    ilaria n| Ci serve una che fa domande. Io ormai so solo risposte.
    | Aveva undici anni quando è arrivata al forte con una scacchiera sotto il braccio. Quattro anni fa ha chiesto alla persona sbagliata chi vende il grano ai due eserciti.
    holt n| Il corridoio in mezzo ha la grata chiusa. La chiave la tengono nelle celle a est, appesa, così la vedono tutti. È cattiveria, questa.`);
  C.obj('Trova la chiave nelle celle a est e apri la grata nel corridoio centrale'); set('debito'); await C.fade(1, 400); C.goto('cellaI', 18.5, 25, 'up'); C.save(); await C.fade(0, 400);
}
export async function chiave(C) { set('chiave'); await D(C, `| Un gancio, una chiave, e sotto un cartello: «Guardare: una corona.»\nholt n| L'ho guardata due volte. Me ne sono andato senza pagare.\nnives g| Sergente. Che vita spericolata.`); C.sfx('chest'); C.obj('Apri la grata nel corridoio centrale'); }
export async function grata(C) {
  if (!F('chiave')) return D(C, `| La grata è chiusa. Dall'altra parte qualcuno sta muovendo un pezzo di mollica su un pavimento freddo.\nilaria n| La chiave è nelle celle a est.`);
  C.sfx('door'); C.swap('grata', 'grata1'); set('grataI'); await D(C, `| La serratura gira a vuoto due volte, poi cede.\n| In fondo, senza alzarsi, una voce.\nottavia n| Il passo di sinistra è più pesante. Sergente, il ginocchio va peggio.`); C.obj('Raggiungi Ottavia, in fondo al corridoio');
}
export async function scacchi(C) {
  await palco(C, 'scacchi'); C.music('consiglio'); await C.fade(0, 700);
  await D(C, `| Una stanza con una coperta e una scacchiera. I pezzi sono di mollica. La regina ha un morso.
    ottavia n| Capitana. Ci ha messo quattro anni.
    ilaria n| Di solito non vengo.
    ottavia s| ...È una frase interessante. La tengo da parte.
    holt n| Signorina Rell, avremmo un po' fretta.
    ottavia n| Allora in fretta. Si sieda. Se vince lei, vengo e non faccio domande. Se vinco io, vengo lo stesso, ma le faccio.
    nives n| E dov'è la differenza?
    ottavia f| Oh, è enorme.`);
  const w = await C.duel('scacchiI'); set('scacchi', w === 'win' ? 1 : 0); await palco(C, 'scacchi'); C.music('consiglio'); await C.fade(0, 400);
  await D(C, w === 'win' ? `ottavia n| Matto. Lei gioca come chi ha già visto la partita.
    ilaria n| Avevi promesso di non fare domande.
    ottavia n| Infatti questa è un'osservazione.` : `ottavia n| Matto. Ha lasciato la torre scoperta alla nona mossa. Lo faceva anche quando avevo undici anni.
    ilaria n| Volevo vedere se me lo dicevi.
    ottavia g| Glielo sto dicendo. Adesso la domanda.`);
  await D(C, `| Ottavia mette in fila i pezzi caduti, uno accanto all'altro, con molta attenzione. Lo faceva anche da bambina.
    ottavia t| «Come si vince senza perdere nessuno?» Glielo chiesi il primo giorno. Lei disse: «Non si può. Ma continua a chiedermelo.»
    ottavia n| Ho continuato. Per quattro anni, qui dentro, tutte le sere. Allora?`);
  const r = await scegli(C, 'Ottavia aspetta. È brava ad aspettare, adesso.', [['«Non si può.»', null], ['«Dimmelo tu.»', null], ['«Se finiscono i giorni, se ne disegna un altro.»', 'gesso']]); set('domanda', r);
  await D(C, [`ottavia n| Ha esitato.\nilaria n| No.\nottavia f| Mezzo secondo. La prima volta non aveva esitato affatto. Vuol dire che stiamo migliorando.`,
    `ottavia s| Io?\nilaria n| Io ho finito le idee. Ne ho avute novantotto.\n| Ottavia apre la bocca, la chiude. Poi si infila la regina in tasca.\nottavia d| Mi serve una mappa. Una vera. E qualcosa da mangiare che non sia un alfiere.`,
    `ottavia s| Questa non è sua.\nilaria n| È di una stratega di sei anni e tre quarti.\nottavia c| Aggiungere una casella alla scacchiera. Non è una mossa valida.\nottavia f| ...È bellissima. Me la presti.`][r]);
  await D(C, `@emote holt !
    holt n| Passi. Tanti. E uno che conta mentre cammina.
    @arriva gabelliere 18.5 10.4 up ; arriva carceriere 17 10.8 up g1 ; arriva carceriere 20 10.8 up g2
    gabelliere f| Signora Rell! Riceve visite? Le visite sono tre corone. Di notte, sei. Armate, dodici.
    ottavia n| Esattore Cardo. Mi mancherà.
    gabelliere a| Lei non va da nessuna parte! Lei deve ancora pagare la candela!
    ilaria n| Quant'è la candela?
    gabelliere n| Quattro corone. E otto di mora.
    | Ilaria posa dodici corone sulla scacchiera, una per una.
    ilaria n| Saldato.
    gabelliere s| ...Ma. Ma io ho portato le guardie.
    holt f| Be', sarebbe un peccato sprecarle.`);
  recluta('ottavia', 'veste2', 'sigFuoco'); C.W.followers(); C.sfx('join'); ui.toast('<b>Ottavia Rell</b> si unisce a te'); C.heal(); await C.battle('cardoI');
  await palco(C, 'scacchi2'); C.music('consiglio'); await C.fade(0, 500);
  await D(C, `gabelliere t| Io eseguivo... L'ordine per la Rell aveva un sigillo strano. Una piuma. Non l'ho mai vista, quella piuma, in nessun registro.
    ottavia n| Vede? Chiedere serve sempre a qualcosa. Di solito a finire qui.
    | Fuori nevica sul canale. Ottavia si ferma in mezzo alla strada con la faccia per aria. Resta così finché Nives non le mette una coperta addosso.
    ottavia n| Mi racconti tutto, capitana. Dall'inizio. Anche le parti che non mi crederò.
    ilaria n| È lunga.
    ottavia f| Ho appena finito di avere tempo. Ma ne faccio dell'altro.`); C.give('regina'); legame(C, 'allieva');
  set('ottaviaI');
}

// ---------------------------------------------------------------- Giorno 30. Il valico
export async function salita(C) {
  await palco(C, 'salita'); C.music('varco'); await C.fade(0, 900);
  await D(C, `| Valico di Brina. Il vento qui ha un'opinione su tutto.
    ottavia n| Riassumo. Kharsa vuole gli ecoliti perché gela. Valmora li vuole perché li ha già venduti. La strada più corta, per tutti e due, passa da Ponteluce.
    ilaria n| Fra trenta giorni il passo si apre.
    ottavia n| E se Kharsa non si muove, Valmora non ha una scusa. Dunque basta fermarne uno.
    nives n| «Basta».
    holt n| Io so fermarne quattro o cinque. Dopo mi fa male la spalla.
    ilaria n| In cima c'è il tribuno Sarn. È un uomo giusto.
    ottavia n| E allora?
    ilaria c| È la cosa peggiore. Con i giusti non funziona niente.`); set('salita'); C.obj('Sali in cima al valico e parla con il tribuno Sarn'); await C.fade(1, 400); C.goto('valicoI', 22, 33, 'up'); C.save(); await C.fade(0, 400);
}
export async function sarn(C) {
  await palco(C, 'sarn'); C.music('consiglio'); await C.fade(0, 700);
  await D(C, `| In cima, un tavolo da campo nella neve. Un uomo in rosso sta scrivendo numeri. Accanto a lui un tenente biondo cerca di tenere ferme le carte.
    tribuno n| Capitana Vesk. Quella che chiede per favore.
    kasimir n| Il capitano Dravec ne parla ancora, signore. Con turbamento.
    ilaria n| Tribuno. Le chiedo tre mesi.
    tribuno n| Quaranta persone a notte. Moltiplichi lei.
    ottavia c| Tremilaseicento.
    tribuno n| Tremilaseicento. Io so i loro numeri. Lei sa i nomi dei suoi quarantuno, scommetto. Mi dica perché i suoi pesano di più.
    | Non è una domanda cattiva. Se la fa anche lei, ogni sera, dopo il quarantunesimo.`);
  const r = await scegli(C, 'Sarn posa la penna. Ti sta davvero ascoltando.', [['Usare quello che sai di suo figlio', null], ['«Non pesano di più. Ma sono i miei.»', null], ['«Un suo soldato mangia la minestra ogni sera, giù al ponte.»', 'minestra'], ['«Venga a cena giovedì.»', 'venn']]); set('sarn', r);
  if (r === 0) await D(C, `| Lo sa da un altro mondo. Glielo aveva detto lui, ubriaco, alla fine di tutto. Se l'è tenuto da parte come ci si tiene un coltello.
    ilaria n| Marek.
    | Il vento smette. O forse smettono loro di sentirlo.
    tribuno s| Cosa ha detto?
    ilaria n| Marek. Metteva le castagne nelle tasche. Le sue. Lei le trovava in parata.
    tribuno n| Io non ho figli.
    ilaria c| No. Non più.
    | L'uomo si porta una mano alla tasca. La fruga. È vuota. Continua a frugare. Gli tremano le dita, e non sa perché, e questa è la cosa più crudele che lei abbia fatto in novantanove mondi. Compreso il fuoco.
    kasimir a| Signora! Qualunque cosa sia, basta!
    tribuno t| ...Lasciala stare, Vohl. Ritirate la prima linea. Io... ho bisogno di qualche giorno. Devo cercare una cosa.
    holt c| Capitana. Questa non l'ho sentita. Va bene? Io non ero qui.
    ilaria t| Va bene, sergente.`);
  if (r === 1) await D(C, `tribuno n| Ecco. Questa è la prima risposta onesta che sento da ottobre.
    | Si alza. Si aggiusta i guanti, un dito alla volta.
    tribuno n| Anche i miei sono i miei. Tenente, si rimetta l'elmo.
    kasimir t| Signore... non c'è un altro modo?
    tribuno n| Se c'è, me lo dica. La ascolto. Ho ancora un minuto.
    | Il minuto passa. Lo lasciano passare tutti, fino in fondo.`);
  if (r === 2) await D(C, `tribuno s| Quale soldato?
    ilaria n| Magro. Tiene il piatto con due mani. Dice che da lui ne muoiono quaranta a notte.
    | Sarn guarda il tenente. Il tenente guarda molto interessato una montagna.
    kasimir n| Il soldato Ivo, signore. Io non... Be'. Sì. Ci sono andato anch'io. Due volte.
    tribuno n| Ed era buona?
    kasimir f| Molto, signore.
    ilaria n| A Ponteluce ci sono sei forni e un mulino. Mandi giù chi ha freddo. Senza lance. A turno.
    tribuno t| ...È un'idea da cuoco, non da soldato.
    ilaria f| Infatti non è mia.
    | Resta in silenzio parecchio. Poi prende il foglio dei numeri, e per la prima volta ci scrive accanto un nome. «Ivo.»`);
  if (r === 3) await D(C, `tribuno s| Prego?
    ilaria n| Giovedì. A casa di Tommaso e Agata Venn. C'è la zuppa di farro. Lui taglia il pane storto. Lei non sa chi sono, e io vorrei che lo sapesse. Poi, se vuole ancora il ponte, me lo chieda.
    ottavia n| Capitana. È una mossa?
    ilaria n| No.
    | Il tribuno della Terza Lancia guarda la capitana, a lungo, cercando il trucco. Non lo trova. È questo a spaventarlo.
    tribuno t| ...Mia moglie faceva la zuppa di farro.
    kasimir n| Signore, giovedì sarebbe libero.
    tribuno n| Vohl.
    kasimir n| Dicevo per dire, signore.`);
  if (r === 1) { C.heal(); const w = await C.duel('sarnI'); set('sarnGuerra', w === 'win' ? 1 : 0); await palco(C, 'sarn'); C.music('consiglio'); await C.fade(0, 500); await D(C, w === 'win' ? `tribuno n| Basta così. Suonate la ritirata. Quanti?\nkasimir n| Feriti, signore. Solo feriti. Loro... si fermavano.\ntribuno t| L'ho visto. Continuo a pensarci.` : `tribuno n| Fermi. Basta. Hanno smesso di avanzare, e non perché non potevano.\nnives a| Ho dodici feriti! Sei sono vostri! Qualcuno mi regga questa benda!\n| Il tribuno Sarn si toglie i guanti e regge la benda.`); }
  await D(C, `| E per un momento, sul Valico di Brina, sembra quasi che possa bastare.
    @shake .8 ; sfx quake ; emote kasimir !
    kasimir s| Signore, la macchina! Si è accesa da sola!
    tribuno a| Non ho dato nessun ordine! Chi c'è là dentro?
    | Dietro le tende qualcosa di enorme si alza in piedi, sbuffando. Dove passa, la neve diventa acqua, e poi vapore. Il passo si sta aprendo. Trenta giorni prima.
    ottavia d| Qualcuno ha dato la stessa mappa a tutti e due. E adesso ha finito di aspettare.
    ilaria c| Un uomo con una maschera bianca. Ha fretta anche lui.
    holt n| Capitana, è una trebbiatrice arrabbiata. Dica dove devo stare.
    ilaria d| Davanti, sergente. Come sempre.`);
  C.heal(); await C.battle('mietitoreI'); await palco(C, 'sarn2'); C.music('triste'); await C.fade(0, 700);
  await D(C, `| La macchina è ferma. Il passo no. Dove c'erano tre metri di neve, c'è una strada bagnata, larga e comodissima.
    tribuno t| La capitale lo saprà entro domani. Se non li guido io, manderanno qualcun altro. E sarà uno che non sa contare.
    ilaria n| Quanto può darmi?
    tribuno n| ${['Una settimana. Poi non mi ricorderò più perché.', 'Dieci giorni. Li scriverò come malattia.', 'Tutto quello che posso. E faccio scendere i più malati, giù ai vostri forni. Senza lance.', 'Giovedì. E dieci giorni dopo giovedì.'][r]}
    ilaria n| Grazie.
    tribuno n| Non mi ringrazi. Quando ci rivedremo, avrò di nuovo l'elmo.
    @walk tribuno 24 5 45 ; walk kasimir 26 5 45
    ottavia n| Non è bastato fermarne uno.
    ilaria n| No. Non basta mai.
    ottavia c| Però è la prima volta che ci prova con noi. Vero? Questo cambia il calcolo.
    | La capitana guarda il passo aperto. Poi, senza sapere bene perché, si volta a contarli. Uno, due, tre. E lei quattro.`); set('valico');
}

// ================================================================ Capitolo 3. L'ultimo quadratino
export async function vigiliaI(C) {
  await palco(C, 'vigiliaI'); C.music('consiglio'); await C.fade(0, 900);
  await D(C, `| È rimasto un quadratino. Sulla scrivania c'è la mappa di Ponteluce, e sulla mappa c'è la regina di mollica.
    ottavia n| Arrivano domani. Kharsa da ovest, Valmora da est. Si incontrano sul ponte. Nessuno dei due vuole il paese: è solo in mezzo.
    ottavia n| Le famiglie vanno nella miniera, stanotte. Quarantuno persone, sette galline, un automa. Noi teniamo il ponte fino al tramonto. Poi il ghiaccio cede, i due eserciti restano uno di qua e uno di là, e si guardano.
    nives n| E noi?
    ottavia f| Noi siamo a cena. Ho rifatto i conti tre volte. Zero caduti.
    | Zero. La capitana guarda quel numero come si guarda una parola in una lingua che si parlava da piccoli.
    ilaria n| E Aren e Ione?
    ottavia n| Con gli altri, nella miniera. Per primi.
    ilaria n| Giura.
    ottavia n| Capitana, li accompagno io alla porta. Con le mie mani.
    holt n| ${quanti() >= 5 ? 'È un buon piano. Sa di minestra. Gli altri suoi sapevano di ferro.' : 'È un buon piano. Speriamo che lo sappia anche lui.'}`);
  const r = await C.choose('Holt resta indietro, quando le altre sono uscite.', ['«Ha paura, sergente?»', '«Domani resti alla miniera. È un ordine.»', '«Grazie della zuppa.»']); set('holtVigilia', r);
  await D(C, [`holt n| Ho sempre paura. È per quello che faccio la guardia.\nholt n| Uno coraggioso si addormenterebbe.`, `holt n| No.\nilaria s| Come, no?\nholt n| No, capitana. In trent'anni non l'ho mai detto. Volevo sentire com'era.\nholt f| È bello. Dovrebbe provarlo.`, `holt n| Quale? Quella di ieri o quella... dell'inizio?\nilaria t| Tutte e due.\n| Lui si tocca la benda. Tira su con il naso. Dà la colpa alla rapa.`][r]);
  await D(C, `holt n| Senta. Se va male. Quando ricomincia, e io sono di guardia, e lei arriva.
    ilaria n| Io non arrivo più. Sono già qui.
    holt n| Ah. Giusto. Allora passi a salutare. Si inventi una scusa.
    | Prende il gesso e disegna, dopo l'ultimo quadratino, un altro quadratino. È bruttissimo.
    holt n| Buonanotte, capitana.`);
}
export async function zero(C) {
  await palco(C, 'zero'); C.music('guerra'); await C.fade(0, 1000);
  await D(C, `| Ponteluce, giorno zero. Le case sono vuote. Qualcuno ha lasciato accesa una lanterna alla finestra, per abitudine.
    ottavia n| Quaranta nella miniera. E uno per la strada, che si è fermato a chiudere la chiusa.
    piero n| Il perno! L'ho cambiato! Adesso tiene!
    ilaria f| Vada, Piero. Di corsa.
    piero f| Alla mia età si va e basta.
    @sparisci piero
    holt n| Quarantuno. Ci sono tutti.
    | Quarantuno nomi, e sono tutti dentro una montagna, al caldo, a litigare per una coperta. Per un attimo non sa cosa farsene, delle mani.
    ottavia d| Tamburi. Da ovest. E da est.
    ilaria d| Forte Falco! Sul ponte! Di qui non passa nessuno fino al tramonto!`);
  C.heal(); let w; do { w = await C.duel('ultimoI'); if (w === 'lose') { await palco(C, 'zero2'); await C.fade(0, 200); await D(C, `holt n| In piedi! Ho visto di peggio! Non ricordo quando, ma ho visto di peggio!`); C.heal(); } } while (w === 'lose');
  await palco(C, 'zero2'); C.music('guerra'); await C.fade(0, 500);
  await D(C, `| La prima ondata si rompe. Sul ghiaccio restano scudi rossi e scudi verdi, mescolati. Nessuno di Forte Falco è a terra.
    ottavia n| Manca un'ora al tramonto. Tiene. Capitana, tiene!
    nives s| Eccone altri!`); C.heal(); await C.battle('ponteI1');
  await palco(C, 'zero2'); C.music('guerra'); await C.fade(0, 400);
  await D(C, `holt n| Mezz'ora. Io da giovane una mezz'ora la passavo a cercare gli stivali.
    @walk soldatessa 27 17 110 ; emote soldatessa !
    soldatessa s| Capitana! Alla miniera hanno fatto l'appello. Manca il bambino. Manca Pico!
    ottavia c| ...No. Erano quarantuno. Li ho contati.
    soldatessa t| Si è nascosto nel mulino. Voleva fare il soldato.
    | E allora lei lo sa. Lo sa prima che Petra apra di nuovo la bocca. È come sentire il gradino prima di metterci il piede.
    soldatessa t| Solvane è uscito a prenderlo. E la ragazza gli è andata dietro.`);
  C.music('triste'); await D(C, `ilaria c| Certo.
    nives a| Quell'IDIOTA!
    ilaria c| Certo che è uscito.
    | Undici volte. L'ha salvata undici volte, quella casa. Ha cambiato i valichi, i tribuni, i giorni. E ogni volta c'era un gatto, un vecchio, una sedia, un bambino. Qualcuno da andare a prendere.
    | Lui torna indietro. Finché ha un posto dove tornare, lui torna.
    ottavia d| Al mulino! Sono ancora in tempo! Sergente, il ponte!
    holt n| Il ponte ce l'ho io.
    ilaria a| Da solo no!
    holt n| Capitana. È largo tre passi. Io sono largo due.`);
  await D(C, `${ric('gavetta') ? '| Le mette in mano qualcosa di tiepido. È la gavetta. Dentro ce n\'è ancora metà.\n holt f| Quella è per chi arriva. Me la tenga in caldo.' : '| Si sistema la benda sull\'occhio, come per andare a una cerimonia.\n holt f| Vada a prenderli. Io faccio la guardia. È l\'unica cosa che so fare, e la so fare benissimo.'}
    | Non c'è tempo per dire niente. Allora lei fa una cosa che non ha mai fatto. Gli fa il saluto per prima.`);
  set('holtResta'); S.party = S.party.filter(k => k !== 'holt'); C.W.followers(); C.heal(); await C.battle('ponteI2'); await fineI(C);
}
async function fineI(C) {
  await palco(C, 'mulino'); C.music(null); await C.fade(0, 1800);
  await D(C, `| Davanti al mulino la neve è quasi intatta. Ci sono delle impronte piccole che vanno verso la miniera, di corsa. Il bambino è salvo.
    | Ci sono anche altre impronte. Quelle non vanno da nessuna parte.
    | Sono seduti sul gradino di casa loro, uno accanto all'altra. Hanno le spalle vicine e la testa di lei appoggiata su di lui. Sembrano solo molto stanchi.
    nives c| No. No, no, no. Aren. Fammi vedere. Fammi...
    | Nives apre la borsa. Tira fuori le bende. Le mette in ordine sulla neve, tutte uguali. Poi si ferma, con le mani ferme.
    ottavia t| Erano zero. Avevo fatto i conti. Erano zero.
    | La sciarpa è finita per terra. Ilaria la raccoglie. La scuote dalla neve. Gliela rimette al collo. Due giri.
    ilaria c| ...Fa freddo.
    | Il ponte, dietro di loro, è silenzioso. Nessuno è passato di lì. Nessuno. Fino al tramonto.`);
  C.sfx('bell'); C.post('wave', .5); await C.wait(900); C.post('wave', 0); await D(C, `| Poi, in fondo alla strada bianca, qualcuno cammina senza lasciare impronte.`);
  C.spawn('campanaro', 37.6, 15.6, 'up'); C.music('campanaro'); await C.cam(37.6, 12.4, 1100); await C.walk('campanaro', 37.6, 14.4, 34);
  await D(C, `campanaro c| Capitana Vesk. Anche questa volta.
    ilaria d| Anche questa volta.
    nives s| Chi è? Capitana, CHI È?
    | L'uomo con la maschera non guarda loro. Guarda i due sul gradino. Li guarda come si guarda una finestra illuminata dalla strada.
    campanaro c| Tre mesi. Pochi. Ma il camino tirava bene.
    ilaria a| Non parli del camino.
    campanaro c| La suono, e domani saranno vivi. Tutti. Anche il vostro sergente. Perché volete impedirmelo?
    ottavia t| Vivi e senza sapere niente. Non è la stessa cosa.
    campanaro c| No. Ma respirano.`);
  const r = await scegli(C, 'La corda della campana non si vede. Ma lui ha già la mano chiusa.', [['«Perché l\'ultima volta che l\'ha suonata, qualcuno è rimasto indietro.»', null], ['Sfoderare la spada', null], ['Finire la canzone', 'ninna'], ['Guardargli i piedi', 'piede']]); set('campanaroI', r);
  await D(C, [`campanaro c| Nessuno resta indietro. Li conto.\nilaria t| Conta male.\n| Per un attimo la maschera si piega di lato, come fa chi crede di aver sentito chiamare da un'altra stanza. Poi il vento copre tutto.`,
    `campanaro c| Lo fate sempre. È quasi una cortesia.\nilaria d| In guardia.`,
    `| Sei note. Le canta piano, senza voce. Poi la settima, un'ottava più bassa, chiudendo gli occhi.\n| La mano dell'uomo si apre.\ncampanaro s| ...Dove l'avete sentita?\nilaria t| Me la cantavano. In una casa con uno spiffero.\n| Non dice altro. Potrebbe chiederglielo. Basterebbe una domanda, una sola. Lui trema, da capo a piedi. E poi non la fa. Non la fa mai.\ncampanaro c| ...Non ha importanza. Fra poco lo dimenticheranno tutti.`,
    `| Il sinistro. Un dito troppo avanti.\n| Se n'era accorta già altre volte. Ogni volta ha deciso di non averlo visto. Ci sono cose che, se le guardi, poi devi portarle.\nilaria c| ...Lei sta in guardia male.\ncampanaro c| Me l'hanno detto.\nilaria t| Chi?\n| L'uomo ci pensa. Ci pensa davvero.\ncampanaro c| Non me lo ricordo.`][r]);
  await D(C, `nives d| Non ho capito niente. Ma se lui è il motivo, io sono arrabbiata a sufficienza.
    ottavia d| Tre contro uno. Non è leale. Meno male.`); C.heal(); await C.battle('campanaroI');
  await palco(C, 'mulino2'); C.music('campanaro'); await C.fade(0, 400);
  await D(C, `| L'uomo è in ginocchio nella neve. La maschera ha una crepa nuova sulla guancia. Ilaria ha la spada alla sua gola, e una domanda sola, e il fiato corto.
    ilaria d| Mi chieda come mi chiamo.
    campanaro c| Vesk.
    ilaria a| Il NOME. In novantanove volte non me l'ha mai chiesto! Me lo chieda!
    | L'uomo alza la testa.
    campanaro c| ...Come vi...
    @sfx bell ; flash ; shake 1
    | La campana non aspetta che lui finisca. Suona da sola, come sempre, quando il filo è già teso.
    ilaria t| Ilaria! Mi chiamo ILARIA!
    @sfx bell ; onda 1.2
    | Lo grida. Lo grida due volte. In mezzo a un rintocco non si sente niente. Lui muove le labbra: scusi, non ho capito.`);
  C.post('wave', 2.2); await D(C, `| La neve comincia a salire.
    nives s| Capitana? Io... cosa stavo...
    | Nives la guarda. Ha ancora la sua mano nella mano, come con i soldati, senza pensarci. Poi la mano è quella di una ragazzina. Poi non c'è.
    ottavia c| Capitana. Presto. «Come si vince senza perdere nessuno?» Ho capito cosa sbagliavo! Non bastiamo in quattro! Bisogna essere...
    | L'ultima parola resta lì, a metà, sul bordo del mondo.`);
  C.sfx('bell'); C.flash(); await C.fade(1, 2200); C.post('wave', 0); C.music(null); set('zero'); await C.racconto('cap3'); await cento(C);
}

// ================================================================ Epilogo. Cento
async function cento(C) {
  S.party = ['ilaria']; for (const k of ['holt', 'nives', 'ottavia']) delete S.roster[k]; set('cento'); S.foes = {}; C.heal(); await palco(C, 'cento'); C.music('speranza'); await C.fade(0, 1600);
  await D(C, `| Primavera. Un merlo. Una strada che conosce, senza la neve sopra.
    | È in piedi in mezzo al prato, con la spada in mano e la divisa bagnata di un inverno che non c'è mai stato.
    | In tasca ha un pezzo di gesso${ric('gesso') ? ', quello corto' : ''}. Nell'altra, una gavetta. È ancora tiepida.
    ilaria c| ...Tommaso Venn. Agata Venn.
    | Li dice tutti. Ci mette quattro minuti. Alla fine il merlo c'è ancora.`); C.obj('Cammina verso il forte'); C.save();
}
export async function bambino(C) {
  await palco(C, 'bambino'); await C.fade(0, 700);
  await D(C, `| Sulla porta del fienile c'è ancora scritto VESK. Sotto, seduto per terra, c'è un bambino. Avrà quattro anni. Sta spiegando qualcosa a un sasso.
    arenB n| ...e poi si gira di qua. Hai capito?
    | Il sasso non risponde. Il bambino sospira. Ha molta pazienza.
    | Lo trova sempre qui. Più o meno questo giorno, più o meno questo sasso. Orfano, ogni volta. Non ha mai scoperto perché. Forse, dove manca qualcuno, il mondo ci mette un buco.
    ilaria n| Ciao.
    arenB n| Ciao. Lui è Bruno. Non parla.
    ilaria n| E tu?
    arenB n| Io sì. Io sono Aren.
    | Fa un po' fresco, all'ombra. Il bambino ha le mani rosse. Lei si scioglie dal collo una cosa vecchia, di lana, rammendata tante volte.
    ilaria n| Vieni qui.
    @walk ilaria 21 27.6 40
    | Un giro. Due giri. Tocca terra.
    arenB s| È lunga.
    ilaria n| Devi crescere.
    arenB n| È tua?
    ilaria t| Me l'ha prestata uno. Diceva che così si riposava.`);
  const r = await C.choose('Aren infila il naso nella lana. Poi la guarda, con tutta la testa all\'indietro.', ['«Attento a dove metti il piede sinistro.»', '«Hai fame?»', '«Vuoi vedere un posto dove fanno molto rumore?»']); set('primaScelta', r);
  await D(C, [`arenB n| Qual è il sinistro?\nilaria n| Quello che sbagli.\n| Lui se li guarda tutti e due, con sospetto.`, `arenB n| Sì.\n| Metà gavetta. La mangia tutta, tenendola con due mani. Poi batte il cucchiaio sul bordo. Tre volte. Così, per il rumore.\nilaria t| ...Vuol dire che è buona.`, `arenB s| Quanto rumore?\nilaria n| C'è un sergente che russa come una segheria.\narenB f| Posso portare Bruno?\nilaria n| Bruno è promosso caporale.`][r]);
  await D(C, `| Gli tende la mano. Lui la prende senza pensarci, come se fosse una cosa che si fa.
    | È la mano più piccola del mondo. L'ultima volta era lei, ad averla così.`);
  C.remove('arenB'); set('bambino'); C.obj('Accompagna Aren al forte'); await C.fade(1, 400); C.goto('primaI', 19, 26, 'up'); C.save(); await C.fade(0, 400);
}
export async function forte2(C) {
  await palco(C, 'cancello2'); await C.fade(0, 500);
  await D(C, `holtG n| Alto là! Chi va...
    @emote holtG !
    | Il sergente guarda la divisa, i gradi, la cicatrice. Poi guarda il bambino, la sciarpa e il sasso.
    holtG s| ...là.
    ilaria n| Capitana Ilaria Vesk. Prendo il comando di questo forte.
    holtG n| Ah. Non sapevo che... Certo. Signora.
    | Ha tutti e due gli occhi. Ha i capelli scuri. Ha trent'anni di guardie davanti a sé, e non ne sa niente.
    holtG n| Ci siamo già visti, capitana?
    ilaria t| No, sergente.
    ilaria n| Passavo a salutare.
    holtG n| ...Il piccolo ha mangiato? C'è della zuppa. Non è un granché.
    ilaria n| Ci metta una crosta di formaggio. La lasci dentro dal lunedì.
    | Il sergente ci pensa. Si vede che gli sembra un'ottima idea.
    holtG n| Quanti piatti?
    | Uno per il bambino. Uno per lei. E poi quello per chi arriva. Lo dice sempre, da novantanove mondi. Stavolta ci mette un po' di più.
    ilaria c| Due. Oggi due bastano.`);
  await C.fade(1, 1200); await C.card('La prima lezione', 'Due anni dopo', 3200); await palco(C, 'lezione'); C.music('legame'); await C.fade(0, 900);
  await D(C, `arenS n| La mia spada è di legno.
    ilaria n| Anche la mia.
    arenS n| La tua è più lunga.
    ilaria n| Devo compensare. Tu sei più vicino a terra.
    | Ha sei anni. È l'età che aveva lei. Tiene la spada come si tiene un cucchiaio.
    ilaria n| In guardia.`); await C.duel('lezioneI'); await palco(C, 'lezione'); C.music('legame'); await C.fade(0, 400);
  await D(C, `arenS r| Ho vinto?
    ilaria n| Ci sei andato vicino.
    arenS n| Quanto vicino?
    ilaria n| Un dito.
    | Lui si guarda il piede sinistro. Lo sposta. Poi inciampa nella sciarpa.
    @pose arenS sit ; shake .2 ; emote cuoco !
    | Finisce seduto, e ride così forte che dalle cucine si affaccia qualcuno.
    | È stupido, insegnare a camminare a proprio padre. È la cosa che le viene meglio.`);
  set('lezione'); await C.fade(1, 1400); await decisione(C);
}
async function decisione(C) {
  await palco(C, 'decisione'); C.music('ilaria'); await C.fade(0, 1400);
  await D(C, `| Tredici anni dopo. L'ufficio, di notte. Una scacchiera, una candela, due piatti: uno vuoto, l'altro anche.
    | Domani crollerà una galleria nella miniera di Ponteluce. Lei lo sa come si sa il proprio compleanno.
    ilaria n| Undici volte ho scelto la casa.
    | Lo dice alla scacchiera. Muove il bianco. Gira la scacchiera. Muove il nero.
    ilaria n| E ogni volta lui è uscito a prendere qualcuno. Se ha una casa, ci torna. Se ci torna, lo trovano.
    ilaria c| Allora la casa non ci deve essere.
    | Sul foglio ci sono quarantuno righe. Le ha scritte senza doverci pensare. Tommaso Venn, che non ha mai aggiustato lo steccato. Agata Venn, che raddrizza il pane.`);
  const r = await C.choose('In fondo al foglio c\'è ancora spazio.', ['Scrivere anche il proprio nome', 'Rileggerli tutti, ad alta voce', 'Appoggiare la penna']); set('foglio', r);
  await D(C, [`| Quarantadue. Lo guarda un momento. Poi lo cancella: sarebbe troppo comodo.`, `| Ad alta voce, uno per uno. Alla fine la candela è più corta. Il numero è uguale.`, `| La penna rotola. Si ferma contro la regina. Per tutta la notte lei aspetta che le venga in mente un'altra idea. L'ha aspettata molto bene, molto a lungo.`][r]);
  await D(C, `ilaria n| Mi odierà. Nives mi odierà. Avrà ragione, come sempre.
    ilaria n| Ma sarà in giro. Vivo, arrabbiato, lontano da me. Con gente che non conosco, a fare cose che non ho mai visto.
    | «Non bastiamo in quattro. Bisogna essere...» Non ha mai saputo il numero. Ha provato a indovinarlo per quindici anni.
    | Si alza. Sul muro, dietro lo stendardo, dove nessuno guarda, disegna un quadratino con il gesso. Storto. Uno solo.
    ilaria t| Uno in più.`); C.sfx('ok'); await C.fade(1, 1400); await ultima(C);
}
async function ultima(C) {
  await palco(C, 'ultima'); C.music('forte'); await C.fade(0, 1200);
  await D(C, `| Mattina. Passi nel corridoio. Il sinistro un po' troppo avanti.
    | Lei muove un pezzo, gira la scacchiera, ci pensa, perde.
    aren n| Capitana. Esploratore Solvane a rapporto.
    | Non alza gli occhi subito. Si concede due secondi. Sono i suoi, se li è guadagnati.
    ilaria n| Hai sognato ancora.
    aren s| Non era una domanda.
    ilaria n| Hai le occhiaie e la sciarpa al contrario. Vieni qui.
    | Gli sistema il nodo con due gesti precisi. Ha le mani fredde. Ha una frase pronta da vent'anni, e un'altra da novantanove mondi.`);
  await D(C, `| Gli dà gli ordini. La miniera, le rovine, tre giorni, niente eroismi. Lui scherza. La ragazza con la borsa del medico alza gli occhi al cielo. È tutto esattamente come dev'essere.
    | Poi arriva la porta, e lui è già di spalle.`);
  const r = await C.choose('Adesso. Prima che esca.', ['«Resta.»', '«Ti voglio bene.»', '«Ciao, papà.»']); set('ultimaScelta', r);
  await D(C, `| ${['Resta. È una parola di due sillabe. La dicono anche i bambini.', 'Tre parole. Ci stanno in un respiro. Ne ha uno pronto.', 'La seconda parola non la dice da milleduecento anni. Le labbra se la ricordano da sole.'][r]}
    | Apre la bocca.
    ilaria n| Torna intero.
    | Lui si volta. Sorride. Dice una delle sue cose. Lei la sa già: ce ne sono tre, e ogni volta ne sceglie una.
    @walk aren 6.5 9.4 60 ; walk nives 7.6 9.4 60
    @via aren ; via nives
    | La porta si chiude. I passi scendono le scale. Il piede sinistro, a metà rampa, sbaglia un gradino.
    | La capitana Ilaria Vesk resta in piedi in mezzo alla stanza, con le mani dietro la schiena.
    | Poi va alla credenza. Prende un piatto. Ci pensa.
    | Ne prende un altro.`);
  C.music('ninna'); await C.wait(900); await C.fade(1, 2600); chiudi('capitana'); set('finita'); S.obj = ''; C.save();
  await C.card('La Capitana', 'Una storia di Suikofantasy', 4200); await C.card('Il centesimo rintocco', 'comincia qui', 3600); await C.card('Grazie', 'per averle tenuto compagnia', 3400); C.theEnd();
}

// Conversazioni al riposo, solo in questa storia
CHATS.push(
  { id: 'capCivetta', storia: 'capitana', t: 'Il verso della civetta', who: ['holt'], bond: 'portaefinestra', if: () => F('carri'), txt: `holt n| Il segnale è la civetta. Uh, uh. Due volte.
ilaria n| Quella è una tortora.
holt n| È una civetta raffreddata.
ilaria n| Sergente, ci sentiranno fino a Vostrad.
holt n| E penseranno: che strana civetta. Mica penseranno: un sergente.
| Lei ci riflette. In novantanove mondi non era mai riuscita a dargli torto su questo punto.` },
  { id: 'capMani', storia: 'capitana', t: 'Mani ferme', who: ['nives', 'holt'], bond: 'visitamedica', if: () => F('calendario'), txt: `nives n| Sergente, si tolga lo stivale.
holt n| È una lunga storia, quello stivale.
nives n| Si tolga lo stivale o taglio lo stivale.
| Segue un silenzio medico.
nives s| Da quanto tempo cammina con questa caviglia?
holt n| Da quando avevo la sua età.
nives a| E non l'ha detto a nessuno?
holt n| Nessuno me l'ha chiesto con un coltello in mano.` },
  { id: 'capAvena', storia: 'capitana', t: 'Una variabile nuova', who: ['ottavia', 'holt'], bond: 'ordinecontrordine', if: () => F('ottaviaI'), txt: `ottavia n| Sergente, le faccio una domanda. Se io dico «a destra», lei cosa fa?
holt n| Resto dove sono.
ottavia n| E se dico «a sinistra»?
holt n| Resto dove sono.
ottavia c| ...E se dico «resti dove è»?
holt n| Allora vado a vedere cosa succede a destra. Mi insospettisco.
| Ottavia scrive qualcosa su un foglietto. Lo sottolinea due volte.
ottavia f| È la prima costante che incontro in vita mia.` },
  { id: 'capUndici', storia: 'capitana', t: 'Undici anni, una scacchiera', who: ['ottavia'], bond: 'allieva', if: () => F('salita'), txt: `ottavia n| Quando sono arrivata al forte, lei mi ha fatto trovare una sedia più alta. Accanto alla scacchiera. Il primo giorno.
ilaria n| Eri bassa.
ottavia n| Non glielo avevo ancora detto, che giocavo.
| Il fuoco scoppietta. Ottavia non la guarda. È una cortesia.
ottavia t| Quante volte le ho fatto quella domanda, capitana? In tutto?
ilaria t| Quarantasei.
ottavia n| E sempre la stessa risposta.
ilaria f| La stessa domanda, però. Ogni volta mi sembrava nuova.` },
);
