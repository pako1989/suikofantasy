// Pronto, chi parla?: dialoghi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Tre notti al centralino: i fili sono pochi e l'orecchio è uno. Si sceglie chi collegare e quale telefonata ascoltare; quello che si è sentito serve l'ultima notte.
// Non deve anticipare nulla della storia principale. Posizioni e inneschi stanno in scene33.js.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { centralino } from '../centralino.js';

export const PALCHI33 = {};
const palco = (C, id) => PALCHI33[id](C);
export const NOMI33 = { orsolaLz: 'Orsola', brizioLz: 'Brizio', ersilioLz: 'Ersilio', vannaLz: 'Vanna, la dottoressa', savinaLz: 'Savina, la fornaia', rovisLz: 'Rovis, della cava', amaliaLz: 'Amalia', palmaLz: 'Palma, l\'ostessa', cosmaLz: 'Cosma, il pastore', voceLz: 'La linea 27' };

// ---------------------------------------------------------------- Le linee del paese
export const POSTI = [
  { id: 'osteria', n: 'Osteria', s: 'Palma' }, { id: 'stalla', n: 'Stalla', s: 'Cosma' }, { id: 'cava', n: 'Cava', s: 'Rovis' }, { id: 'forno', n: 'Forno', s: 'Savina' },
  { id: 'medico', n: 'Dottoressa', s: 'Vanna' }, { id: 'soccorso', n: 'Ersilio', s: 'ex Soccorso' }, { id: 'amalia', n: 'Amalia', s: 'in pensione' }, { id: 'casa', n: 'Linea 27', s: 'staccata' },
];
// Chi crede a chi. Si capisce ascoltando le telefonate, o parlando con la gente di giorno
export const FIDATI = { osteria: 'medico', stalla: 'soccorso', cava: 'amalia' };
export const NOTA33 = {
  osteria: ['Palma, l\'osteria', 'Non crede a nessuno, nemmeno al calendario. Alla dottoressa sì: le ha detto una cosa brutta quando era vera.'],
  stalla: ['Cosma, la stalla', 'Per lui Ersilio è quello che gli ha riportato giù trentuno pecore su trentuno, con la neve alla cintola.'],
  cava: ['Rovis, la cava', 'Comanda a tutti. Con Amalia abbassa la voce. Lei ha ascoltato le telefonate di suo padre per quarant\'anni, e lui lo sa.'],
};
export const notte = () => S.flags.notteLz || 1, sentite = () => S.flags.sentiteLz || [];
const segna = k => { if (!sentite().includes(k)) S.flags.sentiteLz = [...sentite(), k]; };
const mezza = k => POSTI.find(p => p.id === k).s;
const uguali = ([a, b], x, y) => a === x && b === y || a === y && b === x;

// Un'ondata: si collega, poi si sceglie che cosa ascoltare. TEL: le telefonate chieste. Gli altri incontri sono in STORTE
async function ondata(C, titolo, dice, chiama, cavi) {
  const L = await centralino({ titolo, dice, posti: POSTI.filter(p => p.id !== 'casa'), chiama, cavi });
  const mute = chiama.filter(c => !L.some(f => f.includes(c.da)));
  if (mute.length) await D(C, `| ${mute.map(c => mezza(c.da)).join(' e ')}: la luce lampeggia ancora un po'. Poi si spegne, offesa.`);
  const r = L.length > 1 ? await C.choose('Hai un orecchio solo. Quale linea ascolti?', L.map(([a, b]) => `${mezza(a)} con ${mezza(b)}`)) : 0;
  const f = L[r], c = chiama.find(q => uguali(f, q.da, q.vuole));
  if (c) { segna(c.k); await D(C, TEL[c.k]); } else await D(C, storta(f));
  if (L.length > 1) await D(C, `| ${L.length > 2 ? 'Le altre' : 'L\'altra'} non l'ha sentita nessuno. Una spia si spegne, e quello che si sono detti resta a loro.`);
}
const TEL = {
  osteria: `palmaLz n| Vanna? Sono Palma. Mio marito russa in un modo nuovo.
    vannaLz n| Nuovo come?
    palmaLz n| Con un fischio alla fine. Mio cognato dice che è il cuore. Io a mio cognato non credo. Non credo nemmeno a mio marito, che dice che non russa.
    vannaLz n| Giratelo sul fianco. Se il fischio cambia nota, è il naso.
    palmaLz n| ...Ha cambiato nota.
    vannaLz f| Allora buonanotte.
    palmaLz n| Lo sa perché chiamo sempre lei? Quando mia madre stava male, tutti dicevano *vedrà che passa*. Lei mi ha detto: Palma, non passa. Da allora, quello che dice lei per me è già successo.`,
  stalla: `cosmaLz n| Ersilio. Dormivi?
    ersilioLz n| No.
    cosmaLz n| Le pecore non vogliono entrare. Stanno tutte in cima al recinto, girate a monte. Trentuno facce.
    ersilioLz n| Il lupo?
    cosmaLz n| Il lupo lo guardano con paura. Questa cosa la guardano come si guarda uno che sta per dire qualcosa.
    @wait 400
    cosmaLz n| Senti. Se mi dici che devo venire giù, io vengo giù. Non chiedo perché. Quella notte con la neve alla cintola non te l'ho chiesto.
    ersilioLz t| Non dirmi queste cose, Cosma.
    cosmaLz n| Perché?
    ersilioLz n| ...Che ore sono?`,
  cava: `rovisLz a| Amalia. Chi è questa nuova, al centralino?
    amaliaLz n| Buonasera anche a te, Rovis.
    rovisLz n| ...Buonasera. Chi è?
    amaliaLz n| Una che sente. Come me.
    rovisLz n| Le dica che la cava lavora di notte perché *può*. E che se qualcuno chiede delle mine, le mine sono in regola.
    amaliaLz n| Anche tuo padre diceva «in regola». Lo diceva con la stessa pausa prima. Ho quarant'anni di telefonate in testa, Rovis. Non farmele cercare.
    @wait 500
    rovisLz t| ...No, signora.
    amaliaLz n| Bravo. Mettiti la sciarpa.`,
  forno: `palmaLz n| Savina, il pane di domani. Quaranta pezzi.
    savinaLz n| Trentadue. La farina fa i capricci, stanotte. Trema.
    palmaLz n| *Trema?*
    savinaLz n| Nella madia. Fa i cerchi, come l'acqua. Mia nonna diceva: quando canta la pietra, porta giù il pane.
    palmaLz n| E che vuol dire?
    savinaLz f| Che il forno in basso era più comodo, credo. Mia nonna parlava così, poi aveva ragione, e nessuno se lo ricordava.`,
  medico: `cosmaLz n| Dottoressa, si possono visitare trentuno pecore per telefono?
    vannaLz n| Che cos'hanno?
    cosmaLz n| Niente. È questo. Non mangiano, non dormono, non litigano. Stanno zitte tutte insieme.
    vannaLz n| Anche i miei due ricoverati si sono svegliati alla stessa ora. Hanno detto tutti e due che gli fischiavano i denti.
    cosmaLz n| I denti?
    vannaLz n| Quelli d'oro.`,
};
// Due persone che non si erano cercate
const storta = ([a, b]) => { const k = [a, b].sort().join('+'); return STORTE[k] || `| ${mezza(a)} dice pronto. ${mezza(b)} dice pronto. Poi restano tutti e due in linea, a respirare, perché riattaccare per primi sembra maleducato.\n| Dopo un minuto si augurano la buonanotte. Sembrano contenti.`; };
const STORTE = {
  'cava+soccorso': `rovisLz a| Con chi parlo?\nersilioLz n| Ersilio.\n| Silenzio. È un silenzio vecchio: si sente che ci hanno già abitato in due.\nrovisLz n| ...Hanno sbagliato linea.\nersilioLz n| Undici anni fa no.\n| Riattaccano insieme.`,
  'osteria+stalla': `palmaLz a| Cosma! Mi devi tre pranzi.\ncosmaLz n| Quattro.\npalmaLz s| ...Quattro?\ncosmaLz n| Uno l'hai dimenticato tu. A me dispiaceva.`,
  'cava+osteria': `rovisLz n| Domani a pranzo siamo in dodici.\npalmaLz n| Pagate in undici, come l'altra volta?\nrovisLz a| *Chi ha passato questa linea?*`,
  'soccorso+stalla': TEL.stalla, 'medico+osteria': TEL.osteria, 'amalia+cava': TEL.cava,
};
// Quello che chi ascolta impara vale anche se la linea è storta
export const saCheCrede = k => sentite().includes(k) || F('chiesto_' + k);

// ---------------------------------------------------------------- Prima notte
const VOCE = `voceLz n| Pronto? Mi passi il soccorso, per favore?`;
export async function prologo(C) {
  await palco(C, 'notteUno'); C.music('memoria'); await C.fade(0, 1300);
  await D(C, `| Passo Cornice, novecento metri. Un paese, una cava, trentasette telefoni. Il trentottesimo è questo, e serve a far parlare gli altri.
    amaliaLz n| La luce si accende: qualcuno chiama. Tu infili lo spinotto, dici «Centrale», e chiedi con chi. Poi li unisci. Poi *esci*.
    orsolaLz n| Esco dalla stanza?
    amaliaLz n| Dalla telefonata. È la parte difficile. Per quale motivo ti hanno licenziata, in città?
    orsolaLz n| Perché non uscivo.
    @wait 400
    amaliaLz f| Allora forse va bene.
    | Amalia ha fatto il turno di notte per quarant'anni. Da ieri è in pensione. Si è messa il cappello tre volte, e tre volte l'ha tolto per spiegare ancora una cosa.
    amaliaLz n| I fili buoni sono due. Il terzo lo sta aggiustando Brizio, dall'autunno. La stufa tira se le parli. E alle due e venti fatti un tè.
    orsolaLz n| Perché alle due e venti?
    amaliaLz n| Perché ci vuole un po' a farlo. E così non sei seduta qui.
    | Si mette il cappello. Questa volta esce.`);
  await C.fade(1, 500); await C.card('Pronto, chi parla?', 'La prima notte', 3000); await palco(C, 'solaUno'); await C.fade(0, 800);
  await D(C, `| Le undici e dieci. Due luci si accendono insieme, come se si fossero messe d'accordo.
    orsolaLz d| Centrale.`);
  await ondata(C, 'Le undici e dieci', 'Tocca chi chiama, poi la presa da collegare. Chi vuoi, non per forza chi hanno chiesto.', [{ da: 'osteria', vuole: 'medico', k: 'osteria', dice: 'chiede la dottoressa. «È per un russare.»' }, { da: 'stalla', vuole: 'soccorso', k: 'stalla', dice: 'chiede Ersilio. «Se è sveglio. È sveglio.»' }], 2);
  C.music('sogno'); await D(C, `| Mezzanotte. L'una. La stufa ha smesso di tirare, e Orsola le ha chiesto scusa.
    | Alle due e diciannove mette su l'acqua. Non per obbedire. Per il freddo.
    @sfx bell ; shake .2 ; wait 500
    | Si accende una luce. In basso a destra, dove le prese non hanno il nome. C'è solo un numero, a matita: 27.
    orsolaLz n| Centrale.
    ${VOCE}
    @wait 600
    | È una voce di bambina. È calma. È la calma di chi ha già deciso che tocca a lei.
    orsolaLz s| Il soccorso? Che cosa è successo? Dove sei?
    voceLz n| Siamo alla casa in alto. La nonna dice che canta la pietra.
    orsolaLz n| Come ti chiami?
    voceLz n| Pronto? Mi passi il soccorso, per favore?
    orsolaLz n| Sì. Subito. Dimmi solo...
    voceLz n| Siamo alla casa in alto.
    | Clic. L'acqua bolle. La luce del 27 è spenta. E la presa, quando Orsola ci mette il dito sopra, è fredda e piena di polvere.
    @sfx bell
    | Si accende un'altra luce. Questa il nome ce l'ha.
    ersilioLz n| Centrale? Sono Ersilio. Volevo sapere l'ora.
    orsolaLz n| Le... due e ventuno.
    ersilioLz n| Grazie. Tutto tranquillo, su?
    orsolaLz s| Su *dove*?
    | Ha già riattaccato.`);
  S.flags.notteLz = 1; await C.fade(1, 1000); await C.card('Il primo giorno', 'La luce, in paese, arriva alle dieci', 2600); C.obj(CHIEDI);
}
const CHIEDI = 'Chiedi in paese della linea 27, poi segui i pali sulla strada alta', TURNO = 'Torna alla centrale quando sei pronta per il turno di notte', SALI = 'Sali alla casa in alto, dopo il palo 27', ULTIMA = 'Torna alla centrale per l\'ultima notte';

// ---------------------------------------------------------------- Di giorno: la gente. Due giorni, parole diverse
const chiesto = k => set('chiesto_' + k);
export const VOCI33 = {
  palma: () => { if (notte() > 1) chiesto('osteria'); return notte() > 1 ? `palmaLz n| Dicono che la montagna si muove. Dicono anche che il mio stufato è pesante. La gente dice.\norsolaLz n| E se fosse vero?\npalmaLz n| Lo stufato?\norsolaLz n| La montagna.\npalmaLz n| Me lo deve dire Vanna. Se me lo dice Vanna, chiudo il gas e vado. Se me lo dicono gli altri, apro una bottiglia.` : `palmaLz n| Il 27? È staccato. C'era la frana, undici anni fa. Una casa in alto, di gente che veniva per la stagione.\norsolaLz n| E chi c'era dentro?\npalmaLz n| ...Lo vuole con le patate o senza?`; },
  cosma: () => { if (notte() > 1) chiesto('stalla'); return notte() > 1 ? `cosmaLz n| Sono ancora in cima al recinto. Trentuno. Le ho chiamate per nome, e mi hanno guardato come si guarda uno in ritardo.\norsolaLz n| Lei verrebbe via, se glielo dicessi io?\ncosmaLz n| No. Senza offesa. Se me lo dice Ersilio sì. Lui le ha contate con me, quella volta. Al buio, col dito.` : `cosmaLz n| Il 27 è l'ultimo palo. Dopo c'è la casa. Cioè: dopo c'è *dove stava* la casa.\norsolaLz n| E chi ci abitava?\ncosmaLz n| Una vecchia, una bambina e otto capre. Non hanno trovato nessuno. Nessuno vuol dire nessuno: né vivi, né altro. Qui quella parola la diciamo piano.`; },
  vanna: () => notte() > 1 ? `vannaLz n| Tre persone con il mal di denti, stamattina. Tutte con denti d'oro. E la mia bacinella di metallo fa la nota *la*, da sola, verso le due.\norsolaLz n| Il cristallo dei pali canta quando la terra si muove. Me l'ha detto Brizio.\nvannaLz n| Allora non è una malattia. È una visita. La montagna ci sta tastando il polso.` : `vannaLz n| Dorme poco, vedo. Il turno di notte?\norsolaLz n| Ha mai sentito parlare della linea 27?\nvannaLz t| Sono arrivata dopo. Ma ho in cura Ersilio, e Ersilio non dorme da undici anni. Le due e venti, tutte le notti. Gli ho dato gocce per un cavallo.`,
  savina: () => notte() > 1 ? `savinaLz n| Oggi trentadue pani, e tutti storti da una parte. Sempre la stessa. Verso valle.\norsolaLz n| Lei da quanto è qui?\nsavinaLz n| Tre anni che ho il forno. Prima ero giù, da una zia. E prima ancora, più su di tutti.\norsolaLz n| Più su?\nsavinaLz f| Mi suona il forno. Scusi. Io lascio suonare tre volte, poi faccio da sola.` : `savinaLz f| Lei è la nuova voce! La immaginavo più alta.\norsolaLz n| Conosce la linea 27?\n| Savina pulisce il banco. Lo aveva appena pulito.\nsavinaLz n| In questo paese c'è una domanda che nessuno fa. Io sono qui da tre anni, e aspetto che me la facciano.\norsolaLz n| Quale?\nsavinaLz n| Eh. Se gliela dico io, non vale.`,
  rovis: () => { if (notte() > 1) chiesto('cava'); return notte() > 1 ? `rovisLz a| La cava non si ferma per una centralinista che sente le voci!\norsolaLz n| Per chi si fermerebbe?\nrovisLz n| Per nessuno. Mio padre non si fermava per nessuno.\norsolaLz n| E Amalia?\n| Rovis si guarda intorno. Si aggiusta la sciarpa.\nrovisLz n| ...Che cosa le ha detto Amalia?` : `rovisLz n| Il 27 è una linea morta. L'ho fatta staccare io, di persona. Costava due monete al mese.\norsolaLz n| Stanotte ha suonato.\nrovisLz a| Allora mi deve due monete.`; },
  amalia: () => notte() > 1 ? `amaliaLz t| Undici anni che mi faccio il tè alle due e venti. La prima volta ho risposto. La seconda anche. Poi ho pensato: se rispondo sempre, quella bambina non smette mai di chiamare.\norsolaLz n| Lei passò quella telefonata? La prima. Quella vera.\namaliaLz n| La passai. È il mio mestiere. Subito, al primo squillo.\norsolaLz n| A chi?\namaliaLz c| Questo si esce dalla stanza, e non si dice.` : `amaliaLz n| Ti avevo detto di farti un tè.\norsolaLz n| L'ho fatto. Ha suonato lo stesso.\namaliaLz n| Lo so. L'ho sentito da casa. Quarant'anni, e l'orecchio non va in pensione.\namaliaLz n| Se vuoi sapere del 27, chiedi a Brizio. Lui parla con i pali. Loro, mi dicono, rispondono.`,
};

// ---------------------------------------------------------------- Il palo 27
export async function palo(C) {
  await C.fade(1, 600); await palco(C, 'palo'); C.music('varco'); await C.fade(0, 900);
  await D(C, `| La strada alta finisce al palo 27. C'è un uomo in cima, con gli scarponi chiodati, che sta facendo la predica a un isolatore.
    brizioLz n| Tu non devi suonare. Sei staccato. Ti ho staccato *io*. Abbi un po' di dignità.
    orsolaLz n| Brizio?
    brizioLz s| Oh! La voce nuova! Più alta, me la immaginavo.
    orsolaLz n| Lo dicono tutti. Stanotte il 27 ha chiamato.
    | Brizio scende. Ci mette un po': una gamba non si piega. Tira fuori dalla tasca un cristallo grande come una noce, azzurro, avvolto nella stagnola di un cioccolatino.
    brizioLz n| Ce n'è uno in ogni palo. Porta la voce. Buona roba, ma ha un difetto: è *affezionato*. L'ultima cosa che ha sentito, se la tiene.
    orsolaLz n| E questa, l'ultima cosa che ha sentito...
    brizioLz n| Undici anni fa. Poi il filo si è rotto, e non ha sentito più niente. Quando lo scuoti, la ridice.
    @wait 500
    orsolaLz n| Quindi non c'è nessuna bambina.
    brizioLz t| C'è stata una telefonata. Questo è tutto quello che ne resta.
    orsolaLz n| Brizio. *Chi* lo scuote?
    @sfx quake ; shake .8
    | Il palo vibra. È una nota sola, bassa. La sentono prima i denti, poi le orecchie. E dal filo spezzato cominciano a scendere voci, a pezzi, con le gambe.
    brizioLz s| Echi! Quando il cristallo canta forte, gli avanzi prendono corpo! Stia dietro di me! No, *davanti!* Io ho la gamba!`);
  await C.battle('echiLz'); set('paloLz');
  await D(C, `| L'ultimo Eco si scioglie dicendo «buonasera, buonasera, buonas».
    brizioLz n| Di solito ne vien giù uno all'anno. Oggi tre.
    orsolaLz n| Stanotte ha chiamato alle due e venti. E le altre notti?
    brizioLz n| Sempre alle due e venti. È l'ora della prima mina, giù alla cava. Un colpetto, il palo si sveglia, dice la sua, si riaddormenta.
    | Orsola guarda il monte. È lì, fermo, con la faccia di chi non ha fatto niente.
    orsolaLz d| Stanotte viene in centrale con me. Porti il terzo filo.
    brizioLz n| Non è ancora aggiustato.
    orsolaLz n| Dall'autunno.
    brizioLz f| ...Lo aggiusto per strada.`);
  await C.fade(1, 700); C.obj(TURNO);
}

// ---------------------------------------------------------------- Seconda notte
export async function notteDue(C) {
  await C.fade(1, 700); await C.card('La seconda notte', 'Tre fili, un orecchio', 2800); await palco(C, 'notteDue'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| Brizio ha aggiustato il terzo filo con la stagnola del cioccolatino. Il cioccolatino, dice, era un sacrificio necessario.
    brizioLz n| E lei ascolta *davvero?* Tutte?
    orsolaLz n| Una. Ho un orecchio solo per la cuffia. Le altre passano, e io non saprò mai che cosa si sono dette.
    brizioLz n| E come sceglie?
    orsolaLz n| Male, di solito.`);
  await ondata(C, 'Le undici e mezza', 'Tre luci, tre fili. Se ne ascolta una sola.', [{ da: 'cava', vuole: 'amalia', k: 'cava', dice: 'chiede Amalia. Non dice per favore, poi lo dice.' }, { da: 'osteria', vuole: 'forno', k: 'forno', dice: 'chiede il forno. «È per il pane.»' }, { da: 'stalla', vuole: 'medico', k: 'medico', dice: 'chiede la dottoressa. «Per trentuno pazienti.»' }], 3);
  C.music('sogno'); await D(C, `| All'una e quaranta Orsola mette su l'acqua, per essere pronta alle due e venti.
    @sfx bell ; shake .5
    orsolaLz s| È presto.
    brizioLz s| È *quaranta minuti* presto. La mina è alle due e venti! Chi l'ha scosso?
    ${VOCE}
    orsolaLz n| La mina non c'entra. Il palo non si sveglia per la cava, stanotte. Si sveglia da solo.
    brizioLz t| I pali non si svegliano da soli.
    orsolaLz n| Allora è quello che c'è sotto.
    voceLz n| Siamo alla casa in alto. La nonna dice che canta la pietra.
    | Il filo buono è libero. La voce aspetta. Aspetta da undici anni che qualcuno la passi.`);
  const r = await C.choose('A chi passi la linea 27?', ['A Ersilio, come chiede la voce', 'Ad Amalia, che la conosce', 'A nessuno: la ascolti fino in fondo']); S.flags.passataLz = r;
  await D(C, [`| Uno squillo solo.
    ersilioLz n| Che ore s...
    voceLz n| Pronto? Mi passi il soccorso, per favore?
    @wait 900
    voceLz n| Siamo alla casa in alto. La nonna dice che canta la pietra.
    | Si sente un uomo respirare. Poi si sente un uomo che non respira.
    ersilioLz t| ...Domattina.
    orsolaLz s| Come?
    ersilioLz c| È quello che ho detto. C'era la nebbia. Avevo due uomini con la febbre. Ho detto: *piccola, domattina saliamo*. E alle quattro è venuto giù tutto.`,
  `| Tre squilli. Amalia risponde al quarto, che per lei è un'enormità.
    amaliaLz t| Ti avevo detto di farti il tè.
    voceLz n| Mi passi il soccorso, per favore?
    amaliaLz t| Te l'ho passato, tesoro. Te l'ho passato subito. È lui che...
    | Si ferma. Quarant'anni di mestiere le mettono una mano sulla bocca. Poi, per la prima volta, Amalia la sposta.
    amaliaLz c| Rispose Ersilio. C'era la nebbia, aveva due uomini con la febbre. Le disse: *domattina saliamo*. Alle quattro è venuto giù tutto. Io ero ancora in linea. Non ero uscita dalla stanza.`,
  `| Orsola preme la cuffia sull'orecchio, e non dice niente.
    voceLz n| Siamo alla casa in alto. La nonna dice che canta la pietra.
    | Poi un fruscio. Poi, lontanissima, sotto il fruscio, un'altra voce. Un uomo.
    | «*Piccola, c'è la nebbia. Domattina saliamo.*»
    brizioLz s| Questa... non l'avevo mai sentita. Riattaccano tutti prima.
    orsolaLz t| È Ersilio.
    brizioLz t| Che chiede l'ora ogni notte. Alle due e ventuno.
    orsolaLz n| Non chiede l'ora. Chiede se ha richiamato.`][r]);
  await D(C, `@sfx quake ; shake .7
    | Le tazze fanno un passo verso il bordo del tavolo. Tutte insieme, educatamente.
    orsolaLz d| Brizio, undici anni fa. Quando cantò la pietra, quanto tempo passò prima della frana?
    brizioLz n| La nonna della bambina lo sentì di sera. Venne giù alle quattro.
    orsolaLz n| Allora non è un fantasma. È un *allarme*. L'unico di tutta la valle, e Rovis l'ha fatto staccare per due monete al mese.`);
  S.flags.notteLz = 2; await C.fade(1, 900); await C.card('Il secondo giorno', 'La casa in alto', 2600); C.obj(SALI);
}

// ---------------------------------------------------------------- La casa in alto
export async function casa(C) {
  await C.fade(1, 600); await palco(C, 'casa'); C.music('triste'); await C.fade(0, 1000);
  await D(C, `| Della casa in alto restano una soglia, mezzo camino e una porta, in piedi da sola in mezzo ai sassi. Qualcuno ci ha appeso un campanaccio di capra. È lucido.
    | Davanti alla porta c'è Savina, con un pane sotto il braccio.
    orsolaLz n| Lo porta tutte le settimane?
    savinaLz n| Il giovedì. Alla nonna piaceva quello del giorno prima. Questo è di ieri.
    @wait 600
    orsolaLz n| Savina. Glielo chiedo io. *Che cosa è successo alla bambina del 27?*
    | Savina ci mette un momento. Poi ride, piano, e si asciuga gli occhi con il grembiule. Resta una riga di farina.
    savinaLz f| Tre anni. *Tre anni*, ci avete messo.
    savinaLz n| Ho chiamato. Mi hanno detto domattina. La nonna ha detto: domattina è una bella parola, prendi le capre. Siamo scese dall'altra parte, con la lanterna. Otto capre, una nonna, e io che facevo la fila.
    brizioLz s| Eravate *fuori*?
    savinaLz n| Da un'ora. L'abbiamo sentita venire giù alle spalle. La nonna non si è girata. Ha detto: hai chiuso la porta? Io ho detto sì. Ha detto: brava.
    orsolaLz t| E non l'avete detto a nessuno.
    savinaLz n| Avevo otto anni, stavo da una zia a due valli da qui. Poi sono cresciuta, sono tornata, e ho visto che quando passo davanti alla strada alta la gente abbassa la voce. Ho capito che qui ero morta. È una cosa difficile da correggere al banco del pane.
    orsolaLz n| Ersilio...
    savinaLz t| Compra due pagnotte al giorno. Ne mangia una. Mi guarda le mani e non mi chiede niente. Io aspettavo che chiedesse. Forse lui aspettava che glielo dicessi. Siamo stati molto educati.
    @sfx knock
    rovisLz a| *Via da lì!* Questa è proprietà della cava!`);
  await palco(C, 'casaRovis'); await C.fade(0, 500); await D(C, `| Rovis è venuto con tre uomini e una cesoia da fili.
    orsolaLz d| Il palo 27 canta da due notti. La montagna si muove. Deve fermare le mine e svuotare il quartiere basso.
    rovisLz a| Per un *telefono rotto?* Tagliate quel filo. Tagliatelo, così smette!
    brizioLz a| Quel filo è *mio!* Cioè, del Comune! Cioè, giù le mani!
    savinaLz d| Io lascio suonare tre volte. Poi faccio da sola.
    | Appoggia il pane sulla soglia. Si rimbocca le maniche.`);
  await C.battle('cesoieLz'); set('casaLz');
  await D(C, `rovisLz n| ...Mio padre ha detto che era stata la pioggia. L'altra volta. Me l'ha detto così tante volte che piove, quando ci penso.
    orsolaLz n| E lei che cosa pensa?
    rovisLz t| Che non ho mai chiesto.
    | Se ne va con i suoi uomini, senza la cesoia. La montagna, sotto i piedi di tutti, fa un rumore da stomaco.
    brizioLz n| Quante case ci sono, nel quartiere basso?
    savinaLz n| Tre che contano. L'osteria, la stalla e gli alloggi della cava. Se si muovono quelle, si muovono tutti.
    orsolaLz n| E a noi crederanno?
    brizioLz n| A noi no. In questo paese ognuno crede a una persona sola.
    | Orsola si tocca l'orecchio della cuffia.
    orsolaLz d| Lo so. Ho sentito.`);
  await C.fade(1, 700); C.obj(ULTIMA);
}

// ---------------------------------------------------------------- L'ultima notte
export async function ultima(C) {
  await C.fade(1, 700); await C.card('La terza notte', 'La linea 27 suona dalle dieci', 3000); await palco(C, 'notteTre'); C.obj('Svuota il quartiere basso prima della frana'); C.music('fuoco'); await C.fade(0, 900);
  await D(C, `@shake .4
    ${VOCE}
    ${VOCE}
    | Non smette più. Le parole si accavallano, come gente che spinge a una porta.
    brizioLz s| Undici anni fa ci mise una sera. Adesso va di corsa. Un'ora. Forse meno.
    savinaLz n| È strano, sentirsi. Ero più educata.
    orsolaLz d| Tre fili, tre case. Se chiamo io, mi ridono in faccia. Devo farli chiamare da chi dico io.`);
  const L = await centralino({ titolo: 'Svuotare il quartiere basso', dice: 'Tre case da avvisare: Osteria, Stalla, Cava. Collega ognuna con la persona a cui crede.', posti: POSTI, cavi: 3 });
  const ok = Object.keys(FIDATI).filter(k => L.some(f => uguali(f, k, FIDATI[k]))), no = Object.keys(FIDATI).filter(k => !ok.includes(k)); S.flags.convintiLz = ok;
  for (const k of ok) await D(C, SI[k]); for (const k of no) await D(C, NO[k]);
  C.music('varco');
  if (no.length) {
    await D(C, `orsolaLz d| Allora si va a bussare.\nsavinaLz n| Tre volte. Poi si fa da soli.\n| ${no.length > 1 ? 'Corrono di casa in casa' : 'Corrono'}, con i lampioni che ballano e le voci che scendono dai pali.`);
    await C.battle(no.length > 1 ? 'viaMoltiLz' : 'viaLz'); await D(C, `| Alla fine escono tutti. ${no.length > 1 ? 'In camicia da notte, con le galline, con una credenza.' : 'Con il gatto, con la coperta, con una faccia da reclamo.'} Ci sono voluti venti minuti che non avevano.`);
  } else await D(C, `| Le porte del quartiere basso si aprono una dopo l'altra, senza gridare. In dodici minuti la strada è piena di lanterne che salgono verso la chiesa.\nbrizioLz s| Dodici minuti. Con *tre telefonate*.\norsolaLz f| E neanche una era mia.`);
  await C.fade(1, 600); await palco(C, 'crollo'); await C.fade(0, 700);
  await D(C, `| Al palo 27 ci sono tutti e tre, con l'ultimo giro di filo. Il cristallo non è più azzurro. È bianco, e fa male guardarlo.
    brizioLz s| Se continua così, è lui che si porta giù il monte! Il canto fa tremare la roccia, la roccia fa cantare il cristallo...
    orsolaLz n| E se qualcuno gli rispondesse?
    brizioLz n| Come sarebbe?
    orsolaLz d| Chiede il soccorso da undici anni. *Nessuno gli ha mai detto che va bene così.*
    @sfx quake ; shake 1.4
    | Le voci si staccano dal filo tutte insieme. Buonasera, chi parla, mi senti, domattina, domattina, domattina. Fanno una cosa sola, alta come il palo, con una cornetta al posto della faccia.`);
  await C.battle('ronzioLz'); set('ronzioLz');
  await D(C, `@sfx crollo ; shake 2 ; wait 900
    | Alle tre meno dieci la montagna viene giù. Ci mette quaranta secondi. Prende la stalla, l'osteria, metà degli alloggi. Poi si siede, con un sospiro, dove prima c'era una piazza.
    | Davanti alla chiesa, qualcuno conta. Conta ad alta voce, col dito, al buio.
    cosmaLz n| ...Trenta. Trentuno.
    palmaLz n| Parlavamo delle *persone*, Cosma.
    vannaLz f| Ci sono tutti.`);
  await finale(C);
}
const SI = {
  osteria: `vannaLz d| Palma, sono Vanna. La montagna viene giù stanotte. Non passa.\n| Un secondo di silenzio.\npalmaLz n| Chiudo il gas.`,
  stalla: `ersilioLz n| Cosma. Vieni giù.\ncosmaLz n| Arrivo.\n| Tutto qui. È stata la telefonata più corta in quarant'anni di registro.`,
  cava: `amaliaLz d| Rovis. Suona la sirena e fai uscire i tuoi.\nrovisLz a| Le mine sono in reg...\namaliaLz n| Tuo padre, undici anni fa, alle quattro e dieci. Vuoi che ti dica che cosa mi disse? Lo so a memoria.\n@wait 500\n| Dalla finestra si sente partire la sirena della cava.`,
};
const NO = {
  osteria: `palmaLz n| La montagna. Certo. E io sono la regina madre. Buonanotte.\n| Clic. All'osteria la luce resta accesa. Qualcuno apre una bottiglia.`,
  stalla: `cosmaLz n| Lo dicono le pecore, lo dice lei. Ma io le pecore non le capisco, e lei non la conosco.\n| Clic. Alla stalla non si muove niente.`,
  cava: `rovisLz a| Fermare tutto? Me lo dica *di persona*, se ha coraggio!\n| Clic. Giù alla cava qualcuno accende un'altra lampada, e ricomincia a picchiare.`,
};

// ---------------------------------------------------------------- I tre finali
async function finale(C) {
  await C.fade(1, 1200); await palco(C, 'alba'); C.music('speranza'); await C.fade(0, 1400);
  await D(C, `| La centrale è rimasta in piedi, per una questione di sei metri. Le prese penzolano. Una sola luce funziona ancora. Quella in basso a destra.
    brizioLz n| Il cristallo si sta spegnendo. Quando il sole arriva al palo, dimentica. Gli resta una telefonata, a occhio.
    | Ersilio è sulla porta. Ha contato trentotto persone, poi trentuno pecore, poi di nuovo le persone. Non è riuscito ad andare a casa.
    ersilioLz n| Volevo sapere l'ora.`);
  const r = await C.choose('L\'ultima telefonata della linea 27', ['Passarla a Ersilio, e uscire dalla stanza', 'Passarla a tutte le linee del paese', 'Far rispondere Savina']);
  await D(C, FINI[r]); await C.fade(1, 1400); await C.card(storia('centralino').fini[r], CODA[r], 5200); chiudi('centralino', r); S.flags.finita = 1; C.save(); C.theEnd();
}
const FINI = [`| Orsola infila lo spinotto. Porge la cuffia a Ersilio. Poi fa una cosa che non le era mai riuscita: si alza, prende Brizio per la manica, ed esce.
    brizioLz n| (Sottovoce.) Non ascoltiamo?
    orsolaLz n| No.
    brizioLz s| *Lei?*
    | Dal vetro si vede solo un vecchio con una cuffia troppo grande. Dice qualcosa. Poi ascolta. Poi dice un'altra cosa, più lunga.
    | Savina arriva dalla strada con due pagnotte. Si ferma accanto a loro, guarda dentro, capisce.
    savinaLz n| Quanto ci metterà?
    orsolaLz n| Undici anni, più o meno.
    savinaLz f| Allora entro. Sennò si fredda il pane.
    | Entra. Non chiudono la porta. Orsola fa qualche passo in là, dove non si sente.`,
  `| Orsola prende tutti i fili che restano, e la stagnola, e il cordone della tenda. Collega ogni cosa a ogni cosa.
    orsolaLz d| Centrale. Resti in linea chi c'è. Questa è una telefonata di undici anni fa. Dura poco.
    | Davanti alla chiesa squilla il telefono del parroco. Squilla quello della dottoressa, quello di Rovis. Trentotto persone ascoltano una bambina che chiede per favore. Poi ascoltano un uomo che dice domattina.
    | Ersilio non si copre la faccia. È la cosa più difficile che si sia mai vista fare a qualcuno in quel paese.
    ersilioLz t| Sono stato io.
    rovisLz t| ...E la mina era nostra.
    amaliaLz t| E io sono rimasta zitta.
    palmaLz n| Io l'ho sempre saputo che non si doveva chiedere. E non ho chiesto *perché*.
    | Il silenzio fa il giro di tutte le linee. Poi, da una di queste, una voce di ragazza:
    savinaLz n| Pronto? Sono Savina, del forno. Sono la bambina. Sto bene. Scusate, avrei dovuto dirlo prima, ma c'era sempre fila.`,
  `| Orsola porge la cuffia. Savina si pulisce le mani, che sono già pulite.
    ${VOCE}
    savinaLz n| Ciao. Sono io.
    @wait 700
    voceLz n| Siamo alla casa in alto. La nonna dice che canta la pietra.
    savinaLz t| Lo so. Ascolta. Adesso ti dicono domattina. Tu non ti arrabbiare: ha due uomini con la febbre, e ci penserà tutta la vita. Prendi la lanterna. Le capre in fila. Chiudi la porta, che poi la nonna te lo chiede.
    | Il cristallo fruscia. Per undici anni ha ripetuto le stesse parole, nello stesso ordine.
    voceLz n| Pronto?
    savinaLz n| Sono qui.
    voceLz n| ...Va bene.
    @sfx heal ; wait 900
    | La luce del 27 si spegne. Piano, come quando si esce da una stanza dove qualcuno dorme.
    brizioLz s| Non poteva dirlo. «Va bene» non *c'era*. Io quel cristallo lo conosco!
    | Ersilio è ancora sulla porta. Guarda le mani di Savina, come tutte le mattine. Questa volta alza gli occhi.
    ersilioLz t| Hai chiuso la porta?
    savinaLz f| Sì.
    ersilioLz c| Brava.`];
const CODA = ['Ersilio dorme fino alle nove. In paese nessuno ha il coraggio di svegliarlo. Orsola non ha mai saputo che cosa si sono detti, e lo racconta a tutti con orgoglio.', 'Il paese nuovo lo costruiscono più in alto, dall\'altra parte. In piazza c\'è un palo solo, con il numero 27. Quando canta si scende. Rovis ne paga il canone: due monete al mese.', 'La linea 27 adesso è quella del forno. Suona tre volte, e qualcuno risponde sempre. Di solito al primo squillo.'];

// ---------------------------------------------------------------- Al falò, fra un turno e l'altro
const chat = (id, bond, who, title, txt, se) => CHATS.push({ id, storia: 'centralino', bond, who, title, if: () => S.storia === 'centralino' && se(), txt });
chat('lzPali', 'filoLz', ['orsolaLz', 'brizioLz'], 'Ventisette nomi', `orsolaLz n| Davvero parla con i pali?
  brizioLz n| Sono ventisette. A forza di salirci, uno si affeziona. Il nove è permaloso. Il quattordici ha un nido, e quindi ha ragione lui.
  orsolaLz n| E la gamba?
  brizioLz n| Il diciannove. Abbiamo litigato.
  @wait 300
  brizioLz f| Adesso ci salutiamo.`, () => F('paloLz'));
chat('lzOrecchio', 'filoLz', ['orsolaLz', 'brizioLz'], 'Un cucchiaino', `brizioLz n| In città ascoltava per cattiveria?
  orsolaLz n| Per compagnia. Vivevo in una stanza senza finestre. La sera mi collegavo, e c'era una signora che leggeva le ricette alla sorella. Ogni sera una.
  brizioLz n| E l'hanno licenziata per una *ricetta?*
  orsolaLz n| Una volta ha sbagliato la dose del sale. Io ho detto: *un cucchiaino*.
  brizioLz r| ...
  orsolaLz f| Mi ha ringraziata, eh.`, () => notte() > 1);
chat('lzPane', 'paneLz', ['orsolaLz', 'savinaLz'], 'Il lievito', `savinaLz n| Lei è la prima che me l'ha chiesto.
  orsolaLz n| È il mio difetto. Non esco dalle stanze.
  savinaLz n| Un difetto è anche il lievito, all'inizio. È farina andata a male. Poi una dice: aspetta, vediamo.`, () => F('casaLz'));
