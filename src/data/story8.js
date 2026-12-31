// L'ultimo treno per il Nord: dialoghi, indizi, scelte e conseguenze. ATTENZIONE: contiene tutta la trama di questa storia.
// Posizioni, inneschi e abitanti stanno in scene8.js. Formato delle battute: vedi story.js.
// Si gioca anche senza conoscere il gioco: qui non deve comparire niente che ne anticipi la trama.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi } from './storie.js';
import { nord as bis } from './bis.js';

export const PALCHI8 = {};
const palco = (C, id) => { nomi(); return PALCHI8[id](C); };
export const NOMI8 = { aurelio: 'Aurelio', aurelioB: 'Aurelio', zoppi: 'Ispettore Zoppi', pace: 'Signora Pace', tino: 'Tino', operaioT: 'Operaio a molla', vallettoT: 'Valletto a molla' };
// Le due signore di prima classe hanno un nome solo dopo che si è capito chi è chi
export const nomi = () => { STORY.names.isabo = F('b_isabo') ? 'Agata' : 'La contessa'; STORY.names.agataT = F('b_isabo') ? 'Isabò' : 'La cameriera'; };

// ================================================================ Biglietti, fatti, carbone
export const BIGLIETTI = { pace: ['Signora Pace', 'Cima Brina. Due: lei e la gallina.'], duilio: ['Duilio Ferri, soldato', 'Cima Brina. Rientro dalla licenza.'], corradi: ['Dottor Corradi', 'Casello Nove.'], zoppi: ['Ispettore Zoppi', 'Tessera di servizio. Tutta la linea.'], isabo: ['La contessa Malaspina e la sua cameriera', 'Cima Brina. Prima classe, sola andata.'] };
export const FATTI = {
  berretto: ['Il berretto nella neve', 'Quello del capotreno. Caduto accanto alla macchina, dalla parte del ponte.'],
  valigia: ['Una giacca a quadri', 'Nella sacca del soldato: vestiti da civile, nuovi, con il cartellino ancora attaccato.'],
  tazza: ['Due tazze da tè', 'Quella della contessa è lavata, asciugata e capovolta. Quella della cameriera è rimasta lì, con il cucchiaino dentro.'],
  borsa: ['La borsa del dottore', 'Mentine, un gessetto, una livella da muratore. Nessuno strumento da medico.'],
  orologio: ['Gli orologi del treno', 'Sono tutti indietro di venti minuti. Tutti della stessa misura.'],
  sacchi: ['Tre sacchi di troppo', 'Alla velocità giusta, a quest\'ora, dovevano essere già bruciati.'],
  uova: ['I gusci accanto al baule', 'Il Generale ha fatto quattro uova. Nella cesta ce ne sono due.'],
  lampada: ['La lampada di Casello Nove', 'È attaccata a un filo che corre lungo il ponte. Se il filo si spezza, da verde diventa rossa.'],
  fori: ['I fori nel pilone', 'Dritti, tutti alla stessa altezza. Accanto a ognuno, un segno di gesso.'],
  calvo: ['La testa di Aurelio', 'Sotto il berretto non c\'è un capello. Da trent\'anni.'],
};
export const sa = k => !!S.flags.fatti?.[k];
export const impara = (C, k) => { if (sa(k)) return; (S.flags.fatti ||= {})[k] = 1; C.sfx('level'); ui.toast(`Nel taccuino: <b>${FATTI[k][0]}</b>`); };
export const carbone = () => S.flags.carbone ?? 12;
export const brucia = (C, n) => { S.flags.carbone = Math.max(1, carbone() - n); ui.toast(`Carbone: <b>${carbone()} sacchi</b>`); void C; };
const prendi = (C, id) => { (S.flags.forati ||= {})[id] = 1; C.sfx('ok'); ui.toast(`Biglietto forato: <b>${BIGLIETTI[id][0]}</b>`); };
export const forati = () => Object.keys(S.flags.forati || {}).length;
export const legame = (C, k) => { const b = S.bond ||= {}; b[k] = Math.min(3, (b[k] || 0) + 1); };

// ================================================================ Prologo. Valfredda
export async function banchina(C) {
  await C.card('Stazione di Valfredda', 'L\'ultima sera dell\'anno', 3600); await palco(C, 'banchina'); C.music('brina'); await C.fade(0, 1400);
  await D(C, `| Nevica da tre giorni. Sulla banchina c'è una ragazza con una divisa blu. Le maniche le arrivano alle dita.
    emma n| «Articolo uno. Il treno parte all'ora stabilita.»
    emma n| «Articolo due. Il controllore sale per primo e scende per ultimo.»
    emma t| Articolo tre... Articolo tre...
    aurelio n| «È controllore chi controlla.» Il più corto. Lo dimenticano tutti.
    @face emma right ; emote emma !
    aurelio n| Lei è la Rossetti?
    | Sulla targhetta d'ottone c'è scritto proprio così. «Rossetti A.»
    @wait 500
    emma n| ...Sì.
    aurelio n| Aurelio Valli, capotreno. Me l'immaginavo più alta.
    emma n| Anch'io.
    | Il vecchio ride. Ha la barba bianca, il berretto calcato fino alle orecchie, e guarda la locomotiva come si guarda una moglie il giorno delle nozze d'oro.
    aurelio f| Si chiama Ostinata. Quarant'anni che fa questa linea. Stanotte la fa per l'ultima volta: domattina la Compagnia chiude.
    emma s| Chiude? Tutta la linea?
    aurelio n| Non gliel'hanno detto? È il suo primo giorno e l'ultimo treno. Ha un certo talento, signorina.
    berta n| Pressione buona.
    | L'ha detto una donna grande come un armadio, affacciata alla macchina. Poi è tornata dentro.
    aurelio n| Quella è Berta. Oggi è di buonumore.`);
  const r = await C.choose('Il capotreno aspetta. Fuma, ma la pipa è spenta.', ['«Ho studiato il regolamento a memoria.»', '«Non sono mai salita su un treno.»', '«Che cosa devo fare?»']); set('primo', r);
  await D(C, [`aurelio n| Tutto?\nemma n| Duecentosei articoli. E l'errata corrige.\naurelio g| Allora stasera impara la parte che non c'è scritta. È più breve, ma è tutta in salita.`, `aurelio s| Mai?\nemma n| Li ho visti in figura. Di profilo.\naurelio f| Di fronte sono un'altra cosa. Di fronte, si scansi.`, `aurelio n| Quello che facciamo tutti. Finta di niente, finché non si muove.`][r]);
  await D(C, `| Fruga nella tasca del cappotto e tira fuori una pinza lucida, consumata sul manico.
    aurelio n| Ogni controllore ha il suo foro. Un cuore, un trifoglio, una mezzaluna. Questa fa una stella. Era di mia moglie.
    emma s| Non posso...
    aurelio n| Domani si spegne tutto e resta in un cassetto. Meglio che lavori.
    aurelio n| Si ricordi una cosa. Un biglietto è una promessa. Loro ti dicono dove vanno, e tu gli dici: va bene, ci arrivi.
    | Emma stringe la pinza. Le trema un po' la mano, ma può essere il freddo.
    aurelio n| Cinque passeggeri, più o meno. Li fori tutti e poi mi raggiunga in testa. Si parte alle nove.`);
  C.give('pinzaT'); set('banchina'); C.obj('Sali sul treno e controlla i biglietti dei passeggeri'); healAll();
}
// Un biglietto per volta. La prima parte resta nel taccuino, e servirà
export const SALUTI = {
  async pace(C) {
    await D(C, `emma n| Biglietto, prego.
      pace f| Oh, che bella divisa! È di sua sorella?
      emma s| È... è la mia.
      pace n| Ecco qua. Uno per me e uno per il Generale.
      | Nella cesta c'è una gallina. Ha lo sguardo di chi ha comandato un reggimento e non è stato capito.
      emma n| Per gli animali da cortile non serve il biglietto. Articolo settantuno.
      pace n| Lo so, cara. Ma poi si offende.`);
    const r = await C.choose('Il Generale fissa la pinza.', ['Forare anche il suo', '«Buon viaggio, Generale.»']);
    await D(C, r ? `| La gallina abbassa la testa di un centimetro. È un saluto militare.\npace r| Le piace! Di solito becca.` : `| Clic. Una piccola stella. La gallina esamina il foro, poi il biglietto, poi se lo mangia.\npace f| Così non lo perde.`);
    await D(C, `pace n| Fa un uovo a mezzanotte, preciso. Sempre. Mio marito ci regolava l'orologio.`); prendi(C, 'pace');
  },
  async duilio(C) {
    await D(C, `emma n| Biglietto, prego.
      @pose duilio - ; emote duilio !
      | Il soldato salta in piedi e batte la testa contro il portabagagli.
      duilio s| Signorsì! Cioè, signora! Cioè... ecco.
      emma n| Cima Brina. Rientra al reparto?
      duilio n| Sì. Finita la licenza. Non vedo l'ora.
      @pose duilio sit
      | Lo dice guardando la porta. È seduto nell'unico posto rivolto all'indietro.
      emma n| Se vuole, di là ci sono sedili nel senso di marcia.
      duilio n| Sto bene così. Mi piace vedere da dove vengo.`); prendi(C, 'duilio');
  },
  async corradi(C) {
    await D(C, `emma n| Biglietto, prego.
      corradi f| Con piacere. Dottor Corradi. Una mentina?
      emma n| In servizio non posso. Articolo quaranta. ...Grazie.
      | Ne prende una lo stesso, la infila in tasca. Per dopo il servizio.
      emma n| Casello Nove? Ma è una fermata a richiesta. A Casello Nove non c'è niente.
      corradi n| Appunto. Aria buona, silenzio, nessun paziente. Un vecchio amico ha una casetta.
      corradi f| Che capelli ordinati, signorina. Si vedono così di rado. Anche al capotreno, li ho sistemati io stamattina. È la prima cosa che guardo nelle persone.
      emma n| I capelli?
      corradi n| Dicono tutto. Sono come le fondamenta di una casa, però in cima.`); prendi(C, 'corradi');
  },
  async zoppi(C) {
    await D(C, `emma n| Biglietto, prego.
      zoppi n| Tessera di servizio. Ispettore Ermete Zoppi, ufficio liquidazioni.
      | La tessera è plastificata a mano, con gli angoli arrotondati. Lui guarda l'orologio alla parete, poi il suo, poi lei.
      zoppi n| Domani alle sei, all'arrivo a Cima Brina, firmo la chiusura. Tre copie. Lei ha una penna?
      emma n| Una.
      zoppi n| Ne servono due. Una può finire.
      zoppi n| La manica, signorina. L'articolo dodici prevede un dito dal polso. Lei ne ha quattro.
      emma n| Si sono... allungate.
      zoppi n| La lana si accorcia.
      | Scrive qualcosa. Poi, con molta cura, lucida con il gomito la maniglia del finestrino. Non se ne accorge nemmeno lui.`); prendi(C, 'zoppi');
  },
  async isabo(C) {
    await D(C, `emma n| Biglietto, prego.
      isabo n| La contessa Malaspina non porta biglietti. Li porta la cameriera.
      | La cameriera, seduta in poltrona con le gambe allungate, guarda fuori dal finestrino. Ci mette un momento a capire.
      agataT s| Ah. Io. Sì. Eccoli, sono... ne ho uno qui, e uno... ma quante tasche hanno questi vestiti?
      emma n| Prima classe, sola andata. In visita?
      isabo n| A nozze.
      emma f| Auguri, contessa!
      agataT n| Grazie.
      @wait 500
      isabo n| Grazie, vuole dire: glielo dica, Agata, che ringrazio.
      agataT n| La contessa ringrazia.
      | C'è qualcosa di strano, ma Emma ha studiato i regolamenti, non le contesse.`); prendi(C, 'isabo');
  },
  async tino(C) {
    if (S.met.baule) return D(C, `| Il baule trattiene il respiro. Si sente benissimo.`); S.met.baule = 1;
    await D(C, `| Un baule grosso, senza etichetta. Il baule starnutisce.
      emma n| Salute.
      | Pausa.
      tino n| ...Grazie.
      @emote emma !
      | Articolo cinquanta: i clandestini si fanno scendere alla prima stazione. La prima stazione è già questa. Fuori ci sono dodici gradi sotto zero.
      emma n| I bauli non pagano il biglietto. Mi sembra.
      | È la prima regola che infrange. Si aspettava più rumore.`);
  },
};

// ================================================================ 1. La fermata
export async function partenza(C) {
  await palco(C, 'cabina'); C.music('lume'); await C.fade(0, 800);
  await D(C, `emma n| Cinque biglietti, sei passeggeri. Contando il Generale, sette.
    aurelio n| E il baule?
    emma s| ...Quale baule?
    aurelio f| Brava. Risposta giusta.
    | Mette la mano di Emma sulla corda del fischio.
    aurelio n| Avanti. Lo sogna da quando è bambina.
    emma n| Come lo sa?
    aurelio n| Lo sognano tutti. Gli altri lo negano.
    @sfx fischio ; shake .4 ; wait 1400
    | Il fischio attraversa la valle, sbatte contro la montagna e torna indietro. Berta dà la prima palata. L'Ostinata trema, sbuffa, e parte.
    @corre .5
    emma r| Si muove!
    berta n| È un treno.`);
  await C.fade(1, 900); await C.card('Chilometro ottantuno', 'Quasi mezzanotte', 3200); await palco(C, 'sonno'); C.music('ninna'); await C.fade(0, 1200);
  await D(C, `| Quasi tre ore dopo. Il treno sale piano nel buio. In terza classe dormono tutti, tranne chi fa finta.
    | Emma ha chiuso gli occhi. Solo un momento.
    @corre 0 ; sfx quake ; shake 1 ; wait 600
    | Un colpo. Uno stridore lungo, poi più niente. Il silenzio è così forte che sveglia anche il Generale.
    pace s| Siamo arrivati?
    emma s| No. Non qui. Non dovremmo essere fermi.`);
  await C.fade(1, 600); await palco(C, 'cabina2'); C.music('brina'); await C.fade(0, 700);
  await D(C, `| La caldaia è accesa. Le leve sono in ordine. Il capotreno non c'è.
    berta n| Ero nel tender, a spaccare il carbone gelato. Ho sentito frenare. Sono tornata, e lui non c'era.
    emma n| Allora ripartiamo e lo cerchiamo...
    berta n| Non si riparte. Manca la chiave.
    @cam 85 6 800 ; wait 400
    | In mezzo alle leve c'è un buco tondo. Vuoto.
    berta n| Chiave d'inversione. Senza, la macchina non va né avanti né indietro.
    @indietro 600
    emma n| Quindi qualcuno ha fermato il treno, ha preso la chiave, e il signor Aurelio...
    @sfx ulula
    | Fuori, qualcosa ulula. Poi risponde qualcos'altro, molto più vicino.
    berta n| Prendi la lampada.`);
  await C.fade(1, 500); await palco(C, 'neve'); await C.fade(0, 600);
  await D(C, `emma n| Signor Aurelio! Signor Aurelio!
    | La neve ha già coperto le impronte. Accanto alla macchina è rimasta solo una cosa.
    @walk emma 20 11.6 60
    | Un berretto blu. Dalla parte del ponte.
    berta n| Non se lo toglie mai. Neanche in chiesa.
    @walk lupoF 23.4 11.8 70 ; sfx slash
    berta d| Dietro di me.
    emma n| Articolo centonove, animali sulla linea: «Segnalare con il fischio e attendere che...»
    berta n| Dietro. Di. Me.`); C.remove('lupoF');
  if (!S.roster.berta) await C.join('berta', Math.max(3, S.roster.emma.lv)); healAll(); await C.battle('lupiT0'); impara(C, 'berretto');
  await D(C, `berta n| Non hai attaccato, hai forato un lupo.
    emma t| Mi è venuto automatico.
    berta f| Ha funzionato.
    | Berta conta i sacchi nel tender. Li conta due volte, come si fa con i soldi quando sono pochi.
    berta n| Dodici sacchi. Quattro vagoni da scaldare e la caldaia da tenere viva. Fino all'alba non bastano.
    emma n| E se il fuoco si spegne?
    berta n| L'acqua gela nei tubi. E dopo l'acqua, noi.`);
  await C.fade(1, 600); await riunione(C);
}
async function riunione(C) {
  await palco(C, 'riunione'); C.music('consiglio'); await C.fade(0, 800);
  await D(C, `| Vagone ristorante. Tutti in piedi, tutti con il cappotto, tutti che parlano insieme.
    zoppi a| È un'interruzione non autorizzata del servizio!
    pace n| Il Generale ha fatto l'uovo adesso. Quindi è mezzanotte.
    zoppi n| Sono le undici e quaranta, signora. Guardi l'orologio.
    pace n| Io guardo la gallina.
    corradi n| Calma, signori. Un respiro. Una mentina. Signorina, che cosa sappiamo?
    @cam 50 7 700
    emma n| Il capotreno è scomparso. E qualcuno a bordo ha preso la chiave della macchina.
    | Silenzio. Emma aspetta che qualcuno rida, o si indigni, o faccia una domanda. Nessuno fa domande.
    emma n| Qualcuno ha visto qualcosa?
    duilio n| Io dormivo.
    isabo n| La contessa dormiva.
    zoppi n| Dormivo. In orario.
    corradi f| Come un sasso.
    berta n| Spaccavo carbone.
    pace n| Io ho pregato che il treno si fermasse. Conta?
    | Nessuno le dà retta. Ma cinque persone, nello stesso momento, si sono guardate le scarpe.
    @indietro 500
    emma n| ...Va bene.
    | Il regolamento, su questo, non dice niente. Emma ci pensa. Poi pensa all'articolo tre, quello corto.
    emma d| Allora farò il mio lavoro. Passo a controllare.
    corradi n| L'accompagno. Se il signor Aurelio è ferito, avrete bisogno di un medico. E di qualcuno che tenga la lampada.`);
  const r = await C.choose('Il dottore ha già preso il cappello.', ['«Grazie, dottore.»', '«Lei dove dormiva, di preciso?»', '«Le mentine le porto io.»']);
  await D(C, [`corradi f| Dovere. Più o meno.`, `corradi r| Bravissima. Cominci da me, è giusto. In terza fila, vicino alla stufa. Russavo. Chieda alla gallina.\npace n| Russava. In modo strano. Come uno che russa da sveglio.\n| Il dottore ride per primo.`, `corradi r| Ecco una donna che sa comandare.`][r]);
  if (!S.roster.corradi) await C.join('corradi', Math.max(3, S.roster.emma.lv)); C.leave('berta'); set('fermo8'); S.flags.carbone = 12; S.obj = '';
  await D(C, `berta n| Io torno al fuoco. Se devi menare qualcuno, chiama.
    | Emma apre il taccuino. Prima pagina, bella calligrafia: «Tutti dormivano». La sottolinea.`);
  C.obj('Qualcuno mente. Cerca fatti nei vagoni, poi mostrali a chi racconta bugie');
}

// ================================================================ 2. Le bugie. Chi mente, il fatto che lo smentisce, e quello che dice se il fatto è sbagliato
export const BUGIE = {
  duilio: { f: 'valigia', atto: 1, dice: `duilio n| Dormivo, l'ho detto. Non vedo l'ora di tornare al reparto. Si sta... si sta benissimo, al reparto.`, no: `duilio n| Questo non c'entra con me.\n| È sollevato. Si vede che si aspettava un'altra cosa.` },
  isabo: { f: 'tazza', atto: 1, dice: `isabo n| La contessa non ha visto nulla. La contessa è molto stanca. La cameriera anche, sebbene non ne abbia motivo.\nagataT n| È vero. Non ho fatto niente tutto il giorno.`, no: `isabo n| E questo cosa avrebbe a che fare con una Malaspina?\nagataT n| Già. Cosa avrebbe a che fare con noi? Con lei. Con lei e basta.` },
  corradi: { f: 'borsa', atto: 1, no: `corradi f| Interessante. Ma temo che non sia il mio ramo. Una mentina?` },
  zoppi: { f: 'orologio', atto: 2, dice: `zoppi n| Dormivo. Ho una dichiarazione scritta. In tre copie.\n| Guarda l'orologio alla parete. Ogni volta che lo guarda, deglutisce.`, no: `zoppi n| Irrilevante. E non è nemmeno compilato in stampatello.` },
  berta: { f: 'sacchi', atto: 2, dice: `berta n| Ero nel tender.\nemma n| Tutto il tempo?\nberta n| Il carbone è duro.\n| Di solito Berta guarda in faccia. Adesso guarda la caldaia.`, no: `berta n| No.\n| Aspetta. Era tutta la risposta.` },
};
export const rotta = k => F('b_' + k);
export const rotte = atto => Object.keys(BUGIE).filter(k => BUGIE[k].atto === atto && rotta(k)).length;
export async function contesta(C, id) {
  const B = BUGIE[id]; if (B.dice) await D(C, B.dice); else await D(C, `corradi n| Mi dica, signorina. Ha la faccia di una che ha una domanda.`);
  const L = Object.keys(FATTI).filter(sa); if (!L.length) return; const r = await C.choose('Che cosa gli mostri?', [...L.map(k => FATTI[k][0]), 'Niente, per ora']); if (!L[r]) return;
  if (L[r] !== B.f) { await D(C, B.no); if (carbone() > 1) { await D(C, `| E intanto il fuoco mangia.`); brucia(C, 1); } return; }
  C.scene(); await CROLLI[id](C); set('b_' + id); nomi(); C.sfx('level');
}
const CROLLI = {
  async duilio(C) {
    C.music('triste');
    await D(C, `emma n| È una bella giacca. A quadri.
      duilio s| ...
      emma n| Il cartellino dice Valfredda, ieri. Al reparto le danno la divisa. Perché ha comprato una giacca?
      @pose duilio sit
      | Il soldato si siede. Diciannove anni, e si siede come uno di settanta.
      duilio t| A ottobre, al confine, di notte, si è mossa un'ombra. Io ho una mira eccellente. Me l'hanno sempre detto tutti: Ferri, tu hai una mira eccellente.
      duilio t| Era un ragazzo con un sacco di zucchero. Contrabbando. Di zucchero.
      emma n| È...
      duilio n| È vivo. Zoppica. Mi hanno dato una medaglia e dieci giorni di licenza.
      | Emma non trova un articolo per questo. Non c'è.
      duilio n| Volevo scendere prima di arrivare. Alle undici e mezza ho tirato il freno d'emergenza. L'ho fermato io, il treno. Mi arresti.`);
    const r = await C.choose('Tiene i polsi in avanti, uniti.', ['«Mi faccia vedere il freno.»', 'Sedersi accanto a lui', '«Il biglietto dice Cima Brina. Non dice perché.»']); set('duil', r);
    await D(C, [`| Lui apre la mano. C'è una maniglia rossa, con venti centimetri di corda e poi basta.`, `@sfx scricchiolio\n| La panca scricchiola. Restano lì un po'. Poi lui apre l'altra mano, e c'è una maniglia rossa con un pezzo di corda.`, `duilio n| E lei che cosa ci scriverebbe?\nemma n| Io li foro. Non li scrivo.\n| Lui quasi sorride. Poi apre la mano: una maniglia rossa, con un pezzo di corda.`][r]);
    await D(C, `duilio n| Mi è rimasta in mano. Ho pensato: ecco, ho rotto anche il treno.
      corradi n| Quella corda è tagliata da anni, figliolo. Guardi il bordo: è vecchio. Non ha fermato proprio niente.
      emma n| Come fa a saperlo, dottore?
      corradi f| Il bordo, signorina. Come una vecchia cicatrice.
      duilio s| Quindi non sono stato io?
      emma f| No. Però grazie per averlo confessato. È il primo che ci prova.
      duilio d| Allora vengo con voi. Se c'è da mirare a qualcosa... che non sia una persona.`);
    if (!S.roster.duilio) await C.join('duilio', Math.max(4, S.roster.emma.lv));
  },
  async isabo(C) {
    C.music('teatro');
    await D(C, `emma n| Due tazze. Una lavata, asciugata e capovolta. L'altra lasciata lì.
      isabo n| La servitù, si sa...
      emma n| Quella lavata è la sua, contessa. Quella lasciata lì è della cameriera.
      | La contessa abbassa gli occhi. Si accorge che sta piegando un tovagliolo. L'ha piegato a cigno.
      agataT n| Te l'avevo detto di non piegare niente!
      isabo n| E io le avevo detto di portare almeno un vassoio!
      agataT n| L'ho portato! Era pesante! L'ho appoggiato in corridoio!
      | Una pausa. Poi la cameriera, che non è una cameriera, si toglie la cuffia.
      agataT n| Isabò Malaspina. Contessa. Purtroppo.
      isabo n| Agata Semola. Quindici anni di servizio. Ha i piedi freddi e parla nel sonno.
      agataT n| A Cima Brina mi aspetta un marito. Non l'ho mai visto e lui non ha mai visto me. Allora ho pensato: se arriva lei, e gli piace, siamo contenti in tre.
      emma n| E lei, Agata, è d'accordo?
      isabo n| Tre pasti caldi, un letto, e qualcun altro che lo rifà. Ho pensato di sì per tutta Valfredda.
      isabo t| Poi, in montagna, ho cominciato a pensare di no.
      agataT n| Anch'io. Per questo ho girato la valvola.
      emma s| Quale valvola?
      agataT f| Quella rossa, sotto il finestrino. Alle undici e mezza. Per fermare il treno.
      @pose emma sit ; wait 700
      @pose emma -
      | Emma si china, guarda, si rialza.
      emma n| Contessa, questo è il termosifone.
      agataT n| ...Ecco perché fa così freddo.`);
    const r = await C.choose('Due donne, un vestito, un matrimonio.', ['«Chi delle due vuole sposarsi?»', '«Il biglietto l\'ha forato Agata. Vale per lei.»', '«Io non ho visto niente.»']); set('nozze', r);
    await D(C, [`| Si guardano. Nessuna delle due alza la mano.\nagataT n| È strano. Non me l'aveva mai chiesto nessuno.\nisabo n| Nemmeno a me, ma io ci sono abituata.`, `isabo s| Vale per me? Il posto in prima?\nemma n| Il foro è fatto. Articolo trenta: il titolare è chi lo porge.\n@pose agataT sit\n| Agata si siede in poltrona. Prova ad allungare le gambe. Le riescono male, ma è solo la prima volta.`, `isabo n| Con quella divisa addosso, signorina, è la bugia più gentile della serata.\n| Emma si tira giù le maniche.`][r]);
    set('scambio');
  },
  async corradi(C) {
    C.music('villaggio');
    await D(C, `emma n| Dottore, le serviva un cerotto per Berta, e ho aperto la sua borsa.
      corradi n| Ah.
      emma n| Mentine. Un gessetto. Una livella. Nella borsa di un medico non c'è niente per fare il medico.
      | Il dottore guarda la borsa. Guarda lei. Poi scoppia a ridere, una risata così allegra che viene da ridere anche a chi non vuole.
      corradi r| Presa! Mi ha preso! Ebbene sì. Non sono un dottore.
      corradi f| Sono un barbiere.
      emma s| Un barbiere?
      corradi n| In treno un barbiere viaggia in piedi, un dottore lo fanno sedere. È una bugia di vent'anni fa, e non sono più riuscito a scenderne.
      emma n| E la livella?
      corradi n| Per le basette. Devono essere pari. Lei non ha idea di quanta gente giri con le basette storte.
      emma n| E il gessetto?
      corradi n| Segno dove tagliare.
      | È così ragionevole che Emma si vergogna di averlo chiesto.
      emma n| E alle undici e mezza? Ha provato a fermare il treno anche lei?
      corradi n| Io? No. Io non ho fatto niente.
      @wait 600
      corradi n| Ho dormito, come le ho detto. Come un sasso.`);
    const r = await C.choose('Ti guarda con un\'aria sincera. Ha confessato, dopotutto.', ['«Però le ferite le cura davvero.»', '«Mi taglierebbe la frangia?»', '«Il segreto è al sicuro.»']);
    await D(C, [`corradi n| Si impara. Una mano ferma, una voce calma. La gente guarisce per educazione.`, `corradi n| No! Cioè... con questa luce no. Rovinerei un capolavoro.\n| Si mette le mani in tasca.`, `corradi f| Lei è una brava persona, signorina Rossetti. È un peccato incontrarne una proprio stanotte.`][r]);
  },
  async zoppi(C) {
    C.music('consiglio');
    await D(C, `emma n| L'orologio del ristorante. Quello del bagagliaio. Quello in prima. Sono indietro di venti minuti.
      zoppi n| La manutenzione, in questa linea...
      emma n| Tutti di venti minuti. Precisi. E la gallina no.
      | L'ispettore posa la penna. Poi posa anche l'altra.
      zoppi n| Articolo novantuno della concessione. «La linea si chiude all'arrivo dell'ultimo treno, se avviene entro le sei del primo giorno dell'anno. In caso contrario, la concessione si rinnova per un anno.»
      emma s| Lei ha messo indietro gli orologi per... arrivare tardi?
      zoppi n| Venti minuti alla partenza. Il personale guida secondo gli orologi. Un ritardo che nessuno poteva vedere. L'unica irregolarità della mia vita.
      | Si toglie gli occhiali. Senza, ha una faccia da bambino con la barba fatta male.
      zoppi t| Mio padre mi portava alla barriera, la domenica. L'Ostinata passava alle undici e zero quattro. Lui diceva: vedi, Ermete, una cosa che arriva quando dice.
      zoppi t| E domani devo firmare io. In tre copie.`);
    const r = await C.choose('Sul tavolo ci sono i tre fogli, già compilati. Manca la firma.', ['«È la bugia più puntuale che abbia mai sentito.»', '«Perché non l\'ha detto a nessuno?»', 'Rimettere avanti l\'orologio']); set('zop', r);
    await D(C, [`zoppi n| ...Grazie. È anche documentata.`, `zoppi n| Nessuno me l'ha chiesto. Un liquidatore, signorina, non viene invitato a parlare di quello che gli piace.`, `| Emma sposta la lancetta con un dito. L'ispettore la lascia fare, poi le corregge la posizione di mezzo millimetro.\nzoppi n| Le undici e zero quattro erano belle, però.`][r]);
    await D(C, `emma n| E alle undici e mezza? Cioè, a mezzanotte meno dieci?
      zoppi n| Ero sveglio. Ho visto il capotreno passare sotto il mio finestrino con la lanterna. Verso il ponte. Da solo. Non correva.
      emma n| E lei non l'ha detto?
      zoppi n| Avrei dovuto dire anche a che ora.`);
  },
  async berta(C) {
    C.music('ninna');
    await D(C, `emma n| Berta. Ci sono tre sacchi di troppo.
      berta n| Meglio.
      emma n| Alla velocità giusta, a mezzanotte dovevano essere già bruciati. Siamo andati piano. Tutta la sera.
      | Berta infila la pala nel carbone e ci si appoggia sopra. Non dice niente per un bel po'. Emma ha imparato ad aspettare.
      berta n| Trent'anni. Ogni notte. So quanto pesa una palata al buio.
      berta n| Stasera le facevo più leggere.
      emma n| Perché?
      berta n| Perché a Cima Brina si spegne.
      | Mette una mano sulla caldaia. Come si tocca la fronte a qualcuno.
      berta t| Volevo che durasse. Tutto qui. Venti minuti, mezz'ora. È una cosa stupida.`);
    const r = await C.choose('Il fuoco fa un rumore basso, regolare. Come uno che dorme.', ['«Non è una cosa stupida.»', 'Dare una palata anche lei', '«Come si chiama, quel sacco?»']); set('ber', r);
    await D(C, [`berta n| Lo so.\n| Però le ha fatto piacere sentirlo.`, `| Metà va dentro. L'altra metà sui piedi di Berta.\nberta n| Ginocchia.\n| La seconda viene meglio.`, `berta s| ...Chi te l'ha detto che gli do un nome?\nemma n| Ha chiamato «Gino» un pezzo di carbone. Poco fa. L'ha anche salutato.\nberta f| Quello era Gino.`][r]);
    await D(C, `berta n| Io non l'ho fermata. Quando ho sentito il freno era una frenata fatta bene. Dolce all'inizio, poi decisa. Una sola persona al mondo frena così.
      emma s| Il signor Aurelio? L'ha fermato lui?
      berta n| E se l'ha fermato lui, aveva un motivo.`);
    C.give('sciarpaT'); await D(C, `berta n| Tieni. Hai le maniche lunghe ma il collo scoperto.`);
  },
};
export async function valletti(C) {
  await D(C, `| Sul tavolino, un servizio da tè per due. Emma allunga la mano verso una tazza.
    vallettoT n| SI. PREGA. DI. NON. TOCCARE. IL. SERVIZIO.
    @emote emma !
    | Ai lati del divano, quelle che sembravano due statue di latta hanno girato la testa. Hanno una chiave sulla schiena, e il gelo dentro gli ingranaggi.
    emma s| Sono la controllora!
    vallettoT n| NUMERO. DI. CABINA.
    @sfx door ; wait 300
    berta n| Hai chiamato?
    emma n| Non ancora!
    berta n| Ti si leggeva in faccia.`);
}
export const VALLETTI2 = `| I valletti si inchinano, e restano così. Berta torna al suo fuoco senza salutare, che per lei è un saluto.
emma n| Due tazze. Una lavata, asciugata e capovolta. L'altra con dentro il cucchiaino.
| Emma guarda i posti. Poi li guarda di nuovo. C'è qualcosa al contrario.`;
export const VISTE = {
  valigia: `| Una sacca militare sul portabagagli. Il regolamento permette di controllare il bagaglio in caso di emergenza. Articolo sessanta.
| Dentro, piegata con cura, una giacca a quadri. Bruttissima. Nuova. Una giacca da persona qualunque.`,
  borsa: `| La borsa del dottore è sotto la panca. Berta si è scottata un dito: a Emma basterebbe un cerotto.
| Mentine. Mentine. Un gessetto. Una livella di legno, di quelle con la bolla. Altre mentine. Nessun cerotto.`,
  orologio: `| L'orologio segna l'una meno venti. Il Generale ha cantato la mezzanotte un'ora fa. Giusta.
| Quello del bagagliaio, prima che chiudessero, diceva lo stesso. Quello in prima anche. Gli orologi rotti sbagliano ognuno a modo suo. Questi sbagliano insieme.`,
  sacchi: `| Emma conta i sacchi. Poi prende il registro di macchina e conta quelli che dovevano esserci. Non torna. Per una volta, non torna in meglio.`,
};
// Ora che la prima bugia è caduta: il freddo avanza dalla coda, e i vagoni si chiudono uno alla volta
export async function freddo1(C) {
  await palco(C, 'freddo1'); C.music('brina'); await C.fade(0, 700); brucia(C, 3);
  await D(C, `berta n| Non ce la faccio a scaldarli tutti. Bagagliaio e prima classe si chiudono.
    @sfx door ; wait 500
    agataT s| La prima classe? E noi dove andiamo?
    pace f| Venga qui, cara. Il Generale si stringe.
    | Un marito mancato, una finta contessa, un soldato, un ispettore. Portano i cappotti, le coperte, i candelabri. Duilio trascina anche un baule che nessuno riconosce come suo.
    corradi n| Lasciamolo di là, quello. Peserà un quintale.
    duilio n| Ha tossito.
    corradi n| I bauli non tossiscono.
    emma n| ...Portiamolo.
    zoppi n| Ricapitolando. Il soldato ha tirato un freno finto. La contessa ha chiuso un termosifone. A me sembra una linea molto resistente ai sabotaggi.
    emma n| Tutti volevano fermarlo, e nessuno c'è riuscito.
    pace n| Io ho pregato.
    | Si voltano tutti a guardarla. Poi guardano la gallina, per sicurezza.
    corradi n| Signorina, posso darle un consiglio? La chiave. Trovi quella, e di tutto il resto parliamo domani, al caldo.
    | Ha ragione. Ha sempre ragione, il dottore. Forse è questo che comincia a stancare.`);
  set('freddo1'); C.obj('Restano ristorante, terza classe e macchina. Qualcuno mente ancora: cerca altri fatti');
}
export async function freddo2(C) {
  await palco(C, 'freddo2'); C.music('lume'); await C.fade(0, 900); brucia(C, 3);
  await D(C, `| Le tre di notte. Anche il ristorante è buio. Sono tutti in terza classe, attorno a una stufa grande come un secchio.
    | Per una volta nessuno si lamenta del posto. I posti sono finiti.
    pace n| Ci vorrebbe qualcosa di caldo. Peccato che manchino due uova.
    isabo n| Con due si fa una frittata per dieci, se si taglia bene.
    zoppi n| Ho un compasso.
    @wait 500
    | Agata cucina sulla stufa, in abito da sera. La contessa regge la padella, con due mani, serissima. È il primo lavoro della sua vita e non vuole sbagliarlo.
    berta n| Buona.
    | Per Berta è un discorso.
    duilio n| Sapete che è la prima volta che ceno con qualcuno, da ottobre?
    agataT n| Io è la prima volta che ceno senza sapere dove va seduta la gente.
    pace f| A casa mia si faceva così. Chi aveva più freddo stava più vicino. Non c'era bisogno di chiedere: si vedeva.
    | Fuori, in fondo alla neve, c'è una luce piccola e rossa. Emma l'ha già notata tre volte. Una stella bassa, pensa. Poi il pensiero le scivola via, perché il baule sta piangendo.`);
  impara(C, 'uova'); await D(C, `| Piano, per non disturbare. Ma il profumo di frittata è arrivato fin lì, e contro quello non c'è coperchio che tenga.`); C.give('frittataT');
  set('freddo2'); C.obj('C\'è qualcuno, nel baule accanto alla stufa');
}
export async function baule(C) {
  await palco(C, 'baule'); C.music('ninna'); await C.fade(0, 500);
  await D(C, `emma n| Biglietto, prego.
    @wait 700 ; sfx chest
    | Il coperchio si alza di un dito. Due occhi.
    tino n| Non ce l'ho.
    emma n| Lo so. Hai fame?
    | Il coperchio si alza del tutto. Un bambino, una sciarpa rossa, una giacca da grande. Mangia la sua parte in tre bocconi, poi guarda quella degli altri. Ne arrivano sei.
    tino n| Mi chiamo Tino. Vado da mio papà. Sta in miniera, a Cima Brina. Scriveva tutte le settimane. Poi ha smesso.
    | La signora Pace gli mette la coperta sulle spalle, e non dice niente. È la prima volta, stanotte.
    emma n| E il signor Aurelio lo sapeva?
    tino n| Mi ha trovato a Valfredda. Ha detto: i bauli non pagano il biglietto.
    @wait 500
    emma n| ...Sì. L'ho sentito dire.
    tino n| Quando ha fermato il treno, ero nella macchina. Vicino al fuoco. Lui guardava fuori, e ha detto una parolaccia. Poi mi ha dato una cosa.
    | Tino si stringe la giacca. Sotto, qualcosa di metallo.
    tino d| Ma ho promesso. Non te la posso dare.
    corradi n| È la chiave! Bambino, senti, qui c'è gente che gela. Dammela. Su. Presto.
    @walk corradi 68.6 6.8 90
    | Tino si infila di nuovo nel baule. Sbam.`);
  C.sfx('door'); let g = 0, n = 0; const F2 = ['Chiedergliela con gentilezza', 'Spiegargli che è urgente', 'Aprire il baule', 'Sedersi e aspettare'];
  while (g < 2) {
    const r = await C.choose(g ? 'Silenzio. Il baule respira.' : 'Che cosa gli ha chiesto Aurelio?', F2);
    if (r < 3) { await D(C, [`emma n| Per favore, Tino.\ntino n| Anche lui ha detto per favore, quando me l'ha data.`, `emma n| Sta finendo il carbone. Non c'è tempo, capisci?\ntino n| Ecco! Lo dite tutti!`, `| Emma prende il coperchio. Da dentro qualcuno tira più forte. Per avere dieci anni, molto più forte.`][r]); if (n++ < 2 && carbone() > 1) brucia(C, 1); continue; }
    g++; await D(C, g === 1 ? `@walk emma 66.2 6 50\n@pose emma sit\n| Emma si siede per terra, con la schiena contro il baule. Tira fuori dalla tasca una mentina e la posa sul coperchio.\n| Passa un minuto. Il dottore cammina avanti e indietro. Guarda l'orologio, guarda la porta.` : `| Passa un altro minuto. È lunghissimo. Nevica, il fuoco scoppietta, il Generale si è addormentato.\n@sfx chest\n| Una mano esce, prende la mentina, sparisce.\ntino n| Tu non hai fretta?\nemma n| Ne ho tantissima. Ma sto seduta.`);
  }
  await D(C, `| Il coperchio si alza. Tino la guarda a lungo, come si guarda una somma per vedere se è giusta.
    tino n| Ha detto: «Dalla solo a chi non ha fretta.»
    @wait 400
    | Le mette in mano una chiave d'ottone, calda del suo calore.
    tino n| Ha detto anche: «La stella è sbagliata.» E poi che tornava subito. Non è tornato.`);
  set('chiave'); await bivio(C);
}
async function bivio(C) {
  await palco(C, 'bivio'); C.music('lama'); await C.fade(0, 600);
  await D(C, `| Nella macchina, la chiave entra nel suo buco con un clic. L'Ostinata si sveglia tutta insieme.
    berta n| Pressione buona. Si può andare.
    corradi f| Finalmente! Allora andiamo. A Casello Nove io scendo e voi in un'ora siete a Cima Brina. Presto, prima che finisca il carbone.
    emma n| E il signor Aurelio?
    corradi n| Ha camminato verso il ponte. Lo troviamo per strada. Avanti, signorina, dia il segnale.
    | Emma prende la corda del fischio. È la seconda volta in vita sua.
    @cam 90 5 900 ; wait 500
    | Dal finestrino, in fondo ai binari, la stella rossa. Bassa. Ferma. Le stelle non stanno ferme sotto la neve.
    emma n| Berta. Che cosa c'è, laggiù?
    berta n| Casello Nove. La lampada del segnale.
    emma n| E di che colore è, di solito?
    @wait 700
    berta s| ...Verde.
    @indietro 600
    corradi n| Una lampada rotta. Una lampada! Vogliamo morire di freddo per una lampada?
    | «La stella è sbagliata.» «Dalla solo a chi non ha fretta.» Un capotreno che ferma il treno, prende la chiave perché nessuno possa ripartire, e se ne va a piedi a controllare.
    emma d| Articolo sei. Con il rosso non si passa.`);
  const r = await C.choose('Il dottore stringe il cappello con tutte e due le mani.', ['«Vado a vedere. A piedi.»', '«Lei perché ha tanta fretta, dottore?»']);
  await D(C, r ? `corradi n| Io? Per voi. Per il bambino.\n| È una buona risposta. È arrivata un secondo troppo tardi.\nemma n| Allora aspetti con lui. Io vado a vedere.` : `corradi n| Sono tre chilometri, nella neve, di notte!\nemma n| Il controllore scende per ultimo. Articolo due. Ma non dice che non può risalire.`);
  await D(C, `duilio d| Vengo. Al buio ci vedo bene. Purtroppo.
    isabo n| Vengo anch'io. Quindici anni di scale con l'acqua calda in mano: la neve non mi impressiona.
    berta n| Io tengo vivo il fuoco.
    corradi n| E io... resto con i malati.
    pace n| Non ci sono malati.
    corradi n| Non ancora.`); await bis(C);
  for (const k of ['arm', 'acc']) { const q = S.roster.corradi?.[k]; if (q) S.items[q] = (S.items[q] || 0) + 1; } C.leave('corradi'); delete S.roster.corradi; if (!S.roster.isabo) await C.join('isabo', Math.max(5, S.roster.emma.lv)); S.party = ['emma', 'duilio', 'isabo']; S.flags.fuoco = S.roster.berta; delete S.roster.berta; healAll(); C.give('ventaglioT'); set('fuori'); brucia(C, 1); C.obj('Segui i binari verso est, fino alla luce rossa');
}

// ================================================================ 3. Casello Nove
export async function casello(C) {
  await palco(C, 'casello'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| Una stanza, una stufa, una lanterna rossa alla finestra. Per terra, con una gamba steccata con due righe da ferroviere, c'è il capotreno.
    aurelioB n| Ce ne ha messo di tempo, Rossetti.
    emma s| Signor Aurelio! È vivo!
    aurelioB n| Sono caduto dal terrapieno come un sacco. Mi sono trascinato fin qui. La gamba dice basta, il resto è d'accordo con me.
    | È senza berretto. Emma glielo porge, e si ferma a metà. La testa del capotreno è lucida come un pomello.
    aurelioB n| Cosa c'è?
    emma n| Lei è calvo.
    aurelioB n| Da trent'anni. È un segreto di servizio.
    | «Anche al capotreno, li ho sistemati io stamattina.» Emma ha in testa una voce gentile, e una mentina ancora in tasca.
    @music lama ; wait 400`); impara(C, 'calvo');
  await D(C, `aurelioB n| Ha visto la lampada?
    emma n| È rossa.
    aurelioB n| C'è un filo che corre lungo tutto il ponte. Se il ponte si muove, il filo si spezza e la lampada cambia colore. In vent'anni non era mai successo. Stanotte arrivo alla curva, e vedo rosso.
    aurelioB n| Ho frenato. Ho dato la chiave al bambino, perché so come siamo fatti: con il freddo addosso, chiunque avrebbe detto «ma sì, passiamo lo stesso». E sono venuto a guardare.`); impara(C, 'lampada');
  await D(C, `duilio n| E che cosa ha visto?
    aurelioB n| Il pilone di mezzo è pieno di buchi. Buchi fatti bene. Dritti, tutti in fila, a livella. Accanto a ognuno un segno di gesso, con un numero. Dentro, polvere da mina.
    isabo s| Qualcuno vuole far saltare il ponte?
    aurelioB n| Con la polvere già ci vogliono un'ora e una miccia. Ma non serve neanche quella. Con quei buchi, al primo treno viene giù da solo.
    aurelioB n| Se aveste trovato la chiave due ore prima, signorina, adesso non sareste qui a chiedermi dei miei capelli.`); impara(C, 'fori');
  await D(C, `@wait 700
    @pose emma sit
    | Emma si siede. Ha passato la notte a cercare chi aveva fermato il treno. Come se fermarlo fosse il delitto.
    emma t| Volevo farlo ripartire. Ho fatto di tutto.
    aurelioB n| Ha fatto il suo lavoro. Poi si è fermata a guardare una luce. Quello è l'altro lavoro.
    emma n| Una livella. Un gessetto. Un biglietto per Casello Nove.
    @wait 500
    emma d| So chi è.
    aurelioB n| Allora torni su, e lo dica piano. Fate salire tutti in macchina e portate il treno indietro.
    duilio n| Lei la portiamo noi. C'è un carrello, fuori.
    aurelioB f| Un capotreno su un carrello. Mia moglie avrebbe riso per una settimana.`);
  set('casello'); await C.fade(1, 900); await tutti(C);
}

// ================================================================ 4. Tutti in terza classe
async function tutti(C) {
  await C.card('Terza classe', 'Le cinque del mattino', 3000); await palco(C, 'tutti'); C.music('consiglio'); await C.fade(0, 900); brucia(C, 1);
  await D(C, `pace f| Signor Aurelio! Il Generale era così in pensiero!
    tino r| Sei tornato! Avevi detto subito!
    aurelioB n| Era un subito lungo.
    berta c| ...
    | Berta non dice niente. Gli rimette il berretto in testa, e glielo calca fino alle orecchie, con una certa violenza.`); testa(C, 1);
  C.obj('Sono tutti in terza classe. Quando sei pronta, parla con Aurelio');
}
export async function domande(C) {
  await palco(C, 'tutti'); testa(C, 1); C.music('consiglio'); await C.fade(0, 700);
  await D(C, `@cam 69 7 800
    emma n| Signori. Un momento di attenzione. Stanotte ho fatto molte domande, e avete mentito tutti.
    | Nessuno guarda la scarpa di nessuno.
    emma n| Adesso le domande sono tre. E rispondo io.`);
  await domanda(C, '«Chi ha fermato il treno?»', ['Il soldato, con il freno d\'emergenza', 'La contessa, con la valvola', 'Berta, con le palate leggere', 'Il capotreno'], 3, `| Qualcuno tossisce. Non torna.\nzoppi n| Signorina, l'abbiamo già escluso. Ho il verbale.`);
  await D(C, `emma n| Il signor Aurelio. Con una frenata fatta bene. Tutti gli altri ci avevano provato, ognuno per conto suo, ognuno convinto di essere il solo.
    zoppi n| Quattro sabotaggi. Nessuno riuscito. È quasi commovente.`);
  await domanda(C, '«Perché non dobbiamo ripartire?»', ['Perché manca il carbone', FATTI.lampada[0], FATTI.orologio[0], FATTI.uova[0]], 1, `berta n| No.\n| Emma ricomincia da capo, più piano.`);
  await D(C, `emma n| La lampada è rossa perché il filo del ponte è spezzato. Il pilone è stato forato. Se fossimo ripartiti, saremmo caduti nel fiume.
    @wait 600
    | Il silenzio, questa volta, è diverso. Isabò ha preso la mano di Agata. O il contrario.
    emma n| Quei fori li ha fatti qualcuno. E quel qualcuno sa che siamo qui. Ha avuto tutta la notte per dircelo.`);
  await domanda(C, '«Chi lo sapeva, e non l\'ha detto?»', ['L\'ispettore Zoppi', 'La signora Pace', 'Il dottor Corradi', 'Il Generale'], 2, `zoppi a| Io?\npace n| Qui dentro, cara, mentono tutti per paura. Cerchi uno che ha mentito bene.`);
  await D(C, `| Il dottore non si muove. Sorride ancora, ma il sorriso è rimasto lì da solo, come un cappotto dimenticato.
    corradi n| Signorina, è stanca. Ne abbiamo già parlato. Sono un barbiere.`); C.music('lama');
  const P = [['borsa', `emma n| Una livella e un gessetto. I fori nel pilone sono a livella. E accanto a ognuno c'è un segno di gesso.\ncorradi n| Una coincidenza.`], ['calvo', `emma n| Lei ha detto di aver sistemato i capelli al capotreno. Signor Aurelio, può togliersi il berretto?\naurelio n| Preferirei di no.\n| Se lo toglie. In terza classe si fa quasi più luce.\npace s| Oh! Come un uovo!`], ['biglietto', `emma n| Il suo biglietto. L'ho forato io. Casello Nove: l'ultima fermata prima del ponte. È l'unico, qui dentro, che non doveva passarci sopra.\n| Emma l'ha avuto davanti agli occhi per tutta la notte. Aveva una stella in mezzo.`]], fatte = new Set();
  while (fatte.size < 2) {
    const L = [...P.filter(p => !fatte.has(p[0])).map(p => [p[0], p[0] === 'biglietto' ? 'Il suo biglietto' : FATTI[p[0]][0]]), ['tazza', FATTI.tazza[0]], ['valigia', FATTI.valigia[0]]], r = await C.choose(fatte.size ? 'Un\'altra. L\'ultima.' : 'Che cosa lo smentisce?', L.map(l => l[1])), k = L[r][0], q = P.find(p => p[0] === k);
    if (q) { fatte.add(k); if (k === 'calvo') testa(C, 0); await D(C, q[1]); testa(C, 1); } else { await D(C, `corradi f| Vede? È stanca.`); if (carbone() > 1) brucia(C, 1); }
  }
  await D(C, `emma n| E poi c'è una cosa che non ha fatto.
    emma n| Stanotte tutti hanno confessato qualcosa. Il freno, la valvola, gli orologi, le palate. Lei è l'unico che mi ha detto: «Io non ho fatto niente.»
    @wait 700
    emma t| Era vero, dottore. Non ha fatto niente. Neanche dircelo.
    | Il sorriso si spegne. Sotto c'è una faccia molto più vecchia.`);
  await verita(C);
}
const testa = (C, cap) => { const e = C.W.get('aurelio'); if (e) { e.look = cap ? 'aurelio' : 'aurelioB'; e.anim(0); } };
const domanda = async (C, q, L, giusta, no) => { for (;;) { const r = await C.choose(q, L); if (r === giusta) { C.sfx('level'); return; } await D(C, no); if (carbone() > 1) brucia(C, 1); } };
async function verita(C) {
  C.music('triste');
  await D(C, `corradi n| Ingegnere. Ingegner Corradi. Quel ponte è mio.
    corradi n| L'ho disegnato vent'anni fa. L'anno scorso ho rifatto i conti, una sera, così. E ho trovato un errore. Un segno al posto di un altro.
    corradi t| Il ponte non è sbagliato di molto. Solo di abbastanza.
    zoppi s| Lei ha altri tre ponti. Quello di Rocca Bassa, il viadotto... Ci passa della gente tutti i giorni!
    corradi n| Se qualcuno controllava questo, controllava anche quelli. Allora ho pensato: la linea chiude. L'ultimo treno passa, io resto al casello, accendo la miccia. Un crollo d'inverno, un ponte vuoto. Nessuno controlla un ponte che non c'è più.
    duilio a| Il ponte non era vuoto!
    corradi t| Non doveva muoversi così presto! I fori dovevano reggere un passaggio, l'avevo calcolato!
    @wait 600
    | Si sente cosa ha detto. Lo sente anche lui.
    corradi t| Quando il treno si è fermato, ho visto la luce rossa. Ho capito subito. Stavo per dirlo. L'ho avuto in bocca tutta la notte.
    corradi t| Ma ogni volta che stavo per parlare, lei trovava un altro colpevole. E io pensavo: ancora un minuto.
    emma n| Mi ha detto di fare presto. Ha detto al bambino di fare presto.
    corradi c| Sì.
    @wait 800
    | Nessuno grida. Sarebbe più facile.
    corradi n| E lei, signorina? «Rossetti A.» Assunta Rossetti, matricola quaranta, un metro e ottantadue. L'ho conosciuta. Lei chi è?
    @emote emma ! ; music ninna`);
  await D(C, `| Tutti si voltano. Le maniche, di colpo, sembrano lunghissime.
    emma t| ...Emma. Emma Traversi.
    emma t| Mi avevano assunta per lettera. Sono arrivata a Valfredda ieri, e l'ufficio era chiuso. Con le assi. Nell'armadio c'era una divisa.
    emma t| Ho pensato: solo stasera. Volevo solo sapere com'era.
    | Ecco. È tutto. Aspetta che le chiedano indietro la pinza.
    zoppi n| Hm.
    | L'ispettore ha tirato fuori il regolamento. Lo sfoglia. Lo sa a memoria, ma certe cose vanno lette.
    zoppi n| «Articolo tre. È controllore chi controlla.» Nota a margine: «Il servizio decorre dal primo biglietto forato.»
    zoppi n| Ore venti e quaranta. Biglietto della gallina, credo. Lei risulta in servizio, signorina Traversi.
    aurelio n| Lo sapevo dalla banchina. La Rossetti la conosco da vent'anni. È più alta.
    emma s| E non mi ha detto niente?
    aurelio f| Era in orario.`);
  await C.fade(1, 200); await palco(C, 'fuga'); await C.fade(0, 200); C.music('boss');
  await D(C, `@sfx door
    tino s| Il dottore! Scappa!
    | La porta di coda sbatte. In fondo al treno, nel bagagliaio gelato, qualcosa di grosso comincia a girare.
    zoppi s| Le casse della Compagnia! «Macchinari in restituzione!» Gli operai a molla, la Talpa... Le ha usate lui per forare!
    berta n| Se accende quella roba lì dentro, il treno si muove. Siamo in discesa. Tengono solo i freni di coda.
    aurelio n| E in fondo alla discesa c'è il ponte.
    emma d| Allora andiamo a prenderlo. Biglietto, prego.`);
  S.roster.berta = { ...S.flags.fuoco, lv: Math.max(S.flags.fuoco?.lv || 5, S.roster.emma.lv - 1) }; delete S.flags.fuoco; S.party = ['emma', 'berta', 'duilio', 'isabo']; C.W.followers(); healAll(); S.items.pozione = (S.items.pozione || 0) + 2; set('fuga'); C.obj('Raggiungi il bagagliaio, in coda al treno. Gli operai a molla si sono svegliati');
}

// ================================================================ 5. La discesa
export async function talpa(C) {
  await palco(C, 'talpa'); C.music('boss'); await C.fade(0, 500);
  await D(C, `| Tra le casse aperte, una macchina con un muso d'acciaio. Alla guida, un uomo in cappotto color cammello che ha smesso di sorridere.
    corradi n| State indietro! Vado al ponte da solo. La faccio finita con quel pilone, e domani è solo un crollo.
    emma n| Ingegnere, sotto ci siamo noi. Sulla stessa discesa.
    corradi n| Reggerà. Ho rifatto i conti.
    emma n| Quante volte?
    @wait 500
    corradi t| Tutte le notti.
    | La Talpa morde il pavimento. Il treno, tutto intero, ha un brivido.`);
  healAll(); await C.battle('talpaT'); C.shake(1); await D(C, `@sfx quake
    | La macchina si ferma. Ma il muso d'acciaio, girando, ha tranciato qualcosa. Una barra spessa come un braccio.
    berta s| I freni di coda.
    @corre 1.6 ; shake .8 ; wait 500
    | Il treno si muove. Prima un centimetro. Poi un metro. Poi non si contano più.
    emma d| Tutti ai freni a mano! Uno per vagone! Berta, il controvapore!
    pace n| E io?
    emma n| La sabbia! Buttate la sabbia sulle rotaie!
    | Una contessa, un ispettore, un bambino, una gallina. Corrono tutti. Questa volta, nella stessa direzione.`);
  const esito = await C.duel('discesaT'); set('discesa', esito); await ponte(C);
}
async function ponte(C) {
  await palco(C, 'ponte'); C.music('brina'); await C.fade(0, 1200);
  await D(C, `@shake .7
    | L'Ostinata grida con tutte le ruote. Poi con la metà. Poi con una sola.
    @wait 900
    | Ferma.
    @cam 19 9 1200 ; wait 500
    | ${S.flags.discesa === 'win' ? 'Il muso della locomotiva è a tre passi dal ponte. Dal bordo cade un po\' di neve.' : 'Le prime due ruote della locomotiva sono già sul ponte. Le assi si lamentano, piano.'}
    @indietro 700
    berta n| Nessuno respiri.
    | Nessuno respira. Il Generale fa un uovo.
    emma n| Scendete tutti. Piano. Dalla parte della montagna.
    @wait 600 ; emote emma !
    emma s| Dov'è l'ingegnere?
    | È in piedi sul ponte. A metà. Guarda giù.
    corradi t| Regge. Vede? Regge benissimo. Potrei...
    emma n| Ingegnere. Torni indietro.
    corradi n| Se torno devo dire degli altri tre.
    emma n| Sì.
    corradi n| E poi?`);
  const r = await C.choose('Le assi scricchiolano. Il filo spezzato dondola nel vento.', ['«Poi nessuno cade.»', 'Tendergli la mano e contare i passi', '«Un biglietto è una promessa. Il suo dice Casello Nove, non qui.»']); set('corr', r);
  await D(C, [`@wait 600\n| Lui la guarda. È un conto semplice. L'aveva complicato lui.`, `emma n| Uno. Avanti. Due. Guardi me, non il fiume.\n| Ha una mano ferma e una voce calma. L'ha imparato da un barbiere.`, `| Il biglietto lo tira fuori dalla tasca. Una stella, in mezzo. Ci passa attraverso un po' di luce.\ncorradi n| Fermata a richiesta.\nemma n| Io l'ho richiesta.`][r]);
  await D(C, `@walk corradi 18.2 10.6 40
    | Un passo. Un altro. Quando tocca la neve gli cedono le gambe, e lo prende Duilio.
    @wait 500 ; sfx quake ; shake 1.4 ; flash`);
  await C.fade(1, 250); await palco(C, 'crollo'); C.shake(1.6); C.sfx('smash'); await C.fade(0, 500);
  await D(C, `| Il ponte si piega in mezzo, come chi si siede dopo una giornata lunga. Poi non c'è più.
    @wait 1100
    | Il fiume se lo porta via. Ci mette pochissimo.
    @cam 24 9 1400 ; wait 500
    | Dietro le montagne viene su il primo giorno dell'anno.
    @indietro 900
    tino n| Adesso come ci arriviamo, da papà?
    aurelio n| A piedi, giù per la mulattiera e su dall'altra parte. Quattro ore. Ti accompagno io. Cioè, tu accompagni me.
    berta n| Ti porto io. Tutti e due.`);
  set('divisi'); C.obj('Qui ci si divide. Saluta i passeggeri, poi parla con l\'ispettore Zoppi');
}
export async function testimoni(C) {
  await C.fade(1, 700); await palco(C, 'testimoni'); C.music('speranza'); await C.fade(0, 900);
  await D(C, `| Prima di dividersi, Emma passa di nuovo. Uno per uno, dal primo vagone all'ultimo.
    emma n| Biglietto, prego.
    duilio n| L'ha già forato.
    emma n| Dietro è bianco. Scriveteci che cosa avete visto stanotte. Solo quello che avete visto. Tutto.
    | Scrivono sulle ginocchia, sui bauli, sulla schiena di Duilio. È strano quanto poco spazio occupi la verità, quando ognuno porta il suo pezzo.
    corradi n| Mi serve più carta.
    | Gliene danno. Lui scrive tre nomi di ponti. Poi, sotto, un segno. Quello giusto.
    zoppi n| Questi sono atti ufficiali, adesso. Li leggo tutti. Li firmo tutti. Rocca Bassa si chiude stasera stessa.
    emma n| E i tre fogli della linea?
    | L'ispettore guarda l'orologio. Il suo, quello giusto. Sono le sei e zero quattro.
    zoppi f| Oh. Che disdetta. L'ultimo treno non è arrivato.
    zoppi n| Articolo novantuno. La concessione si rinnova per un anno.
    berta s| Un anno?
    zoppi n| Senza ponte, senza passeggeri, e solo in retromarcia. Ma un anno.
    @wait 700
    | Berta si volta verso la locomotiva. Si soffia il naso nella sciarpa. Sei metri di sciarpa.`);
  await D(C, S.flags.nozze === 1 ? `isabo n| E noi?\nagataT n| Io torno indietro. In terza. Voglio vedere come si fa.\nisabo f| Io vado avanti. In prima. Il biglietto è mio, ha detto la signorina.` : `agataT n| Al marito scriverò una lettera. Una cortese.\nisabo n| La scrivo io. Lei mette il francobollo.\nagataT n| ...Come si mette?`);
  await D(C, `duilio n| Io a Cima Brina ci devo andare. Per restituire una medaglia. E poi per chiedere dove abita uno che zoppica.
    pace n| Prenda questo, per il ragazzo.
    | Un uovo. Ancora caldo.
    corradi n| Signorina Traversi. La mentina ce l'ha ancora?
    | Emma si tocca la tasca. No. L'ha data a Tino, sopra un baule.
    corradi n| Meglio così.`);
  const n = carbone(); await D(C, n >= 3 ? `berta n| Emma. Avanzano ${n} sacchi.\nemma n| E bastano?\nberta f| Per tornare a Valfredda, bastano. Anche per il riscaldamento. In terza.` : `berta n| Emma. ${n > 1 ? 'Avanzano due sacchi' : 'Avanza un sacco'}.\nemma n| Basta?\nberta n| È in discesa.\n@wait 400\nberta f| E poi ci sono le panche di prima classe.`);
  await fischio(C);
}
async function fischio(C) {
  await C.fade(1, 800); await palco(C, 'cabina3'); C.music('lume'); await C.fade(0, 900);
  await D(C, `| La chiave d'inversione gira dall'altra parte. Quarant'anni, e l'Ostinata non aveva mai fatto questa linea all'indietro.
    zoppi n| Per la precisione, chi comanda il treno? Il capotreno è sceso.
    | Sulla leva più grande c'è appeso un berretto blu. Dentro, un pezzo di carta.
    aurelio n| «È largo. Ci si cresce.»
    | Emma se lo mette. Le arriva agli occhi. Lo spinge indietro.
    emma n| «Articolo due. Il controllore sale per primo e scende per ultimo.»
    berta n| Pressione buona.
    emma f| In carrozza.
    @sfx fischio ; shake .3 ; wait 1600
    | Il fischio va fino alla montagna, e questa volta, tornando, trova qualcuno.`);
  C.give('berrettoT'); await C.fade(1, 1500); await C.card('Un anno dopo', 'Stazione di Valfredda', 3400); await dopo(C);
}
async function dopo(C) {
  await palco(C, 'dopo'); C.music('villaggio'); await C.fade(0, 1400);
  await D(C, `| La linea chiuse davvero, dodici mesi più tardi, un giovedì. Tolsero i binari per farne pentole, aratri, ringhiere. In quella parte della Marca c'è ancora chi cuoce la minestra in un pezzo di chilometro ottantuno.
    | Sulla banchina è rimasta una panchina. Sulla panchina, una ragazza con una divisa blu. Le maniche sono giuste.
    aurelio n| Traversi. A che ora parte, domani?
    emma n| Domani non parte niente, signor Aurelio.
    aurelio n| Allora siamo in orario.
    @wait 700
    | Sul muro dell'ufficio, dentro una cornice, ci sono sei biglietti forati. Una stella ciascuno. Li hanno letti in tanti, e tre ponti sono ancora in piedi. Rifatti.
    @arriva tino 28 13.4 left ; walk tino 23.4 13.4 70
    tino r| Emma! Papà ha detto che posso restare fino a domenica! E il Generale ha fatto i pulcini!
    emma s| Il Generale? Ma se è... Ma quanti?
    tino n| Undici. Sono tutti colonnelli.
    | Emma ride. Poi tira fuori la pinza dalla tasca, per abitudine, e la fa scattare nell'aria.
    @sfx ok ; wait 600
    emma f| Biglietto, prego.`);
  const r = await C.choose('Il bambino fruga nelle tasche. Non ha un biglietto. Non l\'ha mai avuto.', ['«I bauli non pagano.»', 'Forargli la mentina', 'Scrivergliene uno']);
  await D(C, [`tino r| Non sono un baule!\nemma n| Vuoi che lo scriva nel verbale?`, `| Clic. Una mentina con una stella in mezzo.\ntino s| Adesso ci fischia dentro il vento!\n| È vero. Fa la stessa nota dell'Ostinata, molto più piccola.`, `| Su un foglietto, in bella calligrafia. «Tino. Da: qui. A: dove vuole.» E in mezzo, una stella.\ntino n| E ci arrivo?\nemma n| Va bene. Ci arrivi.`][r]);
  C.music('titolo'); await C.wait(700); await C.fade(1, 2400); chiudi('nord', carbone() >= 3); set('finita'); S.obj = ''; C.save();
  await C.card('L\'ultimo treno per il Nord', carbone() >= 3 ? 'Fine. E nessuno ha avuto freddo' : 'Fine', 4600); C.theEnd();
}

// ================================================================ Conversazioni facoltative ai cristalli
CHATS.push(
  { id: 'nCarbone', storia: 'nord', t: 'Gino', who: ['berta'], bond: 'coincidenza', if: () => F('b_berta'), txt: `emma n| Perché dà un nome al carbone?
berta n| Lavora per me tutta la notte.
emma n| Ma poi lo brucia.
berta n| Appunto. Almeno il nome.` },
  { id: 'nMira', storia: 'nord', t: 'Tirare di sponda', who: ['duilio'], bond: 'capolinea', if: () => F('b_duilio'), txt: `emma n| Perché mira sempre al muro?
duilio n| Così devo pensarci. Se miro dritto, il dito fa da solo.
emma n| E il muro?
duilio f| Il muro non zoppica.` },
  { id: 'nForchette', storia: 'nord', t: 'La quarta forchetta', who: ['isabo'], bond: 'primaclasse', if: () => F('fuori'), txt: `emma n| A cosa serve la quarta forchetta?
isabo n| A far capire a qualcuno che è seduto al posto sbagliato.
emma n| E la quinta?
isabo f| Quella è per il dolce. Ce n'è sempre una per il dolce, se si ha pazienza.` },
  { id: 'nMuri', storia: 'nord', t: 'Turni di guardia', who: ['duilio', 'berta'], bond: 'cambioguardia', if: () => F('fuga'), txt: `duilio n| Signora Berta, lei non ha paura?
berta n| Sì.
duilio s| Non si vede.
berta n| Ho la schiena larga. La paura sta dietro.` },
  { id: 'nBallo', storia: 'nord', t: 'Il baciamano', who: ['isabo', 'duilio'], bond: 'corrispondenza', if: () => F('fuori'), txt: `isabo n| No, non così. La mano non si tira. Si aspetta.
duilio n| E se non arriva?
isabo n| Allora si resta lì, con dignità, e si finge di guardarsi le scarpe.
duilio n| Quello lo so fare.` },
  { id: 'nFreddo', storia: 'nord', t: 'Acqua calda', who: ['berta', 'isabo'], bond: 'caldofreddo', if: () => F('fuga'), txt: `berta n| Quindici anni con i secchi d'acqua calda?
isabo n| Tre piani. Due volte al giorno.
berta n| Io trenta con il carbone.
| Si guardano le mani. Si danno la mano. Nessuna delle due la stringe piano.` },
);
