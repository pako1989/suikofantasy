// I giornali delle città: un'edicola a Portoventa, una a Vostrad, una ad Altariva. ATTENZIONE: contiene la trama.
// Stesse voci della Gazzetta che arriva alla Rocca (gazzetta.js): se (quando esce), pezzi [titolo, testo o funzione], nota (l'ultima riga del foglio). Che cosa raccontano dipende da quello che si è fatto e scelto.
// EDICOLE: mappa → testata, motto, dove sta l'edicola. Letti: S.flags.edicole. Schermo: edicola() in ../bacheca.js, prova test/gazzetta.cjs. Gli incarichi si leggono da S.flags.i_<id> (2: finito), senza importarli.
import { S } from '../state.js';
import { STORY, D } from './story.js';
import { PROPS, FOOT, mk } from '../art/props.js';
const F = k => S.flags[k], c = k => S.roster[k] || S.flags.tenuti?.[k], fatto = k => F('i_' + k) === 2;
export const EDICOLE = {
  portoventa: { t: 'Il Molo', m: 'Foglio dei canali. Leggere i titoli: gratis. Fermarsi: mezza corona', x: 28.7, y: 18.6, dice: '| Un banchetto di giornali legato a un lampione, perché l\'acqua alta non se lo porti via. Il giornalaio non c\'è. C\'è una ciotola, con scritto: «Mi fido. Le ho contate.»', numeri: [
    { id: 'p1', se: () => 1, t: 'Edizione del mattino', nota: 'Il direttore si scusa per la macchia. È acqua alta. È sempre acqua alta.', pezzi: [
      ['Il grano sale ancora', 'Al Banco di San Corsaro un sacco costa come una barca, e una barca come una barca con dentro un sacco. Il Banco consiglia di mangiare pesce. Il pesce, da stamattina, costa come il grano.'],
      ['Casa del Debito, letti finiti', 'Da oggi si dorme a turno, e il turno si paga. La direzione è fiera di annunciare che nessun ospite è mai uscito insoddisfatto. Nessun ospite è mai uscito.'],
      ['Lettere al direttore', () => fatto('fischio') ? F('b_tutti') ? '«Da qualche sera tutti fischiano la stessa cosa e tutti mettono su l\'acqua. In casa mia sono già tre piatti di pasta. Chi devo ringraziare?» Risponde il direttore: noi, per una volta, sì.' : '«Signor direttore, il merlo del ponte sud canta ancora alle due. Volevo dire che non disturba più.» Firmato: Bettina.' : '«Signor direttore, sotto casa mia c\'è un merlo che canta alle due di notte. Sempre alle due, sempre uguale. Si può arrestare?» Firmato: Bettina. Il direttore si informerà.'],
      ['Barche', () => fatto('pegni') ? F('r_fuori') ? 'Dal rio dei pegni sono sparite undici barche in una notte. Il Banco parla di evaporazione. Il custode Bepo conferma: faceva molto caldo.' : 'Il Banco comincia l\'inventario del rio dei pegni. Si è fermato alla terza barca. Le altre risultano presenti, molto presenti, e di traverso.' : 'Vendesi barca impegnata al Banco. Bella, sana, in fondo al rio. Chi la compra deve prima spostare le altre dieci.'] ] },
    { id: 'p2', se: () => F('evasione'), t: 'Edizione straordinaria', nota: 'Questa edizione è già alla quarta ristampa. La prima la leggevano per la notizia, le altre per la zuppa.', pezzi: [
      ['La porta è uscita prima dei prigionieri', 'Ricostruiamo i fatti. Verso sera un gruppo di lavapiatti entra nella Casa del Debito. Più tardi escono i lavapiatti, una signora e la porta. La porta è stata vista per ultima sulle spalle di un uomo molto grande, e pareva contenta.'],
      ['Nel vino niente, nella zuppa tutto', 'Diciannove guardie trovate addormentate. Interrogate, hanno dichiarato: rosmarino. La direzione ha vietato il rosmarino. Al mercato, da stamattina, è finito.'],
      ['Cercasi stratega', () => `La Lega offre duemila corone a chi riporta la signora Rell. Un lettore ha scritto per offrirne tremila a chi la tiene lontana dalle scacchiere.${F('kasimirCella') && c('kasimir') ? ' Insieme a lei manca un ufficiale di Kharsa. Ha lasciato la branda rifatta e un biglietto di scuse per il disturbo.' : ''}`],
      ['Costume', 'In piazza i bambini giocano a «porta e guardie». Vince chi fa la porta.'] ] },
    { id: 'p3', se: () => F('cap3'), t: 'Edizione d\'inverno', nota: 'Oggi quattro pagine invece di otto. Le altre quattro le abbiamo messe nella stufa, e chiediamo scusa agli autori.', pezzi: [
      ['Acqua ghiacciata, si passa a piedi', 'I canali tengono da nove giorni. I gondolieri hanno chiesto un risarcimento ai pattinatori. I pattinatori rispondono che la strada è di tutti. Nane ha messo i ferri sotto la barca e ha raddoppiato la tariffa.'],
      ['Il valico visto da qui', () => F('aperta') ? 'Fra i due eserciti si è messa in mezzo tanta gente senza una bandiera. Qualcuno era di qui: una lanaiola, due facchini, un cuoco che conosciamo. Il cuoco cucinava.' : 'Fra i due eserciti si è messo in mezzo un gruppetto di matti. Fra loro c\'era un cuoco che conosciamo. Il Banco gli ha mandato il conto del suo ultimo stipendio.'],
      ['Bilanci', 'Il Banco di San Corsaro chiude l\'anno in attivo. A chi chiedeva a chi abbia venduto tanto grano, la signora Corsaro ha risposto: «A chi aveva fame.» Non ha detto da che parte.'],
      ['Piccoli annunci', 'Scambio cappello di piume con cappello di lana. Astenersi curiosi. Cardo, Ufficio Esazioni.'] ] },
    { id: 'p4', se: () => F('cap4'), t: 'Edizione di primavera', nota: 'Il direttore va in ferie. Dice che questa volta torna.', pezzi: [
      ['Disgelo, si contano i ponti', 'Ne risultano ventuno. Prima dell\'inverno erano venti. Il Comune ringrazia chi ha costruito quello in più e lo prega di presentarsi, per via della tassa.'],
      ['Casa del Debito, porte aperte', 'La direzione ha tolto la tariffa sulla domanda «Quanto manca?». Da allora lo chiedono tutti. Quarantuno ospiti hanno scoperto di avere finito di pagare da anni.'],
      ['Gente nostra', () => fatto('lana') ? 'La lanaiola della piazza ha regalato tre gomitoli a una vecchia che vive sotto una cascata. Ora ne arrivano ordini da mezza Marca. Lei risponde a tutti: «Quella non era in vendita, nemmeno per me.»' : 'La lanaiola della piazza cerca chi porti un gomitolo in montagna. Dice che là c\'è una coperta che non finisce mai, e che le dispiacerebbe non esserci.'],
      ['La posta dei lettori', '«Mio figlio è tornato dal valico. Mangia, dorme, ride. Di notte conta. Non so che cosa.» Non firmata. Abbiamo ricevuto altre sei lettere uguali, e le abbiamo spedite l\'una all\'altra.'] ] },
  ] },
  vostrad: { t: 'La Voce del Palazzo', m: 'Bollettino ufficiale. Gratuito. Obbligatorio il giovedì', x: 16.1, y: 23.2, dice: '| Un\'edicola di ferro, con dentro un solo giornale. È gratis. Accanto, legata con lo spago, c\'è una matita: quella l\'ha messa qualcun altro.', numeri: [
    { id: 'v1', se: () => 1, t: 'Bollettino 4108', nota: 'Visto, si stampi. Visto da chi non si legge.', pezzi: [
      ['Il freddo è una questione di carattere', 'Le caldaie funzionano. Le code sono una dimostrazione di affetto verso le caldaie. A matita: «Allora oggi ho voluto bene per tre ore.»'],
      ['L\'Imperatore gode di ottima salute', 'Sua Maestà ha parlato ai generali e ha detto: «Avanti.» La settimana scorsa aveva detto: «Avanti.» A matita: «E quella prima?» Sotto, altra mano: «Avanti.»'],
      ['Legna', 'È vietato bruciare le sedie dello Stato. A matita: «E quelle nostre?» Sotto: «Quelle nostre le abbiamo finite a novembre.»'],
      ['Il tenente Vohl è un traditore', () => c('kasimir') ? 'Chi lo incontra lo segnali. A matita: «L\'ho incontrato. Mi ha dato i guanti.» Sotto: «Anche a me.» Sotto: «Ma quanti ne aveva?»' : 'Chi ha sue notizie le riferisca. A matita: «Notizie no. Però ho ancora i suoi guanti, e se torna glieli devo.»'] ] },
    { id: 'v2', se: () => F('trono'), t: 'Bollettino 4109', nota: 'Per la prima volta, in fondo al foglio, c\'è una firma. È piccola e si legge benissimo: Selene.', pezzi: [
      ['L\'Imperatore è morto', 'È morto da dieci settimane. Nessuno lo ha ucciso. Aveva freddo. Chi scrive lo ha saputo stamattina, e chiede scusa per le undici frasi. Non c\'è niente a matita. C\'è solo il segno di molte mani.'],
      ['Stufe', 'La Caldaia Uno riparte con la legna del Palazzo. Cominciamo dalle porte: non dovevano servire a tenere fuori voi. A matita: «Tiro io la prima.»'],
      ['Stelle', () => fatto('stelle') ? F('v_finestre') ? 'L\'Accademia ha respinto una «Carta delle stelle basse» perché le stelle non hanno il numero civico. Chi la vuole la trova dai fuochisti. A matita: «Io sono la terza della Porta!» Sotto: «Io la quarta. Buonasera.»' : 'Chi ha acceso la finestra all\'ultimo piano di via dei Fuochisti la lasci accesa. Una bambina la sta disegnando.' : 'Il fumo cala e di notte si vede qualcosa. L\'Accademia consiglia di non trarre conclusioni.'],
      ['Oggetti smarriti', () => fatto('pacco') ? 'Una chiave di carillon, appesa in bottega, non è in vendita. Chi la chiede si sente raccontare di una nipote dall\'altra parte del confine. Ci vuole un\'ora. Il giocattolaio offre il tè.' : 'Un pacco senza bolli, in una bottega di giocattoli. Il confine non fa passare la posta. Chi viaggia potrebbe farsi un giro da quelle parti.'] ] },
    { id: 'v3', se: () => F('cap4'), t: 'La Voce, e basta', nota: 'Il prezzo è rimasto zero. Alla ciotola per le offerte manca il fondo, ma il pensiero arriva.', pezzi: [
      ['Il titolo l\'abbiamo accorciato', '«Del Palazzo» era lungo, e il palazzo è diventato un magazzino di legna. La matita ora la forniamo noi. Vi chiediamo solo di temperarla.'],
      ['I quattromila', 'Il tribuno Sarn ha chiesto di pubblicare i nomi di chi è tornato dal valico. Tutti. Ci vorranno diciannove numeri. Cominciamo da oggi, in ordine di arrivo. A matita: «Al nono c\'è mio fratello.»'],
      ['Usanze', 'Il fuochista ha spento un\'altra ciminiera e ha suonato la campanella. Ha detto che la campanella sta finendo, e che non sa se è una brutta notizia.'],
      ['Domande dei lettori', () => F('verita') === 'sarn' ? '«Il tribuno sta zitto da tre giorni. Che cosa gli hanno detto?» La redazione gliel\'ha chiesto. Ha risposto: «La verità.» Poi è stato zitto di nuovo.' : '«Se non è stato l\'Imperatore a volere la guerra, chi è stato?» La redazione ha cercato una risposta per una settimana. Ha trovato solo una bella calligrafia.'] ] },
  ] },
  altariva: { t: 'Gazzetta di Altariva', m: 'Ultima edizione. Due corone, e una se fate finta di conoscerci', x: 15.9, y: 23.4, dice: '| Un\'edicola bianca con il tetto a cupola. La Gazzetta qui è asciutta e non sa di pesce. Fa quasi impressione.', numeri: [
    { id: 'a1', se: () => 1, t: 'Edizione della sera', nota: 'Chi trova un errore lo tenga. È gratis.', pezzi: [
      ['Carnevale confermato', 'La guerra è lontana due giorni di carrozza, che in maschera diventano tre. Il Ballo dei Cento Specchi si terrà a mezzanotte. È gradita la maschera. È gradito anche un sacco di grano.'],
      ['La critica', () => `«La Principessa Inutile», trentesima replica. ${c('amalia') ? 'Ieri l\'interprete ha cambiato il finale e se n\'è andata dal palco, dalla porta, e dal nostro abbonamento. Finalmente ci è piaciuta.' : 'La protagonista ci sembra poco credibile come principessa. Glielo abbiamo scritto. Ha risposto che lo pensa anche lei.'}`],
      ['Cronaca rosa', () => fatto('fiori') ? F('f_detto') ? 'Alla porta del teatro, un biglietto. Dice solo «Anemone». Abbiamo chiesto alla suggeritrice se fosse per lei. Ha risposto a memoria, per la prima volta con parole sue: «Sì.»' : 'I fiori alla porta del teatro hanno adesso un nastro giallo. Sappiamo di chi sono. Non lo scriviamo: siamo un giornale, mica delle bestie.' : 'Ogni notte qualcuno lascia fiori alla porta del teatro, senza biglietto. La redazione ha messo un cronista di guardia. Il cronista si è addormentato. Aveva dei fiori in mano anche lui.'],
      ['Al circo', 'I gemelli Serafini fanno un numero solo, in due. Chi c\'è stato non sa dire quale dei due applaudiva. Biglietto intero per tutti: non si fanno sconti a nessuno, nemmeno a chi si ferma sulla porta.'] ] },
    { id: 'a2', se: () => F('fine3') || F('cap4'), t: 'Edizione dopo mezzanotte', nota: 'Le due corone sono sospese fino a quando non si capisce chi le stampa.', pezzi: [
      ['Specchi, si raccolgono i pezzi', 'La mattina dopo il Ballo c\'erano schegge fino al canale largo. Chi ne ha portata a casa una dice che non riflette bene: ci si vede sempre un po\' prima.'],
      ['La signora Corsaro', () => F('verita') === 'livia' ? 'Ha chiuso il Banco per un giorno, il primo in quarant\'anni. Ha voluto rileggere da sola tutti i registri. Quando ha riaperto, il grano costava la metà. Non ha spiegato niente, e ha pagato il caffè.' : 'Nei registri del Banco c\'è una firma che nessuno sa leggere. La signora Corsaro la prende per stanchezza. Il cassiere ha chiesto di lavorare con la porta aperta.'],
      ['Oggetti smarriti', () => fatto('mezze') ? 'Tre cittadini segnalano di avere in tasca esattamente quello che avevano prima. Le guardie indagano.' : 'In città si ruba a metà. La redazione chiede al ladro di decidersi.'],
      ['Manca un\'attrice', () => c('amalia') ? 'Alla Principessa hanno trovato una sostituta: una pianta. In sala si piange lo stesso. L\'attrice, dicono, adesso recita dove non c\'è il sipario.' : 'La compagnia del teatro cerca una protagonista. Requisiti: voce, memoria, poca pazienza per i finali.'],
      ['Al circo', () => `Il tendone è chiuso. Sulla porta un cartello: «Torniamo subito.» I bambini passano ogni sera a controllare.${F('melaSalva') ? ' Ieri qualcuno ha giurato di avere visto due gemelli e due ombre.' : ''}`] ] },
    { id: 'a3', se: () => F('cap5'), t: 'Edizione', nota: '                    ', pezzi: [
      ['È nevicato', 'Non è neve. Non è fredda e non si scioglie. Copre le insegne, una per volta, cominciando dai nomi.'],
      ['Redazione', 'Stamattina in redazione c\'erano undici scrivanie e otto persone. Tutti e otto sono sicuri che siamo sempre stati otto. Le altre tre tazze sono ancora calde.'],
      ['Correzione', 'Ieri abbiamo scritto che la città si chiama Altariva. Ci dicono che è giusto. Lo riscriviamo: Altariva. Tagliate questo pezzo e tenetelo in tasca.'],
      ['Per chi legge', () => F('luci') === 'spegni' ? 'Se vi ricordate di qualcuno, chiamatelo. Non importa per che cosa. In montagna c\'è gente che lo fa tutte le sere, sotto undici luci.' : 'Se vi ricordate di qualcuno, chiamatelo. Non importa per che cosa. In montagna c\'è gente che lo fa tutte le sere, con tutte le luci accese.'] ] },
  ] },
};
export const escono = m => S.storia ? [] : EDICOLE[m]?.numeri.filter(n => n.se()) || [], lettoE = n => !!S.flags.edicole?.includes(n.id), nuoviE = m => escono(m).filter(n => !lettoE(n));
export const segnaE = n => { if (!lettoE(n)) (S.flags.edicole ||= []).push(n.id); };

// ---------------------------------------------------------------- L'edicola nella mappa: compare da sola, e il segno resta finché c'è un numero mai letto
FOOT.edicolaG = [1, 1];
PROPS.edicolaG = () => mk(44, 50, p => {
  p.rect(6, 16, 32, 32, '#7a5a44', { ny: .1, tex: .15 }); p.rect(9, 20, 26, 13, '#3a2c28'); p.rect(6, 33, 32, 3, '#a67c58');
  for (const [i, k] of ['#efe6d2', '#e4d8be', '#efe6d2', '#dccfb2'].entries()) { p.rect(10 + i * 6, 22 + i % 2, 5, 9, k); p.rect(11 + i * 6, 24 + i % 2, 3, 1, '#5a4a44'); p.rect(11 + i * 6, 26 + i % 2, 3, 1, '#a8988a'); }
  p.shape(1, 5, 43, 17, '#c8503f', (x, y) => { const w = 12 + (y - 5) * .8; return Math.abs(x - 22) > w ? null : [(x - 22) / w * .6, .6]; }); for (let i = 0; i < 4; i++) p.rect(8 + i * 8, 14, 4, 3, '#efe6d2');
  p.rect(12, 38, 20, 7, '#efe6d2'); p.rect(14, 40, 16, 1, '#4a3a38'); p.rect(14, 42, 11, 1, '#8a7a70');
});
const una = STORY.dress;
STORY.dress = (m, W) => {
  una(m, W); const E = EDICOLE[m]; if (!E || S.storia || !W.stage) return; const p = W.stage.addProp('edicolaG', E.x, E.y, { id: 'edicolaG' }), segna = () => { p.segno = nuoviE(m).length ? 1 : 0; }; segna();
  p.act = { l: 'Leggi', run: async C => { if (!F('edi_' + m)) { S.flags['edi_' + m] = 1; C.scene(); await D(C, E.dice); C.end(); } await (await import('../bacheca.js')).edicola(m); segna(); C.save(); } };
};
