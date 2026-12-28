// Una parola l'una: dialoghi, colloqui e finali. ATTENZIONE: contiene tutta la trama di questa storia, e viene dopo la storia principale.
// Goran torna a Varco Grigio a montare le porte. Fermi nella storia principale: ventisei case, quattro porte per casa, ventisei famiglie sotto le lapidi; la notte della Compagnia del Martello era una festa; suo fratello gli aveva chiesto se avesse mangiato, e lui aveva risposto «dopo» (story2.js, story5.js, occhi.js). Undici anni allora, dodici adesso.
// Ogni giorno ha una borsa di parole (spende.js). Com'è andato ogni colloquio sta in S.flags.dettoGf (0-2).
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { spende } from '../spende.js';

export const PALCHI43 = {};
const palco = (C, id) => PALCHI43[id](C);
export const NOMI43 = { goranGf: 'Goran', nelaGf: 'Nela', bastGf: 'Bastiano', gesuGf: 'Gesualda', bollaGf: 'Bolla', ullaGf: 'Ulla' };
export const BORSE = [11, 11, 7];
export const giornoGf = () => S.flags.giornoGf || 0, dettoGf = k => S.flags.dettoGf?.[k], borsaGf = () => S.flags.borsaGf ?? BORSE[giornoGf()];
export const contoGf = () => Object.values(S.flags.dettoGf || {}).reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------- I colloqui
export const COLLOQUI = [
  { nelaA: { chi: 'nelaGf', n: 'La ragazza', prima: `| Quindici anni, forse sedici. Un fagotto, due trecce, un pezzetto di ferro legato al collo con lo spago. Parla come cade la grandine.
      nelaGf f| Buongiorno! Lei è il fabbro! Si vede dalle braccia. Io sono Nela, ho camminato nove giorni, uno ho sbagliato strada quindi otto. Mi insegna a fare una spada?
      @wait 400
      nelaGf n| Una piccola.`, dice: 'Vuole una spada. E vuole restare.', pensa: 'Niente spade. Non ne faccio più. Resta, se vuoi. Tieni fermo il ferro e ascolta: lo dice lui, quando basta.',
      sensi: [{ p: ['resta', 'ascolta'], v: 2, r: `| La grandine si ferma. Lei posa il fagotto, si siede sul ceppo e ascolta davvero. Il ferro si raffredda. Fa *tic*.\nnelaGf s| Ha detto «tic».\n| Goran le dà le tenaglie. È il discorso di assunzione più lungo che abbia mai fatto.` }, { p: ['tieni', 'ferro'], v: 2, r: `| Lei lo prende con tutte e due le mani. È dalla parte giusta, quella fredda: non gliel'ha detto nessuno.\nnelaGf f| Così? E adesso? E quanto? E perché?\n| Lui batte. È difficile fare domande, sopra un martello.` }, { p: ['resta'], v: 1, r: `nelaGf f| Resto! Dove? Per quanto? E la spada?\n| Lui indica il ceppo. Lei si siede. La domanda della spada resta in piedi.` }, { p: ['niente', 'spade'], v: 1, r: `nelaGf n| Va bene. Allora qualcos'altro. Non sono difficile.\n| Si siede sul ceppo senza che nessuno gliel'abbia offerto.` }] , no: `nelaGf n| Dopo quando? Dopo pranzo? Dopo l'inverno?\n| Lui batte. Lei si siede sul ceppo ad aspettare «dopo». Ha portato un panino.` },
    bastA: { chi: 'bastGf', n: 'L\'uomo col carro', prima: `| Un uomo, un carro, una suocera seduta su un baule. Sono fermi davanti a uno stipite senza casa. L'uomo ha il cappello in mano da un po'.
      bastGf n| Ci hanno detto che qui si può ricominciare. Io sono Bastiano. Lei è la madre di mia moglie. Mia moglie arriva con i piccoli, appena c'è un tetto.
      bastGf t| Questa, però... si sente che era di qualcuno.`, dice: 'Vuole sapere se può entrare. La casa era dei Morra.', pensa: 'Era dei Morra. Cinque persone. La domenica cantavano, male. Entrate pure. Cantate anche voi, che la casa non si spaventa.',
      sensi: [{ p: ['entrate', 'cantate'], v: 2, r: `| Bastiano guarda la soglia, la suocera, il fabbro.\nbastGf n| Come?\nullaGf n| Ha detto «cantate», scemo. Tirami su.\n| La vecchia mette un piede oltre lo stipite e attacca una cosa di quando era giovane. È stonatissima. Goran abbassa la testa. Anche loro erano stonatissimi.` }, { p: ['cantavano', 'male'], v: 2, r: `ullaGf f| Allora siamo parenti.\n| Entra per prima, cantando. Goran, che stava andando via, resta fino alla fine della canzone. Ha nove strofe.` }, { p: ['entrate'], v: 1, r: `| Entrano. In punta di piedi, come si entra in una chiesa o nel sonno di qualcuno. La sera parlano sottovoce.` }, { p: ['morra'], v: 1, r: `| Bastiano va a cercare quel nome fra le lapidi. Lo trova. Ci sta un po', con il cappello in mano. Poi mette il carro due case più in là.` }], no: `bastGf n| Dopo. Certo. Ci mancherebbe.\n| Dormono nel carro. Nella notte si sente la suocera che dice quello che pensa dei fabbri.` },
    gesuA: { chi: 'gesuGf', n: 'La capomastra', prima: `| Una donna larga con un metro di legno infilato nella cintura come una spada. Sta segnando gli stipiti con il gesso. Una croce a testa.
      gesuGf d| Gesualda. Muri, tetti, scale. Mi manda la Rocca. Butto giù questi moncherini e domani tiriamo su case nuove, dritte, tutte uguali.
      gesuGf n| Non mi dica che è affezionato alle macerie.`, dice: 'Vuole abbattere gli stipiti rimasti in piedi. Ventisei.', pensa: 'Le pietre prendile tutte. Gli stipiti restano. Sono dritti: li ho misurati io, e una porta sa dove stava.',
      sensi: [{ p: ['stipiti', 'restano'], v: 2, r: `| Lei tira fuori il metro, misura il primo e fischia. Misura il secondo.\ngesuGf s| A filo. Dopo un incendio. Chi li ha messi?\n| Lui guarda altrove, in modo rumorosissimo.\ngesuGf f| Va bene. Costruisco *intorno*.\n| Con la manica cancella ventisei croci.` }, { p: ['li', 'misurati', 'io'], v: 2, r: `gesuGf s| Lei?\n| Appoggia il metro. Non c'è niente da correggere, e per una capomastra è un'offesa e un regalo.\ngesuGf n| Allora li tengo. Ma i tetti li faccio come dico io.` }, { p: ['stipiti'], v: 1, r: `gesuGf n| Gli stipiti cosa? Li tolgo? Li tengo?\n| Nel dubbio ne tira giù solo tre. Si scusa col terzo, perché era dritto.` }, { p: ['prendile'], v: 1, r: `gesuGf n| Le pietre? Volentieri.\n| Prende le pietre. Anche quelle sotto gli stipiti. A sera quattro dormono per terra.` }], no: `gesuGf n| «Dopo» costa due giornate, mastro Ferro.\n| Ne butta giù cinque prima del tramonto. Fanno un rumore breve. Lui li conta senza voltarsi.` } },
  { nelaB: { chi: 'nelaGf', n: 'Il primo cardine', prima: `| Nela ha fatto un cardine. Il primo. Ci ha messo la notte, due dita bruciate e, per la prima volta, il silenzio.
      nelaGf t| È storto.
      | Lo è. Di un pelo.
      nelaGf a| È *storto*! Lo butto nel pozzo. Lo butto nel pozzo e poi mi butto... no, è freddo. Butto solo lui.`, dice: 'Sta per buttare il suo primo cardine.', pensa: 'È storto. Anche il mio primo era storto. Tienilo in tasca. Fra dieci anni ti dirà quanta strada hai fatto.',
      sensi: [{ p: ['anche', 'mio'], v: 2, r: `| Lei si ferma con il braccio indietro.\nnelaGf s| Anche il *suo*?\n| Lui stacca dalla parete l'ultimo cardine in fondo, dietro tutti gli altri. È orribile. Lo appende accanto al suo.\nnelaGf r| È peggio! È molto peggio!\n| Ride per dieci minuti. Goran batte, e il ritmo, a chi lo conosce, sembra quasi una risata.` }, { p: ['tienilo'], v: 2, r: `nelaGf n| Per ricordo?\n| Lui ci pensa, e fa di no. Indica avanti, verso la strada. Lontano.\nnelaGf s| Per... quando sarò brava?\n| Lei se lo mette in tasca. Per tutto il giorno, ogni tanto, controlla che ci sia ancora.` }, { p: ['storto'], v: 1, r: `nelaGf t| Lo so, che è storto. Gliel'ho detto io.\n| *Plof*, fa il pozzo. Un'ora dopo lei è di nuovo al ferro. Lui la notte ripesca il cardine con un gancio, e non lo dice.` }], no: `| *Plof*, fa il pozzo.\nnelaGf t| Dopo cosa? Dopo l'ho buttato.` },
    ullaB: { chi: 'ullaGf', n: 'La suocera', prima: `| La casa ha quattro muri e un tetto. Al posto della porta c'è un lenzuolo. La vecchia ci sta seduta davanti con un mattarello.
      ullaGf n| Io là dentro senza porta non dormo. L'ultima volta che ho dormito senza porta mi sono svegliata senza paese.
      ullaGf n| Quando arriva?`, dice: 'Ha paura di dormire senza una porta. La porta sarà pronta domani.', pensa: 'La porta è pronta domani. Stanotte sulla soglia mi siedo io. Sono largo uguale.',
      sensi: [{ p: ['siedo', 'io'], v: 2, r: `| La vecchia lo misura. In alto, in largo. Poi gli mette in mano il mattarello.\nullaGf n| Chiude bene?\n| Quella notte sulla soglia non passa neanche il vento. All'alba qualcuno gli ha messo una coperta sulle spalle, e si sente russare in due stanze.` }, { p: ['largo', 'uguale'], v: 2, r: `| Ulla ride senza denti e senza ritegno.\nullaGf r| Più della porta, sei largo!\n| Dorme benissimo. Il fabbro, seduto di traverso sulla soglia, un po' meno: lei russa in tre tempi.` }, { p: ['domani'], v: 1, r: `ullaGf n| E stanotte?\n| La domanda resta lì, sul lenzuolo. Lei passa la notte sveglia. Lui dalla fucina vede la candela, e non dorme neanche lui.` }], no: `ullaGf a| Dopo! Dopo! A una certa età il dopo è un lusso.\n| Torna a dormire sul carro. Che non ha porte, ma almeno ha le ruote.` },
    bollaB: { chi: 'bollaGf', n: 'L\'esattore', prima: `| Un ometto con un registro più grande di lui conta le case a voce alta, saltando le pozzanghere.
      bollaGf f| Tranquillo Bolla, Ufficio Esazioni. Il collega che c'era prima è... in convalescenza. Dunque! Tassa sulle porte. Vedo qui centoquattro porte in progetto. Fanno mille e quaranta corone, *per ora*.
      | Dietro di lui, sotto un telo, qualcosa di grosso ticchetta.`, dice: 'Vuole la tassa su centoquattro porte. Nessuna è ancora montata.', pensa: 'Nessuna è montata. Una porta non montata è un\'asse. Sulle assi non c\'è tassa, scritto da voi.',
      sensi: [{ p: ['assi', 'tassa'], v: 2, r: `| Bolla apre la bocca. La chiude. Sfoglia il registro in avanti, poi all'indietro, poi di lato.\nbollaGf s| Articolo nove... «il legname non in opera»... è *vero*. È terribile. È vero!\n| Se ne va camminando piano, come uno a cui hanno spostato i mobili.\nbollaGf d| Ma appena ne montate una, io torno!` }, { p: ['asse'], v: 2, r: `bollaGf n| Un'asse. Mi sta dicendo che centoquattro porte sono... assi.\n| Goran ne appoggia una in terra. Ci sale sopra. È un'asse.\nbollaGf a| Quando la monta torno!` }, { p: ['montata'], v: 1, r: `bollaGf f| Ah, ma si monterà! Io ho pazienza. Ce l'ho qui, in tre copie.\n| Si siede su una pietra e aspetta. Ha anche l'ombrello.` }, { p: ['nessuna'], v: 1, r: `bollaGf n| Nessuna? Vedo. Allora metto un acconto.\n| Pignora un secchio.` }], no: `bollaGf f| «Dopo» è un impegno a pagare! Metto a verbale.\n| Pignora il secchio, la corda del secchio e, dopo una breve lotta, non pignora la suocera.` } },
  { nelaC: { chi: 'nelaGf', n: 'La diciannove', prima: `| La prima porta va alla diciannove. È lo stipite più dritto di tutti. Goran la alza da solo, Nela infila il perno. Lui la appoggia dalla parte della strada.
      nelaGf n| No, va al contrario. Si apre verso dentro. Sennò sveglia il cane.
      @wait 700
      | A Varco Grigio non ci sono cani. Non ce ne sono più da dodici anni.
      | Il pezzetto di ferro le è uscito dalla camicia. Gira sullo spago. È un cardine. Grande come un'unghia. Goran ne ha fatto uno solo, così piccolo, in tutta la vita. Era per una bambina che voleva una porta per il topo.`, dice: 'Quel cardine. E il cane. Lei non sa che lui ha capito.', pensa: 'Quello l\'ho fatto io, per la porta del topo. Tu sei la piccola della diciannove. Sei viva.',
      sensi: [{ p: ['porta', 'topo'], v: 2, r: `| Lei guarda il cardine, come se glielo avessero appena messo in mano.\nnelaGf s| ...Si chiamava Onorevole.\n| Era il topo.` }, { p: ['sei', 'viva'], v: 2, r: `| Lei che ha sempre una risposta non ce l'ha. Fa di sì. Lo fa molte volte.` }, { p: ['fatto', 'io'], v: 1, r: `nelaGf s| Questo? No, questo ce l'ho da sempre. Da prima di...\n| Si ferma da sola. Lo rigira fra le dita. Guarda le mani di lui. Poi lo stipite.\nnelaGf t| Ah.` }, { p: ['diciannove'], v: 1, r: `nelaGf t| È scritto sulla pietra laggiù. Quattro nomi. L'ultimo è il mio.` }], no: `| Lui non dice niente. Però gli cade il martello. In dodici anni non gli era mai caduto.\nnelaGf t| ...Volevo dirglielo il primo giorno. Poi ho chiesto una spada. Mi è venuta fuori quella.` } },
];
// Le sere: un colloquio in più, con quello che resta nella borsa
export const SERE = [
  { id: 'seraA', n: 'La prima sera', dice: 'Nela chiede: «Perché solo porte?»', pensa: 'Una spada serve a chi esce. Una porta serve a chi torna. Io, una sera, non sono tornato a cena.',
    sensi: [{ p: ['serve', 'torna'], v: 2, r: `| Nela ci pensa per la durata di un ferro intero, dal rosso al nero.\nnelaGf t| E se uno torna e non c'è più nessuno?\n| Lui le passa il pane. È una risposta anche quella. Costa meno.` }, { p: ['cena'], v: 2, r: `| Una parola sola. Lei la guarda come si guarda una porta socchiusa, e non spinge.\nnelaGf n| La zuppa è pronta. Così, per dire.` }, { p: ['porta'], v: 1, r: `nelaGf n| Sì, le porte. Ma *perché*?\n| Lui ha finito. Lei no, ma si vede che ci sta provando.` }], no: `nelaGf n| Lei dice sempre «dopo». Ci ha fatto caso?\n| Ci ha fatto caso.` },
  { id: 'seraB', n: 'La seconda sera', dice: 'Lui pulisce le lapidi, tutte le sere. Nela chiede: «Perché alla diciannove ci sta di più?»', pensa: 'Aveva quattro anni, la più piccola. Voleva fare il fabbro. Le tenevo da parte i chiodi storti.',
    sensi: [{ p: ['voleva', 'fabbro'], v: 2, r: `| Nela si volta dall'altra parte. Ci mette un po'.\nnelaGf t| E... era brava?\n| Goran tira fuori dal grembiule un chiodo storto. Lo raddrizza con due dita. Glielo dà.\n| Lei quella notte non dice più niente. Lui si preoccupa.` }, { p: ['quattro', 'anni'], v: 2, r: `| Lei conta qualcosa sulle dita, sotto il mantello, dove crede che lui non la veda. Arriva a sedici. Ricomincia.` }, { p: ['chiodi'], v: 1, r: `nelaGf s| Chiodi?\n| La mano le va al collo, allo spago. Poi torna giù.` }, { p: ['piccola'], v: 1, r: `nelaGf n| Era piccola. Sì. L'ho letto sulla pietra.\n| Sulla pietra non c'è scritto.` }], no: `| Nela aspetta. Poi prende uno straccio e pulisce anche lei. Comincia dalla diciannove. Sa dov'è senza cercarla.` },
];
export const ULTIMA = { id: 'ultima', n: 'La frase più lunga', pensa: 'Mio fratello mi aveva chiesto se avevo mangiato. Ho detto dopo. Sono dodici anni che è dopo. Tu hai mangiato? Vieni. È pronto adesso.',
  sensi: [{ p: ['mangiato', 'adesso'], v: 2 }, { p: ['fratello', 'mangiato'], v: 2 }, { p: ['vieni'], v: 1 }, { p: ['mangiato'], v: 1 }, { p: ['adesso'], v: 1 }] };
const parla = async (C, k, q, borsa) => { const r = await spende({ titolo: q.n, dice: q.dice, borsa, pensa: q.pensa, sensi: q.sensi }); (S.flags.dettoGf ||= {})[k] = r.v; await D(C, `goranGf n| ${r.detto}`); return r; };
export const colloquio = k => async C => {
  const q = COLLOQUI[giornoGf()][k]; await D(C, q.prima); const r = await parla(C, k, q, borsaGf()); S.flags.borsaGf = borsaGf() - r.spese; const e = C.W.ents.find(e => e.look === q.chi && e.segno); if (e) e.segno = null; await D(C, r.senso?.r || q.no);
};
const sera = async (C, n) => { const q = SERE[n], r = await parla(C, q.id, q, borsaGf()); await D(C, r.senso?.r || q.no); };

// ---------------------------------------------------------------- L'arrivo
export async function apertura(C) {
  await palco(C, 'arrivo'); C.music('varco'); await C.fade(0, 1200);
  await D(C, `| Goran Ferro parla poco. Non è superbia. È che una parola, una volta detta, resta lì, e lui è uno che poi ci sbatte contro.
    | L'ultima che ha detto a suo fratello era «dopo».
    | Era una sera di festa, a Varco Grigio. Ventisei case, le lanterne accese. Il fratello era passato dalla fucina: «Hai mangiato?» Quella sera arrivarono anche dei soldati.
    @wait 700
    | Dodici anni più tardi la guerra è finita, e lui torna. Ha un carro. Sul carro ci sono centoquattro porte.
    goranGf n| ...Buongiorno.
    | Lo dice alle lapidi. Loro non le conta, le parole. A loro ne dice ventisei, una per una, tutte le mattine.
    | Per i vivi se ne porta una borsa. Undici al giorno. Di solito gliene avanzano.`);
}
// ---------------------------------------------------------------- Le sere
async function primaSera(C) {
  await palco(C, 'fucina'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| La fucina ha un tetto nuovo, il fuoco acceso e una ragazza che non smette di fare domande.
    nelaGf n| Tutti quei cardini. Sono centoquattro. Li ho contati, e poi li ho ricontati cantando. Lei sa fare le spade più belle della Marca, me l'hanno detto in tre paesi. E fa le porte. Solo porte.`); await sera(C, 0);
  await D(C, `@wait 400 ; sfx crollo ; emote nelaGf !
    nelaGf s| Cos'era?
    | Fuori, al buio, qualcuno sta infilando dei cardini in un sacco. Fa un rumore terribile. Sono in tre, e litigano su chi deve fare piano.
    nelaGf a| I NOSTRI CARDINI!
    | Ha detto «nostri». Goran prende il martello.`); C.music('battaglia'); await C.battle('ferriGf'); C.music('ninna'); await C.fade(0, 500);
  await D(C, `| I ferrivecchi scappano senza sacco. Uno torna indietro a prendere una scarpa. Goran gliela porge.
    nelaGf f| Uno l'ho colpito io! Sul piede! Con le tenaglie! Ha visto? Lei ha visto?
    goranGf n| Visto.
    | Era fuori borsa. Quella gliel'ha regalata.
    nelaGf n| Attento al gradino, che poi inciampa.
    | Lui alza il piede. Il gradino c'è, sotto la neve. Non si vede. Non si vedeva neanche ieri.`);
}
async function secondaSera(C) {
  await palco(C, 'lapidi'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| Ogni sera Goran fa il giro con uno straccio. Toglie la neve dai nomi. Ventisei famiglie: un'ora buona, se non si parla. E non si parla.
    | Nela lo segue con la lanterna. Stasera si ferma prima di lui.`); await sera(C, 1);
  await D(C, `| Tornano indietro in fila. Lei davanti, con la luce. A un certo punto gira a sinistra, poi a destra, poi scavalca una cosa che non c'è.
    | Lì, una volta, c'era la vasca del bucato.`);
}
// ---------------------------------------------------------------- Il terzo giorno, tutto di seguito
async function terzo(C) {
  await palco(C, 'diciannove'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `nelaGf n| Mi ricordo poco. Le lanterne. Il cane che non smetteva. Poi davanti hanno cominciato a picchiare, e la porta teneva.
    nelaGf n| È arrivato un signore, da dietro. Grande. Meno di lei. Sapeva di cipolla. Ci passava un bambino alla volta, dalla finestra.
    goranGf s| ...
    | Suo fratello cucinava. Per la festa aveva affettato cipolle tutto il giorno.
    nelaGf n| Mia madre gli diceva di sbrigarsi. E lui: «Con calma. Quella tiene. L'ha fatta mio fratello.»
    @wait 900
    nelaGf t| Mi ha messo del pane in mano e mi ha detto «hai mangiato?». Poi è tornato dentro per gli altri. Era bravo a contare. Ha detto: ne manca uno.
    nelaGf t| Io ho corso. Avevo il pane, e ho corso.
    | Per dodici anni Goran ha pensato alle spade. Buone lame. Non aveva mai pensato alla porta.
    | Aveva tenuto.`);
  await D(C, `@sfx quake ; shake .6
    bollaGf f| UNA PORTA! MONTATA! IN OPERA!
    | Bolla arriva di corsa, con il registro aperto. Dietro di lui, il telo cade. Sotto c'è una macchina con due braccia, un timbro e nessuna gentilezza.
    bollaGf d| Riscossore, Modello Nove! Chi non paga, la porta la *perde*. Signorina, si sposti dallo stipite.
    nelaGf a| No.
    | È la prima volta che ne usa una sola.
    | Goran si mette accanto a lei. Fra tutti e due fanno, più o meno, una porta.`); C.music('boss'); await C.battle('riscoGf'); C.music('speranza'); await C.fade(0, 600);
  await D(C, `| Il Riscossore si siede in mezzo alla strada e timbra la neve. «PAGATO», dice la neve. «PAGATO. PAGATO.»
    bollaGf s| È... è una ricevuta valida.
    ullaGf n| Bene. Ne faccia centoquattro.
    | Bolla ci pensa. È un uomo che crede nei timbri. Si siede anche lui, e aspetta che la macchina finisca.`);
  await palco(C, 'soglia'); C.music('ninna'); await C.fade(0, 900);
  const borsa = 4 + contoGf(); await D(C, `| Sera. La porta della diciannove è chiusa. Poi aperta. Poi chiusa. Nela la prova da un'ora. Verso dentro.
    nelaGf n| Vado via domani, credo. Ho visto quello che volevo vedere. La spada era una scusa, l'avrà capito.
    nelaGf t| Però non so come si va via. L'altra volta ho corso.
    | Goran mette la mano nella borsa delle parole. ${borsa > 14 ? 'È strano. In questi giorni ne ha spese più che in dodici anni, e ce ne sono ancora un mucchio.' : 'Non ce ne sono tante. Quelle non dette pesano di più, e occupano posto.'}`);
  const r = await parla(C, 'ultima', { ...ULTIMA, dice: 'È quella che non ha detto quella sera. Stavolta c\'è qualcuno sulla soglia.' }, borsa); S.flags.lungaGf = r.spese; await finale(C, r);
}
// ---------------------------------------------------------------- I finali
export const versoGf = () => { const u = dettoGf('ultima') || 0, t = contoGf() - u; return u === 2 && t >= 12 ? 3 : u && t >= 5 ? 2 : 1; };
const FINI = () => ({
  1: [['strada', `${dettoGf('ultima') ? `| Nela aspetta il resto. Lui lo cerca. In tre giorni le ha lasciato capire così poco che adesso una frase sola non sa dove appoggiarsi.
    nelaGf n| Non si sforzi. Un pezzo l'ho capito.
    | Lo dice con gentilezza. È quello il guaio.` : `nelaGf n| ...Va bene. Dopo. Me l'aspettavo.
    | Non è arrabbiata. È quello il guaio.`}
    | Parte all'alba, con il fagotto, dal lato giusto della strada. Sul ceppo lascia il suo cardine storto. Goran lo appende in fila con gli altri, in fondo, dopo l'ultimo.
    @wait 500
    | Poi va alla diciannove e apre la porta. La lascia così. D'inverno entra la neve. Bastiano glielo fa notare due volte, e la seconda capisce, e ci mette davanti una lanterna.
    | A Natale, sotto la lanterna, c'è un fagotto. Due trecce. Una fetta di pane già morsa.
    nelaGf f| Era aperto.
    goranGf n| Sempre.`]],
  2: [['lapidi2', `| Nela non parte domani. E nemmeno dopodomani: c'è da montare la seconda porta, e la terza, e la ventesima.
    | Una mattina lui le mette in mano uno scalpello, davanti alla pietra della diciannove. Quattro nomi. L'ultimo è breve.
    nelaGf t| Si può togliere?
    goranGf n| Tu.
    | Ci mette tutto il giorno. Il ferro sulla pietra fa *tic*, e lei si ferma quando lo sente dire. A sera, al posto del nome, c'è un quadrato liscio.
    nelaGf n| È storto.
    goranGf f| Di un pelo.`]],
  3: [['tavola', `| Una tavola lunga, in mezzo alla strada. È fatta di porte: diciotto, posate sui cavalletti. Bolla non sa se tassarle. Gli hanno dato un cucchiaio.
    | È la prima festa a Varco Grigio da dodici anni. Ulla canta. Tre persone le chiedono di smettere, e le altre venti cantano con lei, così non si sente.
    bastGf f| Mastro Ferro! Dica due parole!
    | Tutti ridono. Poi smettono, perché lui si è alzato.
    goranGf n| Mio fratello ha fatto uscire una bambina da una finestra. La porta ha tenuto perché lui potesse contare. Io credevo di avergli dato soltanto delle spade.
    @wait 600
    goranGf t| Mangiate. Che si raffredda.
    | Ventisei parole. Una per casa. Nela le ha contate, e le scrive con il gesso sulla porta della diciannove, sul lato di dentro.
    | Le altre quattro erano per i vivi.`], ['soglia2', `| Più tardi, quando le lanterne sono basse, Goran porta un piatto fino alle lapidi. Ha le cipolle. Tante.
    | Si siede. Non dice niente per un bel pezzo. Con lui non è mai servito.
    goranGf n| Sì.
    goranGf c| Ho mangiato.`]],
});
async function finale(C, r) {
  const f = versoGf(); if (f > 1) await D(C, `${r.spese > 12 ? `| È la frase più lunga che abbia mai detto. Alla fine ha il fiato corto, come dopo una giornata di forgia.` : `| Non è tutta. Ma il pezzo che manca si vede benissimo, come uno stipite senza casa.`}
    | Nela guarda la strada. Poi guarda la zuppa. Poi si mette a piangere e a mangiare insieme, che è difficile, e a lei riesce benissimo.
    nelaGf t| Ci ha messo le cipolle.`);
  C.music(f === 1 ? 'triste' : 'speranza'); for (const [q, t] of FINI()[f]) { await palco(C, q); await C.fade(0, 1000); await D(C, t); } await C.fade(1, 1200);
  chiudi('fabbro', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('fabbro').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const passi = [primaSera, secondaSera, terzo];
export const OBIETTIVI43 = ['Parla con chi è arrivato, poi torna alla fucina', 'Parla con chi ti cerca, poi torna alla fucina', 'Monta la prima porta, alla diciannove'];

// ---------------------------------------------------------------- Chi c'è in paese, quando non si spendono parole
const due = (a, b) => C => D(C, (S.met[a.slice(0, 40)] = (S.met[a.slice(0, 40)] ?? -1) + 1) ? b : a);
const POI = {
  nelaA: due(`nelaGf n| Il ferro ha fatto «tic» quattro volte. Una volta «toc». Che vuol dire «toc»?`, `nelaGf n| L'ho capito da sola. «Toc» era il mio stivale.`),
  bastA: due(`bastGf n| Mia suocera dice che lei somiglia a suo marito. Era un complimento, credo. Lui era una quercia. Cioè: faceva il boscaiolo.`, `bastGf n| No, no. Proprio una quercia, dice.`),
  gesuA: due(`gesuGf n| Il primo tetto domani è su. Ho detto domani, non «dopo».`, `gesuGf n| Se ha bisogno di me, sono quella che urla sul tetto.`),
  nelaB: due(`nelaGf n| Oggi ne faccio altri tre. Uno dritto. Gli altri due per compagnia.`, `nelaGf n| Se tengo la lingua fuori viene meglio. È scientifico.`),
  ullaB: due(`ullaGf n| Bastiano è un bravo ragazzo. Non glielo dica.`, `ullaGf n| Il marito di mia figlia russa, l'esattore ticchetta, la ragazza parla nel sonno. E poi dicono la campagna.`),
  bollaB: due(`| Bolla sta contando gli alberi. Così, per portarsi avanti.`, `bollaGf n| Lei non mi vede. Sono in pausa.`),
};
const ALTRI = [
  { ullaGf: due(`ullaGf n| Baule comodo. Dentro c'è mio marito. In fotografia, stia tranquillo.`, `ullaGf n| Lei è di poche parole. Benissimo. Le mie bastano per due.`) }, { gesuGf: due(`gesuGf f| Uno su, e ha retto la notte. Gliel'ho chiesto stamattina, bussando: ha retto.`, `gesuGf n| La porta quando la porta? Mi è uscita così.`), bastGf: due(`bastGf n| Ho piantato le rape. Sotto la neve. Mia suocera ha detto che sono un ottimista, ma con un'altra parola.`, `bastGf n| Le rape stanno bene. Cioè, non si lamentano.`) },
  { gesuGf: due(`gesuGf n| La diciannove è l'unica che non ho toccato. Era già pronta. Aspettava solo lei.`, `gesuGf n| Su. Prima che faccia buio.`), ullaGf: due(`ullaGf n| La ragazza stanotte è uscita con la lanterna. È andata alla diciannove, ha aperto una porta che non c'è, ed è entrata. Poi si è seduta per terra.`, `ullaGf n| Io alla mia età vedo poco. Però vedo bene.`), bastGf: due(`bastGf f| Mia moglie arriva domenica! Con i piccoli! Uno sa già dire «porta».`, `bastGf n| L'altro dice «no». Diventerà esattore.`) },
];
export const GENTE43 = n => [...Object.entries(COLLOQUI[n]).filter(([k]) => k !== 'nelaC').map(([k, q]) => [q.chi, k, C => (dettoGf(k) === undefined ? colloquio(k) : POI[k])(C)]), ...Object.entries(ALTRI[n]).map(([c, t]) => [c, null, t])];
