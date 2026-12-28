// Quarto incarico del capitolo 1, il più lungo: un pomeriggio con Nives, che visita il paese. Le regole comuni sono in incarichi.js, lo schermo in ../visita.js. ATTENZIONE: contiene la trama.
// VISITE: ogni causa sbagliata è smentita da una cosa precisa (`k`): lo controlla test/visita.cjs.
import { S } from '../state.js';
import { STORY, D, F, set, accanto, congeda } from './story.js';
import { ITEMS } from './chars.js';
import { CHATS } from './chats.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
import { visita } from '../visita.js';
import { INCARICHI, affida, corso, fatto, stato, rifai } from './incarichi.js';

const giorno = () => F('villaggioVisto') && !F('sera') && !F('fuoco') && !F('cap5'), teoGiu = () => F('minieraOk') && !F('teo');
const GIRO = { vi_pico: 'Pico ha mal di pancia, e gioca giù dopo la piazza', vi_lina: 'Lina ha una malata da far vedere', vi_sara: 'Sara non dorme, ed è fuori dalla locanda', vi_berto: 'Berto dice di stare benissimo, alla locanda' };
const mancano = () => Object.keys(GIRO).filter(k => !F(k) && (k !== 'vi_berto' || F('vi_sara')));
INCARICHI.push({ id: 'visite', t: 'Si riceve', cap: 1, dove: 'Ponteluce', premio: 'il taccuino di Nives', aperto: giorno,
  ora: () => teoGiu() ? 'Nives visita chi in paese non vede un medico da mesi. Ma adesso c\'è un ragazzo nella miniera, e viene prima lui.' : mancano().length ? `Nives visita chi in paese non vede un medico da mesi. ${mancano().map(k => GIRO[k]).join('. ')}.` : 'Il giro è finito. Gualtiero, alla locanda, ha messo su una zuppa.',
  poi: () => S.flags.vi_riga === 2 ? 'Cinque persone, cinque righe. Accanto a Berto, Nives ha scritto: «Farsi contare i respiri».' : 'Cinque persone, cinque righe. Accanto a Berto, Nives ha scritto: «Non scendere più».' });
ITEMS.taccuinoN = { name: 'Taccuino di Nives', slot: 'acc', mod: { res: 5, mag: 4 }, price: 0, d: 'Resistenza +5, Magia +4. Sei righe scritte. L\'ultima dice: «Aren Solvane. Sostiene di stare bene».' };

export const VISITE = {
  oste: { titolo: 'Gualtiero', chi: 'oste', guarda: 3, dice: '«La schiena, dottoressa. Sono i barili. Vent\'anni di barili.»',
    v: { mani: { n: 'Le mani', t: 'I calli ci sono, ma sono vecchi e lisci. Di barili, quest\'anno, ne ha alzati pochi.' }, collo: { n: 'Il collo', t: 'A sinistra gira bene. A destra si ferma a metà, e lui fa finta di volersi fermare lì.' }, faccia: { n: 'La faccia', t: 'Sulla guancia destra ha una riga lunga e dritta, con dei nodi in mezzo. Sembra la venatura di un\'asse.' }, schiena: { n: 'La schiena', t: 'Nives preme lungo tutta la schiena. Non salta da nessuna parte. «Strano», dice lui, un po\' offeso.' }, chiavi: { n: 'Il gancio delle chiavi', t: 'Vuoto. Ha dato via tutte le stanze, compresa quella con scritto «Mia».' } },
    cause: [{ t: 'Dorme sul bancone', si: 'Nives guarda il bancone, poi la guancia. Combaciano.' }, { t: 'Troppi barili', k: 'mani', no: 'Con quelle mani? Sono mesi che non ne alza uno.' }, { t: 'Una vecchia caduta', k: 'schiena', no: 'Una vecchia caduta, a premerci sopra, si sente. La schiena sta bene.' }, { t: 'È l\'età', k: 'collo', no: 'L\'età prende tutti e due i lati. Questo è un lato solo.' }] },
  pico: { titolo: 'Pico', chi: 'bimbo', guarda: 3, dice: '«Mi fa male la pancia. Tantissimo. Da morire. Posso non andare a prendere l\'acqua?»',
    v: { pancia: { n: 'La pancia', t: 'Tonda e tesa come un tamburo. Lui dice «ahi» prima ancora che Nives lo tocchi, ma lo dice anche dopo.' }, bocca: { n: 'La bocca', t: 'Le labbra sono lucide. In mezzo ai denti davanti c\'è qualcosa di giallo, liscio, che non è pane.' }, tasche: { n: 'Le tasche', t: 'Uno stoppino. Due. Quattro. «Li ho trovati», dice Pico.' }, fronte: { n: 'La fronte', t: 'Fresca. Più fresca di quella di Aren.' }, fiato: { n: 'Il fiato', t: 'Sa di miele. Ma il miele, alla bancarella di Ada, è finito a giugno. L\'ha detto a tutti, con rancore.' } },
    cause: [{ t: 'Ha mangiato le candele', si: 'Pico chiude la bocca. Da un angolo gli resta fuori un po\' di cera.' }, { t: 'Ha la febbre', k: 'fronte', no: 'La fronte è fresca. La febbre non si dimentica di scaldarla.' }, { t: 'Ha mangiato troppo miele', k: 'fiato', no: 'Miele non ce n\'è, da giugno. Sa di miele, ma è qualcos\'altro.' }, { t: 'Fa finta', k: 'pancia', no: 'L\'acqua non la vuole prendere, questo è sicuro. Ma la pancia è tesa davvero.' }] },
  lina: { titolo: 'La Contessa', chi: 'bimba', guarda: 3, dice: '«Io sto benissimo. È la Contessa, che è malata.» È una bambola di pezza. Lina la tiene seduta sulle ginocchia, molto dritta.',
    v: { braccio: { n: 'Il braccio della Contessa', t: 'È ricucito in tre punti, ogni volta con un filo diverso. Cuciture vecchie, che tengono.' }, orecchie: { n: 'Le orecchie della Contessa', t: 'Sopra ci sono due toppe, una per parte, belle spesse. Il filo è blu, e nuovo.' }, dita: { n: 'Le dita di Lina', t: 'Tre buchini sull\'indice, e un po\' di filo blu intorno al pollice.' }, quando: { n: 'Quando sta male', t: '«Di notte. Di giorno sta benissimo, è anche antipatica.»' }, fronte: { n: 'La fronte della Contessa', t: '«Scotta», dice Lina. È tiepida. È stata seduta al sole tutto il pomeriggio.' } },
    cause: [{ t: 'Ha paura di un rumore', si: 'Lina copre le orecchie della bambola con le mani, sopra le toppe. Poi fa di sì con la testa.' }, { t: 'Si è fatta male al braccio', k: 'braccio', no: 'Il braccio è a posto da un pezzo. Chi l\'ha cucito ci sapeva fare.' }, { t: 'Ha preso troppo sole', k: 'quando', no: 'Sta male di notte. Di notte, di sole, ce n\'è poco.' }, { t: 'Vuole solo compagnia', k: 'orecchie', no: 'Allora non le avrebbe cucito due toppe proprio lì.' }] },
  sara: { titolo: 'Sara', chi: 'donna', guarda: 3, dice: '«Non dormo. Sarà la luna.» Lo dice così piano che Aren deve avvicinarsi.',
    v: { occhi: { n: 'Gli occhi', t: 'Rossi, ma asciutti, e non sono gonfi. Li ha tenuti aperti, tutto qui.' }, mano: { n: 'La mano', t: 'Il pollice tocca le altre dita, una alla volta. Uno, due, tre, quattro. Poi ricomincia. Lei non se ne accorge.' }, grembiule: { n: 'La tasca del grembiule', t: 'Un fazzoletto da uomo, lavato e rilavato. La macchia è rimasta: grigia, con un filo di rosso.' }, lato: { n: 'Da che parte dorme', t: '«Dalla parte del muro. Cioè, prima. Adesso sto girata verso di lui.» Ci pensa. «Con l\'orecchio in giù.»' }, voce: { n: 'La voce', t: 'Parla pianissimo. Anche qui, in piazza, in pieno pomeriggio. Come se di là ci fosse qualcuno che riposa.' } },
    cause: [{ t: 'Sta sveglia a sentire respirare Berto', si: 'Il pollice di Sara si ferma a tre.' }, { t: 'Piange di nascosto', k: 'occhi', no: 'Chi piange li ha gonfi. Questi sono solo stanchi di guardare.' }, { t: 'Lavora troppo', k: 'mano', no: 'La stanchezza, le mani, le ferma. La sua sta contando qualcosa.' }, { t: 'Ha paura che crolli la casa', k: 'lato', no: 'Allora dormirebbe girata verso la porta. Lei si gira verso di lui.' }] },
  berto: { titolo: 'Berto', chi: 'minatore', guarda: 3, dice: '«Io sto benissimo. Chi vi manda?»',
    v: { fiato: { n: 'Come parla', t: 'Fa un discorso sulla buona salute dei minatori. Si ferma quattro volte per arrivare in fondo. Dice che sono le virgole.' }, dita: { n: 'Le dita', t: 'Le punte sono larghe, e le unghie bombate come vetri d\'orologio. Ci vogliono anni, per averle così.' }, schiena: { n: 'La schiena', t: 'Nives ci appoggia l\'orecchio e resta lì a lungo. Il cuore va dritto come un orologio. Più sotto, qualcosa fa un rumore di ghiaia.' }, piedi: { n: 'I piedi', t: 'Ben piantati, e fermi. Quando dal soffitto della locanda viene uno scricchiolio, si volta tutta la sala. Lui no.' }, tasca: { n: 'La tasca', t: 'Un fazzoletto pulito, stirato in quattro. «Questo è quello della domenica. L\'altro ce l\'ha Sara.»' } },
    cause: [{ t: 'Ha la polvere nei polmoni', si: 'Berto smette di sorridere. Ma piano, come uno che posa una cosa che pesava.' }, { t: 'Ha preso freddo', k: 'dita', no: 'Un raffreddore dura una settimana. Quelle unghie raccontano degli anni.' }, { t: 'È il cuore', k: 'schiena', no: 'Il cuore è la cosa che gli funziona meglio.' }, { t: 'È ancora spaventato dal crollo', k: 'piedi', no: 'È l\'unico, qui dentro, che non guarda il soffitto.' }] },
  nives: { titolo: 'Nives', chi: 'nives', guarda: 3, dice: '«Io? Io sto bene. Mangia, che si fredda.»',
    v: { mani: { n: 'Le mani', t: 'Adesso sono ferme. Prima, con l\'orecchio sulla schiena di Berto, no.' }, righe: { n: 'Il taccuino', t: 'Cinque nomi. Accanto a quattro c\'è scritto che cosa fare. Accanto a Berto c\'è solo il nome.' }, zuppa: { n: 'La zuppa', t: 'Non l\'ha toccata. Ha messo in fila le briciole, dalla più grande alla più piccola.' }, voce: { n: 'La voce', t: 'Prende in giro Aren due volte, a tempo, senza sbagliare un colpo. Quando è stanca, la seconda battuta non le viene.' }, sguardo: { n: 'Che cosa guarda', t: 'Il tavolo dov\'era seduto Berto. Non con rabbia. Come si guarda una porta che non si apre.' } },
    cause: [{ t: 'Ne ha trovato uno che non sa guarire', si: 'Nives chiude il taccuino. Poi lo riapre alla stessa pagina.' }, { t: 'Ha fame', k: 'zuppa', no: 'Con la zuppa davanti? Allora non starebbe mettendo in fila le briciole.' }, { t: 'È stanca', k: 'voce', no: 'Quando è stanca non fa ridere. Oggi ha già fatto ridere due volte.' }, { t: 'Ce l\'ha con Berto', k: 'sguardo', no: 'Non lo guarda come uno che ha sbagliato lui.' }] },
};
const visto = async (C, k) => { const r = await visita(VISITE[k]); S.flags.viN = (S.flags.viN || 0) + r.v; return r.v; };
// Il quadro di una visita: chi si fa vedere, Nives di fronte, Aren con la borsa, gli altri un passo indietro
const quadro = async (C, [a, n, b], chi, poi, dove) => { C.scene(); await C.fade(1, 160); C.group(...a); accanto(C, [n, b, [b[0] - 1.2, b[1] + .3, b[2]]], ['nives', 'brando']); C.place('nives', ...n); if (S.party.includes('brando')) C.place('brando', ...b); for (const k in chi) if (C.W.get(k)) C.place(k, ...chi[k]); poi?.(); C.W.cam.t = null; C.W.snap(); if (dove) C.cam(...dove, 0); await C.fade(0, 220); };
const segna = (C, k) => { set(k); const n = Object.keys(GIRO).filter(F).length; Audio.sfx('ok'); ui.toast(`Visite: <b>${n + 1} su 5</b>`); C.save(); congeda(C); rifai(C); };

const gualtiero = async C => {
  await quadro(C, [[5.8, 6, 'up'], [3.8, 6, 'up'], [7.4, 6.2, 'left']], {}); await D(C, `aren n| Si parte da lei.\noste s| Io? Io vi ho solo offerto il tavolo.\nnives n| È la prima cosa che dicono tutti. Si sieda.`);
  const v = await visto(C, 'oste');
  await D(C, `nives n| Da quanto dorme sul bancone?\noste s| Chi gliel'ha detto?\nnives n| Il bancone. Ce l'ha scritto in faccia.\n@wait 400\noste t| Tre notti. Dopo il crollo sono scese le famiglie dalle baracche, quattro donne con i bambini. Per stare vicino alla miniera. Casomai.\naren n| Casomai.\noste t| Non gliel'ho detto io, che il casomai è finito. Ho detto che la colazione è alle sette.\n@wait 500\nnives n| Un sacco di fieno sotto la schiena, e uno sotto la testa. E la giri dall'altra parte.\noste n| Dall'altra parte c'è la finestra. Si vede la miniera.\nnives n| ...Allora una tenda.\noste f| Una tenda. Questa sì che è medicina.${v < 2 ? '\n| Nives scrive sul taccuino. Poi si piega verso Aren.\nnives g| «Troppi barili.» Tu, da grande, continua a fare il soldato.' : '\n| Nives scrive sul taccuino. Poi si piega verso Aren.\nnives g| Guardi bene, per uno che si mette la sciarpa al contrario.'}`);
  await D(C, `oste n| Fuori vi aspettano. La voce gira. Pico ha mal di pancia, ma lui ce l'ha quando c'è da prendere l'acqua. Lina dice che ha una malata. E Sara... Sara non dorme, e dice che è la luna.`); set('vi_oste'); C.save(); congeda(C); rifai(C);
};
const pico = async C => {
  await quadro(C, [[15.4, 24, 'up'], [15.6, 22.5, 'left'], [12.6, 24, 'right']], { bimbo: [14, 22.4, 'right'] }); await D(C, `bimbo t| Sei il dottore?\nnives n| Sì.\nbimbo t| Muoio?\nnives n| Dipende. Siediti.`); const v = await visto(C, 'pico');
  await D(C, `nives n| Quante?\nbimbo n| Quante cosa?\nnives n| Pico.\nbimbo n| Mezza.\n@wait 400\nbimbo n| ...Quattro. Sapevano di miele!\nnives n| Non muori. Domani starai seduto un po' più a lungo del solito, e poi basta. Stasera non stare troppo vicino al fuoco.\n@emote bimbo !\nbimbo s| Perché, *mi accendo*?!\naren n| Nives.\nnives c| È umorismo medico.${v ? '' : '\naren f| Però, per una volta, aveva mal di pancia davvero.'}`);
  await D(C, `bimbo t| Però erano delle lanterne. Quelle per la festa. Una era per il papà di Nino.\n| Pico tira fuori gli stoppini e li mette in fila sul palmo. Sono quattro, mordicchiati in punta.\naren n| E adesso mancano quattro lanterne.\n| Nives apre la borsa, prende una benda pulita e la taglia per il lungo. Quattro strisce, larghe un dito. Le arrotola a una a una.\nnives n| Cera ne ha Ada. Questi sono stoppini. Bruciano piano, sono fatti per durare.\nbimbo f| Sono bende!\nnives n| Appunto. Le fai tu, quelle quattro. E questa volta non ci fai merenda.`); segna(C, 'vi_pico');
};
const lina = async C => {
  await quadro(C, [[14, 24.2, 'right'], [15.3, 23.3, 'right'], [12.6, 24.4, 'right']], { bimba: [16.8, 23.3, 'left'], bimbo: [11, 23, 'left'] }); await D(C, `bimba n| Si entra uno alla volta.\naren n| Siamo in piazza.\nbimba n| Uno alla volta lo stesso.\n| Nives si siede per terra. Aren resta in piedi, fuori da una porta che non c'è.\n@pose nives sit`); const v = await visto(C, 'lina');
  await D(C, `nives n| Che rumore è?\nbimba n| Quello sotto. La terra canta. Poi ha fatto *crac*, e adesso canta più forte.\nnives n| E la Contessa ha paura.\nbimba n| Lei sì. Io no. Io sono grande.\n| Aren appoggia una mano a terra. Non sente niente. Ma il segno sul palmo, per un attimo, è più caldo del sole.${v === 2 ? '\nbimba f| Lui ha capito subito. Lui può entrare.' : ''}`);
  await D(C, `nives n| Le toppe vanno bene. Chi le ha cucite è brava. Ma le orecchie, di notte, si coprono meglio in due: una mano la mette lei, e una tu.\nbimba n| E se mi addormento e la tolgo?\nnives n| Allora vuol dire che non faceva più paura.\n@wait 500\nbimba n| E a me chi me le copre?\n@wait 300\nbimba n| Lo chiedo per la Contessa.\nnives f| Per la Contessa, certo. Una mano ce la mette la persona che ti dorme più vicino. Glielo dici tu, che è un ordine del medico.\n| Lina ci pensa, e fa inchinare la bambola. Poi, siccome la Contessa è nobile e lei no, si inchina anche lei, un po' più in basso.\n@pose nives`); segna(C, 'vi_lina');
};
const sara = async C => {
  await quadro(C, [[19.4, 15.7, 'up'], [17.2, 14.1, 'right'], [16, 15.4, 'right']], { donna: [18.7, 14, 'left'] }); await D(C, `donna n| Gualtiero esagera. È la luna. Passa.\nnives n| Stanotte non c'era, la luna.\n@wait 400\ndonna t| ...Allora sarà quello.`); const v = await visto(C, 'sara');
  await D(C, `donna t| Quattro. Respira quattro volte, e poi si ferma. Io aspetto. Poi riparte.\nnives n| Quanto si ferma?\ndonna t| Io conto. Di solito arrivo a cinque. Una volta sono arrivata a undici.\n@wait 600\ndonna n| Se glielo chiedo dice che è polvere. È vero, che è polvere. È quello il guaio.${v === 2 ? '\n| Nives guarda Aren, e fa un cenno piccolo. Bravo, vuol dire. E anche: adesso zitto.' : ''}\nnives n| Lo vedo io. Dov'è?\ndonna n| Alla locanda. Dice che ci va per gli affari. Ci va perché ci sono quattro scalini in meno.\n@wait 300\ndonna t| Non gli dica che gliel'ho detto. Lui crede che dorma.`); segna(C, 'vi_sara');
};
const berto = async C => {
  await quadro(C, [[11.2, 10, 'up'], [10.5, 8.6, 'right'], [8.9, 9.4, 'right']], { minatore: [12, 8.5, 'left'] }); await D(C, `minatore r| ${F('teo') ? 'Eccoli! Quelli che riportano su i ragazzi!' : 'Un medico! E chi si è fatto male?'}\nnives n| Visita gratuita. La facciamo a tutti.\nminatore n| Tutti chi?\naren n| Tutti quelli che dicono di stare benissimo.`); const v = await visto(C, 'berto');
  await D(C, `minatore n| Ghiaia, eh?\nnives n| Sì.\nminatore n| La chiamiamo così anche noi. Ce l'aveva mio padre. E suo padre. Da noi si eredita quella e il piccone.${v === 2 ? '\nminatore n| L\'ha visto subito, il ragazzo. Ha occhio. Peccato, che di mestiere le fa, le cose, invece di guardarle.' : ''}\n@wait 400\nminatore n| Quanto?\n| Nives non guarda altrove. Aren, che la conosce, sa quanto le costa.\nnives n| Se scende ancora, un inverno. Forse due.\nminatore n| E se non scendo?\nnives n| Se non scende più, può diventare un vecchio molto noioso.\n@wait 600\nminatore t| E Sara? Lo sa?`);
  const r = await C.choose('Sara ha chiesto di non dirgli niente.', ['«Conta i suoi respiri. Tutte le notti.»', '«Glielo dica lei. Stasera.»']); set('vi_detto', r + 1);
  await D(C, r ? `minatore n| Stasera. Dopo la festa.\n@wait 300\nminatore n| No. Prima. Dopo ho bevuto e mi commuovo.\nnives f| Prima, allora.\nminatore t| E da domani non scendo più. Lo dico qui, così siete in due ad averlo sentito.` : `minatore s| Conta?\nnives n| Fino a quattro. E poi aspetta.\n| Berto si guarda le mani. Prova, senza farsi vedere: uno, due, tre, quattro. Si ferma. Riparte.\nminatore t| Credevo che pregasse.\n@wait 600\nminatore n| Stanotte glieli conto io. Ad alta voce. Così almeno uno dei due riposa. E da domani non scendo più.`); segna(C, 'vi_berto');
};
const zuppa = async C => {
  const via = ['minatore', 'anziano'].map(k => C.W.get(k)).filter(Boolean); await quadro(C, [[5.9, 7.7, 'left'], [2.3, 7.6, 'right'], [7.6, 5.4, 'left']], {}, () => { for (const e of via) e.hidden = true; C.pose('nives', 'sit'); C.pose('aren', 'sit'); }, [4.2, 6.6]); await D(C, `oste f| Paga in natura! Zuppa di zucca. È di Ugo, non ditegli che è buona, che poi l'anno prossimo ne pianta due.\n| Gualtiero posa due scodelle e va a litigare con una tenda. Fuori, qualcuno prova un violino. Lo prova male.`);
  await D(C, `nives n| Cinque visite, nessuna gamba da segare. Il mio miglior pomeriggio da un anno.\naren n| Ne manca una.\nnives s| Chi?\naren d| Siediti.\nnives g| Sono già seduta, dottore.`); const v = await visto(C, 'nives');
  await D(C, `nives n| ...È che ci sono le righe. Vedi? Il nome, e poi che cosa fare. Fieno. Bende. Una mano sull'orecchio. E lì non so che cosa scrivere.\naren n| Gli hai detto la verità.\nnives t| Non è una cura.\naren n| Dopo che gliel'hai detto, ha respirato sei volte di fila.\n@emote nives !\nnives s| Le hai contate?\naren n| Conto anch'io. Quando le cose sono importanti.\n@wait 700${v ? '' : '\nnives f| E sei il peggior medico che abbia mai incontrato. «Hai fame», mi ha detto.'}\n| Nives gira la matita fra le dita. Poi gliela porge.\nnives n| Scrivi tu.`);
  const r = await C.choose('La riga accanto a «Berto» è vuota.', ['«Non scendere più»', '«Farsi contare i respiri»']); set('vi_riga', r + 1);
  await D(C, `${r ? 'nives n| Questa a scuola non me l\'hanno insegnata.\naren n| È sbagliata?\nnives c| No. È che la ricetta è per due persone.' : 'nives n| Ha già detto di sì. È la prima volta che un minatore mi dà retta in giornata.\naren f| Hai una faccia che convince.\nnives n| È la faccia di quando ho finito le bende.'}\n@wait 400\n| Nives si riprende il taccuino, volta la schiena e aggiunge una riga. Lo gira perché si possa leggere.\n| «Aren Solvane. Sostiene di stare bene.»\naren s| Ma io sto bene!\nnives n| Appunto. Rivedere fra un mese.\n@wait 500\nnives f| Mangia, adesso. È buona. Non dirlo a Ugo.\n| Lei comincia per prima. Fuori il violino ha trovato la nota giusta, e per la sorpresa si è fermato.`);
  await D(C, `nives n| Tieni. Il taccuino portalo tu: io perdo tutto, e tu perdi solo la borsa.`); await C.fade(1, 300); C.pose('nives', null); C.pose('aren', null); for (const e of via) e.hidden = false; congeda(C); C.group(7.4, 6.4, 'up'); await C.fade(0, 300); C.give('taccuinoN', 1); C.give('tisana', S.flags.viN >= 10 ? 3 : 1); return true;
};

const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (S.storia || !giorno() || m !== 'ponteluce' && m !== 'locanda') return L; const di = (k, f) => { const n = L.find(q => (q.id || q.look) === k); if (n && !n.segno) f(n); }, c = corso('visite') && !teoGiu();
  if (m === 'ponteluce') { if (c) for (const [k, f, t] of [['bimbo', 'vi_pico', pico], ['bimba', 'vi_lina', lina], ['donna', 'vi_sara', sara]]) if (!F(f)) di(k, n => { n.talk = t; n.segno = 1; }); return L; }
  if (!teoGiu()) di('oste', n => {
    const prima = n.talk; n.segno = !stato('visite') || c && (!F('vi_oste') || !mancano().length);
    if (stato('visite') < 2) n.talk = async C => { if (F('vi_oste')) return (mancano().length ? prima : offre(prima))(C); if (!stato('visite')) await offre(prima)(C); if (corso('visite')) await gualtiero(C); };
  });
  if (c && F('vi_sara') && !F('vi_berto')) di('minatore', n => { n.talk = berto; n.segno = 1; });
  return L;
};
const offre = prima => affida('visite', `oste n| Quella croce sulla borsa. Lei è un medico?\nnives n| Militare. Ricucio quello che gli altri scuciono.\noste n| Da noi il medico passa due volte l'anno, a cavallo. Quest'autunno è arrivato solo il cavallo.\nnives s| Come, solo il cavallo?\noste n| Stava benissimo. Ha fatto il giro delle case, ha aspettato fuori da ognuna, ed è ripartito.\n@wait 400\noste n| Il tavolo in fondo è libero. Se le avanza un pomeriggio, qui c'è gente che sta «benissimo» da mesi.\naren n| Nives. Le rovine.\nnives n| Le rovine aspettano da mille anni. Un pomeriggio lo reggono.`,
  `nives n| Tu porti la borsa. E guardi.\naren n| Che cosa?\nnives n| La gente dice una cosa, ne fa vedere un'altra, e ne ha una terza. A me serve la terza.`, `oste n| Fa niente. Se passa il cavallo, lo saluto da parte vostra.`, () => '', () => !mancano().length && F('vi_berto'), zuppa, prima);

// Più avanti, alla Rocca: il taccuino si riapre. Chi non c'è più dipende da chi si è salvato quella notte
CHATS.push({ id: 'mVisite', t: 'Cinque righe', who: ['nives'], if: () => fatto('visite') && F('cap2') && S.flags.salvata !== undefined, con: { i_visite: 2 }, k: 'salvata', v: {
  minatori: `nives n| Gualtiero. Dorme su due casse. Ha voluto la tenda.
aren s| Dietro una cascata?
nives n| Dice che è una questione di dignità. Pico: niente candele, solo rape. Migliorato. La Contessa: tre mani sulle orecchie. Una è di Ugo, e non so come sia successo.
aren n| E Berto?
| Nives mette un dito sulla quinta riga.
nives n| Stabile. Non scende più. Non c'è più niente, dove scendere.
@wait 500
nives t| È la prima volta che una cura la fa un incendio. Non so se la posso contare.
aren n| Contala.
nives f| Stanotte Sara russava. L'ha sentita mezza Rocca. Lui è rimasto sveglio ad ascoltarla: conta fino a quattro, dice, e poi ricomincia.
| Volta la pagina. In fondo c'è ancora una riga.
nives n| E tu? Come stai?
aren t| Sto... Dormo poco.
@wait 400
nives f| È la prima risposta giusta che mi dai da quando avevi dodici anni.`,
  celeste: `nives n| Gualtiero: due casse e una tenda. Pico: niente candele, solo rape. La Contessa ha ancora le toppe, e una mano per parte.
aren n| E poi?
| Nives non volta la pagina. La quinta riga è lì.
nives t| Sara si sveglia ancora. Conta fino a quattro, e poi aspetta.
@wait 700
nives t| Gli avevo dato un inverno. Due, se andava bene.
aren t| Non hai sbagliato tu.
nives n| Lo so. Ma la riga non la cancello.
@wait 400
nives n| La capitana ne sa quarantuno, a memoria. Io ne so uno. Però so che cosa gli faceva male, e che dava la colpa alle virgole.
nives c| È un altro modo di sapere un nome.
| Aren mette un dito sotto l'ultima riga. «Sostiene di stare bene.»
aren t| Questa si può correggere?
nives n| Dimmi.
aren t| Male. Sto male.
| Nives lo scrive. Poi gli passa la matita, e indica lo spazio sotto, che è vuoto.
| Aren scrive: «Nives Kosel». E accanto: «Anche lei».` }, get txt() { return this.v[S.flags.salvata] || this.v.minatori; } });
