// La carovana: dialoghi, acqua, passeggeri e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Prima metà: si attraversa il deserto con l'acqua contata (src/carico.js). Seconda metà: si torna indietro. Non deve anticipare nulla della storia principale. Posizioni e inneschi stanno in scene29.js.
import { S, stats } from '../state.js';
import { D, F, set, turns } from './story.js';
import { portraitURL } from '../art/portraits.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { carovana as bis } from './bis.js';

export const PALCHI29 = {};
const palco = (C, id) => PALCHI29[id](C);
export const NOMI29 = { ambraCv: 'Ambra', sirioCv: 'Sirio', teseoCv: 'Teseo', diomiCv: 'Diomira', liaCv: 'Lia', beniaCv: 'Beniamino', fulgeCv: 'Fulgenzio', zobeiCv: 'Zobeide', ildaCv: 'Professoressa Ilda', osteCv: 'Gavino, l\'oste', nonnaCv: 'Nonna Pepa', campanCv: 'Lino, il campanaro', pastoreCv: 'Duccio, il pastore', nerinaCv: 'Nerina', predoneCv: 'Il Mancino' };

// ---------------------------------------------------------------- L'acqua e i posti
export const MAX = 12, POSTI = 3, BASE = 3, TAPPE29 = ['ultimaCv', 'boaCv', 'relittoCv', 'fondoCv'];
// Chi chiede un passaggio: dove si incontra, quanti posti occupa e quanto beve per tratto
export const GENTE29 = {
  lia: { look: 'liaCv', nome: 'Lia', dove: 0, posti: 1, acqua: 1, dice: 'Otto anni. Va dalla zia, con una conchiglia.', att: 'Otto anni, una conchiglia, e domande per tutti.' },
  benia: { look: 'beniaCv', nome: 'Beniamino', dove: 0, posti: 2, acqua: 1, dice: 'Con la barca. Senza barca non viene.', att: 'Ha costruito una barca in mezzo al deserto. Ha anche messo le ruote.' },
  fulge: { look: 'fulgeCv', nome: 'Fulgenzio', dove: 0, posti: 1, acqua: 1, dice: 'Compagnia dei Pozzi. Porta tre otri suoi, e alla Boa riempie gratis.', att: 'Vende acqua. Non sorride quando piove, e infatti non piove.' },
  zobe: { look: 'zobeiCv', nome: 'Zobeide', dove: 1, posti: 1, acqua: 2, dice: 'Beve per due. È questione di giorni.', att: 'Vuole che suo figlio nasca dove c\'è un medico.' },
  ilda: { look: 'ildaCv', nome: 'Ilda', dove: 2, posti: 1, acqua: 0, dice: 'Raccoglie la rugiada con i vetrini: non beve niente di nostro.', att: 'Studia i fossili. Dice che ce n\'è uno che non le torna.' },
};
// La gente dei posti: due per tappa
export const RESIDENTI = [['oste', 'nonna'], ['campan', 'pastore'], ['nerina', 'predone']], LOOK29 = { ...Object.fromEntries(Object.entries(GENTE29).map(([k, g]) => [k, g.look])), oste: 'osteCv', nonna: 'nonnaCv', campan: 'campanCv', pastore: 'pastoreCv', nerina: 'nerinaCv', predone: 'predoneCv' };
export const NOMIP29 = { ...Object.fromEntries(Object.entries(GENTE29).map(([k, g]) => [k, g.nome])), oste: 'Gavino', nonna: 'Nonna Pepa', campan: 'Lino', pastore: 'Duccio', nerina: 'Nerina', predone: 'il Mancino' };
export const LUOGO = ['Ultimacqua', 'la Boa', 'il Relitto', 'il Fondo'], ALLA = ['a Ultimacqua', 'alla Boa', 'al Relitto', 'al Fondo'];
export const tappa = () => S.flags.tappaCv || 0, otri = () => S.flags.otriCv ?? 9, su = () => S.flags.suCv || [], a = k => su().includes(k), dove = k => S.flags.restaCv?.[k] ?? GENTE29[k].dove;
export const qui = () => Object.keys(GENTE29).filter(k => !a(k) && dove(k) === tappa());
export const schedaCarico = () => { const t = tappa(); return { titolo: `Da ${['Ultimacqua', 'La Boa', 'Il Relitto'][t].replace(/^(La|Il) /, m => m.toLowerCase())} si riparte`, posti: POSTI, otri: otri(), max: MAX, base: BASE, arrivo: ALLA[t + 1], dopo: ['Alla Boa c\'è un pozzo basso: tre otri, non di più.', 'Dopo c\'è il Relitto. Pozzi, nessuno.', 'Al Fondo c\'è l\'ultimo pozzo. Così dice la mappa.'][t], gente: [...su(), ...qui()].map(k => ({ id: k, nome: GENTE29[k].nome, img: portraitURL(GENTE29[k].look), posti: GENTE29[k].posti, acqua: GENTE29[k].acqua, su: a(k), dice: GENTE29[k].dice, porta: k === 'fulge' && !F('otriFulge') ? 3 : 0 })) }; };
export const riempi = n => { S.flags.otriCv = Math.min(MAX, Math.max(0, otri()) + n); };
// Si parte: chi sale, chi resta (e dove), quanta acqua se ne va. Restituisce quanti otri mancano
export function parti(L) { const t = tappa(); if (L.includes('fulge') && !F('otriFulge')) { set('otriFulge'); riempi(3); } S.flags.restaCv = { ...S.flags.restaCv }; for (const k of [...su(), ...qui()]) if (L.includes(k)) delete S.flags.restaCv[k]; else S.flags.restaCv[k] = t; S.flags.suCv = L; const n = otri() - BASE - L.reduce((s, k) => s + GENTE29[k].acqua, 0); S.flags.otriCv = Math.max(0, n); S.flags.seteCv = n < 0 ? 1 : 0; S.flags.tappaCv = t + 1; return Math.max(0, -n); }

// ---------------------------------------------------------------- La marea: chi va ripreso, e dove
export const fatti = () => S.flags.fattiCv || [], posto = () => S.flags.postoCv ?? 0, salvi = () => S.flags.salviCv || {}, bagnati = () => Object.values(salvi()).filter(n => n === 2).length;
export const aspettano = t => [...RESIDENTI[t], ...Object.keys(GENTE29).filter(k => !a(k) && S.flags.restaCv?.[k] === t)].filter(k => !(salvi()[k]));
// Ogni persona sta su una lingua di sabbia: i numeri più alti restano asciutti più a lungo
export function sbarca(t) { S.flags.postoCv = t; S.flags.salviCv = { ...salvi() }; const L = aspettano(t), P = {}; L.forEach((k, i) => { if (i < 5) P[k] = 5 - i; else S.flags.salviCv[k] = 1; }); S.flags.puntaCv = P; const visti = fatti().filter(q => !(q === 0 && F('beniaSalva'))).length; S.flags.acquaCv = Math.max(0, visti - (a('benia') ? 1 : 0) - (t === 1 && a('fulge') ? 1 : 0)); return affoga(); }
// Chi era su una lingua finita sotto viene ripescato: salvo, ma zuppo. Restituisce chi
export function affoga() { const L = Object.entries(S.flags.puntaCv || {}).filter(([k, n]) => n <= S.flags.acquaCv && !salvi()[k]).map(([k]) => k); S.flags.salviCv = { ...salvi(), ...Object.fromEntries(L.map(k => [k, 2])) }; return L; }
export const prendi29 = k => { S.flags.salviCv = { ...salvi(), [k]: 1 }; S.flags.acquaCv = (S.flags.acquaCv || 0) + 1; return affoga(); };
export const mancano = () => Object.keys(S.flags.puntaCv || {}).filter(k => !salvi()[k]).sort((x, y) => S.flags.puntaCv[x] - S.flags.puntaCv[y]);

// ================================================================ Ultimacqua
export async function inizio(C) {
  await C.card('La carovana', 'Il Mare Secco, trecento anni dopo il mare', 3800); await palco(C, 'inizio'); C.music('mietitore'); await C.fade(0, 1400);
  await D(C, `| Il Mare Secco si chiama così perché era un mare. Una notte di trecento anni fa l'acqua se n'è andata, senza lasciare detto niente.
    | Sono rimaste le barche, le ancore e le boe. E la gente, che alle partenze improvvise non crede mai subito.
    @wait 500
    ambraCv n| ...sette, otto, nove. Nove otri.
    @wait 400
    ambraCv n| Uno, due, tre, quattro...
    teseoCv n| Li hai appena contati.
    ambraCv n| Li ho contati *una* volta.
    | Ambra Serravalle ha diciannove anni e una carovana. La carovana è una tartaruga. Si chiama Zia, ha trecento anni, e sul guscio ci stanno tre passeggeri e un tendone a righe.
    teseoCv n| Nove otri fino a Foce sono pochi.
    ambraCv n| Nove otri sono nove. Pochi sono i pozzi.
    @arriva sirioCv 26.4 20 left ; walk sirioCv 23.6 19 70
    sirioCv f| Signori! Avete un problema d'acqua, e io ho la soluzione!
    ambraCv n| Quanto costa la soluzione?
    sirioCv f| Un passaggio fino a Foce. Sirio Vantaggi, rabdomante. Diplomato!
    | Srotola un diploma. È molto lungo. Dice «RABBDOMANTE».
    teseoCv n| Ha due B.
    sirioCv n| È la specializzazione.
    @wait 300
    sirioCv n| Guardate. Io la tengo, così, e lei...
    | La bacchetta trema. Indica Zia. No, dietro Zia. No: *ovunque*.
    sirioCv n| ...Ecco. Ultimamente fa così.
    ambraCv n| Trema perché ti tremano le mani.
    sirioCv n| Magari.`);
  const r = await C.choose('Il rabdomante aspetta, con il diploma srotolato a metà.', ['«Tre bocche a bordo bevono tre otri. La tua sarebbe la quarta.»', '«Sai fare qualcosa di vero?»', '«Sali. Ma cammini, quando Zia è stanca.»']); set('sirioIn', r);
  await D(C, r === 0 ? `sirioCv n| Bevo pochissimo. Praticamente sono una pianta grassa.\nteseoCv n| Mangia anche come una pianta grassa?\nsirioCv n| ...Su quello possiamo discutere.\nambraCv n| Divideremo in tre quello che era per due. Se finisce, la colpa è tua.\nsirioCv f| Ci sono abituato!`
    : r === 1 ? `sirioCv n| So fischiare. So far volare i cappelli da lontano.\n@sfx wind\n| Il cappello di Teseo parte, fa un giro largo intorno al pozzo, e torna in mano a Sirio.\nteseoCv s| ...\nambraCv n| Questo serve. Sali.`
    : `sirioCv s| Così? Senza contrattare?\nambraCv n| Se contratto perdo un'ora, e in un'ora si beve.\nteseoCv n| Le stai simpatico.\nsirioCv n| Come fai a dirlo?\nteseoCv n| Ti ha risposto.`);
  await D(C, `ambraCv n| Ripartiamo al fresco. Ci sono tre posti sul guscio e tre persone che li vogliono, e una di loro si porta dietro una barca.
    teseoCv n| E chi resta?
    ambraCv n| Chi resta aspetta il prossimo giro. Fra quaranta giorni.
    | Lo dice guardando il registro. È un modo di dirlo.`);
  C.obj('Parla con chi vuole partire, poi vai da Zia per il carico');
}
const v = (k, ...L) => turns('cv' + k, ...L);
export const VOCI29 = {
  lia: () => async C => {
    if (F('v_lia')) return v('lia', `liaCv n| Io peso poco. Zia mi ha pesata col naso.`, `liaCv n| La mia zia vera abita a Foce. Ma questa è più grande.`)(C);
    set('v_lia'); await D(C, `liaCv n| Sei tu quella che conta?
      ambraCv n| Sono io.
      liaCv n| Conta questa. È una conchiglia. Quante sono?
      ambraCv n| ...Una.
      liaCv f| Brava! Dentro c'è il mare.
      ambraCv n| È il rumore dell'aria, Lia. Lo fanno anche le tazze.
      liaCv n| Le tazze le ho provate. Le tazze fanno *shhh*. Questa oggi fa *shhh, arrivo*.
      @wait 400
      ambraCv n| E ieri?
      liaCv n| Ieri faceva solo *shhh*.`);
  },
  benia: () => async C => {
    if (F('v_benia')) return v('benia', `beniaCv n| È di cipresso. Il cipresso non marcisce. Qui non marcisce niente, ma è una questione di principio.`, `beniaCv n| Le ruote sono provvisorie. Quarant'anni che sono provvisorie.`)(C);
    set('v_benia'); await D(C, `| Una barca blu, lucida, senza un graffio. Sotto ci sono quattro ruote di carro.
      beniaCv n| Quarant'anni che la faccio. Undici metri, cipresso, chiodi di rame. Si chiama *Eventualmente*.
      ambraCv n| È bellissima. Beniamino, noi siamo in un deserto.
      beniaCv n| Per adesso.
      teseoCv n| Il mare più vicino è a Foce, a trecento miglia.
      beniaCv n| È per quello che chiedo un passaggio. Due posti. Uno per me e uno per lei.
      ambraCv n| E se lascio giù la barca?
      beniaCv n| Allora resto giù anch'io. Una barca sola si offende.`);
  },
  fulge: () => async C => {
    if (F('v_fulge')) return v('fulge', `fulgeCv n| La Compagnia dei Pozzi non *vende* acqua, signorina. La *accompagna* dal cliente.`, `fulgeCv n| Mia moglie dice che da quando faccio questo lavoro ho sempre sete. È vero. Bevo vino.`)(C);
    set('v_fulge'); await D(C, `fulgeCv n| Fulgenzio Mora, Compagnia dei Pozzi. Mi serve un posto fino a Foce. In cambio offro tre otri pieni, e alla Boa vi riempio il resto. Gratis.
      ambraCv s| *Gratis?*
      fulgeCv n| Mi è costato dirlo. Si affretti.
      ambraCv n| Perché va via? Qui avete tre pozzi. Siete gli unici che ci guadagnano.
      fulgeCv n| ...Il livello è strano.
      teseoCv n| Basso?
      fulgeCv n| No.
      | Si toglie gli occhiali, li pulisce, se li rimette. Non aggiunge altro. Stringe una cartella di cuoio come si tiene un gatto che graffia.`);
  },
  oste: () => v('oste', `osteCv n| Minestra di lenticchie. La faccio con metà dell'acqua, e poi a chi si lamenta dico che è uno stufato.`, `osteCv n| Mio nonno diceva che qui davanti c'era un molo, e dal molo i bambini si tuffavano. Io ho provato da piccolo. Mi sono rotto un braccio.`, `osteCv n| Tu sei uguale a tua madre, sai? Anche lei contava i cucchiai.`),
  nonna: () => v('nonna', `nonnaCv n| Faccio una sciarpa. Da sessant'anni. È sempre la stessa: quando arrivo in fondo la disfo.\nambraCv n| Perché?\nnonnaCv n| Perché la lana è una.`, `nonnaCv n| Stanotte mi facevano male le ginocchia.\nambraCv n| È l'età.\nnonnaCv n| No, bambina. È *l'umido*.`, `nonnaCv n| Quando Diomira è andata via ti ho fatto un berretto. L'hai mai messo?\nambraCv t| ...No.\nnonnaCv n| Ho fatto bene a disfarlo.`),
  campan: () => v('campan', `campanCv n| Suono la boa quando c'è nebbia. È il regolamento.\nsirioCv n| E quando c'è nebbia?\ncampanCv n| Mai. È un posto fisso.`, `campanCv n| Sotto, dov'è verniciata di bianco, c'era il filo dell'acqua. Noi ora siamo sul fondo, capite? Io ci penso quando non dormo.`),
  pastore: () => v('pastore', `pastoreCv n| Quattro pecore: Nord, Sud, Est e Ovest. Le ho chiamate così per non perdermi.\nteseoCv n| Funziona?\npastoreCv n| Est è scappata a sud. Da lì in poi è stato difficile.`, `pastoreCv n| Le bestie non vogliono più stare nella conca. Salgono sulla duna e guardano in là. Anche di notte.`),
  zobe: () => async C => {
    if (F('v_zobe')) return v('zobe', `zobeiCv n| Scalcia quando c'è silenzio. Prende da suo padre.`, `zobeiCv n| Se serve, posso anche camminare. Male, ma posso.`)(C);
    set('v_zobe'); await D(C, `zobeiCv n| Prima che lo diciate voi: lo so. Bevo per due, mi siedo per due e fra poco siamo due davvero.
      ambraCv n| Quando?
      zobeiCv n| Una settimana. Dieci giorni. A Foce c'è un medico, e io qui ho Lino, che ha fatto nascere una pecora.
      campanCv n| È venuta benissimo.
      zobeiCv n| È *strabica*, Lino.
      @wait 400
      zobeiCv n| Non ti chiedo di farmi un favore. Ti chiedo di fare i conti. Se non tornano, dimmelo in faccia e basta.
      | Ambra apre il registro. È la prima volta, da anni, che qualcuno le chiede di fare *esattamente* quello che fa.`);
  },
  ilda: () => async C => {
    if (F('v_ilda')) return v('ilda', `ildaCv n| Ha tutte le squame, capisce? *Tutte*. E l'occhio lucido.`, `ildaCv n| Ho scritto all'università. Mi hanno risposto di tornare e riposarmi.`)(C);
    set('v_ilda'); await D(C, `ildaCv n| Non pesti lì! È un pesce del Terzo Strato. Ha trecentoquattro anni.
      ambraCv n| Mi scusi. E questo?
      ildaCv n| Questo pure. Stesso strato, stessa specie, stessa... Be'. Ecco. Questo è il problema.
      teseoCv n| Che problema?
      | La professoressa si guarda intorno, e abbassa la voce.
      ildaCv n| *Puzza.*
      sirioCv n| Di vecchio?
      ildaCv s| Di *fresco*!`);
  },
  nerina: () => v('nerina', `nerinaCv n| Sì, ti faccio passare. No, non mi scuso.\nteseoCv n| Mi hai tirato un barile.\nnerinaCv n| Era vuoto.`, `nerinaCv n| Quando sei andato via dalla banda hai detto «torno presto».\nteseoCv t| Lo so.\nnerinaCv n| Sei anni, Teseo. Tu «presto» non sai che cosa vuol dire.`),
  predone: () => v('predone', `predoneCv n| Mi chiamano il Mancino. Sono destro. È per confondere.`, `predoneCv n| Io del deserto ho paura solo di una cosa: dell'acqua. Non so nuotare. Per fortuna, capisci?`),
};
export async function primoCarico(C) { await D(C, `| Zia allunga il collo e guarda chi vuole salire, uno per uno. Ci mette un po'. Ci mette un po' a fare *tutto*.\nambraCv n| Tre posti. Io, Sirio e Teseo camminiamo. Beviamo tre otri a tratto, in tre più lei.\nteseoCv n| E chi sale beve del suo.\nambraCv n| No. Beve del nostro. È quello il punto.`); }
// Saluto a chi resta: una riga a testa, e una promessa che pesa
export async function chiResta(C, L) {
  const R = { lia: `liaCv n| Non fa niente. Ti presto la conchiglia. Me la ridai quando torni.\nambraCv n| Lia, sono quaranta giorni.\nliaCv n| Allora mettila vicino al letto, che la notte si sente meglio.`, benia: `beniaCv n| Vada, vada. Ho ancora da dare la terza mano di vernice.\nambraCv n| Mi dispiace, Beniamino.\nbeniaCv n| E perché? Quarant'anni che aspetto un mare. Quaranta giorni sono una merenda.`, fulge: `fulgeCv n| Capisco. È una decisione *economica*.\n| Dice «economica» come se fosse una parolaccia. È un mercante: ci soffre.`, zobe: `zobeiCv n| Me l'hai detto in faccia. Grazie.\n@wait 400\n| Ambra avrebbe preferito che si arrabbiasse.`, ilda: `ildaCv n| Meglio! Voglio annusarne altri due.` };
  for (const k of L) await D(C, R[k]);
  const n = L.length; await D(C, `| Zia parte. Dietro, ${n === 1 ? 'una persona diventa piccola' : `${['', '', 'due', 'tre', 'quattro', 'cinque'][n]} persone diventano piccole`}. Ambra non si gira. Scrive sul registro: «${n === 1 ? 'Uno resta' : 'Restano in ' + n}».`);
}

// Chi arriva senz'acqua combatte stanco
const assetati = () => { if (F('seteCv')) for (const k of S.party) S.roster[k].pv = Math.round(stats(k).pv * .6); };

// ================================================================ Il viaggio
export async function primaTappa(C) {
  await palco(C, 'strada1'); C.music('mietitore'); await C.fade(0, 800);
  await D(C, `| Zia cammina. Per ogni passo ci vogliono quattro secondi, e lei non ne ha mai saltato uno.
    sirioCv n| Come fai a sapere dove andare? È tutto uguale.
    ambraCv n| Di notte c'è la stella bassa. Sta in fondo, sull'orizzonte, e non si muove mai. Me l'ha insegnata mia madre.
    sirioCv n| Le stelle si muovono tutte.
    ambraCv n| Quella no.
    ${a('fulge') ? `fulgeCv n| ...\n| Fulgenzio guarda la cartella di cuoio. Poi guarda da un'altra parte.` : `teseoCv n| Fermi. Quella rete si è mossa.`}
    @sfx wind ; shake .3
    | Nella sabbia c'è una vecchia rete da pesca. Si gonfia come se avesse preso qualcosa. *Ha* preso qualcosa.
    teseoCv d| Scorpioni. Uno alla volta sono facili.
    sirioCv n| Sono tre.
    teseoCv d| Allora li mettiamo uno addosso all'altro.`);
  await C.battle('scorpCv'); await D(C, `teseoCv n| Visto? A spingere si risparmia fatica.\nsirioCv n| È anche il motto della mia scuola.\nambraCv n| Boa in vista. Bevete adesso, che dopo si conta di nuovo.`);
}
export async function arrivoBoa(C) {
  const sete = F('seteCv'); await palco(C, 'boaArr'); C.music('mietitore'); await C.fade(0, 900);
  await D(C, `| Una boa rossa, alta come una casa, piantata nella sabbia. In cima c'è una lampada. Dentro, una campana che non suona da tre secoli.
    ${sete ? `| Ci arrivano con la lingua di legno. L'ultimo otre è finito due ore fa.\nambraCv t| Ho sbagliato i conti.\nteseoCv n| Siamo arrivati. Vuol dire che erano sbagliati di poco.` : `sirioCv n| La bacchetta trema di nuovo.\nambraCv n| C'è un pozzo. È facile.\nsirioCv n| Il pozzo è *là*. Lei indica *giù*.`}
    campanCv f| Carovana! Una carovana! Aspettate, è previsto che io suoni!
    @sfx bell ; shake .2
    | Suona. Lo sentono a tre miglia. A tre miglia non c'è nessuno.`);
  if (a('fulge')) { S.flags.otriCv = MAX; await D(C, `fulgeCv n| Compagnia dei Pozzi. Riempite tutto. Sul mio conto.\ncampanCv s| Sul *suo*? Signor Mora, si sente bene?\nfulgeCv n| No.\n| Gli otri adesso sono dodici. Ambra li conta due volte, e la seconda è per il piacere.`); }
  else { riempi(3); await D(C, `campanCv n| Il pozzo è della Compagnia: tre otri a carovana, e il lucchetto lo hanno loro.\nambraCv n| Tre. Va bene. Tre è un numero.\n| Gli otri adesso sono ${['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici'][otri()]}.`); }
  C.obj('Guardati intorno alla Boa, poi vai da Zia per il carico');
}
export async function falo(C) {
  await palco(C, 'falo'); C.music('legame'); await C.fade(0, 1200);
  await D(C, `| Di notte il Mare Secco è freddo. Zia ritira la testa, e il guscio resta tiepido fino all'alba. Ci si dorme appoggiati, tutti in fila.
    sirioCv n| Eccola, la tua stella. In effetti non si muove.
    ambraCv n| Te l'avevo detto.
    ${a('lia') ? `liaCv c| ...arrivo, arrivo...\n| Lia dorme con la conchiglia sull'orecchio. Parla nel sonno, e *non è lei a rispondere*. O così sembra a Sirio, che si sposta un po' più in là.` : ''}
    ${a('zobe') ? `zobeiCv n| Scalcia da un'ora. Non ha mai scalciato di notte.` : ''}
    @wait 500
    teseoCv n| Hai contato gli otri quattro volte.
    ambraCv n| Cinque.
    sirioCv n| Perché lo fai?`);
  const r = await C.choose('Il fuoco è basso. Non c\'è nessun altro a cui dirlo.', ['«Perché una volta non sono tornati, ed è stata colpa mia.»', '«Perché così dormo.»']);
  await D(C, `${r ? `teseoCv n| Non dormi mai.\n@wait 500\nambraCv t| ...` : `@wait 500`}
    ambraCv n| Avevo dieci anni. Tornavamo verso Ultimacqua, tre giorni senza pozzi. Mia madre teneva il registro.
    ambraCv n| Io avevo paura. Allora ho preso un otre e l'ho nascosto sotto la mia coperta. Per dopo. Per sicurezza.
    ambraCv t| La sera i conti non tornavano. Uno in meno. Lei ha contato di nuovo. E di nuovo. Io la guardavo, e non ho detto niente.
    @wait 500
    ambraCv t| La mattina non c'era più. Aveva lasciato scritto: «Così bastano per tutti. Segui la stella bassa.»
    | Il fuoco fa un rumore piccolo.
    ambraCv t| Era scesa lei. Per un otre che *c'era*.
    sirioCv t| ...E l'otre?
    ambraCv n| Sono andata a prenderlo, per correre a dirglielo. Sotto la coperta non c'era più. L'avrò perso. Non lo so.
    @wait 700
    teseoCv n| Avevi dieci anni.
    ambraCv n| Sapevo contare benissimo.`);
  if (await C.choose('Sirio ha smesso di giocare con la bacchetta.', ['«Adesso tocca a te. Il diploma è vero?»', 'Restare in silenzio'])) await D(C, `| Restano zitti. Zia, da dentro, sospira. È un sospiro di trecento anni, e dura un bel po'.\nsirioCv n| Il diploma l'ho scritto io. Così siamo pari.`);
  else await D(C, `sirioCv n| No. L'ho scritto io, una notte, a lume di candela. Ho finito l'inchiostro alla seconda B.\nambraCv f| L'avevo capito.\nsirioCv n| Però la bacchetta trema davvero. È quello che mi fa paura. Ho passato la vita a farla tremare per finta, e adesso non riesco a *fermarla*.`);
  await bis(C); set('segretoCv');
}
export async function arrivoRelitto(C) {
  await palco(C, 'relittoArr'); C.music('rovine'); await C.fade(0, 900);
  await D(C, `| Un galeone, piegato su un fianco. Dai portelli esce il fumo di una cucina. Qualcuno ha steso le calze sull'albero maestro.
    ${F('seteCv') ? `| Ambra tiene l'ultimo otre girato all'ingiù. Non esce niente. Lo tiene girato lo stesso.` : `teseoCv n| Il Relitto. Passiamo larghi.\nambraCv n| Perché?\nteseoCv n| Ci ho lavorato.`}
    @sfx smash ; shake .5
    | Un barile rotola giù dal ponte e si ferma ai piedi di Teseo.
    nerinaCv a| È vuoto. Il prossimo no.
    teseoCv n| Ciao, Nerina.
    sirioCv n| La conosci?
    teseoCv n| È mia sorella.
    nerinaCv a| Qui si paga in acqua. Tre otri. Per te, Teseo, *quattro*.
    ambraCv n| ${otri() >= 4 ? `Ne ho ${otri()}, e sono contati.` : `Ne ho ${otri() || 'zero'}. Puoi controllare, se vuoi. Io l'ho già fatto.`}
    predoneCv n| Capo, dicono tutti così.
    ambraCv d| Io però lo *scrivo*.
    nerinaCv a| Mancino. I lacci.`);
  assetati(); await C.battle('nerinaCv'); C.music('rovine');
  await D(C, `| Nerina è seduta per terra, con la treccia piena di sabbia. Teseo le tende la mano. Lei la guarda per un po'.
    nerinaCv n| Dicevi «torno presto».
    teseoCv t| Avevo una carovana da accompagnare. Poi un'altra. A un certo punto mi vergognavo troppo per tornare *tardi*.
    @wait 500
    nerinaCv n| Hai almeno mangiato?
    teseoCv f| No.
    nerinaCv n| Mancino! Butta la pasta.
    predoneCv n| E l'acqua per la pasta?
    @wait 400
    nerinaCv n| ...Dagli i nostri tre otri. E butta le gallette.`);
  riempi(3); if (F('seteCv')) S.flags.seteCv = 0; C.obj('Guardati intorno al Relitto, poi vai da Zia per il carico');
}

// ================================================================ Il Fondo
export async function fondo(C) {
  await palco(C, 'fondo'); C.music('varco'); await C.fade(0, 1400);
  await D(C, `| Il Fondo è il punto più basso del Mare Secco. Sulla mappa c'è un pozzo, disegnato grande, con accanto un fiore.
    ambraCv n| Dovrebbe essere qui.
    teseoCv n| Qui dove?
    | C'è una buca. C'è un secchio rotto. C'è un fiore, secco.
    ${F('seteCv') ? `ambraCv t| E noi l'acqua l'abbiamo finita ieri.` : `ambraCv n| Ci restano ${otri() === 1 ? 'un otre' : otri() + ' otri'}. Per Foce ne servono otto.`}
    @wait 500
    sirioCv n| Forse posso...
    ambraCv a| Con quella? Con il *diploma*?
    sirioCv t| No. Hai ragione. È un bastone. È sempre stato un bastone, l'ho staccato da una sedia.
    | Lo lascia cadere.
    @wait 700
    | Il bastone, per terra, trema. *Da solo.*
    @sfx quake ; shake .3
    sirioCv s| ...Quello non l'ho mai fatto.`);
  C.prop('pesceCv', 20.6, 12.6, { id: 'pesceCv', nofoot: 1 }); C.sfx('ok');
  await D(C, `@cam 20.4 12 800
    | Nella buca adesso c'è una pozza. È larga come un piatto. Dentro c'è qualcosa che si muove.
    teseoCv n| È un pesce.
    ambraCv n| I pesci qui sono fossili.
    teseoCv n| Questo no.
    @wait 500
    | Il pesce li guarda. Ha la faccia di chi è arrivato prima degli altri a una festa.
    ${a('ilda') ? `ildaCv s| Terzo Strato! È del *Terzo Strato*! È... è *puntualissimo*!` : a('lia') ? `liaCv f| Te l'avevo detto! Fa *shhh, eccomi*!` : `sirioCv s| La conchiglia della bambina. «Shhh, arrivo.»`}
    @indietro 600 ; sfx quake ; shake .8
    | Poi la sabbia si alza. Non è un'onda, è un *animale*. Ha dormito trecento anni nell'attesa di questo preciso rumore.
`);
  C.spawn('predoneCv', 26.4, 13, 'left', { cre: 'granchioCv', id: 'granchio', solid: 0 });
  await D(C, `teseoCv d| Granchio.
    sirioCv n| Quello non è un granchio, è un *quartiere*!
    ambraCv d| L'acqua sale. Tenetevi sul dosso, e guardate dove mettete i piedi!`);
  assetati(); await C.battle('granchioCv'); C.music('varco');
  set('fondoPieno'); await palco(C, 'fondoAcqua'); await C.fade(0, 700);
  await D(C, `| Il granchio si toglie di mezzo, offeso. Dove dormiva lui adesso c'è un lago. E sale.
    ambraCv s| Non è un pozzo. Non è una sorgente. È...
    ${a('benia') ? `beniaCv f| Eventualmente.` : `teseoCv n| Il mare.`}
    @wait 700
    sirioCv n| Non indicava l'acqua. Indicava *quello che stava arrivando*.
    ambraCv d| Zia. Zia non può correre. Zia pesa quattro tonnellate, affoga, dobbiamo toglierle il tendone, dobbiamo...
    | L'acqua arriva al guscio.
    @wait 600
    | Zia ritira le zampe. Le rimette fuori. Le allarga, piano, come chi si toglie delle scarpe strette.
    @sfx wind
    | E *galleggia*.
    @wait 600
    ambraCv s| ...Zia?
    | Trecento anni. È una tartaruga di mare. Ha camminato per trecento anni perché non c'era altro da fare.
    teseoCv r| Tua Zia sa nuotare!
    ambraCv f| Non me l'ha mai *detto*!
    @wait 500
    sirioCv n| Ambra. Se l'acqua sale qui, sale in tutta la conca.
    | Il sorriso le resta in faccia ancora un secondo, da solo.
    ambraCv s| Ultimacqua è nella conca. La Boa. Il Relitto.
    ambraCv t| Li ho *lasciati* lì.`);
}
export async function sulGuscio(C) {
  await palco(C, 'guscio'); C.music('malanotte'); await C.fade(0, 1100);
  await D(C, `| Nell'acqua il peso non conta. È la prima cosa che Ambra capisce, e la capisce con le gambe: Zia non sente niente, né loro, né le casse, né il tendone.
    ambraCv n| Quanti posti abbiamo?
    teseoCv n| Tre. Sempre tre.
    ambraCv d| No. *Quanti ne vogliamo.*
    | Apre il registro. Va alla pagina di quelli che restano, e tira una riga sul titolo.
    ambraCv d| Si torna indietro. Tutti. Uno per uno.
    sirioCv n| L'acqua sale in fretta. Più aspettiamo, meno sabbia troviamo.
    teseoCv n| Allora prima dove c'è più gente.
    sirioCv n| E quando siamo lì, prima chi sta sulla lingua di sabbia più stretta. Quella ve la dico io. La bacchetta, adesso, *sa* quello che fa.`);
  if (dove('benia') === 0 && !a('benia') && S.flags.restaCv?.benia === 0) {
    set('beniaSalva'); S.flags.salviCv = { ...salvi(), ...Object.fromEntries(aspettano(0).map(k => [k, 1])) }; S.flags.fattiCv = [0];
    await D(C, `@sfx bell
      | Una vela. Piccola, blu, senza un graffio.
      beniaCv f| EVENTUALMENTE!
      | A bordo ci sono Beniamino, tutta Ultimacqua, le sedie dell'osteria e una nonna che fa la maglia. Le ruote girano a vuoto nell'acqua, contente.
      osteCv n| È arrivata la prima onda, e questo qui ha detto «ah, ecco». E ha tolto il *freno*!
      beniaCv n| Terza mano di vernice finita alle sette. Il mare alle sette e un quarto. Si chiama organizzazione.
      ambraCv f| Beniamino, lei è...
      beniaCv n| In anticipo. Vada a prendere gli altri. Io le sto dietro.`);
  }
}
export const COSA = t => { const n = aspettano(t).length; return `${LUOGO[t][0].toUpperCase() + LUOGO[t].slice(1)}: ${n === 1 ? 'una persona' : n + ' persone'}`; };
export async function scegliPosto(C) { const L = [0, 1, 2].filter(t => !fatti().includes(t)); const i = L.length === 1 ? 0 : await C.choose('L\'acqua sale dappertutto. Dove si va, prima?', L.map(COSA)); return L[i]; }
const RIPESCA = { lia: `liaCv f| Ho nuotato! Per tre secondi! Poi Zia mi ha presa col naso!`, benia: `beniaCv n| La barca galleggia. Io meno.`, fulge: `fulgeCv n| Bagnato. Io. Di acqua *gratis*.`, zobe: `zobeiCv n| Va tutto bene. Lui ha fatto una capriola, ma va tutto bene.`, ilda: `ildaCv n| I miei appunti! ...No, no. Sono *più interessanti* così.`, oste: `osteCv n| Ho perso la pentola. Trent'anni che la uso. Trent'anni.`, nonna: `nonnaCv n| Si è infeltrita. La sciarpa. Adesso non la posso più disfare.`, campan: `campanCv n| Ho suonato finché sono andato sotto. È il regolamento.`, pastore: `pastoreCv n| Ho salvato Nord e Ovest. Le altre hanno salvato me.`, nerina: `nerinaCv n| Non una parola.`, predone: `predoneCv t| Ho tenuto gli occhi chiusi. Posso aprirli?` };
export async function zuppi(C, L) { if (!L.length) return; await D(C, `@sfx wind ; shake .3\n| Una lingua di sabbia va sotto. Zia si tuffa prima che Ambra finisca di dirglielo. Quando torna su, sul naso ha ${L.length === 1 ? 'qualcuno' : 'più di qualcuno'}, zuppo e vivo.`); for (const k of L) await D(C, RIPESCA[k]); }
export async function approdo(C, t, L) {
  await palco(C, 'approdo' + t); C.music('malanotte'); await C.fade(0, 900);
  await D(C, [`| Ultimacqua. Restano le punte di tre tende, un dosso, e cinque lingue di sabbia. Il pozzo è da qualche parte lì sotto, ormai non serve più a nessuno.`, `| La Boa si è staccata dal fondo. Dondola. Si sente la campana già da lontano, e per la prima volta suona per qualcosa.`, `| Il galeone scricchiola. L'acqua gli arriva alla pancia, e lui comincia a raddrizzarsi, un cigolio alla volta.`][t]);
  if (!F('sabbieFatte')) { set('sabbieFatte'); await D(C, `@sfx quake ; shake .4\n| La sabbia del dosso si alza in piedi. Ha due buchi al posto degli occhi, e *non* vuole andarsene.\nsirioCv s| Il deserto si offende?!\nteseoCv d| E noi lo buttiamo a mare.\nambraCv d| Nell'acqua. Spingeteli nell'acqua!`); await C.battle('sabbieCv'); C.music('malanotte'); }
  await zuppi(C, L);
  if (!F('regolaCv')) { set('regolaCv'); await D(C, `sirioCv n| Ogni volta che portiamo qualcuno al sicuro passa del tempo, e una lingua sparisce. Chiedi a me qual è la prossima.\nambraCv d| Prima la più stretta. Ho capito. Si va.`); }
  C.obj('Porta tutti sul dosso, prima che le lingue di sabbia vadano sotto');
}
export const SALVI = {
  lia: () => `liaCv f| Sei tornata! Dopo un giorno! Non quaranta!\nambraCv n| Ho contato male.\nliaCv n| Il mare dice ciao. Adesso non serve più la conchiglia, lo dice *forte*.`,
  benia: () => `beniaCv n| Se tiene la cima, io tengo il timone. Quarant'anni che volevo dirlo a qualcuno.\n| La barca scivola in acqua. Non fa una goccia. Beniamino si gira dall'altra parte, e si pulisce gli occhiali, che ha in testa.`,
  fulge: () => `fulgeCv t| È tornata. Per me.\nambraCv n| È sulla lista.\nfulgeCv t| Io non so se ci avrei messo *lei*, nella mia.`,
  zobe: () => `zobeiCv n| Avevi detto che i conti non tornavano.\nambraCv t| Ho cambiato i conti.\nzobeiCv f| Dammi il braccio, allora. E sbrigati, perché temo che non sia più questione di giorni.`,
  ilda: () => `ildaCv n| Un momento, sto prendendo appunti! Sono *tutti* del Terzo Strato! Non erano fossili, erano in *attesa*!\nteseoCv n| Professoressa. L'acqua.\nildaCv f| Sì! Bellissima, vero?`,
  oste: () => `osteCv n| Non me ne vado senza la pentola.\nambraCv n| Porti la pentola.\nosteCv n| Dentro c'è la minestra.\nambraCv n| Porti anche la minestra!\nosteCv f| Stavolta c'è *tutta* l'acqua che ci va.`,
  nonna: () => `nonnaCv n| Finisco il giro e vengo.\nambraCv s| Nonna Pepa, il mare le arriva alle pantofole!\nnonnaCv n| L'umido, te l'avevo detto. Ecco. Fatto.\n@wait 300\nnonnaCv n| Tieni, reggi il gomitolo. Tua madre l'ha retto fino al faro.\nambraCv s| Fino *dove*?\nnonnaCv n| Oh. Ho parlato troppo. È l'età.`,
  campan: () => `campanCv d| Non posso lasciare la boa. Se c'è nebbia, suono. È nebbia, questa?\nambraCv n| È il mare, Lino.\ncampanCv f| Meglio! Allora posso dirlo: *servivo a qualcosa*!\n@sfx bell`,
  pastore: () => `| Duccio sta in mezzo a quattro pecore che guardano in quattro direzioni diverse.\npastoreCv n| Nord, di qua. No, *l'altra* Nord.\nteseoCv n| Le porto io.\n| Teseo se ne carica una per spalla. Le altre due lo seguono, per invidia.`,
  nerina: () => `nerinaCv n| Prima il Mancino. Io so nuotare.\nteseoCv n| Non è vero.\nnerinaCv n| ...No. Non è vero.\nteseoCv n| Avevo detto «torno presto».\n@wait 400\nnerinaCv f| Quattro ore. Stai migliorando.`,
  predone: () => `predoneCv t| Io resto sull'albero. L'albero è asciutto. L'albero è mio amico.\nsirioCv n| L'albero sta per spostarsi.\npredoneCv s| Come, *spostarsi*?\n| Scende più in fretta di quanto si sia mai visto scendere un uomo.`,
};
export async function finito(C, t) {
  const n = bagnati(); await palco(C, 'guscio'); C.music('malanotte'); await C.fade(0, 800);
  await D(C, [`| Le tende di Ultimacqua si gonfiano sott'acqua, una alla volta, come meduse a righe.\nosteCv n| Mio nonno aveva ragione. Dal molo ci si tuffava.`, `| La Boa resta indietro, col suo lume acceso. Dondola a tempo. Lino la saluta con la mano finché non si vede più, e poi ancora un po'.`, `| Dietro di loro il galeone si raddrizza del tutto. Per un momento, dopo trecento anni, è di nuovo una *nave*.\nnerinaCv n| Avevo steso il bucato.`][t]);
  if (fatti().length < 3) await D(C, `| Ambra conta. Lo fa toccando le teste, una per una. Nessuno protesta.\nambraCv n| ${n ? `Ci siamo. ${n === 1 ? 'Uno è bagnato' : n + ' sono bagnati'}, ma ci siamo.` : 'Tutti asciutti. Avanti.'}`);
}

// ================================================================ La stella bassa
export async function nascita(C) {
  await palco(C, 'nascita'); C.music('malanotte'); await C.fade(0, 900);
  await D(C, `| Undici. Ambra li conta. Poi li conta di nuovo. *Undici.*
    zobeiCv n| Ambra.
    ambraCv n| Un attimo, sono a sette.
    zobeiCv n| Ambra, aggiungine uno.
    @wait 500
    ambraCv s| ...ADESSO?!
    zobeiCv a| Se vuoi glielo dici tu di aspettare!
    campanCv d| Fate largo! Ho esperienza!
    zobeiCv a| NON sono una *pecora*, Lino!
    nonnaCv n| Bambina, reggile la testa. Tu, con la barba, acqua calda. Tu, col diploma, *zitto*.`);
  await C.fade(1, 900); C.music(null); await C.wait(900); C.sfx('heal'); C.music('ninna'); await palco(C, 'nascita2'); await C.fade(0, 1400);
  await D(C, `| È una bambina. È avvolta in una sciarpa che ha sessant'anni e nessun nodo.
    | La prima cosa che sente è il mare. Per lei c'è sempre stato.
    zobeiCv f| Ci vuole un nome. Io ne avevo uno pronto, ma era da deserto.`);
  const r = await C.choose('Zobeide guarda Ambra. «Dillo tu.»', ['«Marea.»', '«Come Zia.»', '«Dodici. Perché adesso siamo dodici.»']); S.flags.nomeCv = ['Marea', 'Zia Piccola', 'Dodici'][r];
  await D(C, `${r === 0 ? `zobeiCv f| Marea. Va e viene. Come suo padre.` : r === 1 ? `| Zia, sentendo il suo nome, si gira. Guarda la bambina a lungo. Poi rallenta, per non farla ballare.\nzobeiCv f| Zia Piccola. Perché quella grande è occupata.` : `teseoCv n| Non è un nome. È un numero.\nambraCv t| È il mio preferito.\nzobeiCv f| Dodici. Sì. Suona come una che arriva a tavola in tempo.`}
    @wait 600
    sirioCv n| Scusate. La tua stella.
    ambraCv n| Che cos'ha?
    sirioCv n| È *vicina*.
    @wait 600
    | È vero. La stella bassa, quella che non si muove mai, è a mezzo miglio. E sotto c'è una torre a righe bianche e rosse.
    ambraCv s| Non è una stella.
    nonnaCv n| Alla buon'ora.`);
}
export async function faro(C) {
  await palco(C, 'faro'); C.music('lume'); await C.fade(0, 1100);
  await D(C, `| Un faro. In secco da trecento anni, e adesso non più. L'acqua gli gira intorno piano, come un cane che ritrova la porta di casa.
    ambraCv n| C'è qualcuno. Qualcuno la *accende*.
    @sfx quake ; shake .5
    | La spiaggia si solleva. Venti, trenta mucchi di sabbia con due buchi per occhi. Vanno tutti verso la porta del faro.
    teseoCv d| Vogliono spegnerlo.
    ambraCv d| Allora no.`);
  await C.battle('faroCv'); C.music('lume');
  await palco(C, 'faroDopo'); await C.fade(0, 600);
  await D(C, `| La sabbia si ferma. L'onda dopo la porta via.
    teseoCv n| Io resto giù con gli altri, se vuoi.
    ambraCv n| No. Venite su con me. Ho contato i gradini da fuori, sono cento e otto. Non ho voglia di farli da sola.`);
}
export async function madre(C) {
  await palco(C, 'madre'); C.music(null); await C.fade(0, 1200);
  await D(C, `| In cima c'è una stanza tonda. Un letto rifatto, un tavolo, una lampada più alta di un uomo. Una donna di spalle sta pulendo il vetro con uno straccio.
    diomiCv n| ...tremiladuecentottantatré, tremiladuecentottantaquattro...
    @wait 600
    ambraCv n| Ottantacinque.
    | Lo straccio si ferma.
    @wait 900 ; music ilaria
    diomiCv n| Hai perso il conto dell'anno bisestile. Ottantasei... no. No, hai ragione tu.
    | Si gira. Ha la stessa faccia. Solo, con più notti dentro.
    diomiCv t| Hai sempre avuto ragione tu.
    @wait 700
    ambraCv a| *Nove anni.*
    diomiCv t| Sì.
    ambraCv a| Io ho pensato che eri morta! Ho pensato che eri morta per colpa *mia*! Per un otre! L'avevo nascosto io! Ce l'avevo io, mamma, era sotto la...
    diomiCv n| Sotto la coperta. Quella con la frangia.
    @wait 900
    ambraCv s| ...Che cosa?
    | Diomira va al tavolo. Prende un otre vecchio, piccolo, con una cucitura storta. Glielo mette in mano.
    diomiCv n| L'ho visto quella sera stessa. L'ho preso prima di andare. È per *quello* che sono arrivata viva fin qui.
    diomiCv t| Non mi hai fatta scendere, Ambra. Mi hai dato da bere.
    @wait 900
    | Ambra guarda l'otre. Lo gira. È leggerissimo. Nove anni, e pesava così poco.
    ambraCv t| E allora perché?
    diomiCv n| Perché quella luce la vedevo anch'io, da bambina, nei racconti di mia nonna. E una notte, contando, ho capito che non era una storia. Era un *posto*, e la lampada era spenta.
    diomiCv n| Ho letto i registri del porto. La notte che il mare se n'è andato, qui il guardiano si era addormentato. Per la prima volta. La lampada si è spenta, e la mattina non c'era più l'acqua.
    @wait 500
    diomiCv n| Nessuno l'aveva cacciato, il mare. Ha visto la casa al buio, e ha pensato che *non lo aspettasse più nessuno*.
    @wait 700
    ambraCv t| ...Conosco il tipo.
    diomiCv t| Allora l'ho accesa. Tutte le sere. E aspettavo di vedere chi tornava prima. Se lui, o tu.
    sirioCv n| Potevate mandare una lettera!
    diomiCv n| Ne ho mandate *nove*.`);
  await D(C, `@wait 400
    @arriva fulgeCv 11.4 10 up ; walk fulgeCv 11.4 8.6 40
    | Sulla scala c'è Fulgenzio. Ha salito centootto gradini con la cartella di cuoio in braccio. La apre.
    fulgeCv t| Una all'anno. Le portava il postino dei pozzi. Io dovevo inoltrarle.
    | Nove buste. Tutte aperte.
    ambraCv a| Lei lo *sapeva*.
    fulgeCv t| «Il mare torna, avvisate la gente.» La Compagnia vende acqua, signorina. Chi compra acqua, se torna il mare? Mi dissero di tenerle in un cassetto. Poi il livello dei pozzi ha cominciato a *salire*, e io non ho più dormito.
    ${F('beniaSalva') && S.flags.restaCv.fulge === 0 ? `fulgeCv t| E lei stava tornando indietro a prendermi. L'ho vista io, dalla barca. Veniva verso di *me*.` : salvi().fulge ? `fulgeCv t| E lei è tornata indietro a prendermi. Con la barca piena, e l'acqua alla gola.` : `fulgeCv t| E lei mi ha dato un posto su tre. L'avevo pagato, è vero. Ma mi ha chiesto lo stesso se avevo freddo.`}`);
  const r = await C.choose('Nove lettere. Fulgenzio non cerca scuse: le ha già finite.', ['«Le dia a me. Le leggo io, a voce alta, a tutti.»', '«Scenda. E racconti lei a quelli laggiù perché erano ancora nella conca.»']); set('fulgeScelta', r + 1);
  await D(C, r === 0 ? `fulgeCv t| Tutte?\nambraCv n| Tutte. Sono indirizzate a noi.\n| Lui gliele porge. Sembra che gli tolgano un sasso dalle mani.` : `@wait 500\nfulgeCv t| ...È giusto.\n| Scende. Si sente ogni gradino. Poi, dal basso, una voce che comincia tre volte, e alla quarta va avanti.`);
  await D(C, `diomiCv n| Quanti sono, là sotto?
    ambraCv n| Dodici. Ce n'è una nuova.
    diomiCv f| Non avevo dubbi che lo sapessi.`);
  set('lampadaLibera'); C.obj('Riprendi fiato, poi avvicinati alla lampada');
}
export const lettere29 = `| Le nove lettere, una sull'altra. Sono corte. Diomira non è tipo da sprecare inchiostro.\n| La prima: «Il faro funziona. Il mare forse sente. Avvisate chi vive nella conca. E dite ad Ambra che i conti tornavano.»\n| La quinta: «Oggi compie quindici anni. Qualcuno le ha insegnato a riparare il tendone?»\n| L'ultima: «Arriva. Quest'anno arriva. Per favore, *per favore*, che qualcuno la porti via di lì.»\nambraCv t| ...Il tendone l'ho imparato da sola.\n@wait 400\nambraCv n| È venuto un po' storto.`;
export async function arsura(C) {
  await palco(C, 'arsura'); C.music('varco'); await C.fade(0, 700);
  await D(C, `| Ambra appoggia una mano al vetro. È caldo. *Troppo* caldo.
    diomiCv s| Allontanati.
    @sfx quake ; shake .8
    | La stanza si asciuga. Le labbra, gli occhi, le assi del pavimento. Dalla scala sale qualcosa che ha una faccia tonda come un sole di mezzogiorno.
    | «Trecento anni», dice. Ha una voce come carta vetrata. «Trecento anni che lo bevo. Un sorso alla volta. E adesso me ne rimettete dell'*altro*?»
    sirioCv s| Chi è?!
    diomiCv d| È quello che resta quando nessuno aspetta più niente. È l'Arsura.
    | «Spegnetela. Tornerà tutto come prima. Voi con i vostri otri, contati. *Vi piaceva*, contarli.»
    @wait 600
    ambraCv n| Mi piaceva quando tornavano.
    diomiCv d| Ambra. Dietro di me.
    ambraCv d| No, mamma. *Accanto.*`);
  await C.battle('arsuraCv'); await palco(C, 'scelta'); C.music('lume'); await C.fade(0, 900);
  await D(C, `| L'Arsura è diventata un mucchietto di sale. Diomira lo raccoglie con la paletta. Lo mette in un vasetto, e ci scrive «sale».
    @wait 500
    | Dalla finestra si vede tutto. L'acqua, nera e piena di luna. Zia, minuscola, con dodici puntini sopra.
    diomiCv n| Sta ancora salendo. Finché la lampada è accesa, viene. Se resta così, della conca non rimane niente. Solo mare, com'era.
    diomiCv n| Se la spengo adesso si ferma dov'è. Al ginocchio, più o meno.
    ambraCv n| E gli altri che cosa dicono?
    teseoCv n| Dicono di chiedere a te. Sei quella che conta.`);
  await scelta(C);
}
async function scelta(C) {
  const n = bagnati(), ok = n <= 2; if (ok) await D(C, `| Ambra ci pensa. ${n ? 'Li hanno ripresi quasi tutti prima dell\'acqua.' : 'Li hanno ripresi tutti, uno per uno, *prima* dell\'acqua.'} Bastava sapere quando sarebbe salita.\nambraCv n| ...Mamma. Lui viene quando è accesa. E se è spenta si ferma, e dopo un po' se ne va.\ndiomiCv n| Sì.\nambraCv n| Quindi si può *mettere d'accordo*.`);
  const L = [['Spegnere la lampada: il mare resta al ginocchio', 0], ['Lasciarla accesa: il mare torna a casa', 1], ...(ok ? [['Una sera sì e una sera no', 2]] : [])], r = L[await C.choose('La mano sull\'interruttore è quella di Ambra.', L.map(q => q[0]))][1];
  await [finMezza, finTutto, finSera][r](C); await fine(C, r, n);
}
const TUTTI = () => `${S.flags.fulgeScelta === 1 ? `| Le nove lettere sono appese all'osteria, una accanto all'altra. Chi vuole le legge, e chi passa di lì *vuole*.` : `| Fulgenzio ha raccontato tutto, dalla prima lettera all'ultima. Qualcuno non lo saluta ancora. Lui saluta lo stesso, per primo.`}
    beniaCv f| E la mia barca *galleggia*, se qualcuno l'avesse dimenticato.`;
async function finMezza(C) {
  C.W.stage.swap('lampadaCv', 'lampadaBCv'); await D(C, `@sfx knock\n| Clic.\n@wait 900\n| È il rumore più piccolo del mondo. Fuori, l'acqua smette di salire. Resta lì, indecisa, a mezza gamba.\ndiomiCv n| Buonanotte. Resta pure.`);
  await palco(C, 'finMezza'); C.music('speranza'); await C.fade(0, 1400);
  await D(C, `| Il Mare Secco, sulle mappe nuove, si chiama Mare Basso. Si attraversa a piedi, con i pantaloni arrotolati, e chi ha fretta si porta un amico alto.
    | Le case di Ultimacqua adesso stanno sui pali. Gavino serve la minestra dalla finestra. La gente la mangia con i piedi a mollo, e non se ne va più.
    osteCv f| Ho dovuto comprare *altre sedie*.
    ${TUTTI()}
    ambraCv n| Pesca undici centimetri, Beniamino.
    beniaCv n| Undici centimetri di *mare*.
    | Zia è contenta. Qui l'acqua le arriva alla pancia: può camminare e nuotare insieme, e non deve scegliere.
    @wait 500
    diomiCv n| Hai contato?
    ambraCv n| Una volta sola.
    diomiCv f| E?
    ambraCv f| Tornano.`);
}
async function finTutto(C) {
  await D(C, `| Ambra toglie la mano.\nambraCv n| Lasciala accesa. È casa sua.\n@wait 700\n| Fuori, il mare fa un rumore lungo. Come uno che si siede, finalmente, sulla sua sedia.`);
  await palco(C, 'finTutto'); C.music('speranza'); await C.fade(0, 1400);
  await D(C, `| In un mese il Mare Secco non c'è più. C'è il mare, e basta. I bambini di Foce credono che ci sia sempre stato.
    | La carovana fa il traghetto. Parte tutti i giorni, è sempre in ritardo, e a bordo ci sta chiunque. Sul tendone Ambra ha scritto: «POSTI: SÌ».
    nerinaCv n| Assaltiamo le navi, adesso?
    teseoCv n| Il Mancino soffre il mare.
    predoneCv t| Moltissimo.
    nerinaCv n| ...Vendiamo gallette.
    ${TUTTI()}
    | Fulgenzio ha cambiato mestiere. Insegna a nuotare. Lo fa gratis, e ogni volta che lo dice gli viene un piccolo tic.
    @wait 500
    sirioCv n| Rabdomante, in mare. Mi sono rovinato con le mie mani. Trema *sempre*.
    ambraCv f| Ti pago lo stesso.
    sirioCv s| Mi *paghi*?
    diomiCv f| Zia, piano! C'è ${S.flags.nomeCv} che dorme!
    | Zia rallenta. Poi, quando nessuno la guarda, fa una capriola.`);
}
async function finSera(C) {
  await D(C, `diomiCv s| Una sera sì e una no?\nambraCv n| Accesa, e viene. Spenta, e va. Sei ore. Così tutti sanno quando, e nessuno resta indietro.\n@wait 700\ndiomiCv f| Sai come si chiama, questa cosa?\nambraCv n| Un orario.\ndiomiCv f| Una *marea*.`);
  await palco(C, 'finSera'); C.music('speranza'); await C.fade(0, 1400);
  await D(C, `| Adesso il Mare Secco è un mare la metà del tempo. L'altra metà è un deserto con le pozze, e i granchi che si lamentano.
    | Sulla porta di ogni casa c'è una tabella, scritta da Ambra. È precisa al minuto. Accanto, Lia ha disegnato una conchiglia che dice «arrivo», e una che dice «torno subito».
    liaCv f| Torno subito. *Subito*, capito, Teseo?
    teseoCv f| Ho capito.
    ${TUTTI()}
    | Quando c'è l'acqua si va con Zia a nuoto. Quando non c'è, si va con Zia a piedi. Lei non cambia espressione, ma ogni tanto, a metà strada, si ferma e *aspetta*.
    campanCv f| E ogni tanto c'è pure la *nebbia*!
    @sfx bell ; wait 500
    diomiCv n| Tocca a te stasera, o a me?
    ambraCv n| A me. Tu ne hai fatte tremiladuecentottantacinque.
    diomiCv n| E tu quante ne vuoi fare?
    @wait 400
    ambraCv f| Non lo so. Non le conto.`);
}
async function fine(C, r, n) {
  await D(C, `@wait 700
    | Una sera arriva una bottiglia. Galleggia fino al faro, e bussa alla porta. Tre colpi, educati.
    | Dentro c'è un foglio. La scrittura è fatta a onde. È indirizzato alla «Gentile Signora della Luce».
    @wait 600
    | «Grazie. Trecento anni sono tanti. Non sapevo se potevo.»
    ${r === 2 ? `| «P.S. Quando sono venuto via, mi sono portato dietro un'isola. È ancora mia ospite. *Vorrebbe tornare anche lei.*»
    @wait 700
    sirioCv n| ...La bacchetta trema.
    ambraCv n| In che direzione?
    sirioCv n| Giù. No. *Su*.
    | Ambra prende il registro. Una pagina nuova, tutta bianca.
    ambraCv f| Quanti saranno, su un'isola?` : r === 1 ? `| «P.S. Salutate la tartaruga. Da giovane mi doveva una gara.»
    @wait 500
    | Zia, sotto, fa finta di dormire. Ma ha un occhio aperto.` : `| «P.S. Al ginocchio va benissimo. Non vorrei disturbare.»
    @wait 500
    | Quella notte Ambra lascia una candela alla finestra. Una sola. Piccola. Così, per educazione.`}`);
  await C.fade(1, 1500); C.music(null); C.sfx('wind'); await C.wait(900); await C.card('La carovana', `Fine: ${storia('carovana').fini[r]}. ${n ? n === 1 ? 'Ripescati: uno' : 'Ripescati: ' + n : 'Tutti asciutti'}, su undici`, 5200); chiudi('carovana', r); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ Le cose che si guardano
export const VEDUTE29 = {
  pozzo: () => tappa() ? `| Il pozzo della Boa. C'è un lucchetto con sopra scritto «Compagnia dei Pozzi». Dentro, l'acqua è più vicina di quanto dovrebbe.\nsirioCv n| È salita.\nteseoCv n| I pozzi non salgono.` : `| Il pozzo di Ultimacqua. Si tira su il secchio, e l'acqua sa di sale. Poco. Ieri non sapeva di niente.\nosteCv n| Ci metto meno sale nella minestra, così andiamo pari.`,
  barca: `| Una barca da pesca, in secca. Sull'albero, dove c'era la vela, adesso c'è il bucato. Il vento lo gonfia, e per un attimo sembra che voglia partire.`,
  targhetta: `| «ULTIMACQUA. Dopo di qui, niente.» Sotto, a carboncino: «Dopo di qui, la Boa.» E sotto ancora: «Sì, ma dopo?»`,
  boa: `| La vernice è rossa sopra e bianca nel mezzo. Il bianco segna dove arrivava il mare. È più in alto della testa di Teseo.\nteseoCv n| Dove siamo adesso, passavano i pesci.\nsirioCv n| Passeggiavano, non passavano. Erano a casa loro.`,
  ossa: `| Lo scheletro di una balena. Qualcuno ha legato un'altalena alle costole.`,
  relitto: `| Il galeone. Sulla poppa c'è ancora il nome: «Pazienza II».\nsirioCv n| E la *Pazienza I*?\nteseoCv n| L'hanno persa.`,
  ancora: `| Un'ancora più alta di Ambra. La catena entra nella sabbia e non finisce. Se ci si appoggia l'orecchio, *tira*.`,
  fossili: `| Un pesce di pietra. Anzi no. Un pesce *duro*. Ambra lo tocca con un dito, e lo toglie subito. È umido.`,
  falo: `| Il fuoco. La cosa che fa più compagnia, e l'unica che non beve.`,
};
CHATS.push(
  { id: 'cvBarile', storia: 'carovana', t: 'Dietro la porta', who: ['ambraCv', 'teseoCv'], bond: 'rimorchioCv', if: () => tappa() < 3, txt: `ambraCv n| Perché hai smesso di fare il predone?
teseoCv n| Una volta ho sfondato un portone di quercia. Dietro c'era una festa di compleanno. Una bambina, sette anni.
ambraCv n| E che cosa hai fatto?
teseoCv n| Sono rimasto fermo. Poi suo padre mi ha dato una fetta di torta. *Pensava che fossi il prestigiatore.*
@wait 400
ambraCv n| E tu?
teseoCv t| Ho fatto sparire una moneta. È stata la cosa più difficile della mia vita.` },
  { id: 'cvSedia', storia: 'carovana', t: 'Una sedia', who: ['ambraCv', 'sirioCv'], bond: 'spruzzoCv', if: () => tappa() > 0, txt: `ambraCv n| Da che sedia l'hai staccata, la bacchetta?
sirioCv n| Da quella di mio padre. Lui sì che la trovava, l'acqua. Diceva che io ero sordo.
ambraCv n| Sordo?
sirioCv n| «L'acqua chiama, e tu non senti.» Allora me ne sono andato, e ho cominciato a fingere.
@wait 400
ambraCv n| E adesso?
sirioCv t| Adesso chiama. E io vorrei tanto dirglielo.` },
  { id: 'cvTurni', storia: 'carovana', t: 'Turni di guardia', who: ['sirioCv', 'teseoCv'], bond: 'panniCv', if: () => tappa() > 1, txt: `sirioCv n| Come fai a restare sveglio, di guardia?
teseoCv n| Penso alle cose che ho rotto. In ordine.
sirioCv n| E quando le finisci?
teseoCv n| Non le finisco. Ho lavorato molto.
@wait 300
sirioCv n| Io conto le bugie. Ci si addormenta subito.
teseoCv f| Allora il primo turno lo faccio io.` },
  { id: 'cvFrangia', storia: 'carovana', t: 'La coperta con la frangia', who: ['ambraCv', 'diomiCv'], bond: 'terzaCv', if: () => F('lampadaLibera'), txt: `diomiCv n| Ce l'hai ancora, la coperta?
ambraCv n| È di Zia. La mette quando fa freddo.
diomiCv n| E la frangia?
ambraCv n| La mangia.
@wait 500
diomiCv t| Mi sono persa *tutto*.
ambraCv n| Non tutto. Il tendone è ancora storto. Se vuoi, domani, mi fai vedere.` },
);
