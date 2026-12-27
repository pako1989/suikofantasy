// Non aprite a nessuno: dialoghi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Tre notti in un forte di ghiaccio dove qualcuno bussa. Non deve anticipare nulla della storia principale.
// Posizioni e inneschi stanno in scene36.js. I turni di guardia (guardia.js): chi regge dove sta in REGGE; chi non regge nel posto attaccato finisce in S.flags.geloMu.
import { S } from '../state.js';
import { D, set } from './story.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { guardia } from '../guardia.js';

export const PALCHI36 = {};
const palco = (C, id) => PALCHI36[id](C);
export const NOMI36 = { toscaMu: 'Tosca', elkeMu: 'Elke', rutaMu: 'Ruta', moseMu: 'Mosè', bastianoMu: 'Bastiano', gerdaMu: 'Gerda', conteMu: 'Il Conte', dodiciMu: 'Dodici', norbertoMu: 'Fra Norberto', svevaMu: 'Sveva', isoldeMu: 'Isolde', ferroMu: 'Il comandante Ferro', fuoriMu: 'Uno di fuori' };
export const giornoMu = () => S.flags.giornoMu || 0, fatta = k => !!S.flags.opereMu?.[k], gelati = () => S.flags.geloMu || [], risposte = () => S.flags.rispMu || 0, oggiFatto = () => S.flags.lavoroMu === giornoMu() + 1;
const gelato = k => gelati().includes(k);

// ---------------------------------------------------------------- La guarnigione: chi regge dove. `no`: il posto in cui non regge; `salva`: il lavoro che toglie il problema
export const REGGE = {
  bastianoMu: { n: 'Bastiano', no: 'levante', salva: 'lanterne', s: 'Ha paura del buio.', ok: 'Ha paura del buio, ma a levante adesso ci sono le lanterne.' },
  gerdaMu: { n: 'Gerda', no: 'ponente', salva: 'campana', s: 'È sorda da un orecchio: dove fischia il vento non sente arrivare niente.', ok: 'È sorda da un orecchio, ma la campana la sente anche con i piedi.' },
  conteMu: { n: 'Il Conte', no: 'levante', salva: 'parapetto', s: 'Soffre di vertigini. Lo nega con molte parole.', ok: 'Soffre di vertigini, ma a levante adesso c\'è un parapetto a cui tenersi.' },
  dodiciMu: { n: 'Dodici', no: 'cancello', s: 'Non si avvicina al fuoco. Ha le mani bruciate.' },
  norbertoMu: { n: 'Fra Norberto', no: 'ponente', salva: 'stufa', s: 'Al caldo si addormenta, anche in piedi.', ok: 'Al caldo si addormenta, ma il muro di ponente ormai è freddo.' },
  svevaMu: { n: 'Sveva', no: 'cancello', s: 'Ha sedici anni. Se qualcuno piange, apre.' },
};
export const saMu = k => !!S.flags.saMu?.[k]; const impara = k => { (S.flags.saMu ||= {})[k] = 1; };
export const regge = (k, posto) => REGGE[k].no !== posto || !!REGGE[k].salva && fatta(REGGE[k].salva);
export const OPERE = {
  lanterne: ['Le lanterne di levante', 'La scala e la torre di levante sono di nuovo illuminate.'], parapetto: ['Il parapetto', 'A levante c\'è di nuovo qualcosa fra i piedi e il vuoto.'],
  campana: ['La campana', 'Ha di nuovo il batacchio. Si sente fino in fondo ai piedi.'], stufa: ['Il tubo della stufa', 'Il caldo resta nello stanzone, e non se ne va più nel muro di ponente.'],
};
export const POSTI = [
  { id: 'levante', n: 'Levante', get d() { return fatta('lanterne') && fatta('parapetto') ? 'Torre alta. Adesso c\'è luce, e un parapetto.' : fatta('lanterne') ? 'Torre alta, illuminata. Manca il parapetto.' : fatta('parapetto') ? 'Torre alta, col parapetto. È buia.' : 'Torre alta, buia, senza parapetto.'; } },
  { id: 'ponente', n: 'Ponente', get d() { return `Camminamento basso. Il vento ci fischia dentro${fatta('stufa') ? ', e il muro è freddo.' : ', ma il tubo della stufa scalda il muro.'}`; } },
  { id: 'cancello', n: 'Cancello', d: 'A terra, col braciere acceso, a un palmo da chi bussa.' },
];
const NOTTI = ['levante', 'ponente', 'cancello'];
async function turni(C) {
  const n = giornoMu(), q = { titolo: ['La prima notte', 'La seconda notte', 'La terza notte'][n], dice: ['Un colpo solo, al tramonto. Poi più niente.', 'Stasera i colpi sono due.', 'Tre colpi, e il cancello che trema.'][n], posti: POSTI, noi: ['levante', 'ponente', 'cancello'],
    gente: Object.keys(REGGE).filter(k => !gelato(k)).map(k => ({ id: k, n: REGGE[k].n, d: !saMu(k) ? `${REGGE[k].n}. Non sai ancora dove regge e dove no: di giorno potevi chiederglielo.` : fatta(REGGE[k].salva) ? REGGE[k].ok : REGGE[k].s })) };
  const r = await guardia(q), dove = NOTTI[n], cede = r.turni[dove].find(k => !regge(k, dove)); if (cede) (S.flags.geloMu ||= []).push(cede); S.flags.guardiaMu = r; return { giusto: r.noi === dove, cede, dove, noi: r.noi, li: r.turni[dove] };
}
const rispondi = async C => { const s = await C.choose('Rispondere?', ['Un colpo sul legno, piano', 'No. Nessuno risponde']); if (!s) S.flags.rispMu = risposte() + 1; return !s; };

// ---------------------------------------------------------------- Primo giorno: l'arrivo
export async function prologo(C) {
  await palco(C, 'arrivo'); C.music('brina'); await C.fade(0, 1400);
  await D(C, `| Forte Zero è alla fine della strada. Dopo c'è il Muro, e dopo il Muro c'è una parte di carta geografica su cui nessuno ha mai scritto niente.
    | Ci mandano trenta soldati per volta. Non i migliori.
    elkeMu n| Allora. Io ho mangiato la cena di un generale. Fagiano. Tu?
    rutaMu n| Ho curato i feriti in ordine di gravità.
    elkeMu s| E ti hanno mandata *qui?*
    rutaMu n| Alcuni avevano la divisa sbagliata. Il quarto, il settimo e il nono.
    elkeMu n| E tu, sergente?
    @wait 500
    toscaMu n| Ho aperto una porta.
    elkeMu n| E basta?
    toscaMu n| Dovevo tenerla chiusa.
    @wait 400 ; walk svevaMu 18.6 11.6 80
    svevaMu d| Tamburina Sveva, di picchetto al cancello! Chi siete, da dove venite e, se posso, avete del formaggio?
    toscaMu n| Fermo Tosca, sergente. Mi manda il tribunale. Dov'è il comandante?
    | Sveva guarda il grosso soldato accanto a lei. Il grosso soldato si guarda gli stivali.
    bastianoMu t| È uscito.
    toscaMu n| Quando torna?
    bastianoMu t| Quattro notti fa.
    @walk moseMu 21.8 10.8 40
    moseMu n| Zuppa. Prima la zuppa, poi le brutte notizie. È un ordine del cuoco.
    toscaMu n| Il cuoco dà ordini?
    moseMu n| Da quattro giorni sì. Mosè Quaglia. Sono qui per una rissa. Mi hanno dato sei mesi.
    elkeMu n| E quando finiscono?
    moseMu n| Ventidue anni fa.`);
  await D(C, `| Le mostra un foglio inchiodato alla bacheca. È la scrittura di uno che aveva fretta e le mani fredde.
    moseMu n| L'ha lasciato Ferro, il comandante. Un brav'uomo. Contava i cucchiai.
    | «A chi comanda dopo di me. Quando fa buio, non aprite a nessuno. Nemmeno a me.»
    @wait 700
    toscaMu n| E chi dovrebbe venire, a bussare, quassù?
    | Non risponde nessuno. Bastiano è diventato bianco. Sveva si mette dritta, molto dritta.
    svevaMu n| Lei adesso è il grado più alto, sergente. È degradata, ma il resto di noi lo è di più.
    @emote toscaMu …
    toscaMu n| Quanti siete?
    moseMu n| Trenta, con voi tre. In piedi, sei. Gli altri hanno la febbre bianca. Non muoiono. Dormono, e hanno freddo.
    toscaMu d| Va bene. Mostratemi che cosa è rotto.
    elkeMu r| Vuole l'elenco in ordine di gravità?`);
}
// ---------------------------------------------------------------- Le notti
export async function notte(C) { return [notte1, notte2, notte3][giornoMu()](C); }
const caduto = k => ({
  bastianoMu: `| Bastiano è in cima alla scala, nel buio, con gli occhi chiusi. Non è scappato. È rimasto lì dove gli avevano detto, e il buio gli è salito addosso, bianco, fino al mento.`,
  gerdaMu: `| Gerda guardava dalla parte giusta. Loro sono arrivati dall'altra, quella dell'orecchio sordo. Ha ancora il martello alzato. Adesso è coperto di brina, e lei anche.`,
  conteMu: `| Il Conte si è seduto per terra, lontano dal bordo, con la schiena alla torre. Si è scusato con qualcuno. La brina gli ha fatto i baffi bianchi, e lui non se n'è accorto.`,
  norbertoMu: `| Fra Norberto dorme in piedi contro il muro caldo, con un sorriso da bambino. La brina gli è salita fino alla barba senza svegliarlo.`,
  dodiciMu: `| Dodici si è messo il più lontano possibile dal braciere. Dove non arrivava il caldo è arrivato il resto. È in piedi, bianco, e guarda ancora il fuoco.`,
  svevaMu: `| Sveva ha una mano sul chiavistello. Lo stava aprendo. «Piangeva», riesce a dire. Poi la brina le chiude la bocca, come si chiude una lettera.`,
}[k]);
const crollo = r => r.cede ? caduto(r.cede) + `\n    rutaMu d| Il cuore batte. Piano, ma batte. Accanto alla stufa, presto!` : '';

async function notte1(C) {
  await palco(C, 'sera'); C.music('cella'); await C.fade(0, 900);
  await D(C, `| Il sole va giù dietro il Muro alle tre del pomeriggio, senza salutare.
    toscaMu n| Allora. Che cosa succede, adesso?
    norbertoMu n| Adesso si sta zitti, sergente. Anch'io, e per me è un sacrificio.
    @wait 900 ; sfx knock ; shake .3 ; wait 900
    | Un colpo. Sul cancello, all'altezza di una mano.
    elkeMu s| ...Il vento.
    dodiciMu n| No.
    moseMu t| Uno. Stasera uno.
    toscaMu n| Perché, di solito quanti sono?
    moseMu n| Dipende. Uno, due, tre. Non ho mai... Io la sera faccio i piatti.
    | A Mosè tremano le mani. Le mette in tasca, tutte e due, come si nasconde qualcosa.
    toscaMu d| Tre posti da guardare, sei persone in piedi. Bene. Ditemi i nomi.`);
  const r = await turni(C);
  await D(C, `| Le scarpe sulla neve, poi più niente. Il forte trattiene il fiato.
    toscaMu n| Il legno è ancora tiepido, dove ha bussato. No. Non tiepido. *Meno freddo.*`);
  if (await rispondi(C)) await D(C, `@sfx knock ; wait 900
    | Tosca batte una nocca sul legno. Una volta.
    @wait 700 ; sfx knock ; wait 260 ; sfx knock ; wait 260 ; sfx knock ; wait 260 ; sfx knock ; wait 500
    | Quattro colpi. Subito, in fila, come quando si aspetta da tanto.
    @emote moseMu !
    moseMu s| No. No, *quattro* no.
    toscaMu n| Che cosa vuol dire quattro?
    moseMu t| Che la zuppa si attacca. Devo andare.`); else await D(C, `| Tosca tiene la mano aperta sul legno, senza bussare. Dall'altra parte, all'altezza della sua, la brina ha la forma di cinque dita.
    @wait 600
    toscaMu n| ...Chiunque sia, sta appoggiato anche lui.`);
  await D(C, `@sfx wind ; shake .5
    elkeMu s| Sergente! *Levante!* Si arrampicano!`);
  await palco(C, 'levante'); C.music('battaglia'); await C.fade(0, 400);
  await D(C, `${crollo(r) || `| ${r.li.length ? r.li.map(k => REGGE[k].n).join(' e ') + (r.li.length > 1 ? ' non si sono mossi. Tengono la scala.' : ' non si è mosso di un passo. La scala tiene.') : 'La torre è vuota. La scala è già bianca di brina.'}`}
    | Dal bordo della torre salgono delle cose che sembrano cani, finché non si vede che attraverso ci passa la luna.
    ${r.giusto ? `elkeMu n| Meno male che eravamo già qui.` : `elkeMu a| Tre rampe di corsa! *Tre!* E loro erano già su!`}`);
  await C.battle(r.giusto ? 'brividiMu' : 'brividi2Mu');
  await palco(C, 'levanteDopo'); C.music('triste'); await C.fade(0, 800);
  await D(C, `| All'alba i brividi sono pozzanghere. Poi non sono neanche quelle.
    elkeMu n| Sergente. Venga a vedere le orme. Là sotto, davanti al Muro.
    | Impronte di stivali, nella neve, a decine. Una fila dritta, da una torre all'altra.
    toscaMu n| Quindi erano lì. Tutta la notte.
    elkeMu n| Sì, ma guardi le *punte.* Se uno vuole entrare, sta con la faccia al Muro. Giusto?
    @wait 600
    elkeMu s| Questi ci davano le spalle.`);
  S.flags.giornoMu = 1; S.obj = 'Fai un lavoro e parla con la gente, poi chiudi il cancello';
}

async function notte2(C) {
  await palco(C, 'sera'); C.music('cella'); await C.fade(0, 900);
  await D(C, `| Seconda sera. Nessuno ha detto di riunirsi davanti al cancello. Ci sono tutti.
    @wait 700 ; sfx knock ; wait 420 ; sfx knock ; shake .3 ; wait 800
    | Due colpi.
    ${gelato('svevaMu') ? 'elkeMu' : 'svevaMu'} n| Ieri uno, oggi due. Domani tre? Chi è che *conta*, là fuori?
    rutaMu n| Ieri un colpo, e sono saliti da levante. Può essere un caso. I casi, di solito, non bussano.
    toscaMu d| Ai posti.`);
  const r = await turni(C);
  if (await rispondi(C)) await D(C, `@sfx knock ; wait 380 ; sfx knock ; wait 800
    | Tosca batte due colpi. Uguali. Per dire: ho sentito.
    @wait 600 ; sfx knock ; wait 260 ; sfx knock ; wait 260 ; sfx knock ; wait 260 ; sfx knock ; wait 400
    | Quattro. Poi un rumore lungo e basso, contro il legno. Come di qualcuno che scivola giù e si siede.
    toscaMu t| ...È stanco.`); else await D(C, `| Tosca non risponde. Dall'altra parte aspettano. Si sente proprio, che aspettano.
    @wait 900
    toscaMu n| Al processo mi hanno chiesto perché avevo aperto. Ho detto: perché avevano smesso di bussare.`);
  await D(C, `@sfx wind ; shake .5
    rutaMu d| *Ponente!* Entrano dal camminamento!`);
  await palco(C, 'ponente'); C.music('battaglia'); await C.fade(0, 400);
  await D(C, `${crollo(r) || `| ${r.li.length ? r.li.map(k => REGGE[k].n).join(' e ') + (r.li.length > 1 ? ' hanno chiuso il passaggio con le brande, e ci stanno seduti sopra.' : ' ha chiuso il passaggio con una branda, e ci sta sopra in piedi.') : 'Il camminamento è vuoto. Il vento ci passa come in un flauto.'}`}
    ${r.giusto ? `toscaMu d| Due colpi, ponente. *Contano i posti.*` : `toscaMu d| Due colpi, ponente. Contano i posti! Ce lo stavano *dicendo!*`}`);
  await C.battle(r.giusto ? 'brividi3Mu' : 'brividi2Mu');
  await palco(C, 'breccia'); C.music('cella'); await C.fade(0, 500);
  await D(C, `@sfx scricchiolio ; shake .7
    | Il freddo ha spaccato la sbarra. Il cancello si apre da solo, di un palmo, poi di un passo.
    @wait 500 ; arriva isoldeMu 20 8.6 down ; sfx ice
    | Sulla soglia c'è una donna con una divisa che non si usa più. Ha la brina sulle ciglia. Ha una lancia, e la tiene come la terrebbe chiunque di loro.
    elkeMu s| È... è una di *noi?*
    | La donna apre la bocca. Ne esce un filo di vapore, e nessuna parola. Mette la lancia di traverso.
    toscaMu d| *Nessuno passa.* Indietro! Dietro di me!`);
  await C.battle('isoldeMu');
  await palco(C, 'monta'); C.music('triste'); await C.fade(0, 700);
  await D(C, `| La donna è in ginocchio sulla soglia. Non è mai venuta avanti. Neanche di un passo. Tosca se ne accorge adesso, guardando la neve.
    @wait 600
    isoldeMu t| ...Chi... monta?
    @sfx smash ; emote moseMu !
    | Il mestolo di Mosè è per terra. Mosè no. Mosè è ancora in piedi, ma si vede che non sa come.
    toscaMu n| Che cosa ha detto?
    moseMu t| «Chi monta.» Si dice... si dice al cambio della guardia.
    @wait 500 ; walk isoldeMu 20 7.8 24
    | La donna si alza appoggiandosi alla lancia. Li guarda uno per uno. Conta. Poi esce, all'indietro, e tira il cancello finché non si chiude.
    @sparisci isoldeMu ; sfx door ; wait 800
    elkeMu s| L'ha chiuso *lei.* Da fuori.`);
  S.flags.giornoMu = 2; S.obj = 'Parla con Mosè nello stanzone, poi chiudi il cancello';
}

// ---------------------------------------------------------------- Il terzo giorno: Mosè
export async function confessione(C) {
  await palco(C, 'mose'); C.music('memoria'); await C.fade(0, 700);
  await D(C, `| Mosè pela patate. Ne ha pelate il doppio di quelle che servono.
    toscaMu n| Le brande sono sessanta.
    moseMu n| È una camerata grande.
    toscaMu n| Le scodelle sono sessanta. Cucini per sessanta. Ogni sera metti una pentola fuori dal cancello, e dici che è per i corvi.
    @wait 600
    toscaMu n| Chi c'era in quelle altre trenta brande, Mosè?
    | Il coltello si ferma. La buccia, lunga e sottile, continua a dondolare.
    moseMu t| La guarnigione. Quella prima. Quella *mia.*
    moseMu t| Ventidue anni fa l'inverno non è finito. È venuto giù da nord, e aveva una faccia. La capitana disse: se arriva al Muro, il Muro cade, e dopo il Muro ci sono i paesi. Allora lo fermiamo prima. Uscì con trenta persone.
    moseMu t| Io restai al cancello. Avevo la chiave. Avevo la chiave perché ero il più giovane degli anziani, e perché cucinavo male.
    @wait 500
    moseMu t| Il tenente mi disse: non aprire a nessuno, finché non è finita. Lei invece mi aveva detto: quando non ce la facciamo più, busso quattro volte. Tu apri, e ci date il cambio.
    toscaMu n| E ha bussato.
    moseMu t| La terza notte. Quattro colpi. Io avevo la mano sulla chiave.
    @wait 900
    moseMu t| E ho aspettato un ordine.
    | Fuori, il vento prova la porta e se ne va.
    moseMu t| La mattina non bussava più nessuno. Sono andato a vedere. Erano in piedi, in fila, bianchi. Con le spalle al Muro. Nessuno gli aveva dato il cambio, e allora non sono smontati.`);
  await D(C, `rutaMu s| Un battito al minuto.
    toscaMu n| Come?
    rutaMu n| Il corvo che ho trovato in cortile. Gelato. Ieri me lo sono dimenticato in tasca, sotto la mano. Stamattina mi ha beccata. La stufa non li scioglie. Una *mano* sì.
    @wait 500
    rutaMu d| Quelli là fuori non sono morti, sergente. Sono di turno.
    elkeMu s| E ogni notte bussano. Uno, levante. Due, ponente. Non vogliono entrare. Ci *avvisano!*
    toscaMu t| E noi abbiamo preso a spallate la loro capitana.
    moseMu t| Isolde. Si chiama Isolde.
    | Si asciuga le mani nel grembiule, prima una e poi l'altra. All'anulare sinistro c'è un anello che nessuno aveva guardato.
    moseMu t| È mia moglie.`);
  await D(C, `@wait 900
    | Elke torna dalla bacheca col foglio di Ferro. L'aveva staccato per disegnarci una dama. Dietro c'è scritto altro.
    | «Li ho visti. Vado a dare il cambio a uno di loro, almeno a uno. Se torno a chiedere di entrare, vuol dire che non ho retto, e che dietro di me c'è l'inverno. Allora non aprite. Nemmeno a me.»
    toscaMu n| Non era un ordine contro di loro. Era contro se stesso.
    @wait 500
    toscaMu d| Stanotte saranno tre colpi. Il cancello. Quello grosso viene di qui.
    elkeMu n| E noi non apriamo a nessuno.
    toscaMu d| No. Noi *usciamo.*`);
  set('veroMu'); S.obj = 'Prepara il forte, poi vai al cancello';
}

async function notte3(C) {
  await palco(C, 'sera'); C.music('consiglio'); await C.fade(0, 900);
  await D(C, `| Terza sera. Mosè ha portato fuori la pentola grande. Quella da sessanta.
    @wait 700 ; sfx knock ; wait 420 ; sfx knock ; wait 420 ; sfx knock ; shake .6 ; wait 700
    toscaMu n| Tre. Il cancello.
    ${gelato('conteMu') ? 'elkeMu n| Ha bussato come sempre. Anche dopo ieri. Io non gli avrei più detto niente, a noi.' : 'conteMu n| Notate, sergente: ci hanno avvertiti anche stasera. Dopo come li abbiamo trattati. Nella mia famiglia non si sarebbe usato.'}`);
  const r = await turni(C);
  if (await rispondi(C)) await D(C, `@sfx knock ; wait 380 ; sfx knock ; wait 380 ; sfx knock ; wait 700
    | Tre colpi. Poi Tosca appoggia la fronte al legno.
    toscaMu d| Ho sentito. Resistete ancora un'ora. *Arriviamo.*
    @wait 700 ; sfx knock ; wait 900
    | Un colpo solo, leggero. Non è un posto. È un va bene.`); else await D(C, `| Tosca non risponde. Lo dice a voce bassa, per non farsi sentire.
    toscaMu n| Se busso, ci sperano. Prima voglio vedere se ci riesco.`);
  await D(C, `${crollo(r) || `| ${r.li.length ? `${r.li.map(k => REGGE[k].n).join(' e ')} ${r.li.length > 1 ? 'si mettono' : 'si mette'} ai due lati del cancello.` : 'Al cancello non resta nessuno. Lo terrà aperto la pentola.'}`}
    toscaMu n| La chiave, Mosè.
    | Mosè la porta al collo, sotto la camicia. Da ventidue anni.
    moseMu t| No. La giro io.
    @wait 400 ; sfx door ; shake .5 ; wait 600`);
  await C.fade(1, 700); await palco(C, 'fila'); C.music('brina'); await C.fade(0, 1200);
  await D(C, `| Sono in fila, dritti, con le spalle al Muro. La brina gli ha disegnato addosso una divisa che non si usa più.
    | Dovevano essere trenta. Sono trentuno. L'ultimo ha la divisa nuova.
    elkeMu s| Comandante Ferro?
    ferroMu t| ...Contati... i cucchiai?
    moseMu t| Ci sono tutti, comandante. Tutti.
    @wait 500 ; walk moseMu 19.4 12 24
    | Mosè si ferma davanti a sua moglie. Lei guarda avanti. È di turno.
    moseMu t| Isolde. Sono... sono in ritardo.
    @wait 1000 ; sfx quake ; shake 1.2
    isoldeMu d| ...*Dopo.*
    | La neve, davanti a loro, si alza in piedi.
    toscaMu s| Quello è...
    rutaMu n| Quello è il fondo. Sotto tutti gli inverni ce n'è uno. È lui.
    @shake .8
    toscaMu d| Voi tenete la fila! Il primo turno è *nostro!*`);
  await C.battle('fondoMu');
  await palco(C, 'scelta'); C.music('speranza'); await C.fade(0, 1100);
  await D(C, `| Non muore. Un inverno non muore. Si sdraia, lontano, e si mette ad aspettare domani sera.
    @wait 700
    rutaMu n| Tornerà.
    isoldeMu n| ...Torna... sempre.
    | Nessuno dei trenta si è mosso. Hanno vinto, e guardano ancora avanti. Hanno tutti la stessa domanda, e la fa lei.
    isoldeMu t| ...Chi monta?
    | Alle spalle di Tosca il cancello è aperto. Dentro c'è una stufa, e gente che dorme. Davanti c'è tutto il resto.${risposte() >= 2 ? `
    | Isolde fa una cosa strana. Alza la mano e batte le nocche sulla sua lancia, piano: uno, due. I colpi di Tosca. *Ho sentito.*` : ''}`);
  const opz = [['«Montiamo noi. Voi andate a dormire»', 0], ['«Nessuno. Si chiude, e si va via di qui»', 1], ...(risposte() >= 2 ? [['«Un\'ora per uno. Il cancello resta aperto»', 2]] : [])];
  const s = opz[await C.choose('Che cosa risponde Tosca?', opz.map(o => o[0]))][1]; S.flags.fineMu = s; await FINALI[s](C); await chiude(C, s);
}

// ---------------------------------------------------------------- Finali
const scongelati = () => gelati().length ? `| ${gelati().map(k => REGGE[k].n).join(', ').replace(/, ([^,]*)$/, ' e $1')} si ${gelati().length > 1 ? 'svegliano' : 'sveglia'} con una mano sulla fronte. ${gelati().includes('svevaMu') ? 'Sveva chiede subito se è in punizione.' : gelati().includes('conteMu') ? 'Il Conte dice che stava riflettendo.' : gelati().includes('gerdaMu') ? '«Eh?» dice Gerda, e per tutti è una bellissima parola.' : 'La prima cosa che chiede è chi c\'è di guardia.'}\n    ` : '';
const FINALI = {
  async 0(C) {
    await D(C, `toscaMu d| Monta il sergente Fermo, con chi vuole.
      @wait 700
      elkeMu n| Io, uno che mi ha fatto mangiare tre giorni, un favore glielo devo. Ma *uno*.
      rutaMu n| Se sto fuori con voi, nessuno si addormenta davvero. Quindi sto fuori.
      | Escono in ventinove. Quelli con la febbre bianca escono con la coperta addosso. ${gelato('bastianoMu') ? 'Bastiano lo svegliano apposta, e viene anche lui.' : 'Bastiano si mette vicino a Tosca, perché qui fuori è molto buio.'}
      | La vecchia fila si gira. È la prima volta in ventidue anni che vedono il Muro di faccia.
      isoldeMu t| ...Consegne?
      toscaMu n| Le conosciamo. Uno levante, due ponente, tre il cancello.
      isoldeMu n| ...E quattro.
      toscaMu n| E quattro.`);
    await C.fade(1, 1200); await palco(C, 'finCambio'); C.music('ninna'); await C.fade(0, 1400);
    await D(C, `| Dentro, trenta persone dormono in trenta brande che le aspettavano. Mosè gira con la pentola e una mano sola, perché l'altra la tiene Isolde.
      moseMu t| È fredda.
      isoldeMu n| ...La zuppa?
      moseMu t| La mano.
      isoldeMu f| ...Era peggio... la zuppa.
      | Lui ride, e poi non ride più, e lei gli lascia fare tutte e due le cose.
      @wait 800
      | Ferro ha scritto alla capitale. «Servono trenta persone. Non per punizione. Con le sciarpe.» La lettera ci mette un mese ad arrivare, e un altro a essere creduta.`);
    await C.fade(1, 1200); await palco(C, 'finFila'); C.music('brina'); await C.fade(0, 1400);
    await D(C, `| Fuori la neve sale fino alle ginocchia. Elke ha finito gli argomenti il nono giorno, e ha ricominciato dal fagiano. Poi ha smesso anche lei. Da un pezzo nessuno parla.
      | Tosca ha la brina sulle ciglia. Conta i battiti. Uno al minuto. Va bene. Uno al minuto è ancora contare.
      @wait 1200 ; sfx knock ; wait 300 ; sfx knock ; wait 300 ; sfx knock ; wait 300 ; sfx knock ; wait 900
      | Quattro colpi. Ma non li ha dati lei. Vengono da *dentro.*
      @sfx door ; wait 500
      | Il cancello si apre. C'è luce, e odore di patate, e sulla soglia ci sono trenta persone con la sciarpa.
      isoldeMu d| Montiamo noi.`);
  },
  async 1(C) {
    await D(C, `| Tosca guarda i trenta. Poi guarda i suoi, quelli con la febbre, quelli di sedici anni.
      toscaMu t| Una volta ho aperto una porta e ho salvato undici persone. Me l'hanno chiesto tutti, se lo rifarei. Nessuno mi ha chiesto se potevo salvarne *sessanta*.
      isoldeMu n| ...Capito.
      toscaMu t| Non doveva capire. Doveva *arrabbiarsi!*
      isoldeMu n| ...Porti... a casa... la tamburina.
      @wait 800 ; walk moseMu 20.2 11.6 24
      moseMu n| Io resto. Ho un turno da recuperare.`);
    await C.fade(1, 1200); await palco(C, 'finVia'); C.music('triste'); await C.fade(0, 1400);
    await D(C, `| Partono all'alba, con le slitte. I malati sotto le coperte. ${gelati().length ? `Sopra, legati bene, quelli gelati: ci vorranno molte mani, ma nei paesi ce ne sono. ` : ''}Nessuno ha chiuso a chiave. La chiave ce l'ha Mosè.
      elkeMu t| Mi dica che era la cosa giusta.
      toscaMu n| Era una cosa. Ce n'era un'altra. Non so quale fosse quella giusta, e non lo saprò più.
      @wait 700
      | Davanti al Muro c'è una fila di trentadue persone, adesso. L'ultima è bassa, larga, e ha un mestolo invece della lancia. Tiene per mano quella accanto.`);
    await C.fade(1, 1400); await palco(C, 'finPorta'); C.music('ninna'); await C.fade(0, 1400);
    await D(C, `| Tosca vive in un paese a sud, dove l'inverno arriva a dicembre e a marzo se ne va. Fa la falegname. Fa porte.
      | Le hanno detto che è strano: tutte le sere, quando viene buio, si siede vicino alla sua, e sta attenta.
      @wait 1100 ; sfx knock ; wait 1400
      | Un colpo.
      | Potrebbe essere il vento. Potrebbe essere un vicino che vuole del sale. Potrebbero essere finiti, lassù, quelli che lo tenevano fermo.
      @wait 900
      toscaMu n| ...Levante.
      | Si alza, prende il cappotto, e va ad aprire.`);
  },
  async 2(C) {
    await D(C, `toscaMu d| Un'ora per uno. Siamo sessanta. In un'ora non si gela nessuno. In ventidue anni sì.
      | Isolde la guarda. Le sue labbra provano una parola che non usa da molto.
      isoldeMu s| ...Il cancello...
      toscaMu d| Aperto. Con la stufa sulla soglia. Chi smonta entra e chi monta esce. Se l'inverno guarda di qui, vede sempre qualcuno appena scaldato.
      moseMu s| L'ordine è di non aprire a *nessuno.*
      toscaMu n| Lo so. Io sono qui per quello.
      @wait 800
      | Nessuno si muove. Poi il più giovane dei trenta si volta. Sul collo gli si rompe una crosta di ghiaccio di ventidue anni, con un rumore da biscotto.
      fuoriMu t| ...Avete... risposto. Pensavamo... che non ci fosse più nessuno. Che bussavamo... a un muro.`);
    await C.fade(1, 1200); await palco(C, 'finAperta'); C.music('speranza'); await C.fade(0, 1400);
    await D(C, `${scongelati()}| Hanno portato la stufa sulla soglia in otto. Gerda ha dato gli ordini. Non ha sentito nessuna delle risposte.
      norbertoMu f| Principale, io non ti chiedo mai niente. Ma guarda che *bello.*
      | Dodici sta seduto a tre passi dal fuoco. Ieri erano dieci.
      elkeMu r| Allora! Primo turno, secondo turno, terzo turno. Chi ha fame alzi la mano. Sessanta. Mosè, avevi *ragione* tu!
      | Mosè non risponde. Ha una scodella in mano, e la tiene davanti a Isolde da un po'.
      moseMu t| Te l'ho messa fuori tutte le sere.
      isoldeMu n| ...Lo so.
      moseMu t| Tornava sempre piena.
      isoldeMu t| ...Eravamo di turno. Non si mangia... di turno.
      | Prende il cucchiaio. Assaggia. Ci pensa per molto tempo.
      isoldeMu f| ...Fa ancora schifo.
      @wait 900
      | Mosè si siede per terra, nella neve, e piange come si ride.`);
    await C.fade(1, 1200); await palco(C, 'finTurno'); C.music('ninna'); await C.fade(0, 1400);
    await D(C, `| Di notte, adesso, a Forte Zero non si bussa. Si dà una voce.
      toscaMu n| Chi monta?
      svevaMu d| Monto io, sergente!
      toscaMu n| Tu dormi. Hai sedici anni.
      svevaMu s| Diciannove! Ho... Come lo sa?
      toscaMu n| Lo sanno tutti, Sveva. Anche quelli fuori.
      | Tosca si tira su il bavero ed esce. Accanto a lei, nella fila, c'è uno che ha vent'anni da ventidue anni. Le fa posto.
      @wait 800
      | In fondo, molto lontano, l'inverno guarda la porta aperta. La guarda tutta la notte. Non sa da che parte prenderla.`);
  },
};
async function chiude(C, r) { await C.fade(1, 2000); await C.card('Non aprite a nessuno', storia('muro').fini[r], 4600); chiudi('muro', r); set('finita'); S.obj = ''; C.save(); C.theEnd(); }

// ---------------------------------------------------------------- Di giorno: la gente
const G = giornoMu, v = (...L) => () => L[Math.min(G(), L.length - 1)]();
export const VOCI36 = {
  bastianoMu: v(() => { impara('bastianoMu'); return `bastianoMu t| Sergente, posso dire una cosa? Però non la dica agli altri.\ntoscaMu n| Dimmi.\nbastianoMu t| Mi chiamano Montagna. Però a levante, dove è buio, io non ci sto. Il buio è più grosso di me.${fatta('lanterne') ? '\ntoscaMu n| Ho riacceso le lanterne.\nbastianoMu f| ...Allora ci sto. Però le guardo spesso.' : ''}`; },
    () => { impara('bastianoMu'); return `bastianoMu n| Mia madre lasciava una candela alla finestra. Diceva che era per lei.\nbastianoMu t| ${fatta('lanterne') ? 'Con le lanterne, levante assomiglia un po\' a casa.' : 'A levante non c\'è neanche una lanterna. Io, lì sopra, non reggo. Lo dico prima.'}`; },
    () => { impara('bastianoMu'); return `bastianoMu t| Ventidue anni al buio. Io non riesco a fare la cantina.\n@wait 400\nbastianoMu d| Quando usciamo mi metta davanti. Così loro vedono qualcuno di grosso, che arriva.`; }),
  gerdaMu: v(() => { impara('gerdaMu'); return `toscaMu n| Come va la sbarra del cancello?\ngerdaMu n| *Quaranta!*\ntoscaMu n| ...Quaranta che cosa?\ngerdaMu n| Anni che batto il ferro! Da sinistra non ci sento. A ponente, col vento che fischia, mi arrivano addosso e io li saluto.${fatta('campana') ? '\ngerdaMu f| Però la campana la sento! Coi *piedi!*' : ''}`; },
    () => { impara('gerdaMu'); return `gerdaMu n| Hanno bussato, ieri? Io ho sentito *battere.* È diverso.\ntoscaMu n| Diverso come?\ngerdaMu n| Uno che vuole entrare batte forte. Quello lì batte *giusto.* Come in officina, quando si lavora in due.\n${fatta('campana') ? 'gerdaMu n| Bella, la campana. Adesso posso stare anche a ponente.' : 'gerdaMu n| Ma non mettermi a ponente! Fischia, e io non sento!'}`; },
    () => { impara('gerdaMu'); return `gerdaMu t| La sbarra l'ha spaccata il freddo. Ne faccio un'altra?\ntoscaMu n| No.\ngerdaMu n| Eh?\ntoscaMu n| *No!*\ngerdaMu f| Bene. Era una brutta sbarra.`; }),
  conteMu: v(() => { impara('conteMu'); return `conteMu n| Ludovico Ansaldo, conte di Valbruna. So che non mi crederà.\ntoscaMu n| Perché è qui?\nconteMu n| Ho detto a un principe che era un cretino. Lo era. Quanto alla torre di levante, io la eviterei: non per me, si capisce. È che ${fatta('parapetto') ? 'adesso c\'è un parapetto, quindi non ho più obiezioni.' : 'manca il parapetto, e l\'altezza è una cosa volgare.'}`; },
    () => { impara('conteMu'); return `conteMu n| Ho guardato quelle orme con il cannocchiale. Da terra, naturalmente.\nconteMu n| Quando mio nonno riceveva il re, la servitù si metteva così: in fila, spalle alla casa. Non si dà la schiena a ciò che si assedia, sergente. La si dà a ciò che si *serve.*${fatta('parapetto') ? '' : '\nconteMu t| E a levante, se può, mandi qualcun altro. Mi gira la testa. Ecco, l\'ho detto.'}`; },
    () => { impara('conteMu'); return `conteMu t| Ho una casa con novanta stanze. In ventidue anni non ho mai chiesto a quello che stava alla porta se aveva freddo.\n@wait 400\nconteMu n| Si chiamava Piero. Credo.`; }),
  dodiciMu: v(() => { impara('dodiciMu'); return `toscaMu n| Come ti chiami?\ndodiciMu n| Dodici.\ntoscaMu n| È la branda?\ndodiciMu n| È quanti ne ho tirati fuori.\n| Ha le mani bruciate fino ai gomiti. Quando passa il braciere del cancello, cambia strada.\ndodiciMu n| Dovunque. Non lì.`; },
    () => { impara('dodiciMu'); return `dodiciMu n| Ieri ho contato i passi, fuori.\ntoscaMu n| E?\ndodiciMu n| Zero. Tutta la notte. Chi vuole entrare gira, prova. Questi stanno.\n@wait 400\ndodiciMu n| Al cancello, col fuoco, no. Gli altri posti sì.`; },
    () => { impara('dodiciMu'); return `dodiciMu n| Nella casa erano in tredici.\n@wait 700\ndodiciMu n| Stanotte, là fuori, trenta. Voglio cambiare numero.`; }),
  norbertoMu: v(() => { impara('norbertoMu'); return `norbertoMu f| Io prego per tutti, sergente. Anche per quelli che bussano. Il Principale non mi ha detto di fare eccezioni.\ntoscaMu n| Perché l'hanno mandata qui?\nnorbertoMu t| Mi sono addormentato durante una messa.\ntoscaMu n| Capita.\nnorbertoMu t| La *dicevo* io. Al caldo non resisto.${fatta('stufa') ? ' Per fortuna ha chiuso il tubo: a ponente adesso si gela che è una meraviglia.' : ' E a ponente il muro è tiepido come un gatto.'}`; },
    () => { impara('norbertoMu'); return `norbertoMu n| Stanotte ho detto le preghiere vicino al cancello. A un certo punto, da fuori, qualcuno ha detto amen.\ntoscaMu s| Che *voce* aveva?\nnorbertoMu t| Stanca. Come la mia al venerdì.${fatta('stufa') ? '' : '\nnorbertoMu n| Ma a ponente non mi ci metta. Quel muro caldo è una tentazione.'}`; },
    () => { impara('norbertoMu'); return `norbertoMu t| Ho pregato perché se ne andassero. Per undici mesi.\n@wait 500\nnorbertoMu n| Il Principale deve aver pensato: questo non ha capito niente.`; }),
  svevaMu: v(() => { impara('svevaMu'); return `svevaMu d| Tamburina Sveva, diciannove anni compiuti!\ntoscaMu n| Compiuti quando?\nsvevaMu s| Tra... tre anni. Signora.\n@wait 400\nsvevaMu t| Non mi metta al cancello, sergente. Di notte qualcuno piange. Io se uno piange apro.\ntoscaMu n| Lo so. Capita.`; },
    () => { impara('svevaMu'); return `svevaMu n| Nel reggimento i colpi di tamburo sono parole. Uno: attenti, a destra. Due: a sinistra. Tre: al centro.\ntoscaMu n| E quattro?\nsvevaMu f| Quattro è il più bello. Vuol dire: *basta, riposo, tocca agli altri.*`; },
    () => { impara('svevaMu'); return `svevaMu t| Quando piangevano, era perché avevano freddo?\ntoscaMu n| Credo di sì.\nsvevaMu a| E io lo *sapevo!* Lo sapevo dal primo giorno! Nessuno chiede mai niente a quelli di sedici anni!`; }),
  elkeMu: v(() => `elkeMu n| Ho dato un'occhiata alle torri. A levante c'è un buco dove dovrebbe esserci un parapetto, e nessuna lanterna. A ponente si sta caldi, perché il tubo della stufa butta il calore nel muro invece che dentro.\nelkeMu r| Il cancello invece è perfetto. Bussano benissimo.`,
    () => `elkeMu n| Ieri uno, e levante. Se fossi una che scommette, guarderei come sono numerati i posti, su quella bacheca.\nelkeMu f| E lo sono. Ho perso così due stivali.`,
    () => S.flags.veroMu ? `elkeMu t| Sa che cos'era, il fagiano del generale? Avanzo. Ne aveva mangiato metà. Era lì, freddo, e io avevo fame da tre giorni.\n@wait 400\nelkeMu n| Lo dico perché a me, almeno, qualcuno alla fine ha *chiesto* perché.` : `elkeMu n| Quella ci ha contati, uscendo. Mi ha guardata e ha mosso le labbra: sei.\nelkeMu t| Chi viene a uccidere non conta. Conta chi deve sapere se bastiamo.`),
  rutaMu: v(() => `rutaMu n| Venti con la febbre bianca. Temperatura bassissima, polso lento, nessun peggioramento. Nessun miglioramento.\nrutaMu n| Ho trovato anche un corvo gelato, in cortile. Peserà un etto. Lo tengo sul tavolo, per confronto.`,
    () => `rutaMu n| Il corvo ha un battito al minuto. Sul tavolo, vicino alla stufa, non cambia niente. L'ho messo in tasca, che almeno non lo pestano.\nrutaMu n| Il cuoco cucina per sessanta, sergente. Ho contato le scodelle due volte.`,
    () => S.flags.veroMu ? `rutaMu f| Il corvo si chiama Uno. Mi ha beccata altre due volte.\nrutaMu d| Ho messo i sani a tenere la mano ai malati, a turno. Sette hanno già aperto gli occhi. Non ho una spiegazione, e ho deciso che non mi serve entro stasera.` : `rutaMu s| Sergente, il corvo mi ha *beccata.* Era in tasca, sotto la mia mano. Devo rifare tutti i conti. Lei intanto parli con il cuoco.`),
  moseMu: v(() => `moseMu n| Zuppa di patate. C'è anche la patata.\ntoscaMu n| È una pentola enorme, per trenta.\nmoseMu n| Quella che avanza la metto fuori dal cancello. Per i corvi.\n@wait 400\nmoseMu t| Hanno fame, i corvi.`,
    () => `moseMu n| Orme? Ci saranno passati i cervi.\ntoscaMu n| Con gli stivali?\nmoseMu t| ...I cervi di qui sono strani. Senta, devo pelare le patate.`,
    () => `moseMu t| Ho lucidato la chiave. Non serve a niente, lucidare una chiave.\n@wait 500\nmoseMu n| Verso destra, vero?`),
};
export const gelatoVoce = k => `| ${REGGE[k].n} è accanto alla stufa, in piedi, perché non si piega. ${G() < 2 ? 'Ruta ci passa ogni ora, appoggia l\'orecchio e scrive un numero. È sempre uno.' : 'Qualcuno gli tiene la mano. È Ruta che ha fatto i turni.'}`;

// ---------------------------------------------------------------- Le cose
export const COSE36 = {
  bacheca: () => `| «TURNI DI GUARDIA. Posto 1: levante. Posto 2: ponente. Posto 3: cancello.» È un foglio molto vecchio. Qualcuno ha aggiunto, a penna, ai piedi della pagina: «4: cambio».${G() < 2 || !S.flags.veroMu ? '\n| Accanto, il foglio del comandante Ferro. «Nemmeno a me.»' : '\n| Il foglio di Ferro adesso è appeso al contrario, dalla parte giusta.'}`,
  brande: () => `| Trenta brande da questa parte, trenta dall'altra. Quelle dall'altra sono rifatte ogni mattina, con le coperte tirate. Non ci dorme nessuno.${G() > 1 && S.flags.veroMu ? '\n| Su un cuscino c\'è un pettine. Da ventidue anni.' : ''}`,
  tavola: () => `| La tavola è apparecchiata. Sessanta scodelle. Trenta sono scheggiate, e trenta no: quelle non le usa mai nessuno.`,
  ponente: () => `| La scala di ponente. Dal camminamento il vento esce fischiando, con una nota sola. ${fatta('stufa') ? 'Il muro è freddo, adesso.' : 'Il muro è tiepido: dietro passa il tubo della stufa.'}`,
  levante: () => `| La scala di levante. Tre rampe, ${fatta('lanterne') ? 'con le lanterne accese a ogni giro.' : 'e a metà della prima non si vede già più niente.'}${fatta('parapetto') ? '' : ' In cima, il parapetto è caduto di sotto.'}`,
};
// I lavori: uno al giorno
export const LAVORI = {
  lanterne: ['Riaccendere le lanterne di levante?', `| Olio, stoppini, e tre rampe di scale. Alla fine levante è una torre, e non più un buco verticale.\nelkeMu n| Da fuori ci vedranno meglio.\ntoscaMu n| Bene. Che sappiano che c'è qualcuno.`],
  parapetto: ['Rimettere il parapetto di levante?', `| Quattro assi, trenta chiodi, e Tosca che lavora sporgendosi sul vuoto come se fosse un tavolo.\nrutaMu n| Lei non ha paura di cadere?\ntoscaMu n| Mio padre faceva porte. Io le montavo.`],
  campana: ['Rimettere il batacchio alla campana?', () => `| Il batacchio non c'è. Al suo posto, Gerda appende un martello.\n@sfx bell ; shake .3\n| La nota passa attraverso il cortile, gli stivali, le ginocchia. Dall'altra parte del Muro, dopo un momento, qualcosa la segna sul legno: *toc.*\ntoscaMu s| ...A tempo.`],
  stufa: ['Aggiustare il tubo della stufa?', `| Il tubo perdeva dentro il muro. Tosca lo gira, lo stringe, lo prende a pugni una volta. Lo stanzone comincia a scaldarsi.\n| Le trenta brande vuote sono le più lontane dalla stufa. Mosè, senza dire niente, ne sposta una più vicino.`],
};
export const fatto = k => `| ${OPERE[k][1]}`;

CHATS.push(
  { id: 'muPorta', storia: 'muro', t: 'Undici', who: ['toscaMu', 'moseMu'], bond: 'cardineMu', if: () => G() === 1, txt: `moseMu n| La porta che ha aperto. Chi c'era, dietro?
toscaMu n| Undici persone. Sfollati. Avevamo l'ordine di non far entrare nessuno prima dell'alba.
moseMu t| E lei non ha aspettato.
toscaMu n| Bussavano. Poi hanno smesso.
@wait 600
moseMu t| ...E come ha fatto? Con la mano, dico. Come ha fatto a girare la chiave?
| Tosca ci pensa. Nessuno glielo aveva mai chiesto così.
toscaMu n| Verso destra.
moseMu t| Verso destra. Già.` },
  { id: 'muFagiano', storia: 'muro', t: 'In ordine di gravità', who: ['elkeMu', 'rutaMu'], bond: 'torciaMu', if: () => G() < 2, txt: `elkeMu n| Dottoressa, se dovesse metterci in ordine di gravità, io dove sarei?
rutaMu n| Ultima.
elkeMu f| Ah! Grazie.
rutaMu n| Parla. Mangia. Dorme. Chi sta male smette di fare una delle tre.
@wait 500
elkeMu n| Il sergente non dorme.
rutaMu n| Lo so. E il cuoco non mangia.` },
  { id: 'muSonno', storia: 'muro', t: 'Un\'ora', who: ['toscaMu', 'rutaMu'], bond: 'cambioMu', if: () => G() === 2, txt: `rutaMu n| Dorma un'ora.
toscaMu n| Non posso.
rutaMu n| Lo so. Sto io sveglia al posto suo. Non è un consiglio, è una prescrizione.
| Tosca si siede contro il muro. Chiude gli occhi. Li riapre.
toscaMu n| E a lei, chi dà il cambio?
rutaMu f| Lei. Fra un'ora. È tutto lì, sergente. Non è mai stato più complicato di così.` });
