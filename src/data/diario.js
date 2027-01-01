// Il Diario di Aren: le persone incontrate e le cose imparate sul mondo. ATTENZIONE: contiene la trama di tutti i capitoli.
// Le voci si ricavano dai fatti già salvati (S.flags, S.roster, S.met, S.chat): anche una partita vecchia le ritrova tutte.
// Condizioni: 'a&b|c' = (a e b) oppure c. !x non successo · k=v valore · r:x è nel gruppo o c'è stato · m:x ci si è parlato · c:x conversazione al cristallo · v:x voce ascoltata
import { S } from '../state.js';
const uno = (t, S) => {
  if (t[0] === '!') return !uno(t.slice(1), S); const [a, b] = t.split(':');
  if (b) return a === 'r' ? !!(S.roster?.[b] || S.flags.tenuti?.[b]) : a === 'm' ? S.met?.[b] !== undefined : a === 'c' ? !!S.chat?.[b] : (S.flags.voci4 || []).includes(b);
  const [k, v] = t.split('='); return v === undefined ? !!S.flags[k] : String(S.flags[k]) === v;
};
// Di solito si guarda la partita in corso; l'atlante legge quelle salvate
export const vale = (c, d = S) => !c || c.split('|').some(g => g.split('&').every(t => uno(t, d)));
export const GRUPPI = ['Compagni', 'Forte Falco e Ponteluce', 'Impero di Kharsa', 'Lega di Valmora', 'Incontri sulla strada'];
const [, PONTE, KHARSA, LEGA, STRADA] = GRUPPI;
// [id, gruppo di chi non è un compagno, aspetto, nome, mestiere, quando compare, righe]. Riga: testo, oppure [quando, testo]
export const PERSONE = [
  ['aren', '', 'aren', 'Aren Solvane', 'Esploratore', '', [
    `Sono io. Disegno mappe, e di solito sono quello che ci cammina dentro per primo. Orfano, cresciuto a Forte Falco, con una sciarpa rossa che da bambino toccava terra.`,
    ['minieraVista', `Vicino alle ecoliti mi si accende una linea sul dorso della mano sinistra. A Nives ho detto che è un graffio. Non ci ha creduto.`],
    ['rovineViste', `Nelle rovine c'era una scritta in una lingua che non conosco. L'ho letta lo stesso.`],
    ['cap2', `Da qualche parte qualcuno scrive con la mia calligrafia. Stessa «r» sbagliata, stessa «e» che pende. Ha cominciato duemila anni fa.`],
    ['fine4', `Novantanove mondi prima di questo, e in tutti c'era un Aren. Il più vecchio è arrivato a trentuno anni. Mi tengo la schiena dritta, per rispetto.`],
    ['vetta', `So che faccia avrei, se smettessi di fermarmi. L'ho vista da vicino. Aveva le mani fredde.`]]],
  ['nives', '', 'nives', 'Nives Kosel', 'Medica militare', '', [
    `La mia migliore amica da quando ne ho memoria. Cuce ferite e insulti con la stessa precisione. Ha un bisturi solo, e gli ha dato un nome.`,
    ['c:medico|cap2', `A nove anni mi ha steccato un braccio con due cucchiai. È guarito storto. Lei ha deciso quel giorno che cosa voleva fare da grande.`],
    ['cap2', `Alla Rocca ha trentuno persone con la tosse e medicine per dodici. Non lo dice a nessuno. Lo dice alle bende, mentre le arrotola.`],
    ['fine2', `Al valico ha visto la capitana prima di me, e ha gridato. Poi per tre giorni non ha insultato nessuno. È così che si capisce quando sta male.`],
    ['cap5', `In tasca ha un foglio con quarantuno nomi, piegato tante volte che agli angoli ci si vede attraverso.`],
    ['c:coperta&r:ilaria', `Ha lasciato mezza coperta alla capitana, senza dire una parola. Da lei è quasi un trattato di pace.`]]],
  ['brando', '', 'brando', 'Brando Tarsk', 'Ex mercenario', 'brando', [
    `L'abbiamo trovato nel Bosco dei Sussurri, circondato da tre persone a cui doveva dei soldi. Ne ha quasi più di loro che di capelli. Il suo stufato, però, vale la fuga.`,
    ['c:mestoli', `I suoi mestoli si chiamano Agnese, Rosa e Tommaso. Guai a metterli nel cassetto sbagliato.`],
    ['fuocoVisto', `La notte di Ponteluce ha gridato lui per primo, più forte del fuoco. Sembrava che aspettasse di farlo da anni.`],
    ['goran', `Stava nella Compagnia del Martello. La notte di Varco Grigio se n'è andato senza avvertire nessuno. Da undici anni manda quattrocentoquaranta corone a ventisei famiglie, e non ci mette mai il nome.`],
    ['cento', `Una volta è morto vecchio e aveva una locanda. Quando glielo hanno detto ha chiesto solo se la minestra era buona.`],
    ['vigilia', `Quando è finita ne apre una davvero. Dodici tavoli, uno storto. A quello storto ci tiene.`]]],
  ['latta', '', 'teo', 'Teo Quill', 'Inventore', 'teoVisto', [
    `Quattordici anni, un paio di occhiali da officina e un'opinione su ogni bullone. Era sceso in miniera da solo, a cercare rame. Dice che Latta è solo una macchina. Alle macchine però non dà la buonanotte, e a Latta sì.`,
    ['cap2', `Vuole portare la luce alla Rocca con una ruota e un filo d'acqua. Gli servono tre notti. Nives gliene concede una.`],
    ['lumi', `Non dice più che Latta è solo una macchina.`]]],
  ['automa', '', 'latta', 'Latta', 'Automa', 'teo', [
    `Un armadio di lamiera con una luce nel petto e modi da maggiordomo. PARLA COSÌ. Non sta gridando: è la sua voce.`,
    ['c:bentornato|lumi', `La prima cosa che ha detto, appena acceso, è stata «BENTORNATO, AREN». Non ci eravamo mai visti.`],
    ['c:menulatta|cap2', `Tiene il conto di quante volte ride Teo. Le conserva.`],
    ['lumi', `La pietra nel suo petto era un uomo. Costruiva macchine, aveva i capelli rossi e perdeva sempre il cacciavite che teneva in mano. È morto a cinquantadue anni, in un altro mondo, pensando che un bambino in una miniera avrebbe avuto freddo.`]]],
  ['ione', '', 'ione', 'Ione', 'Voce dell\'Eco', 'ione', [
    `Dormiva sotto le rovine, in una capsula di vetro. Ha i capelli blu e non sa da dove viene. Appena sveglia mi ha detto: «Aren. Sei in ritardo.»`,
    ['danza', `Ricorda dei pezzi. Io che rido, io che grido il suo nome. Neve, una torre. E poi un suono, e di nuovo io che non la conosco.`],
    ['runaVista', `Runa l'ha annusata e ha detto che non odora di niente. Ione ha risposto: «Lo so.»`],
    ['ballo', `Al Palazzo degli Specchi abbiamo ballato. Le ho pestato un piede. Il destro. Dice che se lo tiene.`],
    ['cento', `Le novantanove volte le ricorda. Non tutte, non in ordine, ma le ricorda. Le ho chiesto come fa. Dice che si impara a farle stare sedute.`],
    ['vigilia', `È la Spola: il pezzo che porta il filo avanti e indietro, dentro la macchina. Un giorno ha sentito suonare un organetto, là fuori, ed è uscita a vedere. Per me resta Ione. Quando lo dico, l'altra voce si abbassa.`]]],
  ['zaira', PONTE, 'zaira', 'Zaira Nott', 'Contrabbandiera', 'zairaFine|zairaPersa|r:zaira', [
    `Mi ha rubato la borsa in piazza, a Ponteluce, con molta grazia. Anzi, metà borsa. Regola numero uno: mai rubare a chi ha meno di te.`,
    ['zairaFine', `L'altra metà era diventata pane, per dei bambini che hanno perso il padre nel crollo della miniera. Viaggia con noi finché non siamo pari. Il conto lo tiene lei, quindi mai.`],
    ['zairaPersa', `Ho chiamato le guardie. Nives ha detto che avevo ragione. E allora perché mi sento uno scemo?`],
    ['zairaPersa&r:zaira', `La notte del fuoco ha portato via quattro bambini, dai tetti. Poi è tornata a cercarci lei, e le sue ragioni se l'è tenute.`],
    ['c:dita|c:lame', `Da piccola l'hanno presa alla Scuola di Vetro, dove insegnano alle mani a non fare rumore. È scappata a undici anni. Da allora il rumore lo fa apposta.`]]],
  ['kasimir', KHARSA, 'kasimir', 'Kasimir Vohl', 'Tenente della Terza Lancia', 'sera|r:kasimir', [
    `È sceso nelle rovine per portarsi via Ione, e ha proposto un duello perché gli sembrava più educato. Poi ha visto che eravamo stanchi e lo ha dichiarato nullo. Dà del voi a tutti, anche alla lancia.`,
    ['kasimir=true', `La notte del fuoco si è trovato contro gente vestita come lui. Gli ho coperto il fianco sinistro. Ha detto che era la sua guardia.`],
    ['kasimir=false', `La notte del fuoco l'ho lasciato andare da solo, dentro il fumo. Ha salutato con due dita. Lo rivedo spesso, quel saluto.`],
    ['kasimirCella&r:kasimir', `L'abbiamo ritrovato in una cella della Lega. Volevano un riscatto. Suo padre ha risposto che non ha figli.`],
    ['r:kasimir&cap2', `Ogni sera scrive a sua sorella. Non spedisce mai niente. Parla soprattutto di galline.`],
    ['selene=dentro&r:kasimir', `Al chiodo dove prima c'era il suo ritratto, adesso è appesa una lettera. La quattordicesima.`]]],
  ['celeste', PONTE, 'celeste', 'Nonna Celeste', 'Veggente', 'celeste', [
    `Vive oltre il ponte, è cieca, e mi ha riconosciuto dal passo: leggero a destra, pesante a sinistra. Io non l'avevo mai vista. Mi ha dato un medaglione pieno di tacche, a gruppi di nove. Ha detto che sono i giorni in cui ha sperato.`,
    ['salvata=celeste', `La notte del fuoco sono andato da lei. Dice che novantanove volte ha sentito i miei passi andare dall'altra parte. Adesso si scotta con la minestra e ride, perché non lo sapeva prima.`],
    ['salvata=minatori', `La notte del fuoco sono andato al mulino. Il tetto di casa sua ha ceduto senza fare rumore. Il medaglione continua a scaldarsi, e c'è una tacca nuova che non ho inciso io.`],
    ['cento', `Le tacche erano le volte. Le contava tutte. Pensava di essere una vecchia che sbaglia i conti.`]]],
  ['runa', STRADA, 'runa', 'Runa e Grigio', 'Custodi della selva', 'runaVista', [
    `Vivono nella Selva di Brina. Grigio è un lupo grande come un vitello, ed è il fratello maggiore. Lei conta le persone dall'odore. Il mio è di sasso vecchio.`,
    ['trivella', `Ci ha mostrato le radici, i funghi che non uccidono e la legna che non fa fumo. In cambio, le trappole restano appese al ramo.`],
    ['ritorno', `Ha piantato un orto dentro una grotta. Nessuno ha avuto il coraggio di dirle che non può funzionare. Sta funzionando.`],
    ['c:pulce|v:v2', `Da piccola si era persa nella neve. Un cucciolo le ha dormito sopra per tutto l'inverno, perché non diventasse neve anche lei.`]]],
  ['goran', STRADA, 'goran', 'Goran Ferro', 'Fabbro', 'goran', [
    `L'ultimo abitante di Varco Grigio. Undici anni fa gli ordinarono delle spade, e gli dissero che non servivano a niente. Da allora forgia soltanto cardini. Le porte, dice, non hanno mai ucciso nessuno.`,
    ['ritorno', `Parla poco. Le mie domande gli costano una parola l'una, e lui è uno che risparmia. Alla Rocca adesso ci sono delle porte vere.`],
    ['cento', `In fondo al pozzo ha riconosciuto la sua saldatura. Novantanove volte.`]]],
  ['ottavia', LEGA, 'ottavia', 'Ottavia Rell', 'Stratega', 'ottavia|evasione', [
    `L'hanno chiusa nella Casa del Debito per una domanda: chi vende il grano a tutti e due gli eserciti? Ha battuto la capitana a scacchi, una volta. Ha ragione quasi sempre, e aspetta un secondo prima di sedersi, per l'applauso.`,
    ['fine2', `Il piano del valico era suo. Quella notte non è morto nessuno. Lo ha scritto in fondo a un foglio, in piccolo, e poi ha controllato il conto.`],
    ['fine3', `Al palazzo ha avuto torto davanti a tutti. Dice che è stata un'esperienza istruttiva e che non intende ripeterla.`]]],
  ['fosco', LEGA, 'fosco', 'Fosco', 'Cuoco', 'foscoVisto', [
    `Cucinava alla Casa del Debito. Lo avevano assunto per avvelenare Ottavia, piano piano. Invece l'ha fatta ingrassare di due chili.`,
    ['evasione', `Per ventidue anni ha tolto l'appetito alla gente, per mestiere. Lo chiamavano il Sarto. Ha smesso per una pesca, assaggiata a settembre sul davanzale di un uomo che doveva uccidere.`],
    ['fine3', `Al posto di Mela mette una scodella con dentro solo un rametto di rosmarino. Si è informato: il profumo, forse, arriva.`]]],
  ['dragan', STRADA, 'dragan', 'Capitan Dragan', 'Pirata dell\'aria', 'dragan', [
    `Comanda la Malanotte, unica aeronave della Marca, che era incastrata in sei alberi. Ha perso un occhio contro un'aquila. O contro un duca. O a carte.`,
    ['volo', `Il suo equipaggio è in licenza: è saltato sulle scialuppe quando ha preso fuoco il fiocco. Manda la paga lo stesso. Metà. L'altra metà la tiene per il formaggio.`],
    ['c:caduta', `La Malanotte era una nave da guerra. Una notte, sopra un paese con tre luci accese, bastava tirare una leva. Lui l'ha strappata via con la mano. L'occhio l'ha perso così.`]]],
  ['saya', STRADA, 'saya', 'Saya Kiri', 'Spadaccina dell\'est', 'saya', [
    `Chiede scusa prima di ogni duello. Cerca il suo maestro, che tre anni fa ha posato la ciotola del riso e ha detto: «Vado a rispondere a una campana.» Lei non aveva sentito nessuna campana.`,
    ['jun', `L'ha trovato. Lui non sa più chi è lei. Ogni mattina gli dice il suo nome, e ogni mattina lui risponde che è un bel nome.`]]],
  ['selene', KHARSA, 'selene', 'Selene Vohl', 'Inquisitrice', 'selene', [
    `Dà la caccia ai bugiardi per mestiere. Cercava suo fratello, vivo o sepolto. Accettava tutte e due le risposte. Non accettava il silenzio.`,
    ['selene=fuori', `Non ho saputo dirle dove sia Kasimir. Mi ha chiesto di riferirgli che la sua stanza è in ordine.`],
    ['selene=dentro&r:kasimir', `Non dormiva da tre mesi, due settimane e un giorno. Li aveva contati. Adesso dorme quattro ore, e le sembra uno spreco.`]]],
  ['amalia', LEGA, 'amalia', 'Amalia di Valmora', 'Principessa e attrice', 'amalia', [
    `Di giorno firma quello che i banchieri le mettono davanti. Di sera recita sé stessa in teatro, e la critica la trova poco credibile nel ruolo.`,
    ['c:piatti|fine3', `Le piace lavare i piatti. Dice che quando ha finito sono puliti, e che non ho idea di quanto sia raro.`]]],
  ['milo', STRADA, 'milo', 'Milo Serafini', 'Acrobata', 'milo', [
    `Del Circo Serafini. Comincia le frasi e sua sorella le finisce. Raccontano che dieci anni fa sono caduti tutti e due dal trapezio, e non si sono fatti niente.`,
    ['fine3', `Porta al collo una pietra verde. L'ha raccolta la sera della caduta, piangendo. Non era un trapezio, era un pozzo. E dentro c'era caduto uno solo.`],
    ['melaSalva', `In fondo al pozzo ha dato la sua pietra a un altro Milo, quello bravo, che stava ancora allungando il braccio. Così ci è arrivato.`]]],
  ['mela', '', 'mela', 'Mela Serafini', 'Acrobata', 'milo', [
    `La gemella. Gli altri la salutano un momento dopo aver salutato lui, come se ci mettessero un po' a vederla. Le fanno sempre male le mani.`,
    ['fine3', `È un'Eco. Viene da un altro mondo e da un altro tendone, dove una corda si è rotta e il fratello non è arrivato in tempo. Quando ha aperto gli occhi c'era un bambino che piangeva. Ha pensato: questa volta arrivo io.`],
    ['melaSalva', `Adesso ha un'ombra. Se la guarda di continuo, mentre cammina, e va a sbattere.`]]],
  ['vera', STRADA, 'vera', 'Dottoressa Vera Lumen', 'Studiosa di ecoliti', 'vera', [
    `Vive all'osservatorio di Monte Lume con quattromila pietre, e le saluta tutte. Il tè sta nella scarpa sinistra. La destra è nel forno.`,
    ['voci', `È stata lei a capire che cosa sono le ecoliti. Ha detto «ipotesi», e poi non ha più parlato fino a sera. La numero dodici le aveva fatto compagnia un inverno intero.`],
    ['lumi', `Non sa dire le bugie. È un difetto documentato. Ai bambini della Rocca piace molto.`]]],
  ['oreste', STRADA, 'oreste', 'Ser Oreste di Valdombra', 'Cavaliere errante', 'oreste', [
    `Settantun anni, e un ginocchio che prevede la pioggia. Sotto un pero, al Bivio di Sant'Orso, tiene il posto a un amico di nome Leandro. Nessuno lo ha mai visto, e nessun registro ne parla.`,
    `Leandro gli doveva undici monete e un cavallo. È così che Oreste sa che era vero: gli amici inventati, uno, li inventa puntuali.`,
    ['cento', `Aveva ragione lui. A Colle Ferro Leandro è morto al posto suo, e poi il mondo si è dimenticato di tutti e due i fatti. Tranne lui. Quarant'anni da solo, ad avere ragione.`]]],
  ['corvo', STRADA, 'corvo', 'Corvo', 'Spia di tutti', 'vera', [
    `Kharsa lo paga per sapere che cosa fa Valmora. Valmora lo paga per sapere che cosa fa Kharsa. Emette ricevuta a entrambe. A Monte Lume l'abbiamo trovato sopra una trave.`,
    ['vertice', `Le mappe sbagliate le dava lui, a tutti e due gli eserciti, perché si perdessero. Per anni. Certe volte ha funzionato, e nessuno lo ha mai saputo.`],
    ['corvoNome=0', `Da bambino aveva un altro nome. Lo tengo io, e non lo scrivo.`]]],
  ['ilaria', PONTE, 'ilaria', 'Capitana Ilaria Vesk', 'Comandante di Forte Falco', '', [
    `Mi ha trovato lei, mi ha dato un letto, una spada e questa sciarpa. Gioca a scacchi da sola, gira la scacchiera e perde. A cena apparecchia sempre due piatti e ne usa uno.`,
    ['fine', `Ponteluce l'ha bruciata lei, con i nostri soldati vestiti di rosso. Quarantuno morti, invece di trecentomila. Sa tutti i nomi. Non riesco a scrivere altro su questa riga.`],
    ['fine2', `Al valico ha detto «zero», come si dice il nome di qualcuno. Poi mi ha lasciato sulla neve un alfiere nero, consumato da una parte sola.`],
    ['fine3', `La dama in blu, al ballo, era lei. Ha gridato per avvertirci. Poi, sulla terrazza, ha canticchiato una ninna nanna che conosco e che nessuno mi ha mai insegnato.`],
    ['fine4', `È mia figlia. Mia e di Ione, nel primo mondo. Quando tutto è tornato indietro lei non aveva un posto dove tornare, ed è rimasta in piedi nella neve, a sei anni, con una sciarpa troppo lunga. Poi mi ha cercato. In tutti i mondi. Mi ha insegnato lei a camminare.`],
    ['r:ilaria', `Viene con noi. Cammina davanti, perché Nives la possa vedere. La treccia è storta, e adesso so di chi è la colpa.`]]],
  // --- Forte Falco e Ponteluce ---
  ['holt', PONTE, 'sergente', 'Sergente Holt', 'Istruttore della Compagnia', 'partenza', [
    `Grida per lavoro e per affetto, e il tono è lo stesso. Prima di lasciarci partire vuole vedere se ricordiamo da che parte si tiene una spada.`,
    ['fine', `Gli hanno dato un ordine che puzzava, e lui ha ancora il naso. Ha disertato con nove uomini, ed è arrivato al ponte in tempo.`],
    ['cap2', `Alla Rocca tiene il registro. Dice che quando scrivi il nome di uno, quello diventa tuo. È per questo che ne ha comprato uno più grosso.`],
    ['fine4', `Sul registro, adesso, mette la data due volte. «Per sicurezza», dice.`]]],
  ['ferrando', PONTE, 'cuoco', 'Ferrando', 'Cuoco del forte', 'm:cuoco|partenza', [
    `Stufato di rape. Prima che uno lo chieda: sì, anche domani. Non ha mai spiegato se odia noi o le rape.`,
    ['cap2', `È scappato con Holt e ha portato via le pentole. Le rape, dice, lo hanno seguito da sole.`]]],
  ['dario', PONTE, 'soldato', 'Dario', 'Sentinella', 'm:dario|partenza', [
    `Chiede la parola d'ordine anche a chi ha appena visto uscire dalla tenda. Accetta quasi qualsiasi risposta.`,
    ['varcoVisto', `Non è venuto via con noi. Spero che qualcuno, laggiù, ogni tanto gli dica di mangiare.`]]],
  ['petra', PONTE, 'soldatessa', 'Petra', 'Soldatessa', 'm:petra|partenza', [
    `Al cancello di Forte Falco sa sempre che cosa non ci è permesso sapere. Deve tre birre e una sedia all'oste di Ponteluce.`,
    ['fine2', `È venuta via con Holt. Al valico faceva la guardia al sentiero, e contava chi saliva. Quando siamo scesi ha contato di nuovo, e il numero era lo stesso.`]]],
  ['gualtiero', PONTE, 'oste', 'Gualtiero', 'Oste', 'm:oste|minieraOk', [
    `La sua locanda si chiama Il Ponte Storto. Il ponte è dritto. È la locanda che pende.`,
    ['cap2', `Alla Rocca ha riaperto: un telo, due casse e una promessa. Si chiama «Il Ponte Che Non C'è Più».`],
    ['cento', `Nel pozzo ci sono novantanove sue insegne, e su tutte la stessa macchia di vino. Lui dice che, se uno apre una locanda novantanove volte, vuol dire che era una buona idea.`]]],
  ['berto', PONTE, 'minatore', 'Berto', 'Capo dei minatori', 'minieraOk&!cap5', [
    `Comanda undici picconi. Conta sempre i suoi, prima di uscire.`,
    ['salvata=minatori', `Russa così forte che la grotta gli risponde. Vuole scavare alla Rocca una seconda uscita, una terza, e un bagno.`],
    ['salvata=celeste', `Era nel mulino. Adesso i suoi li conta Sara.`]]],
  ['bertoN', PONTE, 'vuoto', '', '', 'minieraOk&cap5', [
    `Su questa pagina c'è scritto «capo dei minatori». La calligrafia è la mia. Non so di chi parla.`]],
  ['ada', PONTE, 'mercante', 'Ada', 'Mercante', 'm:ada|sera', [
    `Vende tutto, tranne sé stessa e la pesa. La pesa perché è truccata.`, ['cap2', `La pesa l'ha salvata dal fuoco. Prima della cassa.`]]],
  ['mina', PONTE, 'fabbro', 'Mina', 'Fabbra', 'm:mina|sera', [
    `Suo padre forgiava spade, suo nonno zappe. Lei fa tutte e due le cose, e dorme male a giorni alterni.`,
    ['ritorno', `Goran ha guardato la sua incudine e ha detto «ah». Lei racconta che sta imparando tantissimo.`],
    ['cap5', `Da un po' lo chiama papà. Lui risponde «dopo», con la faccia di chi ha avuto un regalo.`]]],
  ['lina', PONTE, 'bimba', 'Lina', 'Sei anni e tre quarti', 'm:linagiorno|sera', [
    `Fa lanterne. Le fa quadrate, perché le tonde le scappano. Mi ha chiesto quanti quarti ho.`,
    ['cap2', `Ha perso un quarto nella strada, dice, e adesso ha quasi sette anni. Ogni sera dà la buonanotte al sasso grande, così non si offende.`],
    ['cap4', `Sul muro della Rocca ha disegnato ventuno quadratini di gesso, uno per ogni giorno che manca alla primavera. Ogni mattina ne colora uno di giallo.`],
    ['cap5', `Mi ha dato il suo gesso. «Se finiscono i giorni, ne disegni un altro.»`]]],
  ['pico', PONTE, 'bimbo', 'Pico', 'Assistente di Teo', 'm:picogiorno|sera', [
    `L'amico di Teo. Sa tenere un segreto per quasi quattro secondi. Da grande vuole fare il soldato.`,
    ['cap2', `Non vuole più fare il soldato. Ha un cacciavite suo. È un cucchiaio.`],
    ['dragan', `Da grande vuole fare il capitano. Quello che non scende.`]]],
  ['sara', PONTE, 'donna', 'Sara', 'Moglie di un minatore', 'm:saragiorno|sera', [
    `Da quando la miniera è crollata suo marito torna presto, e lei non sa se esserne contenta. È lei che mi ha spiegato le lanterne sul fiume.`]],
  ['ugo', PONTE, 'contadino', 'Ugo', 'Contadino', 'm:ugogiorno|sera', [
    `Ha vinto la gara delle zucche. Era l'unico iscritto, ma ha vinto. Il suo grano cresce storto, tutto verso le rovine, come se ascoltasse.`]],
  ['orso', PONTE, 'anziano', 'Maestro Orso', 'Il più vecchio di Ponteluce', 'm:orso|sera', [
    `Suo nonno teneva il conto delle guerre sul muro di casa. A un certo punto ha smesso, perché le tacche c'erano già.`]],
  ['finti', PONTE, 'soldato', 'Mercanti di stoffe', 'Forestieri alla locanda', 'm:stranieri', [
    `Taglio di capelli da caserma, calli da spada. «Stoffe pesanti», dicono.`,
    ['fine', `Erano della Compagnia. Ne conoscevo due.`]]],
  // --- Kharsa ---
  ['ruben', KHARSA, 'imperiale', 'Ruben', 'Lanciere della Terza Lancia', 'm:ruben3', [
    `A Vostrad tutti dicono che il tenente Vohl li ha traditi. A lui, prima di Ponteluce, aveva dato i guanti. Dice che fa freddo, per un traditore senza guanti.`,
    ['ot_nome', `L'ho ritrovato a Ponteluce, fermo, girato verso il ponte. Stava chiamando uno dei suoi. Il nome non c'era più. Adesso c'è.`]]],
  ['sarn', KHARSA, 'tribuno', 'Tribuno Sarn', 'Comandante di Kharsa', 'ballo', [
    `Ha riportato a casa quattromila uomini dal valico e li ha contati alla porta, uno per uno. Non balla.`,
    ['fine3', `Nel suo taccuino c'è la sua calligrafia che parla di un uomo che lui non ricorda. Gli ho rovinato il sonno. Mi ha ringraziato, crede.`],
    ['vertice', `Nel vetro della Vetraia ha visto un ragazzo, e ha detto: «Quello è mio figlio.» Non ha figli. Sapeva come si chiama.`],
    ['bianca', `È fermo sul ponte, con la bocca aperta a metà di un ordine. Da vicino si legge la parola. È «fermi».`]]],
  ['imperatore', KHARSA, '', 'L\'Imperatore', 'Signore di Kharsa', 'saya', [
    `Da dieci settimane parla ai suoi generali da dietro una tenda, sempre con le stesse parole.`,
    ['trono', `Dietro la tenda c'era una pietra con undici frasi. Lui era morto da dieci settimane, e nessuno aveva il coraggio di accorgersene.`],
    ['fine3', `Non lo ha ucciso nessuno. Aveva freddo. Chi era con lui gli ha tenuto la mano.`]]],
  ['fuochista', KHARSA, 'fuochista', 'Il fuochista', 'Caldaie di Vostrad', 'm:fuoch3|trono', [
    `Ogni volta che spegne una ciminiera suona una campanella. È usanza. Sta finendo la campanella. Suo nonno trovava ecoliti a cento metri, suo padre a trecento. Lui a novecento non ha trovato niente.`]],
  ['vedova', KHARSA, 'vedova', 'La donna in fila', 'Vostrad', 'm:vedova3|trono', [
    `Fa tre ore di coda ogni giorno per una razione di calore. Se finisce prima il calore, dice, almeno ha fatto amicizia con quella davanti.`]],
  // --- Valmora ---
  ['livia', LEGA, 'banchiera', 'Livia Corsaro', 'Banco di San Corsaro', 'ballo', [
    `Ha seppellito tre banche, due guerre e un marito, tutto con profitto. In pratica la Lega è lei. Chiama la guerra «una spesa».`,
    ['fine3', `In tutti i suoi registri c'è una firma che non sa leggere. Pensava di invecchiare.`],
    ['bianca', `È ferma sul ponte con i piedi staccati da terra. Non ha mai corso in vita sua. Stava correndo.`]]],
  ['cardo', LEGA, 'gabelliere', 'Cardo', 'Ufficio Esazioni', 'goran', [
    `Voleva da Goran undici anni di tassa sulle porte, in un paese dove non ci sono più i muri. Gli bastavano duemila spade, e pari.`,
    ['evasione', `L'ordine per far sparire Ottavia non era della Lega. Gliel'ha dato uno con un cappuccio. Non ricorda la faccia. Nessuno la ricorda mai.`]]],
  ['tipografo', LEGA, 'stampatoreC', 'Il tipografo', 'Ospite della Casa del Debito', 'm:stampatore', [
    `In prigione per una virgola: «la Lega non deve, pagare». L'ha fatto apposta.`]],
  ['nane', LEGA, 'gondoliere', 'Nane', 'Gondoliere', 'evasione', [
    `Rema a Portoventa. Ad Altariva rema suo cugino, che è sempre lui. È una questione di tasse.`]],
  ['elvira', LEGA, 'dama', 'Donna Elvira', 'Dama di Portoventa', 'evasione', [
    `Coltiva sonnolina sul davanzale. Tre petali, e suo marito smette di raccontarle della borsa.`,
    ['amalia', `Suo marito adesso ha un'opinione. È sbagliata, ma sono tutti molto fieri.`]]],
  ['bastiano', LEGA, 'impresario', 'Bastiano', 'Impresario teatrale', 'amalia', [
    `Dirige il Teatro delle Vanità. La sua prima attrice se n'è andata con sei spadaccini. In trent'anni di mestiere, dice, è il motivo più dignitoso.`]],
  // --- Sulla strada ---
  ['campanaro', STRADA, 'campanaro', 'L\'uomo con la maschera', '???', '', [
    `Lo sogno da sempre. Sta in cima a una torre, vicino a una corda, e mi fa domande a cui rispondo troppo in fretta.`,
    ['fine3', `Esiste. Era il consigliere di Kharsa e il consigliere di Valmora. Mi ha detto che li avevo tenuti tutti insieme fino a qui, e che lui non ci riusciva mai. Sembrava orgoglioso.`],
    ['cento', `Non è lui che comincia la guerra. È lui che la fa ricominciare.`],
    ['vetta', `Sono io. L'Aren del primo mondo. Ha suonato la campana per riportare indietro le persone che aveva perso, e ne ha perse altre, e l'ha suonata ancora. «Non fidarti di me» lo ha scritto lui. Era la cosa più gentile che gli venisse in mente.`]]],
  ['consigliere', STRADA, 'consiglio', 'Il consigliere', 'Accanto al trono, accanto al banco', 'ballo&!fine3', [
    `Un uomo con il cappuccio. Il tribuno Sarn ne ha uno e Livia Corsaro ne ha uno. Nessuno dei due ricorda quando l'ha assunto.`]],
  ['jun', STRADA, 'jun', 'Maestro Jun Hakuro', 'Il maestro di Saya', 'jun', [
    `Cammina sulla neve senza lasciare impronte. Ha sentito la campana da molto lontano, è venuto a risponderle, e ha perso la memoria per strada.`,
    ['fine3', `Vive alla Rocca. Vince sempre a mosca cieca e spazza l'ingresso. Un giorno ha lasciato un'impronta, e Saya l'ha guardata per un'ora.`]]],
  ['assistente', STRADA, 'assistente', 'L\'assistente', 'Osservatorio di Monte Lume', 'm:assist4|m:scorte4', [
    `Lavora per la dottoressa da sei anni. Crede che lei non se ne sia mai accorta. Mentre Vera è via legge il giornale alle pietre. Preferiscono la cronaca.`]],
  ['commissario', STRADA, 'commissario', 'Il commissario', 'Commissione per il Riscaldamento', 'vera', [
    `Dirige il primo ufficio che Kharsa e Valmora abbiano mai aperto insieme. Purtroppo serve a bruciare le pietre che cantano.`]],
  ['beppe', STRADA, 'recluta2', 'Beppe', 'Recluta di Valmora', 'm:reclK4', [
    `È quello in verde. Me ne ha parlato il suo collega in rosso, con cui divideva l'ufficio e il formaggio. Ha una bambina.`,
    ['bianca', `Sul ponte c'è un ragazzo con la balestra puntata verso il cielo. Ha chiuso gli occhi prima di tirare.`]]],
  ['pastora', STRADA, 'pastora', 'La pastora', 'Bivio di Sant\'Orso', 'oreste', [
    `Da quarant'anni porta il formaggio a Oreste e lo ascolta parlare di Leandro, senza crederci. Ha detto che forse deve delle scuse a un matto e a un morto.`]],
  ['telaio', STRADA, '', 'Il Telaio', 'In fondo alla torre', 'fine5pronto', [
    `Una macchina a cui hanno chiesto una cosa sola: non perdere nessuno. Ci prova da duemila anni. Ogni volta che ne perde troppi ricomincia da capo. Mi ha chiesto dove ha contato male.`]],
];

// --- Il mondo ---
export const CAPITOLI_MONDO = ['Luoghi', 'Popoli e poteri', 'Storia e usanze', 'Parole'];
const [LUO, POP, STO, PAR] = CAPITOLI_MONDO;
export const MONDO = [
  ['marca', LUO, 'La Marca', '', [
    `La terra fra l'Impero di Kharsa e la Lega di Valmora. Colline, un fiume, molti ponti. Ogni trent'anni qualcuno la attraversa con un esercito e poi si scusa per il fango.`]],
  ['falco', LUO, 'Forte Falco', '', [
    `Qualche decina di brande, un pozzo, un campo per farsi male in modo ordinato. È il posto dove sono cresciuto. Da fuori sembra piccolo. Anche da dentro.`,
    ['cap2', `Non ci possiamo più tornare. Sogno la mia branda più spesso di quanto dormissi quando ce l'avevo.`]]],
  ['sussurri', LUO, 'Bosco dei Sussurri', 'boscoVisto', [
    `Le guide dicono di non rispondere, se ci si sente chiamare. Nives sostiene che è il vento. Però non risponde neanche lei.`]],
  ['ponteluce', LUO, 'Ponteluce', 'villaggioVisto', [
    `Un villaggio di minatori e contadini, diviso in due dal fiume. Un ponte, una locanda storta, un mulino.`,
    ['fine', `Bruciato in una notte. Quarantuno morti. Chi è rimasto adesso vive dietro la cascata.`],
    ['bianca', `Dove c'era il mulino ora c'è una torre bianca. Intorno ci sono tutte le Ponteluce insieme: quella bruciata, quella intatta, quelle che non ho mai visto. Il tempo non passa più. Si è seduto.`]]],
  ['miniera', LUO, 'Miniera di Ponteluce', 'minieraVista', [
    `Dà ecoliti da tre generazioni. Un crollo ha aperto un passaggio verso qualcosa di molto più vecchio. I cristalli pulsano a tempo, come se da qualche parte qualcuno battesse le dita.`]],
  ['rovine', LUO, 'Rovine senza nome', 'rovineViste', [
    `Niente polvere, niente ragnatele. Sembra che qualcuno le spazzi. Latta dice che questo luogo aveva un nome e che il nome è stato rimosso.`,
    ['custode', `Tre piedistalli: il sole, la luna, la campana. Un custode di pietra. E in fondo una capsula di vetro, con dentro una persona.`]]],
  ['rocca', LUO, 'La Rocca Sommersa', 'cap2', [
    `Una grotta grande come una piazza, dietro una cascata che non è su nessuna mappa. La mappa l'ho fatta io, e la cascata l'ho lasciata fuori. Eravamo in cinquantatré.`,
    ['ritorno', `Ha delle porte, un orto e una fucina. Holt dice che è il miglior forte che abbia mai avuto, e che non è un forte.`],
    ['aperta=true', `Una notte abbiamo tenuto accesa la luce per chi passava. Adesso ci stiamo stretti. Si sta più caldi.`],
    ['aperta=false', `Una notte abbiamo tenuto spenta la luce mentre passava della gente. Sul sentiero, il mattino dopo, c'erano ancora le impronte.`],
    ['fine3', `C'è anche una locanda con il tetto. Il tetto è una vela. Quando c'è vento, la clientela si sposta un po' a sinistra.`]]],
  ['stele', LUO, 'La stele', 'cap2', [
    `In fondo alla Rocca. Duemila anni, venti righe, venti spazi per venti nomi. Quando qualcuno si unisce a noi il suo si accende. In basso, sotto il muschio, c'è un'altra scritta, incisa in fretta: «Non fidarti di me.»`,
    ['fine2', `L'ultima riga, quella spenta, dice «Ilaria».`],
    ['cap5', `Corvo l'ha capito prima di tutti: non è un monumento. È una serratura.`]]],
  ['brina', LUO, 'Selva di Brina', 'brinaVista', [
    `La neve non cade: resta sospesa, come se ci stesse pensando. Gli animali che hanno bevuto la polvere della trivella hanno gli occhi lucidi, e non dormono più.`]],
  ['varco', LUO, 'Varco Grigio', 'varcoVisto', [
    `Undici anni fa c'era una festa. Poi è arrivata la Compagnia del Martello. Restano porte senza case e case senza tetto, ventisei famiglie sotto le lapidi, e un'incudine.`]],
  ['portoventa', LUO, 'Portoventa', 'portoVisto', [
    `Il porto della Lega. Si paga per entrare, si paga per sostare, si paga per lamentarsi del prezzo. I lampioni restano accesi anche di giorno: spegnerli, a quanto pare, abbassa il valore delle case.`,
    ['foscoVisto', `La Casa del Debito è la prigione di chi non paga. Il letto costa due corone al giorno, così il debito non finisce mai.`]]],
  ['valico', LUO, 'Valico di Brina', 'valicoVisto', [
    `L'unica strada fra i due eserciti, d'inverno. La neve l'avevano tolta con una macchina.`,
    ['fine2', `Quella notte non morì nessuno. Adesso al posto del passo c'è un muro bianco alto come tre case, fino a primavera.`]]],
  ['malanotte', LUO, 'La Malanotte', 'dragan', [
    `L'aeronave di Dragan. Il timone tira un po' a sinistra. Goran l'ha raddrizzata guardandola male, Mina ci ha messo quarantamila chiodi.`]],
  ['vostrad', LUO, 'Vostrad', 'saya', [
    `La capitale di Kharsa. Cento ciminiere, sette accese. La gente fa la fila per una razione di calore e porta il numero scritto sul polso, col carbone.`,
    ['trono', `Da quando siamo ripartiti, delle sette ne fumano sei.`]]],
  ['altariva', LUO, 'Altariva', 'amalia', [
    `La capitale della Lega: marmo, canali, luci ovunque. Al Teatro delle Vanità si ride della principessa. La principessa è quella che ride meglio.`]],
  ['specchi', LUO, 'Palazzo dei Cento Specchi', 'ballo', [
    `Su un'isola, in mezzo al lago, a mezza strada fra le due capitali. Ci si firmano le tregue. Gli ospiti non devono toccare gli specchi: poi le impronte restano dalla parte sbagliata.`,
    ['fine3', `Gli specchi si sono rotti tutti in una notte. Qualcuno, ho sentito dire, ha già rimesso i vetri nelle cornici.`]]],
  ['lume', LUO, 'Monte Lume', 'vera', [
    `Un osservatorio in cima a una montagna di neve. I cassetti dal novecento al milleuno stanno litigando, e non vanno toccati.`]],
  ['bivio', LUO, 'Bivio di Sant\'Orso', 'oreste', [
    `Un pero, una pastora, due strade. I carri rossi arrivano da una parte e i verdi dall'altra, e tutti chiedono la stessa indicazione.`]],
  ['vetraia', LUO, 'La Vetraia', 'voci', [
    `Una foresta di ecolite: tronchi, foglie, tutto. Di notte parla. Chi c'è entrato da giovane racconta soltanto: «Mi hanno chiesto come sto.»`,
    ['fine4', `Abbiamo cantato, e la foresta ha cantato con noi. Poi chi c'era dentro è andato a casa.`]]],
  ['pozzo', LUO, 'Il Pozzo degli Anni', 'cento', [
    `Sotto il tronco più grande. Novantanove strati di vetro, uno per mondo, tutti dello stesso spessore: vent'anni l'uno, più o meno. In fondo, appesi in fila, novantanove martelli di Brando.`]],
  ['torre', LUO, 'La torre bianca', 'bianca', [
    `Bianca, senza una giuntura e senza una finestra. La sogno da quando sono nato. Nessuno l'ha costruita. È come se avesse smesso di nascondersi.`,
    ['porte', `Dentro ci sono novantanove porte, una per ogni mondo che c'è stato. Il Campanaro li ha tenuti tutti.`]]],
  // --- Popoli e poteri ---
  ['kharsa', POP, 'Impero di Kharsa', '', [
    `Ferro, freddo e disciplina. Da piccolo li chiamavo «quelli in rosso». Vogliono le ecoliti perché le hanno finite.`,
    ['saya', `A Vostrad ho visto gente bruciare le sedie. Da lontano non si vedeva.`]]],
  ['valmora', POP, 'Serenissima Lega di Valmora', '', [
    `Canali, banche e bandiere verdi. Vogliono le ecoliti perché le hanno già promesse a qualcuno.`,
    ['portoVisto', `La governa una principessa. In teoria. In pratica la governa chi le tiene i conti.`]]],
  ['compagnia', POP, 'Compagnia del Falco', '', [
    `La mia gente: soldati, esploratori e un cuoco, in mezzo fra l'Impero e la Lega. Teniamo d'occhio il confine e disegniamo mappe. La spilla con il falco ce l'ho da quando avevo dodici anni.`,
    ['fine', `Sotto le divise rosse, a Ponteluce, c'era la stessa spilla. La mia la porto ancora. Certe mattine ci penso un po', prima di metterla.`]]],
  ['martello', POP, 'Compagnia del Martello', 'goran', [
    `Mercenari. Undici anni fa, a Varco Grigio, li pagarono per non lasciare testimoni. Non esiste più. Quelli che la ricordano, di solito, non dormono.`]],
  ['lancia', POP, 'La Terza Lancia', 'sera', [
    `Il reparto di Kasimir. Regola: niente saccheggi, niente prigionieri maltrattati, rapporto scritto entro sera.`,
    ['fine2', `La danno per scomparsa nella Marca, e a Vostrad per traditrice. Non è né l'una né l'altra cosa.`]]],
  ['gilda', POP, 'La Gilda', 'zairaFine', [
    `I ladri organizzati della Marca. Hanno un regolamento, una cassa comune e una pessima opinione di Zaira, che la cassa l'ha presa.`]],
  ['vetroS', POP, 'Scuola di Vetro', 'c:dita|c:lame', [
    `Prendono i bambini con le mani svelte e insegnano loro serrature, cuciture e silenzio. Zaira ne è scappata. Fosco ne è uscito diplomato.`]],
  ['banco', POP, 'Banco di San Corsaro', 'portoVisto', [
    `Sulla porta c'è scritto: «Ogni cosa ha un prezzo. Il primo è entrare.» Presta soldi a mezza Marca, e poi le manda Cardo.`]],
  ['inquisizione', POP, 'L\'Inquisizione', 'selene', [
    `A Kharsa dà la caccia ai bugiardi. Per legge non può sospettare dell'Imperatore. Selene lo ha trovato molto scomodo.`]],
  ['commissione', POP, 'Commissione per il Riscaldamento', 'vera', [
    `Un ufficio in comune fra le due capitali, nato dopo la tregua. Vuole bruciare la Vetraia nelle stufe: mille anni di calore. Per scaldarsi ha portato i cannoni.`]],
  // --- Storia e usanze ---
  ['lanterne', STO, 'Festa delle Lanterne', 'seraVista', [
    `A Ponteluce, una sera all'anno, si affida al fiume una lanterna per ogni persona che manca. Così sanno la strada.`,
    ['bianca', `Una di quelle lanterne non è mai arrivata. È ferma sopra l'acqua da allora, ancora accesa.`]]],
  ['guerre', STO, 'Le guerre', 'm:orso|sera', [
    `Trent'anni fa. Cinquanta prima. Prima ancora, anche. Maestro Orso ne tiene il conto, e il conto torna fin troppo bene.`,
    ['cento', `Non erano guerre diverse. Era la stessa, che ricominciava.`]]],
  ['notteP', STO, 'La notte di Ponteluce', 'fine', [
    `Kharsa dà la colpa alla Marca. Valmora dà la colpa a Kharsa, ed è entrata in guerra con due mesi di anticipo. L'inverno, così, ha fermato tutti ai valichi. Era quello il piano. Io c'ero, e non riesco a chiamarlo un piano.`]],
  ['tregua', STO, 'La Tregua d\'Inverno', 'piano3|ballo', [
    `Si firma nella notte più lunga dell'anno, con musica e buone maniere. L'invito è una lastra di vetro. Vale fino a primavera.`]],
  ['colleferro', STO, 'Colle Ferro', 'oreste', [
    `Una battaglia di quarant'anni fa. Nei libri occupa tre righe. Manca un nome, e un vecchio cavaliere lo ripete ogni mattina, per non perderlo.`]],
  ['volte', STO, 'Le novantanove volte', 'cento', [
    `La guerra finisce male. Suona una campana. Il mondo torna indietro di vent'anni e ricomincia: stesso ponte, stessa locanda, stessa macchia di vino. Con questa sono cento.`,
    ['cap5', `Il filo per ricominciare erano i morti. Noi li abbiamo lasciati andare, ed era giusto. Adesso la macchina prende i vivi: un nome alla volta, come se non ci fossero mai stati.`]]],
  ['costruttori', STO, 'Chi l\'ha costruita', 'fine5pronto', [
    `Erano in pochi e faceva freddo. Avevano perso un bambino, e non volevano che succedesse più. Tutto qui. Non erano cattivi. Avevano solo chiesto troppo a una macchina che non sapeva dire di no.`]],
  // --- Parole ---
  ['ecoliti', PAR, 'Ecoliti', '', [
    `Pietre che fanno luce e calore. Ci si accendono le stufe, i lampioni e, purtroppo, i cannoni. Una volta usate non pesano più niente.`,
    ['vera', `La dottoressa Vera le ha pesate prima e dopo. Qualcosa, prima, c'era. Non sa dove l'ha messo.`],
    ['voci', `Sono ricordi. Quello che resta di chi è morto in un mondo che non c'è più. Si raffredda e diventa vetro.`],
    ['lumi', `Se glielo chiedi, e loro vogliono, non si consumano. Bisogna chiedere una per una.`]]],
  ['eco', PAR, 'Eco', '', [
    `La forza che usiamo nelle arti: curare, gelare, far tremare la terra. A Forte Falco insegnano che è come il fiato: si finisce, e poi torna.`,
    ['fine3', `Si chiama Eco anche una persona che non dovrebbe essere qui, e invece c'è. Come Mela.`]]],
  ['risonanza', PAR, 'Risonanza', '', [
    `Quando ci si fida gli uni degli altri, in battaglia, i colpi cominciano a somigliarsi. Holt la chiama disciplina. Nives la chiama incoscienza con metodo.`]],
  ['campana', PAR, 'La campana', '', [
    `C'è solo nel mio sogno. Eppure, quando mi sveglio, mi fischiano le orecchie.`,
    ['jun', `Saya la cerca, Jun l'ha seguita, Ione se ne ricorda. Per essere un sogno la conosce troppa gente.`],
    ['cento', `Quando suona, il mondo ricomincia.`],
    ['cap5', `Questa volta ha suonato da sola.`]]],
  ['sonnolina', PAR, 'Sonnolina', 'sonnolina', [
    `Un fiore da davanzale. Tre petali in una zuppa e una guardia dorme fino al cambio. Fosco raccomanda di non superare i tre: per il sapore.`]],
  ['mietitore', PAR, 'Mietitore', 'fine2', [
    `La macchina del valico. Mangiava ecoliti e scaldava la montagna. Quando l'abbiamo aperta le luci sono uscite senza fretta. Ho sentito ridere una donna, e un bambino che chiamava un cane.`]],
  ['voce', PAR, 'Voci', 'voci', [
    `Certi cristalli viola, sparsi per la Marca, si possono ascoltare. Non chiedono niente. Raccontano una cosa piccola e poi stanno meglio.`]],
  ['telaioP', PAR, 'Il Telaio', 'bianca', [
    `Il nome della macchina dentro la torre. Tesse il tempo, con un filo per ogni vita. Quando il disegno viene male lo disfa.`]],
];
// Le voci visibili adesso, con le righe già sbloccate
const righe = R => R.map(r => typeof r === 'string' ? r : vale(r[0]) ? r[1] : null).filter(Boolean);
export const persone = () => PERSONE.filter(p => vale(p[5])).map(([id, g, look, nome, ruolo, , R]) => ({ k: 'p.' + id, id, look, nome, ruolo, gruppo: !g || S.roster?.[id] || S.flags.tenuti?.[id] ? (id === 'campanaro' ? STRADA : GRUPPI[0]) : g, righe: righe(R) }));
export const mondo = () => MONDO.filter(m => vale(m[3])).map(([id, g, nome, , R]) => ({ k: 'm.' + id, id, nome, gruppo: g, righe: righe(R) }));
// Segni di novità: S.letto ricorda quante righe di ogni voce sono già state viste. Una partita di prima parte tutta letta, per non segnalare cose che si sanno già.
export const tutte = () => [...persone(), ...mondo()];
export function preparaDiario() { if (S.letto) return; S.letto = {}; if (S.flags.missione) for (const v of tutte()) S.letto[v.k] = v.righe.length; }
export const nuova = v => (S.letto?.[v.k] || 0) < v.righe.length;
export const leggi = v => { (S.letto ||= {})[v.k] = v.righe.length; };
export const novita = L => L.filter(nuova).length;
// Chi sta parlando e dove siamo: si legge anche a metà di un dialogo
export const DOVE = { ufficio: 'falco', forte: 'falco', bosco: 'sussurri', ponteluce: 'ponteluce', locanda: 'ponteluce', bottegaP: 'ponteluce', fucinaP: 'ponteluce', mulinoP: 'ponteluce', casaSara: 'ponteluce', casaUgo: 'ponteluce', miniera: 'miniera', rovine: 'rovine', santuario: 'rocca', rocca: 'rocca', brina: 'brina', varco: 'varco', portoventa: 'portoventa', cella: 'portoventa', casaMeta: 'portoventa', casaAcqua: 'portoventa', casaStufa: 'vostrad', casaGiochi: 'vostrad', casaMirta: 'altariva', casaBuca: 'altariva', valico: 'valico', aeronave: 'malanotte', vostrad: 'vostrad', caldaie: 'vostrad', tronoK: 'vostrad', casavohl: 'vostrad', altariva: 'altariva', teatro: 'altariva', circo: 'altariva', specchi: 'specchi', galleria: 'specchi', terrazza: 'specchi', lume: 'lume', studio: 'lume', bivio: 'bivio', vetraia: 'vetraia', cuore: 'vetraia', pozzo: 'pozzo', ponteB: 'ponteluce', casaP: 'ponteluce', scala: 'torre', porte: 'torre', vetta: 'torre', telaio: 'torre' };
export const adesso = (map, looks) => { const P = persone(), L = looks.map(k => P.find(p => p.look === k)).filter(Boolean), m = mondo().find(v => v.id === DOVE[map]); return [...L.slice(0, 5), ...(m ? [m] : [])]; };
