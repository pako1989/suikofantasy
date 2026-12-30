// Capitolo 5: La centesima campana. ATTENZIONE: contiene il finale del gioco, tutti e quattro.
// Come story4.js: qui testi, scelte, scontri e conseguenze. Posizioni e inneschi stanno in scene5.js. I finali sono in finali.js.
import { dichiara } from './cuore.js';
import { S } from '../state.js';
import { STORY, D, F, set, turns, dentro } from './story.js';
import { CHARS } from './chars.js';
import './duels5.js';

export const PALCHI5 = {};
export const palco = async (C, id) => { C.scene(); await PALCHI5[id]?.(C); };
// Salta le battute di chi non è nel gruppo, Ilaria compresa
export const G = (C, txt) => D(C, txt.split('\n').filter(l => { const w = l.trim().split(/[\s|]/)[0]; return !CHARS[w] || w === 'aren' || dentro(w); }).join('\n'));
const lvl = () => Math.max(23, S.roster.aren.lv), unisci = async (C, id) => { if (!dentro(id)) await C.join(id, lvl()); };
const schiera = (C, ...k) => { for (const id of k) if (dentro(id) && !S.party.includes(id)) { if (S.party.length >= 4) S.party.splice(S.party.findLastIndex(q => q !== 'aren' && !k.includes(q)), 1); S.party.push(id); } C.W.followers(); };
// Chi resta a tenere un filo esce dal gruppo ma non dal salvataggio
const parte = (C, id) => { const t = S.flags.tenuti ||= {}; if (S.roster[id]) { t[id] = S.roster[id]; delete S.roster[id]; } S.party = S.party.filter(k => S.roster[k]); for (const q in S.roster) if (S.party.length < 4 && !S.party.includes(q)) S.party.push(q); C.W.followers(); };
export const torna = (C, L = Object.keys(S.flags.tenuti || {})) => { const t = S.flags.tenuti || {}; for (const id of L) if (t[id]) { S.roster[id] = t[id]; S.roster[id].lv = Math.max(t[id].lv, S.roster.aren.lv - 1); delete t[id]; } };

// I venti nomi della stele, nell'ordine in cui sono incisi
export const VENTI = ['nives', 'brando', 'latta', 'ione', 'zaira', 'kasimir', 'celeste', 'ottavia', 'goran', 'fosco', 'runa', 'dragan', 'amalia', 'milo', 'saya', 'selene', 'vera', 'oreste', 'corvo', 'ilaria'];
export const caduti = () => Object.keys(S.flags.tenuti || {}).filter(k => k !== 'ione').length;
const eco = () => S.flags.echi ||= [];
export const acceso = id => !!(S.roster[id] || S.flags.tenuti?.[id] || eco().includes(id));
export const accesi = () => VENTI.filter(acceso).length;
export const NOMI = { latta: 'Teo e Latta', milo: 'Milo e Mela' }, nome = id => NOMI[id] || CHARS[id].name;

Object.assign(STORY.names, { telaio: 'Il Telaio', arenU: 'Un uomo', arenP: 'Un uomo', ilariaB: 'Una bambina', arenV: 'Aren', arenK: 'Aren', arenM: 'Aren', gualtiero: 'Gualtiero', eco: 'Una voce', vuoto: 'Qualcuno' });

// ---------------------------------------------------------------- 1. Il rintocco
async function rintocco(C) {
  const chi = S.flags.salvata === 'celeste' ? 'Ferrando' : 'Berto'; // chi ha salvato Celeste ha perso Berto nel mulino
  await palco(C, 'rintocco'); await C.racconto('dopo4'); await C.card('La centesima campana', 'Capitolo 5 · Il primo giorno di primavera, di nuovo', 3800); C.music('memoria'); C.sfx('bell'); C.post('wave', .5); await C.fade(0, 1200); C.post('wave', 0);
  await D(C, `| L'ultimo rintocco non finisce. Si assottiglia, come un filo, e resta teso sopra le teste di tutti.
    @cam 34.6 15.4 1500
    | In fondo alla grotta la cascata è ferma. Poi, con calma, comincia a salire.
    @indietro 900
    fosco s| La torta. La torta è di nuovo farina.
    bimba n| Il mio quadratino. L'ho fatto stamattina. Non c'è più.
    | Sul muro i quadratini erano ventidue. Adesso sono ventuno. Mentre lei li indica, sono venti.
    sergente n| Calma. Appello. ${chi}!
    | Nessuno risponde. Holt guarda il registro. La riga è bianca. L'inchiostro si sta ancora asciugando, al contrario.
    sergente c| ...Perché ho detto «${chi}»? Chi è ${chi}?
    latta n| ABITANTI DELLA ROCCA: CINQUANTADUE.
    latta t| UN MINUTO FA ERANO CINQUANTATRÉ. NON RICORDO CHI. MI DISPIACE MOLTO.`);
  await G(C, `| Vera ha l'orecchio contro il pavimento e una scarpa sola.
    @pose vera sit
    vera c| È sotto. È sotto tutto quanto. Gira. E gira a vuoto.
    @pose vera -
    ottavia s| A vuoto. Oh, no.
    ottavia c| Il mondo ricominciava con i morti. Erano loro, il filo. E noi, l'altra notte, li abbiamo lasciati andare.
    nives s| Abbiamo fatto una cosa buona!
    ottavia t| Sì. Abbiamo tolto la legna a una stufa che non si può spegnere. E adesso brucia i mobili.
    vera c| Prende i vivi. Un nome alla volta. Non muoiono. È peggio: non sono mai stati.
    ione t| Lui non l'ha suonata. Ha suonato da sola. Ha fame.`);
  await D(C, `| Dal corridoio in fondo, una voce calma. La porta della cella è aperta, come sempre. Lei è ancora seduta sulla sedia.
    ilaria n| Guardate a est. Dove c'era Ponteluce.`);
  await C.fade(1, 500); await palco(C, 'valle'); await C.fade(0, 1100);
  await D(C, `@> cam 32.5 9.4 5200
    | Dalla bocca della grotta si vede la valle. E in mezzo alla valle, dove tre stagioni fa c'era un ponte storto, c'è una torre bianca. Non è stata costruita. È come se si fosse smesso di nasconderla.`);
  await C.fade(1, 500); await palco(C, 'rintocco2'); await C.fade(0, 700);
  await D(C, `aren c| È quella. La sogno da quando sono nato.
    ilaria n| Ci sono arrivata quattro volte. Da sola. La porta non mi ha mai fatta entrare. Vuole venti nomi.
    | Tutti, uno dopo l'altro, si girano verso la stele. Venti righe. Venti spazi.
    corvo n| Non è un monumento. È una serratura.
    ilaria n| Fuori ci sarà luce fino a stasera. Se c'è ancora una stasera.`);
  await D(C, `| Si è alzata. Ma non ha passato la soglia. Aspetta con le mani dietro la schiena, come aspettano gli ufficiali. E i prigionieri.`);
  const r = await C.choose('La Capitana Ilaria non chiede niente.', ['«Venga con noi, Capitana.»', '«Resti qui. Protegga chi rimane.»', 'Guardare Nives']); set('ilaria5Scelta', r);
  await D(C, [`nives d| Aren.\naren n| Lo so.\nnives n| Io non l'ho perdonata.\nilaria n| Non serve che mi perdoni, tenente. Serve che mi tenga d'occhio. Da dietro si vede meglio.\nnives t| ...Allora cammini davanti.`,
    `ilaria n| Ricevuto.\n| Lo dice troppo in fretta. Come chi aveva già preparato la risposta, e sperava di non doverla usare.\nilaria n| Sergente. Quaranta persone lontano dalle pareti. Fategli dire il loro nome, uno all'altro. Ad alta voce, senza smettere mai.\nsergente n| ...Agli ordini, Capitana. Accidenti a me.`,
    `| Nives capisce subito, e non è contenta di aver capito.\nnives d| No. Non è giusto. Non deve toccare a me.\naren t| È l'unica a cui può toccare.\n| Lei tira fuori un foglio, piegato tante volte che agli angoli si vede attraverso. Quarantuno nomi. Attraversa la stanza e glielo mette in mano.\nnives t| Li porti lei, per un po'. Pesano.\nilaria t| ...Ricevuto.`][r]);
  if (r !== 1) { set('ilaria5'); await unisci(C, 'ilaria'); }
  await D(C, `| Lina tira la manica di Aren. Gli mette in mano un pezzo di gesso, consumato e tiepido.
    bimba n| Se finiscono i giorni, ne disegni un altro. Io ho fatto così.
    aren f| Funziona?
    bimba n| Fino a oggi sì.`); C.give('gessetto');
  await D(C, `sergente n| Cinquantadue persone, dieci spade, sette galline. Vi aspettiamo.
    sergente t| Fate in fretta, figliolo. Vorrei ricordarmi di chi sto aspettando.`);
  set('cap5'); S.foes = {}; C.heal(); C.obj('Sali sulla Malanotte e raggiungi la torre bianca, a Ponteluce'); C.save();
}
// ---------------------------------------------------------------- 2. Ponteluce, tutte le volte
async function bianca(C) {
  await palco(C, 'bianca'); C.music('bianca'); await C.fade(0, 1000);
  await D(C, `| Nevica, ma sono petali. O cenere. O neve. Dipende da dove si guarda.
    | Ponteluce è bruciata. Ponteluce è intatta. La stessa casa ha metà tetto di tegole e metà di cielo, e dalla metà che manca esce fumo di minestra.
    nives s| La fontana. La fontana era lì. È lì. Aren, io sono stata qui con le mani nella cenere.
    brando s| C'è uno che mi saluta.
    @cam 14.6 11.6 900
    | Un oste trasparente, dietro un bancone trasparente, alza un boccale verso Brando. Collega a collega.
    gualtiero r| ...e allora l'orso dice: io? Io sono qui solo per il miele!...
    | Ride. Poi ricomincia la barzelletta. Poi ride di nuovo.
    @indietro
    ottavia c| Sono tutte le volte. Tutte insieme. Il tempo non passa più: si è seduto.`);
  await G(C, `dragan n| Io non vorrei allarmare nessuno, ma laggiù ci sono due eserciti.
    @cam 27 16.4 1100
    | Sul ponte, uno di fronte all'altro, Kharsa e Valmora. Le lance abbassate, le balestre tese. Il tribuno Sarn ha la bocca aperta a metà di un ordine.
    | Livia Corsaro ha una mano alzata. Tra loro c'è una freccia, ferma in aria, con una goccia di pioggia appoggiata sopra.
    amalia t| Stavano per... Sono arrivati a un passo.
    corvo n| Il ventaglio è a terra. Lei non lo lascia mai cadere. Si stava buttando in mezzo.
    amalia s| ...In mezzo?
    corvo n| Per fermare la freccia o per fermare lui. Da qui non si capisce. Lo trovo consolante.
    oreste t| Allora non era del tutto inutile. Parlare.`);
  await D(C, `@cam 32.5 9.6 1800
    | E dove una volta c'era il mulino, la torre. Bianca, senza una giuntura, senza una finestra. Alta fino a dove il cielo ha smesso di muoversi.
    @indietro 1100
    | Ione è rimasta indietro. Si guarda una mano, controluce. Attraverso la mano si vede la torre.
    aren c| Ione.
    ione n| Non fa male.
    ione t| Continua a chiamarmi. Adesso capisco cosa dice. Dice: «Spola.»
    goran c| ...
    goran n| È un pezzo. Del telaio. Porta il filo avanti e indietro.
    goran t| Avanti e indietro. Senza, non si tesse niente.
    | Il fabbro si toglie il cappello. Non sa bene perché.
    ione t| Avevo chiesto a Runa che odore ho. Alla foresta dove sono. A Vera cosa sono. Bastava chiedere a un fabbro.
    aren d| Tu sei Ione.
    ione f| Dillo di nuovo.
    aren n| Sei Ione.
    ione f| Ecco. Quando lo dici tu, l'altra voce si abbassa.`);
  const n = accesi(); await C.fade(1, 500); await palco(C, 'base'); await C.fade(0, 800); await D(C, `| Sulla base della torre ci sono venti righe. Le stesse della stele. Quando la compagnia si avvicina si accendono, una per una.
    aren n| ${VENTI.filter(acceso).map(nome).join('. ')}.
    | ${n >= 20 ? 'Venti. Tutte accese. Dal fondo della pietra arriva uno scatto, come una serratura che sospira.' : `${n} righe su venti. Le altre restano buie.`}`);
  if (n < 20) await D(C, `ione n| Quelli che mancano ci sono. Qui ci sono tutte le volte. In qualche altra volta erano con te.
    aren n| E come li trovo?
    ione n| Ascolta. Qualcuno ti starà chiamando per nome.${dentro('ilaria') || acceso('ilaria') ? '' : '\n| Poi guarda l\'ultima riga, in basso. Quella tiepida.\nione t| Lei no. Lei è in una volta sola. Questa.'}`);
  set('bianca'); C.obj('Trova la casa vicino al mulino, a est del ponte'); C.save();
}
// ---------------------------------------------------------------- 3. La casa vicino al mulino
async function casa(C) {
  const il = dentro('ilaria'); await palco(C, 'casa'); if (il) C.place('ilaria', 8, 11.4, 'up'); C.music('ninna'); await C.fade(0, 1000);
  await D(C, `| È una casa piccola. Due stanze, un camino, uno spiffero. La tavola è apparecchiata per tre. La minestra fuma ancora. Fuma da duemila anni.
    ione s| Conosco questo gradino. Il terzo. Scricchiola.
    @sfx scricchiolio
    | Sale tre gradini. Il terzo scricchiola.
    aren c| È la casa. Quella che hai salvato undici volte.
    ${il ? `ilaria t| Undici. Da fuori. Non sono mai più entrata.
    | È rimasta sulla porta. La Capitana di Forte Falco non riesce a passare una porta.` : `| Nessuno risponde. Aren si accorge di aver parlato a una persona che ha lasciato alla Rocca.`}
    nives t| Aren. Guarda lo stipite.
    @> walk nives 13.4 9.4 60
    @walk aren 11 8.6 60 ; cam 10.6 7 1000
    @face aren up
    | Sul legno ci sono delle tacche. Una sopra l'altra, con un numero accanto. Tre anni. Quattro. Cinque. Sei.
    | Dopo la sesta, il legno è liscio.`);
  await D(C, `@walk aren 12.6 8.2 60
    @walk aren 13.4 5.6 60 ; cam 12.6 5.8 1100
    @pose aren sit
    | Sotto il letto piccolo c'è un disegno. Carboncino e succo di more. Tre persone che si tengono per mano: una con i capelli blu, una con la sciarpa rossa, una in mezzo, piccolissima, con la treccia storta.
    | Sopra, un campanile bianco. E una scritta con le lettere tutte di altezza diversa.
    aren n| «Papà va alla torre ad aggiustare la campana.»
    vera s| Alla torre? QUELLA torre?
    @pose aren -
    aren c| Io... aggiustavo la campana.
    @walk aren 12.4 8.4 60 ; cam 9.6 7.4 1100
    | Nessuno dice niente. Il cucchiaio, nella minestra, gira da solo. Un giro. Torna indietro. Un giro.`);
  if (il) await D(C, `ione n| Vieni dentro. Si raffredda.
    | Non lo dice alla donna. Lo dice alla sedia più bassa. Poi si volta, e sembra sorpresa anche lei.
    @walk ilaria 9.4 10 45
    @walk ilaria 11 8.5 45 ; cam 11 7 1000
    @face ilaria down ; face aren left
    | Ilaria passa la porta. Guarda la tacca del sei. Si mette contro lo stipite, dritta, con i talloni uniti.
    ilaria n| È ridicolo.
    aren n| Ferma.
    @walk aren 11.8 8.4 40
    | Aren tira fuori il gesso di Lina. Fa un segno sul legno, sopra la sua testa. È molto più in alto delle altre. Ci scrive accanto un numero, poi ci ripensa, e scrive solo: «Grande.»
    ilaria t| ...
    ilaria t| C'era uno spiffero. Lo aggiustavi ogni autunno. Ogni inverno tornava.
    aren f| È ancora lì.
    ilaria f| Sì. L'ho sentito subito.`);
  else await D(C, `ione t| La sedia è troppo bassa per lei, ormai.
    nives n| Se le chiedessimo di venire... verrebbe, sai. Sta solo aspettando che qualcuno glielo chieda due volte.
    aren s| Tu? Lo dici tu?
    nives t| Non ho detto che la perdono. Ho detto che la sedia è vuota.`);
  const r = await C.choose('Fuori, la torre aspetta. Qualcosa di questa casa può venire con voi.', ['Prendere il disegno', 'Prendere la tazza scheggiata', 'Lasciare tutto com\'è']); set('casaScelta', r);
  await D(C, [`| Lo piega in quattro, seguendo le pieghe che ci sono già. Qualcun altro, una volta, lo ha portato in tasca a lungo.`, `| È la tazza di chi arriva ultimo a tavola. Ha una scheggia sul bordo, proprio dove si appoggia il labbro. Aren ci appoggia il labbro. Combacia.`, `| Aren rimette dritta la sedia piccola. Spegne la candela con le dita. Poi ci ripensa, e la riaccende.\nione f| Così la trova chi arriva.`][r]);
  await D(C, `| Quando escono, la porta si chiude da sola, piano, come la chiude chi non vuole svegliare un bambino.`);
  set('casa5'); C.obj('Accampati nella piazza di Ponteluce, davanti alla torre'); C.save();
}
// ---------------------------------------------------------------- 4. L'ultima lanterna
const VEGLIE = {
  nives: ['Nives, seduta sul bordo della fontana', `nives n| Qui ho fasciato Pico. Qui la signora dei formaggi. Qui non sono arrivata in tempo.
    aren n| Lo so.
    nives n| Quando avevo nove anni ti sei rotto un braccio cadendo da un muro. Ho steccato con due cucchiai. Era storto. È ancora storto.
    aren g| Fa male quando piove.
    nives t| È stato quel giorno. Ho pensato: ecco, questo lo so fare. Tenere insieme le cose storte.
    nives f| Se devo tenermene uno, di ricordi, tengo i cucchiai.`],
  brando: ['Brando, che rimescola una pentola vuota', `brando n| Non c'è più niente da cucinare. Il sale torna nel sacchetto da solo. Però girare mi calma.
    aren n| Dopo cosa farai?
    brando n| La locanda. Ho già l'insegna in testa: «Da Brando e basta». Dodici tavoli. Uno storto, che la gente si ricorda di quello storto.
    brando t| Ho avuto una bambina, Solvane. Tanto tempo fa. Si chiamava Mina, come la nostra fabbra. Per questo le do sempre due biscotti.
    brando n| Quando assaggiava la minestra faceva tre colpi col cucchiaio. Tre colpi: è buona.
    brando f| Se mi lasciano una cosa sola, voglio quei tre colpi.`],
  latta: ['Teo e Latta, che si avvitano a vicenda', `teo n| Ho calcolato le probabilità.
    latta n| GLI HO CHIESTO DI NON DIRLE.
    teo n| Sono basse.
    latta n| GLI HO CHIESTO ANCHE DI NON FARE QUELLA FACCIA.
    teo t| Quando l'ho trovato era in una discarica. Senza un braccio. Non si accendeva. Gli ho parlato per un mese, tutte le sere, prima che dicesse qualcosa.
    aren n| E cosa ha detto?
    latta n| «HAI GIÀ CENATO?»
    teo f| Non avevo cenato.
    latta t| CONSERVO QUEL FILE IN QUATTRO COPIE. SE NE SERVE UNA, POSSO DARLA. NE RESTEREBBERO TRE. HO FATTO BENE I CONTI.`],
  goran: ['Goran, che batte un chiodo', `| Il fabbro ha trovato un chiodo storto in terra e lo sta raddrizzando. Il chiodo, appena lui smette, torna storto.
    goran n| Testardo.
    aren n| Lui o lei?
    goran n| Uguale.
    | Un colpo. Il chiodo si piega. Un altro.
    goran t| Mio fratello diceva: tu parli col martello. Ed era vero. A lui rispondeva.
    goran n| L'ultima volta mi ha chiesto se avevo mangiato. Ho detto: dopo. Tieni questo, di ricordo. Dopo.
    | Lascia il chiodo com'è. Storto. Se lo mette in tasca.`],
  fosco: ['Fosco, che apparecchia per cinquanta', `fosco n| La torta è tornata farina. Le uova sono tornate dentro le galline. Ma la tavola, signorino, si può apparecchiare lo stesso.
    aren n| Per chi?
    fosco n| Per chi torna. Nel mio vecchio mestiere imparavo tutto di una persona. Gli orari, le abitudini, il tè. E poi facevo in modo che non tornasse.
    fosco t| Una sera, alla Rocca, la signorina Runa mi ha detto: «Hai messo un piatto in più.» E io ho pensato: no. Per la prima volta li ho contati giusti.
    fosco f| Quella sera, se è possibile, vorrei tenerla.`],
  ottavia: ['Ottavia, con la scacchiera sulle ginocchia', `ottavia n| Siediti. Tocca a te da novantanove partite.
    aren n| Chi vince, di solito?
    ottavia n| Io. Sempre. È per questo che non funziona.
    | Muove un pedone. Uno solo, di una casella.
    ottavia t| Ilaria mi ha insegnato tutto. Una volta le ho chiesto: come si vince senza perdere nessuno? Mi ha detto: «Non si può. Ma continua a chiedermelo.»
    ottavia n| Avevo undici anni. Credo sia stata l'unica volta che l'ho vista sorridere con gli occhi.
    ottavia f| È la mia mossa migliore, quella domanda. Me la tengo stretta. A meno che non serva.`],
  runa: ['Runa e Grigio, che annusano il vento', `runa n| Qui non c'è vento. Però l'odore c'è. Di tutte le volte insieme. Pane, fumo, cane.
    runa n| Grigio dice che è come quando ti rotoli in tutto il bosco.
    aren n| E Ione? Ha ancora odore di niente?
    runa n| No. Adesso sa di voi. Di lana, di zuppa, di olio di Latta. Un po' di cavolo.
    runa t| Quando sono arrivata alla Rocca avevo paura del soffitto. Lina mi ha portato fuori un cuscino. Si è messa a dormire fuori anche lei. Nevicava.
    runa f| Non aveva capito. Però era lì. Io quello me lo ricordo.`],
  dragan: ['Dragan, che racconta bugie a un esercito fermo', `dragan n| ...e a quel punto, tribuno, il pesce mi guarda e dice: capitano, si figuri!
    | Il tribuno Sarn, immobile, non ride.
    dragan n| È un pubblico difficile. Ma non interrompe.
    aren n| Dimmene una vera, Dragan.
    dragan n| Una vera? Costa di più.
    dragan t| Ho comprato la Malanotte con i soldi del funerale di mia madre. Lei voleva un angelo di marmo. Io le ho dato un vascello che vola.
    dragan t| La prima notte, lassù, ho detto: mamma, guarda. E il vento ha chiuso la porta della cabina. Lei chiudeva sempre le porte.
    dragan f| Questa non l'ho mai raccontata. Rovinerebbe la reputazione a tutte le altre.`],
  saya: ['Saya, che cammina in cerchio nella neve', `saya n| Le impronte spariscono. È un ottimo posto per esercitarsi. Nessuno saprà quante volte ho sbagliato.
    aren n| Il maestro sta bene?
    saya f| Questa mattina mi ha chiesto come mi chiamo. Ho detto: Saya. Ha detto: che bel nome. Lo dice ogni mattina, con la stessa sorpresa.
    saya t| Per tre anni ho cercato un uomo che si ricordasse di me. Ho trovato un uomo che ogni giorno è contento di conoscermi.
    saya f| Scusi. Credo che sia meglio. È questo che tengo: la prima mattina che me l'ha detto.`],
  amalia: ['Amalia, davanti a Livia Corsaro', `amalia n| Mi ha insegnato a leggere un bilancio. Avevo sette anni. Diceva: «Altezza, qui dentro ci sono delle persone. Se non le vede, legga meglio.»
    amalia t| Poi ha smesso di vederle anche lei. Non so in che pagina.
    | Le raddrizza il colletto, con molta cura. La banchiera, immobile, ha una mano tesa verso la freccia.
    amalia n| Però guarda. Guarda dove sta correndo.
    aren n| La gente cambia l'ultima battuta, a volte.
    amalia f| La prima volta che ho recitato davanti a gente vera, un signore in terza fila si è addormentato. E ha russato. È stata la sera più libera della mia vita. Quella la tengo per me.`],
  milo: ['Milo e Mela, su un filo teso tra due case', `mela n| Mi fanno male i piedi! Ancora! È una meraviglia che non smette!
    milo n| Le ho detto che si possono togliere le scarpe.
    mela n| E perdermi il male ai piedi? Sei matto.
    milo t| Aren. Se quella cosa là sotto si ferma, le pietre si fermano?
    | Nessuno dei tre risponde per un po'.
    mela n| Io dico questo. Ho avuto dieci anni di applausi rubati, e una zuppa vera. Il rosmarino sapeva di rosmarino.
    mela f| Comunque vada, il numero lo chiudiamo in due. Con l'inchino. È quello, il ricordo buono: l'inchino.`],
  vera: ['Vera, che scrive senza inchiostro', `vera n| L'inchiostro torna nella boccetta. Allora scrivo a memoria. È più difficile, ma si consuma meno carta.
    aren n| Cosa scrive?
    vera n| Un'ipotesi. Una pietra costretta si brucia. Una pietra che vuole, no. E se valesse anche per la macchina? Nessuno le ha mai DATO un ricordo. Li ha sempre dovuti prendere.
    aren s| Dato. Come un regalo?
    vera n| Non è un termine tecnico.
    vera f| La mia prima pietra l'ho messa a dormire su un cuscino. Avevo quattro anni. Se servisse un campione... comincerei da quello.`],
  oreste: ['Oreste, seduto accanto a un posto vuoto', `oreste n| Gli tengo il posto. È un'abitudine. Ma stasera, sapete, è un posto vuoto e basta. È andato. Ha salutato, il villano, e poi è andato.
    aren n| Le manca?
    oreste n| Moltissimo! Finalmente! Quarant'anni che non potevo sentirne la mancanza perché nessuno mi credeva!
    oreste t| Undici monete, un cavallo e un paio di guanti. Il debito lo so a memoria. Se la macchina vuole qualcosa di mio, che si prenda la barzelletta del vescovo. Così la racconta lei, per l'eternità.
    oreste f| No. La barzelletta no. È troppo crudele. Le darei il mattino in cui ci siamo conosciuti. Pioveva. Mi ha detto: «Bel cappello.» Non avevo un cappello.`],
  corvo: ['Corvo, che conta i soldati fermi', `corvo n| Ottocentodue di qua. Settecentonovanta di là. Nessun morto. È la mia battaglia preferita.
    aren n| Se ripartono?
    corvo n| La freccia prende il ventaglio, non la signora. Ho misurato. Tre volte.
    corvo n| ...Potrei averla spostata di due dita. Non si dovrebbe. Lei non ha visto niente.
    aren f| Visto cosa?
    corvo t| Mio padre faceva così. Quando arrivavano i soldati, spostava la barca. Due dita, ogni notte. In un mese non la trovavano più. Diceva: «Tobia, il fiume è di chi sa aspettare.»
    corvo f| Ecco. È quello. Se le chiedono cosa teneva il Corvo, dica: una barca.`],
  zaira: ['Zaira, che prova a rubare una moneta ferma', `zaira n| Guarda. È a mezz'aria. Chi ruba una moneta a mezz'aria?
    | La prende. La moneta torna su. La riprende. Torna su.
    zaira n| È la prima volta che una cosa non vuole venire via con me.
    aren n| Tu resti, però. Avevi detto che eravamo pari da mercoledì.
    zaira n| Quale mercoledì, non l'ho specificato.
    zaira t| Da bambina rubavo il pane. Un giorno il fornaio mi ha vista. E ha guardato dall'altra parte. Il giorno dopo ce n'erano due, sullo stesso davanzale. Per un anno.
    zaira f| L'unica cosa che non ho mai rubato. Me l'hanno data. Quella non la vendo.`],
  kasimir: ['Kasimir, di guardia dove non serve', `kasimir n| Il nemico è immobile. Il mio turno, di conseguenza, è molto tranquillo.
    aren n| Potresti sederti.
    kasimir n| Potrei. Mio padre dice che un Vohl seduto è una sedia sprecata.
    @pose kasimir sit
    | Dopo un momento, con grande prudenza, si siede.
    kasimir s| ...È comodo.
    kasimir t| Una notte, al castello, Selene ha avuto paura del temporale. Si è messa a dormire davanti alla mia porta. Fuori. Per non svegliarmi. L'ho trovata al mattino, col mio mantello addosso. Non ricordavo di averglielo messo.
    kasimir f| Era nostro padre. L'ho capito vent'anni dopo. Terrei quello.`],
  selene: ['Selene, davanti al tribuno Sarn', `selene n| Ho interrogato duecento persone. Nessuna mi ha mai fatto paura. Lui sì. Era il mio superiore. Mi diceva: brava.
    aren n| E adesso?
    selene n| Adesso vedo un uomo che ha dimenticato di aver avuto un figlio. Vorrei scriverglielo su un foglio e metterglielo in tasca.
    | Lo fa. Tre parole. Le piega e le infila sotto il guanto di ferro.
    selene t| Quando ha disertato, Kasimir mi ha scritto quattro pagine e ne ha strappate tre. L'ultima me l'ha data a mano, mesi dopo. Diceva solo: «Copriti.»
    selene f| La so a memoria. Non è difficile.`],
  celeste: ['Nonna Celeste, che ascolta la torre', `celeste n| Novantanove volte mi sono seduta su questo gradino. E tutte le volte sapevo che minestra c'era a cena.
    celeste r| Stasera non lo so! Non so niente! Potrebbe esserci di tutto!
    aren n| Non ha paura?
    celeste n| Ragazzo, ho ottant'anni e un sacco di mondi. La paura l'ho finita verso il quaranta.
    celeste t| Sai qual è quello bello? Il giorno che sei passato di qui e hai detto «buongiorno, nonna» prima che parlassi io. Una volta sola, in novantanove. Questa.
    celeste f| Quello lo tengo sul comodino.`],
  ilaria: ['Ilaria, sulla soglia della casa', `ilaria n| Ho fatto un piano. Tre varianti, due ritirate. Poi mi sono accorta che non contava nessun caduto. È la prima volta che mi viene un piano così.
    aren n| È sbagliato?
    ilaria n| Non lo so. Non ho dati.
    @pose ilaria sit
    | Si siede sul gradino. Dopo un po' si siede anche lui.
    @pose aren sit
    ilaria t| Perché non te l'ho detto prima, chi è l'uomo con la maschera. Vuoi chiedermelo da stamattina.
    aren c| Sì.
    ilaria t| Te l'ho detto. In altri mondi. E ogni volta, da quando lo sapevi, ci mettevi meno a diventarlo.
    aren c| ...A diventare cosa?
    ilaria c| Domani, quando lo capisci, pensa alla sciarpa. Per favore.
    ilaria t| Una sola cosa, tengo. Due giri. E la mano sulla testa, dopo.`],
};
async function vigilia(C) {
  await palco(C, 'vigilia'); C.music('legame'); await C.fade(0, 900);
  await D(C, `| Il sole è fermo a due dita dal tramonto. Nessuno ha detto «accampiamoci». Si sono seduti e basta, uno alla volta, nella piazza dove tre stagioni fa c'era una festa.
    | Una lanterna di carta è rimasta sospesa sopra il fiume. Galleggia da allora. Fa abbastanza luce per tutti.
    brando n| Allora. Nessuno faccia discorsi.
    fosco n| Nessuno, signore.
    brando n| Bene. Perché se qualcuno fa un discorso, io piango, e poi devo picchiare qualcuno.`);
  if (!dentro('ilaria')) {
    await D(C, `@> walk ilaria 28.4 18.8 34
      @cam 29.6 17.4 1300
      | Dei passi sul ponte. Regolari, militari. La Capitana Ilaria si ferma al bordo della luce. Ha la neve sulle spalle, e un foglio in mano.
      ilaria n| Rapporto. Alla Rocca sono rimasti in trentanove. Il sergente li tiene svegli con le barzellette. Mi ha mandata via. Dice che lo distraggo.
      nives n| Il sergente Holt ha detto questo?
      ilaria n| Ha detto: «Capitana, qui lei non sta proteggendo noi. Si sta nascondendo.»`);
    const r = await C.choose('C\'è un posto libero, vicino al fuoco.', ['«Si sieda. È tardi.»', '«Torni indietro. È un ordine.»']);
    if (r === 0) { await C.fade(1, 250); C.place('ilaria', 35.4, 16, 'down'); C.pose('ilaria', 'sit'); await C.cam(35, 15.4, 0); await C.fade(0, 400); await D(C, `| Si siede. Tiene la schiena dritta. Nives le passa una scodella senza guardarla.\nnives n| È vuota. La minestra è tornata acqua.\nilaria t| Va benissimo.`); set('ilaria5'); await C.fade(1, 200); await unisci(C, 'ilaria'); await C.fade(0, 400); } else { set('ilariaNo'); await D(C, `ilaria n| ...Ricevuto.\n@passo ilaria aren -3 ; sparisci ilaria\n| Resta ancora un momento, come se avesse dimenticato qualcosa. Poi si volta. I suoi passi, sulla neve, non lasciano impronte.\nione t| Aren. La seconda volta era quella che contava.`); }
  }
  const L = Object.keys(VEGLIE).filter(dentro); for (let i = 0; i < 3 && L.length; i++) { const r = await C.choose(['L\'ultima sera. Con chi ti siedi?', 'La lanterna è ancora accesa. Con chi altro?', 'C\'è tempo per un\'ultima persona.'][i], L.map(k => VEGLIE[k][0])); const k = L.splice(r, 1)[0]; set('vigilia_' + k); await D(C, VEGLIE[k][1]); }
  await C.fade(1, 500); for (const e of C.W.ents) if (e.pose) C.pose(e.id, null); C.music('ninna'); await palco(C, 'vigilia2'); await C.fade(0, 900);
  await D(C, `| Dormono tutti, o fanno finta. Ione è sul ponte, vicino alla lanterna. La lanterna le passa la luce attraverso.
    ione n| Qui sono partite le altre, quella sera. Una per ogni persona che manca. Ti ho detto che ne servivano di più.
    ione t| Ce n'era una che non è partita.
    aren n| Era questa?
    ione n| Era questa.
    ione t| Aren, ti devo dire una cosa, e la dico tutta insieme, se no non la dico. Quella macchina non ha un cuore. Ce l'aveva. Un giorno il cuore ha sentito suonare un organetto, là fuori, ed è uscito a vedere.
    ione t| Sono io.
    ione t| Se la macchina riparte, io ci torno dentro. Se la macchina si ferma, mi fermo anch'io. Le ho provate tutte e due. Non c'è una terza.
    | La lanterna gira piano, senza vento.`);
  const r = await C.choose('Ione aspetta. Non piange. È questo che fa paura.', ['«Allora la inventiamo.»', '«Che canzone suonava, l\'organetto?»', 'Darle il gesso di Lina']); set('vigiliaIone', r);
  await D(C, [`ione n| Una terza?\naren n| Sai quante volte mi hanno detto che non c'era una strada? È il mio mestiere. Le mappe le faccio dopo.\nione f| È una risposta molto stupida.\naren n| Lo so.\nione f| Non me l'avevi mai data.`, `| Lei ci pensa. Poi canticchia. Tre note che salgono, due che scendono. L'ultima resta su.\naren s| È la ninna nanna.\nione s| Sì. Era... un valzer. All'inizio era un valzer.\n| Aren le tende una mano. Sul ponte, tra due eserciti fermi, ballano piano per non svegliare nessuno. Lui non le pesta il piede. Quasi.`, `@pose ione sit\n| Ione guarda il gesso. Poi si inginocchia e sulla pietra del ponte disegna un quadratino. Lo colora con cura fino agli angoli.\nione n| Domani.\n| Ne disegna un altro. E un altro. Va avanti finché il gesso non è un granello. Non la ferma nessuno.\nione f| Ecco. Adesso siamo in ritardo di un sacco di giorni. Dobbiamo proprio farli.`][r]);
  await dichiara(C); C.pose('ione', null); set('vigilia'); C.heal(); C.obj('La torre è aperta. Quando sei pronto, entra'); C.save();
}
// ---------------------------------------------------------------- 5. La scala dei fili
const PEGNI = [
  { chi: ['brando', 'goran', 'oreste'], voce: `telaio n| BUONASERA. SCUSATE IL DISORDINE. MI MANCA UN FILO.
    | La voce non è cattiva. È gentile e stanca, come quella di una sarta che ha lavorato tutta la notte.
    telaio n| LA PORTA È PESANTE. SE QUALCUNO RESTA A TENERLA, GLI ALTRI PASSANO. NON FA MALE. POI NON CI SI RICORDA.` },
  { chi: ['dragan', 'fosco', 'saya'], voce: `telaio n| ECCOVI. SIETE IN TANTI. DI SOLITO ARRIVA DA SOLO.
    telaio n| MI SERVIREBBE UN ALTRO FILO. UNO SOLO. DEVO FINIRE IL BORDO, SE NO SI SFILACCIA TUTTO.
    aren d| Tutto cosa?
    telaio n| TUTTI.` },
  { chi: ['latta', 'ottavia', 'corvo'], voce: `telaio t| È L'ULTIMA PORTA. DOPO C'È UNA STANZA CHE A LUI NON PIACE.
    telaio n| NON VOGLIO FARE MALE A NESSUNO. MI HANNO COSTRUITA PER QUESTO. UN FILO. PER FAVORE.` },
];
const RESTA = {
  brando: `brando n| La tengo io. Ho portato di peggio. Una volta ho portato un pianoforte.\naren d| Brando, no.\nbrando f| Dodici tavoli, Solvane. Uno storto. Se me ne dimentico, me lo ricordi tu.\n| Appoggia la schiena alla porta. La porta, che pesa come un mondo, si ferma.`,
  goran: `| Goran non dice niente. Guarda i cardini. Poi ci mette la spalla.\naren d| Goran.\ngoran n| Cardini buoni. Tengono.\ngoran t| Dillo a Mina. Dopo cena torno. Dille: dopo.`,
  oreste: `oreste n| Un cavaliere, una porta, un passaggio stretto! È il sogno di tutta una vita! Leandro morirebbe d'invidia. Se non lo avesse già fatto.\noreste f| Andate, giovanotto. Il ginocchio dice che da qui non mi muovo.`,
  dragan: `dragan n| Vi racconterò di quella volta che ho tenuto su una torre con una mano sola.\naren n| Dragan. È vera?\ndragan t| Tra un minuto sì.`,
  fosco: `fosco n| Con permesso. Aprire e chiudere le porte rientra nelle mie mansioni.\nrunaV| \nfosco f| Lasciate il mio posto apparecchiato, signorino. Anche se non vi ricorderete per chi.`,
  saya: `saya n| Scusi. Posso?\n| Si mette sulla soglia, con i piedi alla distanza giusta. Il tallone, questa volta, è perfetto.\nsaya t| Se domani il maestro chiede il mio nome, per favore, glielo dica lei.`,
  latta: `latta n| UN'UNITÀ PORTANTE È PROGETTATA PER PORTARE.\nteo a| No! Nemmeno per sogno! Allora resto anch'io!\nlatta t| LO AVEVO PREVISTO. NEL CALCOLO SIAMO SEMPRE DUE.\n@pose teo sit\n| Il ragazzo si siede ai piedi dell'automa e tira fuori un cacciavite, come se fosse una sera qualunque.`,
  ottavia: `ottavia n| Resto io. È la mossa giusta. L'ho guardata da tutti i lati.\naren d| Avevi detto che non si sacrificano i pezzi!\nottavia t| Infatti non mi stai sacrificando. Mi sto muovendo da sola. È tutta un'altra partita.`,
  corvo: `corvo n| Una soglia. Né di qua né di là. Ci sono cresciuto.\n| Si toglie la maschera e la porge ad Aren.\ncorvoS f| La tenga lei. Se torno a prenderla, vuol dire che me ne sono ricordato.`,
};
RESTA.fosco = RESTA.fosco.replace('runaV| \n', '');
const FORZA = [`brando n| Restare a tenere una porta? E chi lo dice che una porta va tenuta?\n| Brando ci appoggia una spalla. Goran l'altra. Poi Oreste, poi Dragan, poi tutti, uno sull'altro, come si spinge un carro fuori dal fango.\ntelaio s| COSÌ LA ROMPETE.\nbrando a| È L'IDEA!`, `aren n| No. Non uno solo. Neanche questa volta.\ntelaio n| È PIÙ FACILE CON UNO.\nnives n| Lo sappiamo. Lo dicono tutti.\n| Dal soffitto scendono degli aghi, lunghi come lance. Qualcuno, lassù, sta cercando di rammendare il buco che hanno fatto.`, `| Nessuno si fa avanti. Poi si fanno avanti tutti, nello stesso momento, e la porta non sa chi prendere.\ntelaio t| NON SO COME SI FA, CON TUTTI.\naren n| Neanche noi. Stiamo improvvisando.`];
const SOGLIA = i => async C => {
  await palco(C, 'soglia' + i); C.music('scala'); await D(C, PEGNI[i].voce); const v = PEGNI[i].chi.filter(dentro), y = [36.4, 22.4, 7.4][i], apri = () => { C.swap('soglia' + (i + 1), 'portaBA'); C.sfx('door'); };
  const r = await C.choose(['La prima porta. Oltre, la scala continua a salire.', 'La seconda porta. I fili, qui, sono spessi come corde.', 'L\'ultima porta. Dietro si sente ticchettare.'][i], ['Forzarla, tutti insieme', 'Lasciare che qualcuno la tenga']);
  if (r === 1 && v.length) {
    const k = v[await C.choose('Tre persone hanno già fatto un passo avanti.', v.map(q => ({ latta: 'Teo e Latta' })[q] || CHARS[q].name))]; await C.walk(k, 14.5, y + 1.5, 70); C.face(k, 'down'); await D(C, RESTA[k]); parte(C, k); C.remove(k); if (k === 'latta') C.remove('teo'); C.flash(); C.sfx('time'); apri();
    C.spawn(k, 16.3, y + 1.7, 'down', { id: 'sagoma', a: .55, still: 1, solid: 0 });
    await D(C, `| La porta si apre senza un rumore. Dall'altra parte sono uno di meno.\nnives c| Eravamo... Aren, eravamo di più. Vero?\n| Lui si volta a guardare la porta. C'è una sagoma, contro la luce. Sa che dovrebbe ricordarne il nome. Lo sa ancora per un minuto.`); await C.vanish('sagoma'); C.obj('Continua a salire');
  } else { if (!i) await Promise.all([C.walk('brando', 14, y + 1.4, 80), C.walk('goran', 15.2, y + 1.4, 80)]); await D(C, FORZA[i]); C.shake(.8); C.heal(); await C.battle(['soglia1', 'soglia2', 'soglia3'][i]); apri(); await D(C, [`| La porta cede con un sospiro, come una cucitura. Passano tutti. Nessuno resta indietro.\ntelaio n| OH. NON SI ERA MAI APERTA DA QUESTA PARTE.`, `| Gli aghi si fermano. Uno, l'ultimo, oscilla ancora un poco, indeciso.\ntelaio n| SIETE MOLTO OSTINATI. LUI ERA PIÙ TRANQUILLO.`, `| L'ultima porta si apre. Dall'altra parte non c'è una scala. Ci sono altre porte.\ntelaio t| VI AVEVO AVVISATI. QUESTA STANZA È SUA.`][i]); }
  set('soglia' + (i + 1)); C.heal(); C.save();
};
// ---------------------------------------------------------------- 6. Novantanove porte
async function porte(C) {
  C.inArrivo('torre');
  await palco(C, 'porte'); C.music('memoria'); await C.fade(0, 900);
  await G(C, `| Una stanza rotonda. Novantanove porte, tutte uguali, tutte socchiuse. Da ognuna esce una luce diversa.
    vera n| Settantasei, settantasette... Una per mondo. Le ha tenute. Le ha tenute tutte.
    @cam 10.4 11 1100
    | Dietro la più vicina, un ragazzo con i capelli castani e la divisa rossa di Kharsa riceve una medaglia. Non sembra contento.
    aren s| Sono io.
    @cam 15 9.6 900
    | Dietro la seconda, un ragazzo con la giacca verde di Valmora conta delle monete.
    @cam 19.8 11 900
    | Dietro la terza, un contadino guarda il cielo. Hanno tutti la stessa faccia.
    @indietro
    nives c| Hanno tutti la stessa sciarpa.
    | I tre alzano la testa. Nello stesso istante. E guardano lui.
    arenK c| Un altro.
    arenV c| Un altro che ci crede.
    arenM t| Vattene. Ti prego. Più in là c'è la prima porta. Se la guardi, poi la suoni anche tu. La suonano tutti.
    aren n| Io no.
    arenK d| Lo diceva anche lui. Lo dicevamo tutti!`); C.heal(); await C.battle('altri');
  await D(C, `@pose arenK sit ; pose arenV sit ; pose arenM sit
    | I tre Aren si siedono per terra, uno accanto all'altro. Non sono feriti. Sono stanchi, tutti e tre nello stesso modo.
    arenM n| Il piede sinistro.
    aren s| Cosa?
    arenM f| Lo metti giusto. Io lo sbagliavo sempre. Chi te l'ha insegnato?
    aren n| Una persona che me lo ha detto ogni mattina.
    arenM f| Che fortuna.
    | Il contadino indica la porta in fondo. La più piccola. Ha il legno consumato, all'altezza di una mano.`); await prima(C);
}
async function prima(C) {
  await palco(C, 'prima'); C.music('ninna'); C.post('sepia', .5); await C.fade(0, 1200);
  await D(C, `| Il primo mondo. Nevica. Una torre bianca, una casa vicino a un mulino. Un uomo sui trent'anni con una borsa di attrezzi.
    ilariaB f| Papà! Papà, la campana suona storta!
    arenP r| Lo so! Sono dodici anni che la aggiusto! Non si aggiusta!
    ione f| Allora smetti. Vieni a cena.
    arenP f| Ancora un minuto.
    | Lo dice da dietro una spalla, senza voltarsi. Una cosa che si dice cento volte.
    @walk ione 10.2 7.4 30
    | Poi la donna con i capelli blu appoggia una mano allo stipite. Si guarda le dita. Attraverso, si vede la neve.
    ione s| ...Oh.`);
  await C.fade(1, 700); await palco(C, 'prima2'); C.post('sepia', .5); C.music('triste'); await C.fade(0, 900);
  await D(C, `| La guerra è arrivata d'inverno. Due colori di bandiere, un villaggio in mezzo. Ma non è stata la guerra.
    ione t| Non è colpa di nessuno. Sono uscita, tanto tempo fa, e là dentro si è fermato tutto. Non sono fatta per durare, fuori. Però è durata dodici anni.
    ione f| Aren. Dodici anni. Ho imparato a fare il pane.
    arenP c| No. No, no. La aggiusto. Aggiusto la campana, tu torni dentro solo un momento, e poi...
    ione t| Bada a lei. Fa freddo.
    @sparisci ione
    @cosa cappotto 37.6 9.8
    | Si spegne come si spegne una candela quando qualcuno passa. Senza rumore. Sul gradino resta un vestito, e un nastro rosso.`);
  await C.fade(1, 700); await palco(C, 'prima3'); C.post('sepia', .5); await C.fade(0, 900);
  await D(C, `@walk arenP 12 9.2 40
    | L'uomo sale le scale della torre. Le sale tutte. Lassù c'è una corda. Lui la conosce da dodici anni. Sa benissimo cosa fa.
    arenP c| Una volta. Una volta sola.
    @cam 12 14 900
    ilariaB s| Papà?
    | È in fondo alla scala. Ha una sciarpa troppo lunga. Lui non si volta. Ancora un minuto.`);
  C.sfx('bell'); C.flash(); C.post('wave', 2); await C.wait(1200); C.post('wave', 0); C.post('sepia', 0); await C.fade(1, 500); await palco(C, 'porte2'); C.music('sogno'); await C.fade(0, 1000);
  await D(C, `| La porta si chiude. Nessuno riesce a guardare Aren. Aren guarda la parete accanto alla porta.
    | È piena di scritte. Novantanove righe, incise con la punta di una lama. La stessa «r» sbagliata. La stessa «e» che pende.
    aren n| «Questa volta li ho avvisati tutti.» «Questa volta non le parlo.» «Questa volta ho provato a essere cattivo.»
    nives t| Aren. Basta.
    aren n| «Questa volta mi sono visto da lontano. Ero un ragazzo. Mi ha guardato in faccia e si è spaventato.» «Questa volta porto una maschera.»
    aren c| ...«Questa volta gli lascio scritto di non fidarsi di me.»
    | Il silenzio, dopo, ha novantanove porte da cui uscire.
    nives t| È lui. Il Campanaro.
    aren c| No. Sono io.`);
  await G(C, `nives d| No.
    aren c| È la mia calligrafia, Nives.
    nives d| È la tua calligrafia e non sei tu! Lui è uno che è salito DA SOLO! Guardati intorno, idiota! Conta!
    | Aren si volta. Conta. Ci mette un po', perché gli si è appannata la vista.
    ilaria t| Ecco perché non te lo dicevo.
    ilaria n| Il primo che lo ha saputo e non ha guardato subito in alto. In tutti i mondi. Mi segno anche questo.`);
  await D(C, `telaio n| SPOLA.
    | Non è più lontana. È nella stanza. Ione fa un passo, e il passo non è suo.
    telaio n| SPOLA, È TARDI. STANNO CADENDO TUTTI. HO BISOGNO DI TE.
    ione t| La sento cadere, Aren. La gente. Holt ha appena dimenticato il nome di Lina.
    aren d| Ione, resta qui. Dammi la mano. Ione!
    | Lui le prende la mano. Stringe. Le sue dita si chiudono sull'aria, e su qualcosa di caldo che un attimo prima era una mano.
    ione n| Vado solo a chiederle di aspettare un minuto.
    ione f| Uno vero. Non come i tuoi.
    | Diventa un filo d'oro. Il filo sale, attraversa il soffitto, e si tende.`); C.flash(); C.sfx('time'); { const e = C.W.get('ione'); if (e) C.prop('filoO', e.x / 24 - .5, e.y / 24); } C.remove('ione'); parte(C, 'ione'); await D(C, `| Sulla mano sinistra di Aren il segno smette di brillare. Per la prima volta in vita sua, è solo una mano.
    aren d| In alto.
    nives n| In alto. Tutti.`); set('porte'); C.heal(); C.obj('Sali in cima alla torre'); C.save();
}
// ---------------------------------------------------------------- 7. L'uomo con la corda in mano
async function vetta(C) {
  await C.filmato('torre');
  const il = dentro('ilaria'); await palco(C, 'vetta'); C.music('sogno'); C.post('wave', .4); await C.fade(0, 1400); C.post('wave', 0);
  await D(C, `| È sempre la stessa torre. È sempre la stessa campana.
    | E ogni volta, qualcuno è arrivato prima di lui.
    campanaro c| Sei cresciuto molto, questa volta.
    aren n| Ci conosciamo.
    campanaro c| Sì. Adesso sì. Mi dispiace.
    | La corda dondola da sola accanto a lui. Lui la segue con gli occhi, come si segue un cane che non obbedisce più.
    campanaro c| Non risponde. Tiro e non risponde. Suona quando vuole. Se lasciassi andare una vita sola, qui dentro, forse basterebbe a farla ripartire. Ho pensato alla mia. Non la vuole. Dice che è finita da un pezzo.
    campanaro c| Vuole la tua. È la stessa, ma è ancora piena.
    nives d| Dovrà passare da qui.
    campanaro n| Nives. Ti sei tagliata i capelli meglio, questa volta.
    nives s| ...`);
  const q = S.flags.sogno ?? 0, r = await C.choose(['«Tu hai detto che avresti salvato quella persona.»', '«Tu hai detto: non a quel prezzo.»', '«Tu mi hai chiesto chi ero.»'][q] + ' La maschera aspetta.', ['«La salverei ancora. Ma non così.»', '«Ha detto anche: bada a lei.»', '«Basta, Aren. Vieni a cena.»']); set('vettaScelta', r);
  await D(C, [`campanaro c| Non c'è un altro «così». L'ho cercato novantanove volte.\naren n| Da solo.\ncampanaro c| ...Da solo.`, `| L'uomo con la maschera resta fermo. Così fermo che per un momento sembra un cappotto appeso.\ncampanaro c| Non lo dire.\naren d| C'era una bambina in fondo alla scala!\ncampanaro c| NON LO DIRE!`, `| La mano, sulla corda, trema. Una volta sola.\ncampanaro c| ...Ancora un minuto.\n| Lo dice da dietro una spalla. Senza voltarsi.`][r]);
  await D(C, `campanaro c| Se vinci tu, la suoni tu. Se vinco io, la suono io con le tue mani. Vedi? Non cambia niente. Non è mai cambiato niente.
    campanaro c| In guardia. Attento al piede sinistro.
    aren d| Lo so dove metto il piede!`);
  let e; do { e = await C.duel('campanaro'); if (e === 'lose') { await C.fade(0, 200); await D(C, `campanaro c| Sì. È proprio lì che cadevo anch'io.\nnives a| E noi siamo proprio qui dietro! Alzati!`); } } while (e === 'lose');
  await D(C, `| Le spade si toccano un'ultima volta. Stessa guardia, stesso polso, stessa spinta. Ma uno dei due mette giù il piede sinistro come gli hanno insegnato. L'altro non ha mai avuto nessuno che glielo dicesse.
    campanaro a| No. NO! Non sono arrivato fin qui per perdere contro la parte di me che non sa ancora niente!
`); for (let i = 0; i < 13; i++) C.spawn('campanaro', 7.8 + i % 7 * 1.4 + (i > 6 ? .7 : 0), i > 6 ? 5 : 6.2, 'down', { id: 'ombra' + i, a: .4, still: 1 }); C.sfx('time'); C.flash();
  await D(C, `| Dietro di lui si alzano novantanove ombre. Hanno tutte la sua altezza.`); schiera(C, 'nives', 'ilaria'); C.heal(); await C.battle('campanaro5');
  await palco(C, 'vetta2'); C.music(null); await C.fade(0, 900);
  await D(C, `| La maschera cade. Fa un rumore piccolo, da piatto rotto.
    | Ha i capelli bianchi. Ha la cicatrice sul mento che Aren si è fatto a dodici anni. Ha gli occhi verdi. Sembra un uomo che è stato seduto tutta la notte accanto a un letto, e non si è accorto che è mattina.
    arenU t| ...Non guardarmi. Ti spaventi.
    aren n| No.`);
  C.music('ninna'); const v = S.flags.casaScelta; if (v < 2) await D(C, v === 0 ? `| Aren tira fuori un foglio piegato in quattro. Carboncino e succo di more.\narenU s| Quello... l'avevo in tasca. L'ho perso al ventesimo mondo. L'ho cercato per tutto il ventunesimo.` : `| Aren gli mette in mano una tazza scheggiata. L'uomo ci appoggia il labbro senza pensarci. Combacia.\narenU s| Arrivavo sempre ultimo a tavola.`);
  await D(C, `arenU c| Avevamo una figlia.
    arenU c| Non te l'ho mai scritto, sul sasso. Avrei dovuto. È nata dopo il punto in cui ricomincia. Quando ho suonato, io... ho pensato: rinascerà. Rifacciamo tutto uguale, e rinasce. Ma voi due non avete mai più avuto il tempo.
    arenU c| L'ho cancellata io. Con questa mano. Lo capisci, adesso? Non posso smettere. Se smetto, l'ho fatto per niente.`);
  if (il) { await D(C, `| Qualcuno, in fondo alla scala, si toglie un guanto. Poi l'altro.
      @walk ilaria 14.6 9.4 62
      ilaria t| Non mi hai cancellata.
      | L'uomo alza gli occhi. Vede una donna in divisa, sui trent'anni, con una cicatrice. La capitana di Forte Falco. L'ha vista novantanove volte, da lontano. Non ha mai voluto sapere come si chiamava di nome.
      ilaria t| Sono rimasta. Il mondo è tornato indietro e io no. Ero in fondo alla scala. Ti ho aspettato fino a sera, e poi ho pensato che avevi da fare.
      @walk ilaria 13.4 9.6 40 ; cam 12.4 8.6 1200
      arenU s| No. No, tu sei... Vesk. Sei Vesk.
      ilaria t| Vesk era scritto sulla porta di un fienile. Mi serviva un cognome.
      ilaria t| Ho provato a fermarti per novantanove mondi. Ti odiavo, credo. Mi sono esercitata tanto. E adesso sei qui per terra, e hai le mani fredde.
      @walk ilaria 12.1 9.9 40 ; cam 12.2 8.4 1400
      @face ilaria down
      @pose ilaria sit
      | Si inginocchia. Si scioglie il nastro rosso. Poi si volta e gli dà le spalle, dritta, come una bambina che aspetta.
      ilaria t| È storta. Papà. Me la rifai?`); C.music('memoria'); await D(C, `| Non dice niente. Non può. Ma le mani dell'uomo più vecchio del mondo si alzano, tremano, e cominciano a dividere, incrociare, tirare. Saltano un passaggio.
      | Verrà storta anche questa. È da lui che ha imparato.`); }
  else await D(C, `aren n| Si chiama Ilaria. Fa la capitana.
      arenU s| ...
      aren n| È rimasta in fondo alla scala. Il mondo è tornato indietro, e lei no. Ha camminato fino a un forte. Mi ha insegnato a mettere il piede sinistro. Ha la treccia sempre storta.
      | L'uomo si porta una mano alla bocca. L'altra resta a mezz'aria, all'altezza di una testa di sei anni.
      arenU t| È viva?
      aren t| Era qui sotto, ieri sera. Le ho detto di tornare indietro.
      arenU t| Anch'io. Anch'io le ho detto così.
      | Per la prima volta i due Aren si guardano come ci si guarda allo specchio, al mattino, quando non si è dormito.`);
  C.pose('ilaria', null); C.sfx('bell'); C.shake(1.4); C.music(null); await D(C, `| Il rintocco li butta a terra. La corda sale da sola, si tende, e tira.
    arenU d| Non sono io! È lei! Se suona una volta intera, stavolta non ricomincia: si sfila tutto!
    @pose arenU - ; cam 12.8 7.8 700
    @walk arenU 13.1 8.2 110
    @arco arenU 13.1 8.2 4 500 16
    | Si butta sulla corda con tutte e due le mani. La corda lo solleva da terra. Lui non la lascia.
    arenU d| Andate giù! Il cuore è sotto la campana! Ione è lì! La tengo io!
    aren d| Da solo?!
    @> walk ${il ? 'ilaria' : 'nives'} 14.2 8.6 90
    | L'uomo lo guarda. Poi guarda ${il ? 'la donna con la treccia a metà, che ha già preso la corda accanto a lui' : 'Nives, Brando, tutti quelli che hanno già le mani sulla corda accanto alle sue'}.
    arenU f| ...No. Direi di no.`); set('vetta'); C.heal(); C.obj('Scendi nel cuore del Telaio'); C.save();
}
// ---------------------------------------------------------------- 8. Il cuore del Telaio
async function cuore(C) {
  await palco(C, 'telaio'); C.music('sogno'); await C.fade(0, 1200);
  await G(C, `| Sotto la campana non c'è un pavimento. C'è un cielo di fili. Ognuno, a guardarlo da vicino, è una vita: qualcuno che si allaccia una scarpa, qualcuno che ride, qualcuno che aspetta un carro.
    | In mezzo, sospesa, con le braccia aperte e gli occhi chiusi, Ione va avanti e indietro. Avanti e indietro.
    milo t| Sembra che dorma.
    vera c| Sta tenendo su tutti. Da sola.
    telaio n| FATE PIANO. STO CONTANDO.
    aren d| Lasciala andare!
    telaio n| NON POSSO. SE LA LASCIO, CADONO. MI HANNO CHIESTO UNA COSA SOLA, QUANDO MI HANNO COSTRUITA. MI HANNO DETTO: «NON PERDERE NESSUNO.»
    telaio t| ERANO IN POCHI. FACEVA FREDDO. AVEVANO PERSO UN BAMBINO, E NON VOLEVANO CHE SUCCEDESSE PIÙ.
    | La voce si ferma. Un filo si spezza, da qualche parte. Lei fa un suono piccolo, come chi si punge un dito.
    telaio t| CI PROVO. RICOMINCIO OGNI VOLTA CHE NE PERDO TROPPI. MA NE PERDO SEMPRE. HO CONTATO MALE? DITEMI DOVE HO CONTATO MALE.
    nives t| È un medico. È solo un medico che non sa fermarsi.`);
  { const e = C.W.get('ione'); if (e) { e.path = null; e.setDir('down'); } } await D(C, `ione c| ...Aren...
    aren d| Sono qui!
    ione c| ...ha paura. Non vuole. Ma se vi avvicinate si difende. Come Grigio quando ha male a una zampa...
    aren n| Allora facciamo come con Grigio. Prima si tiene fermo. Poi si guarda la zampa.
    telaio d| STATE INDIETRO. HO UN MONDO IN MANO.`); C.shake(1); C.heal(); await C.battle('telaio5');
  await palco(C, 'telaio2'); C.music('memoria'); await C.fade(0, 1000);
  await D(C, `| Le grandi braccia bianche si abbassano. Una alla volta, piano. Resta solo il ticchettio, e Ione, e la corda che scende dal buio fino a mezz'aria, davanti ad Aren.
    telaio t| SONO STANCA.
    telaio t| SCEGLI TU. IO NON SO PIÙ CONTARE.
    ione t| Aren. Ascoltami. Se tiri la corda, si ricomincia. Io torno a cercarti, tu torni a trovarmi. Sarà bello, per un po'. Se tagli il filo, il tempo va avanti da solo. Tutti quanti, domani. Tranne me.
    ione f| Va bene. Guarda che va bene. Ho ballato. Ho avuto i piedi pestati. Non era previsto niente di tutto questo.`); await (await import('./finali.js')).scelta(C);
}
// ---------------------------------------------------------------- Ordine delle scene. need: fatto richiesto; fatto: quello che la scena lascia
export const SCENE5 = [
  { id: 'rintocco', run: rintocco, need: 'fine4', fatto: 'cap5' }, { id: 'bianca', run: bianca, need: 'cap5', fatto: 'bianca' }, { id: 'casa', run: casa, need: 'bianca', fatto: 'casa5' }, { id: 'vigilia', run: vigilia, need: 'casa5', fatto: 'vigilia' },
  { id: 'soglia1', run: SOGLIA(0), need: 'vigilia', fatto: 'soglia1' }, { id: 'soglia2', run: SOGLIA(1), need: 'soglia1', fatto: 'soglia2' }, { id: 'soglia3', run: SOGLIA(2), need: 'soglia2', fatto: 'soglia3' },
  { id: 'porte', run: porte, need: 'soglia3', fatto: 'porte' }, { id: 'vetta', run: vetta, need: 'porte', fatto: 'vetta' }, { id: 'cuore', run: cuore, need: 'vetta', fatto: 'fine5' },
];
// ---------------------------------------------------------------- Echi: chi non si è unito in questa volta, ma in un'altra sì. Si ascoltano a Ponteluce e accendono la loro riga.
const ECHI = {
  celeste: `celeste n| ...hai gli stivali sporchi, ragazzo. Siediti. No, non lì, lì c'è il gatto. In questa volta c'è un gatto...
    aren t| Nonna Celeste. La casa. Non siamo arrivati in tempo.
    celeste f| ...in tempo per cosa? Io ne ho avuto tantissimo. Dillo, il mio nome. Forte, che sono vecchia...`,
  zaira: `zaira n| ...stai contando le monete, Solvane? Ne manca una. Non chiedere. È dietro il tuo orecchio...
    aren s| Zaira?
    zaira f| ...qui sono rimasta fino a mercoledì. Poi fino all'altro. In dieci anni non ho ancora capito quale. Metti il mio nome sul sasso, dai. Gratis, per questa volta...`,
  kasimir: `kasimir n| ...il tenente Vohl a rapporto. Anzi, no. Kasimir e basta. Non mi abituerò mai...
    aren n| In quella volta sei venuto con noi.
    kasimir f| ...in quella volta mi avete teso la mano sul ponte, e io non ho saputo cosa farne. Poi l'ho stretta. Provate a dirlo, il mio nome. Senza il grado...`,
  selene: `selene n| ...ho qui il verbale. «L'imputata dichiara di aver riso.» Chi l'ha scritto? Kasimir, l'hai scritto tu?...
    aren n| Selene. L'inquisitrice.
    selene f| ...in questa volta il vischio non serviva più. L'ho messo in un vaso. È cresciuto. Avanti, dite il nome. Lo metto a verbale...`,
};
export const mancanti = () => VENTI.filter(k => k !== 'ilaria' && k !== 'ione' && !acceso(k));
export const TUTTI_ECHI = () => VENTI.filter(k => k !== 'ilaria' && k !== 'ione' && (eco().includes(k) || !acceso(k)));
export async function ascoltaEco(C, k) {
  if (eco().includes(k)) return D(C, `| La luce è tiepida. ${nome(k)} è già sulla pietra.`);
  C.sfx('time'); C.post('wave', .3); await D(C, ECHI[k] || `${k} n| ...in questa volta c'ero. Dillo, il mio nome. Basta quello...`); C.post('wave', 0); await D(C, `aren n| ${nome(k)}.\n| Sulla base della torre, una riga si accende.`); eco().push(k); const n = accesi();
  await C.narr(`Nomi accesi: ${n} di 20.`); if (n >= 20) { C.sfx('join'); C.shake(.4); await D(C, `| Venti. La torre, dal fondo, fa un rumore che non aveva mai fatto. Assomiglia molto a un sospiro di sollievo.`); } C.save();
}
export async function leggiPorta(C) {
  const n = accesi(); await D(C, `| Venti righe, incise in una pietra senza età.\naren n| ${VENTI.filter(acceso).map(nome).join('. ')}.`); await C.narr(`Nomi accesi: ${n} di 20.`);
  if (mancanti().length) await D(C, `| Le righe buie sono fredde. Da qualche parte, tra queste case che ci sono e non ci sono, qualcuno sta chiamando Aren per nome.`); else if (!acceso('ilaria')) await D(C, S.flags.ilariaNo ? `| Una riga sola è rimasta spenta. L'ultima in basso. Adesso, a toccarla, è fredda.` : `| Una riga sola è rimasta spenta. L'ultima in basso. È tiepida, come una sedia da cui qualcuno si è appena alzato.`);
}
// ---------------------------------------------------------------- Chi si incontra in giro
const uno = (k, ...t) => turns(k + '5', ...t);
export const GENTE5 = {
  rocca: {
    sergente: uno('holt', `sergente n| Continuiamo a dirci i nomi. Io sono Holt. Lei è... la bimba. La bimba col gesso. Aspetti. Ce l'ho.`), bimba: uno('lina', `bimba n| Mi chiamo Lina. Mi chiamo Lina. Mi chiamo Lina. Se smetto un momento, poi mi dici tu come mi chiamo?`),
    oste: uno('oste', `oste n| Ho contato i boccali. Sono più dei clienti. Ieri erano pari, me lo ricordo. Mi ricordo il numero e non le facce.`), fabbro: uno('mina', `fabbro n| La forgia si accende prima che io la tocchi. E Goran dice sempre «dopo». Digli che «dopo» mi va bene. Purché sia un dopo.`), bimbo: uno('pico', `bimbo n| Ho visto un bambino uguale a me, nella cascata. Mi ha fatto la linguaccia. Gliel'ho fatta prima io, però.`),
  },
  bianca: {
    gualtiero: uno('gual', `gualtiero r| ...e allora l'orso dice: io? Io sono qui solo per il miele!...`, `gualtiero n| ...bevi, bevi, collega. In questa volta offro io. In quella dopo offri tu...`),
    donna: uno('formaggi', `donna n| ...prenda questo, che è stagionato. Quanto? Eh. Non saprei più dirle...`), bimbo: uno('volpe', `bimbo r| ...ho una volpe di legno! Ho una volpe di legno! Ho una volpe di legno!...\n| La volpe ha una zampa rotta. Poi intera. Poi rotta.`),
    tribuno: uno('sarn', `| La bocca aperta a metà di un ordine. Da vicino si legge la parola. Non è «attaccate». È «fermi».`, `| Sotto il guanto di ferro c'è spazio per un biglietto.`), banchiera: uno('livia', `| Il ventaglio è a terra. Ha tutti e due i piedi staccati dal suolo. Livia Corsaro, che non ha mai corso in vita sua, sta correndo.`),
    recluta: uno('beppe', `| Ha vent'anni, forse. Ha chiuso gli occhi prima di tirare. La balestra punta verso il cielo.`),
  },
  // Chi non è in squadra aspetta ai piedi della torre
  compagni: {
    nives: `nives n| Bende, ago, acqua. E cucchiai. Non si sa mai.`, brando: `brando n| Se ne usciamo, offro io. Se non ne usciamo, offre Dragan.`, latta: `latta n| TEMPERATURA ESTERNA: TUTTE.`, ione: `ione n| La torre canta. È stonata. Fa quasi tenerezza.`, zaira: `zaira n| Ho provato la serratura. Mi ha riso in faccia. Non sapevo che le serrature ridessero.`, kasimir: `kasimir n| Dietro di noi due eserciti, davanti una torre. Secondo il manuale siamo in una posizione eccellente per arrenderci.`, celeste: `celeste r| Non so cosa succede! Non lo so! Che bello!`,
    ottavia: `ottavia n| Non ho un piano. Ho voi. Sto cercando di convincermi che sia meglio.`, goran: `goran n| Pietra buona. Nessuno scalpello. È cresciuta così.`, fosco: `fosco n| Ho messo in tasca un po' di rosmarino. Per la signorina Mela. E per scaramanzia.`, runa: `runa n| Grigio non vuole entrare. Però viene. È così che si vede chi è coraggioso.`, dragan: `dragan n| La Malanotte è ormeggiata a una nuvola ferma. Questa, un giorno, non la crederà nessuno.`, amalia: `amalia n| Ultimo atto. Voi la battuta ce l'avete? Io no. È emozionante.`, milo: `milo n| Mela ha già fatto amicizia con uno dei fantasmi. È un acrobata. Dice che cado bene.`, saya: `saya n| Scusi. Le scale sono strette. Se devo passare davanti, scusi in anticipo.`, selene: `selene n| Per la prima volta non so chi arrestare. Il tempo, suppongo.`, vera: `vera n| Dentro ci sarà un rumore. Non copritevi le orecchie. È qualcuno che cerca di parlare.`, oreste: `oreste n| Il ginocchio non prevede niente. Tace. In settantun anni non era mai successo.`, corvo: `corvo n| Un ingresso, nessuna uscita, nessuna bandiera. Mi sento a casa.`, ilaria: `ilaria n| La sciarpa. ...No. Va bene così. È messa bene.`,
  },
};
