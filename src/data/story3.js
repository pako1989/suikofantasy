// Capitolo 3: Il Valzer dei Cento Specchi. ATTENZIONE: contiene tutta la trama del capitolo.
// Qui ci sono solo testi, scelte, scontri e conseguenze. Dove stanno i personaggi sulla mappa lo decide PALCHI,
// che resta vuoto finché non sono pronte le mappe: la chiave è il nome della scena in SCENE3.
import { S } from '../state.js';
import { STORY, D, F, set, turns, dentro } from './story.js';
import { G } from './story2.js';
import './duels3.js';
import { piano, POSTI3 } from './piano3.js';

export const PALCHI = {};
const palco = async (C, id) => { C.scene(); await PALCHI[id]?.(C); };
const lvl = () => Math.max(14, S.roster.aren.lv);
const kas = () => dentro('kasimir');
const unisci = async (C, id) => { if (!dentro(id)) await C.join(id, lvl()); };
const ancora = async (C, id, txt) => { let r; do { r = await C.duel(id); if (r === 'lose') { await C.fade(0, 200); await D(C, txt); } } while (r === 'lose'); return r; };

Object.assign(STORY.names, { mela: 'Mela', milo: 'Milo', jun: 'Maestro Jun', valletto: 'Valletto', maschera: 'Dama in maschera', nobile: 'Ospite mascherato', dragoK: 'Guardia di Vostrad', impresario: 'Bastiano', fuochista: 'Fuochista', vedova: 'Donna in fila', ciambellano: 'Ciambellano', imperatore: 'L\'Imperatore' });

// ---------------------------------------------------------------- 1. Vostrad, dietro la tenda
async function tenda(C) {
  await palco(C, 'tenda'); await C.racconto('dopo2'); await C.card('Il Valzer dei Cento Specchi', 'Capitolo 3 · Dieci settimane dopo', 3800); C.music('vostrad'); await C.fade(0, 1200);
  await D(C, `| Vostrad, capitale di Kharsa. Nella sala del trono fa così freddo che le parole si vedono.
    tribuno n| Maestà. Sono dieci settimane che parlo con una tenda.
    | Dietro la tenda di velluto c'è una sagoma seduta. Alta. Molto dritta.
    tribuno n| Al valico quattromila uomini sono tornati a casa vivi. Io li ho contati alla porta, uno per uno. Vorrei sapere se devo esserne contento.
    imperatore n| Noi siamo stanchi, tribuno.
    tribuno t| Sì, Maestà. Lo avete detto anche ieri. Con le stesse parole.
    consiglio c| Sua Maestà desidera la pace. Una tregua, per l'inverno. Si firmerà a mezza strada, la notte più lunga dell'anno, con musica e buone maniere.
    tribuno s| Una tregua? Voi, che mi avete chiesto di marciare sulla neve?
    consiglio c| Si balla meglio, prima.
    | Il tribuno Sarn saluta, si volta, fa undici passi. Al dodicesimo si ferma.
    | Nella sala gelata il suo respiro fa una nuvola. Quello del consigliere no. E nemmeno quello dell'Imperatore.`);
  await C.fade(1, 900);
}
// ---------------------------------------------------------------- 2. La Rocca d'inverno
async function inverno(C) {
  set('cap3'); S.foes = {}; C.heal(); await palco(C, 'inverno'); C.music('rocca'); await C.fade(0, 1000);
  await G(C, `| L'inverno, alla Rocca, ha il rumore di ${F('aperta') ? 'trecentosessanta persone che cercano di non svegliarsi a vicenda' : 'una cascata mezza ghiacciata e di cinquantatré persone che ormai si riconoscono dai passi'}.
    fosco n| Oggi zuppa di cavolo. Domani cavolo in zuppa. Dopodomani la signorina Runa mi ha promesso una sorpresa.
    runa n| È un cavolo.
    fosco c| Era una sorpresa, signorina.
    sergente n| Porte: quarantuno. Turni di guardia: coperti. Gente che russa: troppa. È il miglior forte che abbia mai avuto, e non è un forte.
    ottavia n| Allora perché ti schiarisci la voce?
    sergente n| Perché è arrivata posta.
    aren s| Posta? Siamo dietro una cascata. Il valico è un muro. Chi è che ci scrive?`);
  await D(C, `| Holt posa sul tavolo una busta nera. Il sigillo è di vetro. Dentro il vetro, se la si inclina, qualcosa sembra ballare.
    ottavia n| «Per la notte più lunga dell'anno, l'Impero di Kharsa e la Lega di Valmora invitano al Palazzo dei Cento Specchi. Si firmerà la Tregua d'Inverno. È gradita la maschera.»
    nives s| Tregua? È... è una buona notizia. Giusto? Perché nessuno fa la faccia da buona notizia?
    ottavia n| Perché l'invito è indirizzato alla Rocca Sommersa.
    | Si sente solo l'acqua.
    brando n| Nessuno sa che esistiamo.
    ottavia n| Qualcuno sì. E ha una bella calligrafia.`);
  await G(C, `ottavia d| Ascoltatemi. Due eserciti, lo stesso grano, la stessa firma. Un uomo col cappuccio a Kharsa, un uomo col cappuccio a Valmora.
    ottavia n| Io dico che è uno solo. Ma nessuno mi crederebbe: nessuno li ha mai visti tutti e due nella stessa stanza.
    zaira g| E a quel ballo ci saranno tutte e due le corti.
    ottavia n| Nella stessa stanza. Con cento specchi. Se è un uomo solo, a mezzanotte dovrà scegliere da che parte stare. E lo vedranno tutti.
    kasimir n| È una trappola, naturalmente. L'invito, intendo.
    ottavia f| Oh, sì. Ma anche la mia.`);
  await D(C, `| Ione non ha detto una parola. Tiene la busta contro la luce e guarda ballare il vetro.
    aren n| Ione?
    ione t| Conosco quel palazzo. Non ci sono mai stata.
    ione c| C'è musica. Tu mi pesti un piede. Poi non c'è più musica.`);
  const r = await C.choose('Ione restituisce la busta. Le dita le tremano appena.', ['«Allora questa volta imparo a ballare.»', '«Se hai paura, resti qui. Non devi dimostrare niente.»', '«Cosa succede dopo la musica?»']); set('ioneInverno', r);
  await D(C, [`ione s| ...Imparare?\naren n| Prima di andarci. Così il piede non te lo pesto.\n| Lei ci pensa con enorme serietà, come se qualcuno le avesse mostrato una porta in un muro che conosceva a memoria.\nione f| Non ci avevo mai pensato. Di cambiare una cosa piccola.`, `ione n| Lo so che posso restare. È la prima volta che me lo chiedono.\nione d| Per questo vengo.`, `ione t| Rumore di vetro. Tanto. E una persona che conosciamo smette di esserci.\naren s| Chi?\nione c| È questo il punto. Nel ricordo non c'è un buco. C'è il posto, apparecchiato, e nessuno che si chieda di chi sia.`][r]);
  await G(C, `nives n| Bello. Un dettaglio: il palazzo è su un'isola, l'isola è in un lago, il lago è oltre le montagne, e le montagne sono chiuse fino a primavera.
    teo d| Sopra no.
    nives n| Come, sopra?
    teo n| Sono chiuse sotto. Sopra c'è un sacco di spazio.
    | Tutti guardano Teo. Poi tutti guardano il soffitto. In quel preciso momento, dalla Selva di Brina, arriva un rumore come di una chiesa che cade sopra un'altra chiesa.
    latta n| OGGETTO CADUTO. LUNGHEZZA: QUARANTA METRI. QUALCUNO, A BORDO, STA CANTANDO.`);
  C.shake(.8); C.obj('Scopri cosa è caduto nella Selva di Brina'); C.save();
}
// ---------------------------------------------------------------- 3. La Malanotte: Dragan
async function malanotte(C) {
  await palco(C, 'malanotte'); C.music('brina');
  await G(C, `| Una nave. Con le vele, il timone e una sirena di legno a prua. Appesa a testa in giù tra sei pini, a venti metri da terra.
    dragan r| «...e la vedova disse: capitano, la gamba era di mio marito!» Ah! Buongiorno! Voi siete i soccorsi o i saccheggiatori? No, perché cambio cappello.
    runa a| Ha rotto sei alberi.
    dragan n| Sei alberi hanno rotto me, signorina. Dragan, capitano della Malanotte, unica aeronave della Marca, terrore di due dogane. L'occhio l'ho perso contro un'aquila.
    nives n| È una ferita da scheggia. Metallo. Avrà dieci anni.
    dragan g| Un'aquila corazzata.`);
  await D(C, `| Sulla fiancata ci sono fori di cannone. Quelli di sinistra sono tondi. Quelli di destra quadrati.
    ottavia n| Artiglieria di Kharsa da un lato. Di Valmora dall'altro. Si è fatto sparare da tutti e due?
    dragan f| Contemporaneamente! Mi hanno detto che è stata la prima cosa che facevano d'accordo da anni. In un certo senso la tregua è merito mio.
    aren n| E l'equipaggio?
    | Il capitano sorride ancora, ma solo con la bocca.
    dragan n| In licenza. Sono saltati sulle scialuppe quando ha preso fuoco il fiocco. Bravi ragazzi. Hanno preso anche il formaggio.
    dragan n| Un capitano non lascia la nave. Lo dicono tutti, poi guardano giù e gli viene in mente una zia da visitare.`);
  await G(C, `teo s| Motore a ecolite, doppia camera, e quello... quello è uno stabilizzatore? L'ha fatto con una stufa!
    dragan n| Due stufe. Piccolo, tu capisci di navi?
    teo n| No. Capisco di stufe.
    dragan s| ...Sei assunto.
    latta n| LA CAMERA SINISTRA È SPENTA. LA CAMERA DESTRA SOGNA.
    teo n| Vuol dire che funziona.
    latta n| NO. VUOL DIRE CHE SOGNA.`);
  const r = await C.choose('Dragan si dondola a testa in giù, appeso a una cima, in attesa di un\'offerta.', ['«Ti ripariamo la nave. Tu ci porti a un ballo.»', '«Quanto vuoi per un passaggio?»', '«Perché non hai abbandonato la nave?»']); set('draganScelta', r);
  await D(C, [`dragan s| A un ballo.\naren n| Con le maschere.\ndragan r| Ho contrabbandato vino, armi, un vescovo e due volte lo stesso cavallo. Un ballo mai! Quando si parte?`, `dragan n| Soldi? No, i soldi se li è presi l'aquila.\ndragan n| Voglio un equipaggio. Uno che quando guarda giù non si ricorda di nessuna zia.\naren n| Io sono orfano.\ndragan r| Perfetto!`, `| Per la prima volta il capitano non ha una storia pronta.\ndragan t| Perché una volta ho abbandonato qualcos'altro. E pesava meno, eppure lo sento ancora.\ndragan r| Comunque! Le scialuppe erano finite. Chi mi tira giù?`][r]);
  C.shake(.5); await D(C, `runa t| Zitti. Grigio dice che non siamo soli.
    | Il rumore ha svegliato la foresta. Le ecoliti della nave, sparse sulla neve, pulsano. E qualcosa, tra gli alberi, sta pulsando con loro.`); await C.battle('nave');
  await G(C, `dragan r| Splendido! Combattete come gente che non ha un piano! Ci troveremo benissimo.
    goran n| La chiglia è storta.
    dragan n| È sempre stata storta.
    goran n| Non più.
    | Ci vogliono nove giorni, quarantuno porte smontate e rimontate, tutto il rame di Teo e tre pini che Runa ha scelto uno per uno, chiedendo scusa a ciascuno.
    dragan f| Sale. Guardatela! Sale! Ragazzi, benvenuti a bordo. La regola è una: chi vomita, vomita a Kharsa.`);
  set('dragan'); await unisci(C, 'dragan'); C.obj('Sali a bordo della Malanotte'); C.save();
}
// ---------------------------------------------------------------- 4. In volo
async function volo(C) {
  await palco(C, 'volo'); C.music('malanotte');
  await G(C, `| Le montagne, da sopra, sembrano lenzuola lasciate in giro.
    nives c| Non guardo. Ditemi solo quando è finita.
    aren f| Nives, c'è il sole. Sopra le nuvole c'è il sole.
    | Lei apre un occhio. Poi l'altro. Poi si dimentica di avere paura per quasi un minuto intero.
    brando n| Trentotto anni a camminare. Trentotto. E bastavano due stufe.
    ottavia n| Allora. Al ballo si entra con due cose: un invito e una scorta che garantisca per noi. L'invito ce l'abbiamo. Ma se arriviamo da soli siamo sei straccioni con una busta. Ci serve qualcuno di ciascuna delle due corti.
    ottavia n| Quindi prima Vostrad, poi Altariva. Ghiaccio e velluto.`);
  if (kas()) await D(C, `kasimir n| A Vostrad c'è una persona sola che potrebbe garantire per me. È anche la persona incaricata di arrestarmi.
    aren n| Tua sorella.
    kasimir c| L'Inquisitrice Selene Vohl. Ventinove lettere, Aren. Non ne ho spedita nemmeno una. Le ho tutte qui.
    | Ha un pacchetto legato con lo spago. I bordi sono perfettamente allineati.
    dragan n| Donne che arrestano! Io una l'ho quasi sposata.
    kasimir n| Capitano, vi prego.`);
  else await D(C, `ottavia n| A Vostrad comanda l'Inquisizione. E l'Inquisizione è una donna sola: Selene Vohl. Non sbaglia, non dorme e non sorride.
    aren n| Vohl? Come il tenente?
    ottavia n| La sorella. Lo cerca da mesi. Speriamo non chieda a noi dov'è finito.`);
  await D(C, `| Di notte Aren trova Dragan al timone. Non sta raccontando niente a nessuno.
    dragan n| Tu dormi poco, figliolo.
    aren n| Anche lei.
    dragan n| Io faccio la guardia alle stelle. Se ne rubano una, voglio saperlo.
    | Sotto di loro passa un villaggio. Tre luci. Dragan toglie la mano dalla leva delle zavorre, piano, come se la leva scottasse.
    aren n| Tutto bene?
    dragan n| Certo. È solo che da quassù sembrano sempre così piccoli.`); set('volo'); C.obj('Raggiungi Vostrad, capitale di Kharsa'); C.save();
}
// ---------------------------------------------------------------- 5. Vostrad: Saya
async function vostrad(C) {
  await palco(C, 'vostrad'); C.music('vostrad');
  await G(C, `| Una città di ferro sotto la neve nera. Cento ciminiere, e ne fumano sette.
    kasimir t| Quando ero bambino fumavano tutte. Si diceva: finché Vostrad fuma, il mondo sta in piedi.
    vedova n| Mettetevi in fila, per favore. La fila è una cosa seria.
    aren n| Fila per cosa?
    vedova n| Per il calore. Un'ecolite a famiglia, grossa come un'unghia. Dura una notte, se nessuno apre la porta.
    vedova t| Mio marito diceva che la sua pietra canticchiava. Una ninna nanna. Poi si è spenta, e adesso non canticchia più né lei né lui.
    | Ione si copre le orecchie. Nessun altro sente niente.`);
  await D(C, `| In piazza c'è un cerchio di gente. Al centro, una donna con i capelli neri si inchina davanti a quattro guardie, una per una.
    saya n| Vi chiedo scusa. A lei. A lei. A lei. E anche a lei, che è già spaventato.
    dragoK a| Fuori i documenti, straniera!
    saya n| Non ho documenti. Ho una domanda. Cerco un uomo che cammina senza lasciare impronte.
    dragoK a| Addosso!
    @zitti ; pose saya wind ; wait 350
    @pose saya hit ; flip saya 1 ; arco saya 22.1 18.2 4 130 ; sfx slash
    @pose g1 hurt ; arco saya 22.4 20.4 4 150 ; sfx slash
    @flip saya 0 ; pose g3 hurt ; arco saya 24.8 20.4 4 170 ; sfx slash
    @pose g4 hurt ; arco saya 24.9 18.2 4 150 ; sfx slash
    @pose g2 hurt ; arco saya 23.5 19 0 260 ; shake .25
    @pose saya -
    @face saya down ; cosa lanceT 23.6 20.2 ; wait 500 ; sfx door
    | Quattro passi. Non uno di più. Quando la spada torna nel fodero, le guardie hanno ancora le lance in mano. Le punte sono per terra, in fila, dalla più corta alla più lunga.
    dragan s| Io quella la voglio sulla nave.
    zaira s| Io voglio sapere come si fa.`.split('\n').filter(l => dentro('zaira') || !l.trim().startsWith('zaira')).join('\n'));
  await D(C, `saya n| Voi non siete soldati. Quello odora di zuppa.
    aren n| Aren. Chi sta cercando?
    saya n| Il mio maestro. Jun Hakuro. Tre anni fa ha posato la ciotola del riso e ha detto: «Vado a rispondere a una campana.» Io non avevo sentito nessuna campana.
    | Il segno sulla mano di Aren pulsa, una volta sola.
    saya n| Il maestro diceva: «La spada è una domanda.» Non mi ha mai detto quale. Vorrei saperlo. È scomodo combattere così.`);
  const r = await C.choose('Saya ti guarda negli occhi, senza battere le palpebre, per un tempo quasi scortese.', ['«Anch\'io sento una campana. La sogno.»', '«E se il tuo maestro non volesse essere trovato?»', '«La domanda magari è: hai mangiato?»']); set('sayaScelta', r);
  await D(C, [`@passo saya aren -1\n| Lei fa un passo indietro. Non per paura. Per guardarlo meglio.\nsaya s| Allora andiamo nella stessa direzione. È raro. Di solito le direzioni sono molte.`, `saya n| Ci ho pensato. Allora lo trovo, mi inchino e me ne vado.\nsaya t| Ma prima finisco il riso con lui. L'ha lasciato a metà.`, `| Saya riflette. Riflette davvero.\nsaya n| No. Da due giorni.\nsaya f| È una domanda molto buona. Forse è quella.`][r]);
  C.sfx('incontro'); await D(C, `dragoK a| Rinforzi! La straniera e quegli altri! In nome dell'Inquisizione!
    saya n| Vi chiedo scusa in anticipo.
    aren g| A noi o a loro?
    saya n| Conviene a tutti.`); set('saya'); await unisci(C, 'saya'); await C.battle('vostrad1'); C.obj(kas() ? 'Raggiungi la casa dei Vohl' : 'Cerca un modo di entrare a palazzo'); C.save();
}
// ---------------------------------------------------------------- 6. Selene
async function selene(C) {
  await palco(C, 'selene'); C.music('cella');
  if (!kas()) {
    await D(C, `| Non fanno in tempo a trovarlo. In fondo al vicolo c'è una donna in bianco, sola, con le mani dietro la schiena. La neve le cade intorno e sembra evitarla.
      selene n| Sei stranieri, un lupo, un automa e una domanda sull'Imperatore. Avete lasciato meno tracce di quante ne lasci di solito chi è colpevole. È la cosa più sospetta che abbia visto quest'anno.
      aren n| L'Inquisitrice Vohl.
      selene n| Mio fratello era tenente della Terza Lancia. È scomparso a Ponteluce. Voi venite da Ponteluce, avete ancora la cenere nelle cuciture.
      selene n| Ditemi che è vivo, o ditemi dov'è sepolto. Accetto entrambe le risposte. Non accetto il silenzio.
      aren t| L'ho visto l'ultima volta nel fumo. Era solo. Mi ha salutato con due dita. Non so altro. Vorrei.
      | Lei annuisce. È un movimento minuscolo.
      selene c| Con due dita. Sì. Lo faceva anche da bambino.
      selene d| Vi credo. Vi arresto lo stesso.`);
    await C.battle('inquisitrice'); await D(C, `| La lancia bianca si pianta nella neve, a un palmo dal piede di Aren. L'Inquisitrice ha il fiato corto. Nessuno, probabilmente, l'ha mai visto prima.
      selene n| Ho mancato il bersaglio.
      ottavia n| Lei non manca mai il bersaglio.
      selene n| È quello che scriverò nel rapporto. A palazzo si entra dalla porta dei fuochisti. Se scoprite perché l'Imperatore ripete le frasi, vorrei saperlo anch'io.
      selene t| E se trovate mio fratello... ditegli che la sua stanza è in ordine.`); set('selene', 'fuori'); C.obj('Entra a palazzo dalla porta dei fuochisti'); C.save(); return;
  }
  await D(C, `| Casa Vohl ha ventidue finestre e una luce sola. Il portone è aperto. Kasimir si pulisce gli stivali prima di entrare. Tre volte.
    selene n| Sei in ritardo di tre mesi, due settimane e un giorno.
    | È seduta in poltrona, con la lancia sulle ginocchia. Divisa bianca, guanti bianchi. Non si alza.
    kasimir n| Selene.
    selene n| Tenente Vohl. Diserzione, intelligenza col nemico, abbandono della Terza Lancia. Nostro padre ha fatto togliere il tuo ritratto. Ha lasciato il chiodo.
    kasimir c| Come sta?
    selene n| Male. Benissimo. Non fa differenza, non parla con nessuno.
    selene d| Perché sei venuto, Kasimir? Sai cosa devo fare. Io sono quella che fa quello che deve.`);
  await D(C, `| Lui posa il pacchetto sul tavolo. Scioglie lo spago.
    kasimir n| Ventinove lettere. Non le ho spedite, perché le avrebbe lette qualcun altro prima di te. Magari tu, per ufficio.
    selene n| Sono una confessione?
    kasimir n| Sono noiosissime.
    | Lei ne apre una come si apre una prova. Poi un'altra. Fuori, la neve copre le impronte sul vialetto.
    selene n| «Quattordicesima. Oggi la gallina grigia ha fatto un uovo sul mio berretto. Ne abbiamo discusso.»
    selene n| ...Questa è in codice?
    kasimir f| No.`);
  await D(C, `| Selene legge tutta la notte. Nessuno osa dire niente. Dragan ci prova due volte e Nives gli pesta un piede.
    | All'alba, alla ventinovesima, l'Inquisitrice dell'Impero di Kharsa si porta il guanto bianco davanti alla bocca. E sbadiglia.
    kasimir t| ...
    selene t| Non dormo da tre mesi, due settimane e un giorno. Non ti azzardare a dire niente.
    kasimir f| Non avrei osato.
    selene n| Raccontami di Ponteluce. Tutto. Lentamente. E tu, quello della zuppa, metti su un tè.`);
  const r = await C.choose('Selene ascolta fino alla fine. Poi si volta verso Aren: «E lei? Perché dovrei fidarmi di chi ha rubato mio fratello?»', ['«Non l\'abbiamo rubato. Gli abbiamo aperto una porta.»', '«Non deve. Venga a controllare di persona.»']); set('seleneScelta', r);
  await D(C, r === 0 ? `selene n| È quello che dicono i ladri di cavalli.\n| Guarda Kasimir, che sta mostrando a Brando come si tiene una tazzina. Brando la tiene come un mestolo.\nselene f| Però il cavallo sembra ingrassato.` : `selene s| Controllare.\naren n| Uno per uno. Con comodo. Può arrestarci in qualsiasi momento.\n| È, a quanto pare, la frase più gentile che le abbiano detto da anni.\nselene n| Porterò un registro.`);
  await D(C, `selene d| Vi dirò io una cosa, adesso. L'Imperatore ripete le frasi. Ho confrontato i verbali: undici frasi, sempre quelle, da dieci settimane. La stessa pausa. Lo stesso colpo di tosse.
    selene n| Io do la caccia ai bugiardi per mestiere. Quella tenda mente. E io non posso aprirla, perché per legge non posso sospettarne.
    aren n| Noi sì.
    @pose selene -
    selene n| Voi sì. La porta dei fuochisti, a mezzanotte. La guardia sarò io.`); set('selene', 'dentro'); await unisci(C, 'selene'); C.obj('A mezzanotte entra a palazzo dalla porta dei fuochisti'); C.save();
}
// ---------------------------------------------------------------- 7. La sala del trono
async function trono(C) {
  await palco(C, 'trono'); C.music('vostrad');
  await G(C, `| Le caldaie del palazzo sono spente. I corridoi sono così freddi che i ritratti hanno la brina sulle ciglia.
    fuochista n| Io butto nella stufa quello che mi dicono, signori. Prima l'ecolite. Poi i mobili. Ieri mi hanno detto di non accendere più. «A Sua Maestà il freddo non dà fastidio.»
    selene n| Da quando?
    fuochista t| Dieci settimane. Prima era freddoloso. Dormiva con due gatti.
    zaira n| E i gatti?
    fuochista t| Se ne sono andati. Tutti e due. Lo stesso giorno.`); await C.battle('trono1'); await palco(C, 'tronoSala');
  await D(C, `| La sala del trono. La tenda di velluto. La sagoma, dritta.
    aren n| Maestà?
    imperatore n| Noi siamo stanchi.
    aren n| Siamo venuti per la tregua.
    imperatore n| Fate come dice il consigliere.
    aren n| Maestà... che tempo fa fuori?
    | Silenzio. Un colpo di tosse.
    imperatore n| Noi siamo stanchi.
    saya n| Lì dietro non c'è nessuno che respira.`);
  await C.emote('aren', '!'); C.sfx('door'); C.swap('velo', 'velluto1'); await D(C, `| È Ione a tirare la tenda.
    | Sul trono c'è un'armatura vuota, con il mantello e la corona. Dove dovrebbe esserci il viso, qualcuno ha appeso un'ecolite grande come un pugno. Quando parla, si accende.
    imperatore n| Fate come dice il consigliere.
    nives s| È una... registrazione?
    teo t| Le pietre non registrano. Non possono. Non c'è niente, dentro, che...
    latta n| TEO. TI STA TREMANDO LA CHIAVE INGLESE.
    ione t| Non è finto. È la sua voce. È proprio la sua. È solo che non c'è più nient'altro.`);
  await G(C, `kasimir t| Un impero intero prende ordini da una sedia.
    ottavia n| Da chi ha appeso la pietra alla sedia.
    selene c| Per legge non potevo sospettarne. Ora posso dimostrarlo. È molto diverso. È peggio.
    brando n| E l'Imperatore, quello vero?
    | Dietro il trono c'è una porticina. Dietro la porticina, un letto piccolo da campo, rifatto. Sul cuscino, due gatti di pezza cuciti male. E una coperta che nessuno ha avuto il coraggio di togliere.
    nives c| Era malato davvero. È morto nel sonno. Dieci settimane fa, più o meno.
    nives t| Gli hanno rimboccato le coperte. Uno ruba la voce a un morto, e prima gli rimbocca le coperte?`);
  const r = await C.choose('L\'ecolite sul trono pulsa piano. Ripete, a voce bassissima, le sue undici frasi.', ['Portarla via: è la prova', 'Coprirla con la coperta e lasciarla riposare']); set('voce', r === 0);
  if (r === 0) { await D(C, `| È tiepida. Pesa più di quanto dovrebbe. Mentre Aren la avvolge nella sciarpa, la pietra dice una cosa che non è nelle undici frasi.\nimperatore c| Micio. Micio, vieni.\n| Nessuno parla fino alla nave.`); C.give('voceK'); } else { await D(C, `| Aren rimette la pietra sul cuscino, tra i due gatti di pezza, e tira su la coperta. La luce si abbassa. Poi, come chi finalmente si gira sul fianco, si spegne.${dentro('selene') ? '\nselene t| Era una prova.\naren t| Era una persona.\n| Selene apre il registro, scrive una riga e la firma. Più tardi Aren la legge: «La prova ha chiesto di dormire. Concesso.»' : '\nottavia t| Era una prova.\naren t| Era una persona.\nottavia n| ...Sì. Sotto il letto c\'è un gomitolo. Prendilo tu. Io non sono brava con queste cose.'}`); C.give('ricamo'); }
  await G(C, `ottavia d| Al ballo Kharsa verrà guidata dal tribuno Sarn. Un uomo testardo, onesto, e che ha già dei dubbi. Basterà mostrargli la cosa giusta al momento giusto.
    selene n| A Sarn ci penso io. Fa collezione di verbali, come me.
    dragan n| Metà fatta! E adesso Altariva: teatri, vino, creditori! Io a terra non ci scendo, ho tre mogli.
    nives s| Tre?
    dragan n| Due e mezzo. È una storia lunga.`.split('\n').filter(l => dentro('selene') || !l.trim().startsWith('selene')).join('\n')); set('trono'); await C.card('Undici frasi', 'La Malanotte riparte prima dell\'alba. Dietro di loro, delle sette ciminiere di Vostrad, ne fumano sei.', 4600); C.obj('Raggiungi Altariva, capitale della Lega di Valmora'); C.save();
}
// ---------------------------------------------------------------- 8. Altariva: Amalia
async function altariva(C) {
  await palco(C, 'altariva'); C.music('teatro');
  await G(C, `| Altariva. Marmo rosa, trecento balconi e, su ogni balcone, qualcuno che guarda chi c'è sugli altri.
    impresario r| Stasera al Teatro delle Vanità! «La Principessa Inutile», commedia in tre atti! Due corone! Una se ridete forte!
    brando n| Chi è la principessa inutile?
    impresario n| Amalia di Valmora, no? L'ultima della vecchia casata. Ha una corona, un palazzo e nemmeno una sedia al Consiglio. I banchieri la tirano fuori alle feste, come il servizio buono.
    ottavia n| Ma la sua firma vale ancora. Un trattato di pace senza il sigillo della corona è carta. È una legge vecchissima. I banchieri l'hanno dimenticata, io no.
    aren n| Allora ci serve la principessa. Dove la troviamo?
    ottavia n| È questo il guaio. Nessuno la vede da un mese.`);
  await C.fade(1, 400); await palco(C, 'teatro'); await C.fade(0, 600);
  await D(C, `| Il teatro è mezzo vuoto. Sul palco, un'attrice con una corona di cartone inciampa nello strascico con grandissima convinzione.
    amalia r| «Ohimè! Governare è così faticoso! Fatemi firmare qualcosa, che poi ho il parrucchiere!»
    @sfx applausi
    | Risate. Aren ride anche lui. Poi vede le mani dell'attrice. Sono ferme e precise. La corona è di cartone. L'anello no.
    amalia n| «Dite al popolo che lo amo. Chiedete prima al signor banchiere se me lo posso permettere.»
    | Questa volta non ride nessuno. Durante l'inchino, l'attrice guarda dritto la terza fila.`);
  await palco(C, 'camerino'); await D(C, `| Camerino. Odore di cipria e di candele.
    amalia n| Autografi a sinistra, creditori a destra. Voi da che parte... ah. Voi siete armati.
    aren n| È stata molto brava. Sembrava vera.
    amalia n| La critica non è d'accordo. «L'interprete non è credibile nel ruolo.» Terza stroncatura in un mese.
    ottavia n| Altezza.
    | La spazzola si ferma a metà.
    amalia g| Che bellezza. Trentun repliche. Siete la prima che se ne accorge.`);
  await D(C, `amalia n| Volete sapere perché? A palazzo dicevo cose serie, e tutti sorridevano. Qui dico le stesse cose con una corona di cartone, e ogni tanto qualcuno smette di ridere.
    amalia t| Una sera ho detto dal palco quanto spende la Lega in cannoni. Cifra esatta. La signora in prima fila ha smesso di masticare. Livia Corsaro. È tornata il giorno dopo. E il giorno dopo ancora.
    aren n| La notte più lunga si firma una tregua. Serve il suo sigillo.
    amalia n| Mi hanno già mandato la battuta. «Firmate qui, sorridete, uscite a destra.»
    amalia c| È un'ottima parte. È quella che faccio da ventidue anni.`);
  const r = await C.choose('Amalia si guarda allo specchio, con metà trucco addosso e metà no.', ['«Allora questa volta cambi il finale.»', '«Venga con noi. Da attrice, non da principessa.»', '«Lei cosa vorrebbe dire, davvero, quella sera?»']); set('amaliaScelta', r);
  await D(C, [`amalia n| Il pubblico odia quando si cambia il finale.\naren n| Il pubblico di solito sono loro.\namalia r| Ah! Questa la rubo.`, `amalia s| ...Sa che nessuno mi aveva mai scritturata? Il teatro l'ho comprato.\namalia f| Accetto. Voglio il nome in piccolo.`, `| È una domanda semplice. Lei apre la bocca, pronta, e non le viene nessuna battuta.\namalia t| Non lo so. Che imbarazzo. Me lo sta chiedendo e non lo so.\namalia d| Mi dia tempo fino al ballo.`][r]);
  C.sfx('door'); C.spawn('valletto', 29.6, 11, 'up', { solid: 0 }); await C.walk('valletto', 28.8, 8.6, 62); C.face('valletto', 'left'); C.face('amalia', 'right'); await D(C, `valletto n| Altezza. La signora Corsaro è preoccupata per la vostra salute. Abbiamo una carrozza. È molto confortevole. Si chiude da fuori.
    amalia n| Ecco, vedete? I dialoghi della vita vera sono scritti malissimo.
    amalia d| Bastiano! Luci!`); set('amalia'); await unisci(C, 'amalia'); C.remove('valletto'); await C.battle('teatro1'); C.spawn('impresario', 29.6, 11, 'up', { solid: 0 }); await C.fade(0, 400); await C.walk('impresario', 28.8, 8.4, 70); C.face('impresario', 'left'); await D(C, `impresario r| Magnifico! Il combattimento sembrava vero! Lo teniamo?`); C.obj('Trova chi si esibirà al Palazzo dei Cento Specchi'); C.save();
}
// ---------------------------------------------------------------- 9. Milo e Mela
async function circo(C) {
  await palco(C, 'circo'); C.music('festa');
  await G(C, `amalia n| Al ballo suonerà l'orchestra di corte, ma i numeri li fa il Circo Serafini. Cioè quello che ne resta. Cioè loro due.
    @tutti up
    | Un tendone rattoppato. In alto, senza rete, un ragazzo vola da un trapezio all'altro. Dall'altra parte, una ragazza identica a lui lo aspetta a testa in giù, con le braccia tese.
    @zitti ; pose milo - ; arco milo 14.1 9.2 30 640 70
    @wait 250 ; sfx ok
    @pose mela - ; arco milo 14.9 9.4 14 520 ; arco mela 13 9.4 14 560
    @shake .15
    | Lui salta. Per un istante non c'è niente che lo tenga. Poi è già di là, in piedi, e tutti e due fanno l'inchino.
    milo r| Milo...
    mela r| ...e Mela!
    milo r| I gemelli che la gravità...
    mela f| ...non ha ancora notato!`);
  await D(C, `nives s| Non ho visto quando l'hai presa.
    milo n| È il trucco! Se si vede...
    mela n| ...non è un trucco.
    aren n| Siete bravissimi. Da quanto lo fate?
    milo f| Da sempre! Siamo nati in un carro, durante uno spettacolo. Io per primo.
    mela g| Lui per primo. Io ho aspettato gli applausi.
    | Il lupo di Runa si avvicina a Milo e gli lecca una mano. Poi guarda Mela, abbassa le orecchie e si sdraia con il muso a terra.
    runa n| ...
    aren n| Runa? Che c'è?
    runa n| Niente. Grigio è stanco.
    | Runa non sa mentire. Annusa l'aria, e poi guarda altrove.`);
  await G(C, `ottavia n| Ci serve entrare al palazzo dalla parte degli artisti. In quanti siete?
    milo n| In due!
    latta n| CORREZIONE.
    teo n| Latta, adesso no.
    latta n| REGISTRATO. ADESSO NO.
    fosco n| Avete cenato? Ho una pentola che si sente sola.
    | Fosco serve due scodelle colme. Quando torna a prenderle, una è vuota. L'altra è piena fino all'orlo, e fredda.
    fosco n| Non era di suo gusto, signorina?
    mela f| Era bellissima. Davvero.
    | Fosco guarda la scodella. È una strana parola, per una zuppa.`);
  const r = await C.choose('Milo si dondola a testa in giù dal trapezio. «Cosa ci guadagniamo?»', ['«Il pubblico più importante del mondo.»', '«Un posto dove tornare, dopo.»', 'Guardare Mela: «Tu cosa vorresti?»']); set('miloScelta', r);
  await D(C, [`milo r| Hai sentito, Mela? Il più importante!\nmela n| Ho sentito. Tu però guarda la sbarra, non il pubblico.`, `| Il trapezio smette di dondolare.\nmilo n| Con dei letti? Fermi?\naren f| Fermissimi. Uno scricchiola.\nmilo n| ...Noi un posto fermo non l'abbiamo mai avuto. Mela, tu che dici?\nmela f| Dico che ti farebbe bene. A noi. Ci farebbe bene.`, `| Mela sembra colpita. Come chi sente bussare a una porta che credeva dipinta.\nmela s| A me? ...Non me lo chiede mai nessuno.\nmela f| Vorrei che lui avesse degli amici. Tanti. Rumorosi.\nmilo n| Mela! Così sembro uno sfigato!\nmela r| Un pochino.`][r]);
  await C.battle('circo1'); set('milo'); await unisci(C, 'milo'); C.obj('Torna alla Malanotte e prepara il piano'); C.save();
}
// ---------------------------------------------------------------- 10. Il piano
async function consiglio3(C) {
  C.inArrivo('ballo');
  await palco(C, 'piano'); C.music('consiglio');
  await G(C, `| Ottavia ha disegnato il palazzo sul ponte della nave, col gesso. Dragan le ha chiesto due volte di non calpestare la sua cabina.
    ottavia n| Un'isola rotonda. Un salone rotondo. Cento specchi, tutti in cerchio. Kharsa entra da nord, Valmora da sud. A mezzanotte si firma al centro.
    ottavia n| Il consigliere di Kharsa dovrà stare dietro a Sarn. Quello di Valmora dietro a Livia Corsaro. Se è un uomo solo, uno dei due posti resta vuoto. E io, davanti a tutti, chiederò perché.
    amalia f| Un colpo di scena al terzo atto. Approvo.
    zaira n| E se invece ci sono tutti e due?
    ottavia n| Allora ho torto. Mi è successo una volta, a nove anni.
    ottavia d| Noi entriamo in pochi. Ma il palazzo ha quattro posti da cui può andare storto tutto, e in ognuno mi serve la persona giusta. Aren, li scegli tu. Li conosci meglio di me.`); await piano(C, G);
  await D(C, `| Più tardi. Sul ponte, tra le casse, Ione sta contando a bassa voce. Uno, due, tre. Uno, due, tre.
    ione n| Amalia dice che il valzer è facile. Si cade in avanti e ci si perdona ogni tre passi.`); const r = await C.choose('Ione tende una mano. L\'altra regge un foglio con disegnati sei piedi.', ['Provare insieme, finché viene', '«Conto io. Tu chiudi gli occhi.»']); set('prova3', r);
  await D(C, r === 0 ? `| Le pesta il piede due volte. Alla terza no. Alla quarta sono già dall'altra parte del ponte e nessuno dei due sta più contando.\nione r| Aren! Non me l'hai pestato! Questo non c'era!\naren f| Buona la prima.\nione f| La quarta.` : `aren n| Uno, due, tre. Uno, due...\nione c| Sai che non la vedo più, la fine? Se chiudo gli occhi e conti tu, vedo solo il passo dopo.\n| Aren conta fino a novantanove. Poi, per qualche ragione, a tutti e due viene da ridere, e ricomincia da uno.`);
  await D(C, `| Dal castello di poppa, Dragan ha spento la lanterna per non disturbare. Non lo ammetterà mai.`); set('piano3'); C.heal(); C.obj('La notte più lunga: raggiungi il Palazzo dei Cento Specchi'); C.save();
}
// ---------------------------------------------------------------- 11. Il ballo
async function ballo(C) {
  await C.filmato('ballo');
  await palco(C, 'ballo'); C.music('valzer'); await C.fade(0, 1400);
  await G(C, `| Cento specchi in cerchio, alti fino al soffitto. Mille candele, che diventano centomila. Rosso da una parte, verde dall'altra, e in mezzo un pavimento vuoto che nessuno ha il coraggio di attraversare per primo.
    brando n| Questo colletto mi vuole morto.
    nives n| Stai fermo. E smettila di contare le uscite, si vede.
    brando n| Sono tre.
    amalia n| Sorridete, inclinate la testa, non mangiate i gamberi. I gamberi sono politici.
    ciambellano n| La Rocca Sommersa! ...Prego?
    | Tutta la sala si volta. Per la prima volta nella storia, Kharsa e Valmora si fanno la stessa domanda.`);
  await D(C, `tribuno n| Dunque siete voi. Al valico. Zero morti.
    aren n| C'era molta nebbia, tribuno.
    tribuno n| Ho quattromila uomini che hanno passato l'inverno a casa. Non so chi ringraziare, quindi ringrazio la nebbia.
    banchiera n| E a me la nebbia è costata due milioni. Bella maschera, giovanotto. Le spese folli mi incuriosiscono sempre.
    banchiera n| Vedo che avete ritrovato la nostra principessa. Come sta, cara? Mi mancavano le sue battute.
    amalia f| Ne ho di nuove, signora Corsaro. Stasera le dico tutte.`);
  await D(C, `| L'orchestra attacca. Nel primo specchio Aren vede sé stesso, con la sciarpa. Nel secondo anche.
    | Nel terzo la sciarpa non c'è.
    | Nel quarto ha una cicatrice. Nel settimo i capelli grigi. Nel dodicesimo c'è la sala, ci sono le candele, c'è Ione che balla da sola con le braccia intorno a qualcuno. E lui non c'è.
    aren s| Avete visto...?
    maschera n| Non guardarli tutti. Fanno venire il mal di mare.`);
  await C.emote('aren', '!'); C.spawn('maschera', 14, 12.8, 'down'); await D(C, `| Una donna alta, vestita di blu notte. La maschera le copre tutto il viso. Un guanto gli porge la mano, con il palmo in su, come si offre a un bambino per attraversare la strada.
    maschera n| Un giro, esploratore. Poi mi puoi odiare di nuovo.
    aren s| ...Tu.
    maschera n| Sorridi. Ci guardano in trecento.
    @valzer aren maschera 14 12.9 ; wait 1800`); const q = await C.duel('valzer'); set('valzer', q === 'win'); await C.fade(0, 300);
  await D(C, q === 'win' ? `maschera f| Hai seguito ogni passo.\naren n| Mi hai insegnato tu a guardare i piedi.\nmaschera n| No. Io ti ho insegnato la spada. Ballare lo sapevi già.` : `maschera n| Il sinistro. Sempre il sinistro.\naren a| Non sono venuto a prendere lezioni.\nmaschera t| No. Lo so. Però balli ancora come una volta. Malissimo.`);
  await D(C, `aren n| Perché sei qui?
    maschera n| Per lo stesso motivo tuo. Aspettare che si faccia vedere. La differenza è che io so cosa succede quando si fa vedere.
    maschera d| Ascoltami bene. Ai dodici rintocchi, non guardare gli specchi. Tieni qualcuno per mano. Qualcuno di cui sei sicuro. E ripeti i nomi.
    aren s| Quali nomi?
    maschera t| Tutti quelli che ti vengono in mente. Quelli che non ti vengono in mente sono già il problema.
    @fermi aren maschera
    | La musica finisce. Lei gli sistema la sciarpa con due gesti precisi. Ha le mani fredde.
    maschera n| Va' a ballare con lei. Ti sta guardando da tre minuti e non sa dove mettere le mani.`);
  await C.vanish('maschera'); await C.walk('ione', 15.2, 13.1, 60); C.fermi('aren', 'ione'); await D(C, `| Ione ha un vestito che Amalia ha giurato di non rivolere indietro. Conta sottovoce.
    ione n| Uno, due, tre. Ci siamo. Questo è il pezzo in cui mi pesti il piede.
    @valzer aren ione 14 12.9
    | Uno, due, tre. Uno, due, tre. Il lampadario gira, o girano loro.
    ${S.flags.ioneInverno === 0 || S.flags.prova3 === 0 ? 'ione r| Niente! Niente piede!' : 'ione s| ...Non l\'hai pestato.'}
    ione f| Aren, da qui in poi non so niente. Non so che faccia farai. È bellissimo. Fai una faccia.
    @fermi aren ione
    | Lui la fa. Lei ride così forte che una duchessa si volta.`); set('ballo'); C.obj('Aspetta la mezzanotte. Qualcuno ha chiesto di Saya, nella galleria nord'); C.save();
}
// ---------------------------------------------------------------- 12. Il maestro di Saya
async function maestro(C) {
  await palco(C, 'maestro'); C.music('lama');
  await D(C, `| La galleria nord. Gli specchi, qui, sono coperti con dei teli. Un vecchio spazza il pavimento, avanti e indietro. Ha spazzato già. Non c'è polvere. Non ci sono impronte.
    saya s| Maestro.
    | Il vecchio posa la scopa, prende la spada appoggiata al muro e si mette davanti alla porta.
    jun n| Di qui non si passa. Mi dispiace. Non so perché, ma è importante.
    saya n| Maestro Jun. Sono Saya Kiri. Ho finito il mio riso. Il suo l'ho tenuto in caldo il più possibile.
    jun n| Mi scusi. Ci conosciamo?
    | Saya non risponde. Si inchina, e resta giù molto più a lungo del necessario.
    aren t| Saya...
    saya c| Tutto bene. Mi aveva insegnato anche questo. Solo che non mi aveva detto cos'era.`);
  C.heal(); await ancora(C, 'maestro', `jun n| Si rialzi, prego. Ha una guardia molto bella. Chi gliel'ha insegnata?\nsaya t| ...Ancora. Per favore.`);
  await D(C, `| L'ultimo colpo è di Saya, ed è un colpo semplice. Il primo che si impara. La spada del vecchio scivola lontano sul marmo.
    jun s| Quella mossa.
    jun n| La insegnavo a una bambina. La sbagliava sempre. Metteva giù il tallone. Le dicevo...
    saya t| «La terra non scappa. Non c'è bisogno di pestarla.»
    | Il vecchio la guarda. Dietro i suoi occhi qualcosa cerca, cerca, come chi fruga in una casa svuotata dai ladri.
    jun t| Mi dispiace. So che dovrei. So che lei è... mi dispiace tanto.`);
  await D(C, `| Dalla manica gli scivola una striscia di carta, piegata e ripiegata fino a consumarsi. Una lista di nomi, scritta da una mano sempre più incerta. Uno per volta, i nomi sono tirati via con una riga.
    | L'ultimo non è cancellato. È ripassato tante volte da aver bucato la carta.
    | «Saya. Saya. Saya.»
    nives t| Sapeva che stava dimenticando. Ha provato a tenerne almeno uno.
    jun n| È il suo? È un bel nome. L'ho letto ogni mattina. Non sapevo più di chi fosse, ma mi faceva alzare.`);
  const r = await C.choose('Saya tiene la lista con tutte e due le mani.', ['«Chi gli ha fatto questo la pagherà.»', '«Lui ha insegnato a te. Adesso tocca a te.»']); set('junScelta', r);
  await D(C, r === 0 ? `saya n| Lei è arrabbiato al posto mio. È gentile.\nsaya d| Ma prima mi serve una scodella di riso.` : `@passo saya jun 1.5\n@pose saya sit\n| Saya resta immobile. Poi, lentamente, si siede sul pavimento di fronte al vecchio, con la schiena dritta.\nsaya n| Buonasera. Mi chiamo Saya. Domani mattina le insegno a stare in piedi. È facile. La terra non scappa.\njun f| Mi piace. L'ha inventata lei?\nsaya t| No. Me l'ha detta una persona bravissima.`);
  await D(C, `jun n| Signorina Saya. L'uomo che mi ha messo qui... dietro questa porta tiene uno specchio. Uno solo. Tutti gli altri mostrano qualcosa. Quello no.
    jun c| Mi ha detto: «Quello è per quando avrò finito.»
    | Dietro la porta, in una stanza vuota, c'è una cornice alta due volte un uomo. Dentro, niente. Neanche la stanza. Sul bordo, incise a mano, ci sono delle tacche a gruppi di nove.
    aren s| Le ho già viste. Sul medaglione di Celeste.
    @pose saya -
    | Undici rintocchi e mezzo. Manca poco.`); set('jun'); C.give('listaJ'); C.obj('È quasi mezzanotte: torna nel salone degli specchi'); C.save();
}
// ---------------------------------------------------------------- 13. Mezzanotte
async function mezzanotte(C) {
  await palco(C, 'mezzanotte'); C.music('consiglio');
  await D(C, `ciambellano n| Le Loro Eccellenze, per la firma!
    | Il tribuno Sarn da nord. Livia Corsaro da sud. Un tavolo, una penna, un foglio. Amalia, con la corona vera, che adesso sembra di cartone.
    ottavia d| Un momento. Prima della firma. Dove sono i vostri consiglieri?
    tribuno n| Il mio? È qui dietro.
    banchiera n| Anche il mio.
    | Due figure incappucciate escono dall'ombra. Una da nord. Una da sud.
    | Ottavia non dice niente. È una cosa terribile da vedere.
    ottavia t| ...Due.
    ottavia c| Sono due. Ho... ho avuto torto.`);
  await D(C, `| Sarn alza la penna. Livia tende la mano per prendere la sua. Ottavia guarda il pavimento.
    | Aren invece guarda i piedi. Glielo hanno insegnato.
    aren n| Ottavia.
    ottavia c| Non adesso.
    aren d| Ottavia. Il consigliere di sinistra ha fatto un passo col sinistro.
    ottavia n| E allora?
    aren d| E quello di destra col destro. Nello stesso momento.
    | Ottavia alza la testa. Molto piano, si toglie gli occhiali, li pulisce, li rimette.
    ottavia s| Signor consigliere. Alzi una mano, per cortesia.
    | Le due figure alzano una mano. La stessa altezza. Lo stesso istante. Una la destra, l'altra la sinistra.
    banchiera s| ...Uno specchio.
    ottavia d| Non sono due uomini. È uno solo, e il suo riflesso. In questa stanza, uno di voi ha preso ordini per anni da un'immagine.`);
  await C.emote('aren', '!'); C.vanish('riflesso3'); await D(C, `| Il riflesso smette di fingere. Abbassa la mano, un secondo dopo l'altro. Poi si scioglie, come fiato su un vetro.
`); const u = C.W.get('campanaro'); if (u) u.look = 'campanaro'; await D(C, `| L'uomo che resta si toglie il cappuccio. Sotto c'è una maschera bianca. Aren la conosce da sempre.
    aren s| Tu. La torre.
    campanaro c| Novantanove volte ho provato a fargli fare la pace. Con le buone. Con le lettere, con i matrimoni, con il grano. Firmano. Firmano sempre.
    campanaro c| Poi in primavera ricominciano.
    tribuno a| Guardie!
    ${dentro('selene') ? 'selene d| Consigliere, siete in arresto per l\'omicidio di Sua Maestà!\n    campanaro c| No. Quello no. Aveva freddo. Gli ho tenuto la mano.' : 'nives a| L\'Imperatore! Che cosa gli ha fatto?\n    campanaro c| Niente. Aveva freddo. Gli ho tenuto la mano.'}
    campanaro c| Aren. Hai portato tutti. Li hai tenuti tutti insieme fino a qui. Io non ci riuscivo mai.
    | Lo dice piano. Se non fosse assurdo, sembrerebbe orgoglioso.
    ione t| Basta. Ti prego. Ho ballato, stasera. Fammelo tenere.
    campanaro c| ...Hai ballato?
    | La maschera resta voltata verso di lei. Un respiro. Due.
    campanaro c| Non avevi mai ballato.`);
  C.sfx('bell'); C.post('wave', 1.6); await C.wait(900); await D(C, `| Il primo rintocco spegne le candele. Tutte.
    maschera a| AREN! GLI SPECCHI!`); await specchi(C);
}
async function specchi(C) {
  await palco(C, 'specchi'); C.music('sogno');
  await D(C, `| Cento specchi si accendono da soli. In ognuno c'è questa stanza, e in ognuno qualcuno balla. Ma le uniformi sono diverse. Le facce no.
    @sfx bell
    | Il secondo rintocco. Il terzo. La gente si cerca nei vetri e trova qualcun altro.
    aren d| Prendetevi per mano! Tutti! Non guardate!
    | Mani che si trovano nel buio. Nives. Brando. Teo e il ferro freddo di Latta. Saya, con il vecchio. Milo tende la sua.
    milo n| Mela! Mela, la mano!
    mela n| ...
    milo a| Mela! Dammi la mano!`);
  await D(C, `| E Aren, che non doveva guardare, guarda.
    | Nello specchio c'è Milo, con il braccio teso. Accanto a lui non c'è nessuno. In nessuno dei cento specchi. Non c'è mai stato nessuno.
    | Il trapezio. Per un istante niente che lo tenga. La scodella piena. Il lupo sdraiato. «Correzione», aveva detto Latta.
    latta t| PERSONE IN QUESTA FILA: UNA DI MENO DI QUELLE CHE CREDETE. NON VOLEVO DIRLO. NON VOLEVO DIRLO PIÙ.
    milo s| Cosa... cosa sta dicendo? Mela, digli che...
    | Lei sorride. È lo stesso sorriso di sempre, quello degli inchini. Solo che attraverso si vedono le candele spente.
    mela f| Milo. Quanti anni avevi, quando siamo caduti nel pozzo?
    milo n| Sei. Siamo caduti tutti e due. C'era una pietra che faceva luce. Io l'ho presa, e...
    mela n| E poi c'ero io.
    | Il ragazzo si porta una mano al collo. Sotto la camicia c'è un cordino, e al cordino un'ecolite grande come una nocciola.`);
  await D(C, `milo t| No. No, tu sei nata dopo di me. Hai aspettato gli applausi.
    mela t| Me lo hai raccontato tu. Mi piaceva tanto. L'ho imparato.
    mela n| Io mi ricordo un altro carro, Milo. Un altro tendone. Avevo un fratello identico a te. Una sera la corda si è rotta, e lui ha allungato la mano. Non è arrivato in tempo. Per un pelo.
    mela f| Poi ho aperto gli occhi in fondo a un pozzo, e c'eri tu, piccolo così, che piangevi. E ho pensato: ah. Questa volta arrivo io.
    milo t| Tu lo sapevi. Da quando lo sapevi?
    mela n| Da quando avevamo sette anni. Tu crescevi. E io, ogni compleanno, dovevo ricordarmi di farlo anch'io.`);
  const r = await C.choose('Il settimo rintocco. L\'ottavo. Mela comincia a svanire. Milo guarda Aren, come se lui sapesse cosa fare.', ['«Per me c\'era. C\'è. Dalle la mano lo stesso.»', '«Dille il suo nome. Fortissimo.»', 'Tendere la mano a Mela']); set('melaScelta', r);
  await D(C, [`| Milo tende la mano. Non stringe niente. Non l'ha mai stretta. In dieci anni non se n'era mai accorto, o l'aveva sempre saputo.\nmilo d| Ti tengo.\nmela t| Non mi tieni.\nmilo d| Zitta. È un trucco. Se si vede non è un trucco.`, `milo a| MELA! MELA SERAFINI! NATA PER SECONDA! ALLERGICA ALLE NOCI!\nmela s| Non sono allergica alle...\nmilo a| NON LO SAI! NON LE HAI MAI ASSAGGIATE!\n| Nel buio, da qualche parte, qualcuno ripete quel nome. Poi un altro. Poi tutta la fila. Mela. Mela. Mela.`, `| La mano di Aren attraversa l'aria. Il segno sul dorso si accende, e per un istante, uno solo, sotto le dita c'è qualcosa. Freddo, leggero, vero.\nmela s| ...Oh.\n| Lei guarda la propria mano nella sua. Nessuno l'aveva mai toccata.\nmela t| È così, allora. È calda.\nione s| Aren. Come hai fatto?\naren s| Non lo so.`][r]);
  C.sfx('bell'); C.shake(1.2); await D(C, `@sfx vetro\n| Al dodicesimo rintocco gli specchi si rompono tutti insieme. Tranne uno.
    | Dai vetri caduti si alza qualcosa. Una crinolina di schegge, un viso di porcellana, dodici braccia che tendono dodici mani. L'orchestra non suona più. La musica sì.
    amalia s| La Cerimoniera. Era sulla scatola dell'orologio, in biblioteca! Era un disegno!
    latta a| FUNZIONE: FAR BALLARE FINCHÉ NON RESTA NESSUNO.
    ottavia d| Volta la gonna prima di colpire! Seguite il tempo! E fuori dalle caselle rosse al terzo passo!
    mela d| Milo. Guarda la sbarra, non il pubblico.
    milo d| ...Insieme?
    mela f| Insieme.`); if (!S.party.includes('milo')) { if (S.party.length >= 4) S.party.pop(); S.party.push('milo'); C.W.followers(); } POSTI3.bonus(C); C.heal(); await C.battle('cerimoniera'); C.post('wave', 0); set('specchi'); await oblio(C);
}
// ---------------------------------------------------------------- 14. Quello che resta
async function oblio(C) {
  await palco(C, 'oblio'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| Pezzi di specchio dappertutto. Non riflettono più niente. Solo il soffitto, com'è giusto.
    @cam 8.6 14.4 1200
    | Mela è seduta su una cassa, un po' trasparente ai bordi. La pietra al collo di Milo ha una crepa.
    milo t| Quanto dura?
    mela n| Non lo so. Quanto dura il resto della gente?
    milo n| ...Mi sei debitrice di dieci anni di compleanni finti.
    mela f| Erano belli, però.
    nives t| Io so curare ossa, febbri e idiozia. Per questo non ho niente. Però so stare di guardia. Stanotte il primo turno è mio.`);
  C.obj('Raggiungi il tavolo della firma, al centro del salone');
}
// Fra una parte e l'altra si cammina nel salone e si salva: qui la firma, poi la terrazza
async function firma(C) {
  await palco(C, 'firma'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `| Al centro della sala Sarn e Livia si guardano intorno, come gente svegliata nel letto sbagliato.
    ottavia d| Tribuno. Signora. Lo avete visto tutti e due. Un uomo solo. Il grano, i cannoni, il valico: era lui. Adesso lo sapete.
    tribuno n| Lui chi?
    | Ottavia sorride. Poi smette.
    ottavia n| Il consigliere.
    banchiera n| Quale consigliere, cara? Io decido da sola da trent'anni.
    tribuno n| A Kharsa non c'è mai stato nessun consigliere. Lo saprei.
    | Non stanno mentendo. Ottavia li osserva a lungo, uno e poi l'altra. Conosce le facce di chi mente.
    ottavia c| Ce l'avevo. Era lì. L'avevo dimostrato davanti a trecento persone.
    fosco n| Signora Rell. Io l'ho visto.
    brando n| Anch'io.
    saya n| Anch'io. Ha una maschera bianca. Cammina senza impronte.
    ottavia t| ...Dodici rintocchi. Trecento persone. E ce ne ricordiamo in una dozzina.
    ione c| Quelli che si tenevano per mano.`);
  await D(C, `| Il foglio è ancora sul tavolo. La penna è per terra.
    banchiera n| Perché siamo qui, tribuno?
    tribuno n| Per una tregua. Credo. C'è scritto.
    amalia n| Signori. Permettete.
    | Si toglie la corona e la posa sul foglio, a tenerlo fermo, come un fermacarte.`);
  await D(C, `amalia d| Per ventidue anni mi avete dato la battuta: «Firmate, sorridete, uscite a destra.» Stasera la cambio.
    ${['amalia d| Io firmo. Ma il sigillo lo metto il primo giorno di primavera, davanti a tutti e due. Se uno di voi si muove prima, la firma è carta. Fino ad allora siete ospiti l\'uno dell\'altra.', 'amalia d| Non parlo da principessa: quella è una parte, e la recito male. Parlo da una che ha fatto trentuno repliche e sa quando un pubblico è stanco. Siete stanchi. Si vede dalle spalle. Firmate.', 'amalia d| Mi hanno chiesto cosa volevo dire davvero. Ci ho pensato tre giorni. È una parola sola: «Basta.» La dico con la corona in mano, così non potete ridere.'][S.flags.amaliaScelta ?? 0]}
    | Nessuno ride. Livia Corsaro guarda la principessa inutile come si guarda un conto che finalmente torna.
    banchiera n| Fino a primavera.
    tribuno n| Fino a primavera.
    | Firmano. Nessuno dei due saprà mai spiegare bene perché.`);
  const r = await C.choose('Sarn e Livia stanno per andarsene, ognuno dalla sua parte. Solo voi sapete cosa è successo.', ['Dire tutta la verità al tribuno Sarn', 'Dire tutta la verità a Livia Corsaro', 'Non dire niente: li proteggerà']); set('verita', ['sarn', 'livia', 'nessuno'][r]);
  await D(C, [`tribuno n| Un uomo che nessuno ricorda. Un imperatore morto da dieci settimane.\n| Non ride. Tira fuori un taccuino. Le ultime pagine sono piene della sua scrittura: «Oggi ho parlato con il consigliere.» Non le riconosce.\ntribuno t| È la mia mano. Mi avete appena rovinato il sonno, ragazzo. Grazie. Credo.`, `banchiera n| Tutti i miei registri hanno una firma che non so leggere. Pensavo di invecchiare.\nbanchiera n| Se mento a me stessa da anni, è l'affare peggiore che io abbia mai fatto. Detesto gli affari peggiori.\nbanchiera d| Avrete del grano, alla Rocca. Non è un regalo. È un acconto.`, `| Li guardano andare via. Il tribuno si ferma sulla porta, come chi ha dimenticato qualcosa. Poi scuote la testa.\nottavia t| È la prima volta che so una cosa e non la dico.\naren n| Com'è?\nottavia n| Pesante. Lei come faceva?\n| Nessuno chiede chi sia «lei».`][r]); if (r === 1) C.gold(1200);
  set('firma3'); C.obj('Esci sulla terrazza: qualcuno ha lasciato la porta aperta');
}
async function ninna(C) {
  await palco(C, 'ninna'); await D(C, `| Sulla terrazza c'è la donna in blu. La maschera è in due pezzi, sul parapetto. Un taglio lungo le attraversa la spalla.
    nives n| Si sieda.
    ilaria n| Non serve.
    nives a| Ho detto: si sieda. Io la odio. Ma quella scheggia era per lui. L'ho vista mettersi in mezzo. Quindi si siede.
    @pose ilaria sit
    | Ilaria si siede. Nives lavora senza dolcezza e senza sbagliare un punto.
    aren n| Tu te lo ricordi. L'uomo con la maschera.
    ilaria n| Io mi ricordo tutto. È il mio problema.
    aren n| Quando mi spieghi?
    ilaria t| Quando non cambierà quello che pensi di me. Quindi facciamo presto: mai.`);
  await D(C, `| Dentro, qualcuno sta spazzando i vetri. Il lago è nero e fermo.
    | Ilaria chiude gli occhi. Forse per il dolore. E, senza accorgersene, comincia a canticchiare. Tre note che salgono, due che scendono. Una ninna nanna.
    | Ione, che stava per rientrare, si ferma sulla porta.
    ione n| ...Così no. L'ultima scende.
    | E canta l'ultima nota.
    ilaria s| ...
    ione n| Dove l'hai imparata?
    | La capitana di Forte Falco, che ha affrontato due eserciti senza abbassare lo sguardo, non riesce a guardare una ragazza in vestito da ballo.
    ilaria t| Me la cantava mia madre.
    ione f| È bella. È strano, però.
    ione n| L'ho inventata io. L'altra notte, sulla nave. Non l'ho ancora fatta sentire a nessuno.`);
  C.music(null); await C.wait(1200); await D(C, `@pose ilaria -
    | Ilaria si alza. Prende la maschera rotta. Il suo viso è quello di chi ha appena lasciato cadere una cosa portata in braccio per tutta la vita.
    aren s| Capitana?
    ilaria c| Stringi la sciarpa, Aren.
    | Una barca, un remo, il buio. Quando Aren si volta, Ione sta ancora fissando il punto dove c'era la capitana. Canticchia piano, come per controllare qualcosa.`); await C.fade(1, 1200); await finale3(C);
}
async function finale3(C) {
  await palco(C, 'finale3'); C.heal(); C.music('legame'); await C.fade(0, 1200);
  await G(C, `| La Rocca. Neve sulle tende, fumo buono, qualcuno che ride.
    bimba r| Siete tornati! C'è un signore nuovo che non si ricorda niente! Gli ho insegnato io a giocare a mosca cieca! Vince sempre!
    jun f| La signorina Lina è un'ottima maestra.
    saya f| È vero. Anche a me ha corretto il tallone.
    fosco n| Signorino Milo. Signorina Mela.
    | Fosco posa due scodelle. Una piena. L'altra con dentro solo un rametto di rosmarino, e il vapore.
    fosco n| Mi sono informato. Il profumo, forse, arriva.
    mela t| ...
    mela f| Sì. Arriva.`);
  await D(C, `| Davanti alla stele. Nuove righe accese. Aren le legge a voce alta, perché così gli hanno insegnato. I nomi si dicono.
    aren n| ${Object.keys(S.roster).filter(k => ['dragan', 'saya', 'selene', 'amalia', 'milo'].includes(k)).map(k => ({ dragan: 'Dragan', saya: 'Saya', selene: 'Selene', amalia: 'Amalia', milo: 'Milo e Mela' })[k]).join('. ')}.
    milo s| C'è anche lei. C'è scritto anche lei! Mela, guarda! Ci sei sul sasso!
    mela n| «Milo e Mela.» Per seconda.
    milo r| Hai aspettato gli applausi.
    @sfx applausi
    | Alla Rocca, in una sera di neve, un sacco di gente applaude una stele.`);
  await C.fade(1, 1000); C.music('sogno'); await palco(C, 'cornice'); C.post('wave', .3); await C.fade(0, 1200);
  await D(C, `| Il palazzo, vuoto. Un uomo in ginocchio raccoglie i vetri, uno alla volta, e li rimette nelle cornici. Lo fa bene. Lo ha già fatto.
    campanaro c| Novantasette. Novantotto. Novantanove.
    | Resta la cornice nella stanza a nord. Quella che non mostra niente. L'uomo ci si ferma davanti a lungo.
    | Poi, piano, come chi prova un passo dimenticato, mette avanti un piede. Uno, due, tre. Le braccia intorno a qualcuno che non c'è.
    campanaro c| Ha ballato.
    | Nella cornice vuota, per un istante, qualcosa si muove.`); C.sfx('bell'); await C.fade(1, 1400); C.post('wave', 0); await C.card('Fine del capitolo 3', 'Capitolo 4 · Ricordi di vetro', 4600); set('fine3'); C.save();
}
// ---------------------------------------------------------------- Ordine delle scene. need: fatto richiesto; fatto: quello che la scena lascia
export const SCENE3 = [
  { id: 'tenda', run: tenda, need: 'fine2' }, { id: 'inverno', run: inverno, need: 'fine2', fatto: 'cap3' }, { id: 'malanotte', run: malanotte, need: 'cap3', fatto: 'dragan' }, { id: 'volo', run: volo, need: 'dragan', fatto: 'volo' },
  { id: 'vostrad', run: vostrad, need: 'volo', fatto: 'saya' }, { id: 'selene', run: selene, need: 'saya', fatto: 'selene' }, { id: 'trono', run: trono, need: 'selene', fatto: 'trono' },
  { id: 'altariva', run: altariva, need: 'trono', fatto: 'amalia' }, { id: 'circo', run: circo, need: 'amalia', fatto: 'milo' }, { id: 'piano', run: consiglio3, need: 'milo', fatto: 'piano3' },
  { id: 'ballo', run: ballo, need: 'piano3', fatto: 'ballo' }, { id: 'maestro', run: maestro, need: 'ballo', fatto: 'jun' }, { id: 'mezzanotte', run: mezzanotte, need: 'jun', fatto: 'specchi' },
  { id: 'firma', run: firma, need: 'specchi', fatto: 'firma3' }, { id: 'ninna', run: ninna, need: 'firma3', fatto: 'fine3' },
];
// ---------------------------------------------------------------- Chi si incontra in giro. Le posizioni le daranno le mappe.
// Nel salone, dopo mezzanotte: prima della firma e dopo
export const DOPO3 = {
  prima: {
    ottavia: [12.2, 15.6, 'down', `ottavia n| Li ho visti tutti e due. L'uomo e lo specchio. Adesso mi manca solo la parte facile: farmi dare ragione.`], nives: [7.5, 16.6, 'right', `nives n| Dodici tagli, due svenuti e un nobile che ha litigato con il proprio ritratto. Vai. Qui ci penso io.`], amalia: [18.6, 13.6, 'left', `amalia c| Ho portato corone per ventidue anni. È la prima volta che una mi pesa.`],
    fosco: [21, 14.6, 'left', `fosco n| In cucina era rimasto del brodo. Lo sto scaldando. Nessuno firma niente di buono a stomaco vuoto.`], brando: [21.4, 11.4, 'left', `brando n| Ho tenuto per mano un marchese. Piangeva. Anch'io, un po'. Resta fra noi e il marchese.`], saya: [9.4, 12, 'down', `saya n| Ho guardato tutto il pavimento. Neanche un'impronta. È andato via com'era venuto.`],
    ione: [18.4, 17.4, 'up', `ione t| Ho ancora la mano calda. Quella con cui tenevo la fila.`], dragan: [6.4, 12.6, 'right', `dragan n| Cento specchi. Fanno settecento anni di sfortuna. Con i miei, siamo quasi a mille.`], selene: [19.4, 9.4, 'down', `selene n| Le guardie delle due parti si stanno prestando le coperte. Non ho dato nessun ordine. Non intendo darne.`],
  },
  dopo: {
    ottavia: [12.2, 15.6, 'down', `ottavia t| Una dozzina. Ho contato due volte chi si ricorda. Poi ho contato anche me, per sicurezza.`], amalia: [15.8, 14.6, 'down', `amalia f| Ho cambiato la battuta e nessuno ha fischiato. A teatro si chiama trionfo.`], fosco: [21, 14.6, 'left', `fosco n| Il brodo è finito. Il marchese ha chiesto la ricetta. Gliel'ho data quasi giusta.`],
    brando: [17.4, 17.4, 'down', `brando n| C'è corrente. Qualcuno ha lasciato aperta la porta della terrazza.`], saya: [10.4, 18.2, 'down', `saya n| Due gocce di sangue, verso la terrazza. Chi le ha perse camminava piano.`], dragan: [6.4, 12.6, 'right', `dragan n| Ho provato a raccontarlo a un valletto. Mi ha detto: «Bella storia, capitano.» È la prima volta che mi dispiace.`],
    selene: [19.4, 9.4, 'down', `selene t| Ho scritto tutto. Data, ora, testimoni. Se domani lo dimentico, almeno riconoscerò la calligrafia.`],
  },
};
export const GENTE3 = {
  vostrad: {
    vedova: turns('vedova3', `vedova n| Tre ore di fila. Ho fatto amicizia con quella davanti. Se finisce prima il calore, almeno ho lei.`, `vedova n| La mia bambina dice che la pietra di stasera ride. Le ho detto di non ascoltarla troppo.`),
    fuochista: turns('fuoch3', `fuochista n| Sette ciminiere. Ogni volta che ne spengo una, suono la campanella. È usanza. Sto finendo la campanella.`, `fuochista t| Mio nonno scavava ecoliti a cento metri. Mio padre a trecento. Io a novecento non ho trovato niente. Dove finisce la roba, quando la bruci?`),
    imperiale: turns('ruben3', `imperiale n| Ero alla Terza Lancia. Tutti dicono che il tenente ci ha traditi. A me ha dato i suoi guanti, prima di Ponteluce. Fa freddo, qui, per un traditore senza guanti.`, `imperiale f| Se lo vedete, ditegli che Ruben sta bene. Lui capirà. Ruben sono io.`),
    vecchioV: turns('vecchioK', `vecchioV n| Quando finisce la guerra? Giovanotto, a Vostrad è una domanda da bambini. Gli adulti chiedono: quando finisce questa.`, `vecchioV n| Hanno tolto il ritratto del giovane Vohl. Di notte qualcuno ha disegnato lo stesso naso sul muro, col gesso.`),
  },
  altariva: {
    dama: turns('elvira3', `dama f| Caro! Quello della zuppa! Mio marito ha finalmente un'opinione. È sbagliata, ma siamo tutti molto fieri.`, `dama n| Al ballo mi metto il vaso in testa. Se chiedono, è moda di Kharsa.`),
    gondoliere: turns('nane3', `gondoliere n| Mio cugino rema ad Altariva. Anzi, mio cugino sono io. È una questione di tasse.`, `gondoliere r| Oé! Quale barca ha fatto il viaggio migliore? Questa volta la risposta è cambiata!`),
    impresario: turns('bast3', `impresario n| La mia prima attrice se n'è andata con sei spadaccini. In trent'anni di teatro, è il motivo più dignitoso.`, `impresario n| Il critico ha scritto: «Finalmente un finale credibile.» Quella sera il palco era vuoto.`),
    mercenario: turns('sold3', `mercenario n| Ero al valico. Non so con chi ce l'avessi. Mi hanno dato una giubba verde e ho gridato quello che gridavano gli altri.`, `mercenario n| La tregua? Mia madre ha già rimesso il mio piatto a tavola. Speriamo non porti sfortuna.`),
    strilloA: turns('strillo3', `strilloA n| Notizie fresche! La principessa è scomparsa! La principessa recita! La principessa è inutile! Un soldo l'una, tre per due!`, `strilloA n| Una signora vestita di blu mi ha dato una moneta d'oro per non dire che l'ho vista. Ops.`),
  },
  rocca: {
    sergente: turns('holt3', `sergente n| Una nave volante. Ho chiesto un turno di guardia sul tetto e il capitano mi ha risposto con una canzone. La canzone aveva undici strofe. Nessuna per bambini.`, `sergente n| Quando scrivi il nome di uno sul registro, Solvane, diventa tuo. È per questo che ho comprato un registro più grosso.`),
    bimba: turns('lina3', `bimba n| Ho chiesto a Mela di fare girotondo. Ha detto che le fanno male le mani. Sempre, le fanno male.`, `bimba n| Ho fatto una lanterna per lei. Così se si spegne un po' si vede lo stesso.`),
    bimbo: turns('pico3', `bimbo r| Il capitano Dragan dice che ha perso l'occhio contro un'aquila! E contro un duca! E a carte!\nbimbo n| Io credo a quella delle carte.`, `bimbo n| Da grande voglio fare il capitano. Quello che non scende.`),
    fabbro: turns('mina4', `fabbro n| Goran ha raddrizzato una nave guardandola male. Io ci ho messo i chiodi. Quarantamila. Se cade, non sono stati i chiodi.`, `fabbro n| La signorina dell'est mi ha portato la spada da affilare. Era già affilata. Voleva solo compagnia. Non sa come si chiede.`),
    oste: turns('oste3', `oste f| Alla locanda abbiamo finalmente il tetto! È una vela. Quando c'è vento la clientela si sposta un po' a sinistra.`, `oste n| Quell'Amalia lava i piatti benissimo. Male, cioè. Ma con un'espressione!`),
  },
};
