// Bandiera gialla: dialoghi, scoperte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// La Fiduciosa porta trecento sacchi di farina a Calaferma, che ha fame: la strada è chiusa dal ghiaccio. A bordo si ammalano in tanti. La dottoressa Soldani fa alzare la bandiera gialla, e il porto non li fa entrare.
// Che cos'è davvero: non è contagio. La farina di Vallescura è fatta con grano da semina, conciato con una polvere azzurra contro i topi. È veleno. I marinai mangiano galletta e stanno bene; si ammala chi mangia il pane bianco.
// E il pane bianco lo mangiano i malati, perché l'ha ordinato lei. Il primo aveva solo il mal di mare. Chi sta a letto peggiora per questo: nel gioco delle cure si vede prima che qualcuno lo dica.
// Il comandante Brera non è un cattivo: sei anni fa ha fatto entrare la Provvida con la bandiera piegata nel cassetto, e sono morti in duecentoquattordici. Adesso aprirebbe, ma per la farina.
// A che punto si è in S.flags.attoQr (0-3), cose viste in visQr (t<atto><chi>: con chi si è parlato), come sta ognuno in salQr (0-4, 4 è morto), le notti in nottiQr, finale in finQr. Chi è morto non deve più comparire: vivoQr(k).
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { corsia, notte, COME } from '../corsia.js';
import { visita } from '../visita.js';

export const PALCHI69 = {};
const palco = async (C, id, ms = 500) => { await PALCHI69[id](C); await C.fade(0, ms); };
export const NOMI69 = { eleonoraQr: 'Eleonora', gusmanoQr: 'Gusmano', nibbiaQr: 'Nibbia', zeffirinoQr: 'Zeffirino', ombrettaQr: 'Capitana Reni', leopoldaQr: 'Leopolda', eligioQr: 'Eligio', sestilioQr: 'Sestilio', breraQr: 'Comandante Brera', morganteQr: 'Morgante' };
const F = k => S.flags?.[k];
export const attoQr = () => F('attoQr') || 0, vistoQr = k => !!F('visQr')?.[k];
export const PRIMA = { leopoldaQr: 2, ombrettaQr: 2, eligioQr: 2, gusmanoQr: 1, zeffirinoQr: 1, nibbiaQr: 0 }, PASSEGGERI = ['leopoldaQr', 'eligioQr', 'ombrettaQr'];
export const saluteQr = k => F('salQr')?.[k] ?? PRIMA[k] ?? 0, vivoQr = k => saluteQr(k) < 4, morti = () => PASSEGGERI.filter(k => !vivoQr(k));
const se = (k, a, b = '') => vivoQr(k) ? a : b;
export const OBIETTIVI69 = ['Scendi dalla botola, quando sei pronta per la prima notte', 'Accendi la lampada, quando sei pronta per la seconda notte', 'Guarda il sacco aperto, quando pensi di avere capito', 'Vai alla scaletta di corda, quando sei pronta per l\'ultima notte'];
// La terza strada vuole sapere tre cose: che cosa si può mangiare, di che cosa ha paura il comandante, e come si arriva al molo
export const TRE = ['galletta', 'provvida', 'lancia'], saTre = () => TRE.every(vistoQr);
const SQUADRA = ['eleonoraQr', 'gusmanoQr', 'nibbiaQr', 'zeffirinoQr'], lotta = async (C, id) => { S.party = SQUADRA; healAll(); await C.battle(id); S.party = ['eleonoraQr']; healAll(); };

// ---------------------------------------------------------------- Le notti
const REGOLA = { dose: 'Di solito, al mattino si sta meglio. Vuole anche una cuccetta.', letto: 'Riposo, brodo e pane bianco. Dovrebbe bastare a non peggiorare.', piedi: 'Si lavora, e si mangia la galletta dei marinai.' };
const REGOLA3 = { ...REGOLA, letto: 'Riposo, brodo e galletta ammollata. Il pane bianco, mai più. Dovrebbero migliorare.' };
export const NOTTI = [{ dosi: 2, letti: 4, guardia: 2 }, { dosi: 1, letti: 4, guardia: 2 }, { dosi: 2, letti: 4, guardia: 2, sa: 1 }];
const TESTI = [['La prima notte', 'Due dosi, quattro cuccette, sei persone. Chi è in piedi stanotte dovrà anche difendere la nave, se serve. E chi sta male combatte peggio.'], ['La seconda notte', 'Una fiala si è rotta. Resta una dose sola, per stanotte. Chi sta malissimo e peggiora ancora, non si sveglia.'], ['La terza notte', 'Le ultime due dosi. Stavolta Eleonora sa contro che cosa.']];
export const schemaQr = n => ({ titolo: TESTI[n][0], dice: TESTI[n][1], regola: n > 1 ? REGOLA3 : REGOLA, ...NOTTI[n], gente: Object.keys(PRIMA).filter(vivoQr).map(id => ({ id, n: NOMI69[id].replace('Capitana Reni', 'La capitana'), v: saluteQr(id), forte: PASSEGGERI.includes(id) ? 0 : 1 })) });
async function cura(n) {
  const q = schemaQr(n), L = await corsia(q), da = Object.fromEntries(q.gente.map(p => [p.id, p.v])), a = notte(q, L);
  S.flags.salQr = { ...PRIMA, ...F('salQr'), ...a }; (S.flags.nottiQr ||= [])[n] = { L, da, a };
}
const CHE = { dose: 'medicina', letto: 'a letto', piedi: 'in piedi' };
// Una riga del registro: chi, dove ha passato la notte, come si è svegliato
export const riga = (n, id) => { const N = F('nottiQr')?.[n], d = N.da[id], a = N.a[id]; return `${NOMI69[id]}: ${CHE[N.L[id]]}${N.L[id] === 'piedi' ? ', galletta' : n < 2 ? ', pane bianco' : ', galletta ammollata'}. ${a > 3 ? 'Non si è svegliat' + (id === 'eligioQr' ? 'o' : 'a') : a > d ? 'Peggio' : a < d ? 'Meglio' : 'Come ieri'}.`; };
const mattina = n => Object.keys(F('nottiQr')[n].a).map(id => `| ${riga(n, id)}`).join('\n');

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE69 = [
  { bandiera: ['La bandiera gialla vuol dire: a bordo c\'è un malato. Alzarla è un obbligo. Quasi tutti la tengono piegata nel cassetto.', `| Un quadrato giallo in cima al pennone. Vuol dire una cosa sola: qui c'è un malato, state lontani.
      nibbiaQr n| L'ho legata io. Lei ha detto di alzarla, e io l'ho alzata.
      eleonoraQr n| Hai fatto un bel nodo.
      nibbiaQr a| Se la tenevamo nel cassetto, a quest'ora mangiavamo in trattoria.
      eleonoraQr n| Sì. E domani, in trattoria, ci sarebbero stati dei malati.`],
    registro: ['Dal registro dei malati. Eligio: mal di mare. Gusmano: un taglio alla mano. Leopolda: raffreddore. La capitana: non dorme. Zeffirino: una scottatura. Poi, tutti: labbra bianche, dita che non sentono.', `| Il registro dei malati, con la calligrafia dritta di Eleonora.
      | «Eligio, mal di mare. Gusmano, un taglio alla mano. Leopolda, raffreddore. La capitana, non dorme. Zeffirino, una scottatura.»
      | «A tutti: riposo, brodo, pane bianco fresco.»
      | Poi, da una settimana, accanto a ogni nome la stessa riga: «Labbra bianche. Le mani tremano. Le dita non sentono».
      eleonoraQr n| (Cinque cose piccole, diventate la stessa cosa grande. E non c'è febbre. Un contagio senza febbre non l'ho mai visto.)`],
    cassetta: ['La medicina è un ricostituente di Monte Lume: aiuta il corpo a buttare fuori quello che lo avvelena. Le dosi sono sei.', `| La cassetta delle medicine. Sei fiale scure, con l'etichetta di un erborista di Monte Lume.
      | «Aiuta il corpo a buttare fuori quello che lo avvelena. Una dose per notte.»
      eleonoraQr t| (Sei dosi. Cinque malati. Tre notti.)
      | Le conta di nuovo. Le dosi, a contarle due volte, restano sei.`] },
  { vassoio: ['Il pane bianco è per i malati, l\'ha ordinato Eleonora. Zeffirino lo impasta ogni notte con la farina nuova, quella del carico.', `| Un vassoio di pane bianco, ancora tiepido. In tutta la nave è l'unica cosa che profuma.
      zeffirinoQr f| Un sacco del carico, l'ho aperto col permesso della capitana. Ai malati ci vuole il pane *buono*. L'ha detto lei, dottoressa.
      eleonoraQr n| L'ho detto io.
      zeffirinoQr n| E lei? Non ne ha mai preso.
      eleonoraQr n| Dopo.
      zeffirinoQr n| È una settimana che lo prende dopo.`],
    gabbiano: ['Nibbia ha trovato un gabbiano morto sul ponte. Gli dava lei le croste del pane dei malati.', `| Su una cassa, avvolto in uno straccio, c'è un gabbiano.
      nibbiaQr t| Era Generale. Veniva tutte le mattine, gli davo le croste che avanzano dall'infermeria.
      nibbiaQr n| Stamattina era per terra. Muoveva le zampe, ma non si alzava. Come la maestra con le mani.
      eleonoraQr n| Quando è cominciato?
      nibbiaQr n| Da qualche giorno. ...I gabbiani lo prendono, il male della gente?
      | Eleonora non risponde. Alla scuola di medicina, su questo, erano stati chiari. No.`],
    termometro: ['Eleonora ha rimisurato la febbre a tutti. Nessuno ce l\'ha.', `| Il termometro. Eleonora lo ha passato a tutti, due volte.
      | Trentasei e quattro. Trentasei e sei. Trentasei e cinque.
      eleonoraQr n| (Tremano, non sentono le dita, vedono come da dentro un tubo. E sono *freschi*.)`] },
  { castello: ['I marinai dormono in venti in uno spazio da dieci, uno sopra l\'altro. Nessuno di loro si è ammalato.', `| Le amache dei marinai, tre per gancio. Venti uomini in uno spazio da dieci. Uno starnuto, qui, fa il giro in una notte.
      eleonoraQr n| Quanti malati, fra voi?
      sestilioQr n| Nessuno.
      eleonoraQr n| Nemmeno uno?
      sestilioQr n| Mangiamo sassi, dottoressa. Dopo un po' si diventa dello stesso materiale.`],
    botte: ['L\'acqua è la stessa per tutti: malati, marinai, dottoressa.', `| La botte dell'acqua. Un mestolo solo, legato con una catenella.
      | Bevono tutti di qui: i malati, i marinai, la capitana. Anche Eleonora, che però ogni tanto si dimentica.
      eleonoraQr n| (Se fosse l'acqua, sarei la prima.)`],
    topi: ['In una stiva con trecento sacchi di farina non c\'è un topo. Neanche uno.', `| Una trappola, col suo pezzetto di formaggio. Intatta. Un'altra. Intatta.
      nibbiaQr n| Le controllavo io. Una corona per topo, mi dava la capitana.
      eleonoraQr n| E quanto hai guadagnato?
      nibbiaQr t| Niente. È la nave più pulita del mondo.
      | Trecento sacchi di farina, e non c'è un topo. Eleonora resta lì con la trappola in mano.`] },
  { galletta: ['Sul ponte ci sono quaranta barili di galletta di segale. Con la farina buona a bordo, nessuno li ha più voluti.', `| Quaranta barili di galletta di segale, legati lungo la murata. Il forte che l'aveva ordinata ha cambiato idea: troppo dura.
      eleonoraQr n| Quanta gente ci mangia, con questa?
      sestilioQr n| Un paese, per un mese. Se ha denti.
      eleonoraQr n| E se non li ha?
      sestilioQr n| Si ammolla. Si ammolla da trecento anni.`],
    provvida: ['La Provvida, sei anni fa: il comandante Brera la fece entrare. La bandiera gialla era piegata in un cassetto. Morirono in duecentoquattordici.', `| Il libro del porto, quello che danno a tutte le navi. Regole, maree, tariffe. In fondo, una pagina attaccata dopo.
      | «Sei inverni fa la Provvida chiese di entrare. Alla domanda se ci fossero malati, il suo capitano rispose di no. Il comandante del porto diede il permesso.»
      | «La bandiera gialla fu trovata in un cassetto, piegata. Calaferma ha sepolto duecentoquattordici persone.»
      | Sotto c'è la firma di chi l'ha scritta. «U. Brera, comandante del porto. Allora e adesso.»
      eleonoraQr t| (Il permesso l'aveva dato lui.)`],
    lancia: ['Fra la nave e il molo ci sono duecento metri. La lancia piccola la porta una persona sola.', `| La lancia piccola, con due remi e un sedile. Ci sta una persona. Due, se si vogliono bene.
      nibbiaQr n| Fino al molo sono duecento metri. Io ci metto cinque minuti.
      eleonoraQr n| E io?
      | Nibbia le guarda le braccia, con tatto.
      nibbiaQr n| Un quarto d'ora. Se non si perde.`] },
];
// ---------------------------------------------------------------- Chi c'è in giro, atto per atto: a la prima volta, b le altre
export const GENTE69 = [
  { ombrettaQr: { a: `| La capitana Reni tiene il timone di una nave ferma. Le mani le tremano sulle caviglie di legno.
      ombrettaQr n| Portoventa: no. Altariva: no. Calaferma: no, ma con più educazione.
      eleonoraQr n| Capitana, lei dovrebbe stare a letto.
      ombrettaQr n| Io dovrei stare in porto.
      | Lascia una caviglia, prova a chiudere la mano. Ci mette un po'.
      ombrettaQr n| Trecento sacchi per una città che ha fame, e ce li lasciano qui a guardarli. Non le sembra una barzelletta?`, b: `ombrettaQr n| Tre notti. Ne ho passate di peggio. ...Non molte, a dire il vero.` },
    leopoldaQr: { a: `| Una signora coperta fino al mento, su una sedia legata alla murata. Guarda il molo.
      leopoldaQr n| Ha sentito che cos'ha gridato il comandante? «Se ci *sarebbero* malati nuovi.» *Fossero!*
      eleonoraQr n| Era lontano, maestra.
      leopoldaQr n| La grammatica si sente da lontano. Ci ho insegnato trent'anni, a Calaferma. Ulderico Brera era in seconda fila, e i congiuntivi li copiava dal vicino.
      | Cerca il fazzoletto. Ce l'ha già in mano, ma le dita non glielo dicono.`, b: `leopoldaQr n| Torno a casa, sa? Dopo sei anni. Potevo scegliere un'altra settimana.` },
    eligioQr: { a: `eligioQr n| Lo sa che cosa c'è, là sotto? Una campana. Quattro quintali. L'ho fusa io, per la chiesa di Calaferma.
      eleonoraQr n| E la vecchia?
      eligioQr t| Si è crepata sei anni fa. Dicono che suonò undici giorni di seguito, e che a un certo punto non ce la fece più.
      | Si guarda le mani come se fossero di un altro.
      eligioQr n| Soffrivo solo un po' il mare, dottoressa. Un po' il *mare*.`, b: `eligioQr n| È un la. Se arriviamo, la sentono fino al valico.` },
    gusmanoQr: { a: `| Il nostromo ha una benda alla mano destra e una cima nella sinistra.
      gusmanoQr n| Sto benissimo. L'ho scritto anche sul muro, così non me lo chiedono.
      eleonoraQr n| Chiuda gli occhi e mi dica che dito le tocco.
      | Gusmano chiude gli occhi. Sta zitto un bel pezzo.
      gusmanoQr n| Mi sta toccando un dito?
      eleonoraQr n| Tutti e cinque.`, b: `gusmanoQr n| Quando serve uno in piedi, dottoressa, si ricordi di me. A letto mi annoio.` } },
  { sestilioQr: { a: `| Sestilio, il secondo, mangia una galletta in piedi. Si sente da lontano.
      sestilioQr n| Gli uomini mi chiedono una cosa. Io la chiedo a lei, che è più gentile di quello che risponderei io.
      eleonoraQr n| Dica.
      sestilioQr n| Quanti siamo disposti a perdere, per tenerne tre?
      eleonoraQr d| Risponda «nessuno», e aggiunga che gliel'ho detto senza gentilezza.
      sestilioQr n| Glielo dico. Ma la domanda la fanno a me tutte le sere.`, b: `sestilioQr n| Non sono cattivi. Hanno paura, e la paura vuole sempre qualcosa da fare.` },
    leopoldaQr: { a: `leopoldaQr n| Dottoressa. Se dovessi peggiorare, a chi è seduto accanto a me dia pure la mia dose.
      eleonoraQr n| Questo lo decido io.
      leopoldaQr f| Lo so. Volevo solo che avesse qualcuno a cui dare la colpa.
      | Ha un quaderno sulle ginocchia. Le righe partono dritte, e poi scendono tutte verso destra.`, b: `leopoldaQr n| Il pane è buono, ma non sento più di che cosa sa. Mangio a memoria.` },
    zeffirinoQr: { a: `| Zeffirino è cuoco da trentotto anni. Ha le mani infarinate fino ai gomiti, e gli tremano.
      zeffirinoQr n| Io ai malati so fare una cosa sola: da mangiare. Allora la faccio bene.
      eleonoraQr n| La fa benissimo.
      zeffirinoQr t| Lo assaggio sempre, prima di darglielo. Un pezzettino. Mica posso dare una cosa che non conosco.`, b: `zeffirinoQr n| Stanotte metto due pagnotte in più. Chi sta peggio, doppia porzione.` } },
  { sestilioQr: { a: `sestilioQr n| Per ieri notte. Non le chiedo scusa, perché non saprei da dove cominciare.
      eleonoraQr n| Cominci dal dormire.
      sestilioQr n| Dormono tutti, là dietro. Si sono sfogati, e adesso russano come bambini.
      | Le mette in mano una galletta. È il suo modo di finire un discorso.
      sestilioQr n| La mangi. Non l'ho mai vista mangiare niente.`, b: `sestilioQr n| Va bene anche a mollo nel vino. Ma il vino l'ha finito la paura.` },
    nibbiaQr: { a: () => `nibbiaQr n| Dottoressa, posso dire una cosa stupida?
      eleonoraQr n| Le dicono tutti. Dilla.
      ${[0, 1].some(n => ['letto', 'dose'].includes(F('nottiQr')?.[n]?.L.nibbiaQr)) ? 'nibbiaQr n| Quando sto di guardia, la mattina mi sento bene. Quando mi mettete a letto a riposare, mi sveglio peggio.' : 'nibbiaQr n| Gli altri li mettete a letto a riposare, e si svegliano peggio. Io non dormo mai, e sto benissimo.'}
      | Eleonora sta per risponderle. Poi non le risponde.`, b: `nibbiaQr n| Era una cosa stupida, vero?` },
    gusmanoQr: { a: `gusmanoQr n| Lo sa che cosa mi manca? Un cattivo. Uno grosso, con la faccia da cattivo. Lo butto in mare e siamo a posto.
      eleonoraQr n| Non funziona così.
      gusmanoQr n| Lo so. Però ci ho dormito sopra bene.`, b: `gusmanoQr n| Se lo trova, mi chiami.` } },
  { zeffirinoQr: { a: `| Zeffirino è seduto sul gradino della cambusa. Ha buttato a mare la madia, il mattarello e il lievito.
      zeffirinoQr t| Doppia porzione, a chi stava peggio.
      eleonoraQr n| Gliel'ho detto io, di darglielo. C'è scritto nel registro. La calligrafia è la mia.
      zeffirinoQr t| Le mani erano le mie.
      | Si siede accanto a lui. Per un po' tengono la colpa in due. Non pesa la metà.`, b: `zeffirinoQr n| Stasera brodo e galletta. L'ho ammollata sei ore. L'ho assaggiata per ultimo.` },
    sestilioQr: { a: `sestilioQr n| Il comandante ha mandato a dire che domattina si attracca. *Prima la farina*, ha detto. Due volte.
      eleonoraQr n| Se gli dico che cos'è, quella farina, non attracchiamo più.
      sestilioQr n| No. Un malato che ha fame apre la porta a chi porta il pane. A chi porta un guaio, no.
      eleonoraQr n| Qui sotto c'è gente che ha bisogno di un ospedale. Non di una scialuppa: di un ospedale.
      sestilioQr n| È per questo che la dottoressa è lei.`, b: `sestilioQr n| Qualunque cosa decida, gli uomini ai remi ci stanno. Glielo dovevo dire.` },
    leopoldaQr: { a: `leopoldaQr n| Sento le dita! Due. L'anulare e il... quello dopo.
      eleonoraQr f| Domani gli altri.
      leopoldaQr n| Ulderico non è cattivo, sa. Da piccolo, se rompeva una cosa, non la toccava più nessuno. Montava la guardia.
      leopoldaQr t| Gli dica che si dice «se ci fossero». Lui capisce.`, b: `leopoldaQr n| Sei anni fa sono partita perché non sopportavo la campana. Adesso gliene riporto una.` },
    eligioQr: { a: `eligioQr n| Mi dica la verità. Io avevo solo il mal di mare?
      eleonoraQr n| Solo quello.
      eligioQr n| E se non le dicevo niente?
      eleonoraQr t| Le passava in due giorni.
      | Eligio ci pensa. Poi, piano, si mette a ridere, e tossisce.
      eligioQr r| Mia moglie me lo dice sempre. «Tu ti lamenti troppo.»`, b: `eligioQr n| Se domani si attracca, la campana la calo io. Voglio sentirla toccare terra.` } },
];
// Con chi si può parlare adesso: i morti no
export const genteQr = n => Object.keys(GENTE69[n]).filter(vivoQr);

// ---------------------------------------------------------------- L'inizio: il terzo porto che dice di no
export async function apertura(C) {
  await palco(C, 'arrivo', 800);
  await D(C, `
    | Calaferma, a metà gennaio. La Fiduciosa ha gettato l'ancora a duecento metri dal molo. In cima al pennone c'è una bandiera gialla.
    breraQr n| *Fiduciosa!* Quanti malati?
    ombrettaQr n| Cinque! Su ventisette!
    | Sul molo, dietro il comandante, c'è mezza città. Sono magri. La strada del valico è chiusa dal ghiaccio da novembre.
    breraQr n| Che cosa portate?
    ombrettaQr n| Farina! Trecento sacchi! Per i *vostri* forni!
    @wait 500
    | Un mormorio passa per la folla come un colpo di vento. Il comandante non si volta.
    breraQr n| Tre notti! Se fra tre notti non ci sarebbero malati nuovi, aprirò il porto!
    leopoldaQr n| *Fossero!*
    breraQr n| ...Se qualcuno si avvicina prima al molo, sparo.`);
  await palco(C, 'consulto', 500);
  await D(C, `
    ombrettaQr n| L'avevo detto, di tenerla nel cassetto. A Portoventa, se non la vedevano, entravamo.
    eleonoraQr n| L'ho fatta alzare io. Se vuole, se la prenda con me.
    ombrettaQr n| Me la prendo con lei da nove giorni. Non mi passa il tempo, e nemmeno il male.
    zeffirinoQr n| Capitana, in cuccetta. Le porto il brodo e il pane bianco.
    | Eleonora Soldani, medico di bordo, ha quarantun anni e sei fiale. Fa buio alle quattro.`);
}
// ---------------------------------------------------------------- La prima notte: le barche con le torce
export async function prima(C) {
  await palco(C, 'corsia'); await D(C, `| Sotto coperta. Sei persone, quattro cuccette, una lampada. Eleonora si lava le mani e si siede con il registro.\n    eleonoraQr n| (Cominciamo da chi non può aspettare. Il guaio è che non può aspettare nessuno.)`);
  await cura(0);
  await palco(C, 'torce', 700);
  await D(C, `
    @sfx wind
    | A mezzanotte Nibbia vede delle luci sull'acqua. Quattro, cinque. Si muovono.
    nibbiaQr s| Dottoressa! Barche! Con le torce!
    morganteQr n| Non ce l'abbiamo con voi! Ma se brucia la nave, brucia anche quello che c'è dentro!
    gusmanoQr n| E la farina?
    | Sulla prima barca, un uomo grosso ci pensa. Si vede che ci ha già pensato tutto il giorno.
    morganteQr t| ...Ho seppellito due fratelli, sei anni fa. Ne farò a meno.
    eleonoraQr d| Gusmano, i secchi. E nessuno si faccia male più del necessario. Li devo curare *io*, dopo.`);
  await lotta(C, 'torceQr');
  await palco(C, 'corsia', 700);
  await D(C, `
    | Le barche tornano indietro, fradicie. Una fiaccola è finita sulla cassetta, e una fiala è scoppiata per il caldo.
    eleonoraQr t| Ne restano tre.
    @wait 500
    | La mattina dopo, Eleonora passa da tutti e scrive.
    ${mattina(0)}
    eleonoraQr n| (A letto, al caldo, col pane buono. E chi non ha avuto la medicina sta *peggio*.)
    eleonoraQr n| (Sarà il freddo. Sarà che non so fare il mio mestiere.)`);
}
// ---------------------------------------------------------------- La seconda notte: la domanda di Sestilio
export async function seconda(C) {
  await palco(C, 'corsia'); await D(C, `| Una dose sola. Eleonora posa la fiala sul registro, e la guarda come si guarda qualcuno che ha qualcosa da dire.`);
  await cura(1); const M = morti();
  await palco(C, 'corsia', 700);
  await D(C, `
    | Prima dell'alba, Eleonora rifà il giro con la lampada.
    ${mattina(1)}${M.map(k => LUTTO[k]).join('')}`);
  await palco(C, 'rivolta', 600);
  await D(C, `
    | Sul ponte ci sono dodici marinai. Hanno calato la scialuppa grande. Dentro hanno messo coperte, acqua, e il pane bianco che era avanzato.
    sestilioQr n| Dottoressa, stia da parte. I malati vanno a terra con quella. Gli diamo tutto quello che c'è di buono.
    eleonoraQr n| Dal molo gli sparano.
    sestilioQr n| Magari no.
    eleonoraQr n| *Magari?*
    sestilioQr t| Siamo in venti, là sotto, e aspettiamo solo di sapere a chi tocca. ${M.length ? 'E stanotte è toccata a qualcuno.' : 'Io non ce la faccio più a sentirli respirare e contare.'}
    zeffirinoQr a| Per arrivare a quella scialuppa, ragazzo, passi da me. Ti ho dato da mangiare per nove anni.
    sestilioQr n| Lo so, Zeffiro. Spostati lo stesso.`);
  await lotta(C, 'rivoltaQr');
  await palco(C, 'rivoltaG');
  await D(C, `
    | Finisce come finiscono le risse fra gente che si conosce: qualcuno chiede a qualcun altro se si è fatto male.
    sestilioQr t| Mi sono visto da fuori. Non è stato bello.
    eleonoraQr n| Mi faccia vedere le mani.
    sestilioQr n| Le mani?
    | Non tremano. Le labbra sono rosse. Eleonora prende un altro marinaio per il polso, e un altro. Dodici uomini sfiniti, bagnati, che hanno fatto a pugni all'alba.
    | Stanno tutti benissimo.
    eleonoraQr s| Dormite in venti in una stanza. Perché *voi* no?`);
}
const LUTTO = {
  leopoldaQr: `
    | La maestra Leopolda ha il quaderno aperto sulle ginocchia. L'ultima riga scende a destra, e non finisce.
    | «Se fossi arrivata un giorno prima...» Il congiuntivo è giusto.
    @wait 700`,
  eligioQr: `
    | Eligio aveva chiesto di dormire vicino alla paratia. Dall'altra parte c'era la sua campana.
    | Eleonora gli tiene il polso ancora un minuto. Lo sa già. Lo tiene lo stesso.
    @wait 700`,
  ombrettaQr: `
    | La capitana Reni si è alzata, stanotte, non si sa come. L'hanno trovata seduta contro il timone, con la mano chiusa su una caviglia.
    | Chiusa bene. Era riuscita a chiuderla.
    @wait 700`,
};
// ---------------------------------------------------------------- Il terzo giorno: che cos'hanno davvero
export const VISITA69 = { titolo: 'Che cosa li fa ammalare', chi: 'zeffirinoQr', dice: 'Zeffirino tende le mani, bianche di farina. «Guardi pure me. Io sono qui, sto male, e non mi arrabbio.»', guarda: 3,
  v: { marinai: { n: 'I marinai', t: 'Dormono in venti, uno sopra l\'altro. Nessun malato.' }, acqua: { n: 'La botte', t: 'Un mestolo solo per tutta la nave. Bevono anche i sani.' }, freddo: { n: 'Le cuccette', t: 'I malati stanno accanto alla stufa. I marinai, contro lo scafo gelato.' }, registro: { n: 'Il registro', t: 'Sotto ogni nome, la stessa ricetta: riposo, brodo, pane bianco. Chi la segue peggiora.' }, gabbiano: { n: 'Il gabbiano', t: 'Non ha parlato con nessuno. Ha mangiato le croste.' } },
  cause: [{ t: 'Il pane bianco', si: 'Zeffirino si guarda le mani. Poi, piano, le allontana da sé.' }, { t: 'Un contagio', k: 'marinai', no: 'Allora sarebbe cominciato dalle amache, dove dormono in venti. Lì non c\'è un malato.' }, { t: 'L\'acqua', k: 'acqua', no: 'La bevono tutti, anche i sani. Se fosse l\'acqua sarebbero malati in ventisette.' }, { t: 'Il freddo', k: 'freddo', no: 'Al freddo ci stanno i marinai. I malati hanno la stufa.' }] };
export async function terza(C) {
  await palco(C, 'sacchi');
  await D(C, `
    | Trecento sacchi bianchi, col sigillo di Vallescura. Uno è aperto. Zeffirino è venuto a riempire il secchio per il pane di stasera.
    eleonoraQr n| Zeffirino. Posi il secchio, per favore.
    zeffirinoQr n| Perché?
    eleonoraQr n| Non lo so ancora. Lo posi.`);
  S.flags.capitoQr = (await visita(VISITA69)).v;
  await D(C, `
    | Eleonora rovescia il sacco aperto. In fondo, nelle cuciture, c'è una polvere azzurra, sottile come cipria.
    | Gusmano gira un sacco pieno. Sotto, dove nessuno guarda, c'è un timbro. Metà è stata grattata via.
    gusmanoQr n| «Da... semi...» Da *semina*.
    eleonoraQr n| Il grano da semina lo conciano, contro i topi e la muffa. Si mette nella terra. Non si *mangia*.
    gusmanoQr n| E chi l'ha macinato?
    eleonoraQr n| Uno che aveva trecento sacchi da vendere, e non sapeva leggere. O sapeva.
    @wait 600
    zeffirinoQr t| Eligio aveva il mal di mare.
    | Nessuno parla.
    zeffirinoQr t| Aveva solo il mal di mare. E lei ha detto: pane bianco, che è leggero. E io...
    | Eleonora ha il registro in mano. Lo apre alla prima pagina. Non le serve leggere.
    eleonoraQr t| Riposo, brodo, pane bianco. L'ho scritto io. Cinque volte.
    eleonoraQr t| Più stavano male, più gliene davo.`);
  await palco(C, 'corsia', 700); await D(C, `| Restano due dosi. Zeffirino ha ammollato la galletta per tutto il pomeriggio, e non l'ha fatta toccare a nessuno.${morti().length ? `\n    | Eleonora lascia vuot${morti().length > 1 ? 'e le cuccette' : 'a la cuccetta'} di chi manca.` : ''}`);
  await cura(2);
  await palco(C, 'corsia', 700);
  await D(C, `
    | Nessuna torcia, stanotte. Nessuno sul ponte. Eleonora resta seduta con la lampada fra le ginocchia, e conta i respiri.
    ${mattina(2)}
    eleonoraQr n| (Chi ha dormito sta meglio. È bastato smettere di curarli.)`);
  await palco(C, 'megafono', 600);
  await D(C, `
    breraQr n| *Fiduciosa!* Le tre notti sono passate! Malati nuovi?
    eleonoraQr n| Nessuno!
    @wait 400
    | Dal molo arriva un rumore. Ci vuole un momento per capire che cos'è: applaudono. Piano, coi guanti.
    breraQr n| Domattina attraccate! *Prima la farina!* I forni li accendiamo stanotte!
    | Eleonora apre la bocca. Accanto a lei, Sestilio le mette una mano sul braccio.
    sestilioQr n| Aspetti. Se lo dice adesso, quella porta si richiude. Ci pensi fino a stasera.`);
}
// ---------------------------------------------------------------- L'ultima notte: chi non può più aspettare
export async function quarta(C) {
  await palco(C, 'fame', 600);
  await D(C, `
    @sfx bussa
    | Alle tre di notte qualcosa urta lo scafo. Non hanno torce, stavolta. Hanno sacchi vuoti.
    morganteQr n| Fate piano. Non vogliamo rogne. Ci prendiamo solo la roba nostra.
    eleonoraQr s| Fermi. Quella farina è avvelenata.
    | Morgante si ferma, con una gamba di qua dalla murata. Ha le guance vuote. Ride, ma poco.
    morganteQr n| L'altra notte eravamo noi a dire che portavate la morte. Voi dicevate di no.
    eleonoraQr n| Mi ero sbagliata. Non sono *loro*. È il pane.
    morganteQr t| Ho una bambina che da ieri non chiede più da mangiare. Lo sa che cosa vuol dire, quando smettono di chiedere? Lei è dottoressa, lo sa.
    eleonoraQr t| Lo so.
    morganteQr a| Allora si *sposti*.
    gusmanoQr n| Eccolo, dottoressa. Quello grosso. ...Non ha mica la faccia da cattivo.`);
  await lotta(C, 'fameQr');
  await palco(C, 'fameG');
  await D(C, `
    | Morgante è seduto sul ponte, con la schiena contro un barile. Piange senza fare rumore, come chi ha imparato in una casa piccola.
    | Eleonora gli mette in mano una galletta ammollata. Lui la guarda.
    eleonoraQr n| Questa la mangio anch'io. Guardi.
    | È la prima cosa che mangia da due giorni. È terribile. Ne prende ancora.
    @wait 500
    morganteQr n| Uno dei miei è già andato. Mentre ci picchiavamo. Aveva un sacco sulle spalle.
    eleonoraQr s| *Dove?*
    morganteQr n| Dal fornaio. Dove deve andare uno, con un sacco?`);
  await palco(C, 'alba', 800);
  await D(C, `
    | L'alba arriva grigia. Sul molo c'è tutta Calaferma, coi carretti. Dai comignoli dei forni esce già il fumo.
    breraQr n| *Fiduciosa!* Le cime!
    ${se('ombrettaQr', `ombrettaQr n| La nave è mia, ma la risposta la deve dare lei. Se la racconto io, dottoressa, la racconto male.`, `sestilioQr n| La capitana avrebbe deciso lei. Adesso guardano tutti lei, dottoressa.`)}
    sestilioQr n| Sotto c'è gente che ha bisogno di un letto vero. E là c'è gente che ha fame. E in mezzo, trecento sacchi.${saTre() ? `
    | Eleonora guarda i barili di galletta. Poi la lancia piccola. Poi l'uomo solo sul molo, che monta la guardia a una cosa rotta sei anni fa.` : ''}`);
  const L = ['«Le cime!» Della farina parlo quando sono tutti a terra', 'Buttiamo tutto in mare, qui, davanti a loro']; if (saTre()) L.push('Al molo ci vado io. Da sola, con quello che mangiamo noi');
  const n = S.flags.finQr = await C.choose('Che cosa fa Eleonora?', L);
  await [porto, mare, cucchiaio][n](C); await fineQr(C, n);
}
// ---------------------------------------------------------------- I tre finali
const CROCI = { leopoldaQr: 'la maestra Leopolda', eligioQr: 'Eligio il campanaro', ombrettaQr: 'la capitana Reni' }, elenco = () => { const L = morti().map(k => CROCI[k]); return L.length > 1 ? `${L.slice(0, -1).join(', ')} e ${L.at(-1)}` : L[0]; };
async function porto(C) {
  await D(C, `
    eleonoraQr d| Le cime. Prima i malati, dalla scaletta di prua. Se chiedono, dite che la farina è in fondo.
    sestilioQr n| E lei quando lo dice?
    eleonoraQr n| Appena l'ultimo tocca terra.`);
  await palco(C, 'molo', 700);
  await D(C, `
    | L'ultimo tocca terra alle nove e dieci. Eleonora si volta per dirlo.
    | Dall'altra parte della nave, i carretti stanno già partendo. Nessuno ha aspettato. In una città che ha fame, «in fondo» non vuol dire niente.
    eleonoraQr s| *Fermi! Non cuocetela!*
    | Corre. Ha quarantun anni e la neve alle caviglie. I forni di Calaferma sono cinque.
    @sfx bell
    | Qualcuno pensa di suonare. ${se('eligioQr', 'Eligio fa appendere la campana a un argano, sul molo, e la batte con un martello finché non esce tutta la città.', 'Gusmano appende la campana di Eligio a un argano, sul molo, e la batte con un martello finché non esce tutta la città.')} È un la. Si sente fino al valico.
    @wait 500
    | Ne avevano già mangiato in undici. Undici, e poteva essere mille e duecento.`);
  await palco(C, 'corsiaTerra', 800);
  await D(C, `
    breraQr n| Lei lo sapeva, stanotte.
    eleonoraQr n| Sì.
    breraQr n| E ha aspettato.
    eleonoraQr t| Un'ora. Per far scendere i miei.
    | Il comandante guarda le undici brande. Poi quelle di prima.
    breraQr n| Sei anni fa hanno mentito a me. Mi sono sempre chiesto che faccia avevano.
    | Non la fa arrestare. Non la saluta neanche.${morti().length ? `\n    | In fondo al cimitero, in un giorno di vento, hanno messo il nome di ${elenco()}.` : ''}
    @wait 600
    | Eleonora resta a Calaferma fino a primavera. Guariscono tutti e undici. Qualcuno le dice grazie. Una donna, tutte le mattine, cambia marciapiede.
    | Eleonora le dà ragione. E la mattina dopo ripassa, alla stessa ora.`);
}
async function mare(C) {
  await D(C, `
    eleonoraQr d| Aprite i boccaporti. Tutti i sacchi sul ponte.
    sestilioQr n| Da questo lato o dall'altro?
    eleonoraQr n| Da questo. Devono vedere.`);
  await palco(C, 'inMare', 700);
  await D(C, `
    @sfx smash
    | Il primo sacco cade in acqua alle otto. Fa una nuvola bianca, e va a fondo.
    | Sul molo pensano a un incidente. Poi cade il secondo. Il terzo.
    breraQr s| Che cosa *fate?*
    eleonoraQr n| È veleno! È grano da semina! *È veleno!*
    | Il vento viene da terra. Dal molo arriva tutto, le urla, i nomi, i sassi. A loro non arriva niente. Vedono solo il pane che va a fondo, un sacco alla volta, per tre ore.
    @sfx shot
    | Qualcuno spara. Il comandante gli abbassa il fucile con la mano.
    zeffirinoQr n| Non hanno capito.
    eleonoraQr t| No.
    ${se('ombrettaQr', 'ombrettaQr n| Allora si salpa. Prima che vengano a spiegarcelo.', 'sestilioQr n| Allora si salpa. Prima che vengano a spiegarcelo.')}`);
  await palco(C, 'partenza', 800);
  await D(C, `
    | Prima di alzare l'ancora calano in acqua i quaranta barili di galletta, legati a una cima. La corrente li porta verso il molo. Forse li prendono, forse no.
    | Il quarto porto li fa entrare dopo diciannove giorni. A bordo ${morti().length ? `mancano ${elenco()}, e gli altri` : 'sono ancora in ventisette, e tutti'} tengono in mano il cucchiaio senza guardarlo.
    @wait 600
    | Per tutto l'inverno, sulla costa, si racconta della nave che buttò il pane in faccia agli affamati. Ci fanno anche una canzone. È bella, purtroppo.
    | Ad aprile Eleonora riceve una busta senza mittente. Dentro ci sono una piuma di gabbiano, un pizzico di polvere azzurra e un biglietto.
    | «Un sacco è arrivato a riva. Se ci fossero altri medici come lei, avrei meno da scrivere. U. B.»
    | Eleonora lo rilegge.
    eleonoraQr f| (*Fossero*.)`);
}
async function cucchiaio(C) {
  await D(C, `
    eleonoraQr n| Se butto la farina, credono che li odio. Se la scarico, li ammazzo. Se glielo grido da qui, non mi credono.
    eleonoraQr d| Allora glielo faccio *vedere*. Nibbia, la lancia.
    nibbiaQr s| Le sparano!
    eleonoraQr n| Ci metto un quarto d'ora. Hanno tempo di pensarci.`);
  await palco(C, 'solaMolo', 800);
  await D(C, `
    | Il comandante ha il fucile puntato da quando la lancia ha lasciato la nave. Eleonora sbatte due volte contro il molo, prima di trovare la scala.
    breraQr a| Ferma lì!
    | Si ferma lì. Posa sulla neve una sedia pieghevole, una pentola e un cucchiaio. Poi si siede.
    eleonoraQr n| Con questo cucchiaio hanno mangiato i miei malati, fino a stamattina. Non l'ho lavato.
    | Mangia. Zuppa di galletta. Tutta la piazza la guarda masticare.
    eleonoraQr n| Se è un contagio, lo prendo. Resto su questa sedia due notti, e voi mi guardate. La farina no. Quella non la mangio, e non la mangia nessuno. È lei.
    breraQr n| E se si ammala?
    eleonoraQr n| Allora aveva ragione lei, e mi seppellisce qui. Se invece sto bene, apre. Per loro. *Senza* farina.
    @wait 600
    breraQr n| Se ci sarebbe... se ci *fosse* un trucco...
    ${se('leopoldaQr', '| Dalla nave, a duecento metri, qualcuno applaude. Con quattro dita.', '| Eleonora lo guarda.\n    eleonoraQr t| La maestra Leopolda la salutava. Diceva che lei, i congiuntivi, li copiava.\n    | Il comandante abbassa gli occhi. Poi il fucile.')}`);
  await palco(C, 'nottiMolo', 900);
  await D(C, `
    | La prima notte nevica. Una bambina le lascia una coperta a dieci passi, e scappa.
    | La seconda notte il comandante porta un'altra sedia. La mette lontana, ma dalla stessa parte del vento.
    breraQr n| Quello col sacco l'abbiamo fermato sulla porta del forno. Piangeva. Non so se per il sacco o per me.
    eleonoraQr n| Lei che cosa fa, qui?
    breraQr n| La guardia.
    | Stanno zitti per molte ore. A un certo punto lui le chiede com'è la galletta. Lei gliene tira un pezzo.
    breraQr s| È *immangiabile*.
    eleonoraQr f| Ne abbiamo quaranta barili.`);
  await palco(C, 'aperto', 800);
  await D(C, `
    | La terza mattina Eleonora si alza dalla sedia. Tiene le mani davanti a sé, davanti a tutti. Sono ferme.
    | Il comandante sale da solo sul pennone del porto. Slega la catena.
    breraQr n| *Fiduciosa!* Prima i malati!
    @sfx bell
    ${se('eligioQr', '| La campana la cala Eligio, a mano, un palmo alla volta. Quando tocca terra suona da sola.', '| La campana la calano in otto. Quando tocca terra suona da sola. Nella chiesa, sotto, hanno scritto il nome di Eligio.')}${morti().filter(k => k !== 'eligioQr').length ? `\n    | Per ${elenco()} la città ha fermato i carretti un'ora. A Calaferma non lo facevano da sei anni.` : ''}
    | Per un mese, a Calaferma, si mangia zuppa di galletta. La odiano tutti. Anche la bambina di Morgante, che ha ricominciato a chiedere, e chiede *altro*.
    @wait 600
    zeffirinoQr n| Dottoressa. C'è la zuppa. Gliela porto dopo?
    eleonoraQr f| No. Adesso.`);
}
async function fineQr(C, n) {
  chiudi('bandiera', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500);
  await C.card('Fine', storia('bandiera').fini[n]); await C.theEnd();
}
export const passi = [prima, seconda, terza, quarta];
export { COME };
