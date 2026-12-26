// Sette giorni a Borgo Sale: dialoghi, lettere e conseguenze. ATTENZIONE: contiene tutta la trama di questa storia.
// Posizioni, inneschi e abitanti stanno in scene14.js. Formato delle battute: vedi story.js.
// La settimana ricomincia finché le lettere non sono consegnate. Restano solo quello che Tore ha imparato (so), le cartoline e il gruppo più forte.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi } from './storie.js';

export const PALCHI14 = {};
const palco = (C, id) => PALCHI14[id](C);
export const NOMI14 = { tore: 'Tore', marisol: 'Marisol', quirino: 'Quirino', ersiliaQ: 'Ersilia', baldoQ: 'Baldo', nestoreQ: 'Nestore', olimpiaQ: 'Sindaca Olimpia', pepaQ: 'Pepa', dinaQ: 'Dina' };
export const GIORNI = ['', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'];
export const LETTERE = { marisol: 'Marisol, salinaia', ersilia: 'Ersilia, fornaia', baldo: 'Baldo, pescatore', nestore: 'Nestore, maestro d\'ascia', quirino: 'Quirino, guardiano delle chiuse', olimpia: 'Olimpia, sindaca' };
export const CARTOLINE = {
  posta: ['Prima cartolina', '«Cara me, oggi ho consegnato una lettera d\'amore al marito sbagliato. Sono stati tutti molto educati.»'],
  salina: ['Seconda cartolina', '«Cara me, il sale conserva tutto. Anche le offese. Bisognerebbe scriverlo sui sacchi.»'],
  molo: ['Terza cartolina', '«Cara me, oggi i due fratelli si sono salutati. Era il vento, ma per un attimo ci ho creduto.»'],
  chiuse: ['Quarta cartolina', '«Cara me, Quirino lucida la settima manopola ogni sera. Dice che è per la ruggine.»'],
  comune: ['Quinta cartolina', '«Cara me, so tutto di tutti e non ho mai detto niente a nessuno. Pensavo che fosse discrezione. Era paura.»'],
};
export const so = k => !!S.flags.so?.[k], oggi = k => !!S.flags.oggi?.[k], gia = k => !!S.flags.mai?.[k], giorno = () => S.flags.giorno || 1, sett = () => S.flags.sett || 1;
export const fatte = () => Object.keys(LETTERE).filter(oggi).length, cartolina = k => !!S.flags.cart?.[k], quante = () => Object.keys(S.flags.cart || {}).length, BASTANO = 4;
export const impara = (k, t) => { if (so(k)) return; (S.flags.so ||= {})[k] = 1; ui.toast(`Sul taccuino: <b>${t}</b>`); };
export const SAPERE = { marea: ['La marea', 'Domenica notte arriva la Trentennale. Per fermarla servono sette persone alle sette manopole delle chiuse, tutte insieme.'], biglietto: ['Il biglietto', 'Ersilia ha trovato un biglietto del traghetto sotto il materasso di Marisol. Aspetta che sia lei a dirglielo.'], barca: ['La cima tagliata', 'Fu Nestore a tagliare la cima della barca. Baldo c\'era impigliato dentro. Non lo sa.'], turni: ['Il registro dei turni', 'Trent\'anni fa alle manopole erano in sei. La settima riga dice: «Lanza A., assente».'] };
export const prendi = async (C, k) => { (S.flags.cart ||= {})[k] = 1; C.sfx('chest'); await D(C, `| Una cartolina mai spedita, con la calligrafia di Dina. ${CARTOLINE[k][1]}`); };
const apri = C => { const st = C.W.stage, p = st.prop('grataQ'); if (p) { st.foot(p, 0); st.props.splice(st.props.indexOf(p), 1); } C.sfx('door'); };
const consegnata = k => { (S.flags.oggi ||= {})[k] = 1; (S.flags.mai ||= {})[k] = 1; };

// ================================================================ 1. Il primo lunedì
export async function arrivo(C) {
  S.flags.sett = 1; S.flags.giorno = 1; S.flags.oggi = {};
  await C.card('Sette giorni a Borgo Sale', 'Lunedì', 3600); await palco(C, 'molo'); C.music('porto'); await C.fade(0, 1200);
  await D(C, `| Il traghetto per Borgo Sale passa una volta alla settimana. Oggi è in anticipo, perché a bordo c'è una persona sola.
    @walk tore 9 21 50
    pepaQ n| Sei il postino nuovo?
    tore n| Tore Lanza. Supplente. Resto una settimana.
    pepaQ n| Quello vecchio è morta.
    tore s| ...Mi dispiace.
    pepaQ n| Dina. A marzo. Sapeva fischiare con due dita. Tu sai fischiare con due dita?
    tore n| Io so timbrare senza guardare.
    pepaQ n| Non è uguale.
    | La borsa è leggera. Dentro ci sono sette lettere. Stessa carta, stessa calligrafia, nessun mittente.
    tore n| Sette lettere in un paese di sessanta persone. Finisco prima di pranzo.
    pepaQ f| Allora sei fortunato! La gente, qui, a pranzo è cattiva.`);
  await posta(C); C.obj('Consegna le lettere di Dina. Ogni lettera prende una giornata');
}
async function posta(C) {
  await palco(C, 'posta'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| L'ufficio postale è una stanza con un letto, un bancone e un regolamento incorniciato.
    tore n| «Articolo sette. In caso di mancato recapito, si ripete il giro.»
    | È sottolineato. Tre volte. Con forza.
    tore n| Una donna precisa.
    | Mette le lettere in fila sul bancone. Marisol. Ersilia. Baldo. Nestore. Quirino. Olimpia.
    | La settima ha preso acqua. Del nome resta una macchia blu.
    tore n| «Destinatario illeggibile.» Quella la tengo per ultima.`); set('visto');
}
// ---------------------------------------------------------------- I lunedì dopo
export async function lunedi(C) {
  S.flags.sett = sett() + 1; S.flags.giorno = 1; S.flags.oggi = {}; S.foes = {}; for (const k of ['marisol', 'quirino']) C.leave(k); C.heal();
  await C.card('Lunedì', ['', '', 'Di nuovo', 'Ancora', 'Sempre lui'][Math.min(sett(), 4)], 2200); await palco(C, 'molo'); C.music('porto'); await C.fade(0, 900);
  if (sett() === 2) await D(C, `| Il traghetto per Borgo Sale passa una volta alla settimana. Oggi è in anticipo.
    @emote tore !
    tore s| No.
    pepaQ n| Sei il postino nuovo?
    tore s| No, no, no. Io ero... c'era l'acqua. Arrivava all'insegna del forno.
    pepaQ n| Quello vecchio è morta.
    tore n| Dina. A marzo. Fischiava con due dita.
    pepaQ s| ...Chi te l'ha detto?
    tore n| Tu. Lunedì.
    pepaQ n| Oggi è lunedì.
    | Tore apre la borsa. Sette lettere. Asciutte, chiuse, in ordine alfabetico. Pensa al regolamento incorniciato. «In caso di mancato recapito, si ripete il giro.»
    tore t| Non lo intendeva *così*. Nessuno lo intende così.
    pepaQ n| Stai bene?
    tore d| Ho sette giorni. Un'altra volta.`);
  else if (sett() === 3) await D(C, `pepaQ n| Sei il postino nuovo?
    tore n| Tore, supplente. Condoglianze per Dina. No, non so fischiare.
    | La bambina chiude la bocca. Aveva preparato tre domande.
    pepaQ s| Sei un postino bravissimo.`);
  else await D(C, `pepaQ n| Sei il...
    tore n| Sì.
    pepaQ n| E sai...
    tore f| Quasi. Ascolta.
    | Si mette due dita in bocca. Viene fuori un soffio, con in mezzo qualcosa che somiglia a un fischio.
    pepaQ r| È BRUTTISSIMO!
    tore f| Lunedì scorso era peggio.`);
  C.obj('Una settimana nuova. Usa quello che hai imparato: è scritto nel Quaderno');
}

// ================================================================ 2. Le lettere. Ogni consegna prende la giornata, che riesca o no
const APRE = { marisol: 'La giornata finirà. Consegnare la lettera a Marisol?', ersilia: 'La giornata finirà. Consegnare la lettera a Ersilia?', baldo: 'La giornata finirà. Consegnare la lettera a Baldo?', nestore: 'La giornata finirà. Consegnare la lettera a Nestore?', quirino: 'La giornata finirà. Consegnare la lettera a Quirino?', olimpia: 'La giornata finirà. Consegnare la lettera alla sindaca?' };
export const consegna = async (C, k) => !(await C.choose(APRE[k], ['Consegnarla', 'Non ancora']));

export async function marisol(C) {
  await palco(C, 'salina'); C.music('villaggio'); await C.fade(0, 700); const prima = !gia('marisol');
  if (!F('meduse')) { set('meduse'); await D(C, `marisol a| FERMO! Non muovere i piedi!
    tore s| Sono solo il...
    marisol n| Meduse di sale. Vengono su con la luna, e quest'anno sono tantissime. Hai qualcosa in mano?
    tore n| Una borsa piena di buone notizie. Spero.
    marisol n| È pesante?
    tore n| C'è anche il timbro.
    marisol d| Va benissimo il timbro.`); await C.battle('salQ'); }
  if (!so('biglietto')) {
    await D(C, `tore n| Marisol? Posta.
      | Lei guarda la calligrafia, e per un momento smette di spalare.
      marisol n| Dina è morta.
      tore n| Le lettere arrivano anche dopo.
      marisol t| La leggo stasera.
      | La piega in quattro e la infila nello stivale, dove tiene le cose che non leggerà.
      tore n| Aspetta una brutta notizia?
      marisol n| No. Aspetto domenica. Domenica passa il traghetto. Non dire a mia madre che te l'ho detto. Non dirle niente. Vende il pane, ma ascolta tutto.`);
    return;
  }
  if (prima) await D(C, `marisol n| Dina è morta.
    tore n| Lo so. Marisol, tua madre ha trovato il biglietto.
    @emote marisol !
    marisol s| Che biglietto?
    tore n| Quello sotto il materasso. Per domenica.
    | La pala resta piantata nel sale, da sola.
    marisol t| E che cosa ha detto?
    tore n| Che aspetta. Che vorrebbe saperlo da te.
    marisol t| Aspetta. Certo che aspetta. È la cosa che fa meglio. Aspetta e intanto fa il pane, e il pane è buonissimo, e tu come fai ad andartene?
    | Apre la lettera con il pollice, tutta storta.
    marisol n| «Partire non è una bugia, Gambero. È non dirlo, che lo è. Io sono rimasta qui quarant'anni, e a tutti ho detto che mi piaceva. Dillo a tua madre. Poi vai. Poi torna a dirmi com'era. D.»
    @wait 700
    marisol t| Gambero me lo diceva solo lei.
    marisol d| Va bene. Vengo con te. Se resto qui a pensarci, da qui a domenica spalo tutto il mare.`);
  else await D(C, `tore n| Marisol. Dina ti chiamava Gambero. Il biglietto è sotto il materasso, tua madre lo sa e aspetta che glielo dica tu. Ho una lettera che lo spiega meglio.
    marisol s| ...
    marisol s| Ma chi *sei*?
    tore f| Il supplente.
    | La legge in piedi. Piange nello stesso punto dell'altra volta. Tore, che lo sapeva, le ha già dato il fazzoletto.`);
  consegnata('marisol'); await C.join('marisol', S.roster.tore.lv);
}
export async function ersilia(C) {
  await palco(C, 'forno'); C.music('ninna'); await C.fade(0, 700); const prima = !gia('ersilia');
  if (!oggi('marisol')) {
    await D(C, `tore n| Una lettera per lei, signora Ersilia.
      ersiliaQ n| Di Dina. Mettila lì, vicino al lievito. La leggo quando ho tempo.
      tore n| E quando ha tempo?
      ersiliaQ n| Mai. È per questo che sto bene.
      | Impasta. Impasta come si bussa a una porta.
      ersiliaQ t| Se riguarda mia figlia, me lo deve dire mia figlia. Io le notizie di casa mia non le voglio dalla posta.`);
    impara('biglietto', 'il biglietto di Marisol'); await D(C, `ersiliaQ t| So del biglietto, sai? Sotto il materasso. Rifaccio i letti da ventidue anni, vuoi che non lo trovi? Aspetto. Prima o poi me lo dice.`); return;
  }
  if (prima) await D(C, `| Marisol entra nel forno come si entra in acqua a marzo: tutta insieme, prima di ripensarci.
    marisol n| Mamma, domenica prendo il traghetto.
    @wait 700
    | Ersilia continua a impastare. Due giri. Tre.
    ersiliaQ n| Lo so.
    marisol t| Lo so che lo sai.
    ersiliaQ n| E allora perché ci hai messo tanto?
    marisol t| Perché tu ci mettevi tanto a chiedermelo!
    | Si guardano. Hanno la stessa ruga, nello stesso punto. Tore studia con grande attenzione un vassoio di focacce.
    ersiliaQ n| Leggi tu. Ho le mani sporche.
    marisol n| «Ersilia. Fai un pane in più ogni mattina, da quando Vito non è tornato dal mare. Lo so perché lo compravo io. Quarant'anni che mangio due pani al giorno, e sono sola. Adesso che non ci sono più, smetti di farlo per chi non torna. Fallo per chi parte: le serve per il viaggio. D.»
    @pose ersiliaQ sit
    ersiliaQ t| Diceva che erano per i gabbiani.
    @passo marisol ersiliaQ 2
    | Marisol le si siede accanto, per terra, nella farina. Tore esce a controllare il tempo. Il tempo è bello. Lo controlla per un'ora.`);
  else await D(C, `marisol n| Mamma, domenica...
    ersiliaQ n| Lo so.
    tore n| Lo sapete tutte e due. C'è una lettera, mani sporche, la legge Marisol. Io esco a guardare il tempo.
    | Fuori il tempo è bello. Dentro, stavolta, ridono prima.`);
  consegnata('ersilia'); C.give('paneQ', 2);
}
export async function baldo(C) {
  await palco(C, 'baldo'); C.music('porto'); await C.fade(0, 700); const prima = !gia('baldo');
  if (!so('barca')) {
    await D(C, `baldoQ n| Se è una bolletta, sono in mare.
      tore n| È una lettera di Dina.
      baldoQ n| Allora sono in mare e mi dispiace.
      tore n| Mi hanno detto che ha un fratello, qui.
      | Baldo tira una cima. La tira molto forte. La cima non c'entrava niente.
      baldoQ a| Avevo un fratello e una barca. La Due Fratelli. Trent'anni fa, la notte della marea, mi sveglio sulla spiaggia: la cima tagliata di netto, la barca in fondo al mare, e lui che mi guarda. E sta zitto. Trent'anni, sta zitto.
      baldoQ n| Giovedì prendo il largo. Torno domenica. Le lettere portale a chi parla.`);
    return;
  }
  if (prima) await D(C, `baldoQ n| Se è una bolletta, sono in mare.
    tore n| Aveva una gamba nella cima.
    @wait 600
    | Baldo si ferma con l'ancora in mano.
    baldoQ s| Chi?
    tore n| Lei. Trent'anni fa. La Due Fratelli andava giù, e lei era svenuto, con la cima attorno alla gamba. Suo fratello aveva un coltello, e un respiro solo.
    tore n| Poteva tagliare la cima sopra, e salvare la barca. L'ha tagliata sotto.
    @pose baldoQ sit
    | Baldo si siede sul molo, piano, come se il molo si muovesse. Si tira su il pantalone. Attorno alla caviglia c'è un segno bianco, vecchio, tutto intorno.
    baldoQ t| Ho sempre detto che erano i calzini.
    | Gli trema la lettera in mano. Tore gliela legge.
    tore n| «Baldo. Lui non te lo dirà mai, perché pensa che dovresti averlo capito. Tu non glielo chiederai mai, perché pensi che dovrebbe dirtelo. Siete identici. È insopportabile. Vai. D.»
    baldoQ t| E perché non me l'ha detto?
    tore n| Lei gliel'ha chiesto?
    | Il mare fa il suo rumore. Baldo rimette l'ancora nella barca, poi ci ripensa, e la butta in acqua.
    baldoQ d| Giovedì non parto.`);
  else await D(C, `baldoQ n| Se è una bolletta...
    tore n| È una caviglia. La sinistra. Si tiri su il pantalone.
    | Lo fa. Guarda il segno. Guarda Tore. Si siede sul molo esattamente dove si era seduto l'altra volta.
    tore n| Suo fratello è al cantiere. Fa finta di piallare. Gli chieda della cima.`);
  consegnata('baldo');
}
export async function nestore(C) {
  await palco(C, 'nestore'); C.music(oggi('baldo') ? 'legame' : 'triste'); await C.fade(0, 700); const prima = !gia('nestore');
  if (!oggi('baldo')) {
    if (giorno() < 4) { await D(C, `nestoreQ n| Di Dina? Lasciala sulla panca.
      tore n| Non la apre?
      nestoreQ n| Finché c'è quella barca al molo, io da qui non alzo gli occhi. Torna giovedì, quando lui è in mare. Il giovedì respiro meglio.`); return; }
    await D(C, `| Al molo il posto di Baldo è vuoto. Nestore ha una bottiglia aperta e due bicchieri. Uno, come sempre, è pulito.
      nestoreQ n| Siediti. Il giovedì, quando lui parte, bevo. Alla salute della sua barca. Che stia su.
      tore n| È preoccupato per lui.
      nestoreQ n| Io? Io non gli parlo.
      | Beve. Guarda il mare per un po'.
      nestoreQ t| Aveva la gamba nella cima. Svenuto. La barca lo tirava giù. Avevo un coltello, e un respiro. L'altra barca non l'avremo mai più così, sai? L'avevamo fatta insieme, tavola per tavola.
      nestoreQ t| Ho tagliato. Lui si è svegliato, ha guardato la cima, e mi ha chiesto: «Che hai fatto?»
      tore n| E lei?
      nestoreQ c| Io ho pensato: se me lo chiede così, non lo merita. Avevo ventisei anni. Poi ne ho avuti ventisette. Poi cinquantasei.`);
    impara('barca', 'la cima tagliata'); return;
  }
  if (prima) await D(C, `| Baldo è sulla porta del cantiere. Non entra. Suo fratello sta piallando un'asse che è già liscia.
    baldoQ n| Che cos'hai fatto?
    | La pialla si ferma. È la stessa domanda di trent'anni fa. La voce no.
    nestoreQ t| ...Avevi la gamba nella cima.
    baldoQ t| Lo so. Adesso lo so.
    @wait 600
    nestoreQ t| Era una bella barca.
    baldoQ t| Era una barca brutta, Nestore. Tirava a destra. L'avevi fatta tu.
    nestoreQ a| La chiglia era TUA!
    @wait 300
    baldoQ r| ...Era mia, la chiglia.
    @passo baldoQ nestoreQ 2
    | Non si abbracciano. Si danno una manata sulla spalla, tutti e due, contemporaneamente, e fanno un rumore come di due porte che sbattono.
    tore n| Ci sarebbe la lettera.
    nestoreQ n| «Nestore. Se stai leggendo con lui accanto, non serve che continui. Se sei solo, alzati. D.»
    nestoreQ f| Strega.
    baldoQ f| Santa.
    nestoreQ f| Tutte e due. Passami la pialla.`);
  else await D(C, `baldoQ n| Che cos'hai fatto?
    nestoreQ t| Avevi la gamba...
    tore n| Nella cima. Barca brutta, chiglia sua, manata sulla spalla. Fate pure, io giro la testa.
    | Il rumore è lo stesso. Due porte che sbattono. Tore scopre che gli mancava.`);
  consegnata('nestore'); if (prima) C.give('gancioQ');
}
export async function quirino(C) {
  await palco(C, 'quirino'); C.music('memoria'); await C.fade(0, 700); const prima = !gia('quirino');
  if (!so('marea')) { await D(C, `quirino n| Chi è?
    tore n| Posta.
    quirino n| Non aspetto niente.
    | La voce viene da dietro una grata. Sette manopole di ottone, in fila, più grandi di un uomo. Sei sono verdi di ruggine. L'ultima brilla.
    tore n| Che cosa sono?
    quirino n| Un vecchio impianto. Va' via prima di domenica, ragazzo.
    tore n| Perché, che cosa succede domenica?
    quirino c| Niente. È quello che dico a tutti.`); return; }
  if (!so('turni')) { await D(C, `tore n| Domenica arriva la marea.
    @emote quirino !
    quirino s| Chi te l'ha detto?
    tore n| L'ho vista.
    quirino t| Hai sette anni? No? Allora non puoi averla vista. L'ultima è stata trent'anni fa.
    tore n| Apra. Queste cose si possono girare. Siamo in due.
    quirino a| Ne servono SETTE. Ne servivano sette anche allora, ed eravamo in sei. Sai perché? No che non lo sai. È scritto. Va' a leggerlo in Comune, chi mancava. Poi torna a dirmi di aprire.`); return; }
  if (prima) { await D(C, `tore n| Ho letto il registro. «Settima manopola: Lanza A., assente.»
    quirino t| Amedeo Lanza. Scese dal letto, prese il figlio in braccio, e salì sull'ultimo traghetto. Io lo vidi. Lo chiamai. Non si girò.
    quirino t| In sei tenemmo per due ore. Poi l'acqua passò dal suo posto. Le case basse, le barche, Vito del forno. Da quella notte qui non ci si parla più. Quando una cosa si rompe in sette, ognuno pensa che la colpa sia di un altro.
    | Tore appoggia la borsa per terra. Ci mette un po' a trovare la voce.
    tore t| Non mi ha chiesto come mi chiamo.
    quirino n| Sei il postino.
    tore t| Tore Lanza.
    @wait 1100
    | Dietro la grata si sente una sedia che cade.
    quirino s| Tu eri il bambino.
    tore t| Non me lo ricordavo. Mio padre non ha mai voluto vedere il mare. Diceva che era umido.
    | Una chiave gira. Ci mette parecchio: sono trent'anni che gira solo da dentro.`); apri(C); await D(C, `@walk quirino 15.2 12.8 34
    quirino t| Ho lucidato la sua manopola ogni sera. Così, se tornava, non trovava scuse.
    tore n| Apra la lettera, Quirino.
    quirino n| «Quirino. Smetti di fare la guardia a una colpa. Fai la guardia al paese. D.»
    quirino c| ...
    quirino d| La sua calligrafia è peggiorata. Dammi il cappotto.`);
  } else { await D(C, `tore n| Tore Lanza, figlio di Amedeo. Domenica arriva la marea. La settima manopola brilla perché la lucida lei.
    @wait 500
    | La sedia cade. La chiave gira.`); apri(C); await D(C, `@walk quirino 15.2 12.8 44
    quirino s| Da quanto tempo prepari questo discorso?
    tore n| Da lunedì. Da qualche lunedì.`); }
  consegnata('quirino'); await C.join('quirino', S.roster.tore.lv);
}
export async function olimpia(C) {
  await palco(C, 'olimpia'); C.music('consiglio'); await C.fade(0, 700); const prima = !gia('olimpia');
  if (!oggi('quirino')) {
    await D(C, `olimpiaQ n| Posta in entrata a sinistra, reclami a destra, urgenze da lunedì prossimo.
      tore t| Lunedì prossimo è un concetto complicato.
      olimpiaQ n| Domenica c'è la Sagra del Sale. Ottanta forestieri, se il tempo regge. Il paese vive un anno intero con quella domenica. Non leggo niente fino a lunedì.${so('marea') ? `
      tore n| Domenica arriva la marea. La Trentennale.
      olimpiaQ a| Abbassi la voce! Una leggenda di pescatori. Se si sparge la notizia non viene nessuno. Mi porti una prova, una qualsiasi. Qualcuno che c'era e che abbia voglia di dirlo a voce alta. Buona fortuna: qui non parla nessuno.` : ''}
      olimpiaQ n| Se vuole aspettare, si sieda in archivio. Non tocchi.`);
    if (!so('turni')) { await D(C, `| In archivio non c'è niente da fare. Così Tore tocca.
      | «Chiuse. Turni della notte di marea.» Sei nomi, sei firme. Poi la settima riga: «Lanza A., assente».
      @wait 700
      tore s| ...Lanza.
      tore n| È un cognome comune.
      | Non lo è.`); impara('turni', 'il registro dei turni'); }
    return;
  }
  if (prima) await D(C, `| Quirino non usciva dalle chiuse da trent'anni. Attraversa la piazza in pieno giorno. Le persiane si aprono una dopo l'altra, come al passaggio di una processione.
    quirino n| Sindaca. Domenica arriva la Trentennale.
    olimpiaQ s| Lei è... lei esiste.
    quirino n| Purtroppo per lei.
    olimpiaQ t| Ho ordinato quattrocento sardine. C'è un gruppo che viene da Portoventa. Se annullo, a gennaio chiude la scuola.
    tore n| Se non annulla, a gennaio non c'è la scuola.
    | Olimpia raddrizza una pila di fogli già dritta. Poi un'altra. Poi le mani restano ferme.
    olimpiaQ t| Lo sapevo. C'è un rapporto, nel secondo cassetto. L'ho letto a gennaio. L'ho messo sotto. Ho pensato: magari sbaglia di un anno.
    tore n| «Olimpia. Governare è dire le cose brutte in tempo. Le belle si dicono da sole. Il rapporto te l'ho consegnato io: so che l'hai letto, perché era piegato bene. D.»
    olimpiaQ c| ...
    olimpiaQ d| Quirino, quanta gente serve, alle manopole?
    quirino n| Sette. Gli altri, sui tetti alti.
    olimpiaQ d| Allora si fa la Sagra sui tetti. Le sardine le ho già pagate.`);
  else await D(C, `quirino n| Sindaca, domenica...
    tore n| Secondo cassetto, il rapporto, piegato bene. Lo sa da gennaio. Sette alle manopole, gli altri sui tetti, e la Sagra si fa lo stesso, lassù.
    olimpiaQ s| ...È una buona idea.
    tore f| È sua.`);
  consegnata('olimpia');
}

// ================================================================ 3. La domenica
export async function domenica(C) {
  if (fatte() === 6) return finale(C);
  const prima = !so('marea'); await C.card('Domenica', prima ? 'La Sagra del Sale' : 'La Trentennale', 2400); await palco(C, 'sagra'); C.music(prima ? 'festa' : 'triste'); await C.fade(0, 900);
  if (prima) {
    await D(C, `| Lanterne, sardine, una banda di quattro persone che suona per dodici. Il traghetto è in ritardo.
      pepaQ n| Le hai consegnate tutte?
      tore n| Una manca. Il nome non si legge.
      pepaQ n| E le altre?
      tore t| ...Diciamo che le ho portate.
      | La banda smette di suonare. Non tutta insieme: uno strumento alla volta, via via che si girano.
      @sfx quake ; shake .6
      pepaQ s| Signor postino. Dov'è andato il mare?
      | Il porto è asciutto. Le barche sono sdraiate sul fango. In fondo, dove di solito c'è l'orizzonte, c'è una riga bianca. Sale.
      quirino a| SUI TETTI! TUTTI SUI TETTI!
      tore s| Che cos'è?
      quirino t| La Trentennale. Servivano sette persone alle chiuse. Io sono uno.`);
    impara('marea', 'la marea'); await onda(C); await D(C, `| L'ultima cosa che Tore vede è la borsa che galleggia. La settima lettera si apre a metà, come una bocca.
      | «Caro T...»`);
  } else {
    const n = fatte(), chi = Object.keys(LETTERE).filter(oggi).map(k => NOMI14[k] || NOMI14[k + 'Q']).join(', ');
    await D(C, n < 3 ? `| ${n ? `Alle chiuse ci sono ${n === 1 ? 'una persona' : 'due persone'}: ${chi}. Non basta nemmeno a girare la prima manopola.` : 'Alle chiuse non c\'è nessuno. Tore ci va lo stesso, e prova da solo. La manopola non si offende: semplicemente non si muove.'}
      tore t| ...Va bene. Lunedì.` : `| Alle manopole ci sono ${chi}. E Tore, che ne prova due insieme.
      | Girano. Girano davvero, per un minuto intero. Poi l'acqua trova il posto vuoto.
      tore d| ${n === 5 ? 'Uno. Ne mancava UNO.' : 'Ne mancano ancora. Ma pochi.'}`);
    await onda(C);
  }
}
async function onda(C) { C.sfx('quake'); C.shake(1.2); C.music(null); await C.fade(1, 1600); await C.narr('Articolo sette. In caso di mancato recapito, si ripete il giro.'); }
async function finale(C) {
  await C.card('Domenica', 'Sette', 2800); await palco(C, 'manopole'); C.music('speranza'); await C.fade(0, 1100);
  await D(C, `| Sui tetti del paese ci sono sessanta persone, quattrocento sardine e una banda di quattro elementi. Qui sotto ci sono sette manopole.
    quirino n| Prima manopola: guardiano. Presente.
    marisol n| Seconda. Presente. Il traghetto può aspettare.
    ersiliaQ n| Terza. Ho portato il pane.
    baldoQ n| Quarta.
    nestoreQ n| Quinta. Lui tira a destra, sto attento io.
    olimpiaQ n| Sesta. È la prima volta che faccio una cosa senza modulo.
    @wait 700
    | Restano la settima manopola, lucida come un cucchiaio, e il postino.
    pepaQ n| Ti è rimasta una lettera.
    tore n| Non si legge il nome.
    pepaQ n| E tu leggi dentro!
    | Un postino non apre mai una lettera che non è sua. È la prima cosa che insegnano. Tore ha fatto quel giro quattro, cinque, dieci volte, e ogni volta l'ha tenuta per ultima. Come si tiene per ultima una visita dal medico.
    tore t| Lo so di chi è. Lo so dal registro.`);
  await C.choose('La settima lettera.', ['Aprirla', 'Aprirla, con le mani che tremano']);
  await D(C, `tore n| «Caro Tore. Quella notte avevi sette anni e quaranta di febbre. Il medico era sulla terraferma.»
    tore n| «Tuo padre venne da me. Mi disse: Dina, dimmi che cosa devo fare. Gli dissi: prendi il bambino e vai. Alle chiuse ci penso io, a spiegarlo.»
    @wait 700
    tore t| «Poi venne l'acqua, e Vito non tornò, e tutti cercavano un colpevole. E io non spiegai niente. Dissi: domani. Lo dissi per trent'anni. Tuo padre non è scappato, Tore. È stato mandato.»
    @wait 500
    tore t| «Lui mi scriveva ogni Natale. Mi chiedeva: gliel'hai detto? Le lettere sono sotto il tuo letto, all'ufficio postale. Ho lasciato detto che, se servisse un supplente, chiamassero te. La settima è tua, se la vuoi. Scusa il ritardo. Dina.»
    @wait 1000
    | Nessuno dice niente. Quirino si è tolto il cappello.
    quirino t| L'ho chiamato vigliacco per trent'anni. Tutte le sere, lucidando.
    tore t| Però lucidava.
    @passo quirino tore 1.6
    quirino d| Settima manopola. Lanza T.
    @walk tore 20 7 44
    tore d| Presente.
    @sfx quake ; shake .8
    marisol s| Nell'acqua! C'è qualcosa, nell'acqua!
    quirino d| La Trentennale non è una marea. È chi se la porta dietro. Allontanatela dalla grata, noi teniamo!`);
  await C.battle('mareaQ'); C.music('vittoria');
  await D(C, `quirino a| ADESSO! TUTTI INSIEME!
    @sfx smash ; shake .5
    | Sette manopole girano. Trent'anni di ruggine cantano come una nave. Le paratie scendono, una dopo l'altra, e il mare arriva, si appoggia, spinge.
    | E resta fuori.
    @wait 900
    | Sopra, sui tetti, la banda attacca. In quattro, per sessanta.
    olimpiaQ f| Verbale. Ore ventitré e quaranta. Presenti: tutti.`);
  await lettera(C);
}
async function lettera(C) {
  await palco(C, 'alba'); C.music('ninna'); await C.fade(0, 1500);
  await D(C, `| Tore ha dormito vestito. Quando apre gli occhi resta fermo ad ascoltare. Gabbiani. Una pialla. Due che litigano sulla pialla.
    pepaQ n| Signor postino! È LUNEDÌ!
    | A Tore manca il fiato.
    pepaQ f| E il porto è pieno di sardine!
    @wait 500
    tore f| ...È lunedì. È un ALTRO lunedì.
    | Sotto il letto c'è una scatola. Trenta buste, la calligrafia di suo padre. Sono tutte aperte, tutte consumate agli angoli. Qualcuno le ha rilette molto.`);
  const b = quante() >= BASTANO, L = ['Restare: a Borgo Sale serve un postino', 'Ripartire: c\'è altra posta in ritardo, nel mondo', ...(b ? ['Rispondere a Dina (hai le sue cartoline)'] : [])], r = await C.choose('Il traghetto parte tra un\'ora.', L); set('finaleQ', ['resta', 'parte', 'dina'][r]);
  if (r < 2) { await palco(C, 'addio'); C.music('speranza'); await C.fade(0, 700); }
  await D(C, [`| Il traghetto parte in orario, con Marisol, tre pani e una valigia legata con la corda. Ersilia saluta finché si vede. Poi saluta ancora un po'.
    tore n| Torna a dirci com'era.
    marisol f| Vi scrivo! Così hai qualcosa da fare!
    | Tore toglie dal muro il regolamento. Ci pensa. Lo riappende, un po' più in basso, e sotto l'articolo sette aggiunge a matita: «Oppure si dice subito».`,
    `| Tore sale sul traghetto con Marisol. La borsa è vuota. Al molo ci sono sessanta persone, e nessuna sa bene come si saluta un supplente.
    quirino n| La settima manopola.
    tore n| Fra trent'anni torno.
    quirino d| La tengo lucida.
    | Pepa si mette due dita in bocca. Il fischio attraversa tutto il porto, pulito, lunghissimo.
    pepaQ r| ME L'HA INSEGNATO DINA!
    | Tore ci prova. Dal traghetto, in ritardo, arriva un soffio. Con in mezzo un fischio. Quasi.`,
    `| Tore mette in fila le cartoline sul bancone. «Cara me.» «Cara me.» «Cara me.» Una donna che per quarant'anni ha consegnato la posta di tutti, e scriveva solo a se stessa.
    | Prende un foglio.
    tore n| «Cara Dina. Consegnate tutte e sette. Baldo e Nestore litigano, quindi stanno bene. Ersilia fa ancora un pane in più: dice che è per me. Mio padre aveva una bella calligrafia. Non lo sapevo.»
    tore t| «Scusi se ci ho messo tanto. Il giro era lungo. Tore.»
    @wait 600
    | Ci mette il francobollo. Ci mette il timbro, senza guardare. Poi la imbuca.
    pepaQ n| Ma non c'è l'indirizzo.
    tore f| «In caso di mancato recapito...»
    | Dal porto arriva un colpo di vento. Fa una cosa strana, passando nella serratura. Un fischio, preciso. Con due dita.
    @emote pepaQ ! ; emote tore !`][r]);
  await C.card('Sette giorni a Borgo Sale', ['Finale: Un altro lunedì', 'Finale: Posta in ritardo', 'Finale: Recapitata'][r], 4600); chiudi('borgo'); set('finita'); S.obj = ''; C.save(); await C.fade(1, 900); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'qSale', storia: 'borgo', t: 'Sale nelle scarpe', who: ['marisol'], bond: 'saleQ', if: () => oggi('marisol'), txt: `marisol n| Com'è, fuori?
tore n| Grande. Un po' uguale. Ogni paese pensa di essere l'unico dove non succede niente.
marisol n| E ti manca, casa?
| Tore ci pensa. Ha un indirizzo, in città. C'è la sua roba.
tore n| Chiedimelo domenica.` },
  { id: 'qSedia', storia: 'borgo', t: 'La sedia', who: ['quirino'], bond: 'settimaQ', if: () => oggi('quirino'), txt: `quirino n| Che lavoro faceva, tuo padre? Dopo.
tore n| Il guardiano. In una fabbrica di bottoni. Di notte.
quirino n| E dormiva?
tore t| Mai. Mia madre diceva che stava seduto davanti ai rubinetti.
| Quirino non dice niente. Gli versa da bere, e lascia la bottiglia dalla sua parte.` },
  { id: 'qNodo', storia: 'borgo', t: 'Un nodo che tiene', who: ['marisol', 'quirino'], bond: 'chiusaQ', if: () => oggi('marisol') && oggi('quirino'), txt: `marisol n| Mio padre era alla terza manopola.
quirino t| Vito cantava. Per tenerci il tempo. Anche quando l'acqua gli arrivava qui.
marisol t| Mamma dice che era stonato.
quirino f| Come un remo. Abbiamo girato tutti a tempo sbagliato, e tutti insieme.` },
);
