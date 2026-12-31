// Contatevi: dialoghi, file e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Otto persone, una corda e tre notti per scendere da un passo. Chi si perde lo decide la fila (NOTTI, schermo in cordata.js), chi è morto sta in S.flags.mortiFl.
// La terza notte nessuna fila li porta giù tutti: l'unico modo è non partire, e per non partire bisogna aver capito (INDIZI: quelli di Folco e quelli della montagna).
// A che punto si è in S.flags.attoFl (0-2), che cosa si sa per la fila in S.flags.saFl, che cosa si è visto in S.flags.indFl.
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { cordata } from '../cordata.js';

export const PALCHI50 = {};
const palco = (C, id) => PALCHI50[id](C);
export const NOMI50 = { tulliaFl: 'Tullia', folcoFl: 'Folco', ornellaFl: 'Ornella', nevioFl: 'Nevio', mirellaFl: 'Mirella', guidoFl: 'Guido', cescoFl: 'Cesco', sorenFl: 'Sòren', varnFl: 'Capitano', cacciaFl: 'Uomo del passo', sagomaFl: 'Sagoma', chiaraFl: 'Sagoma chiara', ostessaFl: 'Ostessa', bandaFl: 'Suonatore' };
export const TUTTI50 = ['tulliaFl', 'folcoFl', 'ornellaFl', 'nevioFl', 'mirellaFl', 'guidoFl', 'cescoFl', 'sorenFl'];
export const attoFl = () => S.flags?.attoFl || 0, vivo = k => !S.flags?.mortiFl?.[k], muore = k => { (S.flags.mortiFl ||= {})[k] = attoFl() + 1; }, vistoFl = k => !!S.flags?.indFl?.[k], sai = k => !!S.flags?.saFl?.[k], impara = k => { (S.flags.saFl ||= {})[k] = 1; };
const se = (k, a, b = '') => vivo(k) ? a : b;

// ---------------------------------------------------------------- La conta: chi risponde c'è
const NUMERO = { tulliaFl: 'n| Uno.', folcoFl: 'n| Due.', ornellaFl: 'n| Tre.', nevioFl: 'n| Quattro.', mirellaFl: 'n| Cinque.', guidoFl: 'r| Sei. Purtroppo.', cescoFl: 'd| Sette!', sorenFl: 'n| Oto.' };
const VUOTO = { folcoFl: 'Al due, Tullia aspetta lo stesso.', ornellaFl: 'Il tre non lo dice nessuno.', nevioFl: 'Dove c\'era il quattro passa il vento.', mirellaFl: 'Il cinque manca.', guidoFl: 'Sul sei tutti guardano per terra.', sorenFl: 'L\'otto l\'aveva imparato in una sera.' };
const conta = piano => TUTTI50.map(k => vivo(k) ? k + ' ' + (k === 'guidoFl' && piano ? 'n| Sei.' : NUMERO[k]) : `| ${VUOTO[k]}`).join('\n');

// ---------------------------------------------------------------- Le tre file
const G = { tulliaFl: ['Tullia', 'La strada la sa lei. Apre.'], folcoFl: ['Folco', 'Vecchio, testardo, forte. Porta la lanterna.'], ornellaFl: ['Ornella', 'La medica. Ha lasciato gli occhiali sotto una slitta.'], nevioFl: ['Nevio', 'Centodieci chili, vestito. Quando manca qualcuno, torna indietro.'], mirellaFl: ['Mirella', 'La più svelta. Sugli sci, sul ghiaccio e nelle risposte.'], guidoFl: ['Guido', 'Una caviglia storta e la battuta pronta.'], cescoFl: ['Cesco', 'Quattordici anni. Il tamburo l\'ha lasciato su, le bacchette no.'], sorenFl: ['Sòren', 'Il prigioniero. Non si capisce una parola, tranne il nome.'] };
const gente = () => TUTTI50.filter(vivo).map(k => ({ id: k, n: G[k][0], d: k === 'mirellaFl' && attoFl() ? 'Da stamattina non parla. Cammina.' : k === 'sorenFl' && attoFl() ? 'Ha le mani slegate. Non è scappato.' : G[k][1] }));
const FORTI = ['folcoFl', 'nevioFl', 'sorenFl'], ultimo = f => f.at(-1), chi = (p, i) => Object.keys(p).find(k => p[k] === i);
export const REGOLE50 = [
  { ponte: { chi: ['nevioFl'], perde: 'nevioFl', va: p => p.nevioFl < 3, d: 'Il ponte di neve regge i pesi solo all\'inizio, poi si consuma. Nevio deve passare fra i primi tre.', r: `| Il ponte di neve ha già retto troppi passi. Quando tocca a Nevio fa un rumore piccolo, da uovo.\n| Nevio lo sente prima degli altri. Si slega, per non portarsi dietro nessuno. Ha tutto il tempo di fare il nodo per bene.\nnevioFl n| Torno subito.` },
    lume: { chi: ['ornellaFl', 'folcoFl'], perde: 'nevioFl', va: p => p.ornellaFl === p.folcoFl + 1, d: 'Ornella senza occhiali al buio segue solo una lanterna, se ce l\'ha davanti al naso. La lanterna la porta Folco.', r: `| Ornella segue una luce. È una stella bassa, e porta dalla parte sbagliata.\nnevioFl n| Vado io. Torno subito.\n| La trova, la gira per le spalle e la spinge verso le voci. Lei arriva. Dietro di lei, la neve si è chiusa.` },
    legato: { chi: ['sorenFl', 'nevioFl'], perde: 'nevioFl', va: p => Math.abs(p.sorenFl - p.nevioFl) === 1, d: 'Sòren ha le mani legate. Se scivola lo può tenere solo Nevio: uno accanto all\'altro.', r: `| Sòren scivola, e con le mani legate non si può aggrappare a niente. Nevio attraversa mezza fila per prenderlo.\n| Lo prende. Lo butta su, come un sacco di farina. Per farlo ha dovuto mettere i piedi dove non c'era più niente.\nnevioFl n| Torno subito.` },
    gamba: { chi: ['guidoFl', 'mirellaFl'], perde: 'nevioFl', va: p => p.mirellaFl === p.guidoFl + 1, d: 'Guido zoppica. Mirella gli va subito dietro, e lo spinge.', r: `| A metà cresta Guido si ferma. Dice che guarda il panorama. Sono le tre di notte.\nnevioFl n| Torno subito.\n| Se lo carica in spalla e lo riporta in fila. Poi va a riprendere il suo zaino, che era rimasto là. Ci sono dentro i gomitoli.` },
    piccolo: { chi: ['cescoFl'], perde: 'nevioFl', va: (p, n) => p.cescoFl !== n - 1, d: 'Cesco vuole chiudere la fila. Chi chiude la fila non ha nessuno che si accorga di lui: Cesco no.', r: `| Cesco, in fondo, perde una bacchetta, e si ferma a cercarla. Non lo dice a nessuno, perché chi chiude la fila non si lamenta.\nnevioFl n| Manca il piccolo. Torno subito.\n| Il piccolo arriva di corsa, con due bacchette. Gliele ha messe in mano Nevio. Era subito dietro. Era proprio subito dietro.` } },
  { ghiaccio: { chi: ['sorenFl'], perde: 'ornellaFl', va: p => p.sorenFl === 1, d: 'Sòren conosce il lago. Con le mani ha disegnato dove regge: deve stare subito dietro a Tullia.', r: `| Sòren, da dietro, grida e fa segno: a destra, *a destra*. Tullia non capisce. Il ghiaccio sì.\n| Si apre in silenzio, sotto la terza della fila. Ornella fa in tempo a lanciare la borsa delle medicine a chi le sta davanti.` },
    mani: { chi: ['ornellaFl', ...FORTI], perde: 'ornellaFl', va: p => FORTI.includes(chi(p, p.ornellaFl + 1)), d: 'Ornella ha le dita congelate, e la corda non la stringe più. Subito dietro le serve uno forte: Folco, Nevio o Sòren.', r: `| Una raffica. Tutti stringono la corda. Ornella la guarda uscire dalle dita, con interesse, come se fossero le dita di un paziente.\n| Dietro di lei non c'è nessuno che possa tenerla. La raffica dopo è più forte.` },
    passi: { chi: ['mirellaFl', 'cescoFl'], perde: 'mirellaFl', va: p => p.cescoFl < p.mirellaFl, d: 'Mirella cammina solo se vede Cesco davanti: gli conta i passi, e così va avanti anche lei.', r: `| Mirella cammina finché ha qualcuno da guardare. Poi davanti ha solo la notte.\nmirellaFl n| Ho dimenticato di coprirlo. Aveva le mani fuori.\n| Quando la corda arriva di qua, il suo nodo c'è ancora. È fatto bene. Dentro non c'è lei.` },
    chiude: { chi: FORTI, perde: f => ['mirellaFl', 'ornellaFl'].includes(ultimo(f)) ? ultimo(f) : 'mirellaFl', va: (p, n) => FORTI.includes(chi(p, n - 1)), d: 'In fondo, sul lago, ci vuole uno che regga il peso di tutti: Folco, Nevio o Sòren.', r: `| Il vento prende la fila dal fondo, come si prende un gatto per la coda. In fondo non c'è nessuno che pesi abbastanza.\n| Quando finisce, la corda è più corta.` } },
  { canalone: { chi: TUTTI50, perde: ultimo, va: () => false, d: 'Il canalone si scende uno alla volta, appesi alla corda, e chi resta sopra la tiene. Per l\'ultimo non la tiene nessuno.', r: '' } },
];
export const MAI = 'Cesco per ultimo. Tullia prova a pensarlo, e non ci riesce.';
export const NOTTI = [
  () => ({ titolo: 'La prima notte: la cresta', dice: 'Una corda sola, otto nodi. Tocca una persona e poi un\'altra per scambiarle di posto.' }),
  () => ({ titolo: 'La seconda notte: il lago', dice: 'Un\'ora di ghiaccio, senza un albero. Chi sta dove?' }),
  () => ({ titolo: 'La terza notte: il canalone', dice: 'Sotto ci sono le luci del paese. Chi scende prima, chi dopo. Chi per ultimo.', torna: 1, no: f => ultimo(f) === 'cescoFl' ? MAI : '' }),
];
export const fila = n => ({ ...NOTTI[n](), gente: gente(), fissi: 1, regole: Object.entries(REGOLE50[n]).map(([k, r]) => ({ ...r, k, sa: sai(k) ? 1 : 0 })) });
async function mette(C, n) { const r = await cordata(fila(n)); if (!r) return null; (S.flags.fileFl ||= [])[n] = r.fila; if (r.perso) (S.flags.persiFl ||= [])[n] = r.perso; return r; }

// ---------------------------------------------------------------- Le cose da guardare: [nota per il Quaderno, testo, che indizio è: 'f' Folco, 'm' la montagna]
export const COSE50 = [
  { registro: ['Nel registro di guardia, al posto della firma di Folco c\'è una croce.', `| Il registro delle guardie. Ognuno firma quando smonta. Guido firma con uno svolazzo, Nevio in piccolo, Ornella non si legge.\n| Da quattro anni, al posto della firma di Folco, c'è una croce.\nfolcoFl r| Ho le dita grosse. Si fa prima.`, 'f'],
    frasario: ['Il frasario di guerra: «fratello» si dice «brùn». Mancano due facciate, da «neve» a «perdono».', `| Il frasario di guerra, trentadue pagine. «Mani in alto.» «Dove tenete il pane?» «Fratello: *brùn*.» «Non sparate, sono un medico.»\n| Manca un foglio. Si passa da «mulo» a «pericolo».\nguidoFl g| Me ne serviva uno. Da scrivere, qui, non c'è altro.\ntulliaFl n| E se ci servivano proprio quelle parole?\nguidoFl r| Neve? Notte? Pane? Che cosa vuoi che ci serva.`, ''],
    finestra: ['A mezzanotte tre cannonate, e nessun colpo è arrivato. Poi fuochi accesi su tutte le cime.', `| Mezzanotte. Dalla parte di là, tre cannonate, una dietro l'altra.\n| Tutti si buttano a terra. Tutti contano, come si è imparato a fare: uno, due, tre, quattro... Non arriva niente.\n| Poi sulle cime si accendono dei fuochi. Uno, cinque, dodici.\ntulliaFl d| Si fanno segnali. Vengono a prenderci.\n| Il prigioniero, a terra come gli altri, sta ridendo. Oppure piange. Al buio è la stessa cosa.`, 'm'],
    dispaccio: ['Folco tiene il dispaccio col sigillo in alto. Il sigillo, nei dispacci, sta in fondo.', `| Folco tiene ancora in mano il dispaccio. Lo guarda da lontano, poi da vicino. Ha il sigillo in alto.\nfolcoFl n| Lasciare il passo. Scendere in silenzio. Non farsi prendere. Dicono sempre così, no?\n| Nei dispacci, di solito, il sigillo sta in fondo. Ma la guerra è lunga, e i timbri li metteranno dove capita.`, 'f'] },
  { cartello: ['Sul sentiero c\'è un cartello: «VALANGHE. PASSARE DAL LAGO». Folco era andato a vedere, e aveva detto che non diceva niente.', `| Un cartello di legno, mezzo sepolto. Tullia toglie la neve col guanto: «VALANGHE. PASSARE DAL LAGO».\n| Ieri sera, davanti a quel cartello, ci aveva mandato Folco. Era tornato con le spalle alzate: «Non dice niente. È vecchio».\nfolcoFl t| C'era la neve sopra.\n| Sopra, sì. Ma si vedeva la metà.`, 'f'],
    bastone: ['Cesco usa come bastone quello di uno della cresta: in cima c\'è legato un telo bianco, a due nodi.', `| Cesco si è portato via un bastone, dalla cresta. In cima c'è legato un telo bianco, con due nodi fatti bene.\ncescoFl n| Folco dice che era per nascondersi nella neve.\ntulliaFl n| Sì.\n| Per nascondersi, sotto un telo ci si mette. Questo era *in cima*. A sventolare.`, 'm'],
    lanterne: ['Quelli della cresta avevano le lanterne accese. Quelli di stanotte no.', `| Da qui si vede tutta la cresta. Ieri notte ci camminavano tre lanterne, accese, in mezzo al sentiero.\nornellaFl n| Chi insegue di notte con la lanterna accesa?\ntulliaFl n| Uno stupido.\nornellaFl n| O uno che vuole farsi vedere.\n| Adesso, sulla cresta, ci sono di nuovo delle persone. Tante. Tutte spente.`, 'm'],
    tomba: ['Le campane della valle hanno suonato alle tre di notte, per un\'ora.', `| Un mucchio di sassi, e in cima un cappello. Nessuno ha una matita, così Mirella ha inciso il nome con un chiodo.\n| Dalla valle, col vento giusto, arriva un suono. Campane. Suonavano anche stanotte, alle tre. Un'ora intera.\nfolcoFl t| Suonano a morto.\n| Folco ha una faccia che Tullia non gli ha mai visto. Come uno che ha sentito chiamare il suo nome.\n| A morto si suona piano. Quelle correvano.`, 'm'] },
  { bicchieri: ['Nella cantoniera i nemici hanno lasciato nove bicchieri e una torta a metà. Chi scappa non fa una torta.', `| Il tavolo è apparecchiato. Nove bicchieri, una torta tagliata a metà, un violino con una corda sola.\ncescoFl s| È ancora buona!\ntulliaFl n| Se ne sono andati di corsa.\n| Hanno lavato i piatti. Chi se ne va di corsa non lava i piatti. E non fa le torte.`, 'm'],
    muro: ['Sul muro una scritta enorme, mezza coperta di fuliggine: «VIVA LA PA».', `| Sul muro, col carbone, qualcuno ha scritto nelle due lingue. La nostra arriva fino alla stufa, poi la fuliggine se l'è mangiata: «VIVA LA PA».\ntulliaFl n| Patria.\n| Lo dice subito. È la parola che ci sta sempre.\n| Però è strano. Un nemico, che scrive la patria di un altro.`, 'm'],
    lettera: ['La lettera di Guido per Mirella, da leggere giù. Il foglio, dietro, è stampato.', () => `| La lettera di Guido. Sulla busta, che è un pezzo di giornale: «A Mirella. Da leggere *giù*».\n${se('mirellaFl', 'mirellaFl n| Puoi guardarla. Non leggerla.', '| L\'ha tenuta Mirella finché ha potuto. Adesso la porta Cesco, che non sa che cosa farne.')}\n| Controluce si vede che il foglio, dietro, è stampato.`, 'l'],
    posta: ['Nella posta di Cesco sua madre non parla di nessuna mucca.', `| Cesco ha la sua lettera aperta sulle ginocchia. Muove le labbra. Legge piano, ma legge.\ncescoFl n| Tullia. Folco me l'ha letta su al passo, che avevo le mani gelate. Diceva della mucca.\ntulliaFl n| E allora?\ncescoFl n| Noi non abbiamo una mucca. E qui non c'è. Dice solo: «Copriti». Lo dice sei volte.\n| Folco, dall'altra parte della stanza, si guarda le mani. Ne ha otto, di dita. Le altre due le ha perse scavando nella neve, venticinque anni fa, con sotto una bambina che si chiamava Tullia.`, 'f'] },
];
const quanti = t => COSE50.flatMap(o => Object.entries(o)).filter(([k, c]) => c[2] === t && vistoFl(k)).length;
export const pronta = () => quanti('f') >= 2 && quanti('m') >= 3;
// La lettera aperta è una promessa rotta, ma dietro c'è la pagina che manca
export const LETTERA = `| Tullia la apre. Non legge davanti. Gira.
  | È il foglio che manca al frasario. Una colonna di parole: «Neve. Notte. Pace. Pane. Paura. Perdono».
  @wait 700
  | «Pace: *sòren*.»
  @wait 1200
  | Il prigioniero la sta guardando. La guarda da tre giorni.
  sorenFl t| ...Sòren.
  | Piano. Come si dice una cosa a chi forse, stavolta, ci sente.`;

// ---------------------------------------------------------------- Chi c'è in giro: alcuni dicono qualcosa che serve per la fila
const due = (k, a, b, r) => C => { if (r) impara(r); return D(C, (S.met['fl' + attoFl() + k] = (S.met['fl' + attoFl() + k] ?? -1) + 1) ? b : a); };
export const GENTE50 = [
  { folcoFl: due('f', `folcoFl n| Le gambe reggono. La lanterna la porto io, che con otto dita non mi cade: ho fatto la selezione.\ntulliaFl f| Lo dici da venticinque anni.\nfolcoFl r| E tu ridi da venticinque anni. Non si cambia una cosa che funziona.`, `folcoFl n| Pane in tasca, non nello zaino. Nello zaino gela.`),
    ornellaFl: due('o', `ornellaFl n| Gli occhiali sono sotto una slitta, in due comode metà. Al buio vedo le luci e basta. Mettimi dietro alla lanterna. *Subito* dietro. Se c'è in mezzo qualcuno, seguo la schiena sbagliata.\ntulliaFl n| Hai paura?\nornellaFl n| Sono un medico. Ho statistiche.`, `ornellaFl n| La caviglia di Guido è storta, non rotta. Lui racconta che è rotta. A Mirella dice che è un graffio.`, 'lume'),
    nevioFl: due('n', `| Nevio lavora a maglia. Nelle sue mani i ferri sembrano due stuzzicadenti. È una sciarpa, ed è lunghissima.\ntulliaFl n| Per chi è?\nnevioFl n| Non ho deciso. Allora la faccio lunga. Ci stiamo tutti.\nnevioFl n| Il ragazzo legato mettilo vicino a me. Se scivola, con le mani così, non si prende. Io lo prendo.`, `nevioFl n| Peso. Lo so. Chiedi a Mirella del ponte.`, 'legato'),
    mirellaFl: due('m', `mirellaFl d| Sono andata a vedere il ponte di neve. Tiene, ma ogni passo gli porta via qualcosa. Chi pesa deve passare subito. Nevio nei primi tre, o non passa.\ntulliaFl n| E tu?\nmirellaFl g| Io potrei passare sul ponte anche domani, che non c'è più.`, `mirellaFl n| Quando scendiamo ci sposiamo. Lo sa tutto il passo. Lui l'ha saputo per ultimo.`, 'ponte'),
    guidoFl: due('g', `| Guido ha un piede in un secchio di neve, e l'aria di uno in vacanza.\nguidoFl r| Cammino benissimo. Male, ma benissimo.\nmirellaFl n| Zoppica. Gli sto dietro io e lo spingo.\nguidoFl g| È quello che fa da due anni.\n| Di solito i dispacci Folco li fa leggere a lui. «Perché hai la voce bella.» Stasera aveva il piede nel secchio.`, `guidoFl n| Tullia. Se mi fermo, digli che guardo il panorama.`, 'gamba'),
    cescoFl: due('c', `cescoFl d| Io chiudo la fila! Sono grande. Chi chiude è il più importante.\ntulliaFl n| Chi chiude è quello che se sparisce non se ne accorge nessuno.\ncescoFl n| ...Allora sto in mezzo.\ntulliaFl f| Allora stai in mezzo.`, `cescoFl n| Folco mi ha letto la lettera di mamma. Dice che la mucca ha fatto il vitello.\n| Si gratta la testa con una bacchetta.\ncescoFl n| Noi non abbiamo una mucca.\nfolcoFl n| Si vede che l'ha comprata.`, 'piccolo'),
    sorenFl: due('s', `| Il prigioniero ha vent'anni e le mani legate davanti. L'hanno preso cinque giorni fa. Alla domanda «come ti chiami» ieri ha risposto finalmente qualcosa, indicando le montagne.\nsorenFl d| Sòren!\ntulliaFl n| Sì. Sòren. Ho capito. Io Tullia.\nsorenFl t| Ni. Ni! *Sòren!*\n| Ci tiene molto, al suo nome.`, `sorenFl n| Oto.\n| Ha imparato a contarsi. Ha sentito che in fondo mancava uno.`) },
  { folcoFl: due('f', `| Folco sta seduto lontano dal fuoco. Non succede mai.\nfolcoFl t| Sul lago il vento prende la fila da dietro. In fondo ci vuole uno che pesa. Io, o il ragazzo.\ntulliaFl n| Che cos'hai?\nfolcoFl t| Niente. Ho sessant'anni. Era un ordine, no? Quando è un ordine...\n| Non finisce la frase. Aspetta che la finisca lei.`, `folcoFl t| Che ore erano, quando suonavano?`, 'chiude'),
    ornellaFl: due('o', `ornellaFl n| Le mani sono andate. Le ho guardate con calma: tre dita, forse quattro. La corda la vedo, ma non la stringo. Dietro mi serve uno che tenga per me.\ntulliaFl t| Mi dispiace.\nornellaFl t| Ieri gli ho chiesto: «Fammi vedere». Ha detto che era un graffio. E io ho detto: «Va bene». Sono un medico, Tullia. Ho detto *va bene*.`, `ornellaFl n| Non dire a Cesco della coperta. Lo capirà. Ma non oggi.`, 'mani'),
    nevioFl: due('n', `| Nevio ha finito la sciarpa. L'ha messa a Guido.\nnevioFl t| Adesso ho deciso per chi era.`, `nevioFl n| Ne comincio un'altra. Bisogna.`),
    mirellaFl: due('m', `| Mirella guarda i sassi. Ha una busta in mano.\ntulliaFl n| Non la leggi?\nmirellaFl n| Ha scritto *giù*. Siamo ancora su.`, `| Non risponde. Ma quando Cesco si alza, si alza anche lei.`),
    cescoFl: due('c', `cescoFl t| Avevo la sua coperta. Mi sono svegliato con due coperte.\n| Tullia non trova niente da dire. Gli allaccia il collo della giacca. Era già allacciato.\ncescoFl d| Mirella la porto io. Se le sto davanti cammina. Conta i miei passi, l'ho sentita.`, `cescoFl n| Stanotte li faccio piccoli, i passi. Così ne ha di più.`, 'passi'),
    sorenFl: due('s', `| Gli hanno slegato le mani stamattina, perché servivano per i sassi. Ne ha portati più di tutti.\n| Adesso, nella neve, disegna il lago col dito: qui sì, qui no, qui *no*. Poi indica sé stesso, e subito davanti Tullia.\ntulliaFl n| Vuoi starmi dietro. E dirmi dove mettere i piedi.\nsorenFl n| ...Sòren.\ntulliaFl t| Sì. Ho capito. Tu, Sòren.\n| Lui chiude gli occhi. Come uno che ricomincia da capo.`, `| Sòren si tocca il petto: «Elek». Poi indica la valle: «Sòren».\ntulliaFl n| Elek sarà il paese.`, 'ghiaccio') },
  { folcoFl: null,
    ornellaFl: due('o', `ornellaFl n| Se lo chiedi a me: una sera così, con una torta sul tavolo, io mi fermerei.\ntulliaFl n| L'ordine è di non farsi prendere.\nornellaFl n| L'ordine. Tu l'hai visto, l'ordine?`, `ornellaFl n| Voi due sapete tutto l'uno dell'altra. È lì che non si guarda mai.`),
    nevioFl: due('n', `| Nevio ha lavato i nove bicchieri. Erano già puliti.\nnevioFl n| Il canalone lo tengo io, se vuoi. Di solito sono io che torno indietro.`, `nevioFl n| Non mi piace lasciare le cose da qualche parte.`, 'canalone'),
    mirellaFl: due('m', `mirellaFl n| Ho guardato il canalone. Si scende appesi. Uno sta sopra e tiene la corda. L'ultimo...\n| Si guarda le mani.\nmirellaFl t| Per l'ultimo non la tiene nessuno.`, `mirellaFl t| Una fila giusta, stavolta, non c'è. Ci ho provato tutto il pomeriggio.`, 'canalone'),
    cescoFl: due('c', `cescoFl n| Se è uno che deve restare, facciamo la conta.\ntulliaFl a| No.\ncescoFl n| Era per dire.\ntulliaFl t| Il canalone. Te l'ha detto Mirella?\ncescoFl t| L'ho guardato io. Per l'ultimo la corda non la tiene nessuno.`, `cescoFl t| Folco non mangia la torta. Non sta bene.`, 'canalone'),
    sorenFl: due('s', `| Sòren è davanti alla scritta sul muro. Con la manica pulisce la metà che è nella sua lingua. «SÒREN», c'è scritto.\ntulliaFl f| Guarda. C'è già passato uno col tuo nome.\n| Lui appoggia la fronte al muro.`, `sorenFl t| Tullia. Ni gherr. Sòren. *Sòren.*`) },
];

// ---------------------------------------------------------------- Le scene
export async function apertura(C) {
  await palco(C, 'inizio'); C.music('brina'); await C.fade(0, 900);
  await D(C, `| Passo Croce, il quarto inverno di guerra. Tremila metri, una stufa, sette soldati e un prigioniero.
    | Ogni ora Tullia li fa contare. È l'unica cosa che ha imparato in quattro anni: chi risponde, c'è.
    tulliaFl d| Contatevi.
    ${conta()}
    tulliaFl s| ...Otto?
    cescoFl r| L'ha imparato da solo! Ieri è rimasto a guardarci, e stasera l'ha detto.
    guidoFl g| È il primo prigioniero che si fa la guardia da sé.
    @sfx bell ; wait 600
    | Fuori suona la campanella della teleferica. È un secchio appeso a un filo: porta su il pane, la posta e, una volta, una gallina.
    | Folco va a prendere il secchio. Torna con quattro pagnotte, una lettera per Cesco e un foglio con un sigillo.
    folcoFl n| Un dispaccio.
    | Nella stanza si sente la stufa. Un dispaccio, a quest'ora, non è mai una gallina.
    @sfx crollo ; shake 2 ; wait 500
    | Fuori, il filo della teleferica si spezza per il gelo. Fa un verso lungo, e poi basta. Da questo momento Passo Croce non può più fare domande.
    tulliaFl d| Folco. Leggi.
    @wait 800
    | Folco guarda il foglio. Guarda gli altri. Lo stanno guardando in sette.
    folcoFl n| Ordine del comando.
    @wait 600
    folcoFl n| Lasciare il passo. Scendere in silenzio. Non farsi prendere.
    ornellaFl n| Nient'altro?
    folcoFl n| È corto.
    | Tullia annuisce. Folco, quando lei aveva nove anni, l'ha tirata fuori da una valanga con le mani. Ci ha lasciato due dita. Se Folco dice che è corto, è corto.
    tulliaFl d| Tre notti. Di giorno ci vedono, quindi si cammina al buio. Una corda sola, e io davanti. Parlate con me, prima di partire: voglio sapere chi deve stare accanto a chi.`);
}
const inFila = async (C, r, id) => { await palco(C, id); await C.fade(0, 900); return r; };
const cade = async (C, r, dopo) => { await D(C, `@wait 400\n${r.r}`); muore(r.perso); await D(C, `@sparisci ${r.perso}\n@wait 900`); await D(C, dopo()); };
const cresta = async C => {
  const r = await mette(C, 0);
  await C.fade(1, 500); await inFila(C, r, 'cresta'); C.music('varco');
  await D(C, `| La cresta è larga come un tavolo. A destra c'è il buio, a sinistra pure.
    @sfx wind ; wait 500
    guidoFl n| Se cado, dite che stavo guardando il panorama.
    mirellaFl a| Se cadi ti riporto su e ti ci ributto io.
    | Camminano un'ora. Poi, dall'altra parte del sentiero, si accendono tre lanterne.
    @arriva sagomaFl 18.4 7 left s1 ; arriva chiaraFl 19 8.4 left ; arriva sagomaFl 18.2 9.6 left s3 ; wait 700
    folcoFl s| Tullia. Ci sono addosso.
    | Una delle sagome ha qualcosa di chiaro sopra la testa. Agita le braccia. Grida, e il vento le porta via le parole una per una.
    chiaraFl d| ...rèn! ...*rèn!*
    sorenFl s| Sòren! *SÒREN!*
    tulliaFl a| Sta chiamando i suoi! Fatelo tacere!
    | Folco gli mette una mano sulla bocca. Il ragazzo morde, piange, scuote la testa.
    tulliaFl d| Se ci contano, siamo morti. Adesso!`);
  C.music('battaglia'); await C.battle('crestaFl'); await palco(C, 'dopoCresta'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| È durato poco. È durato troppo poco. Quello con la cosa chiara non ha mai tirato fuori un'arma.
    | Era giovane. Sòren gli si inginocchia accanto e gli chiude il cappotto, bottone per bottone, come si fa coi bambini prima di uscire.
    sorenFl t| Jorn.
    @wait 700
    tulliaFl n| Aveva un telo bianco. Per nascondersi nella neve.
    folcoFl n| Eh. Per nascondersi.
    ornellaFl n| Guido. Hai del sangue sulla manica.
    guidoFl r| È un graffio.
    ornellaFl n| Fammi vedere.
    guidoFl n| Un *graffio*. Andiamo, che qui il panorama è finito.
    ornellaFl n| ...Va bene.`);
  await palco(C, 'ponte'); await C.fade(0, 700);
  if (r.perso) await cade(C, r, () => `tulliaFl d| Contatevi.
    tulliaFl n| Uno.
    folcoFl n| Due.
    ornellaFl n| Tre.
    @wait 1600
    | Aspettano. Il vento fa avanti e indietro, dove dovrebbe esserci un numero.
    cescoFl s| Ha detto «torno subito».
    @wait 900
    mirellaFl t| ...Cinque.
    | Uno alla volta, gli altri dicono il loro. Il quattro resta dov'è. Tullia decide che i numeri non si spostano: chi ne aveva uno, se lo tiene.`);
  else await D(C, `| Il ponte di neve si lamenta otto volte. Poi, dietro di loro, viene giù tutto insieme, senza fretta.
    nevioFl n| Ero nei primi tre.
    mirellaFl f| Te l'avevo detto.
    tulliaFl d| Contatevi.
    ${conta(1)}
    | Otto. Tullia lo ripete dentro, due o tre volte, come si tocca una tasca per sentire se c'è ancora la chiave.`);
  await D(C, `| Trovano una grotta prima dell'alba. Dormono uno sull'altro. Guido dà la sua coperta a Cesco, che trema.
    guidoFl f| Io ho caldo. Dico sul serio. Ho un caldo...`);
};
const lago = async C => {
  const r = await mette(C, 1); await C.fade(1, 500); await inFila(C, r, 'lago'); C.music('brina');
  await D(C, `| Il lago è bianco sopra e nero sotto. Quando si cammina, canta.
    sorenFl n| Da. ...Da. ...Ni.
    | Tullia ha imparato due parole della sua lingua: sì e no. Mette i piedi dove lui dice sì.
    cescoFl n| Undici. Dodici. Tredici.
    ${se('mirellaFl', 'mirellaFl t| ...Quattordici.')}
    @wait 600
    folcoFl t| Tullia. Senti. Se uno sbaglia a... se uno crede di aver capito una cosa, e poi...
    tulliaFl n| Dopo, Folco. Risparmia il fiato.
    folcoFl t| Sì. Dopo.
    @sfx shot ; wait 300
    | Uno sparo. Poi un altro. Stavolta non ci sono lanterne.
    @arriva cacciaFl 18.6 7.4 left k1 ; arriva cacciaFl 19 9 left ; wait 500
    cacciaFl a| Brùn! *Per brùn Varn!*
    cescoFl s| Che cosa gridano?
    tulliaFl d| Chi se ne importa. Giù la testa!`);
  C.music('battaglia'); await C.battle('lagoFl'); await palco(C, 'riva'); C.music('triste'); await C.fade(0, 900);
  if (r.perso) await cade(C, r, () => `tulliaFl d| Contatevi.
    ${conta(1)}
    @wait 700
    | Tullia ha contato per quattro anni. Non si era mai accorta di quanto è lungo, un numero che manca.
    folcoFl t| È colpa mia.
    tulliaFl t| È colpa del ghiaccio.
    folcoFl t| No. È colpa...
    | Lo guardano. Lui si mette a sciogliere il nodo della corda. Con otto dita ci vuole tempo.`);
  else await D(C, `| Dall'altra parte c'è della terra. Terra vera, sotto la neve. Cesco ci batte sopra il piede, tre volte.
    tulliaFl d| Contatevi.
    ${conta(1)}
    ornellaFl n| ${vivo('nevioFl') ? 'Sette. Io sono un medico: sette è un miracolo.' : 'Sei. E ieri, a quest\'ora, credevo zero.'}
    folcoFl t| Tullia, senti...
    tulliaFl n| Dimmi.
    @wait 700
    folcoFl t| ...Niente. Bella fila.`);
  await D(C, `| La casa cantoniera è sull'altro versante. È vuota, è calda, e non ha senso.`);
};
export async function mattino(C) {
  await palco(C, 'mattino'); C.music('memoria'); await C.fade(0, 1200);
  await D(C, `| Mattina. Il sole entra nella grotta di traverso, e sembra quasi gentile.
    tulliaFl n| Contatevi.
    tulliaFl n| Uno.
    folcoFl n| Due.
    ornellaFl n| Tre.
    ${se('nevioFl', 'nevioFl n| Quattro.', '| Il quattro non lo aspetta più nessuno. Quasi nessuno.')}
    mirellaFl n| Cinque.
    @wait 1500
    mirellaFl g| Sei. Dormiglione. *Sei.*
    @wait 1500
    | Guido è seduto con la schiena alla roccia e il cappello sugli occhi. È in maniche di camicia. Ha la faccia di uno che sta per dire una battuta.
    ornellaFl t| Mirella.
    @wait 800
    | Mirella gli toglie la neve dalle ciglia. Ci mette molta attenzione, come se lui potesse svegliarsi.
    cescoFl n| Sette.
    | Lo dice piano, perché era il suo turno. Poi si guarda addosso. Ha due coperte.
    @wait 1200
    sorenFl t| ...Oto.`);
}
const verita = async C => {
  await palco(C, 'verita'); C.music('memoria'); await C.fade(0, 700);
  await D(C, `tulliaFl n| Folco. Leggimi il dispaccio.
    folcoFl n| Te l'ho già letto.
    tulliaFl n| Rileggimelo.
    | Folco lo tira fuori. Lo tiene lontano, poi vicino. Si sposta verso la lampada.
    folcoFl n| «Lasciare il passo. Scendere in silenzio. Non farsi...»
    | Tullia gli prende il foglio dalle mani, piano. Lo gira. Glielo ridà.
    @wait 1600
    folcoFl t| ...Al contrario.
    tulliaFl t| Al contrario.
    folcoFl t| Quarant'anni. Sono bravo, sai? Uno impara a dire «ho gli occhi stanchi». «Leggi tu, che hai la voce bella.» Impara a dire quello che c'è scritto di solito.
    cescoFl t| Anche la mucca?
    folcoFl t| Le mamme scrivono sempre una cosa bella. Ho pensato: una mucca.
    @wait 700
    | Tullia legge. Legge a voce alta, perché ormai si fa così.
    tulliaFl n| «Al comando di Passo Croce. Armistizio firmato oggi. A mezzanotte tre colpi a salve, poi nessuno più.»
    tulliaFl t| «Restate dove siete. Verranno a prendervi loro, con le lanterne e un telo bianco.»
    @wait 900
    tulliaFl t| «Non abbiate paura.»
    @wait 1800
    ${se('ornellaFl', 'ornellaFl t| Aveva un telo bianco.', 'cescoFl t| Aveva un telo bianco.')}
    | Nessuno dice altro. Fuori, la neve continua a cadere sopra a tutto, come se potesse ancora servire a qualcosa.
    tulliaFl a| Quando l'hai capito?
    folcoFl t| Alle campane. Erano a festa.
    tulliaFl a| E non l'hai *detto!*
    folcoFl t| Guido era già sotto i sassi. Se lo dicevo, era morto per niente. Finché stavo zitto era morto per un ordine.
    @wait 900
    folcoFl t| Eri tu, Tullia. Mi hai detto «leggi», davanti a tutti. Bastava dire «non so». Sono due parole. Le sapevo anche senza saper leggere.
    @wait 800
    | Il prigioniero si è alzato. Si tocca il petto.`); S.flags.elekFl = 1; await D(C, `
    sorenFl n| Elek.
    | Poi indica il foglio. La finestra. La valle, tutta.
    sorenFl t| *Sòren.*
    cescoFl s| Non si chiama Sòren. Non si è mai chiamato Sòren!
    tulliaFl t| Sono quattro giorni che ce lo dice.`);
  await palco(C, 'fuori'); C.music('varco'); await C.fade(0, 800);
  await D(C, `| Escono senza corda. Tullia porta il bastone col telo bianco. Le trema, e non è il vento.
    @wait 500
    | Davanti alla casa ci sono sei uomini, spenti. Quello in mezzo ha un cappotto da capitano, abbottonato male.
    sorenFl d| Varn! Sòren, Varn! *Sòren!*
    varnFl a| Sòren?
    | Lo dice come una parola che ha usato fino a ieri, e che adesso gli si è rotta in mano.
    varnFl t| Sòren. ...Brùn.
    ${vistoFl('frasario') ? '| Fratello. Era nel frasario, a pagina nove. Tullia ricorda il ragazzo col telo bianco, e i bottoni.' : '| Elek non traduce. Si mette una mano all\'altezza della spalla: uno più piccolo. Poi indica il telo bianco.'}
    tulliaFl t| Era tuo fratello.
    | Il capitano sfodera la spada. Gli altri non si muovono. La guerra è finita da tre giorni. Questa è un'altra cosa.
    tulliaFl d| Non colpitelo. *Nessuno* lo colpisca più del necessario. Si resta in piedi, e basta.`); C.music('boss'); await C.battle('varnSFl'); await palco(C, 'fuori2'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| La spada cade nella neve. Non gliel'ha tolta nessuno. Gli è finita la forza di tenerla.
    | Folco va avanti. Non ha lo scudo. Tiene il foglio con due mani, dal verso giusto.
    folcoFl t| Sono stato io. Non so leggere.
    | Elek traduce. Sono poche parole anche nella sua lingua.
    @wait 1600
    | Il capitano guarda il foglio, poi il vecchio. Dice qualcosa, a lungo, piano.
    sorenFl t| Dice... Jorn, no leggere. Anche. Io... imparato lui la parola. Tutta notte. «Se tu gridi questa, loro no sparano.»
    @wait 1600
    | Folco si toglie il cappello. Il capitano si siede nella neve. Dopo un po' si siede anche Folco. Fra loro c'è un posto, e nessuno dei due lo guarda.
    @wait 900
    tulliaFl t| Contatevi.
    ${conta(1)}
    @wait 600
    varnFl t| ...Nove.
    | Non c'era bisogno di traduzione.`);
};
const ADDIO = {
  folcoFl: `folcoFl n| Il posto in fondo è mio. L'ho scelto da tanto.\ntulliaFl t| Ti tiro giù io. Appena siamo sotto, trovo il modo.\nfolcoFl f| Certo.\n| La abbraccia con otto dita. Lei le ha sempre sentite tutte e dieci.\nfolcoFl t| Tullia. Quel foglio te l'ho messo in tasca. Fallo leggere a Cesco. Legge meglio di me.\n@wait 900\n| Scendono. Quando tocca terra l'ultimo, la corda arriva giù tutta intera, arrotolata bene. L'ha slegata lui.`,
  nevioFl: `nevioFl n| Tengo io.\ntulliaFl t| Nevio...\nnevioFl n| Torno subito.\n| Lo dice come lo ha sempre detto. Ma stavolta si toglie i guanti, e li dà a Cesco.\n@wait 900\n| Scendono. La corda non trema mai, nemmeno una volta. Quando sono tutti sotto, si allenta piano, per non far male a nessuno. Attaccata in fondo c'è una sciarpa lunghissima, coi ferri ancora dentro.`,
  ornellaFl: `ornellaFl n| Con queste mani non mi calo. È un ragionamento, non un gesto. Mi leghi la corda alla vita, e peso.\ntulliaFl t| Ornella.\nornellaFl n| Nella borsa c'è un foglio. Chi ha bisogno di cosa. Cesco dirà che non tossisce. Tossisce.\n@wait 900\n| Scendono. La corda tiene fino all'ultimo piede dell'ultima persona. Poi arriva giù, con la borsa legata in fondo. Il nodo è da medico: si scioglie con una mano sola.`,
  mirellaFl: `mirellaFl n| Resto io. Peso poco, ma so puntare i piedi.\ntulliaFl t| Giù c'è la lettera.\nmirellaFl t| Leggetela voi, che siete giù. Io torno a dirgli che siete arrivati.\n| Sorride. È la prima volta da due giorni, ed è un sorriso bellissimo, e Tullia vorrebbe non averlo visto.\n@wait 900\n| Scendono. La corda tiene. Alla fine, dall'alto, arriva una voce allegra: «Cinque!».\n| Poi più niente.`,
  sorenFl: `| Sòren ha capito prima che glielo spiegassero. Prende la corda, se la gira attorno alla schiena e annuisce.\n| Cesco si toglie la giacca, quella buona, della divisa, e gliela mette sulle spalle.\ncescoFl t| Così hai caldo.\nsorenFl f| ...Sette.\ncescoFl t| Otto.\n@wait 900\n| Scendono. La corda tiene. Quando sono sotto, sopra si sente gridare: «Sòren! *Sòren!*».\n@sfx shot ; wait 1400\n| Uno sparo solo.\n| Era buio, e c'era un uomo sul ciglio, con addosso la nostra divisa.`,
};
const canalone = async C => {
  const r = await mette(C, 2); if (!r) return 'resta'; const k = r.perso; await C.fade(1, 500);
  await palco(C, 'canalone'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| Il canalone è un taglio nella roccia, pieno di notte. In fondo si vedono delle luci. Tante, per un paese in guerra.\n${ADDIO[k]}\n@wait 1200`); muore(k);
  await palco(C, 'fondo'); C.music('varco'); await C.fade(0, 900);
  await D(C, `tulliaFl t| Contatevi.
    ${conta(1)}
    | Fra loro e il paese c'è un prato. In mezzo al prato c'è un uomo solo, col cappotto da capitano abbottonato male. È sceso da un'altra parte. Ha corso.
    varnFl a| Brùn. ...*Brùn!*
    tulliaFl n| Anche lui. Chiamano tutti questo Brun.
    ${k === 'sorenFl' ? '| L\'uomo ha in mano una giacca con la nostra divisa. La butta nella neve. Ci si pulisce le mani, e le mani non vengono pulite.' : '| L\'uomo la guarda come se la conoscesse. Come se l\'avesse contata.'}
    tulliaFl d| È l'ultimo. Poi è finita.`); C.music('boss'); await C.battle('varnFl'); await palco(C, 'valle'); C.music('triste'); await C.fade(0, 1000);
  await D(C, `| Entrano in paese all'alba. C'è una banda, che suona male e forte. Ci sono tavoli in strada. Una donna con una torta li vede, e la torta si ferma a mezz'aria.
    ostessaFl s| Madonna santa. E voi da dove venite?
    tulliaFl n| Da Passo Croce.
    ostessaFl f| Allora vi hanno trovati! Erano così in pensiero. Sono saliti la sera stessa, quei poveri ragazzi, con le lanterne...
    @wait 900
    | Guarda le loro mani.
    ostessaFl t| ...Vi hanno *trovati*, vero?
    @wait 900
    | Sopra la strada c'è uno striscione. Una parola sola, scritta due volte, perché al confine le cose si scrivono nelle due lingue.
    | Da una parte: «PACE».
    @wait 1400
    | Dall'altra: «SÒREN».
    @wait 2200`); S.flags.elekFl = 1; await D(C, `
    ${se('sorenFl', '| Il ragazzo si tocca il petto. Lo fa piano, perché è la terza volta che lo spiega.\nsorenFl t| Elek.', 'cescoFl t| Non si chiamava Sòren.\n| Tullia prova a ricordare se il suo nome, quello vero, gliel\'ha mai detto. Gliel\'aveva detto. «Sarà il paese», aveva risposto lei.')}
    @wait 900
    ${se('mirellaFl', 'mirellaFl t| Siamo giù.\n| Apre la lettera di Guido. La legge due volte. Poi la legge a voce alta, perché è troppo, da sola.', 'cescoFl t| Siamo giù. Aveva scritto *giù*.\n| Apre la lettera di Guido, che era per Mirella. La legge piano, muovendo le labbra.')}
    | «Mirella. Ho finito la carta, e scrivo sul frasario. Dietro ci sono: neve, notte, pace, pane, paura, perdono. A pensarci basta così, è una lettera intera. Ti ho sottolineato la mia preferita.»
    | «È *pane*. Scusa. Ho una fame.»
    @wait 1500
    | Tullia mette la mano in tasca. ${vivo('folcoFl') ? 'Il dispaccio gliel\'ha dato Folco stanotte, senza dire perché.' : 'Il dispaccio è lì, dove l\'ha messo Folco.'} Lo apre. Il sigillo è in fondo, dove sta sempre.
    tulliaFl t| «Armistizio firmato oggi. Restate dove siete. Verranno a prendervi loro, con le lanterne e un telo bianco.»
    @wait 700
    tulliaFl t| «Non abbiate paura.»
    @wait 1500
    ${vivo('folcoFl') ? `folcoFl t| Me l'hai chiesto davanti a tutti.
    @wait 700
    folcoFl t| Bastava dire «non so leggere». Sono tre parole. Le ho contate, venendo giù. Tre parole, e...
    | Conta con le dita. A otto, gli finiscono.` : `cescoFl t| Folco lo teneva al contrario. Io l'ho visto. Ho pensato: lui è grande.
    | Quarant'anni di «ho gli occhi stanchi». Tullia li rivede tutti, uno per uno, e in ognuno ride.`}
    ostessaFl t| Che cosa c'è scritto? Che cos'è successo, lassù?
    @wait 600
    | La banda ha smesso. Il paese intero aspetta. Hanno tutti in mano qualcosa da festeggiare.`);
  S.flags.detto = await C.choose('Che cosa fa Tullia del foglio?', ['Lo legge ad alta voce, tutto', 'Lo piega, e lo rimette in tasca']) === 0 ? 1 : 0;
};

// ---------------------------------------------------------------- I tre finali
export const versoFl = () => S.flags.svelato ? 1 : S.flags.detto ? 2 : 3;
const nomi = () => TUTTI50.filter(k => !vivo(k)).map(k => k === 'sorenFl' ? 'Elek' : NOMI50[k]);
const elenco = L => L.length < 2 ? L[0] || '' : L.slice(0, -1).join(', ') + ' e ' + L.at(-1);
const FINI = () => ({
  1: [['cippo1', `| In primavera risalgono, gli uni da una parte e gli altri dall'altra. Portano sassi. Ne serviva uno solo, ma ognuno ha portato il suo.
    | Sul cippo di Passo Croce ci sono i nomi, tutti insieme, in ordine d'alfabeto. L'alfabeto è l'unica cosa su cui si sono messi d'accordo subito.
    | Prima, un vecchio con otto dita ha chiesto se poteva leggerli lui.
    folcoFl n| G. U. I... Gui. *Guido*.
    @wait 700
    folcoFl n| J. Questa è nuova. Jo... Jorn.
    @wait 700
    ${nomi().filter(n => n !== 'Guido').sort().map(n => `folcoFl t| ${n}.`).join('\n@wait 600\n')}
    | Ci mette molto. Nessuno ha fretta. Accanto a lui un ragazzo di quindici anni segue col dito, e non suggerisce.
    varnFl n| Bene. Letto bene.
    folcoFl t| Il maestro è severo.
    cescoFl n| Il maestro dice che la zeta la fai al contrario.
    @wait 900`], ['cippo1b', `| Ogni inverno, la notte dell'armistizio, salgono in due file, con le lanterne accese. Si incontrano a metà.
    tulliaFl n| Contatevi.
    ${conta(1)}
    varnFl n| Nove.
    | E poi, dal buio, dieci. Undici. Venti. Tutti quelli che sono saliti, nelle due lingue, uno dopo l'altro.
    | Ai numeri che mancano ci si ferma. Si aspetta il tempo di un numero. Poi si va avanti.`]],
  2: [['piazza2', `| Tullia legge. Tutto, anche il sigillo. Poi racconta il resto, dal secchio della teleferica fino al prato. Non salta niente. Non dice «un errore».
    | Nessuno applaude. Un uomo della banda posa la tromba per terra ed entra in casa.
    ${vivo('folcoFl') ? `folcoFl t| Il foglio l'ho letto io.
    tulliaFl d| E l'ordine di leggere l'ho dato io. Mettetelo per iscritto così. In quest'ordine.` : `cescoFl t| Folco non sapeva leggere. Io sì. Potevo dirlo.
    tulliaFl d| L'ordine di leggere l'ho dato io, davanti a tutti. Scrivete questo.`}
    @wait 900
    | La sera arrivano quelli dell'altra parte, a riprendersi il capitano e il fratello. Tullia legge il foglio anche a loro. ${vivo('sorenFl') ? 'Elek traduce. Ci sono parole per cui si ferma.' : 'Non c\'è nessuno che traduca. Glielo legge lo stesso, e loro capiscono lo stesso.'}
    | Una donna anziana le si mette davanti. Ha perso due figli in tre giorni, a guerra finita. Alza una mano.
    @wait 1500
    | Poi la mano resta lì, e si appoggia sulla spalla di Tullia. Pesa moltissimo.`], ['scuola2', `| A Passo Croce adesso c'è una scuola. È la caserma di prima, con la stessa stufa. Ci viene chi vuole, la sera, dai due versanti. Sono quasi tutti vecchi.
    | Sul muro è appeso un foglio, sotto vetro. In fondo, accanto al sigillo, qualcuno ha firmato con una croce.
    ${vivo('folcoFl') ? `folcoFl n| «Re... sta... te.» Restate.
    @wait 600
    folcoFl n| «Do... ve.» Dove.
    | Ogni sera arriva fino in fondo. L'ultima riga la sa a memoria. La legge lo stesso.` : `cescoFl n| Chi vuole leggere la prima riga? ...Non fa niente se non la sapete. Dovete solo dirlo. Sono due parole: *non so*.
    | Tullia, in fondo all'aula, tiene il registro. Alla lettera F c'è un banco vuoto, vicino alla stufa.`}
    @wait 900
    tulliaFl n| Contatevi.
    | E la classe si conta. Alcuni numeri sono saltati, e i nuovi chiedono perché. Allora qualcuno, ogni volta, lo racconta.`]],
  3: [['piazza3', `| Tullia piega il foglio in quattro.
    tulliaFl n| Ci hanno attaccati sulla cresta. Ci siamo difesi.
    @wait 1200
    | È quasi vero. È vero come una scritta a metà.
    ostessaFl t| Poveri figli. *Poveri figli.*
    | La abbraccia. Sa di torta. ${vivo('folcoFl') ? 'Folco, dietro, apre la bocca. Tullia lo guarda, e lui la richiude. Adesso sono in due a non saper leggere.' : 'Cesco la guarda. Non dice niente. Ha quattordici anni, e questa è la cosa più da grandi che ha mai visto.'}`], ['statua3', `| Dopo un anno c'è un monumento: «AGLI EROI DI PASSO CROCE». Otto figure di bronzo legate a una corda. Quella davanti ha la faccia di Tullia, e guarda lontano.
    | Ogni inverno c'è una cerimonia. Il sindaco legge un discorso. Poi le chiedono, per favore, di fare la conta. Alla gente piace moltissimo.
    tulliaFl n| Contatevi.
    | Rispondono i bambini della scuola, uno per numero, con la fascia. Hanno provato per un mese. Non ne manca nessuno.
    @wait 1500
    | Dall'altro versante, la stessa notte, una donna anziana accende due lanterne e le lascia davanti alla porta. Non sa perché i suoi figli non sono tornati. Ha scritto, tre volte. Nessuno le ha risposto.
    @wait 900
    | Il foglio è in un cassetto. Tullia lo tiene col sigillo in alto.
    cescoFl n| Tullia. Che cosa c'è scritto, lì?
    | È cresciuto. Insegna ai piccoli a leggere.
    @wait 1200
    tulliaFl c| Ho gli occhi stanchi, Cesco.`]],
});
async function finale(C) {
  const f = versoFl(); for (const [i, [q, t]] of FINI()[f].entries()) { await C.fade(1, 900); await palco(C, q); C.music([['speranza', 'memoria'], ['triste', 'speranza'], ['triste', 'memoria']][f - 1][i]); await C.fade(0, 1100); await D(C, t); }
  await C.fade(1, 1200); chiudi('fila', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('fila').fini[f - 1]}»`); C.save(); C.theEnd();
}
// La terza notte: si parte, si resta, o si capisce
export const passi = [cresta, lago, async C => { const r = await canalone(C); if (r) return r; await finale(C); }];
export const svela = async (C, aperta) => { if (aperta) await D(C, LETTERA); S.flags.svelato = 1; await verita(C); await finale(C); };
// Folco, la terza sera: se non si è capito abbastanza, recita
export const folco2 = async C => {
  const r = await C.choose('Folco è seduto accanto alla porta, col cappotto addosso.', ['Lasciarlo stare', 'Chiedergli del canalone', 'Farsi rileggere il dispaccio']);
  if (!r) return; if (r === 1) { impara('canalone'); return D(C, `folcoFl n| Si scende appesi. Chi sta sopra tiene. Per l'ultimo non tiene nessuno.\n@wait 500\nfolcoFl n| Metti me. Sono vecchio, e ho il cappotto già addosso.`); }
  if (pronta()) return 'verita';
  return D(C, `folcoFl n| «Lasciare il passo. Scendere in silenzio. Non farsi prendere.»\n| Parola per parola, come la prima volta. Tullia annuisce.\n| C'è qualcosa che non torna. Ma è stanca, e la cosa che non torna è Folco. Le servirebbero più ragioni, per guardarlo in quel modo.`);
};
export const OBIETTIVI50 = ['Parla con tutti, poi mettili in fila alla porta', 'Parla con chi è rimasto, poi mettili in fila sul lago', 'Decidi che cosa fare stanotte'];
