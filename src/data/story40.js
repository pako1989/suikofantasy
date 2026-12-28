// Guado Secco: dialoghi, carte e finali. ATTENZIONE: contiene tutta la trama di questa storia, e viene dopo la storia principale.
// La battaglia che Corvo racconta nel capitolo 4 (story4.js): trecento per parte, due guadi diversi, tre ore, tutti a casa, e in taverna lo chiamano incapace. Qui la battaglia non avviene mai, comunque si giochi.
// Il nome che aveva da bambino non si dice, nemmeno qui. Le carte si falsano girando i cartelli (bivi.js). Come è andata ogni notte sta in S.flags.marceMp: 0 si incontrano, 1 passano dal paese, 2 si perdono.
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { bivi } from '../bivi.js';

export const PALCHI40 = {};
const palco = (C, id) => PALCHI40[id](C);
export const NOMI40 = { corvoMp: 'Corvo', wandaMp: 'Wanda', palmiraMp: 'Palmira', ardiMp: 'Capitano Ardizzone', krenMp: 'Capitano Krenn', zelMp: 'Zelmann', fanteVMp: 'Soldato di Valmora', fanteKMp: 'Soldato di Kharsa' };
export const notteMp = () => S.flags.notteMp || 0, marcia = n => S.flags.marceMp?.[n], vistoMp = k => !!S.flags.vistiMp?.[k];
const segna = r => { (S.flags.marceMp ||= []).push(r.incontro ? 0 : r.paese.length ? 1 : 2); return S.flags.marceMp.at(-1); };

// ---------------------------------------------------------------- Le carte. Senza toccare niente, le due colonne si incontrano sempre
const V = (x, y, n, t, su) => ({ x, y, n, t, su });
export const CARTE40 = [
  { titolo: 'La prima carta', dice: 'Due pattuglie, dieci uomini per parte. Tocca un cartello per girarlo: non devono incontrarsi, e non devono svegliare Sant\'Orsola.', max: 1, passi: 5, male: ['orsola'],
    nodi: { v0: V(.2, 4), v1: V(2, 4), v2: V(3.8, 2.6), mulino: V(5, 5.6, 'Mulino', 'guado'), secco: V(5, 2.4, 'Guado Secco', 'guado', 1), k0: V(9.8, 4), k1: V(8, 4), k2: V(6.4, 3.4), orsola: V(7, .8, 'Sant\'Orsola', 'paese', 1) },
    vie: { v0: ['v1'], v1: ['v2'], v2: ['secco', 'mulino'], k0: ['k1'], k1: ['k2'], k2: ['secco', 'orsola'] }, gira: ['v2', 'k2'], a: { da: 'v0', n: 'Valmora' }, b: { da: 'k0', n: 'Kharsa' } },
  { titolo: 'La carta corretta', dice: 'Due convogli di farina. Qualcuno ha già messo mano ai cartelli. Al massimo due.', max: 2, passi: 6, male: ['orsola'],
    nodi: { v0: V(.2, 3.6), v1: V(1.6, 3.6), v2: V(3, 1.8), v3: V(3, 5), orsola: V(5, .6, 'Sant\'Orsola', 'paese', 1), mez: V(5, 3.3), palude: V(4.6, 6.4, 'Palude', 'guado'), cava: V(6.7, 6.2, 'Cava', 'guado'), k0: V(9.8, 2.6), k1: V(8.4, 2.6), k2: V(7, 1.4), k3: V(7, 4) },
    vie: { v0: ['v1'], v1: ['v3', 'v2'], v2: ['orsola', 'mez'], v3: ['mez', 'palude'], k0: ['k1'], k1: ['k3', 'k2'], k2: ['orsola', 'mez'], k3: ['mez', 'palude'], mez: ['palude', 'cava'], orsola: ['cava'] }, gira: ['v1', 'v2', 'v3', 'k1', 'k2', 'k3', 'mez'], a: { da: 'v0', n: 'Valmora' }, b: { da: 'k0', n: 'Kharsa' } },
  { titolo: 'La carta a due mani', dice: 'Trecento e trecento. Tre cartelli, non uno di più. Vigna Bassa non esiste, ma girarci intorno si può.', max: 3, passi: 7, male: ['orsola'],
    nodi: { v0: V(.2, 2.6), v1: V(1.6, 2.6), v2: V(3, 1.6), v3: V(2.6, 4.4), orsola: V(5, .6, 'Sant\'Orsola', 'paese', 1), mez: V(5, 3.2), mulino: V(3.2, 6.2, 'Mulino'), secco: V(5.6, 5.6, 'Guado Secco', 'guado'), k0: V(9.8, 2.2), k1: V(8.6, 2.2), k2: V(7.2, 1.4), k3: V(7, 4.5), vigna: V(9.1, 3.5, 'Vigna Bassa', 'finto'), asina: V(8.6, 6, 'Guado dell\'Asina', 'guado') },
    vie: { v0: ['v1'], v1: ['v2', 'v3'], v2: ['orsola', 'mez'], v3: ['mulino', 'mez'], k0: ['k1'], k1: ['k2', 'k3'], k2: ['orsola', 'vigna'], k3: ['mez', 'asina'], vigna: ['mez', 'asina'], mez: ['secco', 'mulino'], mulino: ['secco'], orsola: ['mez'] }, gira: ['v1', 'v2', 'v3', 'k1', 'k2', 'k3', 'vigna', 'mez'], a: { da: 'v0', n: 'Valmora' }, b: { da: 'k0', n: 'Kharsa' } },
];
const falsa = async n => segna(await bivi(CARTE40[n]));

// ---------------------------------------------------------------- Prima: due clienti
export async function apertura(C) {
  await palco(C, 'taverna'); C.music('villaggio'); await C.fade(0, 1400);
  await D(C, `| Qualche inverno fa. La taverna sta in mezzo a due eserciti e si chiama «Al Secco», perché il vino è finito a ottobre.
    | A un tavolo cena un capitano di Valmora. A quello dietro cena un capitano di Kharsa. Hanno tutti e due un mantello marrone sopra la divisa. Si danno le spalle e si lamentano della stessa zuppa.
    ardiMp a| Scotta.
    krenMp a| È fredda.
    palmiraMp n| È una sola pentola. Mettetevi d'accordo.
    | Dalla trave sopra il camino scende un uomo con un becco. Non fa rumore. Prima va al tavolo di Valmora.
    corvoMp n| Capitano. Le strade di Kharsa. Tre giorni di lavoro, dodici corone.
    ardiMp f| Magnifico! E sono sicure?
    corvoMp n| C'è scritto in fondo. «Fonte attendibile».
    ardiMp f| Ah, se è *scritto*.
    @wait 300
    | Poi fa due passi e va al tavolo di Kharsa.
    corvoMp n| Capitano. Le strade di Valmora. Tre giorni di lavoro, dodici corone.
    krenMp n| Tredici minuti di ritardo.
    corvoMp n| Quelli sono in omaggio. Ricevuta?
    krenMp n| In duplice copia.
    | Due carte, due ricevute, ventiquattro corone. Corvo risale sulla trave. Sotto, i due capitani aprono la loro carta nello stesso momento.
    palmiraMp n| Uno di questi giorni si girano.
    corvoMp n| Non succede. Per girarsi bisogna pensare che dietro ci sia qualcuno.`);
  await D(C, `| Fra tre giorni i due eserciti vogliono darsi battaglia a Guado Secco. Trecento uomini per parte. Lo sanno tutti, perfino la zuppa.
    | Corvo vende le mappe da due anni. Da ieri ha deciso di venderle sbagliate.
    palmiraMp n| E se se ne accorgono?
    corvoMp n| La gente legge una mappa come legge una lettera d'amore. Cerca quello che spera.
    palmiraMp s| E lei quante ne ha ricevute, di lettere d'amore?
    corvoMp c| Le ho consegnate.`);
}

// ---------------------------------------------------------------- Notte uno: le pattuglie
const ESITO1 = [`| All'alba due pattuglie sbucano dalla nebbia, una davanti all'altra. Si guardano. Si prendono a pugni per undici minuti, senza molta convinzione.
    corvoMp t| Tre nasi, un polso e un dente. Li ho contati dall'albero.
    corvoMp n| Il dente l'hanno cercato tutti insieme.`,
  `| All'alba una pattuglia entra a Sant'Orsola con gli stivali e la fame. Il paese si sveglia tutto insieme.
    corvoMp t| Quattro galline, una porta e una signora di ottant'anni che ha detto a un sergente tutto quello che pensava.
    corvoMp n| Il sergente non sta bene.`,
  `| All'alba una pattuglia è ferma davanti a un mulino e l'altra davanti a un guado. Si aspettano. Poi, visto che non viene nessuno, fanno colazione.
    corvoMp n| Venti uomini in marcia. Venti a casa. Un raffreddore.`];
async function notte1(C) {
  await palco(C, 'bivio'); C.music('sogno'); await C.fade(0, 900);
  await D(C, `| Neve. Un cartello con due frecce, in mezzo a niente.
    corvoMp n| Sulla carta basta una riga. Ma se uno arriva al bivio e il cartello dice il contrario, crede al cartello. Quindi si comincia da qui.
    | Tira fuori un foglio, una matita e una chiave inglese.`);
  await falsa(0);
  await D(C, `| Il cartello cigola. Adesso indica con molta sicurezza un posto dove non c'è niente.
    @sfx passo ; wait 500 ; sfx passo
    fanteVMp n| Scusi! Lei è di qui?
    corvoMp n| No.
    fanteKMp n| Neanche noi. Ci siamo persi. Tutti e due, ma separatamente.
    | Sono un soldato di Valmora e uno di Kharsa. Dividono una coperta. Nessuno dei due ha ancora guardato bene l'altro.
    fanteVMp s| Ma quella è una chiave inglese?
    fanteKMp s| E quello è un *becco*?
    corvoMp c| Peccato. Stavate così bene.`);
  await C.battle('persiMp');
  await D(C, `| I due si siedono nella neve, schiena contro schiena.
    fanteVMp t| Ma lei per chi lavora?
    corvoMp n| Per voi. La strada di casa è quella. Per lei. E quella, per lei.
    fanteKMp n| E sono giuste?
    corvoMp n| Stasera sì. Non ditelo in giro.`);
  await C.fade(1, 600); await palco(C, 'trave'); C.music('memoria'); await C.fade(0, 700); await D(C, ESITO1[marcia(0)] + `\n    palmiraMp n| E se le chiedono i soldi indietro?
    corvoMp n| Mi chiederanno una mappa più precisa. Funziona sempre così.
    | Ha ragione. Ne chiedono una ciascuno. A quella di Kharsa, però, qualcuno ha già aggiunto una cosa.`);
}

// ---------------------------------------------------------------- Notte due: la tenda delle carte
export const COSE40 = {
  lente: ['La lente è spessa come un fondo di bicchiere.', `| Una lente appoggiata su un libro. È spessa come il fondo di un bicchiere, e il manico è fasciato con una calza.\ncorvoMp n| Chi disegna qui vede fino alla punta del naso. Non oltre.`],
  tazza: ['Tè, due tazze. Una non l\'ha bevuta nessuno.', `| Due tazze di tè. Una è vuota. L'altra è piena fino all'orlo, e coperta con un piattino.\ncorvoMp n| Aspettava qualcuno? No. Il piattino è per tenerla calda.\ncorvoMp s| ...A chi?`],
  paesi: ['Un paese in più, su tutte le carte: Vigna Bassa.', `| Una pila di carte vecchie. Venti, trenta. Su ognuna, nello stesso punto, c'è un paesino disegnato con cura. Sei case, un pozzo, un fico. «Vigna Bassa». Accanto, in piccolo: «febbre».\ncorvoMp n| Io da Vigna Bassa ci sono passato. Non c'è una vigna. Non c'è nemmeno il basso.\ncorvoMp n| Un paese inventato con la febbre dentro. I soldati ci girano intorno.\ncorvoMp s| Qui c'è un collega.`],
};
export const NOTE40 = ['«Grazie. Rifaccio il ponte.»', '«Le effe sono informazione riservata.»', 'Non rispondere'];
const ESITO2 = [`| Al mattino due convogli di farina si incastrano uno dentro l'altro, in mezzo alla strada. Volano sacchi.
    corvoMp t| Dodici contusi. Sembravano fantasmi. Uno ha pianto, credendosi morto.`,
  `| Al mattino un convoglio attraversa Sant'Orsola e si porta via anche il forno. Il forno, non il pane.
    corvoMp t| Era di mattoni. Non so come abbiano fatto. Me lo chiederò a lungo.`,
  `| Al mattino un convoglio è fermo in una cava e l'altro in una palude. Sant'Orsola trova sei sacchi di farina lungo la strada e non fa domande.
    corvoMp n| Nessun ferito. Una mula offesa.`];
async function notte2(C) {
  await palco(C, 'tenda'); C.music('cella'); await C.fade(0, 700);
  await D(C, `| La mappa è sul tavolo. È la sua, quella di dodici corone. Qualcuno l'ha ricopiata, bella, con l'inchiostro buono. E l'ha cambiata.
    corvoMp a| Questa curva non è mia.
    | In fondo c'è scritto «Fonte attendibile». Sotto, con un'altra grafia, tonda e molto vicina al foglio:
    | «*Fonte stanca. Il ponte di sotto non regge i carri. E "affluente" ha due effe.*»
    corvoMp s| ...
    corvoMp n| Ne ha due.`);
  const r = await C.choose('Sotto c\'è ancora un po\' di spazio bianco.', NOTE40); S.flags.notaMp = r;
  await D(C, [`| Scrive piccolo, per farcelo stare: «Grazie. Rifaccio il ponte.»\ncorvoMp c| Non ringraziavo qualcuno per iscritto da... No. Da mai.`,
    `| Scrive: «Le effe sono informazione riservata.» Poi aggiunge un'effe, da sola, in un angolo.\ncorvoMp n| Così pareggiamo.`,
    `| Corvo guarda lo spazio bianco. Poi lo piega verso l'interno.\ncorvoMp n| Le spie non si scrivono. È la prima cosa che insegnano. Anche se non mi ha mai insegnato nessuno.`][r]);
  await falsa(1);
  await C.fade(1, 600); await palco(C, 'trave'); C.music('memoria'); await C.fade(0, 700);
  await D(C, ESITO2[marcia(1)] + `
    | Corvo mette le due mappe una sopra l'altra e le alza contro il fuoco. La sua. Quella dell'altra mano. Le righe si vedono in trasparenza.
    @music cella
    corvoMp n| Io sposto Valmora di una valle a destra.
    corvoMp n| Il mio collega sposta Kharsa di una valle a sinistra.
    corvoMp s| ...
    | Sulla carta di domani, le due righe si toccano. Non a Guado Secco: prima. In mezzo a Sant'Orsola.
    corvoMp t| Due errori. Uno sopra l'altro fanno una strada giusta.
    @sfx door ; wait 900
    | La porta della taverna si apre. Entra un uomo grigio con una borsa di penne rosse. Va alla lavagna, legge «zupa» e aggiunge una *p*.
    zelMp n| Buongiorno. Cerco due persone che disegnano male.`);
}

// ---------------------------------------------------------------- Notte tre: il mulino
async function notte3(C) {
  await palco(C, 'mulino'); C.music('lume'); await C.fade(0, 900);
  const nota = S.flags.notaMp;
  await D(C, `| Sul retro dell'ultima mappa c'era una macchia di farina. A tre valli da qui c'è un mulino solo.
    | Dentro, una donna di sessant'anni disegna con il naso appoggiato al foglio. Non alza la testa.
    wandaMp n| Se è il ponte di sotto, l'ho già tolto.
    corvoMp n| ...Affluente. Due effe.
    @wait 500
    | La penna si ferma.
    ${nota === 0 ? `wandaMp f| «Grazie. Rifaccio il ponte.» L'ho letta quattro volte. In trent'anni di carte non mi aveva mai ringraziato nessuno. Mi dicevano: «È asciutta?»` : nota === 1 ? `wandaMp r| L'effe da sola! Nell'angolo! Ho riso tanto che ho macchiato la Marca.\nwandaMp n| Adesso c'è un lago. Mi dispiace per chi ci abitava.` : `wandaMp n| Lei ha piegato il bordo del foglio. Io ci avevo lasciato dello spazio.\ncorvoMp t| L'ho visto.\nwandaMp n| Lo so. Si piega solo quello che si è visto.`}
    corvoMp n| Lei è la copista di Kharsa.
    wandaMp n| Wanda. E lei ha un naso importante.
    corvoMp n| È un becco.
    wandaMp n| Io da qui vedo una macchia educata. Si sieda. C'è il tè, è sotto il piattino.
    corvoMp s| Lo prepara per me?
    wandaMp n| Per chi legge. Non sapevo che faccia avesse. Non lo so neanche adesso.`);
  await D(C, `| Corvo mette le due mappe una sopra l'altra. Lei ci appoggia il naso. Ci mette un minuto intero.
    wandaMp t| Oh, no.
    corvoMp n| Partono fra un'ora.
    wandaMp n| Trent'anni che li allontano, un dito alla volta. E stavolta li mando io, uno in braccio all'altro.
    corvoMp n| Li mandiamo.
    | Lei toglie il cappuccio all'inchiostro. Lui prende la chiave inglese.
    wandaMp d| Lei sa dove sono i cartelli. Io so dove credono di essere loro. Una carta sola, a due mani.`);
  const m = await falsa(2);
  await D(C, `| Finiscono insieme. In fondo al foglio lui scrive «Fonte attendibile». Lei aggiunge una esse e una i.
    wandaMp f| «Fonti attendibili». Mi è sempre piaciuto il plurale.
    @music boss ; sfx door ; wait 600
    zelMp n| Anche a me.
    | Zelmann ha la neve sulle spalle e una penna rossa in ogni taschino. Da sotto il cappotto tira fuori un rotolo.
    zelMp n| Questa è la mappa esatta. L'ho misurata a piedi. Fra un'ora ce l'avranno tutti e due i capitani.
    corvoMp n| Se gliela dà, si trovano.
    zelMp n| Sì. Una battaglia con la mappa giusta dura un'ora. Con quella sbagliata si muore piano, nella neve, chiedendosi dov'è il paese.
    wandaMp s| ...Quale paese?
    zelMp a| *Questo*.
    | Batte il dito su sei case, un pozzo e un fico.`);
  await C.battle('zelmannMp');
  await vigna(C);
  await C.fade(1, 900); await guado(C, m); await finale(C);
}
export const VERITA = ['«Quella carta l\'ho disegnata io.»', 'Lasciare che risponda Wanda', '«Le mappe sbagliano da sole.»'];
async function vigna(C) {
  await palco(C, 'mulinoDopo'); C.music('triste'); await C.fade(0, 700);
  await D(C, `| Le penne rosse sono sparse sul pavimento. Zelmann è seduto in mezzo, e non le raccoglie.
    zelMp t| Tre inverni fa. Eravamo in quattro, con la bufera. Sulla carta c'era scritto Vigna Bassa. Sei case. Io ho detto: andiamo lì, che ci si scalda.
    zelMp t| Siamo tornati in due.
    @wait 700
    | Nel mulino si sente solo l'acqua, sotto il ghiaccio.
    zelMp n| Non c'era niente. Neanche un muro. Ho pensato di avere letto male. Ho ricontrollato per tre anni.
    | Wanda ha smesso di respirare. Corvo lo sente perché ha contato fino a nove.
    zelMp n| Chi è stato?`);
  const r = await C.choose('Zelmann guarda tutti e due.', VERITA); S.flags.veroMp = r;
  await D(C, [`corvoMp n| Quella carta l'ho disegnata io.
      | Non è vero. Wanda si volta verso la macchia educata che le sta accanto.
      wandaMp a| Ma se non sa neanche scrivere *affluente*!
      wandaMp t| Il fico è mio. Le case sono mie. Ci sono nata, lì, prima che ci passassero due eserciti. L'hanno tolta dalle carte perché non c'era più. Io ce la rimettevo.
      zelMp t| Era un posto vero.
      wandaMp t| Era un posto vero. Ho scritto «febbre» perché ci girassero intorno. Non ho mai pensato che qualcuno potesse averne bisogno.`,
    `| Corvo sta zitto. Conta ancora. A dodici, Wanda parla.
      wandaMp t| Io. Il fico, il pozzo, le sei case. Ci sono nata. Ci sono passati due eserciti, e il mese dopo l'hanno tolta dalle carte perché non c'era più. Io ce la rimettevo.
      zelMp n| C'era scritto «febbre». Abbiamo pensato: meglio la febbre.
      wandaMp t| Ho pensato a chi doveva girarci intorno. Non ho mai pensato a chi poteva averne bisogno.
      | Nessuno dice che non fa niente. Sarebbe una carta sbagliata anche quella.`,
    `corvoMp n| Le mappe sbagliano da sole. Si bagnano. Si piegano.
      | Zelmann lo guarda come si guarda una riga storta.
      zelMp n| No. Dietro una riga c'è sempre una mano.
      | Wanda apre la bocca, poi la richiude. Mette la boccetta dell'inchiostro nella borsa, piano, perché non suoni.
      corvoMp c| Avrei detto a chiunque di fare così. Me ne sono accorto mentre lo facevo.`][r]);
}
// Il guado, nella nebbia. Se la carta non è riuscita, si rimedia a voce, e costa
async function guado(C, m) {
  await palco(C, 'guado'); C.music('cella'); await C.fade(0, 1000);
  await D(C, [`| Nebbia. Trecento uomini su una riva. Trecento sull'altra. Stesso guado.
      wandaMp s| Li sento tossire. Li sento *tutti*.
      corvoMp n| Loro no. Non ancora. Sa fare la voce da capitano?
      wandaMp s| Ho sentito capitani per trent'anni. Dicono tutti la stessa cosa.
      @sfx passo ; wait 400
      wandaMp a| QUI NON C'È NESSUNO! SI TORNA INDIETRO!
      corvoMp a| Neanche qui! Che maleducati! INDIETRO!
      @wait 800
      | Seicento uomini ci pensano. Poi si sente il rumore più bello del mondo: seicento uomini che si voltano.
      | Un ufficiale di Kharsa, però, quella voce la conosce. La sente tutti i giorni chiedere se il foglio è asciutto.
      wandaMp n| Ecco. Adesso sanno chi sono.
      corvoMp t| Nel rapporto scriverò che erano due guadi diversi.`,
    `| La colonna di Valmora è passata da Sant'Orsola di corsa, con le scarpe in mano per non svegliare la signora di ottant'anni. Poi si è fermata a un guado.
      | Trecento uomini a Guado Secco. Trecento al Guado dell'Asina, mezza lega più in là. In mezzo, la nebbia.
      ardiMp a| E allora? Dove sono?
      | Mezza lega più in là, un capitano guarda tre orologi.
      krenMp a| Due ore e cinquanta di ritardo. Che gente.`,
    `| Trecento uomini a Guado Secco. Trecento al Guado dell'Asina, mezza lega più in là. In mezzo, la nebbia.
      ardiMp a| E allora? Dove sono?
      | Mezza lega più in là, un capitano guarda tre orologi.
      krenMp a| Due ore e cinquanta di ritardo. Che gente.
      | A metà strada, dietro un salice, Corvo e Wanda dividono un termos di tè. Lei non vede niente. Lui le racconta.
      wandaMp n| E adesso?
      corvoMp n| Uno si è seduto. Un altro ha tirato fuori le carte. Un terzo pesca.
      wandaMp f| Prende?
      corvoMp n| No. È secco.`][m]);
  await D(C, `| Dopo tre ore, tutti tornano a casa.
    @wait 600
    | Tre notti di righe, due anni di trave, ventiquattro corone. E seicento uomini che la sera si tolgono gli stivali e si lamentano dei piedi.`);
}

// ---------------------------------------------------------------- Dopo: la taverna, e una sera
export const versoMp = () => { const bene = S.flags.veroMp !== 2, scritto = S.flags.notaMp !== 2; return marcia(2) === 0 || !bene && !scritto ? 3 : bene && scritto ? 1 : 2; };
const TAVERNA = `| La sera dopo la taverna è piena. I due capitani sono ai loro tavoli, schiena contro schiena.
    ardiMp a| Tre ore! Non si è presentato! E sa di chi è la colpa? Di quell'uccellaccio! «Fonte attendibile»!
    krenMp a| Il mio informatore ha un becco e nessun senso dell'orientamento.
    ardiMp a| Un incapace!
    krenMp a| Un incapace.
    | È la prima volta che sono d'accordo. Nessuno dei due si volta.
    @wait 500
    | Sulla trave, Corvo tiene la scodella con due mani.
    palmiraMp n| Ha sentito come la chiamano?
    corvoMp f| Tutta la sala. L'hanno detto quattordici volte.`;
const FINI = {
  1: `| Accanto a lui c'è una donna che non vede la sala. Ha chiesto di salire lo stesso.
    wandaMp n| Com'è, da qui?
    corvoMp n| Sono tutti.
    wandaMp n| Tutti chi?
    corvoMp n| Tutti.
    | Lei allunga una mano, trova il becco e lo tocca sulla punta.
    wandaMp n| È freddo. Si copra.
    @wait 800 ; music memoria
    | A primavera, su per la valle, qualcuno porta delle travi. Un uomo col becco, una donna col naso sul progetto, e un uomo grigio che misura tutto due volte e non parla mai.
    | Una casa. Una stufa. Legna asciutta fino al soffitto. Davanti piantano un fico, che a quell'altezza non può vivere.
    | L'uomo grigio prende la carta. Con la penna rossa cancella «febbre». Scrive: «*riparo. Verificato.*»
    zelMp n| Adesso è esatta.
    wandaMp t| Avete corretto la mappa?
    corvoMp n| No. Quella andava bene. Abbiamo corretto il posto.`,
  2: `| Il posto accanto a lui è vuoto. C'è una tazza col piattino sopra. L'ha lasciata una donna che andava di fretta, dice Palmira, e che ha salutato l'attaccapanni.
    | Sotto il piattino c'è una mappa grande come una mano. Sei case, un pozzo, un fico. Accanto non c'è più scritto «febbre».
    | «*Portare legna.*»
    @wait 800 ; music memoria
    | Ogni inverno, prima della neve, Corvo sale lassù con un carico di legna. Lo posa vicino al pozzo che non c'è, sotto una tettoia che la prima volta non c'era.
    | Ogni volta ne trova dell'altra. Asciutta, legata bene, con un nodo che non è il suo.
    corvoMp n| Non l'ho mai aspettata. Non sarebbe professionale.
    | Un anno, sulla tettoia, ha trovato una effe. Da sola, in un angolo.
    corvoMp f| Il giorno dopo ne ho aggiunta una.`,
  3: `| Il posto accanto a lui è vuoto. \${perche}
    corvoMp t| Trent'anni. Spostava una valle alla volta e non l'ha mai saputo nessuno. Io lo so. Sono un ascoltatore di professione, e non le ho detto niente.
    @wait 700 ; music memoria
    | Tira fuori una carta nuova. Disegna le strade, sbagliate. I ponti, sbagliati. Poi, in alto, dove non c'è niente, sei case, un pozzo e un fico. Gli vengono male.
    | Accanto scrive l'unica cosa vera di tutto il foglio: «*Qui non c'è riparo.*»
    | Da allora lo mette su ogni mappa. I soldati chiedono perché disegnare un paese che non c'è.
    corvoMp n| Perché c'era.
    | Scrive «Fonti attendibili», al plurale. Qualcuno, a Kharsa, lo segnala come errore.`,
};
async function finale(C) {
  const f = versoMp(); await C.fade(1, 1000); await palco(C, f === 1 ? 'trave1' : 'trave'); C.music('villaggio'); await C.fade(0, 900); await D(C, TAVERNA);
  await D(C, FINI[f].replace('${perche}', marcia(2) === 0 ? 'Wanda è partita la notte stessa, a piedi, prima che venissero a cercarla. Ha lasciato la lente a Palmira. «Tanto, dove vado io, non c\'è niente da leggere.»' : 'Wanda è partita la mattina, senza salutare. Ha detto a Palmira che andava a guardare una cosa da vicino.'));
  await D(C, `@wait 500\n| Sotto, qualcuno lo chiama incapace per la quindicesima volta.\n| È stata la sera più bella della sua vita.`); await C.fade(1, 1200);
  chiudi('guado', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('guado').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const notti = [notte1, notte2, notte3];

// ---------------------------------------------------------------- Di giorno, in taverna
export const OBIETTIVI40 = { giorno: 'Aspetta la notte: esci dalla taverna', tenda: 'Guarda la tenda, poi la mappa sul tavolo' };
const T3 = (...L) => C => D(C, L[Math.min(notteMp(), L.length - 1)]);
export const palmira = T3(`palmiraMp n| Lei la zuppa non la finisce mai.\ncorvoMp n| La descrivo. In un rapporto ci vuole sempre qualcosa di vero.\npalmiraMp s| Ha mandato la mia zuppa a *Kharsa*?`,
  `palmiraMp n| Quello di Kharsa ha lasciato la mappa sul tavolo mentre andava in bagno. Bella, eh? Sembra ricamata.\ncorvoMp n| Le mie non sembrano ricamate.\npalmiraMp n| Le sue sembrano sedute sotto un tacchino.`,
  `palmiraMp n| Quello grigio ha corretto la lavagna, il menù e il nome del gatto.\ncorvoMp n| Come si chiamava il gatto?\npalmiraMp a| *Micio*. Dice che è generico.`);
export const ardizzone = T3(`ardiMp f| Io non mi perdo mai! Al massimo arrivo in un posto diverso, e lo conquisto.`, `ardiMp n| Scrivo a mia madre che siamo a un passo dalla vittoria. Non specifico in che direzione.\ncorvoMp n| È la parte più onesta di tutta la campagna.`, `ardiMp t| Domani. Trecento ragazzi. Sa che uno porta ancora il cestino?\nardiMp n| ...La mappa è sicura, vero?\ncorvoMp c| Più di quanto crede.`);
export const krenn = T3(`krenMp n| Tre orologi. Uno va avanti, uno va indietro, uno è fermo. Faccio la media.`, `krenMp n| La mia copista lavora di notte con il naso sul foglio. Le ho offerto una candela in più. Ha detto che le candele non aiutano, aiuta la pace.\ncorvoMp n| E lei?\nkrenMp n| Ho annotato la richiesta.`, `krenMp t| Si comincia alle sei. Alle sette ho scritto «fine». Non so perché, ho lasciato in bianco tutto quello che viene dopo.`);
export const zelmann = C => D(C, `zelMp n| Lei ha del nero sulle dita.\ncorvoMp n| Mirtilli.\nzelMp n| A gennaio.\ncorvoMp n| Sono lento a lavarmi.\nzelMp n| Una riga storta non è una bugia, sa? È una bugia che cammina. Prima o poi arriva da qualcuno.`);
export const FERME40 = {
  lavagna: T3(`| «ZUPA». Sotto, più piccolo: «anche domani».`, `| «ZUPA». Qualcuno ha disegnato una faccia triste dentro la U.`, `| «ZUPPA». La seconda P è rossa, e perfettamente dritta.`),
  scala: T3(`| Dalla trave si sente tutto. I due capitani, sotto, dicono la stessa frase nello stesso momento: «Dopodomani è finita».\ncorvoMp n| È quello che si dice sempre a metà.`, `| Dalla trave si sente tutto. Un soldato di Valmora chiede a un compagno di tenergli la gavetta, «se domani».\n| Il compagno prende la gavetta. Non dice niente. Poi gliela ridà, piena.`, `| Dalla trave si sente tutto. Stasera non parla nessuno. Si sentono trecento cucchiai di qua e trecento di là, nei due campi.\ncorvoMp c| Seicento. Li ho contati lo stesso.`),
  camino: C => D(C, `| Il camino tira male. Palmira ci brucia i rapporti che Corvo decide di non consegnare. Quest'inverno la taverna è molto calda.`),
  gatto: T3(`| Il gatto si chiama Micio. Guarda Corvo come si guarda un pranzo molto alto.`, `| Micio ha dormito sulla mappa. Adesso c'è una zampa in mezzo alla Marca. I capitani la crederanno una collina.`, `| Il gatto adesso si chiama «Felino domestico, grigio, uno». Non risponde.`),
};
