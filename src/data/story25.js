// Posta d'inverno: dialoghi, tappe e giornate. ATTENZIONE: contiene la trama di questa storia.
// La novità è la carta: quattro giorni, otto ore di luce, dieci di calore. Non si riesce a passare dappertutto senza pensarci.
import { S, addMember, healAll } from '../state.js';
import { D, F, set, turns } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { viaggio } from '../viaggio.js';

export const PALCHI25 = {};
const palco = (C, id) => PALCHI25[id](C);
export const NOMI25 = { lidiaPo: 'Lidia', ferminoPo: 'Fermino', smilzaPo: 'Smilza', delfoPo: 'Il direttore Delfo', rosalbaPo: 'Rosalba', pinoPo: 'Pino', tilioPo: 'Tilio', clotildePo: 'Clotilde', ofeliaPo: 'Ofelia', amerigoPo: 'Amerigo', saturninaPo: 'Saturnina' };
export const ORE = 8, CALDO = 10, GIORNI = 4;
// lettera: a chi è indirizzata; casa: ci si può dormire
export const TAPPE = {
  postaPo: { n: 'Fondovalle', x: 160, y: 366, d: 'L\'ufficio postale. Si parte da qui.', casa: 1 },
  mulinoPo: { n: 'Mulino', x: 62, y: 318, d: 'Rosalba macina farina e apparecchia per due.', casa: 1, lettera: 'Rosalba, al mulino' },
  pontePo: { n: 'Ponte vecchio', x: 246, y: 312, d: 'Il ponte c\'è ancora. Quasi tutto.' },
  boscoPo: { n: 'Bosco', x: 138, y: 266, d: 'Il bosco del Freddo Vecchio. Di notte ulula.' },
  segheriaPo: { n: 'Segheria', x: 268, y: 240, d: 'Due fratelli, due stufe, un muro in mezzo.', casa: 1, lettera: 'Pino e Tilio Agni, alla segheria' },
  baitaPo: { n: 'Baita', x: 48, y: 224, d: 'La baita dei pastori, vuota d\'inverno. La stufa funziona.', casa: 1 },
  rifugioPo: { n: 'Rifugio', x: 160, y: 196, d: 'Il rifugio dei Dodici. Minestra, birra e letti veri.', casa: 1, lettera: 'Chi apre la porta, al rifugio' },
  golaPo: { n: 'Gola', x: 270, y: 162, d: 'La gola delle gazze. È corta. È la loro.' },
  osservaPo: { n: 'Stazione', x: 60, y: 132, d: 'La stazione del vento. Qualcuno, lassù, conta la neve.', casa: 1, lettera: 'Ofelia, sei anni, alla casa del vento' },
  eremoPo: { n: 'Eremo', x: 240, y: 98, d: 'L\'eremo di Santa Chiusa. Ci vive uno che non riceve.', casa: 1, lettera: 'L\'ingegnere, dovunque sia' },
  passoPo: { n: 'Passo', x: 128, y: 74, d: 'Il passo del Corno. Oltre non si torna indietro: prima, finite il giro.' },
  cornoPo: { n: 'Cornovento', x: 160, y: 28, d: 'L\'ultimo paese. La galleria sta in mezzo.', lettera: 'Tutti, a Cornovento' },
};
export const STRADE = [['postaPo', 'mulinoPo', 2], ['postaPo', 'pontePo', 2], ['mulinoPo', 'boscoPo', 2], ['mulinoPo', 'baitaPo', 3], ['pontePo', 'boscoPo', 1], ['pontePo', 'segheriaPo', 2], ['boscoPo', 'baitaPo', 2], ['boscoPo', 'rifugioPo', 3], ['segheriaPo', 'rifugioPo', 3], ['segheriaPo', 'golaPo', 2], ['baitaPo', 'rifugioPo', 2], ['baitaPo', 'osservaPo', 3], ['rifugioPo', 'golaPo', 3], ['rifugioPo', 'osservaPo', 3], ['rifugioPo', 'eremoPo', 4], ['golaPo', 'eremoPo', 2], ['osservaPo', 'passoPo', 2], ['eremoPo', 'passoPo', 3], ['passoPo', 'cornoPo', 2]].map(([a, b, ore]) => ({ a, b, ore }));
export const DATE = ['mulinoPo', 'segheriaPo', 'rifugioPo', 'osservaPo', 'eremoPo'];
export const giro = () => S.flags.giro ||= { qui: 'postaPo', g: 1, luce: ORE, caldo: CALDO, visti: { postaPo: 1 }, notti: 0, strade: 0 };
export const date = () => DATE.filter(k => S.flags['data_' + k]);
export const metaPo = () => { if (S.flags.ultimaPo) return 'L\'ultima lettera è per tutti. Suona la campana, in mezzo alla piazza'; if (S.flags.colpoGiuPo) return 'Raccogli la lampada, in fondo alla galleria'; const g = giro(), n = date().length; return `Giorno ${g.g} di ${GIORNI}, ${g.luce} ${g.luce === 1 ? 'ora' : 'ore'} di luce. Lettere consegnate: ${n} su 6\n${S.flags['data_' + g.qui] || !TAPPE[g.qui].lettera || g.qui === 'cornoPo' ? 'Esci per scegliere la prossima tappa' : 'C\'è una lettera per chi sta qui'}`; };
const freddo = ore => ore + (giro().g >= 3 ? 1 : 0);
const SFONDO = `<path d="M0 60L50 14l34 34 40-40 36 30 44-34 50 44 66-36v352H0z" fill="#cfd9e6"/><path d="M20 60l30-46 20 28-12-4zM100 34l24-26 20 18-16 0zM190 24l14-20 28 26-18-4z" fill="#fff"/><path d="M200 400q-30-60 60-90t10-90q-30-50 20-90" fill="none" stroke="#9cc4dc" stroke-width="7"/><g fill="#6f8f84">${[[108, 288], [118, 250], [164, 282], [170, 256], [100, 262], [28, 266], [82, 196], [208, 214], [214, 268], [296, 200], [18, 176], [104, 160], [188, 140]].map(([x, y]) => `<path d="M${x} ${y}l7-16 7 16z"/>`).join('')}</g>`;

// ================================================================ Il viaggio
export async function carta(C) {
  const g = giro(), T = Object.fromEntries(Object.entries(TAPPE).map(([k, t]) => [k, { ...t, fatta: S.flags['data_' + k] }]));
  const q = { giorno: g.g, giorni: GIORNI, luce: g.luce, ore: ORE, caldo: g.caldo, max: CALDO, qui: g.qui, tappe: T, strade: STRADE.map(s => ({ ...s, freddo: freddo(s.ore) })), sfondo: SFONDO };
  let k = await viaggio(q, C); if (!k) return null;
  if (g.qui === 'passoPo' && k !== 'cornoPo') { await D(C, `| Il sentiero, dietro, non c'è più. C'è una parete bianca, liscia, che prima non c'era.
    ferminoPo n| Per di là si passa in primavera.`); return null; }
  if (k === 'passoPo' && date().length < 5) { const i = await C.choose(`Dopo il passo non si torna indietro. Lettere consegnate nella valle: ${date().length} su 5. Si va lo stesso?`, ['Al passo', 'Non ancora']); if (i) return null; }
  return k;
}
// Percorre una strada. Se la luce non basta si dorme fuori. Restituisce la tappa a cui si arriva davvero
export async function strada(C, k) {
  if (k === 'cornoPo') return k; // sotto la montagna non conta la luce
  const g = giro(), s = STRADE.find(q => (q.a === g.qui && q.b === k) || (q.b === g.qui && q.a === k)); await C.fade(1, 500); await palco(C, 'strada'); await C.fade(0, 600);
  g.caldo = Math.max(0, g.caldo - freddo(s.ore)); g.luce -= s.ore; const V = VIA[g.strade++ % VIA.length]; await D(C, V());
  if (g.caldo <= 0) { for (const id of S.party) { const m = S.roster[id]; m.pv = Math.max(1, Math.round(m.pv * .7)); } await D(C, `| Le mani non sentono più le cinghie. Nessuno parla, per non sprecare il fiato. Siete gelati.`); }
  if (g.luce < 0) { const resto = g.luce; await bivacco(C); if (g.g > GIORNI) return bufera(C); g.luce = ORE + resto; }
  g.qui = k; return k;
}
const VIA = [
  () => `| Duchessa sale con il passo di chi ha già visto tutto. Ogni tanto si ferma, guarda la valle, e riparte quando lo decide lei.
    lidiaPo n| Articolo quattro: «Il mezzo di trasporto è agli ordini del portalettere».
    ferminoPo n| Glielo legga. Io mi sposto.`,
  () => `| La neve ha coperto i paletti. Fermino tasta il terreno col bastone. Tre colpi, un passo. Tre colpi, un passo.
    lidiaPo n| Perché sempre tre?
    ferminoPo n| ...Abitudine.`,
  () => `| Una lepre bianca attraversa il sentiero, vede il berretto della posta, e scappa.
    lidiaPo n| Avrà ricevuto una multa.
    ferminoPo f| Le lepri sono pessime pagatrici.`,
  () => `| Si cammina in silenzio. Poi Lidia comincia a recitare gli indirizzi, a bassa voce, come una filastrocca. Fermino, senza accorgersene, li dice con lei. Li sa tutti.`,
  () => `| Il vento porta un rumore di campanacci. Non ci sono mucche, d'inverno, quassù.
    ferminoPo n| È il ghiaccio, che batte sui rami.
    lidiaPo n| Ne è sicuro?
    ferminoPo n| No.`,
  () => `lidiaPo n| Quanto manca?
    ferminoPo n| Poco.
    @wait 700
    lidiaPo n| Lo ha detto anche un'ora fa.
    ferminoPo n| Un'ora fa mancava poco *e un'ora*.`,
  () => `| Duchessa si è mangiata il regolamento. Solo la copertina, e gli articoli dall'uno al sei.
    lidiaPo s| L'articolo uno!
    ferminoPo n| Se lo ricorda?
    lidiaPo d| «La posta si consegna.»
    ferminoPo n| E allora non le serve.`,
  () => `| In fondo alla valle si accendono le luci, una alla volta. Da quassù ci starebbero in una busta.`,
];
async function notte(C, casa) { const g = giro(), n = ++g.notti; await palco(C, casa ? 'notte' : 'bivacco'); C.music('ninna'); await C.fade(0, 900); await D(C, NOTTI[Math.min(n, 3) - 1]); }
const NOTTI = [`ferminoPo n| Otto giorni di servizio, e la mandano quassù d'inverno.
    lidiaPo n| Non mi ha mandata nessuno. Ho trovato la borsa.
    ferminoPo n| Poteva rimetterla dov'era.
    lidiaPo n| Mia nonna è di Cornovento. Ogni inverno si metteva alla finestra all'ora della posta. Io le dicevo: «Nonna, è domenica». E lei: «Non si sa mai».
    @wait 700
    ferminoPo c| ...Come si chiamava, sua nonna?
    lidiaPo n| Irma. Perché?
    ferminoPo n| Così. Dorma, che si parte presto.
    | Lui non dorme. Ogni volta che lei si gira, vede la brace della pipa. È spenta da un pezzo, ma lui la tiene lo stesso.`,
  `| Lidia si sveglia nel cuore della notte. La coperta di Fermino è vuota.
    | È seduto vicino alla borsa. Non la apre. Ci ha appoggiato sopra la mano, come si fa con un cane che ha paura dei tuoni.
    lidiaPo n| Fermino?
    ferminoPo s| Controllavo le cinghie.
    lidiaPo n| Alle tre?
    ferminoPo n| È l'ora in cui si allentano.
    @wait 600
    | Toc. Toc. Toc. Viene da lontano, dalla montagna. Può essere un ramo.
    lidiaPo s| Ha sentito?
    ferminoPo c| No.
    | Lo ha detto prima che lei finisse la domanda.`,
  `lidiaPo n| Che cosa farebbe, lei, se sapesse una cosa che fa male a qualcuno?
    ferminoPo n| Dipende. Serve a qualcosa, saperla?
    lidiaPo n| Non lo so. Il regolamento non lo dice.
    ferminoPo t| Il regolamento l'ha scritto uno che stava al caldo.
    @wait 700
    lidiaPo n| Io la direi. Credo. Magari prima chiederei se vogliono sedersi.
    | Fermino ci pensa così a lungo che lei si addormenta. Quando si sveglia, ha due coperte.`];
async function bivacco(C) {
  const g = giro(); await C.fade(1, 700); await palco(C, 'bivacco'); C.music('ninna'); await C.fade(0, 700); await D(C, `| Il buio arriva tutto insieme. Si scava una buca nella neve, si mette Duchessa controvento, e ci si stringe.
    ${F('smilzaCon') ? 'smilzaPo n| Ho calze di lana. Merce di prima scelta. Domani me le ridate.' : '| Duchessa sbuffa. È calda come una stufa, e altrettanto comoda.'}`);
  if (g.notti % 2 === 0) { await D(C, `| Due occhi, oltre il cerchio della lanterna. Poi quattro.`); await C.battle('notturnoPo'); await palco(C, 'bivacco'); }
  await notte(C, 0); g.g++; g.luce = ORE; g.caldo = Math.min(CALDO, g.caldo + 3); for (const id of S.party) S.roster[id].pv = Math.max(S.roster[id].pv, 1); await C.fade(1, 700);
}
// Dormire in una casa: si perde la luce rimasta, si torna al caldo
export const letto = async C => {
  const g = giro(), ultimo = g.g >= GIORNI, i = await C.choose(ultimo ? 'È l\'ultimo giorno prima della bufera. Se vi fermate qui, arriverà lei.' : g.luce > 2 ? `Ci sono ancora ${g.luce} ore di luce. Restate a dormire lo stesso?` : 'È quasi buio. Restate a dormire?', ['Si dorme qui', 'Non ancora']); if (i) return; return 'dorme';
};
export async function dorme(C) { const g = giro(); await C.fade(1, 600); await notte(C, 1); await C.fade(1, 700); g.g++; g.luce = ORE; g.caldo = CALDO; healAll(); if (g.g > GIORNI) return bufera(C); C.sfx('bell'); await D(C, `| Mattina. Giorno ${g.g}.${g.g === GIORNI ? ' Il cielo a nord è di un bianco che non è il bianco delle nuvole.' : g.g === 3 ? ' Fa più freddo. Il vento ha girato.' : ''}`); return g.qui; }
async function bufera(C) {
  const g = giro(); g.g = GIORNI; g.luce = 0; set('buferaPo'); await palco(C, 'strada'); C.music('brina'); await C.fade(0, 700); await D(C, `| Il quinto giorno la bufera arriva prima dell'alba. Non è neve che cade. È neve che *cammina*.
    ferminoPo d| O adesso, o in aprile. Tenetevi alla coda di Duchessa.
    lidiaPo t| E le altre lettere?
    ferminoPo n| Hanno aspettato trent'anni. Lei gliele porterà in primavera. Lo so per certo: ha la faccia.
    | Si sale senza vedere niente. Duchessa, davanti, non sbaglia un passo.`); if (g.visti.passoPo) { g.qui = 'cornoPo'; return 'cornoPo'; } g.qui = 'passoPo'; return 'passoPo';
}

// ================================================================ La partenza
export async function inizio(C) {
  await C.card('Posta d\'inverno', 'Fondovalle, dodici gennaio', 3800); await palco(C, 'ufficio'); C.music('villaggio'); await C.fade(0, 1300); await D(C, `| L'ufficio postale di Fondovalle ha una stufa, un timbro, e un casellario che si inceppa sempre alla lettera C.
    | Lidia Arnò ci lavora da otto giorni. Oggi ha deciso di aggiustarlo.
    @sfx smash ; shake .5
    lidiaPo s| Non sono stata io.
    delfoPo n| È stata lei.
    lidiaPo n| Sì.
    | Il casellario si è staccato dal muro. Dietro c'è un buco. Nel buco c'è una borsa di cuoio, con la polvere di trent'anni.
    @walk lidiaPo 12.8 5.4 60
    lidiaPo n| «Galleria del Corno. Da consegnare.» Direttore? Che cos'è la galleria del Corno?
    @emote delfoPo …
    delfoPo n| Era. Volevano bucare la montagna, per dare una strada a Cornovento. È venuta giù. Ci lavoravano in dodici.
    lidiaPo t| E queste sono...
    delfoPo n| Non lo so, e non lo voglio sapere. Signorina, d'inverno il passo chiude. Fra quattro giorni arriva la bufera grossa. Le metta in un cassetto. In primavera vedremo.
    @wait 600
    lidiaPo n| Articolo uno.
    delfoPo n| Non cominci.
    lidiaPo d| «La posta si consegna.» Non c'è scritto «in primavera vedremo».
    @sfx door`);
  C.spawn('ferminoPo', 8, 10.4, 'up'); await D(C, `@walk ferminoPo 9.6 8 50
    ferminoPo n| Buongiorno. Sono venuto per la pensione. Se è un brutto momento, io...
    | Vede la borsa. Resta con il cappello a mezz'aria.
    @wait 900
    delfoPo n| Fermino, glielo dica lei. Quarant'anni di giri, conosce ogni sasso. Le dica che d'inverno lassù non ci si va.
    ferminoPo c| D'inverno lassù non ci si va.
    delfoPo n| Ecco.
    ferminoPo d| La accompagno.
    delfoPo s| Che cosa?
    ferminoPo n| Ha detto che ci va lo stesso. Ha la faccia. E da sola sbaglia al primo bivio, lo sbagliano tutti.
    lidiaPo f| Davvero? Ma lei ha... quanti anni ha?
    ferminoPo n| Settantuno. Le ginocchia, qualcuno di più.
    @wait 500
    delfoPo n| Vi serve almeno la mula.`); addMember('ferminoPo', 8); healAll(); C.sfx('join'); set('partitaPo'); await D(C, `| Sono sette, le buste. Sei hanno un indirizzo. Lidia le mette in ordine di strada.
    lidiaPo n| La settima non ha scritto niente. Solo una macchia.
    ferminoPo n| ...Sarà l'umido.
    | Se la mette in tasca. «Così non si perde», dice. Lidia ha già aperto la porta.`); C.obj(metaPo());
}

// ================================================================ Le tappe: la prima volta che si arriva
const PRIMA = {
  mulinoPo: `| Un mulino con la ruota ferma nel ghiaccio. Dentro fa caldo, e c'è odore di pane. La tavola è apparecchiata per due.
    rosalbaPo f| Avanti, avanti! La porta era aperta. È sempre aperta. Fermino! Sei diventato vecchio!
    ferminoPo n| Ho avuto da fare.
    lidiaPo n| Aspettava qualcuno, signora?
    rosalbaPo n| Mio marito. È un po' in ritardo.`,
  segheriaPo: `| In mezzo alla segheria c'è un muro di assi. Da una parte una stufa, un tavolo e un uomo con la camicia rossa. Dall'altra una stufa, un tavolo e lo stesso uomo con la camicia blu.
    pinoPo n| Dica a mio fratello di chiudere la porta.
    tilioPo n| Dica a mio fratello che l'ha aperta lui.
    lidiaPo n| Siete... a un metro l'uno dall'altro.
    pinoPo n| Un metro e dieci.
    ferminoPo n| Non si parlano da trent'anni. Suo padre aveva messo da parte dei soldi. Quando è morto, non c'erano più.
    pinoPo a| Li ha presi lui.
    tilioPo a| Li ha presi *lui*.`,
  baitaPo: `| La baita dei pastori è vuota, ma la legna è tagliata e i fiammiferi sono asciutti. Chi passa accende. Chi parte ne lascia per il prossimo.
    lidiaPo n| E se uno non la lascia?
    ferminoPo n| Non è mai successo.
    lidiaPo n| Mai?
    ferminoPo n| Una volta. Ne parliamo ancora.`,
  rifugioPo: `| Sopra la porta c'è scritto «Rifugio dei Dodici». Il tavolo lungo in mezzo alla sala è libero, anche se gli altri sono pieni.
    clotildePo f| Chiudete, che esce il caldo! Minestra? Due? Tre? Che cosa mangia la mula?
    lidiaPo n| Quel tavolo è prenotato?
    clotildePo n| Da prima che nascessi. L'ha lasciato detto mia zia, che aveva il rifugio: «Quello è dei ragazzi della galleria. Avevano prenotato». Io non chiedo. Spolvero.`,
  osservaPo: `| Una torretta di legno, in cima a un costone. Sul tetto qualcosa gira così in fretta da fischiare. Una donna scrive numeri su un foglio, senza alzare la testa.
    ofeliaPo n| Siete in ritardo di quaranta minuti. Vi ho visti dalla curva. Vento da nord, undici nodi, in aumento. Bufera fra... chi siete?
    lidiaPo n| La posta.
    ofeliaPo n| Qui non arriva posta. Qui arrivano i *dati*.
    ferminoPo n| Ti ricordi di me, Ofelia? Ti portavo le caramelle.
    ofeliaPo n| Menta. Il martedì. Poi non sei più passato.
    @wait 500
    ferminoPo c| No.`,
  eremoPo: `| L'eremo ha una porta bassa e nessuna finestra verso la montagna. Un uomo con la barba grigia sta incollando dei fiammiferi.
    amerigoPo n| Non ricevo.
    lidiaPo n| È la posta.
    amerigoPo n| Non ne aspetto.
    | Sul tavolo c'è un modellino di legno. È una galleria. È fatta così bene che viene voglia di soffiarci dentro per spostare la polvere.
    ferminoPo n| Ingegnere.
    amerigoPo t| ...Nessuno mi chiama così da un bel pezzo.`,
  boscoPo: `| Il bosco del Freddo Vecchio. Gli alberi sono fitti, e la neve non fa rumore quando cade.
    | In una radura c'è una croce di legno, senza nome. Attorno, quattro buche quadrate, coperte da anni di aghi. Tende. Un campo.
    lidiaPo n| Chi si è accampato qui?
    ferminoPo c| I soccorsi. Quella volta. Si sono fermati qui.
    lidiaPo n| Fermati? Ma la galleria è lassù.
    ferminoPo n| Lidia. I lupi.`,
  golaPo: `| La gola è stretta, e piena di occhi. Sono gazze. Sono molte. Guardano la borsa.
    lidiaPo n| Perché ci fissano?
    ferminoPo n| Raccolgono cose che luccicano. E cose scritte. Non ho mai capito se le leggono.
    @sfx slash
    lidiaPo a| EHI! Quella è *corrispondenza*!`,
  pontePo: `| Il ponte vecchio ha perso tre assi nel mezzo. Seduta sul bordo, con i piedi nel vuoto e uno zaino più grande di lei, c'è una ragazza che mangia una mela.
    smilzaPo n| Il ponte è mio. Cioè, non è mio. Però le assi le ho io.
    ferminoPo n| Smilza.
    smilzaPo f| Fermino! Non eri morto?
    ferminoPo n| In pensione.
    smilzaPo n| Ah. Dunque: per passare sono dieci corone. Oppure fate il guado, che è gratis. E gelato.`,
};
export async function arrivo(C, k) {
  const g = giro(); if (TAPPE[k].casa) g.caldo = Math.min(CALDO, g.caldo + 4); if (g.visti[k]) return; g.visti[k] = 1; if (k === 'passoPo') return passo(C); if (k === 'cornoPo') return finale(C);
  await palco(C, k); await C.fade(0, 700); await D(C, PRIMA[k]);
  if (k === 'boscoPo') { await C.battle('lupiPo'); await D(C, `| I lupi se ne vanno senza fretta, come clienti scontenti.
    lidiaPo n| Lei c'era? Con i soccorsi?
    ferminoPo c| C'erano tutti.`); }
  if (k === 'golaPo') { await C.battle('gazzePo'); await D(C, `| La lettera è salva. Ha un buco di becco su un angolo.
    lidiaPo n| Le abbiamo prese tutte e sette?
    ferminoPo s| Sette. Sì. ...Sei, e la mia. Quella in tasca.
    | In cima alla gola c'è un nido grande come una carrozzina.`); }
  if (k === 'pontePo') await ponte(C); C.obj(metaPo());
}
async function ponte(C) {
  const i = await C.choose('Come si passa?', ['«Portiamo la posta. Non ne hai una da mandare?»', 'Fare il guado', '«Dieci corone. Va bene.»']); const g = giro();
  if (i === 0) { await D(C, `@wait 600
    | Smilza smette di masticare.
    smilzaPo n| A chi, scusa?
    lidiaPo n| A chi vuoi. È gratis. Cioè, costa un francobollo. Te lo presto.
    smilzaPo n| Mia madre sta a Cornovento. Crede che io abbia un negozio di stoffe in città.
    ferminoPo n| E perché lo crede?
    smilzaPo t| Perché gliel'ho scritto. Una volta. Poi era troppo complicato scriverne un'altra.
    @wait 500
    | Rimette a posto le tre assi. Ci pensa, e si carica lo zaino.
    smilzaPo n| La lettera non la so scrivere. Vengo a dirglielo a voce. Quasi fino alla porta, eh? Poi vediamo.`); set('smilzaCon'); addMember('smilzaPo', 8); healAll(); C.sfx('join'); await D(C, `| Duchessa le annusa lo zaino.
    smilzaPo n| Mi ha riconosciuta. Una volta le ho venduto del fieno.`); }
  else if (i === 1) { g.caldo = Math.max(1, g.caldo - 3); await D(C, `| L'acqua arriva alle ginocchia. A quelle di Fermino arriva anche il commento.
    smilzaPo n| Per la cronaca, vi avrei fatto lo sconto.`); }
  else { S.gold = Math.max(0, S.gold - 10); await D(C, `| Smilza rimette le assi, conta le monete, e ne restituisce una.
    smilzaPo n| La posta ha lo sconto. Mio nonno era portalettere. Cioè, rubava le lettere. Ma le portava, dopo.`); }
}

// ================================================================ Le lettere: [prima di aprirla, modi, che cosa succede, dopo]
export const LETTERE = {
  mulinoPo: { chi: 'rosalbaPo', prima: `lidiaPo n| Signora Rosalba, c'è una lettera per lei. È... è un po' vecchia.
    | Rosalba guarda la calligrafia. Si asciuga le mani nel grembiule. Se le asciuga di nuovo.
    rosalbaPo s| È di Dino.`,
    modi: ['«Vuole che la legga io?»', '«La lascio sola.»'], fa: [`rosalbaPo n| Sì. Ho gli occhiali di là. Sono trent'anni che li ho di là.
    lidiaPo n| «Rosa, qui si sta stretti ma si sta. Ricordati di dare da mangiare al gatto. Mangia tutto tranne l'aringa. Non credergli, quando dice che non ha cenato.»`, `| Lidia esce. Dalla finestra non si sente niente. Poi si sente ridere. Non è una risata triste. È una risata e basta.
    rosalbaPo r| Rientra! Rientra, che gela! Senti qui: «Ricordati di dare da mangiare al gatto. Mangia tutto tranne l'aringa».`],
    poi: `rosalbaPo r| L'aringa! Io quel gatto l'ho nutrito ad aringhe per undici anni! Ecco perché mi guardava così!
    @wait 900
    rosalbaPo t| ...Pensavo che avrebbe scritto «addio», sai? Avevo paura di quella parola lì. E invece mi scrive del *gatto*.
    lidiaPo t| C'è una riga sotto. «Se faccio tardi, comincia pure senza di me.»
    @wait 900
    | Rosalba si siede. Guarda il secondo piatto. Lo prende, ci mette del pane, e lo spinge davanti a Lidia.
    rosalbaPo f| Siediti, va'. Che si fredda.` },
  segheriaPo: { chi: 'pinoPo', prima: `lidiaPo n| Una lettera per Pino e Tilio Agni.
    pinoPo n| La dia a me.
    tilioPo n| La dia a *me*.
    | La busta è una. Il muro è in mezzo. Lidia guarda Fermino. Fermino guarda la stufa.`,
    modi: ['Infilarla in una fessura del muro, a metà', 'Leggerla forte, che sentano tutti e due'], fa: [`| La busta resta incastrata nelle assi, metà di qua e metà di là. Nessuno dei due può tirarla senza strapparla.
    @wait 700
    pinoPo n| ...Tu leggi le righe pari.
    tilioPo n| E tu le dispari.`, `lidiaPo n| «Ai miei due testoni.»
    pinoPo n| È papà.
    tilioPo n| È papà.
    | Lo hanno detto insieme. Se ne accorgono tutti e due, e si offendono.`],
    poi: `lidiaPo n| «Se state litigando, smettete. I soldi per la sega nuova li ho messi sotto la terza trave, perché voi due ne avreste comprate due diverse. Fate a metà. Il resto è per il muro: abbattetelo, che non c'è luce.»
    pinoPo n| Quale muro? Allora non c'era nessun muro.
    tilioPo s| Ci *conosceva*.
    @wait 700
    | Si inginocchiano, ognuno dalla sua parte. La terza trave sta esattamente sotto il muro.
    @sfx smash ; shake .6
    | Ci vuole un'ora. Alla fine c'è una scatola di latta, un gran mucchio di assi, e una stanza sola.
    pinoPo n| Hai la barba.
    tilioPo n| Anche tu.
    pinoPo n| La mia è meglio.
    tilioPo r| Eccolo. Mi era mancato.` },
  rifugioPo: { chi: 'clotildePo', prima: `lidiaPo n| L'indirizzo dice: «A chi apre la porta, rifugio».
    clotildePo n| La porta l'ho aperta io. Sono io? Oddio. È una bolletta?`,
    modi: ['«Legga. Sembra un\'ordinazione.»', '«La apriamo al tavolo lungo?»'], fa: [`clotildePo n| «Gentile signora, per il giorno che usciamo vorremmo prenotare il tavolo lungo. Siamo in dodici.» Un'ordinazione! È un'*ordinazione*!`, `| Clotilde ci pensa. Poi toglie la corda dal tavolo dei Dodici, per la prima volta, e si siede in punta di panca.
    clotildePo n| «Gentile signora, per il giorno che usciamo vorremmo prenotare questo tavolo. Siamo in dodici.»`],
    poi: `clotildePo n| «Dodici birre. Una senza schiuma, per Ettore, che è delicato. E una minestra, ma grande. Paghiamo alla consegna.»
    @wait 900
    | Nella sala si è fatto silenzio. C'è un carrettiere, due boscaioli, una famiglia con un neonato. Clotilde va al banco. Prende dodici boccali. Li riempie tutti. Uno, con un cucchiaio, lo libera dalla schiuma.
    clotildePo t| Ecco. Servito.
    | Nessuno sa bene che cosa fare. Poi il carrettiere si alza, viene al tavolo lungo, e prende un boccale. «A Ettore», dice. «Che era delicato.»
    | Ne restano undici. Poi dieci. Poi nessuno.
    ferminoPo c| La mia la prendo fuori. Ho caldo.` },
  osservaPo: { chi: 'ofeliaPo', prima: `lidiaPo n| «Per Ofelia, anni sei, alla casa del vento.»
    ofeliaPo n| Ne ho trentasei.
    lidiaPo n| È arrivata un po' tardi.
    ofeliaPo n| Trent'anni e un giorno. Il mio compleanno era ieri.
    @wait 500
    ofeliaPo n| Lo registro? Lo registro. Ore quindici e dodici: posta.`,
    modi: ['«Auguri, allora. In ritardo di un giorno solo.»', 'Restare zitta, e guardare il vento con lei'], fa: [`@emote ofeliaPo !
    ofeliaPo n| ...Statisticamente, è un'ottima puntualità.`, `| L'anemometro gira. Ofelia non scrive il numero. È la prima volta, da quando siete entrati.`],
    poi: `ofeliaPo n| «Pulcina. Tu mi chiedi sempre quando torno. Adesso te lo insegno, così lo sai da sola. Guarda la neve dal *basso*. Se gira, il papà fa tardi. Se cade dritta, il papà arriva. Tanti auguri. Sei brava a contare.»
    @wait 900
    ofeliaPo t| Ho misurato quella neve tutti i giorni. Ventidue strumenti. Tutti dall'*alto*.
    | Esce sul balcone, senza cappotto. Si sdraia per terra. Guarda in su.
    @wait 800
    ofeliaPo t| Gira.
    lidiaPo n| Che cosa vuol dire?
    ofeliaPo f| Che fa tardi. ...Va bene. Adesso lo so da sola.
    | Rientra con la neve nei capelli, prende il foglio della bufera, e corregge un numero. «Avete mezza giornata in più di quanto pensassi», dice. «Forse. Dal basso si vede meglio.»` },
  eremoPo: { chi: 'amerigoPo', prima: `lidiaPo n| «All'ingegnere, dovunque sia andato a nascondersi.»
    amerigoPo t| Se è un'accusa, la conosco già. L'ho scritta io. Trenta volte.
    ferminoPo n| La apra.
    amerigoPo t| L'ho progettata io, quella volta. L'ho rifatta in legno centododici volte. Regge *sempre*. In legno regge sempre!`,
    modi: ['«La leggo io. Lei continui a incollare.»', '«Può anche non aprirla. Ma è sua.»'], fa: [`| Lui riprende i fiammiferi. Gli tremano le dita. Lidia legge piano, per non spostarli.`, `| Amerigo la gira. La rigira. La annusa. Poi la apre in fretta, come si strappa un cerotto.`],
    poi: `lidiaPo n| «Ingegnere, non faccia sciocchezze. La volta era buona. Ha tenuto tutta la notte. Siamo usciti in dodici, sani, lo sa? Poi abbiamo sentito un ragazzino che piangeva, dentro. Il figlio del cuoco, che si era infilato per gioco. Siamo rientrati noi. È stato lì che è scesa la montagna, non la volta.»
    @wait 900
    amerigoPo s| ...Siete *usciti*?
    lidiaPo n| «Il ragazzino l'abbiamo spinto fuori dal cunicolo dell'aria. Dev'essere arrivato. Gli dica che non è colpa sua. E non è colpa sua neanche a lei.»
    @wait 1000
    | Amerigo guarda il modellino. Poi ci soffia. Vola via una polvere finissima.
    amerigoPo t| La volta ha tenuto.
    ferminoPo n| Ha tenuto.
    amerigoPo t| Il ragazzino. Il figlio del cuoco. Come si chiamava?
    ferminoPo n| Delfo. Adesso dirige l'ufficio postale.
    @emote lidiaPo !
    ferminoPo n| Non se lo ricorda. O dice di non ricordarselo.` },
};
export const consegna = k => async C => {
  const L = LETTERE[k]; await palco(C, k); await C.fade(0, 400); await D(C, L.prima); const i = await C.choose('Che cosa fai?', L.modi); await D(C, L.fa[i]); C.music('memoria'); await D(C, L.poi); S.flags['data_' + k] = 1; S.flags['modo_' + k] = i; giro().luce = Math.max(0, giro().luce - 1); C.sfx('level'); healAll(); await D(C, `| Consegnata.`);
  if (date().length === 2) await scoperta(C); C.obj(metaPo());
};
async function scoperta(C) {
  set('scopertaPo'); await D(C, `@wait 500
    | Lidia sta scrivendo sul registro. Data della consegna. Data della lettera. Si ferma con la matita alzata.
    lidiaPo n| Fermino. La galleria quando è crollata?
    ferminoPo n| Il dodici gennaio. All'alba.
    @wait 600
    lidiaPo s| Questa è del *tredici*. E l'altra del *quattordici*.
    @wait 900
    | Il fuoco fa un rumore di carta.
    lidiaPo t| Le hanno scritte dopo. Erano vivi. Erano lì dentro, vivi, e *scrivevano*.
    ferminoPo c| È tardi. Conviene muoversi.
    lidiaPo a| E i soccorsi? Perché si sono fermati nel bosco?
    | Fermino sta già stringendo le cinghie di Duchessa. Le stringe una volta di troppo.`);
}

// ================================================================ Il passo
async function passo(C) {
  await palco(C, 'passo'); C.music('brina'); await C.fade(0, 900); await D(C, `| Il passo del Corno. Il vento non soffia: spinge. Fra due pali ci sono delle bandierine, e sotto, nella parete, un buco nero mezzo sepolto.
    lidiaPo n| La galleria.
    ferminoPo n| La galleria.`);
  if (!F('scopertaPo')) await D(C, `| Lidia guarda le buste, per abitudine. Poi le guarda meglio.
    lidiaPo s| Le date. Fermino, qui dice *quattordici* gennaio. È crollata il dodici. Le hanno scritte *dopo*!`); set('scopertaPo');
  await D(C, `ferminoPo t| Si fermi un momento, signorina. Devo dirle una cosa, e devo dirgliela prima che entriamo.
    @wait 700
    ferminoPo t| La borsa non si è persa. L'ho murata io.
    @emote lidiaPo !
    ferminoPo t| Avevo l'orecchio migliore della valle. Riconoscevo la gente dal passo. Così, quella notte, mi hanno messo contro la frana ad ascoltare. Toc, toc, toc. Bussavano. Tutti scavavano, e io dicevo: «Ci sono. Ci sono ancora».
    ferminoPo t| La mattina del secondo giorno hanno smesso. Ho ascoltato per sei ore. Niente. Allora sono sceso al campo e ho detto: «Non c'è più nessuno». L'ho detto *io*. E si sono fermati.
    @wait 900
    ferminoPo t| A primavera la neve si è sciolta. Fuori dal cunicolo dell'aria c'era la borsa. Con le date.
    ${F('smilzaCon') ? '| Smilza guarda la neve. Per una volta non ha niente da vendere.' : '| Duchessa ha smesso di masticare.'}
    lidiaPo t| Erano vivi, quando lei ha detto...
    ferminoPo t| Tredici. Quattordici. Una è del quindici.
    @wait 800
    ferminoPo t| Non potevo portare le lettere senza portare anche questo. Così non ho portato niente. Ho continuato a fare il giro. Trent'anni. Rosalba mi chiedeva: «C'è posta?». E io dicevo: «Domani».`);
  const i = await C.choose('Lidia...', ['«Perché è venuto con me?»', '«Doveva dirglielo.»']); S.flags.modoPasso = i;
  await D(C, [`ferminoPo t| Perché lei ha detto «articolo uno» con una faccia... Io ce l'avevo, quella faccia. Volevo vedere dove l'avevo lasciata.`, `ferminoPo t| Sì.
    @wait 600
    ferminoPo t| Non ha detto «poverino». Grazie. Me lo dicono tutti, «poverino». Per le ginocchia.`][i]);
  await D(C, `@sfx quake ; shake 1
    | La montagna si scrolla. Dal pendio si stacca qualcosa di bianco, e ha le *dita*.
    lidiaPo d| Dopo! Ne parliamo dopo! Adesso stia *dietro* di me!
    ferminoPo d| Signorina, su questo passo ci sono caduto prima che lei nascesse. *Accanto*.`);
  await C.battle('valangaPo'); healAll(); set('passatoPo'); await D(C, `| La neve si siede, tutta insieme, come una folla stanca. Il sentiero da cui siete venuti è sparito. L'ingresso della galleria, invece, adesso è libero.
    lidiaPo n| È aperta.
    ferminoPo n| Trent'anni che la guardo da qui. Non si era mai aperta.
    | Toc. Toc. Toc.
    lidiaPo s| Questo l'ha sentito.
    @wait 600
    ferminoPo t| ...Sì. Questo l'ho sentito.`); C.obj(metaPo());
}

// ================================================================ La galleria e Cornovento
async function finale(C) {
  await palco(C, 'galleria'); C.music('miniera'); await C.fade(0, 1100); await D(C, `| Dentro non fa freddo. C'è ancora una lanterna appesa, e un cappotto piegato bene. In fondo, la frana.
    | Su un muretto, incise con un chiodo, ci sono delle righe.
    lidiaPo n| «Primo giorno. Siamo in dodici, aria buona. Si canta.» «Secondo giorno. Si scrive, a turno, che la matita è una.»
    @wait 600
    lidiaPo s| Fermino. Venga a leggere. Venga *lei*.
    ferminoPo n| Non ho gli occhiali.
    lidiaPo n| «Secondo giorno, mattina. Nando dice di smettere di bussare. Gli abbiamo detto che è matto.»
    @emote ferminoPo !
    ferminoPo t| Nando. Mio fratello.
    @sfx quake ; shake 1
    | Toc.
    @wait 500
    | Toc.
    @wait 500
    | Il terzo colpo non viene dalla frana. *È* la frana. Si alza. Ha un casco d'ottone in testa, e una lampada accesa da trent'anni.
    lidiaPo s| Che cos'è?
    ferminoPo d| È quello che ho lasciato qui.`);
  await C.battle(F('smilzaCon') ? 'colpoPo' : 'colpoDuePo'); healAll(); await palco(C, 'dopoGalleria'); C.music('memoria'); await C.fade(0, 900); await D(C, `| Le pietre tornano pietre. La lampada rotola un poco, e si ferma contro un sasso. È ancora accesa. Non c'è più nessun rumore.
    lidiaPo n| Fermino? Si è fatto male?
    ferminoPo t| No. Sto ascoltando.
    lidiaPo n| E che cosa sente?
    ferminoPo t| Niente. È la prima volta in trent'anni.`); set('colpoGiuPo');
}
// La settima lettera si apre quando si vuole, raccogliendo la lampada
export const GALLERIA = {
  murettoPo: `| Sotto le righe c'è una fila di stanghette, una per giorno. Le prime sono profonde. L'ultima si vede appena.\nlidiaPo t| Sono quattro.`,
  franaPo: `| La frana. Adesso sono soltanto sassi.`,
  cappottoPo: `| Il cappotto, piegato bene. In tasca c'è un pezzo di pane avvolto in un fazzoletto. Qualcuno l'aveva messo da parte per un altro.`,
};
export async function lettera(C) {
  await palco(C, 'dopoGalleria'); C.music('memoria'); await C.fade(0, 900); await D(C, `| Lidia raccoglie la lampada e la tiene alta. Fermino guarda la fiamma, non lei.
    ferminoPo t| La settima lettera.
    lidiaPo n| Quella con la macchia.
    ferminoPo t| Non è una macchia. È il mio nome. L'ho coperto io, con l'inchiostro. Non l'ho mai aperta. So chi l'ha scritta, e so che cosa mi dice.
    lidiaPo n| Lo sa, o lo pensa?
    @wait 1000
    | Lui gliela dà. Gli trema la mano. Lei la apre, e si avvicina alla lanterna.
    lidiaPo n| «Fermino, vecchia talpa. Lo so che sei tu, là fuori, con l'orecchio sul sasso. Sei l'unico che si sente anche quando sta zitto.»
    lidiaPo n| «Adesso smettiamo di bussare. L'ho deciso io, e gli altri sono d'accordo. Il soffitto si muove. A ogni colpo di piccone, dalla vostra parte, qui scende un po' di montagna. Se continuate, viene giù tutto, e sotto ci siete *voi*. Siete in quaranta. Noi in dodici. So fare i conti anch'io.»
    @wait 900
    lidiaPo t| «Tu ci sentirai smettere, e dirai che non c'è più nessuno. È quello che ti chiedo. Non te lo posso chiedere prima, perché tu continueresti a scavare con le unghie. Scusami. È uno scherzo brutto. Dillo, falli scendere, e va' a casa.»
    @wait 1100
    | Fermino si siede per terra, piano, come uno a cui abbiano tolto lo zaino.
    ferminoPo t| Lo hanno fatto apposta.
    lidiaPo t| «Quarant'anni ne devi campare ancora. Almeno. Porta la posta. Nando.»
    @wait 1000
    ferminoPo t| Trenta ne ho campati. E la posta non l'ho portata.
    lidiaPo n| Siamo ancora in orario. Ha detto quaranta.
    @wait 900
    @sfx knock
    | Toc. Toc. Toc.
    @wait 600
    | Non viene dalla frana. Viene da *dietro*. È un piccone.
    ${F('smilzaCon') ? 'smilzaPo s| C\'è gente! Dall\'altra parte! C\'è gente che *scava*!' : 'lidiaPo s| C\'è gente! Dall\'altra parte! C\'è gente che *scava*!'}
    @wait 400
    | Fermino prende il bastone. Lo guarda. Poi si alza, va alla parete, e bussa.
    @sfx knock ; shake .3
    | Tre volte.`);
  await paese(C);
}
async function paese(C) {
  await C.fade(1, 1000); await palco(C, 'corno'); C.music('speranza'); await C.fade(0, 1200); await D(C, `| Cornovento ha trentuno abitanti, e stamattina hanno tutti una pala in mano.
    saturninaPo n| Abbiamo sentito bussare. Da dentro la montagna. Dopo trent'anni. Che cosa dovevamo fare, metterci a letto?
    lidiaPo n| Buongiorno. Posta.
    @wait 800
    | Nessuno ride. Poi ridono tutti, e qualcuno piange, e in mezzo c'è una mula che mangia un cappello.
    saturninaPo n| La strada d'inverno. Avete aperto la strada d'inverno. Trent'anni che da novembre a maggio non vediamo un'anima.
    ${F('smilzaCon') ? `| Fra la gente, Saturnina vede uno zaino. Sotto lo zaino vede due gambe.
    saturninaPo s| *Ginevra?*
    smilzaPo n| Ciao, mamma. Il negozio di stoffe va... Non c'è nessun negozio di stoffe.
    saturninaPo n| Lo so.
    smilzaPo s| Come, lo sai?
    saturninaPo n| Mi hai mandato sei paia di calze di contrabbando. Con il *listino*.
    @passo saturninaPo smilzaPo 2
    saturninaPo t| Sei dimagrita.
    smilzaPo t| Mi chiamano Smilza, mamma.` : ''}
    | Lidia apre la borsa. Ne resta una. È la più grossa. «A tutti, Cornovento.»
    lidiaPo n| Questa bisogna leggerla forte. Ci siete tutti?
    saturninaPo n| Mancano quelli che hanno il pane in forno. Suona la campana, che arrivano.`); set('ultimaPo');
}
// La lettera per tutto il paese: si legge quando si suona la campana
export async function perTutti(C) {
  const n = date().length; C.sfx('bell'); await C.wait(900); await palco(C, 'corno'); C.music('speranza'); await C.fade(0, 900); await D(C, `| Arrivano tutti. Uno ha ancora la farina fino ai gomiti.
    lidiaPo n| «Siamo in dodici, e a casa nostra siete in tanti. Una lettera per uno non bastava la carta. Così scriviamo i nomi, e chi legge li dica forte, che la valle è lunga.»
    | Li legge. Dodici. A ogni nome, da qualche parte nella piazza, qualcuno dice: «Eccolo».
    lidiaPo n| «...Nando Arbel. E io che scrivo, che ho la calligrafia migliore. Ottorino Arnò.»
    @wait 1100
    | La voce le si ferma.
    lidiaPo s| Arnò.
    saturninaPo n| Come hai detto che ti chiami, tu?
    lidiaPo t| Lidia. Lidia Arnò. Mia nonna si chiama Irma. Si mette alla finestra. All'ora della...
    @wait 900
    saturninaPo t| Hai la sua faccia. Quella di quando diceva «si fa».
    | C'è una riga in fondo, più piccola. «Irma, di' al ragazzo che se un giorno avrà una bambina non la chiami come me, povera creatura.»
    @wait 700
    lidiaPo t| Lidia *Ottorina* Arnò.
    ferminoPo f| La lettera non è mai arrivata.
    @wait 700
    saturninaPo n| E queste, dove sono state fino a oggi?
    | Trentuno persone guardano la borsa. Fermino si toglie il cappello.`);
  const L = [['Lasciare che parli Fermino', 0], ['«Erano dietro un mobile. Le ho trovate io.»', 1]]; if (n >= 4) L.push(['«C\'è una settima lettera. La legga lei, Fermino.»', 2]);
  const r = L[await C.choose('Che cosa dici?', L.map(q => q[0]))][1]; S.flags.finalePo = r;
  await D(C, [`ferminoPo t| Le ho nascoste io.
    | Racconta tutto. Il sasso, l'orecchio, le sei ore. Non si scusa, perché ha paura che qualcuno lo perdoni troppo in fretta. Quando ha finito, nella piazza si sente solo la neve.
    @wait 900
    saturninaPo n| Mio marito era il quarto della lista.
    ferminoPo t| Lo so.
    saturninaPo n| Trent'anni, Fermino.
    ferminoPo t| Lo so.
    @wait 900
    saturninaPo n| Io sono arrabbiata. Domani sarò ancora arrabbiata. Credo anche giovedì.
    ferminoPo n| È giusto.
    saturninaPo n| Venerdì vieni a pranzo.`, `| È vero. È anche tutto quello che dice.
    @wait 700
    | Fermino la guarda. Apre la bocca. Lei scuote la testa, appena. La gente comincia a passarsi i fogli di mano in mano, e nessuno chiede altro.
    | Più tardi non lo trovano. È seduto davanti alla galleria, con il cappello sulle ginocchia.
    lidiaPo n| Non l'ho fatto per lei. L'ho fatto perché oggi è la *loro* giornata.
    ferminoPo n| E domani?
    lidiaPo n| Domani è la sua. Quando è pronto. Io porto il registro.
    @wait 800
    | Ci mette un anno. Una sera, al rifugio, si alza in piedi e lo dice. Clotilde gli porta una birra. Senza schiuma.`, `ferminoPo s| No. No, quella è...
    lidiaPo n| È posta. È aperta. E l'indirizzo dice «Fermino», ma parla di tutti.
    @wait 800
    | Lui la prende. Tossisce. «Fermino, vecchia talpa», comincia, e la voce gli trema fino a «quaranta». Poi non trema più.
    | Legge che hanno smesso apposta. Che erano d'accordo. Che i quaranta che scavavano, quella mattina, sono tornati a casa per un silenzio regalato.
    @wait 900
    saturninaPo t| Io ero lì. Scavavo. Avevo ventotto anni, e una bambina in fasce.
    ${F('smilzaCon') ? 'smilzaPo s| Ero io?\n    saturninaPo t| Eri tu.' : '| Guarda lontano, verso la valle, dove quella bambina adesso ha un negozio di stoffe. O così dice.'}
    @wait 700
    | Un vecchio in fondo alla piazza batte la pala per terra. Tre volte. Poi un altro. Poi tutti e trentuno.
    @sfx knock ; shake .4
    | La montagna, per una volta, risponde.`][r]);
  await epilogo(C, n, r);
}
async function epilogo(C, n, r) {
  await C.fade(1, 1300); await C.card('Primavera', 'Fondovalle, ufficio postale', 3200); await palco(C, 'ufficioFine'); C.music('villaggio'); await C.fade(0, 1200); const manca = DATE.filter(k => !S.flags['data_' + k]);
  await D(C, `delfoPo n| Signorina Arnò. Il casellario.
    lidiaPo n| L'ho aggiustato.
    delfoPo n| Appunto. Adesso si inceppa alla lettera *D*.
    ${manca.length ? `| ${manca.length === 1 ? 'L\'ultima lettera è arrivata' : 'Le ultime lettere sono arrivate'} ad aprile, con la neve che si scioglieva: ${manca.map(k => ({ mulinoPo: 'Rosalba ha riso per un gatto', segheriaPo: 'alla segheria hanno buttato giù un muro', rifugioPo: 'al rifugio hanno servito dodici birre', osservaPo: 'Ofelia si è sdraiata per terra a guardare in su', eremoPo: 'l\'ingegnere ha soffiato via la polvere da una galleria di fiammiferi' })[k]).join('; ')}. Lidia le ha portate a mano. Tutte.` : '| Sul registro, alla pagina di gennaio, ci sono sei righe e sei firme. Il direttore le ha controllate due volte. Poi è andato alla finestra, e ci è rimasto un pezzo.'}
    ${S.flags.data_eremoPo ? `delfoPo n| Lidia. Il ragazzino che piangeva, quella notte. Quello del cunicolo.
    lidiaPo n| Sì?
    delfoPo t| ...Aveva freddo. Gli hanno dato un cappotto. Era di uno che si chiamava Ettore.` : ''}
    ${F('fedePo') ? '| Al mulino, Rosalba porta un anello che era rimasto trent\'anni in un nido. Dentro c\'è scritto «Dino». Le gazze, da allora, la salutano.' : ''}
    @sfx door`);
  C.spawn('ferminoPo', 8, 10.4, 'up'); await D(C, `@walk ferminoPo 9.4 7.8 60
    ferminoPo n| Sono venuto per la pensione.
    delfoPo n| È il quindici. La pensione è il primo.
    ferminoPo n| Lo so.
    | Si è già messo la tracolla.
    lidiaPo f| Oggi si sale alla segheria, al rifugio e a Cornovento. Quanto ci vuole?
    ferminoPo f| Poco.
    ${F('smilzaCon') ? '| Fuori, Smilza ha dipinto un\'insegna: «Stoffe». Sotto, più piccolo: «e altro». È la prima volta che paga la dogana. Ha chiesto la ricevuta, da incorniciare.' : ''}
    @wait 600
    lidiaPo n| C'è una lettera per mia nonna, in fondo alla borsa. Gliela porto io, domenica.
    ferminoPo n| La domenica non c'è posta.
    @wait 800
    lidiaPo f| Non si sa mai.`);
  C.music(null); C.sfx('door'); await C.wait(1000); await C.fade(1, 1500); await C.card('Posta d\'inverno', `Fine: ${storia('posta').fini[r]}. Lettere in tempo: ${n + 1} su 6`, 5200); chiudi('posta', r); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ Chi si incontra, dopo
export const DOPO = {
  rosalbaPo: () => S.flags.data_mulinoPo ? turns('poRos', `rosalbaPo n| Sul secondo piatto adesso ci mangia chi passa. Oggi tocca alla mula.`, `rosalbaPo f| Mangia tutto tranne l'aringa. Trent'anni, per saperlo.`) : null,
  pinoPo: () => S.flags.data_segheriaPo ? turns('poPino', `pinoPo n| Ho due stufe e una stanza. Mio fratello dice di venderne una. La mia, dice.`, `pinoPo f| Russa. Attraverso il muro non si sentiva.`) : null,
  tilioPo: () => S.flags.data_segheriaPo ? turns('poTilio', `tilioPo n| Gli ho chiesto scusa. Lui mi ha chiesto di che cosa. Non lo sapevo. È andata bene così.`) : turns('poTilio0', `tilioPo n| Se la lettera è per tutti e due, io sono il *primo* dei due. Di undici minuti.`),
  clotildePo: () => S.flags.data_rifugioPo ? turns('poClo', `clotildePo n| Il tavolo dei Dodici da oggi è di chi arriva. Però uno sgabello lo tengo libero. Per Ettore. Che è delicato.`) : null,
  ofeliaPo: () => S.flags.data_osservaPo ? turns('poOfe', `ofeliaPo n| Ventitreesimo strumento: io, per terra. È il più preciso.`, `ofeliaPo n| Se andate al passo, fatelo di mattina. Dopo le tre, la montagna si gira nel letto.`) : null,
  amerigoPo: () => S.flags.data_eremoPo ? turns('poAme', `amerigoPo n| Ho aperto una finestra. Verso la montagna. C'è una bella vista, chi l'avrebbe detto.`, `amerigoPo n| Centotredici. Questa volta faccio la galleria con le persone che *escono*.`) : null,
  delfoPo: () => turns('poDel', `delfoPo n| Quattro giorni, signorina. Poi arriva la bufera. Se non la vedo tornare, le tolgo il timbro.`, `delfoPo n| Fermino non parla mai della galleria. Nemmeno io. È l'unica cosa che abbiamo in comune.`),
};
export const COSE25 = {
  smistaPo: `| Il casellario. Dietro, nel muro, c'è il buco dov'era la borsa. I mattoni sono stati messi con cura, da uno che non era muratore.`,
  saccoPo: `| La posta di oggi: due cartoline, una multa, un pacco che fa «bèè».`,
  macinaPo: `| La macina gira anche senz'acqua, se la spingi. Rosalba dice che d'inverno la spinge lei. Per sentire il rumore di uno che lavora.`,
  tavolaRPo: () => S.flags.data_mulinoPo ? `| Due piatti, tutti e due sporchi.` : `| Due piatti, due bicchieri, due tovaglioli. Uno dei due è piegato da molto, molto tempo.`,
  tramezzoPo: () => S.flags.data_segheriaPo ? `| Un mucchio di assi. Qualcuno ci ha già appeso le camicie, una rossa e una blu.` : `| Il muro di assi. A metà altezza c'è un buchino. È stato fatto da tutte e due le parti.`,
  quadernoPo: `| Il quaderno di chi passa. «Bella serata, poca legna.» «Ho lasciato del formaggio.» «Il formaggio era buono.»
    | Una pagina è di trent'anni fa: «Saliamo in dodici. Al ritorno vi porto una matita nuova, che questa è corta. O. Arnò».
    lidiaPo n| Arnò. ...Sarà un cognome comune, quassù.`,
  dodiciPo: `| Il tavolo dei Dodici. Il legno è consumato solo da una parte: quella dello straccio.`,
  anemoPo: `| Tre coppe d'ottone che girano. Ogni giro è un numero. Ofelia ne ha scritti undici milioni.`,
  carteOPo: `| Fogli e fogli di neve. In un angolo, a pastello, c'è un disegno più vecchio degli altri: un omino con il casco, e una freccia. «Papà».`,
  modelloPo: `| La galleria del Corno, in fiammiferi. La volta è perfetta. Dentro, piccolissimi, ci sono dodici fiammiferi in piedi.`,
  crocePo: `| Una croce senza nome. Chi l'ha messa non sapeva per chi: per i dodici, o per i quaranta che sono scesi.`,
  omettoPo: `| Un ometto di sassi. Chi passa ne aggiunge uno. Fermino ne tira fuori uno dalla tasca. Doveva averlo da un pezzo.`,
};
export const nido = async C => { if (F('fedePo')) return D(C, `| Il nido. Bottoni, una chiave, tre francobolli esteri. Le gazze vi guardano le tasche.`); set('fedePo'); C.sfx('chest'); await D(C, `| Il nido luccica. Bottoni, una chiave, mezzo occhiale. E un anello, sottile, con un nome inciso all'interno.
    lidiaPo n| «Dino».
    ferminoPo t| Se lo toglieva per lavorare. Lo appendeva a un chiodo, fuori dalla galleria.
    lidiaPo n| Le gazze l'hanno tenuto da conto.
    ferminoPo n| Meglio di me.
    | Lidia lo mette nella busta degli oggetti smarriti, e scrive: «Rosalba, al mulino».`); };

CHATS.push(
  { id: 'poNeve', storia: 'posta', t: 'Regolamento', who: ['lidiaPo', 'ferminoPo'], bond: 'vecchiaPo', if: () => F('partitaPo') && !F('passatoPo'), txt: `lidiaPo n| Articolo nove: «Il portalettere non corre».
ferminoPo n| Giusto.
lidiaPo n| Articolo dieci: «Il portalettere non arriva in ritardo».
ferminoPo n| Giusto anche quello.
lidiaPo n| E come si fa?
ferminoPo n| Si parte prima.
lidiaPo n| Prima di quando?
ferminoPo f| Ecco. Ha capito il mestiere.` },
  { id: 'poDogana', storia: 'posta', t: 'Merce proibita', who: ['lidiaPo', 'smilzaPo'], bond: 'franchigiaPo', if: () => F('smilzaCon'), txt: `lidiaPo n| Ma che cosa contrabbandi, di preciso?
smilzaPo n| Zucchero. Sale. Calze.
lidiaPo n| E basta?
smilzaPo n| Una volta un pianoforte.
lidiaPo s| Attraverso il *passo*?
smilzaPo n| A rate.` },
  { id: 'poFiasca', storia: 'posta', t: 'Genziana', who: ['ferminoPo', 'smilzaPo'], bond: 'fiaschettaPo', if: () => F('smilzaCon'), txt: `smilzaPo n| Questa genziana me l'hai comprata tu, tre anni fa.
ferminoPo n| E adesso la bevo.
smilzaPo n| Non l'hai pagata.
ferminoPo n| Ho detto: «Domani».
smilzaPo n| Lo dici sempre a tutti, «domani».
ferminoPo c| ...Sì. Sto cercando di smettere.` },
);
