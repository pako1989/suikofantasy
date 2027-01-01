// Quarto incarico del capitolo 3, alla Rocca, da quando si torna con la nave: il banco di Teo. Le regole comuni sono in incarichi.js, lo sportello in ../sportello.js. ATTENZIONE: contiene la trama.
// Fermi nella storia: la prima risata di Teo dura quattro secondi (story37.js) e Latta le tiene in un cassetto; Latta non mente; che cosa c'è nella sua pietra si scopre nel capitolo 4, e qui non si dice.
// S.flags: i_domani, tq_dorme (il cacciavite è nascosto), tq_banco (le due consegne), tq_scelta (1 lo dice, 2 lo fa sentire); tqN è com'è andata allo sportello.
import { S } from '../state.js';
import { T } from '../util.js';
import { STORY, D, F, set } from './story.js';
import { ITEMS } from './chars.js';
import { CHATS } from './chats.js';
import { sportello } from '../sportello.js';
import { regia, palco } from './scene3.js';
import { INCARICHI, accetta, chiudi, corso, fatto, stato, VESTI } from './incarichi.js';

const aperto = () => F('volo') && F('evasione') && !F('fine3') && !F('cap4');
INCARICHI.push({ id: 'domani', t: 'Pronto per domani', cap: 3, dove: 'Rocca Sommersa', premio: 'un cacciavite', aperto,
  ora: () => F('tq_banco') ? 'La sera Teo va vicino al sasso grande, in fondo alla Rocca, a nord. Ha un quaderno. Guarda, e conta.' : F('tq_dorme') ? 'Teo dorme. Davanti al suo banco, alla Rocca, c\'è la fila: aveva detto «domani», e adesso è domani.' : 'Teo aggiusta le cose di tutti e non dorme da quattro notti. Latta vorrebbe un furto: il cacciavite. È sul banco, alla Rocca.',
  poi: () => S.flags.tq_scelta === 2 ? 'Teo ha sentito la sua prima risata. Dice che non è lui. Latta ha le prove.' : 'Latta ha detto a Teo che cosa sono quei quattro secondi. Dal banco è sparito il cartello «domani».' });
ITEMS.cacciaviteTq = { name: 'Cacciavite di Scorta', slot: 'acc', mod: { atk: 6, pv: 20 }, price: 0, d: 'Attacco +6, PV massimi +20. È quello di riserva. L\'altro non si perde: c\'è chi lo trova.' };

// Le due consegne. I cartellini sono caduti: restano le cose, e chi le vuole indietro
export const CONSEGNE = {
  sergente: { titolo: 'Il banco di Teo', chi: 'sergente', dice: '«Ritiro un oggetto. È personale.»', giusta: 'sveglia', par: 2, fatto: '«...Quella. Non una parola, Solvane.»',
    schede: { macinino: { n: 'Macinino', t: ['di ferro', 'gira', 'sta in cucina'] }, lanterna: { n: 'Lanterna', t: ['di vetro', 'fa luce', 'si usa fuori'] }, sveglia: { n: 'Sveglia', t: ['di ferro', 'suona', 'sta in tenda'] }, scatola: { n: 'Scatola a musica', t: ['di legno', 'suona', 'sta in tenda'] }, ombrello: { n: 'Ombrello', t: ['di tela', 'si apre', 'si usa fuori'] }, cassetta: { n: 'Cassetta per lettere', t: ['di legno', 'si apre', 'sta in tenda'] }, girarrosto: { n: 'Girarrosto', t: ['di ferro', 'gira', 'si usa fuori'] }, campanaccio: { n: 'Campanaccio', t: ['di ferro', 'suona', 'si usa fuori'] } },
    domande: [
      { t: 'Di che cosa è fatta?', r: '«Della stessa cosa dei cancelli. D\'inverno non va leccata. Lo dico perché Pico.»', si: ['macinino', 'sveglia', 'girarrosto', 'campanaccio'], no: 'I cancelli sono di ferro. Questo no.' },
      { t: 'Che cosa fa?', r: '«Rumore. Sempre quando non lo si vuole. È il suo dovere.»', si: ['sveglia', 'scatola', 'campanaccio'], no: 'Questa cosa non fa nessun rumore.' },
      { t: 'Dove la tiene?', r: '«Vicino all\'orecchio sinistro. Il destro lo lascio libero per gli attacchi.»', si: ['sveglia', 'scatola', 'cassetta'], no: 'L\'orecchio sinistro di Holt sta in tenda.' },
      { t: 'Da quando è rotta?', r: '«Da quattro giorni. Da allora non chiudo occhio. Ho paura di non svegliarmi.»', si: ['sveglia', 'scatola', 'campanaccio'], no: 'Non c\'entra con lo svegliarsi.' }] },
  bimba: { titolo: 'Il banco di Teo', chi: 'bimba', dice: '«Devo prendere la mia cosa. Che però non è mia.»', giusta: 'lanterna', par: 2, fatto: '«Sì! È di Grigio. Ha paura del buio, ma lo dice solo a me.»',
    schede: { lanterna: { n: 'Lanterna', t: ['di vetro', 'fa luce', 'si usa fuori'] }, occhiali: { n: 'Occhiali', t: ['di vetro', 'si aprono', 'stanno in tenda'] }, clessidra: { n: 'Clessidra', t: ['di vetro', 'si gira', 'sta in cucina'] }, candeliere: { n: 'Candeliere', t: ['di ferro', 'fa luce', 'sta in tenda'] }, ombrello: { n: 'Ombrello', t: ['di tela', 'si apre', 'si usa fuori'] }, girarrosto: { n: 'Girarrosto', t: ['di ferro', 'gira', 'si usa fuori'] }, campanaccio: { n: 'Campanaccio', t: ['di ferro', 'suona', 'si usa fuori'] }, macinino: { n: 'Macinino', t: ['di ferro', 'gira', 'sta in cucina'] } },
    domande: [
      { t: 'Di che cosa è fatta?', r: '«Di quella cosa che si vede di là. Quella dove non devo più tirare i sassi.»', si: ['lanterna', 'occhiali', 'clessidra'], no: 'Di là non si vede niente.' },
      { t: 'Che cosa fa?', r: '«Di giorno niente. Di giorno si annoia.»', si: ['lanterna', 'candeliere'], no: 'Questa di giorno ha da fare.' },
      { t: 'Dove la usi?', r: '«Davanti alla grotta. Dove comincia il buio grosso.»', si: ['lanterna', 'ombrello', 'girarrosto', 'campanaccio'], no: 'Il buio grosso è fuori. Questa sta dentro.' },
      { t: 'Si rompe facilmente?', r: '«Ma no! L\'ho rotta solo tre volte.»', si: ['lanterna', 'occhiali', 'clessidra', 'ombrello'], no: 'Per romperla tre volte ci vorrebbe un mulo.' }] },
};
const consegna = async k => { const r = await sportello(CONSEGNE[k]); S.flags.tqN = (S.flags.tqN || 0) + r.v; return r.v; };

// Latta, Teo e Fosco possono essere già lì, in squadra, o da chiamare
const metti = (C, k, x, y, d, o) => { if (C.W.get(k)) C.place(k, x, y, d); else C.spawn(k, x, y, d, { compagno: 1, nopet: 1, ...o }); };
const banco = C => { const st = C.W.stage; st.addProp('bancoTq', 22.4, 15.6, { id: 'bancoTq' }); if (!st.prop('lettoTq')) st.addProp('lettoTq', 25.2, 13.5, { id: 'lettoTq', nofoot: 1 }); };
const BANCO = { map: 'rocca', x: 21, y: 18.2, dir: 'up', buio: 1, cam: [22.2, 15.8] };
const PALCO = {
  fila: palco({ ...BANCO, cast: [['oste', 24.6, 16.6, 'left'], ['cuoco', 26, 15.2, 'left'], ['bimba', 25.2, 17.8, 'left']], prima: C => { banco(C); metti(C, 'teo', 22.4, 14.2, 'down'); metti(C, 'latta', 18.9, 16.4, 'right'); } }),
  sera: palco({ ...BANCO, env: 'roccaN', cast: [['oste', 18.4, 14.6, 'right', { pose: 'sit' }]], prima: C => { banco(C); metti(C, 'teo', 22.4, 14.2, 'down'); metti(C, 'latta', 19.6, 15.8, 'right'); } }),
  mattina: palco({ ...BANCO, x: 20.2, y: 16.4, dir: 'right', cast: [], prima: C => { banco(C); metti(C, 'latta', 22.4, 14.2, 'down'); metti(C, 'teo', 25.2, 14, 'down'); C.pose('teo', 'sitc'); } }),
  sasso: palco({ map: 'rocca', x: 19.4, y: 10.6, dir: 'up', buio: 1, env: 'roccaN', cam: [20.8, 9.2], prima: C => { /* la tavola e la bacheca coprirebbero chi guarda */ C.W.stage.props = C.W.stage.props.filter(p => p.k === 'torcia' || !(p.x / T > 16 && p.x / T < 23 && p.y / T > 11 && p.y / T < 14.4)); C.W.stage.addProp('quadernoTq', 19.4, 9.6, { id: 'quadernoTq' }); metti(C, 'latta', 23, 11.4, 'up'); metti(C, 'teo', 25.2, 12.4, 'left'); for (const k of ['latta', 'teo']) C.W.get(k).hidden = true; } }),
};
const NASCONDIGLI = [
  ['Nella pentola di Fosco', `| Venti minuti dopo.
fosco n| Giovane Teo. Credo che questo non sia un osso.
teo r| Eccolo! Grazie! Sa di cipolla!
| Avvita più in fretta di prima. Dice che la cipolla scivola meglio.`],
  ['In tasca ad Aren', `| Dieci minuti dopo.
teo n| Aren, hai un cacciavite in tasca.
aren n| ...È vero.
teo s| È identico al mio!
@wait 500
teo r| È il mio!
| Ringrazia tre volte. Aren si vergogna quattro.`],
  ['Dietro la cascata', `| Mezz'ora dopo.
teo r| Era dietro la cascata! Ci sono andato a lavarmi la faccia, per non dormire!
latta t| IL PIANO HA AIUTATO IL PROBLEMA.`],
  ['Sotto il cuscino di Teo'],
];

const SCENE = [
  { id: 'fila', run: async C => {
    await PALCO.fila(C); C.music('rocca'); await C.fade(0, 500);
    await D(C, `| Un'asse su due barili. Sopra ci sono undici cose rotte. Davanti c'è la fila.
teo n| Avanti! Pronto per domani!
oste n| È il girarrosto. Gira, ma all'indietro. La carne torna cruda.
teo n| Interessante. Domani!
cuoco n| Il macinino, ragazzo. Macina per un po', poi si offende.
teo n| Domani!
bimba n| La mia è la più urgente. Però non è mia.
teo c| Doma...
@pose teo sitc
@wait 900
| Teo si è addormentato nel mezzo della parola.
@pose teo -
teo s| ...ni! Domani! Ero sveglio!`);
    await D(C, `| Una mano di lamiera tocca la spalla di Aren. Molto piano.
latta n| VOLUME MINIMO. MI SERVE UN FAVORE.
aren n| Ti sentono tutti, Latta.
latta n| ALLORA PARLO DEL TEMPO. È COPERTO.
aren n| Siamo in una grotta.
latta n| COPERTISSIMO. VORREI COMMISSIONARE UN FURTO.
@wait 400
aren s| Un furto?
latta n| IL CACCIAVITE DI TEO. LO PERDE OTTO VOLTE AL GIORNO. IO GLIELO TROVO SEMPRE.
latta t| NON DORME DA QUATTRO NOTTI. SENZA CACCIAVITE, FORSE, SI FERMA.
aren n| E perché non lo nascondi tu?
latta n| SE MI CHIEDE DOV'È, IO RISPONDO. SONO FATTO MALE. PERÒ POSSO NON SAPERLO.`);
    if (await C.choose('Accettare l\'incarico?', ['Volentieri', 'Adesso no'])) { await D(C, `latta n| CAPISCO. ALLORA PARLAVO DAVVERO DEL TEMPO.`); return; }
    await D(C, `latta f| GRAZIE. QUANDO LO FATE, AVVISATE. MI GIRO.
aren n| Basta che chiudi gli occhi.
latta n| NON HO LE PALPEBRE. MI GIRO.`); accetta(C, 'domani');
  } },
  { id: 'furto', run: async C => {
    await PALCO.sera(C); C.music('rocca'); await C.fade(0, 500);
    await D(C, `| È sera. In fila non c'è più nessuno, e Teo avvita ancora.
aren n| Latta. Girati.
@face latta left
latta n| MI SONO GIRATO. NON VEDO NIENTE. VEDO GUALTIERO.
oste n| Buonasera.
| Teo si china a raccogliere una molla. Il cacciavite resta solo sul banco.
@sfx ok`);
    const via = []; for (;;) {
      const L = NASCONDIGLI.filter((_, i) => !via.includes(i)), r = await C.choose(via.length ? 'E adesso, dove?' : 'Dove lo nascondi?', L.map(q => q[0])), q = L[r]; if (!q[1]) break;
      via.push(NASCONDIGLI.indexOf(q)); await C.fade(1, 350); await C.wait(300); await C.fade(0, 350); await D(C, q[1]);
    }
    await D(C, `| Il letto di Teo è una stuoia, con una coperta piegata bene. Sulla coperta c'è la polvere di quattro giorni.
@wait 400
| Teo cerca sotto l'asse. Nei barili. Nel cappello di un soldato, con il soldato sotto.
teo n| Latta! Dov'è il cacciavite?
@face latta right
latta n| NON LO SO.
teo s| Come, non lo sai?
latta f| È LA PRIMA VOLTA. È UNA SENSAZIONE FRESCA.
teo n| L'ho cercato dappertutto! Manca solo... no. Lì non ci vado da lunedì.`);
    await C.walk('teo', 25.2, 14, 60); C.face('teo', 'down'); await D(C, `| Alza il cuscino.
teo r| Trovato! Era a letto!
@pose teo sit
| Si siede per guardarlo meglio. Si appoggia un momento. Solo un momento.
@wait 900
@pose teo sitc
@wait 700
latta n| TEO?
| Niente.
latta n| DORME. HA LA BOCCA APERTA.
@wait 400
latta f| È IL RUMORE PIÙ BELLO DELLA GIORNATA. LO ARCHIVIO.
oste n| E domani, chi apre?
| Gualtiero indica il banco. Undici cose aggiustate, tutte promesse per domani.
latta n| NON AVEVO PREVISTO IL DOMANI.`);
    set('tq_dorme');
  } },
  { id: 'banco', run: async C => {
    await PALCO.mattina(C); C.music('rocca'); await C.fade(0, 500);
    await D(C, `| La mattina dopo la fila c'è già. Teo dorme da undici ore, e nessuno alza la voce. Nemmeno Lina.
| Le cose sono pronte. I cartellini, invece, sono tutti per terra. Teo li aveva attaccati con la minestra.
latta n| IO SO AGGIUSTARE. NON SO INDOVINARE.
aren n| Io chiedo, tu porgi.
latta n| AVANTI IL PRIMO. VOLUME MINIMO.`);
    C.spawn('sergente', 25.6, 18.6, 'left'); await C.walk('sergente', 23, 17.4, 60); C.face('sergente', 'up'); await D(C, `sergente n| Solvane. Ritiro un oggetto.
aren n| Quale, sergente?
sergente n| È personale.`);
    const a = await consegna('sergente');
    await D(C, `| Holt nasconde la sveglia sotto il mantello. Il mantello si mette a suonare.
@sfx bell
@emote sergente !
@wait 500
| Tutti guardano Teo. Teo si gira dall'altra parte, e continua.
sergente n| ${a === 2 ? 'Servizio rapido. Lo metto a rapporto.' : 'Funziona. Purtroppo.'}`);
    await C.walk('sergente', 26.6, 18.6, 70); C.remove('sergente'); C.spawn('bimba', 25.6, 18.6, 'left'); await C.walk('bimba', 23, 17.4, 70); C.face('bimba', 'up'); await D(C, `bimba n| *Ciao. Parlo piano.*
latta n| *ANCH'IO.*
| Trema un bicchiere.`);
    const b = await consegna('bimba');
    await D(C, `bimba n| Quando si sveglia, digli che non si è rotta da sola. Non volevo che si sentisse in colpa.
latta n| TEO SI SENTE IN COLPA PER LE LANTERNE?
bimba n| Per tutto! Mi ha detto: «Se non la so aggiustare, che inventore sono?»${b === 2 ? '\nbimba f| Siete bravi. Quasi come lui. Però lui fa anche le facce.' : ''}`);
    await C.walk('bimba', 25.6, 18.8, 70); C.remove('bimba');
    await C.fade(1, 400); metti(C, 'fosco', 24.6, 16.6, 'left'); await C.fade(0, 400);
    await D(C, `| A mezzogiorno il banco è vuoto. Arriva Fosco, con una scodella coperta.
fosco n| Per il ragazzo. La lascio qui, che si raffreddi con calma.
aren n| Lo sapevi, che non dormiva?
fosco n| Di notte viene a scaldarsi le mani alla mia pentola, giovane Aren. Gli ho chiesto che cosa aggiustasse, a quell'ora.
fosco n| Mi ha risposto: «Niente. Mi alleno.»
@emote latta ?
latta s| SI ALLENA A CHE COSA?
@wait 400
fosco c| Ho passato ventidue anni con gente che mi nascondeva qualcosa. Si guardavano sempre le mani. Lui invece guarda lei, signor Latta.
fosco n| La sera va vicino al sasso grande, in fondo. Ha un quaderno. Guarda, e conta.`);
    set('tq_banco');
  } },
  { id: 'sasso', run: async C => {
    await PALCO.sasso(C); C.music('memoria'); await C.fade(0, 600); const W = C.W;
    await D(C, `| Per terra, in un angolo buio vicino al sasso, c'è un quaderno aperto. È di Teo: ci sono più frecce che parole.
| «Sera 1. Latta si ferma davanti al sasso. Luce bassa. Lo chiamo, non risponde. 4 secondi. Poi riparte.»
| «Sera 2. 4 secondi. Cambiata la molla del collo. Sera 3. 4 secondi. Cambiato tutto il collo.»
| «Sera 6. 5 secondi. *Cinque.*»
@wait 600
| In fondo c'è un elenco. Macinino, fatto. Girarrosto, fatto. Sveglia, fatta.
| E sotto, calcando: «Se imparo ad aggiustare tutto, so aggiustare anche lui.»`);
    W.get('latta').hidden = false; await C.walk('latta', 21.2, 9.2, 55); C.face('latta', 'left'); await D(C, `latta n| QUESTO SONO IO.
@wait 400
aren t| È vero? Ti fermi?
latta n| SÌ. OGNI SERA. QUI.
aren t| Latta. Sei rotto?
latta s| NO.
| Detto da lui è un colpo di campana. In fondo alla Rocca, una coperta vola via.`);
    W.get('teo').hidden = false; await C.walk('teo', 23.2, 9.4, 120); C.face('teo', 'left'); await D(C, `teo s| Il cacciavite! Cioè, il banco! Che giorno è?
| Poi vede il quaderno, e smette di avere fretta.
teo t| Quello era nascosto.
latta n| C'È SCRITTO CHE MI FERMO.
teo t| Quattro secondi. Ti chiamo, e non mi senti. L'altra sera erano cinque.
teo t| Ho guardato tutto. Le valvole, la bobina, il collo. È tutto a posto. E se è tutto a posto e ti fermi lo stesso, vuol dire che non so che cos'è.
teo a| Allora mi alleno! Su tutto! Così, quando succede davvero, lo so fare!
@wait 700
| Latta apre un cassetto che ha nel fianco. Lo richiude. Guarda Aren.`);
    const r = await C.choose('Latta sa che cosa sono quei secondi.', ['«Diglielo tu.»', '«Apri il cassetto.»']); S.flags.tq_scelta = r + 1;
    if (!r) await D(C, `latta n| NON È UN GUASTO. È UNA RISATA.
teo s| Una che?
latta n| LA TUA PRIMA. TI ERA ARRIVATA UNA SCARICA SUL NASO. DURA QUATTRO SECONDI.
latta n| LA SERA VENGO QUI, DOVE NON PASSA NESSUNO, E LA RIASCOLTO.
teo n| E perché non mi rispondi?
latta n| PERCHÉ STAI RIDENDO. NON TI VOGLIO INTERROMPERE.`);
    else { await D(C, `| Il cassetto si apre. Dentro c'è una voce piccola, che gracchia un po'.
| «Hai fatto *din!* Sul mio naso!»
| Poi una risata, con un grugnito in mezzo.`); C.sfx('bell'); await D(C, `@wait 900
| Quattro secondi. La luce nel petto di Latta si abbassa. Poi torna su.
teo s| ...Chi è?
latta n| TU. LA PRIMA.
teo s| Io non rido così!
latta n| RIDI ESATTAMENTE COSÌ. HO LE PROVE. SONO IN ORDINE.
latta n| VENGO QUI, LA SERA, E LA RIASCOLTO. NON TI RISPONDO PERCHÉ STAI RIDENDO. NON TI VOGLIO INTERROMPERE.`); }
    await D(C, `@wait 600
teo t| E i cinque?
latta f| L'HO FATTA COMINCIARE UN SECONDO PRIMA. È IL SECONDO IN CUI NON RIDEVI ANCORA. È BELLO ANCHE QUELLO.
@wait 800
| Teo apre la bocca per rispondere. Esce un grugnito. Poi un altro.
teo r| Quattro notti! Ho aggiustato un girarrosto! Ti ho cambiato il *collo*!
latta n| È UN BEL COLLO.
teo r| Smettila! Non farmi ridere!
latta f| NUOVA. NOVE SECONDI. DOVRÒ FERMARMI DI PIÙ.`);
    await D(C, `@wait 700
| Ci mettono un po', a finire.
teo n| Quindi non sei rotto.
latta n| NO.
latta n| UN GIORNO, FORSE, SÌ.
@wait 600
teo n| Allora quel giorno me lo dici. Io non scrivo niente di nascosto, e tu me lo dici.
latta n| REGISTRATO. E TU, QUANDO HAI PAURA, MI SVEGLI.
teo n| Tu non dormi.
latta n| APPUNTO. È COMODO.
@wait 400
| Teo si tocca le tasche. Una, due, tutte.
teo s| Il cacciavite! L'ho perso di nuovo!
latta n| CE L'HAI IN MANO.
@wait 500
teo f| Tieni, Aren. Questo è quello di scorta. Tanto il mio non si perde.`);
    C.give('cacciaviteTq', 1); C.give('tisana2', S.flags.tqN >= 3 ? 3 : 1); chiudi(C, 'domani');
  } },
];
const scena = regia(SCENE), QUI = ['rocca', 21, 18.2, 'up'], DOVE = { fila: QUI, furto: QUI, banco: QUI, sasso: ['rocca', 19.4, 10.8, 'up'] };
const prossima = () => !stato('domani') ? 'fila' : F('tq_banco') ? 'sasso' : F('tq_dorme') ? 'banco' : 'furto';

// Mentre dorme, Teo è sulla sua stuoia e non risponde
const una = { npcs: STORY.npcs };
STORY.npcs = m => {
  const L = una.npcs(m); if (S.storia || m !== 'rocca' || !aperto()) return L; const t = L.find(q => (q.id || q.look) === 'teo'); if (!t) return L;
  if (corso('domani') && F('tq_dorme') && !F('tq_banco')) { Object.assign(t, { x: 25.2, y: 14, dir: 'down', pose: 'sitc' }); t.talk = async C => { C.scene(); await D(C, `| Teo dorme con il cacciavite stretto in mano, come un cucchiaio.`); }; }
  else if (fatto('domani') && !F('tq_dopo')) t.talk = async C => { C.scene(); await D(C, `teo f| Ho dormito anche ieri. Due notti di fila! È un prototipo, ma promette bene.
aren n| E il banco?
teo n| Apro di mattina. Latta ha fatto il cartello. C'è scritto «PRONTO QUANDO È PRONTO».`); set('tq_dopo'); C.save(); };
  return L;
};
VESTI.push((m, W) => {
  if (m !== 'rocca') return; const st = W.stage, q = aperto() && !fatto('domani') ? prossima() : '', via = id => { st.props = st.props.filter(p => p.o.id !== id); };
  const usa = (k, x, y, l) => { const p = st.prop(k) || st.addProp(k, x, y, { id: k }); p.act = { l, run: async C => scena(prossima(), ...DOVE[prossima()])(C) }; p.segno = 1; };
  if (q && q !== 'sasso') usa('bancoTq', 22.4, 15.6, { fila: 'Guarda', furto: 'Il cacciavite', banco: 'Apri il banco' }[q]); else via('bancoTq');
  if (q === 'furto' || q === 'banco') { if (!st.prop('lettoTq')) st.addProp('lettoTq', 25.2, 13.5, { id: 'lettoTq', nofoot: 1 }); } else via('lettoTq');
  if (q === 'sasso') usa('quadernoTq', 19.4, 9.6, 'Leggi'); else via('quadernoTq');
});

// Più avanti, al falò: due che conservano qualcosa
CHATS.push({ id: 'dDomani', t: 'Il cassetto vuoto', who: ['latta', 'fosco'], if: () => fatto('domani') && F('cap4') && !F('cap5'), con: { i_domani: 2, cap4: true, cap5: false }, txt: `latta n| SIGNOR FOSCO. LEI CUCINAVA PER GENTE CHE POI NON MANGIAVA PIÙ.
fosco c| È un modo gentile di dirlo.
latta n| SI RICORDA CHE COSA ERA PIACIUTO?
fosco t| Tutto. È la parte che non smette.
@wait 500
latta n| IO TENGO LE RISATE. IN ORDINE. IL CASSETTO ACCANTO È LIBERO.
fosco n| Da me nessuno rideva, signor Latta. Al massimo sospiravano.
latta n| ALLORA È PER I SOSPIRI.
| Fosco guarda il cassetto. È vuoto, pulito, e ha già un'etichetta.
@wait 500
| Si alza. Riempie un cucchiaio e lo porge a Teo, dall'altra parte del fuoco. Teo assaggia, chiude gli occhi, e sospira.
latta f| UNO.
fosco n| Scottava.
latta n| LO TENGO LO STESSO.` });
