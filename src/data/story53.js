// Cose spaiate, capitolo 2: Due lati. ATTENZIONE: viene dopo «Il mondo dopo» e il capitolo 1, e ne contiene la trama.
// Un paese tagliato in due da un muro, e conversazioni di cui resta una metà sola (mezza.js). Lo stesso giorno si gioca due volte: di qua con Brando e Selene, di là con Tobia.
// Fermi nella storia principale: la notte prima di Varco Grigio Brando se n'è andato da solo, senza gridare (story.js); aveva ventisette anni e un mestolo solo (story39.js). Dodici anni fa.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { CHATS } from './chats.js';
import { visti, scrivi } from './finali.js';
import { chiudi, storia } from './storie.js';
import { mezza, intera } from '../mezza.js';

export const PALCHI53 = {};
const palco = (C, id) => PALCHI53[id](C);
export const NOMI53 = { tobiaDl: 'Tobia', agneseDl: 'Agnese', gemmaDl: 'Gemma', otmarDl: 'Otmar', ginevraDl: 'Ginevra', liviaDl: 'Livia', irmaDl: 'Irma', ninoDl: 'Nino' };
export const atto = () => S.flags?.attoDl || 0, trovato = k => !!S.flags?.trovDl?.[k], trovati = () => Object.keys(STRISCE53).filter(trovato).length, fattaDl = k => S.flags?.mezzeDl?.[k] !== undefined, voto = k => S.flags?.mezzeDl?.[k] ?? 0, dato = k => !!S.flags?.panDl?.[k], dati = () => PANE53.filter(dato).length;
export const PANE53 = ['irmaDl', 'ninoDl', 'otmarDl'];
export const somma = () => voto('capra') + voto('madre') + voto('muro'), intero = () => somma() >= 4;

// ================================================================ Le tre conversazioni
const M = (k, v) => [k, v];
export const MEZZE = {
  capra: { titolo: 'La capra', qui: 'Ginevra', la: 'Di là', dice: 'Tocca una striscia: va nella prima riga vuota. Dopo ogni risposta, guarda che cosa dice Ginevra.', fatto: 'Una conversazione su una capra. O quasi.',
    fisse: ['«Come sta la capra?»', '«Tossito forte?»', '«In cantina? Una capra?»', '«Come, legge?»', '«Dalle un bacio sul naso. E *digli* che torno.»'],
    strisce: Object.fromEntries([M('tosse', { t: '«Mangia. Stanotte ha tossito.»', va: 0 }), M('cantina', { t: '«Piano. L\'ho portata giù, dove non si sente.»', va: 1 }), M('legge', { t: '«Ha paura dei tamburi. Laggiù sta buona, e legge.»', va: 2 }), M('bela', { t: '«Bela! Ho detto *bela*. Bela tutto il giorno.»', va: 3 }), M('calze0', { t: '«Ti ho fatto le calze. Rosse, come quando avevi il morbillo.»' })]),
    spia: ['Subito dopo Ginevra chiede della *tosse*.', 'Subito dopo Ginevra ripete: *in cantina*. Qualcuno è stato portato giù.', 'Subito dopo Ginevra si spaventa: *legge*?', 'Qui bisogna rimediare in fretta a una parola sfuggita.'] },
  madre: { titolo: 'Domenica no', qui: 'Livia', la: 'La madre', dice: 'Livia queste risposte le ha sentite sei anni fa, una alla volta. Non le ha mai lette tutte insieme.', fatto: 'Adesso si legge tutta. E non dice quello che diceva.',
    fisse: ['«Mamma, domenica apro il cancello e vengo.»', '«Da fare che cosa? È un anno che non ti vedo.»', '«E allora vengo lunedì.»', '«Dillo, che non mi vuoi.»', '«Non sono più una bambina. Non ho più il morbillo, mamma.»'],
    strisce: Object.fromEntries([M('fare', { t: '«Domenica no. Ho da fare.»', va: 0 }), M('ospiti', { t: '«Ho ospiti a cena. Quattro signori, con gli stivali. Aspettano una persona.»', va: 1 }), M('lunedi', { t: '«Anche lunedì sono qui. Restano finché non arriva.»', va: 2 }), M('calze', { t: '«Ti ho fatto le calze. Rosse, come quando avevi il morbillo.»', va: 3 }), M('latte', { t: '«Il latte è finito martedì. Beve per tre.»' })]),
    spia: ['Subito dopo Livia chiede: *da fare che cosa?*', 'Subito dopo Livia cambia giorno. Le hanno appena detto perché domenica non si può.', 'Livia ha proposto *lunedì*. La risposta parla di lunedì.', 'Subito dopo Livia parla del *morbillo*.'] },
  muro: { titolo: 'Lo sportello è chiuso', qui: 'L\'uomo', la: 'Tobia', dice: 'Di là, di ogni risposta, è arrivata una parola sola. Bisogna dire quello che si è sentito.', fatto: 'Ha detto tutto, tranne il suo nome.',
    fisse: ['«C\'è qualcuno, di là?»', '«E allora con chi sto parlando?»', '«Dodici anni fa ho fatto una domanda a questo muro. Ha risposto qualcuno?»', '«Il ragazzino del tamburo è morto a Varco Grigio. L\'ho lasciato lì io.»', '«...Grazie. Quanto le devo?»', '«Niente è troppo poco.»'],
    sente: ['...chiuso...', '...forno...', '...tamburo...', '...pane...', '...niente...'],
    strisce: Object.fromEntries([M('chiuso', { t: '«Lo sportello è chiuso.»', va: 0 }), M('forno', { t: '«Con uno del forno. Sono qui per la consegna.»', va: 1 }), M('tamburo', { t: '«Un ragazzino, mi pare. Aveva un tamburo.»', va: 2 }), M('pane', { t: '«Lei ha la voce di uno che non ha mangiato. Le passo un pane.»', va: 3 }), M('niente', { t: '«Da lei? Niente.»', va: 4 }), M('nessuno', { t: '«Qui non ha mai risposto nessuno.»' })]),
    spia: ['Di là hanno sentito: *chiuso*.', 'Di là hanno sentito: *forno*.', 'Di là hanno sentito: *tamburo*. E subito dopo lui ne parla.', 'Di là hanno sentito: *pane*. E subito dopo lui ringrazia.', 'Di là hanno sentito: *niente*.'] },
};
export const intera53 = k => intera(MEZZE[k]);
// ================================================================ Di qua: cinque posti, dieci strisce
export const STRISCE53 = {
  pozzo: ['Il pozzo', `| Il secchio è salito da solo, o così pare. In fondo, appiccicata al legno, c'è una striscia di carta. L'inchiostro è azzurro e non si è sciolto.
    selene n| Inchiostro d'ufficio, di Kharsa. Resiste all'acqua, al fuoco e alle opinioni.
    | «...ha tossito.» E sul retro: «...tutto il giorno.»`],
  gazza: ['Il nido', `| Una gazza ha foderato il nido con due strisce di carta, un bottone e un cucchiaino.
    brando n| Permesso.
    | La gazza valuta Brando. Valuta il pane che Brando ha in tasca. Si raggiunge un accordo.
    brando n| Tratta meglio di Zaira.`],
  gatto: ['Il gatto', `| Un gatto grigio dorme su due strisce di carta. Le ha scelte bene: sono asciutte e importanti.
    selene n| Si alzi.
    @wait 700
    | Il gatto apre un occhio. È la prima creatura vivente che guarda in faccia Selene Vohl e si riaddormenta.
    selene s| ...
    brando r| Aspettiamo che finisca. Tu, per una volta, hai trovato uno più ostinato.
    | Dopo undici minuti il gatto si gira. Selene ha già le strisce in mano.`],
  carro: ['Il carretto', `| Il carretto del latte. Fra le bottiglie vuote ci sono due strisce, piegate a fisarmonica, per non farle suonare.
    brando n| Ho dormito su un carretto così. Il primo inverno.
    selene n| Il primo inverno dopo cosa?
    @wait 500
    brando t| Dopo.`],
  buca: ['La buca delle lettere', `| Una buca con due fessure. «Di qua.» «Di là.» La seconda è stata chiusa con la ceralacca, dodici anni fa. Qualcuno l'ha riaperta da poco, con delle forbici.
    selene n| Due strisce. Le ha lasciate cadere qui. Aveva fretta, oppure ha una tasca bucata.
    | Accanto alla fessura, per terra, un pezzetto di spago. Azzurro.
    brando n| Ci risiamo.`],
};
export const meta = () => atto() === 1 ? (dati() < 3 ? `Porta il pane a chi l'ha ordinato\nConsegne: ${dati()} su 3` : 'Torna allo sportello: di là c\'è qualcuno') : atto() === 2 ? 'La grata è una porta. Entra nel muro' : F('forbDl') ? 'Ne resta una, la più vecchia. Parla con Gemma' : trovati() < 5 ? `Cerca le strisce tagliate, in giro per il paese\nPosti trovati: ${trovati()} su 5` : 'Porta le strisce a Gemma, all\'ufficio postale';

// ================================================================ 1. Undici parole
export async function inizio(C) {
  await C.card('Cose spaiate', 'Capitolo due: Due lati', 3600); await palco(C, 'locanda'); C.music('ninna'); await C.fade(0, 1200); const w = visti(), fili = Object.values(w.fili || {}).filter(q => q.every(Boolean)).length;
  await D(C, `| La locanda di Brando, a Ponteluce. Dodici tavoli, uno storto. La guerra è finita da un pezzo, e la gente ha ricominciato a lamentarsi della minestra.
    | ${w.spaiate ? 'Una settimana fa, in paese,' : 'Una settimana fa, a Ponteluce, era sparita la metà di qualcosa a tutti. Zaira ha rimesso ogni cosa al suo posto. Poi'} sulla porta sono comparsi ventuno cartellini, legati con uno spago azzurro. Uno a testa. Ognuno dice che cosa manca.
    ${fili ? '| Spago come quello, in giro per il mondo, se n\'è già visto. Di solito teneva insieme due cose che non si conoscevano.' : ''}
    | Quello di Brando ormai ha gli angoli unti. «Manca la risposta. Undici parole, spedite da Kharsa.»
    brando n| (Io non ho mai chiesto niente a nessuno, a Kharsa.)
    @wait 600
    | Lava un piatto già pulito.
    brando t| (Quasi.)
    @sfx knock ; wait 400
    selene n| La porta è aperta. Dovrebbe chiuderla.
    @emote brando !`);
  C.spawn('selene', 14.4, 10.4, 'left'); await D(C, `@walk selene 12.6 8.2 50
    | Selene Vohl, che per mestiere dava la caccia ai bugiardi, ha una valigia piccola e una cartella grande.
    brando f| Mangi qualcosa?
    selene n| Dopo. Mi legga il suo cartellino.
    brando n| E tu come fai a sapere che...
    selene n| Ne ho uno anch'io. Lei legga il suo.
    @wait 500
    | Brando legge. Lei conta sulle dita, senza muovere le labbra.
    selene n| Kharsa ha quattro milioni di abitanti. Undici parole sono un indizio modesto. Però esiste un posto solo dove da Kharsa si *risponde*.
    brando n| Dirimpetto.
    selene s| Ci è stato.
    @wait 800
    brando n| Una volta. Un'ora.
    | Selene apre la cartella. Ne tira fuori un verbale. È scritto fitto, a sinistra. A destra non c'è scritto niente: c'è un buco, a forma di righe.
    selene n| È l'ufficio postale di Dirimpetto. Da tre notti qualcuno entra e taglia via le risposte. Solo le risposte.
    brando n| Solo metà.
    selene n| Partiamo alle sei.
    brando n| E il tuo? Che dice, il tuo?
    @wait 700
    | Lei chiude la cartella.
    selene c| Che manca una firma. È falso. Io firmo sempre.`);
  await C.fade(1, 800); await palco(C, 'arrivo'); C.music('varco'); await C.fade(0, 1200); C.area('Dirimpetto', 'La metà di qua');
  await D(C, `| Un tempo Dirimpetto era un paese solo. Poi ci passò la guerra, e il confine fu tracciato con un righello.
    @cam 24 12 1800
    | Il muro passa in mezzo alla piazza, alla fontana e a due matrimoni. Alto tre metri. Dove incontra l'ufficio postale, ci entra.
    @cam 17 12 1200
    gemmaDl n| Prima regola: non ci si appoggia. Lascia il bianco sulle giacche.
    brando n| Il cancello è aperto.
    gemmaDl n| Da due anni. Non ci passa nessuno.
    brando s| Perché?
    ginevraDl n| Eh. Perché. Lei dopo dodici anni che parla con una voce, la vuole conoscere, la faccia?
    | È una signora coi capelli bianchi, sciolti come quelli delle ragazze.
    gemmaDl n| Durante la guerra si parlava dallo sportello. C'è una grata, nel muro. Di qua uno, di là l'altro, un'ora a settimana. E un impiegato per parte, a scrivere.
    selene n| Ognuno scriveva solo la *sua* metà. Lo imponeva il regolamento. Così nessuno Stato possedeva una conversazione intera.
    gemmaDl s| Lei il regolamento lo conosce bene.
    @wait 600
    selene n| ...L'ho letto.
    gemmaDl n| Quando hanno aperto il cancello, l'impiegato di là mi ha mandato i suoi registri. Volevamo cucirli insieme, i suoi e i miei. Un libro solo. Tre notti fa è arrivato qualcuno con le forbici.
    @emote liviaDl !
    liviaDl a| E a chi importa? Io la mia la so a memoria. «Domenica no.» Ecco. Risparmiata la colla.
    @walk liviaDl 11.4 15.4 60
    ginevraDl n| Quella è Livia. Di là ha la madre. Sono sei anni che non si parlano, e sono sei anni che viene qui tutti i giorni a dirlo.
    gemmaDl n| Le strisce non le ha portate via tutte. Era buio, c'era vento. Se le trovate, io ho la colla.
    selene n| Cominciamo dal pozzo. La carta va sempre verso l'acqua, è la sua natura peggiore.`);
}
export const gemmaN = [`gemmaDl n| Dodici anni che scrivo quello che dice la gente. Le parolacce le metto con l'iniziale. C'è un signore che ha cinque pagine di sole iniziali.`, `gemmaDl n| L'impiegato di là si chiama Otmar. Lo so dalla firma.
    brando n| Com'è?
    @wait 500
    gemmaDl n| Preciso. Fa la O in due volte.`];
export const ginevraN = [`ginevraDl n| Io avevo una capra, di là. Ne parlavo tutte le settimane.
    brando n| Dev'essere una bella capra.
    ginevraDl f| Intelligentissima.`, `ginevraDl n| Ha vent'anni, adesso.
    brando s| La *capra*?
    ginevraDl g| Le capre campano, se le tieni bene.`];
export const liviaN = [`liviaDl a| «Domenica no. Ho da fare.» Mia madre. Io avevo il cancello davanti e la valigia in mano.
    selene n| E dopo che cosa le ha detto?
    liviaDl t| Che aveva gente a cena. Capisce? Gente. A *cena*.`, `liviaDl n| Io non aspetto niente. Sono qui perché c'è ombra.
    | È mezzogiorno. Non c'è ombra da nessuna parte.`];
export const dopoCinque = `selene n| Dieci strisce. Alcune sono di una conversazione, altre di un'altra, e nessuna dice di chi è.
    brando n| E come si fa?
    selene n| Come con un testimone. Non si guarda la risposta: si guarda la domanda che viene *dopo*.`;

const leggi = async k => { (S.flags.mezzeDl ||= {})[k] = (await mezza(MEZZE[k])).v; return S.flags.mezzeDl[k]; };
// ---------------------------------------------------------------- La capra
export async function capra(C) {
  await palco(C, 'sportello'); C.music('villaggio'); await C.fade(0, 600); await D(C, `| Gemma apre il registro sul bancone. A sinistra la sua scrittura, tonda. A destra il vuoto.
    gemmaDl n| Signora Ginevra, otto anni fa. Mercoledì.
    ginevraDl f| Ah! La capra!`); const v = await leggi('capra');
  await D(C, `${['| Ci vogliono tre tentativi e molta colla. Per un quarto d\'ora la capra ha avuto il morbillo.', '| Una riga era al posto di un\'altra. Gemma la stacca col vapore del tè, con la mano di chi l\'ha già fatto per le lettere degli altri.', '| Combacia tutto. Si vede perfino dove la lama ha tremato.'][v]}
    brando n| Una capra che legge.
    ginevraDl n| Bela.
    brando n| C'è scritto «legge».
    ginevraDl g| Un errore dell'impiegato.
    @wait 600
    | Selene rilegge. Cantina. Tamburi. «*Digli* che torno.»
    selene n| Signora. Otto anni fa, a Kharsa, i tamburi passavano per la leva. Dai dodici anni in su.
    @wait 900
    | Ginevra smette di sorridere. Le ci vuole un po': è un sorriso che porta da otto anni.
    ginevraDl t| Dodici li aveva compiuti il martedì. Nino. Mio nipote. L'altra nonna l'ha tenuto in cantina tre inverni, con i libri e la coperta. Io chiedevo della capra. Davanti a due impiegati e una guardia.
    brando s| E nessuno ha mai capito?
    ginevraDl n| Eh. L'impiegato di là, un giorno, ha scritto «legge». Poi deve averci pensato, perché da allora ha sempre scritto «bela». *Sempre*. Anche quando non lo dicevamo.
    @wait 700
    gemmaDl t| ...Otmar.
    | Lo dice piano, come si prova una chiave.
    ginevraDl n| È l'unica carta dove c'è il mio Nino da piccolo. Non ho fotografie. Ho una capra.
    | Si porta via il foglio, tenendolo per gli angoli. Poi torna indietro.
    ginevraDl f| Ha pure tossito, vede? Me l'ero dimenticato, che tossiva.`);
}
// ---------------------------------------------------------------- Domenica no
export async function madre(C) {
  await palco(C, 'sportello2'); C.music('triste'); await C.fade(0, 600); await D(C, `liviaDl n| Io non la voglio leggere.
    gemmaDl n| Nessuno la obbliga.
    liviaDl n| Bene.
    @wait 600
    | Non si muove.
    liviaDl a| Tanto la so.`); const v = await leggi('madre');
  await D(C, `${['| È un foglio pieno di grinze. È stato attaccato tre volte, e la colla è venuta fuori dai bordi. Ma si legge.', '| Il foglio ha una grinza sola, in mezzo. Si legge.', '| Il foglio torna intero, dritto come il giorno in cui l\'hanno scritto.'][v]}
    liviaDl n| Ecco. Aveva gente a cena.
    selene n| Quattro signori. Con gli stivali.
    liviaDl a| Sì! Si vede che erano importanti!
    @wait 700
    selene n| Signorina. Sei anni fa, chi passava quel cancello senza permesso veniva preso in casa dei parenti. Quattro uomini. Si sedevano a tavola e aspettavano. Potevano aspettare settimane. Il regolamento lo consentiva.
    | Livia guarda il foglio.
    liviaDl s| ...«Aspettano una persona.»
    selene n| Lei.
    @wait 1100
    liviaDl n| No. No, perché dopo parla delle calze. Io dico «non mi vuoi» e lei mi parla di *calze*.
    brando n| Rosse. Come quando avevi il morbillo.
    @wait 700
    brando n| Che si faceva, a casa vostra, col morbillo?
    @wait 1300
    liviaDl t| ...Le calze rosse sulla maniglia. Fuori dalla porta.
    liviaDl t| Voleva dire: «Non entrare».
    @wait 900
    | Ha la mano sulla bocca. Per sei anni ha saputo a memoria ogni parola, e non ne ha mai sentita una.
    liviaDl t| Le ho detto che non ero più una bambina. E me ne sono andata. Lei era lì, con quelli seduti in cucina, e io le ho detto...
    @sfx door ; walk liviaDl 8 13 110`); C.remove('liviaDl'); await D(C, `| La porta sbatte. Di fuori, dei passi. Vanno verso il cancello. Rallentano. Si fermano.
    @wait 1200
    | Ripartono.
    gemmaDl s| ...È passata.
    brando f| Chi?
    gemmaDl n| Qualcuno. È passato *qualcuno*.`);
}
export async function forbici(C) {
  set('forbDl'); await palco(C, 'piazza'); C.music('lama'); await C.fade(0, 600); await D(C, `voceCs n| Fuochino.
    @emote selene !
    | La voce viene dalla cima del muro. È allegra e roca. C'è un cappuccio, contro il sole, e un guanto bianco. Uno solo.
    brando n| Tu. Quella dell'armadio.
    voceCs n| Avevo messo da parte due conversazioni bellissime. Ne avete già riappiccicate metà. Che fretta c'è?
    selene n| Danneggiamento di atti pubblici. Scenda.
    voceCs n| Non posso, conto io. Lo sai che cosa succede a una cosa quando trova l'altra?
    brando n| Si sta meglio.
    @wait 700
    voceCs t| Si chiude il cassetto. E chi lo apriva tutte le sere, poi, che cosa apre?
    | Muove le dita. Lungo il muro si sente un rumore di becchi. Zac. Zac. Zac.
    voceCs n| Queste sono dell'ufficio. Tagliano e basta, non è colpa loro. Attento alle maniche, Brando.
    brando s| Come sai il mio...`);
  await C.battle('forbiciDl'); await D(C, `| Le forbici si chiudono, una dopo l'altra, come fanno gli uccelli alla sera. Sul muro non c'è più nessuno.
    selene n| Ha detto il suo nome.
    brando n| Tutti sanno il mio nome. Devo soldi a mezza Marca.
    selene n| L'ha detto come si dice a tavola.`);
}
// ---------------------------------------------------------------- Il muro, di qua
export async function muro(C) {
  await palco(C, 'muro'); C.music('triste'); await C.fade(0, 900); await D(C, `gemmaDl n| Ne resta una. Pagina centodue, dodici anni fa. L'ha presa per prima, e questa non l'ha lasciata cadere.
    | Sul registro di Gemma, a sinistra, c'è una riga sola. Selene la legge ad alta voce, perché è così che si fa con le prove.
    selene n| «Uomo grande, senza nome, non dorme da giorni. Chiede: *Del Martello, di là, c'è qualcuno?* Aspetta un'ora. Va via.»
    @wait 1000
    selene n| Brando.
    brando t| Una volta sola. Un'ora.
    @walk brando 11.4 7.6 40
    | Va alla grata. È alta, larga, fatta per gente più piccola. Il muro lì è spesso un metro. Di là, buio.
    brando t| La notte che me ne sono andato dal Martello non ho svegliato nessuno. La mattina dopo c'era l'ordine, e la mattina dopo ancora avevo già sentito che cosa era successo. Ho camminato. Sono arrivato qui. Ho pensato: se qualcuno è scappato, è scappato di là.
    brando t| Ho chiesto. Nessuno ha detto niente. E allora l'ho saputo.
    selene n| Ha aspettato un'ora.
    brando n| Un'ora è lunga, se stai zitto.
    @wait 900
    | Selene si alza. Prende Gemma per un gomito, che è un gesto che non le viene bene, e la porta fuori.
    @walk selene 7.6 11.6 60 ; walk gemmaDl 6.6 11.6 60 ; sfx door`); for (const k of ['selene', 'gemmaDl']) C.remove(k);
  const [a, b, c, d, e, f] = MEZZE.muro.fisse.map(t => t.replace(/[«»]/g, '')), s = MEZZE.muro.sente; await D(C, `@wait 900
    brando n| ${a}
    @wait 700
    | Di là c'è qualcuno. Il muro si mangia le parole: ne arriva una sola. «${s[0]}»
    brando n| ${b}
    | «${s[1]}»
    @wait 500
    | È la voce di un uomo. Non giovane, non vecchio.
    brando n| ${c}
    @wait 1200
    | Silenzio. Poi: «${s[2]}»
    brando t| ${d}
    @wait 1400
    | Qualcosa raschia dentro il muro. Nella grata compare un pane. Tondo, ancora tiepido, spinto da una mano piena di farina.
    | «${s[3]}»
    brando s| ${e}
    | «${s[4]}»
    @wait 700
    brando n| ${f}
    | Aspetta ancora. Dei passi, di là. Si allontanano. Sono due: uno grande, uno piccolo.
    @pose brando sit
    | Brando resta seduto contro il muro, che lascia il bianco sulle giacche, con un pane in mano. Non lo apre.`); await C.fade(1, 1200); C.music(null);
}

// ================================================================ 2. Di là
export async function diLa(C) {
  S.flags.attoDl = 1; await C.card('Di là', 'La stessa mattina, tre ore prima', 3200); await palco(C, 'forno'); C.music('villaggio'); await C.fade(0, 1200); C.area('Dirimpetto', 'La metà di là');
  await D(C, `| È lo stesso paese. Le case sono le stesse, ma stanno dall'altra parte, come nello specchio. Anche il muro è lo stesso: di qua però ci batte il sole di pomeriggio, e ci hanno steso i panni.
    | Tobia fa il fornaio. Si alza alle tre. Ha ventisette anni e una figlia che si alza con lui, perché dormire è una perdita di tempo.
    agneseDl n| Papà. Perché mi chiamo Agnese?
    tobiaDl n| Te l'ho già detto.
    agneseDl n| Dimmelo ancora.
    @wait 500
    tobiaDl n| Una volta conoscevo uno che cucinava. Malissimo. Aveva un mestolo solo, e il mestolo si chiamava Agnese.
    agneseDl r| Mi chiamo come un *mestolo*!
    tobiaDl f| Era la cosa a cui voleva più bene. Mi sembrava un buon inizio.
    | Infila i pani nella cesta. Sopra ognuno ci sono tre tagli. Due dritti e uno storto.
    agneseDl n| Quello è venuto storto.
    tobiaDl n| Quello è sempre venuto storto.
    agneseDl n| E perché non lo fai dritto?
    @wait 700
    tobiaDl t| Perché poi sarebbe un pane qualsiasi. Andiamo: Irma, Nino e l'ufficio postale. Se corri, ti cade.
    | Agnese corre.`);
}
export const agneseN = [`agneseDl n| Di là del muro c'è un altro paese uguale?
    tobiaDl n| Uguale no. Al contrario.
    agneseDl n| Allora c'è un'altra me, al contrario?
    @wait 400
    agneseDl n| Magari dorme tanto.`, `agneseDl n| Sai suonare il tamburo?
    tobiaDl n| Sapevo.
    agneseDl n| E perché hai smesso?
    tobiaDl t| Svegliavo la gente. ...Un giorno avrei dovuto, e non l'ho fatto.`];
export const pane = {
  irmaDl: C => D(C, `| La porta di Irma. Sulla maniglia ci sono due calze di lana rossa. Sono scolorite dal sole. Una è stata rammendata da poco.
    tobiaDl n| Il pane, signora Irma. Quelle calze... non sarà ora di toglierle?
    irmaDl n| No.
    tobiaDl n| La guerra è finita.
    irmaDl n| Lo so. Le tengo perché se un giorno passa, capisce.
    @wait 600
    irmaDl t| Sei anni fa pensavo che avesse capito. Mi ha detto «non sono più una bambina», con una voce... Ho pensato: ecco, è furba, fa la scena per quelli lì. Che brava.
    @wait 800
    irmaDl t| Poi non è più venuta. E allora mi è venuto il dubbio.
    @emote irmaDl !`).then(async () => { C.spawn('liviaDl', 14.6, 11.4, 'right'); await D(C, `@walk liviaDl 17 10.8 70
    | Dei passi. In mezzo alla strada c'è una donna con una coda di capelli rossi e il fiato corto. Ha lo stesso mento di Irma.
    | Guarda la porta. Guarda la maniglia.
    @wait 1200
    liviaDl t| Posso entrare?
    @wait 900
    | Irma toglie le calze dalla maniglia. Ci mette molto, perché le tremano le mani, e perché non le va di farlo in fretta.
    irmaDl a| Sei *magra*.
    liviaDl t| Mamma.
    irmaDl a| Sei anni! Magra così! Entra!
    @walk liviaDl 21.6 10.4 60 ; sfx door`); C.remove('liviaDl'); C.remove('irmaDl'); await D(C, `| La porta si chiude. Tobia resta con un pane in mano. Lo appoggia sullo scalino, vicino alle calze.
    agneseDl n| Chi era?
    tobiaDl f| Quella per cui ne ordinava sempre uno in più.`); }),
  ninoDl: C => D(C, `| Davanti al recinto c'è un ragazzo lungo lungo che legge ad alta voce. Il pubblico è una capra vera. Mastica l'indice.
    ninoDl f| Capitolo nove! Oh, buongiorno, Tobia.
    tobiaDl n| Le piace?
    ninoDl n| Preferisce i gialli. Li finisce, letteralmente.
    agneseDl n| Come si chiama?
    ninoDl n| Ginevra.
    @wait 500
    ninoDl n| Come mia nonna, quella di là. Da piccolo sono stato molto in casa. Mi raccontavano che ogni mercoledì una signora chiedeva di me, solo che non poteva dire «di me». Così diceva «della capra».
    ninoDl t| Allora quando sono uscito ho preso una capra. Mi sembrava maleducato che non ce ne fosse una.
    tobiaDl n| E tua nonna? Il cancello è aperto.
    @wait 700
    ninoDl t| Lei si ricorda uno alto così, che tossiva. Io sono... guardami. Se arrivo, le porto via quello.
    ${voto('capra') === 2 ? '| Sul muro, sopra il recinto, passa la voce di una vecchia signora. Sta cantando, malissimo, una canzone che parla di una capra. Nino alza la testa dal libro.' : '| Sul muro, sopra il recinto, qualcuno ha appeso un foglio con una molletta. Si legge appena: «Ha pure tossito, vede?» Nino si alza in punta di piedi.'}
    ninoDl s| ...
    @wait 600
    ninoDl n| Tobia. Me la tieni un momento, la capra?`),
  otmarDl: C => D(C, `| L'impiegato Otmar è seduto davanti a un registro aperto. Le pagine hanno le finestre: strette, precise, una per riga.
    otmarDl t| Dodici anni di risposte. Mi hanno lasciato i margini.
    tobiaDl n| Che cosa c'era, nei margini?
    @wait 500
    | Otmar mette una mano sul foglio, ma è tardi. Agnese sa leggere da un mese e legge qualsiasi cosa.
    agneseDl n| «Ore sei. Buongiorno. Piove?» «Ore sei. Buongiorno. Oggi no.» «Ore sei. Buongiorno. Raffreddato?» Ce n'è uno per *ogni giorno*!
    otmarDl s| È una verifica del... del funzionamento dello sportello. La collega di là risponde. È il regolamento.
    tobiaDl n| Ogni giorno per dodici anni.
    otmarDl n| È un regolamento molto severo.
    @wait 700
    otmarDl t| Non l'ho mai vista. So che fa la G come una chiocciola.
    | Appoggia il timbro. Poi si ricorda di una cosa.
    otmarDl n| Ah, Tobia. Di là c'è un uomo, da stamattina. Grande, dice la collega. È qui per la pagina centodue.
    @emote tobiaDl !
    otmarDl n| La conosci?
    @wait 1200
    tobiaDl c| ...No.
    | Ha sbriciolato un pane, senza accorgersene.`),
};
// ---------------------------------------------------------------- Il muro, di là
export async function rispondere(C) {
  await palco(C, 'muroDi'); C.music('memoria'); await C.fade(0, 900); await D(C, `| Lo sportello, dall'altra parte. La grata è la stessa. Solo che di là è buio e di qua è tutto chiaro.
    agneseDl n| C'è qualcuno?
    tobiaDl n| Ssh.
    | Dietro il muro una sedia si lamenta. Uno si è alzato. Uno pesante. Due voci di donna se ne vanno. Una porta.
    @wait 800
    | «C'è qualcuno, di là?»
    @wait 900
    | Tobia riconosce la voce prima delle parole. Ha quindici anni, adesso. Ha un tamburo più grande di lui e una coperta che punge.
    tobiaDl t| (Eccolo.)`); const v = await leggi('muro');
  await D(C, `${['| Gli escono storte, le parole. Ne dice una e ne pensa un\'altra, e il muro si prende quel che vuole.', '| Quasi tutte le parole vanno dove devono. Una gli rimane in gola, e deve ripeterla.', '| Le dice una alla volta, piano, perché il muro non se le mangi tutte. È bravo: ha passato un anno a battere ordini per gente che non ascoltava.'][v]}
    | Il pane passa. Per un momento, dentro il muro, ci sono due mani sulla stessa crosta. Poi una lascia.
    @wait 900
    | «Niente è troppo poco», dice la voce.
    @walk agneseDl 7.4 8.4 40
    agneseDl n| Papà, perché piangi?
    tobiaDl c| È la farina.
    agneseDl n| Perché non gli hai detto chi sei?
    @wait 1100
    tobiaDl t| Gliel'ho già detto, una volta. Sono passato di qui il giorno dopo di lui. L'impiegato mi ha letto la domanda, e io ho risposto. L'ho pensata tutta la notte. Potevo usare undici parole: di più si pagava.
    agneseDl n| E lui?
    tobiaDl t| Non ha mai scritto.
    @wait 900
    tobiaDl n| Va bene così. Non tutti hanno voglia di essere ringraziati. Vieni, Agnese.`); await C.fade(1, 1000); C.music(null);
}

// Undici parole: di più si pagava
export const riga = 'Ti ho visto uscire. Allora si poteva. Sono uscito anch\'io. Grazie.';
// ================================================================ 3. In mezzo
export async function grata(C) {
  await C.card('Di qua', 'Un minuto dopo', 2600); await palco(C, 'pane'); C.music('ninna'); await C.fade(0, 900); await D(C, `| Selene rientra. Brando è ancora per terra.
    selene n| È un pane.
    brando n| Me l'ha dato uno. Non ha voluto niente.
    selene n| Lo apra. Si raffredda.
    @wait 600
    | Brando lo gira. Fa per spezzarlo, e si ferma.
    @wait 1200
    | Sopra ci sono tre tagli. Due dritti e uno storto.
    brando s| ...
    selene n| Che cosa vede?
    brando n| Al Martello il pane lo facevo io. Avevo un coltello col manico rotto. Al terzo taglio scappava sempre. I ragazzi dicevano: «Quello storto è il nostro».
    @wait 900
    brando t| Non lo sa nessuno. Quelli che lo sapevano sono...
    | Si alza. È un uomo grande e ci mette sempre un po'. Stavolta no.
    @pose brando - ; music lama
    brando a| EHI! DI LÀ! EHI!
    @sfx smash ; shake .5
    | Batte sulla grata con la mano aperta. La grata trema. Il muro trema. E dentro il muro, in quel metro di buio fra una parte e l'altra, qualcosa si *accende*.
    @sfx slash ; wait 600
    | Zac.
    voceCs a| No, no, no! Così la svegliate!
    @emote selene !
    selene s| ...Il muro è vuoto.
    gemmaDl s| È un muro!
    selene n| È spesso un metro. Nessuno costruisce un muro spesso un metro, se non deve metterci dentro qualcosa.
    @wait 700
    selene c| Io so che cosa c'è, lì dentro. L'ho firmata.`);
  S.flags.attoDl = 2; C.obj(meta());
}
export async function finale(C) {
  await palco(C, 'mezzo'); C.music('miniera'); await C.fade(0, 1000); await D(C, `| La grata era una porta. Dietro c'è una stanza lunga e stretta. Ci si sta di profilo. In fondo c'è un'altra grata, uguale, e da lì entra il sole di pomeriggio.
    @cam 9 5 1500
    | In mezzo, imbullonata al pavimento, c'è una macchina. Ha una bocca per le parole di qua, una per quelle di là, e due lame al posto della lingua.
    | Sulla targa: «Censora, modello 4. Ascolta, pesa, toglie. Approvato: S. Vohl».
    @wait 900
    selene n| Avevo ventitré anni. Mi dissero che serviva a togliere i nomi dei soldati, per proteggerli. Ho letto il progetto due volte. Non c'erano errori.
    selene t| È la cosa peggiore che posso dire di quel progetto.
    brando n| Per questo arrivava una parola sola.
    selene n| Per dodici anni. Anche a guerra finita. Nessuno l'ha spenta, perché manca una firma.
    @sfx door ; emote brando !`); C.spawn('tobiaDl', 13.4, 7.4, 'left'); await D(C, `@walk tobiaDl 11.8 7.4 60
    | Dall'altra grata è entrato un uomo coperto di farina. Ha in mano una pala da forno.
    tobiaDl n| Ho sentito gridare.
    @wait 1000
    | Si guardano. In mezzo ci sono la macchina, e dodici anni.
    brando n| Tu sei quello del pane.
    tobiaDl n| Lei è quello che grida.
    @wait 600
    brando t| Ho cominciato oggi.
    @shake .8 ; sfx quake
    voceCs a| Non fatela *mangiare*! Ha in pancia tutte le risposte! Se si rompe...
    | La Censora gira la testa. Ha sentito tre persone che stanno per dirsi qualcosa.
    selene d| Tarsk. A sinistra. Lei, con la pala: a destra. Io ho un documento da correggere.`);
  await C.battle('censoraDl'); C.music('memoria'); await palco(C, 'mezzo2'); await C.fade(0, 900); await D(C, `| La macchina si ferma con la bocca aperta. Per un momento non succede niente. Poi comincia a restituire.
    | Strisce. Centinaia. Escono piano, una dopo l'altra, si posano sul pavimento, sulle spalle, nei capelli. «...ti voglio bene.» «...è nato.» «...non era colpa tua.»
    @wait 900
    | Selene si inginocchia davanti alla targa. Tira fuori la penna. Sotto il suo nome scrive una parola, e la firma.
    | «Revocato. S. Vohl.»
    selene n| Ecco. Adesso non manca più.
    @wait 700
    voceCs t| Era un buon posto. Qui le metà ci stavano larghe.
    | È dietro la grata, dalla parte dell'ombra. Si vede solo il guanto, stretto alle sbarre.
    selene n| Una domanda. Per chi lo fa?
    voceCs n| Acqua.
    selene n| Non per lei. Lei ha detto «chi lo apriva tutte le sere». Non ha detto «io».
    @wait 800
    voceCs t| ...Fuoco.
    @wait 500
    voceCs t| È tardi, devo tornare. Fa cena alle otto, e se non sente la porta non comincia. Brando. Lo stufato fallo meno pepato. A me piaceva... mi *piace* di più.
    brando s| Quando l'hai mangiato, il mio stufato?
    @flash ; sfx door
    | Il guanto non c'è più. Al suo posto, legato alla sbarra, c'è un fiocco grande, storto, con un'orecchia sola.`);
  await D(C, `@wait 700
    | Un'ultima striscia. È più gialla delle altre. Scende girando, e Tobia la prende al volo, senza guardarla.
    | Non gli serve. La sa a memoria.
    @wait 700
    tobiaDl t| Credevo che l'avesse letta.
    @wait 600
    | Brando la tiene con due dita, come si tiene un uovo. Ha gli occhiali nell'altra giacca. Selene fa per aiutarlo. Poi capisce, e si volta verso il muro.
    @wait 900
    brando t| «${riga}»
    @wait 1800
    | Undici parole.
    tobiaDl n| Ero sveglio. Mi avevano detto che all'alba bisognava suonare, e io avevo paura di sbagliare il tempo. L'ho vista alzarsi. Ho pensato: adesso torna. Poi ho pensato: ma allora ci si può *alzare*.
    tobiaDl t| Non lo sapevo, che si poteva. Avevo quindici anni. Credevo che fosse come il tempo: quando piove, piove.
    @wait 900
    brando t| Non ti ho svegliato.
    tobiaDl n| No.
    brando t| Non ho svegliato nessuno.
    tobiaDl n| No. Avrebbe dovuto.
    @wait 1300
    tobiaDl n| Però se non se ne andava, io suonavo.
    @wait 900
    | Brando si siede sulla macchina, che scricchiola. Guarda la striscia. Sono dodici anni che conta quelli che ha lasciato lì. Non ne aveva mai contato uno in meno.`);
  const L = ['«Mi basta sapere che ci sei.»', '«Fammi vedere dove stai.»']; if (intero()) L.push('«Allora ricominciamo. Dallo sportello.»');
  const r = await C.choose('Da una parte c\'è la porta di casa. Dall\'altra viene odore di pane.', L); await [basta, passa, registro][r](C); await chiusura(C, r);
}
async function basta(C) {
  await D(C, `brando n| Mi basta sapere che ci sei.
    @wait 700
    tobiaDl n| Non vuole entrare?
    brando n| Sì. Per questo no.
    | Si alza. Gli mette una mano sulla spalla. È una mano grande, e gli resta sopra per un po'.
    brando n| Tu hai una vita intera, lì dietro. Se entro io, entra pure Varco Grigio. Si siede a tavola. Mangia.
    @wait 700
    tobiaDl t| Undici parole, ci ho messo una notte. Le trovo un'altra volta, se vuole.
    brando f| Mandami il pane. Quello lo leggo.
    @wait 600`); C.spawn('agneseDl', 14, 7.2, 'left'); await D(C, `| Dalla grata di là spunta una testa con una treccia storta.
    agneseDl n| È lui, quello del mestolo?
    @wait 900
    brando s| ...Come si chiama?
    tobiaDl n| Agnese.
    @wait 1400
    | Brando annuisce. Continua ad annuire per tutto il tragitto fino alla porta.`);
}
async function passa(C) {
  await D(C, `brando n| Fammi vedere dove stai.
    @wait 500
    tobiaDl f| È tutto al contrario. Faccia attenzione allo scalino.`); await C.fade(1, 900); await palco(C, 'casaDi'); C.music('speranza'); await C.fade(0, 1000); await D(C, `| Il forno è una stanza bianca. Ci sono un tavolo, tre sedie, una pala. E una bambina con le mani sui fianchi.
    agneseDl n| Tu sei quello che cucina malissimo.
    brando n| Adesso sono migliorato.
    agneseDl n| Papà dice che avevi un mestolo solo. Come si chiamava?
    @wait 1000
    brando n| Agnese.
    agneseDl f| Anch'io!
    @wait 1500
    | Brando si gira verso la finestra. C'è un muro, fuori. Lo guarda con grande interesse.
    brando t| È un bel nome.
    agneseDl n| È da *mestolo*.
    tobiaDl n| Si fermi a cena. Cucina lei.
    brando n| Che c'è, in casa?
    tobiaDl f| Pane.
    @wait 700
    | Quella sera a Dirimpetto si mangia zuppa di pane. Manca qualcosa, manca sempre qualcosa. Se ne accorgono tutti e nessuno lo dice, tranne Agnese.`);
}
async function registro(C) {
  await D(C, `brando n| Allora ricominciamo. Dallo sportello.
    tobiaDl s| Lo sportello è chiuso.
    @wait 700
    brando f| E allora con chi sto parlando?`); await C.fade(1, 900); await palco(C, 'due'); C.music('speranza'); await C.fade(0, 1100); await D(C, `| La grata è appoggiata al muro, staccata. Il bancone è uno solo: hanno unito i due, e non sono alla stessa altezza. Sopra c'è un registro. Uno.
    | Da una parte è seduta Gemma. Dall'altra, al sole, un uomo col basco. Si guardano da un minuto e venti secondi.
    otmarDl n| ...Ore sei. Buongiorno.
    gemmaDl n| Sono le quattro.
    otmarDl n| Piove?
    @wait 800
    gemmaDl f| Oggi no.
    | Scrivono. Per la prima volta la domanda e la risposta stanno sulla stessa riga.
    brando n| Del Martello, di là, c'è qualcuno?
    @wait 1000
    tobiaDl t| Tobia Renn. Tamburino. Presente.
    brando n| È buono, il pane. Chi ti ha insegnato?
    tobiaDl f| Uno che cucinava malissimo.
    @wait 700
    agneseDl n| Mi chiamo come il suo mestolo!
    @emote brando !
    | La penna di Gemma si ferma. Guarda Otmar. Otmar guarda Brando, che si è messo una mano sugli occhi. Poi, tutti e due insieme, scrivono la stessa cosa.
    | «*Pausa.*»
    @wait 900
    | Alla fine della giornata il registro è pieno, e in fondo alla sala c'è la fila. Una signora coi capelli bianchi tiene a braccetto un ragazzo lungo lungo. Gli arriva al gomito.
    ginevraDl f| Permesso. Io e la capra abbiamo una cosa da dirci.`);
}
async function chiusura(C, v) {
  await C.fade(1, 900); await palco(C, 'notte'); C.music('ninna'); await C.fade(0, 1000); await D(C, `| La sera. Il carro per Ponteluce parte fra un'ora. Selene mette in fila sul muretto quello che la signora col guanto ha lasciato indietro.
    selene n| Primo. Il cartellino. Ho confrontato la scrittura con tutte le mani che conosco. Sono molte.
    brando n| E di chi è?
    selene n| Di nessuno. Chi scrive preme di più quando è stanco, quando mente, quando gli manca una parola. Qui ogni lettera pesa *uguale*. Ventuno cartellini. Non c'è una persona al mondo che prema sempre uguale.
    @wait 700
    selene n| Secondo. «Fa cena alle otto, e se non sente la porta non comincia.» È la prima cosa vera che ha detto. Lo so perché le è scappata.
    brando n| Terzo?
    | Selene apre la mano. C'è una bussola, vecchia, d'ottone. Legato all'anello c'è un cartellino azzurro. «Dragan. Manca il nord.»
    brando n| È rotta. Il nord è di là.
    selene n| Lo so. Ho aspettato un'ora che si correggesse.
    @wait 600
    | L'ago non trema. Indica un punto preciso, a occidente, oltre le case. Selene fa due passi di lato. L'ago si sposta con lei, di poco.
    selene n| Non indica una direzione. Indica un *posto*.
    @wait 900
    | L'ago, piano, comincia a girare. Nessuno dei due si è mosso.
    brando s| E adesso?
    selene n| Adesso il posto sta camminando.`);
  await C.fade(1, 1200); await C.card('Cose spaiate', `Fine del capitolo due: ${storia('spai2').fini[v]}`, 4800);
  const w = visti(); w.spaiate = { ...w.spaiate, mondo: S.flags.mondo, c2: v }; scrivi(w); chiudi('spai2', v); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

CHATS.push(
  { id: 'dlFirma', storia: 'spai2', t: 'Io firmo sempre', who: ['selene', 'brando'], bond: null, if: () => trovati() > 1 && atto() === 0, txt: `brando n| Quante carte hai firmato, in vita tua?
selene n| Undicimila e quattrocento.
brando n| E te le ricordi?
selene n| Quelle giuste, tutte.
@wait 500
selene t| Le altre non le ricordo. È così che ho capito che ce n'erano.` },
  { id: 'dlOra', storia: 'spai2', t: 'Un\'ora', who: ['brando', 'selene'], bond: null, if: () => fattaDl('capra') && atto() === 0, txt: `selene n| Nel verbale di dodici anni fa c'è scritto: «non dorme da giorni».
brando n| Dormivo sui carretti.
selene n| Io non ho dormito per tre mesi, due settimane e un giorno. Poi ho letto le lettere di mio fratello e mi sono addormentata sulla quindicesima.
brando n| E che diceva, la quindicesima?
selene c| Che la gallina stava meglio.` },
);
