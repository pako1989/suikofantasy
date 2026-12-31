// Cose spaiate, capitolo 4: Orario d'ufficio. ATTENZIONE: viene dopo «Il mondo dopo» e i capitoli 1-3, e ne contiene la trama.
// Vera entra dalla porta azzurra e la scambiano per la supplente (sportello.js). Per trovare dov'è una metà ci vuole una luce, e quella luce è una sera di qualcuno.
// Fermi: in «Trenta sere» (story37.js) la discarica, il dito sul naso, le due bugie, «Non che ti importi», «Ho risposto, non è uscito niente», l'uomo coi capelli rossi. In story4.js la Dodici, le duecentodue, «le pietre che vogliono non si consumano, bisogna chiedere». In finali.js (Silenzio) l'ultima domanda di Latta e la risposta.
// Trentatré anni avanti: nel mondo «venti» timbra Latta, nel mondo «silenzio» timbra Teo, che ha quarantotto anni, con la bobina di Latta nella lampada.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { visti, scrivi } from './finali.js';
import { chiudi, storia } from './storie.js';
import { sportello } from '../sportello.js';

export const PALCHI55 = {};
const palco = (C, id) => PALCHI55[id](C), V = () => S.flags.mondo === 'venti';
export const NOMI55 = { get doraUf() { return S.flags?.doraUf ? 'Dora' : 'L\'impiegata'; }, vecUf: 'Dora, più vecchia', lattaUf: 'Latta', teoUf: 'Teo', rossoUf: 'Numero zero', achilleUf: 'Achille Broda', livioUf: 'Livio', altroUf: 'L\'altra riva' };
export const atto = () => S.flags?.attoUf || 0, visto = k => !!S.flags?.visUf?.[k], visteDi = a => Object.keys(COSE55).filter(k => COSE55[k].a === a), quante = a => visteDi(a).filter(visto).length;
export const votoUf = k => S.flags?.sportUf?.[k] ?? 0, chiesto = () => F('chiestoUf'), luci = () => S.flags?.luciUf ?? 9;
// Chi timbra: una battuta per mondo
const chi = (u, f, latta, teo) => V() ? `lattaUf ${u}| ${latta}` : `teoUf ${f}| ${teo}`;

// ================================================================ Lo sportello
export const CLIENTI = {
  achille: { titolo: 'Numero nove', chi: 'achilleUf', par: 2, dice: '«Buonasera. Mi manca una cosa. Uguale a quella che ho già, ma dall\'altra parte.»', giusta: 'piatto',
    schede: { piatto: { n: 'Piatto da banda', t: ['di ottone', 'grande', 'suona in piazza'] }, vassoio: { n: 'Vassoio', t: ['di ottone', 'grande', 'sta in cucina'] }, campana: { n: 'Campanella', t: ['di ottone', 'piccola', 'sta in stalla'] }, gemello: { n: 'Gemello da polso', t: ['di ottone', 'piccolo', 'si porta addosso'] },
      coperchio: { n: 'Coperchio', t: ['di ferro', 'grande', 'sta in cucina'] }, tamburo: { n: 'Pelle di tamburo', t: ['di capra', 'grande', 'suona in piazza'] }, bacchetta: { n: 'Bacchetta', t: ['di legno', 'piccola', 'suona in piazza'] }, ruota: { n: 'Ruota', t: ['di legno', 'grande', 'sta sotto un carro'] } },
    domande: [{ t: 'Di che cosa è fatta?', r: '«Se non la strofino diventa verde. Col limone torna giovane. Io ci ho provato, col limone. Niente.»', si: ['piatto', 'vassoio', 'campana', 'gemello'], no: 'Diventa verde l\'ottone, e basta.' }, { t: 'È grande?', r: '«Una volta, sotto la pioggia, ci ho riparato un clarinetto. Con il clarinettista.»', si: ['piatto', 'vassoio', 'coperchio', 'tamburo', 'ruota'], no: 'Una cosa piccola non ripara nessuno.' }, { t: 'Dove la usava?', r: '«In piedi, la domenica, in fondo. Dietro quelli coi baffi.»', si: ['piatto', 'tamburo', 'bacchetta'], no: 'La domenica, in piedi, in fondo: è una banda in piazza.' }, { t: 'Da quando le manca?', r: '«Da marzo. Prima facevo *tsciaf*. Da marzo faccio *tsì*.»', si: ['piatto', 'vassoio', 'campana', 'coperchio'], no: 'Il legno e la pelle non fanno *tsì*. Il metallo sì.' }],
    fatto: '«Il sinistro! Lo sapevo, che era il sinistro. È sempre stato quello più timido.»' },
  livio: { titolo: 'Numero dieci', chi: 'livioUf', par: 2, dice: '«Io la mia metà ce l\'ho. La dico tutte le notti. È l\'altra che non arriva più.»', giusta: 'parola',
    schede: { parola: { n: 'Parola d\'ordine', t: ['sottovoce', 'ce l\'ha chi sta di fronte', 'di notte'] }, ninna: { n: 'Ninna nanna', t: ['sottovoce', 'ce l\'ha chi sta accanto', 'di notte'] }, segreto: { n: 'Segreto', t: ['sottovoce', 'ce l\'ha chi sta accanto', 'quando capita'] }, scusa: { n: 'Scusa', t: ['sottovoce', 'ce l\'ha chi sta di fronte', 'quando capita'] },
      brindisi: { n: 'Brindisi', t: ['a voce alta', 'ce l\'ha chi sta di fronte', 'a tavola'] }, barzelletta: { n: 'Barzelletta', t: ['a voce alta', 'ce l\'ha chi sta accanto', 'quando capita'] }, ordine: { n: 'Ordine', t: ['a voce alta', 'ce l\'ha chi comanda', 'all\'alba'] }, notte: { n: 'Buonanotte', t: ['sottovoce', 'ce l\'ha chi sta accanto', 'di notte'] } },
    domande: [{ t: 'Come si dice?', r: '«Piano. Però deve arrivare fino all\'altra riva. È una questione di fiato.»', si: ['parola', 'ninna', 'segreto', 'scusa', 'notte'], no: 'Ha detto piano. Questa si dice forte.' }, { t: 'Chi ha l\'altra metà?', r: '«Uno che non ho mai visto in faccia. So che ha la tosse, e che a dicembre gli hanno dato i guanti.»', si: ['parola', 'scusa', 'brindisi'], no: 'C\'è un fiume in mezzo: non gli sta accanto, gli sta di fronte.' }, { t: 'Quando serve?', r: '«Al secondo turno. Quando si vedono le stelle e non si vedono più le scarpe.»', si: ['parola', 'ninna', 'notte'], no: 'Il secondo turno è di notte.' }, { t: 'E se non arriva?', r: '«Allora dovrei sparare.»', si: ['parola', 'ordine'], no: 'Per una cosa così non si spara a nessuno.' }],
    fatto: '«Chi va là. Lui dovrebbe dire: *solo l\'acqua.* Non l\'avevamo deciso. Era venuto da solo.»' },
  rosso: { titolo: 'Numero zero', chi: 'rossoUf', par: 3, dice: '«Scusi. Cercavo una cosa. Ce l\'avevo *adesso*.»', giusta: 'domanda',
    schede: { domanda: { n: 'Domanda', t: ['una parola', 'la dice chi aspetta', 'all\'ora di cena'] }, invito: { n: 'Invito a cena', t: ['una parola', 'la dice chi arriva', 'all\'ora di cena'] }, nome: { n: 'Nome di bambino', t: ['una parola', 'la dice chi aspetta', 'a qualunque ora'] }, addio: { n: 'Addio', t: ['una parola', 'la dice chi parte', 'sulla porta'] },
      coperto: { n: 'Piatto coperto', t: ['un oggetto', 'lo tiene chi aspetta', 'all\'ora di cena'] }, cacciavite: { n: 'Cacciavite', t: ['un oggetto', 'lo tiene chi lavora', 'a qualunque ora'] }, canzone: { n: 'Canzone', t: ['tre note', 'la fischia chi lavora', 'a qualunque ora'] }, cena: { n: 'Cena rimasta in tasca', t: ['un oggetto', 'la tiene chi parte', 'sulla porta'] } },
    domande: [{ t: 'Che cos\'è?', r: '«È corta. Una parola. Ce l\'avevo in bocca, e si è spento tutto.»', si: ['domanda', 'invito', 'nome', 'addio'], no: 'Sta in bocca, ed è una parola.' }, { t: 'Chi dovrebbe dirla?', r: '«Uno che è rimasto a casa. Guarda l\'ora, e poi guarda la porta.»', si: ['domanda', 'nome', 'coperto'], no: 'È di chi aspetta, non di chi arriva o di chi va via.' }, { t: 'Quando serve?', r: '«Quando uno torna tardi, con le mani fredde, e dice che non ha fame.»', si: ['domanda', 'invito', 'coperto'], no: 'Uno torna, e dice che non ha fame: è ora di cena.' }, { t: 'Che cos\'ha in mano?', r: '«Niente. Cerco un cacciavite.» Ha in mano un cacciavite.', si: ['domanda', 'invito', 'nome', 'addio', 'coperto', 'canzone', 'cena'], no: 'Quello ce l\'ha. È l\'unica cosa che ha.' }],
    fatto: '«La prima metà me la ricordo. Fa così: *hai già*.»' },
};
async function servi(C, k) { const r = await sportello(CLIENTI[k]); (S.flags.sportUf ||= {})[k] = r.v; return r.v; }

// ================================================================ Le cose da guardare. a: 0 l'ufficio, prima; 1 l'ufficio, dopo
export const COSE55 = {
  quadro: { a: 0, l: 'Guarda', t: `| Un pannello di legno con trenta lampadine, piccole come ceci. Otto sono accese. Le altre ventidue no.
    vera n| Otto. Dieci minuti fa erano nove. Le conto sempre, le cose che si spengono.
    doraUf n| Ah, quello. È vecchio. Ogni tanto se ne va una.
    vera n| Ogni tanto quando?
    doraUf n| Quando si trova qualcosa.
    @wait 700
    | L'impiegata lo dice e continua a mettere in ordine le matite. Vera invece resta lì. Ci sono frasi che uno dice per anni senza sentirle.` },
  guanti: { a: 0, l: 'Guarda', t: `| Due guanti bianchi, appesi a due ganci. Sopra c'è un cartello: «Dotazione. Non perdere».
    doraUf n| Sono per le cose delicate. Io li perdo sempre.
    vera n| Tutti e due?
    doraUf f| No. Uno solo. Non è strano? Uno pensa che perdere un paio sia più facile.
    | Vera avvicina il taccuino al guanto sinistro. Ieri sera ne ha visto uno così, molto da vicino. Era più consumato. Aveva una bruciatura sul pollice.
    | Questo la bruciatura non ce l'ha. *Ancora*, scrive Vera. Poi guarda quella parola, e non le piace.` },
  tavola: { a: 0, l: 'Guarda', t: () => `| In fondo alla stanza c'è una tavola apparecchiata per due. Due piatti, due bicchieri. ${V() ? 'Uno dei bicchieri è pieno d\'olio per macchine.' : 'Uno dei piatti è pulito come uno che non è mai stato usato.'}
    vera n| Lei cena qui?
    doraUf n| No, io torno a casa. È per *di là*. Alle otto in punto si chiude, qualunque cosa succeda. Una volta c'era un signore con mezzo pianoforte. Fuori anche lui.
    vera n| Chi c'è, di là?
    doraUf n| Il direttore. Timbra.
    vera n| Com'è?
    doraUf n| Puntuale.` },
  spago: { a: 0, l: 'Guarda', t: `| Un rocchetto di spago azzurro, alto come una bambina. Accanto ci sono dei pacchetti già legati. I fiocchi sono tutti uguali: grandi, storti, con un'orecchia sola.
    vera n| Li fa lei?
    doraUf f| Me l'ha insegnato una signora, da piccola. L'altra orecchia, diceva, è di chi lo apre.
    vera n| Zaira.
    @emote doraUf !
    doraUf s| La conosce?!
    vera n| Prende il tè da me il giovedì. Ruba i cucchiaini, ma li riporta.
    | L'impiegata la guarda, e per la prima volta la guarda davvero: gli occhiali, il camice, la scarpa sola. Poi si mette a contare le matite, molto in fretta.` },
  lampada: { a: 0, l: 'Guarda', t: () => `| Accanto alla grata c'è una lampada azzurra. È spenta. Il vetro è ancora tiepido.
    | Vera ci appoggia l'orecchio. Lo fa con tutte le lampade. Di solito non succede niente.
    vera s| ...
    doraUf n| È per cercare. Si mette la scheda sotto la luce, e di là vedono dove sta l'altra metà. Poi si spegne da sola.
    vera t| ${V() ? 'È un\'ecolite.' : 'È un\'ecolite. Nel mio mondo non parlano da un pezzo. Questa sì.'}
    doraUf n| Una che?
    vera n| Una pietra che si ricorda. Se la si usa, fa luce. E dopo non si ricorda più.
    @wait 900
    vera t| Lo so perché l'ho fatto io. Duecentodue volte. Non lo sapevo. Poi una ragazza mi ha spiegato come si fa, ed era semplice. *Si chiede.*` },
  non: { a: 1, l: 'Guarda', t: () => `| Il cassetto più vecchio. Il legno è chiaro, l'etichetta è quasi cancellata. «NON», c'è scritto, e poi una macchia.
    doraUf n| Quello è sempre stato lì. È la prima sera. Dentro c'è una voce che dice: «Non che ti importi».
    vera n| E l'altra metà?
    doraUf n| Mai trovata. Il direttore dice che la risposta c'è stata. Ma non è uscita.
    vera n| In che senso, non è uscita?
    ${V() ? 'doraUf n| Non aveva ancora la voce. Ha risposto lo stesso. E l\'altro non l\'ha mai saputo.' : 'doraUf t| Latta non aveva ancora la voce. Ha risposto lo stesso. E il direttore l\'ha saputo troppo tardi: gliel\'ha detto il cassetto.'}
    @wait 900
    | Vera non scrive niente. Questa se la vuole ricordare a mente.` },
};
export const GIA = { quadro: () => `Trenta lampadine. Accese: ${luci()}.`, guanti: () => atto() ? 'Un guanto solo. L\'altro gancio è vuoto.' : 'Due guanti. «Non perdere.»', tavola: () => 'Una tavola per due. Le posate sono dritte come righelli.', spago: () => 'Un fiocco con un\'orecchia sola. L\'altra è di chi lo apre.', lampada: () => atto() ? 'Un filo strappato. La lampada ce l\'ha in braccio lei, e per ora nessuno gliela chiede.' : 'Il vetro è tiepido. Si ricorda ancora qualcosa.', non: () => '«NON», e poi una macchia. È la prima sera.' };
export const meta = () => F('rivaUf') && !atto() ? 'Le sette e mezza. L\'impiegata riordina i cassetti: parla con lei' : atto() === 0 ? quante(0) < 3 ? `Pausa di cinque minuti: guardati intorno\nCose viste: ${quante(0)} su ${visteDi(0).length}` : `Quando vuoi, di' all'impiegata di chiamare il prossimo\nCose viste: ${quante(0)} su ${visteDi(0).length}` : !F('rossoVistoUf') ? 'C\'è ancora un cliente seduto. Forse' : !visto('non') ? 'Guarda il cassetto più vecchio' : 'Bussa alla grata';

// ================================================================ 1. La supplente
export async function inizio(C) {
  await C.card('Cose spaiate', 'Capitolo quattro: Orario d\'ufficio', 3600); await palco(C, 'entrata'); C.music('memoria'); S.flags.luciUf = 9; await C.fade(0, 1200); const w = visti();
  await D(C, `| Una stanza lunga, piena di cassetti fino al soffitto. Una fila di sedie spaiate. In fondo un banco, e nel banco una grata.
    | ${w.spaiate ? 'Da qualche mese' : 'Da qualche mese, in giro per il mondo, spariscono le metà delle cose. E a chi le perde arriva un cartellino azzurro. Zaira ne ha avuto uno, poi Brando, poi il capitano. Da qualche mese'} Vera voleva vedere chi li scrive. Ieri notte, a Treluci, ha trovato il suo: «Lumen, Vera. Manca la dodici». E una porta dove non c'era un muro.
    | Ha il tè in una scarpa. L'altra è nel forno, a casa. Trentatré anni fa, se il timbro dice il vero.
    @sfx bell
    vera n| Prendere il numero. Giusto. Ci vuole metodo.
    | La macchinetta fa *cric*. Esce un biglietto. Dodici.
    vera n| ...È una coincidenza. Le coincidenze esistono. Sono una su dodici.
    @wait 500 ; sfx door
    doraUf s| Ah, eccola! Meno male! È lei la supplente?
    vera n| No. Sono una scienziata. Ho una scheda con un errore di trentatré anni.
    doraUf f| Perfetto. Sa contare.
    vera n| Molto bene, ma...
    doraUf n| Si metta questo.
    | È una visiera verde. Vera la guarda da sotto, da sopra, e poi la mette, perché nessuno le aveva mai dato una divisa.
    doraUf n| Sono sola da stamattina, ho numeri fino al quaranta, e di là non si fermano nemmeno per il tè.
    vera s| Nemmeno per il *tè*?`);
  await D(C, `@walk vera 13.6 7.8 60 ; walk doraUf 11.2 6.4 60
    doraUf n| Funziona così. Chi viene qui ha perso metà di qualcosa. Chiedergli che cosa non serve: non lo sanno mai. Sanno dire com'*era*.
    doraUf n| Lei fa le domande, e abbassa le schede che non vanno. Quando ne resta una, la passa di qua.
    | Indica la grata. È piccola, fitta, di ottone. Dietro c'è luce, e un rumore. *Toc.* Una pausa. *Toc.*
    vera n| Un timbro ogni quattro secondi. Preciso al decimo. Non è una mano.
    doraUf n| È il direttore.
    @wait 500
    | L'impiegata cerca nella pila, con due guanti bianchi, e intanto parla da sola come quasi tutti.
    doraUf n| Acqua. Acqua. Acqua... Fuochino!
    @emote vera !
    | Vera alza la testa. Ha già sentito qualcuno contare così. Era ieri. Era una voce molto più vecchia.
    doraUf f| Numero nove!`);
  C.spawn('achilleUf', 8, 12, 'up'); await D(C, `@walk achilleUf 11.2 10.2 60
    | Un signore in divisa da banda, con gli alamari e un piatto d'ottone sotto il braccio. Uno.
    achilleUf n| Buonasera. Achille Broda, Regia Banda di Ponteluce. Sono morto da poco?
    vera s| Prego?
    achilleUf n| No, dico. È uno di quei posti?
    doraUf n| È un ufficio, signor Broda.
    achilleUf t| Ah. Peggio.`);
  const v = await servi(C, 'achille'); await D(C, ['doraUf n| ...Ci siamo arrivati. Con il giro lungo. Ma ci siamo arrivati.', 'doraUf f| Niente male, per una supplente.\nvera n| Non sono la supplente.', 'doraUf s| Al primo colpo! Io ci metto sempre un quarto d\'ora, con la banda!\nvera n| Ha detto «tsì». Il resto era conferma.'][v]);
  await prima(C);
}
// La lampada accesa: una sera va via
async function prima(C) {
  await D(C, `doraUf n| Adesso guardi. Questa è la parte bella.
    | Infila la scheda sotto una lampada azzurra, accanto alla grata. Gira la chiavetta.
    @sfx bolt ; flash
    | La luce si allarga sul muro. Per un momento i cassetti non ci sono più.`);
  await C.fade(1, 500); await palco(C, 'seraUno'); C.music('ninna'); await C.fade(0, 700); await D(C, `| È sera. Una discarica. Un ragazzo con gli occhiali tiene la lingua fra i denti, e avvita. Davanti a lui c'è un automa seduto, con un braccio solo.
    teo n| Prova. Uno, due...
    @sfx bolt ; emote teo !
    teo s| ...
    @wait 600
    teo r| Hai fatto *din!* Sul mio naso!
    | Ride. È una risata con un piccolo grugnito in mezzo, di quelle che uno impara a non fare davanti agli altri. Dura quattro secondi.
    @wait 500
    vera f| ...Quello è Teo. È *Teo*. Quanti anni avrà, tredici?
    | Il ragazzo si sbianca ai bordi, come una carta lasciata al sole. Poi le mani, il cacciavite, l'automa. La risata va via per ultima.`);
  await C.fade(1, 700); await palco(C, 'sala'); C.music('memoria'); await C.fade(0, 700); S.flags.luciUf = 8; C.spawn('achilleUf', 11.2, 10.2, 'up'); await D(C, `| La lampada è spenta. Sul muro sono tornati i cassetti. Dalla grata esce la scheda, timbrata. *Toc.*
    doraUf n| «Solaio della scuola di Ponteluce, dietro il mappamondo.» Visto? Trovato.
    achilleUf s| Il mappamondo! L'ho prestato alla maestra. Per fare la luna!
    | Se ne va facendo *tsì*, tutto contento. Domenica farà *tsciaf*.
    @wait 700
    vera n| Che cos'era, quello?
    doraUf n| Quello che?
    vera n| La sera. Sul muro. C'era un ragazzo che rideva.
    @wait 600
    doraUf n| Io da qui vedo solo la schiena della lampada.`); C.remove('achilleUf');
  await D(C, `| Diciannove anni di servizio, e nessuno le ha mai detto di girarsi.
    doraUf n| Cinque minuti di pausa. Si guardi pure intorno. Non tocchi il cassetto in fondo.`); C.obj(meta());
}

// ================================================================ 2. Il numero dieci
export const prossimo = async C => { if (quante(0) < 3) return D(C, `doraUf n| Tre minuti. La pausa è sacra. Lo dice il regolamento, l'ho scritto io.`); if (await C.choose(visto('lampada') ? 'Si chiama il numero dieci?' : 'Si chiama il numero dieci? La lampada accanto alla grata, Vera non l\'ha ancora guardata.', ['Avanti il prossimo', 'Ancora un momento']) === 0) return 'dieci'; };
export async function dieci(C) {
  await palco(C, 'sala'); C.music('lama'); await C.fade(0, 600); await D(C, `doraUf n| Numero dieci!
    @wait 500
    | Non si alza nessuno. In compenso si alza la posta. Tutta.
    @sfx wind ; shake .4
    doraUf s| Oh no. I solleciti.
    vera n| I che?
    doraUf n| Il numero dieci aspetta da tre anni. Dopo un po' le lettere si arrabbiano. Si piegano da sole.
    | Hanno le ali, un becco, e la scritta «SECONDO AVVISO».
    vera n| Interessante. Mordono?
    doraUf n| Tagliano. È carta.
    vera n| Lei sa combattere?
    doraUf d| Lavoro allo *sportello*.`);
  await C.battle('sollecitiUf'); C.music('triste'); C.spawn('livioUf', 11.2, 10.2, 'up'); await D(C, `| L'ultimo sollecito si apre, si stira, torna una lettera. Sotto le sedie c'era qualcuno. È un soldato molto giovane, con la neve sulle spalle. La neve non si scioglie.
    livioUf n| Scusate. Non volevo disturbare. Aspettavo che gridasse più forte.
    doraUf n| Da *tre anni?*
    livioUf n| Sono di guardia. Siamo abituati.
    vera n| Di che anno è, lei?
    livioUf n| Della guerra.
    | Non dice quale. Vera si toglie la visiera, e poi se la rimette.`);
  const v = await servi(C, 'livio'); await D(C, ['livioUf n| Ci è arrivata. Anche lui, le prime volte, sbagliava.', 'vera n| Una parola d\'ordine a metà. Fra due che dovrebbero spararsi.\nlivioUf n| Eh. Lo so. Non lo dica a nessuno.', 'vera t| «Dovrei sparare.» Ho smesso di cercare lì. Le altre domande le ho risparmiate.\nlivioUf n| Grazie.'][v]);
  let r = 0; if (visto('lampada')) { await D(C, `| L'impiegata prende la scheda. Allunga la mano verso la chiavetta della lampada.
    vera d| Aspetti.
    doraUf n| Che c'è?
    vera n| Le luci sul pannello sono otto. Se la gira, diventano sette. È una sera di qualcuno. Fa luce una volta, e poi non è mai successa.
    @wait 800
    doraUf s| Ma... lui è lì che aspetta. Da tre anni.
    | Livio guarda la lampada. Poi guarda l'orologio, che dice le sette. Ha un turno.`);
    r = await C.choose('Girare la chiavetta costa una sera. A chiedere, forse non risponde nessuno.', ['Bussare alla grata, e chiedere', 'Girare la chiavetta: lui aspetta da tre anni']); r = r ? 0 : 1; }
  if (r) await chiede(C); else await gira(C);
  await riva(C); set('rivaUf'); C.obj(meta());
}
async function gira(C) {
  await D(C, `| La chiavetta fa *clic*.
    @sfx bolt ; flash`); await C.fade(1, 500); await palco(C, 'seraDue'); C.music('ninna'); await C.fade(0, 700); await D(C, `| È sera. Piove. Il ragazzo ha aperto un ombrello sopra l'automa, e non sopra di sé.
    teo t| Il braccio l'ho disegnato dritto. L'ho montato dritto. È venuto storto.
    @wait 500
    teo f| Mi piace di più.
    | Si addormenta seduto, con la testa contro quel braccio. Piove dappertutto, tranne lì.
    @wait 700
    | Poi smette di piovere. Non perché è finita la pioggia.`);
  await C.fade(1, 700); S.flags.luciUf = 7; await palco(C, 'sala'); C.music('triste'); C.spawn('livioUf', 11.2, 10.2, 'up'); await C.fade(0, 700); await D(C, `| Sul pannello le luci sono sette. ${visto('lampada') ? 'Vera lo sapeva. Lo scrive lo stesso, con la data.\n    vera c| Duecentotré.' : 'Vera le conta due volte. Poi appoggia il palmo sul vetro della lampada. Trema.\n    vera t| La conosco, questa luce. È un\'ecolite. L\'abbiamo *consumata.*'}
    @sfx bell`);
}
async function chiede(C) {
  set('chiestoUf'); await D(C, `| Vera va alla grata. Bussa con due nocche, come alla porta di uno che dorme.
    vera n| Mi scusi. Dottoressa Lumen. Avrei bisogno di una luce. Prima, però, volevo sapere se le va.
    @wait 1200
    | Il timbro si ferma. È la prima volta in diciannove anni. Nel silenzio si sente l'impiegata deglutire.
    doraUf s| Che cosa ha *fatto?*
    @wait 1000
    | Dalla fessura esce un foglietto. La scrittura preme sempre uguale. «NESSUNO LO AVEVA MAI CHIESTO.» Poi ne esce un altro. «SÌ. A UNA CONDIZIONE. GUARDATELA IN DUE.»
    vera n| Venga qui.
    doraUf n| Io?
    vera n| Si giri. Dall'altra parte. Ecco.
    @sfx bolt ; flash`); await C.fade(1, 500); await palco(C, 'seraDueB'); C.music('ninna'); await C.fade(0, 700); await D(C, `| È sera. Piove. Il ragazzo ha aperto un ombrello sopra l'automa, e non sopra di sé.
    teo t| Il braccio l'ho disegnato dritto. L'ho montato dritto. È venuto storto.
    @wait 500
    teo f| Mi piace di più.
    | Si addormenta seduto, con la testa contro quel braccio. Piove dappertutto, tranne lì.
    @wait 900
    doraUf t| ...È bellissimo. Chi sono?
    vera n| Guardi il braccio.
    doraUf s| Oh.
    @wait 700
    | Aspettano che la sera si sbianchi ai bordi. Non lo fa. Piove ancora un po', senza fretta. Poi qualcuno spegne, come si spegne in una stanza dove si torna.`);
  await C.fade(1, 700); await palco(C, 'sala'); C.music('speranza'); C.spawn('livioUf', 11.2, 10.2, 'up'); await C.fade(0, 700); await D(C, `| Sul pannello le luci sono otto.
    doraUf s| Non se n'è andata! Se ne va *sempre!*
    vera n| Una pietra costretta si brucia. Una pietra che vuole, no. È l'unica cosa importante che ho scoperto, e l'ha scoperta una ragazza.
    @wait 500
    vera n| E poi adesso quella sera la sa anche lei. Provi a dimenticarsela.
    @sfx bell`);
}
async function riva(C) {
  await D(C, `| Dalla grata esce la scheda. *Toc.* L'impiegata la legge, e la gira verso il soldato senza dire niente.
    | «*Altra riva. Stesso posto. Ha perso la voce: tosse. Stanotte scrive.*»`);
  await C.fade(1, 700); await palco(C, 'fiume'); C.music('brina'); await C.fade(0, 1000); await D(C, `| Un fiume, di notte. Da una parte Livio. Dall'altra una sagoma, con una sciarpa fino agli occhi.
    livioUf n| Chi va là?
    @wait 1100
    | L'altro alza un pezzo di cartone. Ci ha scritto sopra con il carbone, grande, storto.
    | «SOLO L'ACQUA.»
    @wait 800
    livioUf f| ...Ti hanno dato gli sciroppi?
    | Il cartone si gira. Dietro c'è scritto: «FANNO SCHIFO».
    @wait 900
    | Nessuno dei due spara. Non lo racconteranno mai. È per questo che nei libri manca.`); await C.fade(1, 900);
}

// ================================================================ 3. Un guanto solo
export const fuochino = async C => { if (await C.choose('L\'impiegata ha in mano la scheda di Livio e guarda i cassetti aperti.', ['Aiutarla a riordinare', 'Non ancora']) === 0) return 'guanto'; };
export async function guanto(C) {
  await palco(C, 'furto'); C.music('lama'); await C.fade(0, 800); await D(C, `| Le sette e mezza. L'impiegata sta mettendo la scheda di Livio nel cassetto degli appaiati, quando sente un rumore alle sue spalle. Un rumore di qualcuno che non vuole fare rumore.
    voceCs n| Acqua.
    @emote doraUf !
    voceCs n| Acqua, acqua...
    vera d| Buonasera, signora. Lei ieri mi ha detto che ci conoscevamo. Non ancora, però. Ci ho pensato tutta la notte.
    voceCs s| Uffa. Lei doveva arrivare *dopo*.
    | Il cappuccio è vicino alla lampada. Un guanto bianco, uno solo, con una bruciatura sul pollice, tiene già la chiavetta.
    doraUf a| Quella è dell'ufficio! Chi è lei?
    voceCs t| ...Avevo i capelli così belli. Non me lo ricordavo.
    @wait 900
    vera n| Signorina. Come si chiama?
    doraUf n| Che c'entra?
    vera n| Come si chiama?
    doraUf n| Dora.
    vera n| E chi le ha insegnato a contare «acqua, acqua, fuochino»?
    doraUf n| Nessuno. È nascondino. Io a nascondino vinco sem...
    @wait 1200
    | Si ferma. Guarda il guanto. Guarda i suoi ganci: ce n'è uno vuoto. Guarda la mano nuda, l'altra, piena di macchie. Ha la stessa cicatrice sul gomito, di quando il ponte.
    voceCs n| Fuoco.`);
  set('doraUf'); await C.fade(1, 350); await palco(C, 'dore'); await C.fade(0, 500); await D(C, `| La signora si abbassa il cappuccio. Avrà ottant'anni. Ha gli occhi di una bambina che conta fino a cento.
    vecUf n| Ciao, Dora. Stai dritta con la schiena. Poi ti fa male.
    doraUf s| No. No no no. Io non *rubo*.
    vecUf n| Non ancora. Cominci stasera.
    @wait 800
    vecUf t| Fra poco guardi quel pannello, e capisci. Ogni volta che facciamo contento qualcuno, si spegne lui. Ne restano sette, otto. E allora provi a trovare le cose più piano. Poi provi a non trovarle. Ma quelli tornano, tornano sempre, hanno il *numero*.
    vecUf t| E una sera ne resta una. Il cassetto in fondo. Tu gli dici: basta, chiudiamo. E lui dice: «C'È ANCORA UN SIGNORE SEDUTO».
    @wait 1100
    doraUf t| E poi?
    vecUf t| E poi niente. Alle otto non si è seduto nessuno.
    @wait 900
    vecUf d| Allora ho pensato: se le metà non si trovano, lui resta. Basta tenerle lontane. Quarant'anni, che le sposto. So tutte le porte. Una cosa sola non sono mai riuscita a prendere.
    | La mano si stringe sulla lampada.
    vera n| Signora. Posso farle una domanda tecnica?
    vecUf a| No!
    vera n| In quarant'anni. *Glielo ha chiesto?*
    @wait 1200
    vecUf s| ...Che cosa?
    vera n| Se voleva.
    | La vecchia apre la bocca. La chiude. Poi tira, con tutte e due le mani, e il filo della lampada si strappa dal muro.
    @sfx smash ; shake .9 ; wait 300
    | Si spegne tutto. Trentatré anni di domande senza risposta si alzano dagli scaffali, tutte insieme, e cercano qualcuno con cui parlare.
    doraUf s| La Pratica Inevasa! Credevo che fosse una *leggenda!*
    vecUf t| Ops.`);
  await C.battle('praticaUf'); C.music('triste'); await palco(C, 'dopo'); await C.fade(0, 700); await D(C, `| La Pratica si siede, si sgonfia, e diventa una pila di fogli. Alta, ma una pila. In cima ce n'è uno solo. Dice: «E io?».
    doraUf n| ...Poverina.
    | Dora lo prende, lo timbra «Ricevuto», e lo mette sul suo tavolo. Per primo.
    @wait 700
    | La vecchia è seduta per terra con la lampada in braccio. Non l'ha rotta. La tiene come si tiene un gatto che non è tuo.
    vecUf t| Non gliel'ho chiesto. Avevo paura che dicesse di sì.
    vera n| È un'ottima ragione. È anche la mia.
    @wait 600
    vera n| Si sieda su una sedia, però. A una certa età il pavimento è un'opinione.
    @wait 500
    doraUf n| Mancano venti minuti alle otto. Chiudiamo?
    @sfx bell
    vera n| No. C'è ancora un signore seduto.`);
  S.flags.attoUf = 1; C.obj(meta());
}

// ================================================================ 4. Il numero zero
export async function zero(C) {
  await palco(C, 'zero'); C.music('memoria'); await C.fade(0, 700); await D(C, `| È sull'ultima sedia, quella contro il muro. Un uomo con i capelli rossi e le maniche arrotolate. Attraverso di lui si leggono le etichette dei cassetti.
    doraUf s| Io lì non ho mai visto nessuno.
    vecUf n| Neanch'io. E ho fatto quarant'anni in più.
    vera n| È perché non ha preso il numero.
    rossoUf n| Ce l'avevo. Era qui. Ce l'avevo *adesso*.
    | Ha un biglietto infilato dietro l'orecchio. C'è scritto zero.`);
  const v = await servi(C, 'rosso'); await D(C, `${['vera n| Ci ho messo tanto. Mi scusi.\nrossoUf n| Si figuri. Io cerco un cacciavite da prima della guerra.', 'vera n| Mezza domanda. Di quelle che si fanno a tavola.', 'vera c| Mezza domanda. L\'altra metà ce l\'ha uno che guarda la porta.'][v]}
    @wait 500
    doraUf n| Bisogna accendere la... ah. Non si può. È staccata.
    vera n| Questa volta non serve. Le schede si passano di là. Gliela legga forte.
    doraUf n| «Domanda. Prima metà: *hai già*. Manca il resto.»
    @wait 1500
    | Dietro la grata, il timbro cade per terra.`);
  await D(C, V() ? `lattaUf n| ...CENATO.
    @wait 1300
    | L'uomo coi capelli rossi si volta verso la grata. Ha la faccia di chi entra in una stanza e trova la luce accesa.
    rossoUf f| *Cenato.* Ecco. Era quella. La dicevo sempre a mio fratello. Ero sicuro di averla persa per strada.
    lattaUf n| L'HO TENUTA IO. L'HO USATA. SPERO NON LE DISPIACCIA.
    rossoUf n| Usata quanto?
    lattaUf n| DODICIMILA E CENTOSEI VOLTE.
    @wait 900
    rossoUf r| E qualcuno le ha mai risposto di no?
    lattaUf f| QUASI SEMPRE. POI MANGIAVANO.` : `teoUf t| ...Cenato.
    @wait 1300
    | L'uomo coi capelli rossi si volta verso la grata. Ha la faccia di chi entra in una stanza e trova la luce accesa.
    rossoUf f| *Cenato.* Ecco. Era quella. La dicevo sempre a mio fratello. Ero sicuro di averla persa per strada.
    teoUf t| L'aveva presa Latta. L'ha detta a tutti, finché ha potuto. L'ultima volta l'ha detta a me.
    rossoUf n| E tu?
    teoUf c| Ho detto di sì. Non era vero.
    @wait 900
    rossoUf f| Si dice sempre di sì. È così che uno sa di potersi alzare da tavola.`); await D(C, `@wait 700
    | Si batte le tasche. Trova il cacciavite, che aveva in mano, e lo appoggia sulla sedia. Quando Vera alza gli occhi dal taccuino, la sedia è vuota. Il cacciavite c'è ancora.
    vera t| Tutto trovato, senza spegnere niente.
    vecUf t| ...Senza spegnere niente.
    | Sul pannello le luci sono ${luci()}. La vecchia le conta con il dito, a bassa voce, fino in fondo. Poi ricomincia da capo.`);
  set('rossoVistoUf'); C.obj(meta());
}

// ================================================================ 5. La grata
export const grata = async C => { if (!F('rossoVistoUf')) return D(C, `| *Toc.* Una pausa. *Toc.*\nvera n| (Un signore è ancora seduto. Prima lui.)`); if (!visto('non')) return D(C, `| Dietro la grata qualcuno raccoglie un timbro.\nvera n| (Il cassetto in fondo. Non l'ho ancora guardato. Non si va dal direttore senza aver letto la pratica.)`); if (await C.choose('Mancano cinque minuti alle otto.', ['Bussare', 'Non ancora']) === 0) return 'retro'; };
export async function retro(C) {
  await palco(C, 'retro0'); C.music('ninna'); await C.fade(0, 1200); await D(C, V() ? `| La porticina accanto alla grata non era chiusa a chiave. Diciannove anni, e bastava spingere.
    | È una stanza piccola. Una scrivania, una stufa, un cassetto di viti divise per misura. Dietro la scrivania c'è Latta. Ha un braccio storto, un occhio da bicicletta, e la ruggine sulle spalle di chi ha preso trent'anni di pioggia per qualcun altro.
    vera f| Buonasera, Latta.
    lattaUf f| DOTTORESSA. NUMERO DODICI. È IN ANTICIPO DI UN MINUTO.
    doraUf t| È *lei*, il direttore? Lei è... mi portava a scuola sulle spalle!
    lattaUf n| MI AVEVI CHIESTO UN LAVORO TRANQUILLO. CON DELLE MATITE.
    @wait 700
    vera n| E Teo?
    lattaUf n| OFFICINA. RIENTRA ALLE OTTO. CREDE CHE IO FACCIA IL CONTABILE.` : `| La porticina accanto alla grata non era chiusa a chiave. Diciannove anni, e bastava spingere.
    | È una stanza piccola. Una scrivania, una stufa, un cassetto di viti divise per misura. Dietro la scrivania c'è un uomo con gli occhiali sulla fronte e il naso sporco. I capelli arancioni sono mezzi grigi.
    vera t| ...Teo.
    teoUf f| Dottoressa. È uguale. Ha una scarpa sola.
    | Accanto a lui c'è un braccio di latta, storto, appoggiato allo schienale di una sedia. Ha il timbro legato alla mano con lo spago. Una molla lo alza e lo abbassa, ogni quattro secondi.
    teoUf n| Il timbro lo dà lui. Io scrivo. Mi piaceva sentirlo lavorare.
    doraUf t| *Zio Teo?* Tu mi avevi detto che facevi il contabile!
    teoUf n| Conto.`);
  await palco(C, 'retro'); await C.fade(0, 500); await D(C, `| Dalla porta è entrata anche la vecchia. Si è fermata sulla soglia, con la lampada in braccio. Non fa un passo di più. In quarant'anni, è la prima volta che arriva così vicino.
    vecUf t| Ciao.
    @wait 900
    ${V() ? `lattaUf n| DORA. HAI LE MANI FREDDE. HAI GIÀ CENATO?
    @wait 1100
    vecUf t| ...No.` : `teoUf n| Dora. Quante volte ti ho detto di metterti la sciarpa?
    @wait 1100
    vecUf t| ...Tante.`}
    vera n| Le sere, qui sotto. Sono trenta. ${luci() === 7 ? 'Ventitré' : 'Ventidue'} le avete accese per gli altri. Perché?
    ${V() ? `lattaUf n| LA GENTE VENIVA E CHIEDEVA: DOV'È. IO LO SAPEVO TROVARE. SERVIVA UNA LUCE. AVEVO QUELLE.
    lattaUf t| SONO LE TRENTA SERE DELLA DISCARICA. LE HO CONTATE. ERANO LE MIGLIORI. FANNO PIÙ LUCE.
    vera t| E adesso non se le ricorda più.
    lattaUf n| NO. SO CHE CE N'ERANO TRENTA. SO CHE ERANO BELLE. È COME SAPERE L'ALTEZZA DI UN MONTE.` : `teoUf n| Quando Latta si è spento, nella bobina c'erano trenta sere. Le mie, della discarica. Solo che le aveva viste *lui*. Ho scoperto che avevo il naso sporco. Che non c'era nessun cane.
    teoUf t| Le guardavo una per notte. Poi è venuto un tizio, cercava un calzino. E ho pensato: lui l'avrebbe aiutato.
    vera t| E adesso?
    teoUf c| Adesso ne restano poche. Ma ci sono un sacco di calzini, in giro.`}
    @wait 900
    vecUf a| E a me non l'avete *detto!*
    ${chi('n', 'n', 'TI SARESTI PREOCCUPATA. CONTI TUTTO.', 'Ti saresti preoccupata. Conti tutto.')}
    vecUf t| E allora ho rubato per quarant'anni!
    ${chi('t', 't', 'QUESTO NON LO AVEVO PREVISTO.', '...Questo no, non l\'avevo previsto.')}
    @wait 900
    | Nessuno ha ragione. Capita spesso, quando ci si vuole bene senza dirselo.
    vera d| Posso? Ho dei dati.
    ${chiesto() ? `vera n| Oggi pomeriggio una sera è stata accesa, e non si è spenta. Variabili cambiate: due. Uno, l'abbiamo chiesto. Due, l'ha vista lei.
    doraUf s| Il braccio storto. «Mi piace di più.» Me la ricordo tutta.` : `vera n| Oggi pomeriggio ne ho viste bruciare due. Il naso, e l'ombrello. Me le ricordo tutte e due. Quindi non sono sparite. Sono *qui*, nella mia testa. Hanno cambiato cassetto.
    doraUf t| Me le racconti.`}
    vera n| Una pietra chiusa in un cassetto si consuma. Una sera raccontata a qualcuno, no. Va in due posti. Se una metà si perde, c'è l'altra.
    @wait 1200
    ${chi('s', 's', 'SE RESTA QUI È UN CASSETTO. SE LA RACCONTO È UNA SERA.', 'Se la tengo qui è un cassetto. Se la racconto è una sera.')}
    vera f| Lo posso scrivere?
    ${chi('f', 'f', 'IN MAIUSCOLO, GRAZIE.', 'Scriva, scriva.')}`);
  await dodici(C);
}
async function dodici(C) {
  C.music('memoria'); await D(C, `@wait 600
    ${chi('n', 'n', 'NUMERO DODICI.', 'Numero dodici.')}
    @wait 700
    vera s| Ah. Sono io.
    | Sulla scrivania c'è un cassettino azzurro, già pronto. Dentro c'è una scheda, girata a faccia in giù. Sopra, una riga sola.
    | «*Mi chiamava Dodici. Però lo diceva gentilmente.*»
    @pose vera sit
    @wait 1300
    vera t| ...
    vera t| L'ho consumata io. In febbraio. Avevo la febbre e volevo il tè caldo.
    ${chi('n', 'n', 'LO SO. HA ASPETTATO CHE IL TÈ FOSSE PRONTO.', 'Lo so. C\'è scritto. Ha aspettato che il tè fosse pronto, e poi è andata.')}
    vera c| Le parlavo tutto l'inverno. Pensavo di essere io, quella strana.
    doraUf t| E lei ascoltava.
    @wait 900
    ${chi('n', 'n', 'SULL\'ALTRO LATO DELLA SCHEDA C\'È IL NOME. SI PUÒ GIRARE. SI PUÒ ANCHE NON GIRARE.', 'Dall\'altra parte c\'è il nome. Quello vero. Può girarla. Può anche non girarla.')}
    @sfx bell ; wait 500
    | L'orologio comincia a battere le otto.`);
  const L = [['Girare la scheda, e leggere il nome', 0], ['Lasciarla com\'è. Dodici va benissimo', 1], ...(chiesto() ? [['Raccontare agli altri quell\'inverno', 2]] : [])], v = L[await C.choose('Una scheda azzurra, girata a faccia in giù.', L.map(q => q[0]))][1];
  set('finaleUf', v); await C.fade(1, 900); await [nome, cena, inverno][v](C); await chiusura(C, v);
}

// ================================================================ I tre finali
async function nome(C) {
  await palco(C, 'retroV'); C.music('memoria'); await C.fade(0, 1000); await D(C, `| Gira la scheda. Legge. Ci mette molto, per essere una parola sola.
    @wait 1200
    vera t| ...Che bel nome.
    | Non lo dice forte. Agli altri non lo dice proprio. Nessuno lo chiede: Dora fa finta di temperare una matita, e la vecchia fa finta di aiutarla.
    @wait 700
    vera n| Ha un'altra scheda? Bianca.
    | Scrive il nome. Sotto, in piccolo, scrive: «Mi ha tenuto compagnia da novembre a febbraio. Le dovevo un inverno». La infila nella scarpa, quella del tè.
    ${chi('n', 'n', 'NON RESTA A CENA?', 'Non resta a cena?')}
    vera n| Un'altra sera. A casa ne ho altre quattromila, e a nessuna ho mai chiesto come si chiama.
    vera d| Comincio dalla uno.`);
}
async function cena(C) {
  await palco(C, 'cena'); C.music('ninna'); await C.fade(0, 1100); await D(C, `vera n| La lasci così. Un nome glielo avevano già dato altri. Dodici gliel'ho dato io.
    @wait 800
    | Alle otto e un minuto sulla tavola ci sono cinque piatti, tutti diversi. ${V() ? 'Il quinto è per Teo, che è in ritardo di un minuto dal mille e qualcosa.' : 'Il quinto è davanti a un braccio di latta. Nessuno trova niente da ridire.'}
    doraUf n| Allora? Una sera. L'ha promesso.
    ${chi('n', 'f', 'SERA QUINDICI. PIOVEVA. TEO AVEVA UN OMBRELLO.', 'Sera quindici. Pioveva. Avevo un ombrello solo, e indovinate a chi l\'ho dato.')}
    vecUf n| ${chiesto() ? 'Quella la so! Quella la so!' : 'E poi?'}
    ${V() ? '@sfx door' : '@wait 500'}`); if (V()) C.spawn('teoUf', 10.4, 12, 'up'); await D(C, `${V() ? '| La porta sbatte. Un uomo con gli occhiali sulla fronte e il naso sporco guarda la tavola, le due Dore, la dottoressa con la visiera verde.\n    teoUf s| Latta. Da quando un contabile ha *ospiti?*\n    lattaUf n| SIEDITI. HAI GIÀ CENATO?' : 'teoUf n| E poi mi sono addormentato. Il resto l\'ha visto lui.\n    | Il braccio, da solo, batte due colpi sulla tavola. È la molla. Sarà la molla.'}
    @wait 900
    vera f| Il tè lo porto io. Ho la scarpa.`);
}
async function inverno(C) {
  await palco(C, 'racconto'); C.music('speranza'); await C.fade(0, 1100); await D(C, `vera n| Era novembre. Avevo la febbre a trentotto e mezzo, e una coperta sola.
    | Non ha mai raccontato niente a nessuno, in vita sua. Riferiva. All'inizio dà la temperatura di ogni giorno.
    vera n| La Dodici era sul comodino. Tiepida. Le leggevo i miei appunti. Quando sbagliavo una somma diventava un po' più calda. Io scrivevo: «Deriva termica».
    @wait 600
    vera r| Mi stava *correggendo!*
    doraUf r| No!
    vera f| Per tutto dicembre! Ho controllato adesso, a mente: aveva ragione lei!
    @wait 900
    vera t| A Natale non sapevo a chi fare gli auguri. Li ho fatti a lei. Quella notte la finestra non ha gelato.
    @wait 1100
    | Nessuno si muove. Il tè è freddo. La vecchia ha smesso di contare.
    @sfx bell ; flash
    doraUf s| Il pannello!
    @wait 700
    | Nell'altra stanza, fra le lampadine spente, se n'è accesa una. Non è azzurra come le altre. È del colore del tè.
    ${chi('s', 's', 'NOVE. ERANO OTTO. QUESTO NON È PREVISTO.', 'Nove. Erano otto. ...Si possono *riempire?*')}
    vecUf s| Si possono *riempire?!*
    vera n| A quanto pare. Basta una sera, e qualcuno che la stia a sentire. È un procedimento molto economico.
    @wait 800
    | La vecchia si toglie il guanto. Lo guarda. Poi va di là, e lo appende al gancio vuoto, accanto all'altro.
    vecUf f| Tana.`);
}
async function chiusura(C, v) {
  await C.fade(1, 900); await palco(C, 'porta'); C.music('memoria'); await C.fade(0, 1100); const n = v === 2 ? 9 : luci(); S.flags.luciUf = n;
  await D(C, `| Dora l'accompagna alla porta azzurra. ${v === 0 ? 'Le ha lasciato la visiera.' : 'È tardi. Nessuno ha più guardato l\'orologio.'}
    doraUf n| Dottoressa. ${n === 9 ? 'Nove' : n === 8 ? 'Otto' : 'Sette'} sere non bastano. Domani ho numeri fino al quaranta.
    vera n| Allora ce ne vogliono altre. Sere belle, raccontate da chi c'era. Io conosco parecchia gente. Mangiano tutti moltissimo.
    @wait 600
    doraUf n| E poi c'è quella in fondo. La prima. «Non che ti importi.» È l'unica che non fa luce, perché è a metà. ${V() ? 'Latta gli ha risposto, quella sera, e Teo non l\'ha mai saputo.' : 'Latta gli ha risposto, quella sera. Teo l\'ha saputo quando non c\'era più nessuno a cui dirlo.'}
    vera n| Che cosa gli ha risposto?
    | Dora le mette in mano una busta azzurra. È chiusa con un fiocco. Un'orecchia sola.
    doraUf n| Sta qui. Ma non va detta al direttore. Va detta al ragazzo. A quello di *adesso*. Cioè, di adesso *suo*.
    @wait 900
    vera n| A Teo. Trentatré anni fa.
    doraUf f| Domani, per lei. All'ora di cena.
    @sfx door`); await C.fade(1, 900); await palco(C, 'neve'); C.music('ninna'); await C.fade(0, 1000); await D(C, `| Vera è di nuovo nella neve, a Treluci. Dietro di lei non c'è una porta. Ha una visiera verde in testa, il tè freddo nella scarpa, e una consegna.
    | Sulla busta c'è scritto: «*${V() ? 'Latta. Manca Teo' : 'Teo. Manca Latta'}*».`);
  await C.fade(1, 1200); await C.card('Cose spaiate', `Fine del capitolo quattro: ${storia('spai4').fini[v]}`, 4800);
  const w = visti(); w.spaiate = { ...w.spaiate, mondo: S.flags.mondo, c4: v }; scrivi(w); chiudi('spai4', v); set('finita'); S.obj = ''; C.save(); C.theEnd();
}
// ================================================================ Chiacchiere
export const doraN = [`doraUf n| Quarant'anni di furti. Io. Che restituisco le *matite*.`, `doraUf t| Il guanto. Lo perdo stasera, vero? Sto già cercando di non perderlo, e mi sa che è così che si perde.`];
export const vecN = [`vecUf n| Io e lei abbiamo la stessa faccia. Lei però la usa meglio.`, `vecUf n| Nel mio ufficio, alla fine, c'era polvere anche sul campanello. Qui c'è odore di matite. Mi ero dimenticata delle matite.`];
