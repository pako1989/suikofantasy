// Il mondo dopo, capitolo 5: dialoghi e posti da assegnare. ATTENZIONE: è la fine del seguito della storia principale.
// Aren disegna la mappa, e quello che disegna resta: sei posti vuoti nella piana, sei popoli da sistemare. V() è il finale «Venti fili».
import { ultima } from './cuore2.js';
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { visti, scrivi } from './finali.js';
import { chiudi, storia } from './storie.js';

export const PALCHI24 = {};
const palco = (C, id) => PALCHI24[id](C);
export const NOMI24 = { brandoAp: 'L\'altro Brando', nivesAp: 'L\'altra Nives', lattaAp: 'L\'altro Latta', fornaioAp: 'Bastiano', pescaAp: 'Nerina', montAp: 'Ulrico', vegliaAp: 'Ascanio', maestraAp: 'La maestra Delia', gomitoloAp: 'Nonna Assunta' };
export const V = () => S.flags.mondo === 'venti';
const prima = () => visti().seguito || {};

// ================================================================ I sei posti e i sei popoli
export const LUOGHI = { riva: 'la riva del fiume', colle: 'il colle', bosco: 'il limite del bosco', campana: 'il prato della campana', frutteto: 'il frutteto', strada: 'l\'incrocio delle strade' };
export const NOMIP = { fornaioAp: 'I fornai', pescaAp: 'Quelli delle palafitte', montAp: 'I montanari', vegliaAp: 'La compagnia di guardia', maestraAp: 'La scuola', gomitoloAp: 'I parenti del gomitolo' };
export const GIUSTO = { fornaioAp: 'bosco', pescaAp: 'riva', montAp: 'colle', vegliaAp: 'frutteto', maestraAp: 'campana', gomitoloAp: 'strada' };
export const ORDINE = Object.keys(GIUSTO);
export const POPOLI = {
  fornaioAp: { chiede: `fornaioAp n| Duemila persone, e tutte vogliono il pane. Ci alziamo alle tre. Cantiamo, anche. Lei dove ci mette?
      aren n| Che cosa vi serve?
      fornaioAp n| Un forno. L'abbiamo portato: è piegato qui, in tasca. Ma un forno mangia. Mangia *legna*, tutto il giorno. Da noi si andava a prenderla a due ore di mulo. Due ore! Il pane si offendeva.`,
    bene: `fornaioAp r| La legna fuori dalla porta! Senta che profumo! E se alle tre cantiamo, si lamentano i gufi.`, male: { riva: `fornaioAp t| Bello, il fiume. Ma la legna qui arriva bagnata, e il pane sa di trota.`, colle: `fornaioAp t| Bella vista. La legna sta in fondo, però. In salita. Il mulo ha già detto di no.`, campana: `fornaioAp t| La campana mi fa sgonfiare i lievitati. E per fare un fuoco mi tocca attraversare il paese.`, frutteto: `fornaioAp t| Mi vuole far bruciare i meli? Ho i ragazzi che piangono, con l'ascia in mano.`, strada: `fornaioAp t| Si vende bene, qui. Ma la legna? Devo bruciare il cartello?` } },
  pescaAp: { chiede: `pescaAp n| Noi stavamo sull'acqua. Case coi piedi lunghi. Ieri notte ho dormito sulla terra per la prima volta.
      aren n| E com'è?
      pescaAp t| Zitta. È troppo *zitta*. Mia figlia si è svegliata tre volte. Credeva che il mondo si fosse fermato di nuovo.`,
    bene: `pescaAp f| Sente? Fa ciac, ciac, sotto il pavimento. Mia figlia dorme già. Dorme da un'ora.`, male: { colle: `pescaAp t| Da quassù il fiume si vede. Ma non si *sente*. È come guardare uno che parla dietro un vetro.`, bosco: `pescaAp t| Le foglie fanno quasi lo stesso rumore. Quasi. È il quasi che tiene svegli.`, campana: `pescaAp t| Una campana che suona e poi smette. Ogni volta che smette, ci tiriamo su tutti a sedere.`, frutteto: `pescaAp t| Le mele, quando cadono, fanno tonf. Io ho bisogno di ciac.`, strada: `pescaAp t| Ruote e zoccoli. Ho provato a chiudere gli occhi e fare finta. Non viene.` } },
  montAp: { chiede: `montAp n| Io non mi lamento.
      aren n| Però?
      montAp n| Però il *cielo* è storto. Sta tutto in alto, e noi in basso. Da noi si apriva la porta e le nuvole erano lì, da spostare con la scopa. Qui uno si affaccia, e vede un altro che si affaccia.`,
    bene: `montAp f| Si vede tutto. Si vede perfino chi arriva, e si fa in tempo a mettere su il caffè. ...Non mi lamento.`, male: { riva: `montAp a| Mi è entrato un *pesce* in uno scarpone. Non mi lamento. Lo segnalo.`, bosco: `montAp n| Alberi. Davanti, dietro, di lato. Non vedo a un passo. Non mi lamento, ma ho salutato un tronco.`, campana: `montAp n| La campana sta più in alto di me. Non mi lamento. Però la guardo male.`, frutteto: `montAp n| Il punto più alto è una mela. Ci sono salito. Non mi lamento.`, strada: `montAp n| Passano, e guardano dentro. Da noi per guardare dentro bisognava camminare un giorno. Uno se lo meritava.` } },
  vegliaAp: { chiede: `vegliaAp n| Quarta compagnia. Facevamo la guardia. Non mi chieda a che cosa: quando il mondo è finito, noi eravamo girati dall'altra parte.
      aren n| Volete un posto di vedetta?
      vegliaAp t| No. Per carità, no. Niente posti da cui si vede arrivare qualcosa. Un ragazzo dei miei, ieri, ha piantato un nocciolo di pesca. È rimasto a guardarlo tutto il pomeriggio. Nessuno gli aveva dato l'ordine.`,
    bene: `vegliaAp f| Abbiamo fatto i turni. Di annaffiatura. ...Il ragazzo ha chiesto quanto ci mette, un melo. Gli hanno detto sette anni. Ha detto: «Bene».`, male: { riva: `vegliaAp t| Acqua. L'acqua si *sorveglia*. Stanotte ne avevo sei in piedi, a guardare un'anatra.`, colle: `vegliaAp t| Da qui si vede lontano. Dopo un'ora erano già tutti sul bordo, con la mano sugli occhi. Non ci riesco a farli smettere.`, bosco: `vegliaAp t| Un ramo che si spezza, e siamo a terra in duecento. Ci porti dove le cose crescono e basta.`, campana: `vegliaAp t| Al primo rintocco si sono messi in fila. In mutande. Non è vita.`, strada: `vegliaAp t| Fermano la gente. Chiedono i documenti. A una *capra*, hanno chiesto i documenti.` } },
  maestraAp: { chiede: `maestraAp n| Trecento alunni, e nessuno è mai arrivato in orario. Non per cattiveria. Da noi non c'era modo di saperla, l'ora. Si faceva lezione a chi c'era.
      aren n| E chi non c'era?
      maestraAp n| Restava indietro di un capitolo. Alcuni sono indietro di *undici*. Se solo qualcosa li chiamasse. Forte. Tutti i giorni, alla stessa ora.`,
    bene: `maestraAp f| Alle otto in punto, trecento! Tutti! Con le orecchie rosse! Sara mi ha promesso che la suona anche per la ricreazione.`, male: { riva: `maestraAp n| Abbiamo aperto alle otto. O alle dieci. In ogni caso erano tutti a pescare.`, colle: `maestraAp n| Lassù il sole sorge prima. I primi arrivano all'alba, gli ultimi a cena. Fra gli uni e gli altri ho perso la voce.`, bosco: `maestraAp n| Si erano persi in ventidue. Li ho ritrovati tutti. Uno era diventato molto amico di un tasso.`, frutteto: `maestraAp n| L'orario adesso è «quando hanno finito le mele».`, strada: `maestraAp n| Ogni carro che passa, trecento teste alla finestra. Siamo ancora alla prima riga del dettato. Da ieri.` } },
  gomitoloAp: { chiede: `gomitoloAp n| Tieni il filo, caro. Bravo. Non tirare, che dall'altra parte c'è mio cognato.
      aren n| Siete tutti legati?
      gomitoloAp n| Milleottocento. Così non si perde nessuno. Il guaio è che ci conosciamo a memoria. Sono secoli che mi racconta la stessa storia della capra. A noi serve qualcuno di *nuovo*, caro. Gente che passa e dice buongiorno. Tanta.`,
    bene: `gomitoloAp r| Quarantadue buongiorno, da stamattina! E uno si è fermato a sentire la storia della capra! *Fino in fondo!*`, male: { riva: `gomitoloAp n| È passata un'anatra. Molto educata. Ma ha già sentito la storia della capra.`, colle: `gomitoloAp n| Bello, caro. Però fin quassù non ci viene nessuno. E mio cognato ha ricominciato.`, bosco: `gomitoloAp n| Il filo si impiglia, caro. Siamo legati anche a quattro abeti e a un cinghiale.`, campana: `gomitoloAp n| Quando suona, saltiamo tutti insieme. E il filo è uno solo. Puoi immaginare.`, frutteto: `gomitoloAp n| Tranquillo. Troppo. Mio cognato è già arrivato al punto in cui la capra entra in chiesa.` } },
};
export const dove = k => Object.entries(S.flags.lottiAp || {}).find(([, p]) => p === k)?.[0], bene = k => dove(k) === GIUSTO[k], contenti = () => ORDINE.filter(bene).length, messi = () => Object.keys(S.flags.lottiAp || {}).length;
export const metaP = () => F('notteAp') ? F('frontiAp3') ? 'Il freddo si è raccolto in mezzo alla piana. Vai al fuoco' : 'Il freddo sale da tre crepe: la riva, il bosco, il campo. Raggiungile' : messi() < 6 ? `Parla con chi è arrivato, poi scegli dove sistemarlo.\nPosti assegnati: ${messi()} su 6` : `Tutti hanno un posto. Chi non è contento si può spostare.\nQuando va bene così, parla con Brando, al pentolone`;

// Un posto vuoto (o da rifare): si sceglie chi ci va
export const lotto = q => async C => {
  const L = S.flags.lottiAp ||= {}, ora = L[q];
  if (ora) { const i = await C.choose(`${LUOGHI[q][0].toUpperCase() + LUOGHI[q].slice(1)}: ${NOMIP[ora].toLowerCase()}, ${bene(ora) ? 'contenti' : 'poco contenti'}.`, ['Lascia così', 'Cancella dalla mappa']); if (!i) return; delete L[q]; C.sfx('time'); PALCHI24.rifai(C); C.obj(metaP()); await D(C, `| Aren passa la gomma. Le case si ripiegano, educatamente, e tornano in tasca a chi le aveva portate.`); return; }
  const liberi = ORDINE.filter(k => S.met['p_' + k] && !dove(k)); if (!liberi.length) return D(C, messi() + liberi.length < 6 && ORDINE.some(k => !S.met['p_' + k]) ? `| Un posto vuoto: ${LUOGHI[q]}. Quattro paletti e uno spago.
    aren n| Prima devo sapere chi c'è. Non si disegna una casa senza chiedere a chi ci va dentro.` : `| Un posto vuoto: ${LUOGHI[q]}. Quattro paletti e uno spago.`);
  const i = await C.choose(`Che cosa disegna Aren? Qui è ${LUOGHI[q]}.`, [...liberi.map(k => NOMIP[k]), 'Niente, per ora']); if (i >= liberi.length) return;
  const k = liberi[i]; L[q] = k; C.sfx('chest'); C.flash(); C.shake(.5); PALCHI24.rifai(C); C.obj(metaP()); await D(C, F('primaCasaAp') ? `| Aren disegna. La riga non ha ancora finito di asciugarsi che le case sono lì.` : `| Aren appoggia il foglio sul ginocchio, e disegna un tetto. Un tetto solo, per prova.
    | Qualcuno, dietro di lui, si fruga in tasca. Tira fuori una cosa piegata in otto. La apre. La posa per terra.
    @wait 500
    | È una casa. Con le tende.
    aren s| Le avevate in *tasca*?
    ${k} n| Uno se la porta, la casa. È che non sapevamo dove posarla.`); set('primaCasaAp');
  await D(C, bene(k) ? POPOLI[k].bene : POPOLI[k].male[q]); if (bene(k)) C.sfx('ok');
  if (messi() >= 3 && !F('spifferiAp')) return 'spifferi';
  if (messi() === 6 && !F('seiAp')) { set('seiAp'); await D(C, contenti() === 6 ? `| Aren guarda il foglio. Da più di un anno provava a finire quella mappa, e non veniva mai. Adesso ha capito perché: mancava la gente.
    aren f| ...Torna.` : `| Il foglio è pieno. Non è una bella mappa, però. In qualche angolo la riga trema, come se le case non stessero comode.
    aren n| Si può ancora cancellare. Oppure va bene così: storto tiene lo stesso.`); }
};
export const parlaP = k => async C => { const q = dove(k); S.met['p_' + k] = 1; await D(C, q ? bene(k) ? POPOLI[k].bene : POPOLI[k].male[q] : POPOLI[k].chiede); };

// ================================================================ 1. Dodicimila
export async function inizio(C) {
  await C.card('Il mondo dopo', 'Capitolo cinque. Dodicimila posti', 4200); await palco(C, 'porta'); C.music('brina'); await C.fade(0, 1500);
  if (!visti().dopo4) await D(C, `| Sotto il fiume di Ponteluce c'era un bambino, nascosto da milleduecento anni. Si chiama Primo. Aspettava che suo fratello finisse di contare. Suo fratello è il giudice, e si chiama Secondo.
    | Mentre aspettava, Primo ha nascosto anche tutti quelli che restavano al buio quando un mondo finiva. Adesso ha gridato «tana libera tutti». E si sono svegliati.`);
  await D(C, `| Dal pilone del ponte escono persone.
    | Escono in fila, con la coperta sulle spalle, e si coprono gli occhi. Una dice «permesso». Una dice «scusi». Una, appena fuori, si siede nell'acqua bassa e si mette a ridere.
    primoTn f| Uno! Due! Tre! Quattro!
    brando n| Metto su l'acqua. L'ho detto. Quanta acqua ci vuole, per dodicimila?
    aren n| Il fiume?
    brando n| È un'idea.
    @wait 500
    voce a| Allora? Chi è che ha preso il *mio* mestolo?`);
  C.spawn('brandoAp', 36.4, 8.9, 'left', { a: 0, fadeTo: 1 }); C.sfx('passo'); await D(C, `@walk brandoAp 34.4 10.4 50
    | È un uomo largo, col grembiule. Ha un calzino rammendato male, e una sciarpa grigia legata intorno al piede.
    @emote brando !
    @emote brandoAp !
    | Guarda Brando. Brando guarda lui. Poi tutti e due guardano il mestolo.
    brando n| È mio.
    brandoAp n| È *mio*.
    brando n| Questa tacca l'ho fatta io.
    brandoAp n| Sul bordo della pentola. Tre colpi.
    brando s| ...Vuol dire che è buona.
    brandoAp s| Vuol dire che è buona.
    @wait 800
    | Il terzo Aren non si è mosso. Tiene le mani lungo i fianchi, come chi sta sul ghiaccio.
    brandoAp n| Ragazzo. Ti sono venuti i capelli bianchi.
    arenZ t| Metà.
    brandoAp n| E quanto ho dormito, io?
    arenZ t| Un po'.
    brandoAp n| Un po' quanto?
    arenZ c| Ho tirato la corda. Finché non c'eravate più. Io... pensavo di salvarvi. Ho contato bene, Brando. Ho contato benissimo, e intanto...
    @passo brandoAp arenZ 2
    brandoAp n| Hai mangiato?
    @wait 1000
    arenZ t| ...Sì. Da poco. Me l'hanno offerto.
    brandoAp n| Chi?
    arenZ t| Tu.`);
  C.spawn('nivesAp', 36.4, 8.9, 'left', { a: 0, fadeTo: 1 }); if (V()) C.spawn('lattaAp', 37.4, 9.6, 'left', { a: 0, fadeTo: 1 }); await D(C, `@walk nivesAp 34.6 12 60
    nivesAp a| Le mani.
    arenZ s| Nives...
    nivesAp a| Le *mani*, ho detto. Fammele vedere.
    | Gliele prende. Le gira. Sono fasciate. Studia il nodo, e alza gli occhi. Di là c'è una donna con la sua stessa faccia, che la sta guardando nello stesso modo.
    nivesAp n| Questo chi l'ha fatto?
    nives n| Io.
    nivesAp n| ...Avrei stretto di più.
    nives n| Si lamentava.
    nivesAp n| Si lamenta *sempre*.
    ${V() ? `@wait 400
    lattaAp n| HAI GIÀ CENATO?
    latta n| HAI GIÀ CENATO?
    lattaAp n| HAI GIÀ CENATO?
    latta n| HAI GIÀ CENATO?
    teo n| Li lasci fare. Vanno avanti finché uno dei due non dice di sì.` : `arenZ t| E Latta?
    nivesAp t| Ci ha accompagnati fino alla porticina. Poi è rimasto fuori, con la ragazza che cantava. Ha detto che qualcuno doveva farle luce, e che lui il freddo non lo sente.
    @wait 800
    | Teo si volta verso la locanda. Dalla riva si vede la finestra, e una sagoma seduta.
    teo t| È... è proprio da lui.`}
    @wait 600
    primoTn f| Trecentododici! Trecentotredici!
    giudiceX n| Il sedici l'hai detto?
    primoTn r| L'ho detto *due volte*. Una per te.`);
  await mattina(C);
}
async function mattina(C) {
  const c1 = prima().c1; await C.fade(1, 1100); await palco(C, 'mattina'); C.music('villaggio'); await C.fade(0, 1300);
  await D(C, `| Hanno finito di uscire all'alba. La piana sotto Ponteluce è piena, da un bosco all'altro. C'è un gran silenzio educato: è gente abituata a non farsi sentire.
    registroX n| Undicimilanovecentonovantanove. Più uno. Li ho scritti tutti.${prima().c2 === 1 ? ' Con sedici calligrafie.' : prima().c2 === 2 ? ' Poi ho chiuso il libro, e li ho salutati.' : ''}
    nives n| Hanno freddo. Hanno fame. E stanno in piedi, perché non sanno se possono sedersi.
    brando t| Alla locanda ho dodici tavoli.
    brandoAp n| Io ne avevo quattordici.
    brando a| Nessuno te l'ha chiesto.
    aren n| Da un anno disegno case e non mi tornano. Ventidue, ventitré. Adesso me ne servono *tremila*.`);
  C.spawn('pesatriceX', 26.6, 15, 'left', { a: 0, fadeTo: 1 }); await D(C, `pesatriceX n| Sono passata a vedere. Vi avverto che non peso niente. Guardo soltanto.
    doraX f| Hai trovato dove dormire?
    pesatriceX n| ...Ci sto lavorando.
    ${c1 === 0 ? `| Tira fuori dalla valigetta un tubo di cuoio, e lo porge ad Aren senza guardarlo.
    pesatriceX n| Questa era sua. Una mappa della Marca. Quattordici chili e due etti.
    aren s| Aveva detto che non l'avrei riavuta.
    pesatriceX n| Ho detto anche che non si può pendere. Sto rivedendo diverse cose.` : c1 === 1 ? `pesatriceX n| La bilancia pende sempre, sa? L'ho lasciata così. Ogni tanto la spolvero.` : `pesatriceX n| Ho riletto i miei elenchi, uno accanto all'altro. Tutti. Si parlavano da secoli, e io in mezzo a dire «silenzio».`}
    pesatriceX n| Una cosa, però, gliela dico. Quella gente ha le tasche *pesanti*. Molto. Per essere gente che non ha niente.
    aren n| Che cos'hanno?
    pesatriceX n| Lo chieda a loro. Io non ci avevo mai pensato, a chiedere.
    @wait 500
    | Nella piana ci sono dei posti vuoti. Sono sei. Qualcuno ci ha già messo quattro paletti e uno spago, senza sapere perché.
    primoTn f| Li ho messi io! Per fare le case, prima si fanno i *bordi*.
    aren d| Datemi un foglio grande.`);
  set('giornoAp'); C.obj(metaP());
}

// ================================================================ 2. Gli spifferi
export async function spifferi(C) {
  set('spifferiAp'); await palco(C, 'spifferi'); C.music('brina'); await C.fade(0, 800); await D(C, `| È mezzogiorno, e il fiato fa le nuvolette.
    nives n| Chi ha aperto una porta?
    barcaiolaX n| Siamo in un *prato*.
    | Nell'erba c'è una crepa. È sottile, dritta, e ha i bordi bianchi di brina. Ci esce un'aria che sa di cantina.
    @emote primoTn !
    primoTn s| La conosco. È il mio freddo.
    giudiceX n| Il tuo?
    primoTn n| Quello di sotto. Quando mandavo su una cosa, restava il buco. E il buco fa freddo. Allora ci mettevo qualcosa, e passava.
    @wait 600
    arenZ s| Primo. Ieri notte quante cose hai mandato su?
    @wait 800
    primoTn t| ...Tutte.`);
  await C.battle('spifferiAp'); C.heal(); await D(C, `| Gli Spifferi si infilano di nuovo nella crepa. Non sono andati via. Si sono ritirati, come fa l'acqua prima di un'onda.
    aren n| Primo, stai bene?
    primoTn n| Sì.
    | Lo dice troppo in fretta. Poi va a sedersi vicino alla crepa, e si mette a guardarci dentro.
    @passo giudiceX primoTn 2
    giudiceX n| Conosco quella faccia. È quella di quando dicevi alla mamma che il vaso si era rotto da solo.
    primoTn n| Sto pensando.
    giudiceX n| Appunto.
    pesatriceX n| Non è una pesata. È un'osservazione. Da stamattina questo prato si è abbassato di un dito.`); C.obj(metaP());
}
export const brandoG = async C => {
  if (messi() < 6) return D(C, `brando n| Ho preso in prestito il pentolone della sagra. È grande come la mia prima casa.
    brandoAp n| Ci va meno sale.
    brando a| Ci va *questo* sale.
    nives n| È da stamattina che vanno avanti così. Credo che siano felici.`);
  const i = await C.choose(contenti() === 6 ? 'La minestra è pronta, e tutti hanno il posto giusto. Si apparecchia?' : `La minestra è pronta. Sono contenti in ${contenti()} su 6: dopo cena la mappa non si potrà più cambiare. Si apparecchia?`, ['Tutti a tavola', 'Non ancora']); if (i) return; return 'cena';
};

// ================================================================ 3. La cena
export async function cena(C) {
  const c3 = prima().c3; set('cenaAp'); await palco(C, 'cena'); C.music('festa'); await C.fade(0, 1200); await D(C, `| La tavola comincia al ponte e finisce dove finisce la luce. È fatta di porte, di carri, di ante d'armadio. Pende in quattro direzioni diverse.
    | Dodicimila persone aspettano, con il cucchiaio in mano. Nessuno comincia.
    brando n| Che hanno?
    brandoAp n| Aspettano che ti sieda tu. Da noi si faceva così.
    @wait 500
    brando t| ...Anche da noi. Una volta.
    | Si siede. E allora si siedono tutti: un rumore lungo, che parte dal ponte e ci mette un minuto ad arrivare in fondo.
    ${c3 === 0 ? `arenX2 n| Trovato il posto, alla fine. Uno alla volta.
    arenZ f| Uno alla volta, dodicimila volte.` : c3 === 1 ? `registroX n| Il numero l'ho scritto a matita anche stasera.
    giudiceX n| Bravo. Che si possa correggere.` : `arenZ n| Quattro. Ne volevo quattro.
    aren n| E adesso?
    arenZ f| Ho perso il conto.`}`);
  await D(C, V() ? `| Ione arriva per ultima, con il pane. Fa tre passi fra i tavoli, e si ferma. La stanno guardando.
    @emote ione …
    ione s| Ho... ho qualcosa in faccia?
    | Una vecchia si alza. Poi un ragazzo con gli stivali. Poi un fornaio. Uno dopo l'altro, senza rumore, si alzano tutti.
    gomitoloAp t| Sei tu. Quella della porta.
    ione n| Mi scusi, credo che si sbagli. Io un anno fa non sapevo nemmeno di avere le ginocchia.
    vegliaAp t| Era buio. Tu cantavi, e noi venivamo dietro alla voce. Ci hai accompagnati uno per uno. Poi hai detto: «Io no, grazie».
    pescaAp t| Mia figlia ti ha chiesto come ti chiamavi. Hai detto che non te lo ricordavi.
    @wait 900
    ione t| ...Ione. Mi chiamo Ione.
    | Lo dice piano. Dodicimila persone lo ripetono, piano. È il rumore che fa il vento quando cambia.
    ione t| Io non mi ricordo di niente. Mi dispiace. Vorrei tanto.
    fornaioAp f| Non fa niente, signorina. Ce lo ricordiamo noi.
    @wait 500
    aren n| Tutto bene?
    ione t| Aren. Io credevo di essere cominciata su un ponte, con un piede pestato. E invece ero *già* qualcuno.
    aren f| Il piede te l'ho pestato lo stesso.` : `| Quando i piatti sono vuoti, la vecchia del gomitolo si alza. Si avvicina ad Aren, con una cosa in mano. È una lanterna di carta, storta, fatta con un sacchetto del sale.
    gomitoloAp n| Caro. Ci hanno detto che qui ne mandate una, ogni primavera. Una sola.
    aren t| ...Sì.
    gomitoloAp n| Per la ragazza della porta.
    @emote aren !
    vegliaAp t| Era buio. Lei cantava, e noi venivamo dietro alla voce. Ci ha accompagnati uno per uno. Poi ha detto: «Io no, grazie. Io ho freddo solo se smetto».
    pescaAp t| Mia figlia le ha chiesto come si chiamava. Ha detto che non se lo ricordava.
    @wait 900
    aren t| Ione. Si chiama Ione.
    | Lo dice piano. Dodicimila persone lo ripetono, piano. È il rumore che fa il vento quando cambia.
    @wait 700
    | Poi si accende una lanterna. Poi un'altra. Poi il prato intero. Salgono tutte insieme, storte, di carta da zucchero, di pagine di quaderno, di fodere di cappotto. Per la prima volta, sopra il ponte, non ce n'è una sola.
    @flash
    aren t| Pensavo di essere rimasto l'unico a ricordarsela bene.
    nives t| Siamo in dodicimila.
    @wait 600
    | Lui non dice niente. Però smette di guardare il parapetto. Guarda su.`);
  await D(C, `@wait 700
    @sfx quake ; shake .7
    | Una carota rotola. Attraversa la tavola da un capo all'altro, da sola, e cade.
    brando n| È storta. Lo so. È sempre storta.
    brandoAp n| Prima pendeva *di qua*.
    | Si voltano tutti e due. Le finestre di Ponteluce, sopra la piana, sono più basse di prima. Il campanile è più basso. Il ponte ha i lampioni nell'acqua.
    pesatriceX t| Non volevo dirlo a tavola. Stiamo scendendo.
    registroX s| *Chi* sta scendendo?
    pesatriceX t| Il mondo.`);
  await buco(C);
}
async function buco(C) {
  C.music('brina'); C.env('notte'); await D(C, `giudiceX n| Dov'è Primo?
    @wait 500
    @cam 26 21 900
    | Primo è vicino alla crepa. Adesso è larga come una porta. Si è tolto le scarpe, e le ha messe in ordine.
    giudiceX s| Primo!
    primoTn n| Non sono arrabbiato. Eh? Mi è piaciuto tantissimo. Il sole, soprattutto. E la minestra del giovedì.
    aren d| Che cosa fai?
    primoTn n| È facile. Dodicimila sono usciti, e sotto è rimasto un buco grande dodicimila. Tira. Tira giù le case, il ponte, tutti. Però se ci torno io smette. Ha la mia *forma*. Ci sono stato tanto.
    @wait 700
    primoTn n| Io so stare nascosto. Loro no. Uno in meno nel conto. Era così anche prima, e funzionava.
    | Il vecchio gli è già accanto. Si sta togliendo il cappello, la catena, la toga.
    giudiceX d| La corte respinge. Ci va il più piccolo. Chi arriva dopo conta, no? Io so contare, adesso. Conto fino in fondo.
    primoTn a| No! Ho detto io per primo!
    giudiceX a| E io ho *milleduecento anni*!
    primoTn a| E io SETTE!
    @wait 600
    aren a| BASTA!
    @wait 900
    | Aren non grida mai. Si è fatto silenzio fino al bosco.
    aren n| Hanno già provato a far tornare i conti così. Novantanove volte. Uno sotto, perché gli altri stiano sopra. Quella torre l'hanno costruita per non perdere più nessuno, e ha perso tutti quelli che sono seduti a questa tavola.
    aren d| Non torna giù nessuno. Né chi è arrivato prima, né chi è arrivato dopo.
    primoTn t| E il buco?
    aren n| Non lo so. Il buco lo guardiamo insieme.
    @wait 500
    doraX n| Il giudice sta tremando.
    giudiceX t| È il freddo.
    @passo primoTn giudiceX 2
    primoTn n| Bugiardo.
    @shake 1.2 ; sfx quake
    barcaiolaX d| Sale! Sale da tre parti! Dalla riva, dal bosco e dal campo!
    arenX2 d| Noi siamo in tre.
    arenZ n| Per una volta è il numero giusto.
    nives d| Tenetelo fino all'alba. Se si sparge, entra nelle case. Bisogna spingerlo qui, in mezzo.
    brando d| Voi mettete al sicuro i piatti. Non è una battuta.`);
  set('notteAp'); C.obj(metaP());
}

// ================================================================ 4. Tre fronti, tre squadre
export const FRONTI = {
  ponte: { nome: 'La riva', scontro: 'ponteAp', prima: () => `| Sulla riva la crepa è lunga come il ponte. Ne escono sedie. Vuote, di tutte le misure. Camminano.
    brando n| Queste non sono mie.
    nives n| Nessuno ci è mai seduto. Si vede.
    ${V() ? `ione d| Vengo anch'io. Pare che al buio io sia brava.` : `| Aren si volta a destra, per abitudine, a contare chi manca. Poi scuote la testa.
    aren n| In tre bastiamo. Il quarto ci guarda da lassù.`}
    brando d| Da qui non passa niente che non abbia prenotato.`, dopo: `brando n| Tenuta.
    nives n| Hai un pezzo di ghiaccio nella barba.
    brando g| È per dopo. Lo metto nel liquore.
    | La crepa della riva si chiude. Il freddo scivola sotto l'erba, verso il centro.` },
  bosco: { nome: 'Il bosco', scontro: 'boscoAp', prima: () => `| Al limite del bosco gli alberi sono bianchi. Una sedia piccola, da bambino, corre verso le case con il freddo dietro, come un mantello.
    arenX2 n| La bilancia l'ha portata?
    pesatriceX n| Sì. Ma non per pesare.
    barcaiolaX g| E per che cosa?
    pesatriceX n| È *molto* dura, sul bordo.
    barcaiolaX r| Io e lei andremo d'accordo.`, dopo: `pesatriceX s| Ho colpito qualcuno. Senza prendere la misura.
    arenX2 n| E com'era?
    pesatriceX n| Approssimativo. ...Lo rifarei.
    | La sedia piccola si è fermata. Loredana la raddrizza, e la gira verso il fuoco.` },
  campo: { nome: 'Il campo', scontro: 'campoAp', prima: () => `| In mezzo al campo la crepa respira. Il terzo Aren si è messo davanti a tutti, con le mani fasciate. Dietro di lui ci sono un oste, un medico e un giudice in maniche di camicia.
    arenZ d| State dietro.
    brandoAp a| *Dietro*? L'ultima volta che sei andato avanti da solo mi sono svegliato in una cantina.
    nivesAp a| Con un calzino altrui.
    brandoAp n| Era mio, il calzino.
    @wait 500
    brandoAp n| Accanto, ragazzo. Si sta *accanto*.
    arenZ t| ...Accanto.
    giudiceX n| A verbale.`, dopo: `| Il terzo Aren si gira, in fretta, con la faccia di chi sa già che cosa troverà.
    @wait 700
    | Ci sono. Tutti e tre. Uno ha perso un bottone.
    arenZ t| ...Quattro.
    nivesAp n| Che cosa?
    arenZ c| Niente. Siamo quattro.` },
};
export const fronte = k => async C => {
  if (S.flags['fr_' + k]) return D(C, `| La crepa si è chiusa. È rimasta una riga di brina.`); const f = FRONTI[k]; C.music('brina'); PALCHI24.squadra(C, k); await palco(C, 'fr_' + k); await C.fade(0, 700); await D(C, f.prima()); C.heal(); await C.battle(f.scontro); C.heal(); await D(C, f.dopo); PALCHI24.squadra(C); S.flags['fr_' + k] = 1;
  if (Object.keys(FRONTI).every(q => S.flags['fr_' + q])) set('frontiAp3'); else await D(C, `| ${['', 'Una', 'Due'][Object.keys(FRONTI).filter(q => S.flags['fr_' + q]).length]} su tre.`); C.obj(metaP());
};

// ================================================================ 5. Il Posto Vuoto
export async function vuoto(C) {
  await palco(C, 'vuoto'); C.music('brina'); await C.fade(0, 900); await D(C, `| Tutto il freddo si è raccolto accanto al fuoco. Il fuoco si è fatto piccolo. La tavola è ancora apparecchiata, e a capotavola c'è una sedia che prima non c'era.
    | È alta come una casa. È vuota.
    @wait 800
    | Non dice niente. Ma chi la guarda ha voglia di sedersi. Un momento solo. Così tutti gli altri stanno bene.
    @walk primoTn 21.4 19.4 20
    giudiceX a| Primo, *no*.
    primoTn t| Ha solo freddo. Come me.
    arenZ n| Lo so. È la cosa più furba che ha. A me ha detto lo stesso, per novantanove volte: «Basta che si sieda uno».
    arenX2 n| A me ha detto: «Chiudi tu, che sei l'ultimo».
    aren n| A me: «Domani».
    @wait 600
    | I tre Aren si guardano. È strano, avere tre facce e un pensiero solo.
    aren d| Qualcuno viene con noi?`);
  const O = PALCHI24.quarti(), i = await C.choose('Chi combatte accanto ai tre Aren?', O.map(k => ({ brando: 'Brando', nives: 'Nives', ione: 'Ione', brandoAp: 'L\'altro Brando', giudiceX: 'Il giudice' })[k])); S.flags.quartoAp = O[i]; C.scene();
  await D(C, { brando: `brando n| C'è da chiederlo? Quella è una *mia* tavola.`, nives: `nives n| Tre pazienti che non ascoltano. Vengo, per forza.`, ione: `ione d| Uno, due, tre. Qualcuno il tempo lo deve pur tenere.`, brandoAp: `brandoAp n| Sono riposato. Ho dormito un mondo intero.`, giudiceX: `giudiceX d| Ho un conto aperto con lei. Da un certo inverno.` }[O[i]]);
  PALCHI24.squadra(C, 'vuoto'); C.heal(); await C.battle('vuotoAp'); C.heal(); PALCHI24.squadra(C); await scelta(C);
}
async function scelta(C) {
  await palco(C, 'dopo'); C.music('memoria'); await C.fade(0, 1000); await D(C, `| La sedia si è rotta, e adesso è legna. Sotto è rimasto il buco. È tondo, nero, grande come una piazza. Non fa rumore. Aspetta.
    registroX t| È ancora lì.
    pesatriceX t| Un vuoto non si batte. Si riempie, o si cade.
    | Sul bordo ci sono dodicimila persone, e un paese intero. Aren ha la mappa in mano.`);
  const L = [['«Ognuno ci metta una cosa. Piccola. Una che ha doppia.»', 0], ['«Non lo chiudiamo. Ci mettiamo una porta.»', 1]]; if (contenti() === 6) L.push(['«Tremila case. E nessuna ha la cantina.»', 2]);
  const r = L[await C.choose('Che cosa si fa del buco?', L.map(q => q[0]))][1]; S.flags.sceltaAp = r; C.scene(); C.music('speranza');
  await D(C, [`aren n| Primo. Quando mandavi su una cosa, come facevi col freddo?
    primoTn n| Ne prendevo un'altra. Piccola. Una che ne avevate due.
    aren d| Allora lo facciamo tutti.
    @wait 500
    | Il primo è Brando. Va sul bordo, guarda il mestolo, guarda l'altro mestolo, uguale, in mano a un altro uomo uguale.
    brando t| Ne abbiamo due.
    brandoAp t| Il tuo è più storto. Tieni quello. Butto il mio.
    | Fa ploc.
    | Poi un guanto. Poi mezza sciarpa. Un cucchiaio senza la S. Nives butta un paio di guanti da medico, e l'altra Nives li ripesca, perché erano sterili, e ne butta un paio usato. ${V() ? 'I due Latta buttano ciascuno un bullone, e poi si offrono a vicenda quello che resta.' : 'Teo si toglie dal collo la chiavetta di scorta di Latta. Non la butta. Butta il cordino.'}
    @wait 400
    | Ci vuole tutta la notte. Dodicimila persone in fila, con una cosa in mano. Nessuno dà niente di importante. Danno tutti qualcosa.
    | L'ultimo è il giudice. Ha un biscotto.
    giudiceX n| Erano sei. Questo è l'ultimo.
    primoTn n| Me lo dai a me?
    @wait 500
    | Ci pensano. Lo spezzano. Metà va nel buco.
    @flash ; sfx bell
    | Fa ploc, e si sente che ha toccato il fondo. Il fondo è vicino. Si vede.`, `aren n| Se un altro mondo finisce, quelli dove vanno?
    | Nessuno ci aveva pensato. Si capisce dal silenzio.
    aren n| C'era un posto solo, in tutto il buio, dove si poteva bussare. Era aperto perché dentro c'era qualcuno. Se lo tappiamo, non c'è più.
    pesatriceX s| Ma *tira*. Un vuoto tira.
    aren d| Tira se è vuoto. Se c'è uno seduto alla porta con una luce, non è un vuoto. È un ingresso.
    @wait 500
    primoTn t| E chi ci sta?
    brando d| Io il lunedì.
    brandoAp n| Il martedì io. Il lunedì hai mal di schiena.
    nives n| Mercoledì. Porto un libro.
    arenX2 n| Io di notte non dormo comunque.
    ${V() ? 'ione f| Io la domenica. A quanto pare ho esperienza.' : 'teo n| Io la domenica. Porto anche Latta. A lui... a lui piaceva stare sulla porta.'}
    | Il Registro prende il libro, lo apre in fondo, sull'ultima pagina, quella che si trovava sempre già scritta. È bianca. Ci fa una tabella dei turni.
    vegliaAp n| Scusate. Quarta compagnia. Se è solo da stare svegli e dire «benvenuto»... noi saremmo capaci.
    @flash ; sfx bell
    | Loredana cala una scala di corda. Primo appende una lanterna in cima. Il buco, tutto intorno, smette di tirare. Sembra che ascolti.`, `| Aren stende la mappa per terra, sul bordo. Sei quartieri. Ogni casa al suo posto, con la sua finestra.
    aren n| Bastiano. Il lievito dove lo tenete?
    fornaioAp n| Al fresco. Sotto. Da noi c'era una... ah.
    aren n| Nerina. Le reti?
    pescaAp s| Sotto casa.
    aren n| Ulrico, i formaggi.
    montAp n| In grotta. Non mi lamento, ma stanno in grotta.
    @wait 600
    aren d| Un buco grande fa freddo. *Dodicimila buchi piccoli sono cantine.*
    @wait 900
    | Prende la matita. Sotto ogni casa disegna un quadratino.
    @shake .6 ; sfx chest
    | Il buco si muove. Si divide in due. Poi in quattro. Poi non si contano più: corrono sotto l'erba come talpe, e ognuno va a mettersi sotto la sua casa, e lì si ferma. Si sentono sbattere tremila botole.
    pesatriceX s| Non l'ha tolto. L'ha *distribuito*.
    giudiceX t| Milleduecento anni. Una torre, un registro, novantanove mondi. E bastava una *cantina*.
    brando s| Ehi. Ce l'ho anch'io! C'è una scala dietro il bancone! Ragazzi, è fresca!
    brandoAp a| È MIA! Io dormo lì!
    primoTn r| È il mio buco più bello.`][r]);
  await D(C, `@wait 700
    @env alba
    | Il campanile torna su, un palmo alla volta. Il ponte si scrolla l'acqua di dosso. È storto come prima. Qualcuno applaude.
    | Alle otto in punto, Sara si sputa sulle mani e suona la campana.
    primoTn n| Secondo?
    giudiceX n| Sì.
    primoTn n| Adesso il gioco è finito davvero?
    giudiceX t| Davvero.
    @wait 600
    primoTn n| Ne facciamo un altro?`);
  await primavera(C, r);
}

// ================================================================ 6. Primavera
async function primavera(C, r) {
  await C.fade(1, 1200); await C.card('Primavera', 'Ponteluce, tremilaventitré case', 3400); await palco(C, 'primavera'); C.music('festa'); await C.fade(0, 1300);
  await D(C, `| In primavera, a Ponteluce, si balla. Quest'anno la fila per il punch arriva al bosco.
    | ${['Sull\'orlo di quello che era il buco c\'è un prato. Se ci si scava, si trovano bottoni. I bambini lo sanno.', 'In mezzo al prato c\'è una porticina, e accanto una sedia, con un cuscino. Non è mai vuota. Stasera tocca a Ugo, che si è portato l\'ombrello.', 'Ogni casa ha la sua cantina, e ogni cantina fa un po\' di fresco. Il vino del colle ha già vinto una rissa.'][r]}
    ${contenti() === 6 ? 'maestraAp f| Trecento su trecento. Uno è perfino arrivato *prima*.\n    montAp n| Non mi lamento.' : 'maestraAp n| Abbiamo cambiato casa due volte, quest\'inverno. La seconda ci hanno aiutato i vicini.\n    montAp n| Eravamo noi. Non mi lamento.'}
    pesatriceX n| Ho preso una camera. Il letto pende. Ho dormito *undici ore*.
    doraX f| Te l'avevo detto!
    registroX n| Oggi non ho scritto niente. Tutto il giorno. Volevo che qualcuno lo sapesse.
    ${V() ? `@walk ione 25 17.4 50
    ione n| Aren. Balla?
    aren n| Pesto i piedi.
    ione f| Lo so. È la prima cosa che so di te.
    aren n| E la seconda?
    ione f| Che domani ci sei. ${prima().c1 === 0 ? 'E che hai due mappe.' : ''}
    | Contano. Uno, due, tre. Lui le pesta il piede al due. Dodicimila persone, che la musica la conoscono da prima di loro, fanno finta di niente.${ultima()}` : `| Quando fa buio, si accendono le lanterne. Dodicimila, storte. Aren ne ha una in mano. L'ha fatta con l'angolo della mappa che non gli serviva.
    aren n| Ciao, Ione. Ti presento un po' di gente. Ma credo che la conosci già.
    @wait 800
    | La lascia andare. Resta a guardarla finché non la distingue più dalle altre. Ci mette poco. Va bene così.${ultima()}
    teo n| Aren. Vieni. Latta non balla da solo.
    | Hanno portato fuori la sedia. L'altra Nives gli ha messo un fiore nel bullone. Aren gli prende la mano di ferro, conta fino a tre, e balla.`}
    @wait 600
    primoTn c| Tredici! Quattordici! Quindici!
    @wait 700
    primoTn r| SEDICI!
    giudiceX n| Mi vede? Dietro il melo?
    arenZ n| Eccellenza, si vede il cappello.`);
  await fine(C, r);
}
async function fine(C, r) {
  await C.fade(1, 1200); await palco(C, 'locanda'); C.music('ninna'); await C.fade(0, 1300); await D(C, `| Più tardi, da Brando. La mappa è appesa sopra la stufa. Ci sono tutte: tremilaventitré case. È finita.
    arenX2 n| Non è finita. Qui in basso c'è un angolo bianco.
    aren n| Lo so.
    arenX2 n| Ti sei dimenticato?
    aren f| No.
    @wait 700
    | Brando ha apparecchiato. L'altro Brando ha contato i piatti, e poi li ha ricontati.
    brandoAp n| Hai sbagliato. Ce n'è uno in più.
    brando n| Lo so.
    @wait 900
    | Fuori piove. Si sta bene. Nessuno dice niente, per un po', che è la cosa più bella che si possa fare in tanti.
    @wait 1200
    @sfx knock
    | Bussano.
    @wait 900
    | Il terzo Aren alza la testa. L'altro posa la matita. Primo guarda sotto il tavolo, per contare i piedi.
    | Brando ha già il mestolo in mano. Si asciuga le dita sul grembiule. La locanda è piena, la minestra è poca, e sono in piedi perfino sulle scale.
    @wait 800
    brando n| Avanti.
    @wait 600
    brando f| Ci si stringe.`);
  C.music(null); C.sfx('door'); await C.wait(1300); await C.fade(1, 1600); await C.card('Il mondo dopo', `Fine: ${storia('dopo5').fini[r]}`, 5200);
  const v = visti(); v.seguito = { ...v.seguito, mondo: S.flags.mondo, c5: r }; scrivi(v); chiudi('dopo5', r); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'apMestolo', storia: 'dopo5', t: 'Di chi è il mestolo', who: ['brando', 'brandoAp'], bond: 'ostiAp', if: () => F('giornoAp') && !F('notteAp'), txt: `brandoAp n| La tua locanda pende.
brando n| È il pavimento.
brandoAp n| Anche la mia. Ci mettevo un tappo sotto il tavolo.
brando n| Di sughero?
brandoAp n| Del Rosso di Vostrad.
brando t| Quello buono. Lo tenevo per...
brandoAp t| Per quando passava lui.
brando n| È passato?
brandoAp n| Stamattina. Aveva i capelli bianchi.` },
  { id: 'apPiatto', storia: 'dopo5', t: 'Il primo letto', who: ['arenX2', 'pesatriceX'], bond: 'contrappesoAp', if: () => F('spifferiAp') && !F('notteAp'), txt: `pesatriceX n| Come si sceglie un letto?
arenX2 n| Ci si butta sopra.
pesatriceX n| Senza misurarlo?
arenX2 n| Se cigola, è tuo.
pesatriceX n| E se non va bene?
arenX2 n| Ci si dorme male una notte. Poi si cambia. Io ho cambiato mondo.
pesatriceX n| ...Prenderò quello che cigola.` },
  { id: 'apQuattro', storia: 'dopo5', t: 'Accanto', who: ['arenZ', 'brandoAp'], bond: 'mestoloAp', if: () => F('notteAp'), txt: `arenZ t| Non mi hai chiesto niente. Della corda.
brandoAp n| No.
arenZ t| Vuoi che te lo racconti?
brandoAp n| Vuoi raccontarmelo?
arenZ t| ...No. Non stasera.
brandoAp n| E allora stasera no. Tieni la torcia. Più in alto. Bravo.` },
);
