// Dove finiscono i passi: dialoghi, piste e finali. ATTENZIONE: contiene tutta la trama di questa storia, e viene dopo la storia principale.
// Runa cerca Grigio, che una notte se n'è andato senza svegliarla. Fermi nella storia principale: l'hanno lasciata nel bosco da piccola, e lui le ha dormito sopra tutto l'inverno perché non diventasse neve; lui è il maggiore; lei non sa mentire (story2.js, chats).
// Tre piste (orme.js). Com'è andata sta in S.flags.pisteRn: 2 senza sbagliare, 1 arrivando, 0 se finisce la luce.
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { orme as bis } from './bis.js';
import { orme } from '../orme.js';

export const PALCHI42 = {};
const palco = (C, id) => PALCHI42[id](C);
export const NOMI42 = { runaRn: 'Runa', grigioRn: 'Grigio', isaRn: 'Isa', oddoRn: 'Oddo', teclaRn: 'Tecla', zitaRn: 'Zita', meoRn: 'Meo' };
export const tappaRn = () => S.flags.tappaRn || 0, pistaRn = n => S.flags.pisteRn?.[n], vistoRn = k => !!S.flags.vistiRn?.[k];

// ---------------------------------------------------------------- Che cosa si può guardare: ogni cosa dice com'è fatta l'orma da seguire
export const COSE42 = [
  { giaciglioRn: ['Zampa larga. Un passo davanti all\'altro, dritto.', `| La neve accanto alla coperta è schiacciata, a forma di lupo. Runa ci mette la mano. Il fondo è ghiacciato.\nrunaRn n| Freddo. È andato via prima della luna.\n| Dal bordo parte una fila di zampe larghe, dritta come uno spago. I lupi camminano così. I cani no, loro si distraggono.`],
    ossoRn: ['Non è andato a caccia: l\'osso è ancora qui.', `| L'osso buono. Quello che Grigio non presta a nessuno. È appoggiato vicino al posto dove dormiva lei.\nrunaRn s| Ha lasciato l'osso.\n| Lo prende. Lo annusa. Lo rimette dov'era, un po' più dritto.\nrunaRn t| Non si lascia l'osso, se si torna.`],
    ceppoRn: ['La zampa dietro, a destra, striscia un poco.', `| Il ceppo che Grigio scavalca ogni mattina. Sulla corteccia c'è un ciuffo di pelo grigio. In basso, dove prima non toccava mai.\nrunaRn n| L'anca. Gliel'ho detto, che fa male. Lui ha detto: a chi?\n| Dopo il ceppo, un'orma su quattro ha una riga dietro, sottile, come se la zampa avesse sonno.`] },
  { ramoRn: ['Chi è tornato dal bosco spazzava la neve dietro di sé.', `| Contro la legnaia c'è un ramo di pino. Gli aghi, da una parte sola, sono pieni di neve pestata.\nrunaRn n| Con questo si puliscono le orme.\nrunaRn n| Le volpi lo fanno con la coda. Ma le volpi sono volpi.`],
    stivaliRn: ['Il tacco è consumato da una parte. Gli altri sono interi.', `| Davanti alla locanda, in fila ad asciugare, ci sono sei paia di stivali. Runa li gira tutti. Nessuno le dice niente: ha una lancia.\n| Tacchi buoni. Tacchi buoni. Tacchi buoni. Il ciabattino, qui, lavora bene.\nrunaRn n| Quello che ho visto nella radura non è in questa fila.`],
    slittaRn: ['È andato con un peso. È tornato senza.', `| Una slittina, dietro una casa. Piccola, dipinta di rosso. È legata a un chiodo con tre nodi.\n| Tre. Come si legano le cose che non si vuole più vedere uscire.\nrunaRn n| Ci sta una bambina. Non ci sta la legna.`] },
  { luceRn: ['Le torce vanno a nord. Non stanno seguendo lui.', `| Dal limite del bosco si vedono le torce. Undici. Vanno a nord, tutte in fila, dietro la voce di Oddo.\nrunaRn n| A nord c'è solo il dirupo. Lui questo lo sa.\nrunaRn s| Li sta portando dalla parte sbagliata.`],
    calzaRn: ['Porta un peso: l\'orma è scura, affonda.', `| Una calza di lana, piccola, appesa a un rovo. È ancora un po' calda dentro. O forse Runa ha le mani troppo fredde.\n| Sotto, le zampe di Grigio. Prima normali. Dopo il rovo, fonde come buche.\nrunaRn s| Qui è salita.`],
    ventoRn: ['Dove il vento ha coperto tutto, si guarda più in là.', `| La neve non scende: passa. Copre un'orma, ne scopre un'altra, poi cambia idea.\nrunaRn n| Grigio dice che col vento non si guarda dove metti i piedi. Si guarda dove...\n| Si ferma. Accanto a lei non c'è nessuno a dirlo.\nrunaRn t| Si guarda più in là.`] },
];
const riscontri = n => Object.entries(COSE42[n]).filter(([k]) => vistoRn(k)).map(([, v]) => v[0]);

// ---------------------------------------------------------------- Le piste
const CANE = 'Un cane. Va a zig zag: ha annusato tutto e non ha capito niente.', VOLPE = 'Una volpe. Piccola, leggera, con le sue cose da fare.';
export const PISTE42 = [
  { titolo: 'La fila di Grigio', dice: 'Tante bestie, una notte sola. Segui lui, una casella alla volta.', w: 6, h: 7, luce: 19, vento: ['2,4', '3,2'], piste: [
    { t: 'lupo', o: { striscia: 1 }, via: [[0, 6], [2, 6], [2, 3], [4, 3], [4, 1], [5, 1], [5, 0]] },
    { t: 'cane', via: [[5, 6], [2, 6], [2, 5], [0, 5], [0, 2]], dice: CANE },
    { t: 'volpe', via: [[0, 3], [5, 3], [5, 4]], dice: VOLPE },
    { t: 'lupo', via: [[4, 6], [4, 1], [1, 1], [1, 0]], dice: 'Un lupo, ma giovane. Nessuna zampa striscia. Non è lui.' }] },
  { titolo: 'Lo stivale', dice: 'Nella radura c\'era lo stivale di un uomo. Qui in paese ne passano tanti. Segui quello fino alla porta.', w: 6, h: 7, luce: 21, vento: ['1,1', '3,3', '4,5'], piste: [
    { t: 'stivale', o: { tacco: 1 }, via: [[0, 0], [1, 0], [1, 3], [4, 3], [4, 6], [2, 6]] },
    { t: 'stivale', via: [[0, 2], [3, 2], [3, 5], [0, 5]], dice: 'Un uomo che va a dormire. Il tacco è intero.' },
    { t: 'stivale', o: { vecchio: 1 }, via: [[5, 0], [5, 3], [2, 3], [2, 5]], dice: 'Tacco buono. E di ieri: la neve è già a metà.' },
    { t: 'cane', via: [[4, 0], [4, 4], [5, 4], [5, 6]], dice: CANE }] },
  { titolo: 'Dove finiscono i passi', dice: 'Il vento copre, le torce sono lontane, la luce è poca. Una pista sola va a fondo.', w: 7, h: 7, luce: 23, vento: ['1,5', '1,4', '3,3', '5,3', '4,1'], piste: [
    { t: 'lupo', o: { fondo: 1, striscia: 1 }, via: [[0, 6], [1, 6], [1, 3], [5, 3], [5, 1], [3, 1], [3, 0]] },
    { t: 'lupo', via: [[3, 6], [3, 2], [0, 2], [0, 0]], dice: 'Un lupo leggero. Questo non porta nessuno.' },
    { t: 'stivale', o: { fondo: 1 }, via: [[6, 6], [6, 3], [3, 3], [3, 5], [5, 5]], dice: 'Un cacciatore. Affonda anche lui: porta in braccio il cane.' },
    { t: 'lupo', o: { vecchio: 1, striscia: 1 }, via: [[6, 0], [6, 2], [5, 2], [2, 2], [2, 5]], dice: 'È lui, ma prima. Era venuto a vedere se il posto andava bene.' }] },
];
const segui = async (C, n) => { const r = await orme({ ...PISTE42[n], sa: riscontri(n) }); (S.flags.pisteRn ||= [])[n] = r.voto; return r.voto; };

// ---------------------------------------------------------------- Il posto freddo
export async function apertura(C) {
  await palco(C, 'risveglio'); C.music('ninna'); await C.fade(0, 1100);
  await D(C, `| Runa si sveglia perché ha freddo da una parte sola.
    | Non le succede da sedici inverni.
    runaRn c| ...Spostati, hai le zampe gelate.
    | Allunga una mano. La mano va avanti. Va avanti ancora.
    @pose runaRn - ; emote runaRn !
    runaRn s| Grigio?
    | La neve non risponde. Ha smesso di cadere da poco. Il fuoco è spento, e accanto alla coperta c'è un posto vuoto a forma di lupo.`); C.music('triste');
  await D(C, `runaRn n| È andato a bere.
    | Il ruscello è gelato da una settimana.
    runaRn n| È andato a litigare con la civetta.
    | La civetta è sul suo ramo. Le guarda tutte e due, lei e la bugia.
    runaRn t| I lupi vecchi, quando è ora, vanno via di notte. Non svegliano nessuno. È educazione.
    | Grigio è educato soltanto quando conviene a lui.`);
  const r = await C.choose('Una fila di zampe va verso gli alberi. Se è andato a morire, non vuole essere seguito.', ['«Allora glielo chiedo.»', '«È il maggiore. Decide sempre lui. Stavolta no.»', 'Prendere l\'osso e la lancia, senza dire niente']); S.flags.partiRn = r;
  await D(C, [`runaRn n| Se mi dice di sì, torno indietro.\n| Ci pensa. È una ragazza che non sa mentire.\nrunaRn n| Non torno indietro.`, `runaRn a| Ha deciso lui quando dormire, quando mangiare, quando ero grande.\nrunaRn t| Quando ero grande non l'ha ancora deciso.`, `| L'osso pesa più della lancia. Runa se lo lega alla schiena, bene, dalla parte fredda.`][r]);
}
// ---------------------------------------------------------------- 1. La radura
async function radura(C) {
  const v = await segui(C, 0); await palco(C, 'radura'); await C.fade(0, 900);
  await D(C, `${v ? `| La pista entra in una radura e si ferma. Non finisce: si ferma. Si è seduto. Ha aspettato.` : `| Due volte dietro a un cane, una volta dietro a una volpe. Quando la pista entra nella radura, il sole è già alto e la neve comincia a cedere.`}
    runaRn n| Grigio dice che...
    | Grigio non dice niente. Runa si china da sola.
    @wait 300
    | Accanto alle zampe larghe ci sono delle scarpe. Lunghe un palmo. Un palmo dei suoi, che ha le mani piccole.
    runaRn s| Un cucciolo di gente.
    | Le segue all'indietro, per vedere da dove vengono. Uno, due, sei, dieci passi. Poi niente. Neve liscia. La bambina comincia lì, in mezzo alla radura, come se fosse caduta dal cielo.
    runaRn n| Nessuno comincia in mezzo.`);
  await D(C, `| Gira intorno. La neve è liscia, sì. Troppo. Ha dei graffi sottili, tutti dallo stesso verso.
    runaRn n| L'hanno pettinata.
    | Al bordo, dove chi puliva si era stancato, c'è mezza orma di stivale. Il tacco è consumato da una parte.
    @shake .5 ; sfx quake ; emote runaRn !
    | Il cespuglio sbuffa. Due zanne, poi altre due. La radura è di qualcuno, e quel qualcuno è di pessimo umore.
    runaRn n| Lo so, che è casa vostra. Sto solo leggendo.`); C.music('battaglia'); await C.battle('cinghialiRn'); C.music('triste'); await C.fade(0, 400);
  await D(C, `| I cinghiali se ne vanno offesi. Sotto il cespuglio, dove stavano, c'è un guanto. Da uomo. Dentro ci hanno infilato della paglia, perché stesse più stretto. A una mano piccola.
    runaRn t| Ti hanno lasciata. E ti hanno lasciato i guanti.
    runaRn t| A me una coperta.`); C.sfx('knock');
  await palco(C, 'incontro'); await C.fade(0, 700); C.music('cella');
  await D(C, `oddoRn a| Eccole! Le vedete, le zampe? Le vedete? L'avevo detto!
    | Tre cacciatori. Il primo grida. Il secondo è un ragazzo con un cane che annusa la neve e poi la mangia. La terza non dice niente, e guarda per terra.
    oddoRn a| Mia nipote. Isa. Sei anni. Eravamo a far legna, due giorni fa. Mi sono voltato un momento. *Un momento.* E quel lupo se l'è presa!
    meoRn t| Le scarpe finiscono, signorina. Vede? Vanno insieme fino agli alberi, poi quelle di Isa finiscono. E quelle del lupo vanno avanti.
    teclaRn n| E diventano più fonde.
    oddoRn a| Perché ha *mangiato*!
    @wait 500
    | Runa guarda le orme. Guarda lui. Ha gli occhi rossi, la barba con la brina, e una voce che non sta ferma.
    | Guarda anche i piedi, ma lui è in piedi nella neve alta fino al ginocchio.`);
  const r = await C.choose('Quel lupo è suo fratello. E lei non sa mentire.', ['«Non mangia la gente. Non mangia neanche le rape.»', '«Le orme si leggono fino in fondo.»', 'Non dire niente. Guardare la cacciatrice']); S.flags.dettoRn = r;
  await D(C, [`oddoRn a| E lei come lo sa?\nrunaRn n| Lo conosco.\n| Non è stata una frase prudente. Lo capisce dal modo in cui il ragazzo fa un passo indietro.`, `teclaRn n| È quello che dice mia madre.\noddoRn a| Tua madre non ha perso una nipote!\nteclaRn n| No. Ha perso la vista. Leggeva con le dita.`, `| La cacciatrice alza gli occhi. Fra gente che guarda per terra ci si riconosce. Poi li riabbassa sulla neve graffiata, e ci mette sopra uno stivale. Come per caso.\nrunaRn s| ...`][r]);
  await D(C, `oddoRn d| Stanotte si esce tutti. Torce, cani, balestre. Chi mi porta la pelle...
    | Non finisce. Si volta e scende verso il paese, veloce. Troppo, per uno che dovrebbe cercare.
    runaRn n| Ha smesso di chiamarla.
    meoRn n| Come?
    runaRn n| Quando si perde un cucciolo si chiama il nome. Finché c'è voce. Lui grida «lupo».`);
}
// ---------------------------------------------------------------- 2. Sottobrina
async function porta(C) {
  const v = await segui(C, 1); C.sfx('knock'); await palco(C, 'casa'); C.music('ninna'); await C.fade(0, 800);
  await D(C, `${v ? `| Il tacco consumato gira due volte intorno alla fontana, come chi non vuole arrivare. Poi arriva. È la casa di Oddo.` : `| Quando perde anche l'ultima orma, Runa bussa alla prima porta con la luce accesa. Apre una vecchia. Dietro di lei, sulle assi del pavimento, ci sono delle impronte bagnate. Il tacco è consumato da una parte.`}
    zitaRn n| Entra, che si raffredda.
    | Quattro bambini a tavola, in ordine di altezza. Quattro scodelle. La quinta è sul ripiano, lavata, girata a testa in giù.
    | Nessuno dei quattro mangia. Guardano la quinta.
    zitaRn t| Oddo è fuori con gli altri. Non sta fermo da due giorni. Pulisce. Spacca la legna. Ha legato una slitta.
    runaRn n| Con tre nodi.
    zitaRn s| ...
    runaRn n| Quanta farina avete?
    | La vecchia non chiede perché. Va alla madia, la apre, e la lascia aperta. Si vede il legno.
    zitaRn t| Per cinque, fino a gennaio. Per sei, fino a Natale. L'ha contata tutte le sere. Io lo sentivo contare.`);
  await D(C, `@sfx door ; arriva oddoRn 9.4 11.8 up
    | Oddo è sulla porta. Si toglie gli stivali, per abitudine, e li mette accanto alla stufa. Poi vede lei. Poi la madia aperta.
    oddoRn n| Bambini. A letto.
    @wait 500
    | Quattro sedie. Quattro paia di piedi scalzi sulla scala. Nessuno corre.
    oddoRn t| Era di mio fratello. È morto in guerra. Me l'hanno portata con una coperta e un biglietto.
    oddoRn t| Le ho detto: siediti lì, che torno. Le ho dato il pane. Le ho dato i guanti. Camminavo all'indietro, per vederla.
    oddoRn t| Mi ha salutato con la mano. Con il mio guanto.
    runaRn n| ...
    oddoRn a| Poi sono tornato! Lo giuro! Un'ora dopo! Meno! E c'erano le zampe. C'erano le zampe tutte intorno.`); C.music('triste');
  const r = await C.choose('A lei nessuno ha mai detto perché. Adesso c\'è uno che potrebbe.', ['«A me non hanno dato i guanti.»', '«Si chiama il nome. Finché c\'è voce.»', '«Le zampe erano intorno perché non avesse freddo.»']); S.flags.casaRn = r;
  await D(C, [`oddoRn s| ...A lei?\nrunaRn n| Una coperta. Avevo cinque anni, credo. Nessuno era lì a contarli.\n| L'uomo la guarda come se la neve si fosse messa a parlare.\noddoRn t| E... com'è andata?\nrunaRn n| Mi ha trovata un lupo.`, `oddoRn t| Se la chiamo, e lei risponde, che cosa le dico?\nrunaRn n| Il nome.\noddoRn t| E dopo?\nrunaRn n| Dopo tocca a lei.`, `oddoRn a| Lei è matta.\nrunaRn n| Ha camminato in tondo. Poi si è seduto. C'è il segno. Quando uno mangia non si siede ad aspettare.\n| L'uomo apre la bocca. Fuori suona un corno. La bocca resta aperta.`][r]);
  await D(C, `@sfx bell
    zitaRn n| Sono partiti. Hanno le balestre, Oddo. Se la bambina è ancora con lui...
    | Non finisce. Non serve. Nel buio, da lontano, una bestia grande vicino a una cosa piccola è una sola ombra.
    oddoRn s| Li fermo.
    runaRn n| Che cosa gli dici?
    @wait 500
    | Lui non lo sa. Prende il cappello, lo rigira, esce di corsa. Dimentica gli stivali.
    zitaRn t| Tieni. È la sua coperta. Quella del biglietto. Se la trovi fredda, scaldala. Se la trovi calda...
    runaRn n| La ringrazio il lupo.`); await bis(C);
}
// ---------------------------------------------------------------- 3. La tana
const conto = () => (S.flags.pisteRn || []).reduce((a, b) => a + b, 0);
export const versoRn = () => { const t = conto(); return t <= 2 ? 1 : S.flags.sceltaRn === 2 && t >= 4 || S.flags.sceltaRn === 1 && t >= 5 ? 3 : 2; };
async function tana(C) {
  const v = await segui(C, 2); await palco(C, 'tana'); C.music('cella'); await C.fade(0, 1000);
  await D(C, `${v ? `| Le orme fonde vanno dritte a una roccia. Sotto la roccia c'è un buco. Davanti al buco, per un tratto, la neve è schiacciata: qualcuno ha montato la guardia tutta la notte.` : `| Non sono le orme a portarla lì. È un verso. Basso, lungo, rauco. Runa corre, cade, corre. Conosce quel verso: vuol dire «il prossimo passo è l'ultimo».`}
    @emote runaRn !
    runaRn s| GRIGIO!
    | Il muso è bianco di brina. L'anca trema. Lui non si volta: ha gli occhi fissi sul buio, oltre gli alberi. Però muove la coda. Una volta. Piano. Come a dire: sei in ritardo.
    runaRn a| Dovevi svegliarmi!
    @shake .8 ; sfx quake
    | Il buio, oltre gli alberi, si alza in piedi. La tana aveva già un padrone. I corni l'hanno svegliato a dicembre, ed è l'ora peggiore per essere svegliati.
    runaRn d| Va bene. Dopo. Da che parte lo prendi?
    | Grigio va a sinistra. È sempre andato a sinistra.`); C.music('boss'); await C.battle('orsoRn'); C.music('ninna'); await palco(C, 'dentro'); await C.fade(0, 1000);
  await D(C, `| L'orso trova un'altra tana. Ce ne sono, più in basso, e senza lance davanti.
    | Nel buco c'è un mucchio di foglie secche. In mezzo alle foglie, due guanti da uomo. Uno, cioè. L'altro ce l'ha Runa.
    isaRn n| Il cane è tuo?
    runaRn n| È un lupo. È mio fratello.
    isaRn n| Il maggiore?
    runaRn s| ...Come lo sai?
    isaRn n| Comanda.
    | Ha mezza pagnotta sulle ginocchia. Quella che le avevano dato. L'altra metà, a giudicare dalle briciole sul muso di Grigio, è stata divisa.
    isaRn n| Non mangiare tutto, gli ho detto. Lo zio torna. È andato via all'indietro, quindi viene avanti.`); 
  await D(C, `| Runa si siede. Le gambe hanno deciso da sole.
    runaRn t| Ti ha dormito sopra?
    isaRn f| Puzza tantissimo.
    runaRn f| Sì.
    @wait 600
    | Grigio entra piano, un quarto alla volta. Guarda la bambina piccola. Guarda la bambina grande. Poi fa una cosa che non faceva da sedici inverni: gira tre volte e si sdraia di traverso, addosso a tutte e due.
    runaRn c| Non eri andato a morire.
    | Lui sospira dal naso. È offesissimo.
    runaRn t| Ne avevi sentita un'altra.`);
  C.sfx('knock'); await palco(C, 'torce'); C.music('consiglio'); await C.fade(0, 800);
  await D(C, `| Le torce arrivano da sud. ${conto() > 2 ? 'Tecla è davanti, e tiene la balestra bassa.' : 'Una balestra è già tesa. Il dardo parte prima della voce che dice di no.\n@sfx shot ; shake .4\n| Grigio fa un passo di lato. Uno solo. Quello che serve per stare davanti al buco.'}
    meoRn s| È viva! ISA È VIVA!
    | Nessuno grida più. Undici persone guardano un lupo, e una bambina che gli tira un orecchio.
    teclaRn n| La portava. Le orme fonde. La *portava*.
    | Oddo arriva per ultimo. È scalzo. Ha perso la voce: per tutta la salita, dice Meo, ha chiamato un nome. Uno solo.
    isaRn f| Zio! Hai fatto tardi!
    @wait 700
    teclaRn n| Una cosa non la capisco. Le scarpe cominciano in mezzo alla radura. Chi ce l'ha portata?`);
  const r = await C.choose('Si voltano tutti verso Runa. Lei non sa mentire. Lo sanno anche Oddo e i suoi piedi nudi nella neve.', ['«Lui.»', '«Guardate per terra. C\'è scritto.»', '«Non è mia, da dire.» E guardare Oddo']); S.flags.sceltaRn = r;
  await D(C, [`runaRn n| Lui.\n| Una parola non fa rumore. Quello che fa rumore è dopo: undici persone che si spostano di un passo, tutte insieme, lontano da un uomo scalzo.\nisaRn s| Zio? Perché si spostano?`, `| Tecla abbassa la torcia. Legge. Le scarpe, i graffi del ramo, mezzo tacco. Ci mette il tempo che ci vuole. Poi guarda l'uomo scalzo, e cerca degli stivali che non ci sono.\nteclaRn t| Oh, Oddo.`, `| Il silenzio è lungo. Dentro ci starebbero comodamente tre bugie. Runa vede che lui le conta.${versoRn() === 3 ? '' : '\n| Non ne dice nessuna. Però non dice neanche il resto.\nisaRn n| Mi ha portata lo zio. Con la slitta rossa. Lo sanno tutti, no?\n| Adesso sì.'}`][r]); await finale(C);
}
// ---------------------------------------------------------------- I finali
const FINI = {
  1: [['fine', `| Grigio non si rialza subito. Il dardo è entrato nell'anca, quella che già strisciava. Tecla gli tiene la testa. Il cane di Meo gli lecca un orecchio, e lui glielo lascia fare, che è un brutto segno.
    isaRn t| Adesso chi lo scalda?
    | Runa si toglie la pelle dalle spalle. Poi la lana. Poi si sdraia, e gli si mette sopra, di traverso, com'è giusto.
    runaRn c| Io.
    | Restano così fino al mattino. Una bambina da una parte, una ragazza dall'altra. Undici persone tengono alte le torce, e nessuno parla di pelli.`], ['rocca', `| Alla Rocca ci arrivano su una slitta rossa, piccola, dipinta. Oddo la tira da solo per due giorni. Sulla porta si ferma, e non entra.
    isaRn n| Torni?
    oddoRn t| Tutte le domeniche. Cammino in avanti.
    | Grigio zoppicherà sempre. Quando Runa si sveglia con freddo da una parte, adesso sa perché. È andato a controllare la piccola, tre letti più in là.`]],
  2: [['fine', `| Tecla prende la bambina in braccio. Le stanno tutti intorno, con le coperte, con il brodo, con le domande. Nessuno si mette fra lei e Oddo. Nessuno, neanche, lo guarda.
    oddoRn t| Mi basta che mangi.
    isaRn n| Io vado con il lupo.
    teclaRn n| Isa, tesoro, il lupo non ha una casa.
    isaRn n| È lui, la casa.
    | Undici adulti cercano la risposta. Grigio, che ce l'ha, si fa grattare.`], ['rocca', `| Alla Rocca Lina ha sette anni, quasi otto, ed era stanca di essere la più piccola. Le fa vedere tutto in un'ora: la cascata, le galline, il soffitto.
    isaRn n| Perché avete un cuscino fuori dalla porta?
    | È una storia lunga. Lina gliela racconta tutta.
    | La prima notte nevica. Al mattino, fuori dalla porta, i cuscini sono tre. In cima c'è un lupo, di traverso, con l'aria di uno che lavora troppo.
    runaRn f| Rumorosi. E contano male.
    | Lui sbuffa. Però ha contato anche lui. Due volte.`]],
  3: [['fine', `oddoRn t| Io.
    @wait 700
    oddoRn t| Ce l'ho portata io. Per la farina. Ho camminato all'indietro e ho pulito la neve. Poi sono tornato, e non c'era più, e ho gridato al lupo perché...
    | Non trova il perché. Runa conosce la sensazione. Lo cerca da sedici anni, il perché, e adesso che ne ha davanti uno scalzo, con la barba gelata, si accorge che è piccolo. Non riempie niente.
    runaRn n| È tornato. Un'ora dopo.
    teclaRn n| È vero. Ci sono anche quelle. Di corsa.
    isaRn n| Te l'avevo detto, che tornava.
    | Lo dice al lupo. Con un pezzo di pane in mano, e molta pazienza.`], ['sotto', `| A Sottobrina la farina si conta in piazza, adesso, tutti insieme. Basta fino a febbraio. A febbraio arriva un carro dalla Rocca, con dentro Brando che si lamenta della strada.
    | Isa sta da Tecla, che le insegna a leggere per terra. La domenica mangia dai quattro cugini. La quinta scodella è di nuovo dritta.
    | Oddo il primo inverno ha rifatto tutti i tacchi del paese. I suoi no.
    @wait 500
    | E quando gela davvero, di notte, qualcuno gratta alla porta di Tecla. Nessuno si spaventa. Si apre, si lascia entrare un quarto di lupo alla volta, e si va a dormire.`], ['selva', `| La volta dopo, Runa si sveglia con freddo da una parte sola. Allunga la mano. La mano va avanti.
    | L'osso è lì, appoggiato vicino a lei. Un po' storto.
    runaRn c| ...Salutamela.
    | Si gira dall'altra parte. Prima dell'alba, qualcosa di molto pesante e di molto gelato le si sdraia di traverso addosso, e sospira dal naso.
    runaRn f| Hai le zampe fredde.
    | Grigio dice che lo sa.`]],
};
async function finale(C) {
  const f = versoRn(); C.music(f === 1 ? 'triste' : 'speranza'); for (const [q, t] of FINI[f]) { await palco(C, q); await C.fade(0, 1000); await D(C, t); } await C.fade(1, 1200);
  chiudi('orme', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('orme').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const passi = [radura, porta, tana];

// ---------------------------------------------------------------- Chi c'è in paese
export const OBIETTIVI42 = ['Guardati intorno, poi segui le orme', 'Gira per il paese, poi segui lo stivale', 'Leggi la neve, poi entra nel bosco'];
const due = (a, b) => C => D(C, (S.met[a.slice(0, 40)] = (S.met[a.slice(0, 40)] ?? -1) + 1) ? b : a);
export const GENTE42 = {
  teclaRn: due(`teclaRn n| Leggo le orme da vent'anni. Quelle della radura sono scritte bene fino a metà. Poi qualcuno ha cancellato.\nrunaRn n| E l'hai detto?\nteclaRn t| È il mio capo caccia. Mi ha insegnato lui.`, `teclaRn n| Stasera sto davanti io. Così, se c'è da sbagliare mira, sbaglio io.`),
  meoRn: due(`meoRn n| Lui è Briciola. È un segugio.\n| Briciola sta inseguendo la propria coda. Sta vincendo la coda.\nmeoRn t| Isa gli dava la crosta. Da due giorni si siede davanti alla sua porta e non si muove. Cioè, si muove. Ma torna lì.`, `runaRn n| Il tuo cane sa dov'è.\nmeoRn s| Davvero?\nrunaRn n| No. Però sa chi manca. È metà del lavoro.`),
};
