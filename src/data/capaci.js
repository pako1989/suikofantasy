// «Chi ci pensa?»: nei luoghi pericolosi della storia principale c'è un ostacolo che Aren da solo non supera. Lo toglie di mezzo un compagno della squadra, a modo suo. ATTENZIONE: contiene la trama.
// Per ogni mappa: posto (x, y), disegno chiuso e aperto (`k` e `a`, in art/propsC.js), che cosa si vede, che cosa servirebbe, chi può farlo e come, che cosa c'è dietro, che cosa resta da guardare.
// Nessun compagno è sbagliato: il premio è lo stesso, cambia la scena. Chi non ha nessuno di adatto può cambiare squadra dal menu e tornare. Chi ci ha pensato sta in S.flags.capaci[mappa].
// Un testo può essere una funzione. Le battute valgono nel momento della storia in cui ci si passa: prima di scrivere, guardare chi c'è già e che cosa si sa. Prova: test/capaci.cjs.
import { S } from '../state.js';
import { CHARS } from './chars.js';
import '../art/propsC.js';
import { ui } from '../ui.js';
import { D, F } from './story.js';
import { VESTI } from './incarichi.js';

export const CAPACI = {
  bosco: { x: 12, y: 18, k: 'zainoQ', a: 'zainoQA', t: 'Uno zaino sul ramo', premio: { tisana: 2 }, verbo: 'Guarda',
    vede: `| Uno zaino pende da un ramo, molto più in alto di quanto uno zaino dovrebbe stare. Oscilla piano. Non c'è vento.`, serve: 'qualcuno che sappia lanciare, o qualcuno che sappia scuotere',
    chi: {
      nives: `nives n| Una benda, un sasso, un nodo.\n| Nives fa girare il sasso due volte. Alla terza la benda si avvolge alla cinghia, come se l'avesse chiamata.\naren s| Dove hai imparato?\nnives n| In infermeria. Certi pazienti scappano.`,
      brando: `brando n| Ci parlo io.\n| Brando appoggia la spalla al tronco e gli dice qualcosa a bassa voce. Poi spinge. Cadono lo zaino, tre pigne e un nido vuoto.\naren n| Che cosa gli hai detto?\nbrando g| Che gli devo dei soldi. Ha tremato.` },
    dentro: `| Dentro c'è un'erba avvolta nella carta, e un biglietto: «Se lo leggi, sei più alto di me.»`, poi: c => `| Il ramo è tornato al suo posto. ${c === 'brando' ? 'Il tronco è un po\' più storto di prima.' : 'Ci è rimasto un filo di benda, annodato bene.'}` },

  miniera: { x: 37, y: 18, k: 'portinaQ', a: 'portinaQA', t: 'Il ripostiglio dei minatori', premio: { bomba: 2, pozione: 2 }, verbo: 'Guarda',
    vede: `| Una porticina di assi, e davanti un carrello pieno di sassi, messo di traverso. Sulla porta c'è scritto: «Attrezzi. Chi non rimette a posto fa il turno di notte.»`, serve: 'qualcuno di forte, qualcuno di magro, o qualcuno che capisca le ruote',
    chi: {
      brando: `brando n| Quanto peserà. Due quintali?\naren n| Almeno.\nbrando n| Ho portato in spalla di peggio. Ho portato in spalla un creditore svenuto.\n| Il carrello si sposta di un passo, e Brando resta un momento piegato, a far finta di allacciarsi uno stivale.`,
      zaira: `zaira n| È una fessura di un palmo.\naren n| Appunto.\nzaira g| Appunto.\n| Espira tutta l'aria che ha. Un attimo dopo la porta si apre da dentro.\nzaira n| La gente chiude le porte. Le fessure, mai.`,
      latta: `teo n| È la ruota dietro. Si è messa di traverso. Latta, tieni su.\nlatta n| TENGO SU.\n| Teo sparisce sotto il carrello con una pinza in bocca. Si sentono tre colpetti, e poi una parola che a quattordici anni non dovrebbe conoscere.\nlatta n| NON L'HO REGISTRATA.`,
      nives: `nives n| I cunei, guarda. Hanno bloccato le ruote perché non scivolasse addosso a qualcuno.\n| Ne toglie uno col manico del bisturi, e si sposta. Il carrello ci pensa, poi scende da solo di due passi.\nnives n| Era una steccatura. Le steccature si tolgono, prima o poi.` },
    dentro: `| Gli attrezzi sono tutti al loro posto. Su ogni gancio c'è un nome. Sotto l'ultimo, una cassetta: «Per chi viene a cercarci.»`, poi: () => `| Il ripostiglio, aperto. I ganci sono in ordine. Nessuno, qui, ha mai fatto il turno di notte.` },

  rovine: { x: 29, y: 18, k: 'lastraQ', a: 'lastraQA', t: 'La lastra', premio: { pozione2: 2, tisana: 1 }, verbo: 'Guarda',
    vede: `| Una lastra di pietra chiude una nicchia. Non ha maniglia né cardini. Ha solo una riga sottilissima tutto intorno, come se l'avessero disegnata.`, serve: 'mani molto fini, o molto testarde',
    chi: {
      nives: `nives n| Dammi luce.\n| Passa il bisturi nella riga, da un angolo all'altro, senza fretta. La polvere esce in un filo solo, come da un taglio pulito.\nnives n| Ecco. Adesso respira.\naren n| La pietra?\nnives n| Tu. Stavi trattenendo il fiato.`,
      brando: `brando n| Leva lunga, pazienza corta.\n| Infila l'accetta nella riga e si siede sul manico. Non succede niente. Poi la pietra sospira.\nbrando f| Visto? Bastava il mio passato.\naren n| Il tuo peso.\nbrando n| È quello che ho detto.`,
      zaira: `| Zaira toglie i guanti e appoggia i polpastrelli sulla pietra. Chiude gli occhi.\nzaira n| Un peso, a sinistra. Uno a destra. Sono una bilancia.\n| Spinge in due punti, con due dita. La lastra scivola via senza fare rumore.\nzaira n| Chiunque l'abbia costruita, non voleva tenere fuori la gente. Voleva tenere fuori la gente con fretta.`,
      latta: `latta n| QUESTA PIETRA MI SEMBRA DI CONOSCERLA.\nteo n| È una pietra.\nlatta n| ANCH'IO SONO UNA LAMIERA.\n| Latta avvicina la luce del petto. La riga si accende, piano, tutto intorno. Poi la lastra si sposta da sola.\nteo s| ...Questa me la segno.` },
    dentro: `| Nella nicchia ci sono due vasetti sigillati e una pietra liscia. Nella polvere, accanto, l'impronta di una mano. È della misura della tua.`, poi: () => `| La nicchia, vuota. L'impronta nella polvere c'è ancora. Non hai provato ad appoggiarci la mano. Ci hai solo pensato.` },

  brina: { x: 18, y: 22, k: 'cassaGh', a: 'cassaGhA', t: 'La cassa nel ghiaccio', premio: { pozione2: 3, sale: 1 }, verbo: 'Guarda',
    vede: `| Una cassa della Compagnia, chiusa nel ghiaccio come una mosca nell'ambra. Si legge la scritta: «Fragile». L'inverno non sa leggere.`, serve: 'qualcuno che conosca il freddo, o qualcuno che conosca i martelli',
    chi: {
      runa: `runa n| Il ghiaccio vecchio è blu. Questo è bianco. È di quest'anno.\n| Grigio raspa in un punto solo, sempre quello. Il ghiaccio si apre come una buccia.\nruna f| Dice che ci nascondeva le ossa, da piccolo. Nel ghiaccio. Le trova ancora.`,
      brando: `brando n| Fragile. Anch'io ho un cartello così, da qualche parte.\n| Batte il manico dell'accetta tutto intorno, piano, come si batte un uovo. Poi un colpo solo.\naren s| È intera!\nbrando n| In locanda si impara. I bicchieri costano.`,
      goran: `goran n| Crepa.\naren n| Dove?\ngoran n| Lì.\n| Un colpo di martello. Uno. Il ghiaccio cade in quattro pezzi uguali, e la cassa non si è nemmeno spostata.`,
      fosco: `fosco n| Sale, giovane Aren. Il ghiaccio e il brodo hanno lo stesso punto debole.\n| Ne lascia cadere un pizzico su ogni angolo, dall'alto, come su un arrosto. Poi aspetta, con le mani dietro la schiena. Il ghiaccio comincia a gocciolare.\nfosco f| Mai avere fretta con ciò che si vuole servire intero.`,
      kasimir: `kasimir n| A casa mia, d'inverno, si apriva così il pozzo. Permettete.\n| Appoggia la punta della lancia, chiede scusa al ghiaccio, e spinge. Si sente un suono lungo, da una parte all'altra della radura.\nkasimir f| Mia sorella diceva che era il pozzo a sbadigliare.`,
      dragan: `dragan f| Una volta ho tirato fuori così un'intera contessa!\naren s| Dal ghiaccio?\ndragan n| Dalla vasca. Ma il principio è quello.\n| Versa mezza fiaschetta sulla cassa e ci avvicina un fiammifero. C'è una fiammata azzurra, e un odore di grappa che si sente fino alla Rocca.` },
    dentro: `| Unguenti, e un sacchetto di sale. Sul coperchio, dall'interno, qualcuno ha scritto col gesso: «Mancano due calzini. Indagare.»`, poi: () => `| Il posto dove c'era la cassa. La neve non ha ancora deciso se riempirlo.` },

  varco: { x: 22, y: 9, k: 'usciaQ', a: 'usciaQA', t: 'Una porta ancora chiusa', premio: { tisana: 3, pozione2: 1 }, verbo: 'Guarda',
    vede: `| Di questa casa è rimasta in piedi solo la cantina, con la sua porta. È chiusa da dentro. Undici inverni fa qualcuno ha tirato il chiavistello, ed è uscito da un'altra parte.`, serve: 'qualcuno che sappia di porte, o qualcuno con le mani grandi',
    chi: {
      goran: `| Goran guarda la porta a lungo. Poi passa il pollice sul cardine in alto.\ngoran n| Mio.\n| Sfila il perno con due dita, come si toglie una spina a un bambino. La porta gli resta in mano, e lui la appoggia al muro. Dritta.\ngoran n| Era della maestra.`,
      brando: () => F('goran') ? `brando n| La faccio io.\n| Non usa l'accetta. Mette la spalla, e spinge piano, finché il legno cede.\nbrando t| Quella notte le porte le aprivamo in un altro modo.\n| Raccoglie il chiavistello e lo mette in tasca. Nessuno gli chiede perché.` : `brando n| La faccio io.\n| Non usa l'accetta. Mette la spalla, e spinge piano, finché il legno cede. Poi resta lì, con la mano sulla porta.\naren n| Tutto bene?\nbrando n| Spifferi.`,
      runa: `runa n| Grigio dice che sotto c'è aria.\n| Il lupo gira dietro la casa. Dopo un po' si sente raspare, poi un tonfo, e la porta si apre da dentro. Ha il muso pieno di terra e l'aria di uno che bussava.\nruna f| Dice: prego.`,
      ione: `| Ione bussa. Tre colpi, piano.\naren n| Ione. Non c'è nessuno.\nione n| Lo so. Ma loro non lo sanno.\n| Aspetta un momento, educatamente. Poi il chiavistello, che era solo ruggine, si sbriciola.\nione f| Grazie. Facciamo presto.`,
      kasimir: `kasimir n| Una porta chiusa da dentro si apre con il dorso della mano. È la prima cosa che insegnano. La seconda è non farlo mai.\n| Dà un colpo solo, sopra il chiavistello. La porta si apre.\nkasimir c| Oggi la seconda la salto.` },
    dentro: `| Barattoli, in fila. Erbe secche, un po' di unguento. Su ogni etichetta la stessa mano ha scritto l'anno. L'ultimo è quello giusto: era per l'inverno dopo.`, poi: () => `| La cantina, aperta. I barattoli che non servivano li avete lasciati in fila. Qualcuno ci teneva.` },

  cella: { x: 13, y: 7, k: 'pegniQ', a: 'pegniQA', t: 'L\'armadio dei pegni', premio: { pozione2: 3, bomba: 1 }, verbo: 'Guarda',
    vede: `| Un armadio di ferro, con tre serrature e un cartellino: «Effetti personali dei debitori. Si restituiscono a debito saldato.» La polvere sul cartellino è più vecchia del cartellino.`, serve: 'qualcuno che conosca le serrature, o i cardini, o il regolamento',
    chi: {
      zaira: `zaira n| Tre serrature. Che carini.\naren n| È difficile?\nzaira n| Una serratura è una domanda. Tre serrature sono una persona insicura.\n| Le apre tutte e tre in meno tempo di quanto ci vuole a leggere il cartellino. Poi richiude la seconda. E la riapre.\nzaira g| Quella mi era piaciuta.`,
      goran: `goran n| Davanti tre serrature.\n| Gira intorno all'armadio, appoggia il martello sul cardine e dà un colpo. Lo sportello si apre dall'altra parte.\ngoran n| Dietro, due chiodi.\naren n| Nessuno guarda mai i cardini?\ngoran f| Nessuno.`,
      runa: `runa n| Grigio dice che la chiave è nel secchio.\naren s| Come fa a saperlo?\nruna n| L'uomo che ci ha messo la mano mangiava aringhe.\n| È in fondo al secchio, sotto lo straccio. Apre tutte e tre le serrature. Chi ha comprato l'armadio ha risparmiato sulle chiavi.`,
      kasimir: () => `| Kasimir bussa sullo sportello, si schiarisce la voce e legge il cartellino a voce alta, come un ordine.\nkasimir n| «Si restituiscono a debito saldato.» Di quale debito si tratta?\naren n| Non lo so. ${F('kasimirCella') ? 'Del tuo, anche.' : 'Di tutti.'}\nkasimir d| Allora lo considero saldato.\n| E infila la punta della lancia nella fessura.`,
      nives: `nives n| Le serrature sono come le costole. Se spingi dove fa male, si chiudono di più.\n| Lavora col bisturi per un minuto buono, insultando l'armadio a bassa voce. Al quinto insulto cede.\nnives n| Funziona anche con Aren.` },
    dentro: `| Scarpe, occhiali, una bambola, un mazzo di chiavi di case che non ci sono più.
| Le rimettete fuori, sul tavolo, in fila: chi passa le riconoscerà. Gli unguenti, e un'ecolite di quelle che scoppiano, invece erano delle guardie.`, poi: () => `| L'armadio, aperto e vuoto. Sul cartellino qualcuno ha corretto una parola: «Si sono restituiti».` },

  valico: { x: 20, y: 10, k: 'slittaQ', a: 'slittaQA', t: 'La slitta sotto la neve', premio: { pozione3: 2, tisana: 1 }, verbo: 'Guarda',
    vede: `| Dalla neve spunta il pattino di una slitta. Il resto è sotto, e sopra c'è un cornicione bianco che pende come un sopracciglio. Basta poco, e viene giù tutto.`, serve: 'qualcuno che legga la neve, o qualcuno che non abbia fretta',
    chi: {
      runa: `runa n| Zitti tutti.\n| Grigio mette una zampa, aspetta, mette l'altra. Arriva alla corda, la prende coi denti e torna indietro sulle sue impronte. Esatte.\nruna f| Un lupo non passa mai due volte nella neve. Passa una volta sola, due volte.`,
      brando: `brando n| La corda datela a me. E non starnutite.\n| Tira piano, un palmo alla volta, con la faccia di uno che toglie una teglia dal forno senza presine.\nbrando n| Con la neve è come coi creditori. Mai farle capire che te ne stai andando.`,
      goran: `| Goran pianta il martello nella neve, di traverso, e ci lega la corda. Poi si siede.\naren n| E adesso?\ngoran n| Adesso aspetti.\n| La corda si tende da sola, col peso. Un palmo. Un altro. In dieci minuti la slitta è fuori, e nessuno ha tirato niente.`,
      ottavia: `ottavia n| Cede a sinistra. Quindi la si fa cedere a sinistra, prima, da lontano.\naren n| E se cede a destra?\nottavia n| Allora ho torto, e nessuno potrà rimproverarmelo.\n| Lancia una palla di neve. Una. Il cornicione scende con garbo, tutto a sinistra, e la slitta resta scoperta.\nottavia f| Applaudite pure. Piano.`,
      kasimir: `kasimir n| È una slitta di Kharsa. Ha una fune di riserva sotto il pattino. Sempre a destra.\n| Si sdraia, allunga un braccio nella neve fino alla spalla, e la trova. Tirando quella, la slitta scivola fuori come da un cassetto.\nkasimir n| Chi le costruisce sa che prima o poi si resta sotto. È un Impero molto previdente, con le slitte.`,
      fosco: `fosco n| Un soufflé. La neve è un soufflé, giovane Aren. Guai a chi sbatte lo sportello.\n| Cammina sul cornicione con le mani aperte e le punte dei piedi. Torna con la corda in mano e nemmeno un fiocco sulle spalle.\nfosco c| Ventidue anni a entrare nelle stanze senza farmi sentire. Almeno serve a qualcosa.` },
    dentro: `| Medicine, avvolte in coperte di tutti e due i colori. Chi guidava la slitta non aveva ancora deciso a chi portarle.`, poi: () => `| La slitta, sulla neve battuta. I pattini puntano verso valle. Da quale parte della valle non si capisce.` },

  caldaie: { x: 35, y: 17, k: 'valvolaQ', a: 'valvolaQA', t: 'La valvola che fischia', premio: { pozione3: 3, bomba: 2 }, verbo: 'Guarda',
    vede: `| Un getto di vapore taglia in due il passaggio, da una valvola che fischia una nota sola. Oltre il vapore si vede uno sportello. Il cartello dice: «Guasto segnalato». La data è di nove anni fa.`, serve: 'qualcuno che non tema il caldo, o che conosca i tubi',
    chi: {
      latta: `latta n| IL VAPORE NON MI DISTURBA. SONO GIÀ STATO LAVATO.\nteo n| Mezzo giro! Poi fermati! Poi un quarto!\n| Latta entra nel bianco e sparisce. Il fischio scende, diventa una nota bassa, e si spegne.\nlatta n| HO ANCHE PULITO LA MANOPOLA.`,
      goran: `goran n| Guarnizione.\n| Mette la mano nuda sul tubo, e ce la lascia. Undici anni di fucina sono un guanto. Con l'altra stringe il dado, mezzo giro.\naren s| Ma non scotta?\ngoran n| Sì.`,
      dragan: `dragan r| La mia nave fischia così da quando l'ho rubata!\naren n| E come si ferma?\ndragan n| Con rispetto.\n| E dà un calcio al tubo. Il fischio si spegne di colpo, offeso.\ndragan f| Vedi? È questione di tono.`,
      saya: `saya n| Mi scusi.\n| Lo dice alla valvola. Poi la lama esce e rientra, così in fretta che si sente solo il secondo suono. La leva del tubo, tagliata di netto, cade dalla parte giusta e lo chiude.\nsaya c| Era stanca. Fischiava da nove anni.`,
      selene: `| Selene stacca il cartello, lo gira, e legge il retro.\nselene n| «In caso di perdita, chiudere la valvola sette.» Nessuno lo ha mai girato.\n| La valvola sette è a due passi, dipinta di rosso. Basta una mano.\nselene n| La verità, di solito, sta dietro. È il motivo per cui la gente non la cerca.`,
      brando: `brando n| Un coperchio. Mi serve un coperchio.\n| Stacca lo sportello di una caldaia spenta, lo tiene davanti come uno scudo ed entra nel vapore cantando.\nbrando n| In cucina, a Ferragosto, è peggio. In cucina, a Ferragosto, c'è anche la gente che ha fame.` },
    dentro: `| Dietro lo sportello c'è la dispensa dei fuochisti: unguenti per le scottature, due cariche per i tubi ostinati e un calendario. È fermo al giorno del guasto.`, poi: () => `| La valvola tace. Nove anni di fischio, e adesso si sente che le caldaie, sotto, hanno il passo di chi dorme.` },

  galleria: { x: 33, y: 13, k: 'quadroQ', a: 'quadroQA', t: 'Il ritratto che guarda altrove', premio: { pozione4: 2, tisana3: 1 }, verbo: 'Guarda',
    vede: `| Un ritratto a grandezza naturale: una duchessa con un cane. Il cane guarda chi passa. La duchessa no: guarda lo stipite. E dallo stipite viene un filo d'aria.`, serve: 'qualcuno che conosca i palazzi, o chi ci vive, o come si esce',
    chi: {
      amalia: `amalia n| Prozia Ersilia. Da piccola dovevo salutarla tutte le sere.\n| Fa la riverenza, quella lunga, con tre tempi. Al terzo il tacco batte su una mattonella, e il ritratto si apre.\namalia f| Ci nascondeva i dolci. Era l'unica della famiglia con un segreto divertente.`,
      zaira: `zaira n| La cornice è consumata in un punto solo. In basso, a destra, all'altezza di una mano piena.\n| Preme lì, col gomito. Il ritratto si apre.\naren n| Perché col gomito?\nzaira n| Perché chi ci nasconde qualcosa torna sempre con le mani occupate.`,
      selene: `selene n| Il cane mente.\naren s| Il cane?\nselene n| È stato ridipinto. Prima guardava in basso.\n| In basso, sulla cornice, c'è un osso di legno. Si gira. Il ritratto si apre senza un cigolio.\nselene n| Qualcuno lo olia ancora. Ne prendo nota.`,
      milo: `| Milo guarda il soffitto, poi la cornice, poi la faccia di chi sta per dirgli di no.\nmilo f| Solo un attimo!\n| È già sopra. Dal bordo del quadro si affaccia a testa in giù, tira una cordicella che da sotto non si vede, e la duchessa si sposta con lui appeso.\nmilo r| È un sipario! È solo un sipario molto triste!`,
      dragan: `dragan n| Ah! Io questa signora la conosco.\naren n| È morta da cent'anni.\ndragan n| Allora era sua nipote. Stesso sguardo. E guardava sempre dove teneva la cassaforte.\n| Spinge lo stipite, dove guarda la duchessa. Ha ragione. Ne sembra più sorpreso di tutti.`,
      saya: `| Saya si ferma davanti al ritratto, e si inchina. Resta giù un momento di troppo.\nsaya n| C'è una luce, sotto. Passa dove il pavimento è più consumato.\n| Appoggia il piede lì, con tutto il peso che ha, che non è molto. Basta.\nsaya n| Mi scusi, signora. Passiamo noi.` },
    dentro: `| Dietro c'è uno stanzino con una sedia, una bottiglietta di tisana e una finestrella che dà sulle cucine. Chiunque ci venisse, ci veniva per stare zitto.`, poi: () => `| Il ritratto, accostato. La duchessa guarda ancora lo stipite. Il cane, adesso, sembra più tranquillo.` },

  lume: { x: 18, y: 12, k: 'cestaQ', a: 'cestaQA', t: 'La cesta sulla roccia', premio: { pozione4: 2, tisana4: 1 }, verbo: 'Guarda',
    vede: `| In cima a uno spuntone di roccia c'è una cesta con il coperchio. Ci dev'essere arrivata con una corda, e la corda è caduta giù. È qui, ai tuoi piedi, e non serve più a niente.`, serve: 'qualcuno che si arrampichi, che salti, o che l\'abbia messa lì',
    chi: {
      milo: `milo n| Tre appoggi. Uno brutto.\n| Sale per quello brutto. Dagli altri due, dice, lo guardavano tutti e si aspettavano che cadesse.\nmilo r| Arriva!\n| La cesta scende appesa alla sua cintura. Lui scende dopo, tenendosi su i calzoni.`,
      vera: `vera s| La cesta! È la mia cesta. La cercavo da marzo.\naren n| Di quest'anno?\nvera n| Di un marzo.\n| Gira dietro la roccia, dove c'è una scaletta di pioli dipinta dello stesso grigio. Torna con la cesta al braccio.\nvera n| La dipinsi perché non si vedesse. È venuta molto bene.`,
      runa: `runa n| Le capre ci salgono.\naren n| Noi non siamo capre.\nruna n| No. Voi fate più rumore.\n| Mette i piedi dove la roccia è lucida, uno dopo l'altro. Grigio, da sotto, controlla. Sbuffa una volta sola, e lei sposta il piede.`,
      saya: `| Saya prende la corda, ci fa un cappio, e la tiene con due dita. Guarda in alto finché la cesta non smette di dondolare.\nsaya n| Mi scusi.\n| Il cappio sale, e si chiude sul manico al primo lancio. Lei fa una faccia come se fosse il ventesimo.\nsaya n| In effetti, al mio paese, è il ventesimo.`,
      dragan: `dragan n| Un arrembaggio! Finalmente qualcosa di serio.\n| Lancia la corda, sbaglia, accusa il vento, rilancia, e si issa fin lassù con un coltello fra i denti di cui nessuno aveva visto il bisogno.\ndragan f| Ha opposto resistenza!\naren n| La cesta.\ndragan n| Feroce.`,
      brando: `brando n| Sali tu.\naren s| Io?\nbrando n| Sulle mie spalle. Io faccio la montagna, tu fai lo scemo. Ognuno il suo mestiere.\n| Ci arrivi con la punta delle dita. Da lassù si vede la neve fino al confine, e per un momento non c'è nessun confine.` },
    dentro: `| Unguenti, una tisana e quattordici pietre, ognuna nella sua calza. Le calze sono spaiate. Le pietre le lasciate dove stanno: sembrano comode.`, poi: () => `| La cesta è ai piedi della roccia, col coperchio chiuso. Dentro, le pietre dormono ognuna nella sua calza.` },

  vetraia: { x: 20, y: 34, k: 'rovoQ', a: 'rovoQA', t: 'Il rovo di vetro', premio: { pozione5: 2, tisana4: 1 }, verbo: 'Guarda',
    vede: `| Un rovo di vetro è cresciuto intorno a una borsa da viaggio, e l'ha chiusa dentro. Le spine sono lunghe un dito. Quando ti avvicini tintinnano, tutte insieme, come bicchieri su un vassoio.`, serve: 'qualcuno che sappia ascoltare, o qualcuno che sappia chiedere permesso',
    chi: {
      ione: `| Ione si inginocchia e canticchia qualcosa. Tre note, sempre quelle. Le spine smettono di tintinnare per sentire meglio.\nione n| Hanno paura. Sono state un cespuglio di more, e nessuno gli ha detto che adesso tagliano.\n| Un ramo si sposta, poi un altro. Lei prende la borsa, e ringrazia.`,
      vera: `vera n| È cavo. Ogni spina ha la sua nota. Questa è un la.\n| Picchietta il rovo con la stanghetta degli occhiali, finché ne trova una stonata. La tiene fra due dita. Tutto il resto, piano, si apre.\nvera f| Era l'unica che si sentiva sola. È un'ipotesi. Ma la scrivo lo stesso.`,
      oreste: `oreste n| Madama.\n| Ser Oreste si toglie l'elmo, e si inchina al rovo quanto il ginocchio permette.\noreste n| Un cavaliere chiede il passo. Se è no, resteremo qui a farle compagnia.\n| Passa un momento. Una spina si abbassa. Poi tutte.\naren s| Come ha fatto?\noreste f| In quarant'anni, figliolo, sono il primo che glielo ha chiesto.`,
      saya: `saya n| Mi scusi. Le faccio male solo una volta.\n| La lama passa fra le spine senza toccarne nessuna, e taglia un solo ramo, alla radice. Il rovo si apre come una mano che si stanca di stringere.\nsaya n| Ricrescerà. Gliel'ho lasciato scritto nel taglio.`,
      nives: `nives n| È una ferita col vetro dentro. Ne ho viste cento.\n| Sfila le spine una alla volta, con la pinza, dalla più piccola alla più grande. Le mette in fila su una benda.\naren n| Le conservi?\nnives n| Si fa vedere al paziente che sono uscite tutte. Se no non dorme.`,
      brando: `brando n| Ho due guanti da forno, e non ho paura di usarli.\n| Li ha davvero. Uno ha sopra una gallina ricamata. Infila le braccia nel rovo fino al gomito, e per un po' si sente solo tintinnare e ricordare santi.\nbrando g| Agnese, Rosa e Tommaso saranno fieri di me.` },
    dentro: `| La borsa di qualcuno che studiava la foresta: unguenti, una tisana e un taccuino. L'ultima pagina dice soltanto: «È bellissima. Torno domani.»`, poi: () => `| Il rovo si è richiuso, ma più largo. Adesso sembra che tenga il posto a qualcuno.` },

  scala: { x: 19, y: 10, k: 'nodoQ', a: 'nodoQA', t: 'Il nodo', premio: { pozione6: 2, tisana5: 1 }, verbo: 'Guarda',
    vede: `| Un groviglio di filo rosso chiude un'alcova da parte a parte. Non è un muro: è un nodo solo, grande come una porta. Tirare da una parte lo stringe da tutte le altre.`, serve: 'qualcuno che conosca i fili, o i nodi, o la pazienza',
    chi: {
      nives: `nives n| Chi l'ha annodato aveva fretta. Guarda: qui ha saltato un punto.\n| Infila due dita, trova il filo giusto, e lo accompagna fuori. Il nodo si allenta tutto insieme, come una fronte.\nnives n| Non si tira mai, Aren. Né i fili né le persone.\naren n| Me lo dici tirandomi la manica.\nnives n| Tu sei un caso a parte.`,
      zaira: `zaira n| Sai come si ruba un nodo?\naren n| Come?\nzaira n| Gli si fa credere che resta.\n| Spinge dentro un capo, invece di tirarlo fuori. Il nodo lo lascia passare. Lei fa lo stesso altre sei volte, e alla settima non c'è più nessun nodo.\nzaira g| La metà la tengo io. Di filo.`,
      fosco: `fosco n| Mi chiamavano il Sarto. Non era un complimento, e non riguardava il filo.\n| Si rimbocca le maniche. Le sue dita vanno piano, e non sbagliano mai.\nfosco f| Però è un peccato avere un soprannome e non meritarselo almeno una volta.`,
      amalia: `amalia n| È un sipario di terza categoria. L'hanno legato dietro le quinte, e poi si sono dimenticati da che parte stava il pubblico.\n| Passa dall'altra parte strisciando, in un modo molto poco da principessa. Il nodo, da dietro, ha un fiocco.\namalia r| Un fiocco! Tirate!`,
      ilaria: `| Ilaria guarda il nodo, e poi la sciarpa che Aren ha al collo.\nilaria n| Lo facevi tu, così. A sei anni. Con le scarpe.\naren n| E come si scioglie?\nilaria n| Ci si siede. Si dice «fammi vedere». E si aspetta che chi l'ha fatto si distragga.\n| Ci si siede davvero. Ci mette un minuto. Nessuno ha fretta, per un minuto.`,
      oreste: `oreste n| I nodi si vincono per sfinimento, figliolo. Basta essere più vecchi di loro.\n| Racconta al nodo di Leandro, del pero, delle undici monete. Intanto le mani lavorano da sole. Alle undici monete il nodo cede.\noreste f| Cedono tutti, lì. È il punto in cui chiedono scusa.`,
      corvo: `corvo n| Di solito i nodi li faccio io.\n| Ne segue un capo con il dito, senza toccarlo, fin dove comincia. Poi lo porge ad Aren.\ncorvo n| Tirate questo. Solo questo.\n| Il nodo si disfa tutto, in un colpo.\ncorvo g| Trentaquattro fili, e uno solo comandava. Succede anche con i governi.` },
    dentro: `| Nell'alcova c'è quello che qualcuno, salendo, aveva deciso di non portare fino in cima: unguenti, una tisana, un paio di scarpe di ricambio. Le scarpe le lasciate.`, poi: () => `| L'alcova è aperta. Il filo rosso adesso è un gomitolo, appoggiato accanto alle scarpe. Sembra che qualcuno debba tornare a prenderle.` },
};

const val = (t, ...a) => typeof t === 'function' ? t(...a) : t;
// Chi, nella squadra, può pensarci; `tutti`: anche chi è rimasto fuori
export const adatti = (m, tutti) => Object.keys(CAPACI[m].chi).filter(k => tutti ? S.roster[k] : S.party.includes(k));
export const risolto = m => S.flags.capaci?.[m];
// Visto e non ancora superato, con qualcuno che potrebbe farcela (per il Diario)
export const resta = m => CAPACI[m] && !risolto(m) && F('cp_' + m) && adatti(m, 1).length ? CAPACI[m] : null;

async function prova(C, m) {
  const q = CAPACI[m], gia = risolto(m); C.scene(); if (gia) return D(C, val(q.poi, gia));
  await D(C, q.vede); S.flags['cp_' + m] = 1; const p = C.W.stage.prop('capace'); if (p) p.segno = 0;
  const L = adatti(m); if (!L.length) { await C.narr(`Qui servirebbe ${q.serve}. ${adatti(m, 1).length ? 'Fra i compagni qualcuno c\'è: si può cambiare squadra dal menu e tornare.' : 'Per adesso non c\'è nessuno così, fra i compagni.'}`); return; }
  const n = await ui.choose('Chi ci pensa?', [...L.map(k => CHARS[k].name), 'Lasciate stare']); if (!L[n]) return;
  await D(C, val(q.chi[L[n]])); (S.flags.capaci ||= {})[m] = L[n]; await C.fade(1, 260); C.swap('capace', q.a); C.sfx('chest'); await C.fade(0, 300);
  await D(C, q.dentro); for (const k in q.premio) C.give(k, q.premio[k]); C.save();
}
VESTI.push((m, W) => { const q = CAPACI[m]; if (!q || S.storia || W.stage.prop('capace')) return; const p = W.stage.addProp(risolto(m) ? q.a : q.k, q.x, q.y, { id: 'capace' }); p.act = { l: q.verbo, run: C => prova(C, m) }; p.segno = risolto(m) || F('cp_' + m) ? 0 : 1; });
