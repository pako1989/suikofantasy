// Secondo incarico facoltativo di Portoventa, capitolo 2: il rio dei pegni. Le regole comuni sono in incarichi.js, le barche incastrate in src/barche.js.
import { S } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import { ITEMS } from './chars.js';
import { LOOKS } from './looks.js';
import { barche } from '../barche.js';
import '../art/propsI.js';
import { INCARICHI, VESTI, affida, corso, fatto, stato, rifai } from './incarichi.js';
// Come il fischio: mentre in città ci cercano, nessuno chiede favori
const aperto = () => F('portoVisto') && !F('cap4'), calmo = () => aperto() && !(F('fosco') && !F('evasione'));
INCARICHI.push({ id: 'pegni', t: 'Il rio dei pegni', cap: 2, dove: 'Portoventa', premio: 'un nodo', aperto,
  ora: () => F('r_notte') ? 'All\'alba arriva il perito del Banco. Lucietta aspetta sulla riva: bisogna decidere che fare delle barche.' : F('r_torna') ? 'La Pazienza è tornata da sola in fondo al rio. Stanotte bisogna slegare di nuovo le barche, dal palo con la catena, e capire chi ce la riporta.' : F('r_uno') ? 'La Pazienza è fuori. Lucietta aspetta sulla riva del canale di levante.' : 'Lucietta ha riscattato la sua barca, ma è incastrata dietro a tutte le altre. Le chiavi del rio le ha il custode, Bepo, sulla riva del canale di levante.',
  poi: () => F('r_fuori') ? 'Il rio dei pegni è vuoto. Sul registro del Banco, alla voce «barche», c\'è scritto: «Evaporate».' : 'Il rio dei pegni è più ingarbugliato che mai. L\'inventario si è fermato alla terza barca, come ogni anno.' });
LOOKS.luciettaP = { ...LOOKS.donna, skin: '#e8b48c', hair: '#2c2430', style: 'messy', coat: '#c85a48', scarf: '#e8dcc0', skirt: '#34506a', trim: '#e8dcc0', eye: '#5a7a4a' };
LOOKS.bepoP = { skin: '#e8bc98', hair: '#ececf0', style: 'bald', hat: 'ufficiale', hatc: '#4e5e40', beard: '#ececf0', eye: '#4a6a9a', coat: '#4e5e40', tail: 1, trim: '#c8a860', shirt: '#f4eee0', pants: '#33332e', boots: '#5a3a34', old: 1 };
Object.assign(STORY.names, { luciettaP: 'Lucietta', bepoP: 'Bepo' });
ITEMS.nodoB = { name: 'Nodo di Bepo', slot: 'acc', mod: { dif: 8, pv: 20 }, price: 0, d: 'Difesa +8, PV +20. Undici giri di corda. Si scioglie tirando un capo solo, e lui non dice quale.' };

// ---------------------------------------------------------------- Il rio, tre volte
export const RIO = {
  uno: { titolo: 'La Pazienza è in fondo', righe: ['..AEE.', '..A..B', 'XXA..B', '.DD..B', '....CC', '#.....'], chi: 'X', meta: [4, 2], fuori: 1, dice: 'Trascina le barche: vanno solo avanti e indietro. La gialla deve uscire a destra.', fatto: 'Fuori. E non ha toccato nessuno.' },
  due: { titolo: 'Il rio, di notte', righe: ['...KKH', 'E.BBBH', 'EXXG.F', 'CIIG.F', 'CDJJ..', 'CD..AA'], chi: 'X', meta: [4, 2], fuori: 1, case: 'BECJ', dice: 'Piano. La gialla deve uscire a destra, un\'altra volta.', fatto: 'Qualcuno ha tossito. Non era nessuno di voi.' },
  via: { titolo: 'Fuori tutti', righe: ['DDD..C', 'JFFHHC', 'JXXI..', 'GEEIB.', 'GA.IB.', 'GAKKK.'], chi: 'X', meta: [4, 2], fuori: 1, case: 'XDFHEGK', dice: 'La gialla per prima, a destra. Le altre le verranno dietro.', fatto: 'La prima è in mare aperto. Le altre hanno già il remo in acqua.' },
  tappo: { titolo: 'Come un tappo', righe: ['.KKCH.', 'J..CH.', 'J.F.XX', 'G.FBBB', 'G.FIIA', 'DDEEEA'], chi: 'X', meta: [0, 2], case: 'BEFGK', dice: 'Al contrario: la gialla deve tornare in fondo, a sinistra.', fatto: 'Chiuso. Di qui non passa neanche una ricevuta.' },
};
const rio = async (C, k) => { C.end(); const e = await barche(RIO[k]); C.scene(); if (e !== null) S.flags.r_e = (S.flags.r_e || 0) + e; return e; }, segna = (C, k) => { set(k); C.save(); rifai(C); };

const custode = async C => {
  C.scene(); await D(C, `bepoP n| Rio dei pegni. Barche sequestrate dal Banco. Io le custodisco.\naren n| Lucietta ha pagato. Ecco la ricevuta.\nbepoP n| Dodici timbri. È in regola. La barca può uscire.\n@wait 400\naren n| È dietro a tutte le altre.\nbepoP n| Eh.\naren n| Non può spostarle?\nbepoP n| Io custodisco. «Spostare» è un'altra tariffa.\n| Si toglie dal collo una chiave e la appende al palo della catena. Poi si volta a guardare il canale, dalla parte sbagliata.`);
  if (await rio(C, 'uno') === null) return D(C, `bepoP n| Non c'è fretta. Qui la sosta la paga il Banco. È l'unica barzelletta che so.`);
  await D(C, `| La Pazienza esce dal rio piano, senza un graffio. È gialla, piccola, e ha il nome scritto due volte: la prima non ci stava.\nbepoP n| Bella mano.\nbepoP t| ...Bella mano davvero.\nnives n| Ti è sembrato contento?\naren n| No.`); segna(C, 'r_uno');
};
const mattina = async C => {
  C.scene(); await D(C, `luciettaP r| È lei! Guardala! Le hanno lasciato perfino il secchio!\nluciettaP f| Domani mattina alle cinque sono già alla secca. Due anni che pesco con le barche degli altri, e gli altri lo sanno.`); await C.fade(1, 600); await C.card('Il mattino dopo', 'Alle cinque', 2000); await C.fade(0, 600);
  await D(C, `luciettaP a| Non c'è!\naren s| Rubata?\nluciettaP a| Peggio. Custodita.\n| È in fondo al rio, dietro a tutte. Ancora più in fondo di ieri. Il nodo alla prua è fatto benissimo.\nluciettaP n| Io la ricevuta ce l'ho. Dodici timbri. Il Banco le barche le prende di giorno, con la musica. Così lo vedono tutti. Di notte è qualcun altro.\nnives n| Allora stanotte la togliamo di nuovo. E guardiamo chi la rimette.\nluciettaP d| La catena è a quel palo. Io mi metto qui e non dormo.`); segna(C, 'r_torna');
};
const notte = async C => {
  C.scene(); await C.fade(1, 600); await C.card('Quella notte', 'Il canale di levante', 2000); await C.fade(0, 600); await D(C, `| La chiave gira senza rumore. Qualcuno, di recente, ha messo dell'olio.\nnives n| Aren. Le barche hanno i lumi.\naren n| Saranno per chi passa.\nnives n| Sono dentro.`);
  if (await rio(C, 'due') === null) return D(C, `| Le barche tornano a posto da sole, una spinta alla volta. L'acqua, qui, gira sempre dalla stessa parte. Meglio riprovare.`);
  await D(C, `| Una tenda si scosta. Dietro c'è una donna in camicia da notte, con una pentola in mano. Dietro la donna c'è un letto. Sul letto ci sono tre bambini, in ordine di altezza.\n@wait 500\nnives s| ...Buonasera.\n| La donna guarda la barca gialla. Guarda la strada libera fino al mare. Diventa bianca.`);
  await D(C, `bepoP n| Non dovevate vedere. Non è colpa vostra.\n| Bepo è in piedi sulla riva, in pantofole. Ha una corda in mano.\naren n| È lei che la rimette dentro.\nbepoP n| Io.\n@wait 400\nbepoP n| Il Banco sfratta dalle case. È il suo mestiere. Ma una barca pignorata è merce in custodia, e la merce in custodia non si tocca finché non finisce l'inventario. C'è scritto. L'ho letto tutto: ci ho messo un inverno.\nbepoP n| E quello che c'è dentro la merce è merce.\nnives s| Anche le persone.\nbepoP n| Nove famiglie. Le ho messe a registro come «contenuto».`);
  await D(C, `aren n| Ma il perito, quando viene a fare l'inventario...\nbepoP f| Viene una volta l'anno. Con la sua lancia, che è larga. Arriva alla prima barca, alla seconda, alla terza. Poi non passa più. Scrive: «Seguono altre». E torna a pranzo.\nbepoP n| Undici anni che ingarbuglio questo rio. È l'unica cosa che so fare bene. E il pezzo che chiude tutto, quello che se lo togli si apre fino in fondo...\n| Non finisce la frase. Guarda la Pazienza.`);
  await D(C, `luciettaP s| È la mia.\n| Lucietta è uscita dall'ombra. Nessuno sa da quanto era lì.\nluciettaP a| E non poteva dirmelo?\nbepoP t| Lei aveva la ricevuta. Aveva ragione. È difficile parlare con chi ha ragione.\n@wait 500\nbepoP n| Il perito arriva stamattina.`); segna(C, 'r_notte');
};
const fine = async C => {
  if (!F('r_scelto')) {
    await D(C, `| Il cielo comincia a schiarire. Dalle barche esce odore di caffè, poco, diviso in nove.\nluciettaP n| Allora. La barca è mia, e fin qui ci siamo.\nluciettaP n| Se la riporto là in fondo, il rio si chiude, e io torno a pescare con le barche degli altri.\nbepoP n| Io non glielo chiedo.\nluciettaP n| Lo so che non me lo chiede. È quello che mi fa rabbia.\naren n| Oppure?\nluciettaP d| Oppure la mia sta davanti e apre la strada. Oltre la secca il Banco non ha uffici. Nove famiglie, nove barche. Remare sanno remare: sono di Portoventa.`);
    const r = await C.choose('Lucietta guarda Aren. Bepo guarda la corda.', ['«Portiamoli fuori. Tutti.»', '«Chiudiamo il rio. Meglio di prima.»']); if (!r) set('r_fuori');
    await D(C, r ? `luciettaP n| ...Va bene. Tanto, alla secca, il pesce mi conosce a piedi.\nbepoP s| Signora, io...\nluciettaP n| Mi tenga la cima, e non dica niente. Che se dice qualcosa ci ripenso.` : `bepoP s| Fuori? Fuori dove?\nluciettaP n| Fuori. È grande. Me l'hanno sempre detto tutti.\n| La donna con la pentola ha già cominciato a ritirare i panni.`); set('r_scelto'); C.save();
  } else await D(C, `| Il cielo è un poco più chiaro. In fondo al canale si sente già un remo che non è di nessuno di qui.`);
  const v = F('r_fuori'); if (await rio(C, v ? 'via' : 'tappo') === null) { await D(C, `luciettaP n| Respira. Le barche non scappano. È il loro problema.`); return false; }
  if (v) await D(C, `| La Pazienza passa per prima. Dietro viene la barca della pentola, poi quella dei tre bambini, che remano tutti dalla stessa parte. Poi un'altra. Poi un'altra.\n| Nessuno saluta. In questa città si paga anche per il rumore.\n@wait 700\n| Quando arriva la lancia del perito, nel rio c'è solo acqua.\n| «E le barche?», chiede il perito.\nbepoP n| Le ho custodite.\n| «E dove sono?»\nbepoP n| Eh. Fa caldo. Saranno evaporate.\n@wait 400\n| Il perito guarda il cielo di Portoventa, che è grigio. Guarda l'ora. Scrive una parola sola, e va a pranzo.`);
  else await D(C, `| La lancia del perito arriva con il sole. È larga, lucida, e davanti ha un uomo con un registro.\n| Prima barca. Seconda barca. Terza barca.\n@wait 500\n| Spinge. Spinge di traverso. Si alza in piedi, e guarda. Dietro la terza c'è una barca gialla, messa in un modo che sembra impossibile anche a guardarla.\n| Da una tenda esce uno starnuto, piccolo.\naren n| ...Salute.\nnives n| È lui. È raffreddato.\n| Il perito scrive: «Seguono altre». E va a pranzo.`);
  await D(C, v ? `bepoP t| Undici anni a stringere nodi. E bastava che uno si mettesse davanti.\nluciettaP n| Non bastava. Prima ci voleva uno che li tenesse a galla.\n| Bepo guarda il rio vuoto. Poi guarda la corda, e non sa dove metterla.\nluciettaP f| Venga alla secca, domani. Mi serve qualcuno che sappia ormeggiare. Alle cinque.\nbepoP f| ...Alle cinque io sono già sveglio.` : `bepoP n| Signora Lucietta. La sosta, a lei, non la segno.\nluciettaP n| Ci mancherebbe.\n| Alle sue spalle c'è la donna con la pentola. Ha portato il caffè. Dietro di lei c'è un uomo con un remo, e un altro con una rete.\n| «Abbiamo sentito che pesca a piedi», dice la donna. «Noi siamo nove famiglie, e di giorno le barche ci avanzano. Solo le prime tre, si capisce.»\n@wait 400\nluciettaP r| Tre barche! Ne avevo una!`);
  const ben = (S.flags.r_e || 0) <= 48; await D(C, `bepoP n| Tenete. L'ho fatto stanotte, che non dormivo. Undici giri, uno per anno.${ben ? '\nbepoP n| E questa è la mancia del Banco. Undici anni di mance. Non sapevo a chi darla: non volevo che portasse sfortuna.' : ''}`); C.give('nodoB', 1); C.gold(ben ? 110 : 70); return true;
};
const lucietta = affida('pegni', `luciettaP a| Due anni! Due anni per pagare una barca che era già mia!\n| Sventola una ricevuta lunga un braccio. Ha dodici timbri, e l'ultimo è il timbro per l'uso dei timbri.\naren n| Però ha finito.\nluciettaP n| Ho finito. Adesso la Pazienza è libera. «Può ritirarla quando vuole», mi dicono.\n@wait 300\nluciettaP a| È là in fondo. Vede? Quella gialla. Dietro a tutte le altre.\nluciettaP n| Mi servono delle braccia, e qualcuno che ragioni al contrario. Io, quando mi arrabbio, ragiono solo in avanti.`,
  `luciettaP f| Bravo. La chiave ce l'ha Bepo, il custode, qui più giù. È una persona gentile. È la cosa che mi innervosisce di più.`, `luciettaP n| Fa niente. Resto qui e la guardo. Guardare, per ora, è gratis.`,
  () => F('r_torna') ? `luciettaP n| La catena è a quel palo, più giù. Io mi nascondo qui. Mi vede?\naren n| Sì.\nluciettaP n| Allora di notte.` : `luciettaP n| Bepo è qui più giù, lungo la riva. Se le dice «eh», insista.`, () => F('r_notte'), fine,
  C => turns('lucietta' + (F('r_fuori') || 0), ...(F('r_fuori') ? [`luciettaP f| Alla secca, la sera, adesso si vedono nove lumi. Il pesce si è lamentato. È un buon segno.`, `luciettaP n| Bepo ormeggia così bene che la mattina ci metto mezz'ora a partire.`] : fatto('pegni') ? [`luciettaP f| Tre barche! E i tre bambini remano tutti dalla stessa parte. Giriamo in tondo, ma giriamo forte.`, `luciettaP n| La Pazienza sta bene, là in fondo. Ci hanno messo un geranio.`] : [`luciettaP n| Se vede una barca gialla che si muove, urli.`]))(C));
const bepo = C => {
  if (corso('pegni') && !F('r_uno')) return custode(C);
  if (fatto('pegni')) return turns('bepo' + (F('r_fuori') || 0), ...(F('r_fuori') ? [`bepoP n| Custodisco l'acqua. È tranquilla. Non fa domande, e non ha bisogno di coperte.`, `bepoP f| Il Banco mi ha chiesto se voglio un altro rio. Ho detto che ci penso. Ci penso da un'altra parte, però: alle cinque.`] : [`bepoP f| Ho aggiunto un nodo. Così, per bellezza.`, `bepoP n| Il contenuto della quarta barca ha compiuto sei anni. A registro ho scritto: «Aumentato di valore».`]))(C);
  return D(C, F('r_notte') ? `bepoP n| Decidete voi. Io, a decidere, sono lento. Undici anni, ci ho messo.` : F('r_torna') ? `bepoP n| La barca gialla? È custodita.\n@wait 300\nbepoP t| La signora è molto arrabbiata?` : F('r_uno') ? `bepoP n| Bella mano. Sì.\n| Sta contando i lumi sull'acqua. Quando si accorge che lo guardate, smette.` : `bepoP n| Rio dei pegni. Si può guardare. Toccare è un'altra tariffa.`);
};

VESTI.push((m, W) => {
  if (m !== 'portoventa' || S.storia || !aperto()) return; const st = W.stage, p = st.prop('catenaP') || st.addProp('catenaP', 39.4, 31.8, { id: 'catenaP' }), serve = calmo() && corso('pegni') && F('r_torna') && !F('r_notte');
  p.act = serve ? { l: 'Slega', run: notte } : { l: 'Guarda', run: C => D(C, fatto('pegni') && F('r_fuori') ? `| Una catena che non chiude più niente. Qualcuno ci ha steso ad asciugare un calzino.` : `| Un palo con una catena. «Banco di San Corsaro, deposito natanti. La sosta non autorizzata si paga. Quella autorizzata, anche.»`) }; p.segno = serve ? 1 : 0;
  const via = fatto('pegni') && F('r_fuori'); for (const [id, x, y] of [['chiattaP1', 36.6, 30.8], ['chiattaP2', 36.2, 33.2]]) { const c = st.prop(id); if (via) { if (c) st.props = st.props.filter(q => q !== c); } else if (!c) st.addProp('chiattaP', x, y, { id }); }
});
const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (m !== 'portoventa' || S.storia || !calmo()) return L; const c = corso('pegni'), di = F('r_uno') && !F('r_torna');
  L.push({ look: 'luciettaP', x: 40, y: 26.6, dir: 'left', segno: !stato('pegni') || c && (di || F('r_notte')), talk: C => c && di ? mattina(C) : lucietta(C) });
  L.push({ look: 'bepoP', x: 40, y: 29.4, dir: 'left', segno: c && !F('r_uno'), talk: bepo }); return L;
};
