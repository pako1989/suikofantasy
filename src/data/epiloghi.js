// Come va a finire ogni storia, finale per finale. ATTENZIONE: contiene tutte le fini del gioco.
// c: quello che vale per tutti i finali. f: uno per titolo, nell'ordine di `fini` in storie.js. imp: per chi ha un finale solo, che cosa cambia se riesce l'impresa.
// Si leggono solo per i finali già ottenuti (src/epilogo.js). Quello che dipende da altre scelte non si racconta come certo. Una riga vuota separa i paragrafi.
// I seguiti (dopo*, spai*) si giocano in due mondi diversi: qui vale solo quello che è vero in tutti e due.
export const EPILOGHI = {
  // ---------------------------------------------------------------- La storia principale
  campana: { f: [`Aren ha il coltello per tagliare il filo d'oro, ma non lo usa. Tira la corda ancora una volta, per avere altro tempo.

La centesima campana suona, il mondo finisce e ricomincia. È di nuovo mattina a Forte Falco. Aren non ricorda niente, eppure ha un pezzo di gesso in tasca, sogna una torre e chiede di una certa Ione. Quando Ilaria lo sente, le cadono i guanti di mano. Lei ricorda tutto, e capisce che dovrà ricominciare da capo.

Nessuno è perduto, ma nessuno è libero: il ciclo riparte, e domani ancora non arriva.`] },
  silenzio: { f: [`Aren balla con Ione un'ultima volta, poi taglia il filo d'oro. La campana non suonerà più. Ione, che da sempre la teneva ferma, sparisce con lei.

La guerra si ferma. Si spengono anche le ecoliti, e con loro quelli che vivevano di quella luce, come Latta. È il prezzo: il mondo non ricomincia, quindi quello che si perde è perso davvero.

Un anno dopo Ponteluce ha un ponte nuovo, un po' storto, e ognuno cerca il suo posto. Aren, a primavera, balla da solo sul ponte. Per la prima volta in duemila anni è arrivato domani.`] },
  maschera: { f: [`Aren sale in cima alla torre dopo aver perso troppi compagni. Prova a dirne i nomi e non li trova più.

Allora tira la corda, per ricominciare e salvarli la prossima volta. Il vecchio Campanaro si toglie la maschera: sotto c'è un altro Aren, invecchiato facendo la stessa scelta. Gliela consegna, e finalmente può andarsene.

Il nuovo Campanaro è Aren. Resta ad aspettare in cima alla torre finché un altro sé stesso, giovane, comincia a salire le scale. «Non fidarti di me» era il suo avvertimento, e l'ha scritto lui.`] },
  venti: { f: [`Venti persone cedono ognuna un ricordo. Lo donano, nessuno glielo prende. I venti fili tengono insieme il mondo al posto di Ione, e lei è libera. L'ultimo filo lo dà il vecchio Aren, che poi se ne va in pace.

Il prezzo è che tutti dimenticano: il viaggio, le battaglie, chi si erano voluti bene. Però ci sono tutti, e il tempo va avanti.

A primavera Aren e Ione si scontrano sul ponte di Ponteluce, e lui le pesta il piede destro. Ilaria non sa più di essere loro figlia, eppure si ferma, gli dice di stringersi la sciarpa e si fa rifare la treccia. Si incontrano per la prima volta, di nuovo. Suona mezzogiorno, ed è solo mezzogiorno.`] },

  // ---------------------------------------------------------------- Da giocare quando vuoi
  zaira: { c: `Zaira scappa da sola con la cassa della Gilda. Non è un tradimento: vuole che inseguano lei e lascino in pace gli altri quattro.

Quando apre la cassa trova il registro, già ordinato perché ognuno riavesse i suoi pegni, duecento corone e una fetta di pane. I suoi compagni avevano capito tutto e l'hanno lasciata andare. Intanto Anselmo, col singhiozzo di quando mente, manda la Gilda dalla parte sbagliata.

Settimane dopo, a Ponteluce, Zaira divide il pane con i bambini della piazza. Vede arrivare un soldato giovanissimo con una sciarpa rossa: da lì comincia la storia principale.`, imp: `E tutto questo senza un solo allarme: ad Altariva nessuno sa ancora dire a che ora siete passati.` },
  nord: { c: `Non c'era nessun complotto contro il treno. Il ponte era marcio: l'ingegner Corradi lo sapeva e aveva taciuto. Davanti a tutti lo ammette, e dice i nomi di altri tre ponti nelle stesse condizioni. All'alba il ponte crolla, vuoto.

I passeggeri scrivono sul retro dei biglietti quello che hanno visto. Siccome l'ultimo treno non è mai arrivato, la linea non si può chiudere e vive un altro anno. Emma riceve il berretto da capotreno e riporta tutti indietro in retromarcia.

Un anno dopo la linea chiude davvero, ma i tre ponti sono stati rifatti e nessuno ci è morto sopra.`, imp: `Quella notte il carbone è bastato: nessuno, nelle carrozze, ha avuto freddo.` },
  rotta: { c: `Dragan capisce che la nave in fiamme cadrebbe su Treluci, il paese dei tre lumi. Fa salire l'equipaggio sulle scialuppe con una scusa e resta al timone da solo, per portarla lontano dalle case.

Bice, che tiene il registro, sa benissimo com'è andata. Scrive «è stato il vento», perché lui non vorrebbe altro. Alle nozze gli tengono una sedia vuota, un bicchiere e mezza forma di formaggio.

Dragan è vivo, appeso a testa in giù fra i pini. Appena sente arrivare qualcuno ricomincia a raccontare una storia, ed è così che lo si incontra nella storia principale.`, imp: `E le medicine sono arrivate tutte: dodici casse su dodici.` },
  corone: { c: `L'elenco che il Cancelliere voleva bruciare serviva a cancellare i disertori: gente dichiarata morta per nascondere che si era rifiutata di combattere. All'alba il Cancelliere si consegna alla Lega e l'impero finisce. Aethel, Vespera, Caspian e il piccolo Leone arrivano a Forte Cicogna, fra quelli che non erano affatto morti.`, f: [`Per proteggerli bruciano tutto, registri e ritratto dell'imperatore bambino compresi. Nessuno potrà più dare la caccia ai disertori, e Leone può essere un bambino qualsiasi.

Per la legge, però, il capitano resta un colpevole, perché le prove della sua innocenza sono bruciate con il resto. Al forte sanno la verità, e a lui basta. Vespera ricomincia a scrivere i nomi a memoria.`, `Salvano l'archivio. Vespera si affaccia alla finestra e legge ad alta voce i quattrocento nomi, perché chi è in strada possa avvertirli. Trecentododici fanno in tempo a mettersi in salvo.

Per gli altri è tardi. Ogni anno, il nove febbraio, Vespera legge i loro nomi nello stesso modo, così nessuno potrà più dire che non sono esistiti.`, `Leone ha nove anni ed è imperatore ancora per poche ore. Usa il suo primo decreto, che è anche l'ultimo: quelli dei forti non sono morti, possono tornare a casa, e il capitano ha fatto bene.

Poi aggiunge che Leone Nono non c'è mai stato, e brucia il resto. Smette di essere imperatore e torna bambino, in un posto dove qualcuno gli dà una porta da tenere aperta.`] },
  borgo: { c: `La settimana si ripeteva perché mancava una consegna, la settima. La lettera era per Tore. Suo padre, la notte della marea, non era scappato: era stata Dina a mandarlo in mare a salvare gli altri, e per trent'anni non ha avuto il coraggio di dirlo.

Con la settima manopola al suo posto il paese regge la marea, e dopo tante domeniche arriva finalmente un lunedì diverso.`, f: [`Tore resta a Borgo Sale e fa il postino per davvero. Marisol parte senza di lui, ma si scrivono. Sulla lavagna dell'ufficio, sotto le regole per consegnare le cose difficili, Tore ne aggiunge una: «Oppure si dice subito».`, `Tore parte con Marisol. Per una vita ha portato in ritardo la posta degli altri, adesso ha qualcosa di suo da fare. Promette di tornare, magari fra trent'anni. Quirino, che lo conosce, gli tiene lucida la manopola.`, `Tore scrive a Dina una lettera di risposta. Non sa dove spedirla, perché Dina non c'è più, e la imbuca lo stesso.

Dalla serratura gli risponde un fischio, il suo. La lettera è arrivata: qualcuno, dall'altra parte, ha saputo di essere perdonato.`] },
  torneo: { c: `Il Conte Galeazzo truccava il torneo e teneva mezza città legata ai suoi debiti. Bruna, Osvaldo e Pepe, iscritti per sbaglio con il numero trentadue, arrivano in fondo, lo smascherano davanti a tutti e vincono. A chi vince spetta un desiderio.`, f: [`Bruna chiede quello per cui era venuta: suo padre Nardo a casa, senza più debiti. Lo ottiene.

Una settimana dopo sono tutti a cena insieme. Osvaldo, che non aveva mai vinto niente, regala a Nardo la sua giacca. Fuori non è cambiato molto, ma quella tavola è piena.`, `Nardo torna libero comunque. Resta una finale che Osvaldo aspettava da anni, quella contro Alarico, senza trucchi.

Dura un'ora. Per la prima volta Osvaldo non inciampa. Alla fine il pubblico è in piedi e nessuno sa dire chi abbia vinto: a loro due non interessa.`, `Bruna lascia scegliere al pubblico, anche a chi sta nei posti in piedi. Chiedono che i registri dei debiti vengano letti ad alta voce e poi bruciati.

Così è libero Nardo, e con lui tutti gli altri. I soldi del Conte pagano una scuola: a Montelama nessuno firmerà più un debito che non sa leggere.`] },
  mostro: { c: `Non c'era nessuna maledizione. Il paese si ammalava perché il tubo nuovo della fontana era di piombo. Il «mostro» era un cervo, malato anche lui, che urlava di dolore: ed è lui a rompere la fontana.

Nives torna al forte e chiede di studiare per diventare medico davvero. Un ragazzo che ha curato le scrive che zoppicherà sempre, ma cammina, e la ringrazia.`, f: [`Nel rapporto Nives scrive tutto: il nome di Ottone, che aveva messo il tubo e poi aveva taciuto, e anche la propria bugia, perché medico non era.

Ottone scava lui stesso per togliere il piombo. Silda non lo perdona. Un giorno però gli porta un bicchiere d'acqua, e nessuno dice niente.`, `Nives scrive della malattia e della cura e non fa il nome di Ottone. Copia il rapporto tre volte, perché ci sono altre valli e altri tubi, ed è quello che conta di più.

Ottone lo sa. Ogni mattina porta i secchi d'acqua a tutto il paese, finché il tubo nuovo non è pronto.`, `Nives mette la penna in mano a Ottone. Lo scrive lui, quello che ha fatto, e poi lo legge in piazza davanti a tutti.

Nessuno applaude e nessuno grida. Uno alla volta vanno a prendere un piccone, e il tubo lo tolgono insieme.`] },
  fantasmi: { c: `Il Conto, il fantasma fatto di tutti i debiti della ditta, viene sconfitto e ognuno riceve un foglio con scritto «PAGATO».

Resta l'ultimo caso, quello di casa loro. Il fantasma della sedia è Pellegrino, il padre di Nilde. Solo Ademaro può vederlo e sentirlo, quindi tocca a lui fare da voce fra i due. Il giorno dopo la sedia è vuota, ma il tè qualcuno l'ha bevuto.`, f: [`Ademaro traduce parola per parola, senza aggiungere niente. Così Nilde scopre che le ultime parole di suo padre sono: «La minestra si attacca».

È proprio quello che avrebbe detto lui. Nilde corre in cucina, e ride e piange insieme.`, `Ademaro traduce quello che Pellegrino vuole dire, più di quello che dice. Che le vuole bene, e che quando lei gli parlava, da sola in ufficio, lui ha risposto tutte le volte.

Nilde non era mai stata sola. Semplicemente non poteva sentirlo.`, `Ademaro li prende per mano tutti e due. Per un momento, attraverso di lui, Nilde vede suo padre.

Non dicono frasi importanti. Lei gli sistema il bottone della giacca, che è sempre stato fuori posto, e lui può andare.`] },
  ricordi: { c: `Il ricordo che mancava a Tilla era il suo. La notte in cui sua madre morì, Tilla credeva di averla lasciata sola, perché stava giocando. Dentro il sogno scopre com'è andata: la madre l'aveva ascoltata giocare tutta la sera, ed era stata la sera più bella.

La chiave che Tilla portava al collo apriva la scatola dei biscotti. I sogni rubati tornano ai loro proprietari, in tante boccette.`, f: [`Tilla entra nella stanza e tiene la mano di sua madre fino alla fine. Era quello che credeva di non aver fatto.

Dopo quella notte ricomincia a sognare. In bottega resta la scatola dei biscotti, aperta, e anche Quinto va a dormire alle dieci.`, `Tilla arriva davanti alla porta e la lascia socchiusa. Non è pronta, e capisce che non è una colpa.

Non ha perso niente: adesso sa che cosa c'è dietro, e la porta non è più chiusa a chiave. Potrà tornare quando vorrà.`, `Tilla prende il posto di guardia davanti ai sogni, quello che Quinto teneva da vent'anni. Lui può finalmente dormire.

Lei suona come faceva da bambina. Nella stanza accanto, sua madre ascolta.`] },
  giallo: { c: `Nessuno aveva fatto del male al Maestro. L'uomo che si è fermato durante la cena era un automa, costruito dal Maestro vero prima di andarsene per tenere uniti i suoi tre allievi. E si era tolto la chiave da solo.`, f: [`Vinca accusa la persona sbagliata, prende la firma e riparte. Solo in viaggio apre il pacco: dentro ci sono la chiave e una lettera del Maestro, che spiega ogni cosa.

Non c'era nessun colpevole. Vinca gira la corriera e corre indietro, sperando di arrivare prima che i tre smettano di parlarsi per sempre.`, `Vinca lo capisce: si è fermato apposta, perché finché lui parlava al posto loro i tre non si parlavano mai. Glielo dice, e loro lo ricaricano insieme. Questa volta gli dicono che sanno chi è.

Da allora si carica ogni giovedì, tutti intorno alla tavola. Vinca posa la borsa e, per una volta, si siede anche lei.`, `Lo lasciano riposare. Lo mettono accanto al limone, vicino al Maestro vero, perché il suo lavoro è finito.

Senza nessuno che li metta d'accordo, i tre devono ascoltarsi da soli, e ci riescono. A cena ci sono lenticchie per quattro: il quarto piatto è per Vinca, che si ferma.`] },
  posta: { c: `Le lettere non si erano perse. Le aveva nascoste Fermino, trent'anni prima, perché portavano notizie della miniera che non aveva avuto il coraggio di consegnare. A Cornovento Lidia legge i dodici nomi dei minatori, e scopre che uno di loro, Ottorino Arnò, era suo nonno.

A primavera Fermino si rimette la borsa in spalla e torna a fare il giro.`, f: [`Fermino confessa a tutti. Saturnina, che aspettava una di quelle lettere da trent'anni, è furiosa e glielo dice.

Poi gli dice anche di venire a pranzo, venerdì. Non è un perdono, è un posto a tavola. Per ora va bene così.`, `Lidia racconta solo di averle trovate, e non dice dove. Tocca a lui parlare, quando se la sente.

Ci mette un anno. Un giorno Fermino si alza in mezzo alla gente e lo dice da sé, senza che nessuno gliel'abbia chiesto.`, `Lidia legge la settima lettera, quella dei minatori. Avevano smesso di battere sulla roccia di proposito: scavare per raggiungerli avrebbe ucciso i soccorritori. Non erano stati abbandonati, avevano scelto loro.

I vecchi del paese vanno all'imbocco e battono tre colpi. Dopo un momento, la montagna risponde.`] },
  recita: { c: `Il Duca che da vent'anni governa la città è un attore, Orlando Fedi. Lo aveva messo lì Ursino, la notte in cui la famiglia ducale fu uccisa, per evitare una guerra. Berengaria, la prima attrice sparita, era la donna che lo aspettava da allora. La recita serve a fargli lasciare la parte.`, f: [`Orlando si toglie la maschera in scena, davanti a tutta la città, e racconta chi è. Potrebbero volerlo morto. Invece decidono di fare a meno di un duca, e nasce un consiglio di cittadini.

Lui torna a fare quello che sapeva fare, l'attore, con vent'anni di ritardo e con Berengaria accanto.`, `Nel copione di Ginepra il re si addormenta sul trono e non si sveglia. La mattina dopo la città piange il suo duca, morto serenamente nel sonno.

Orlando assiste al proprio funerale con il cappello calato sugli occhi, commosso. Poi sale sul carro della compagnia e riparte da una parte piccola: le gambe di dietro del cavallo.`, `Ursino aveva salvato qualcuno, quella notte: la figlia neonata del vero duca, nascosta in un baule della compagnia. È Ginepra, la ragazza che inchioda le scene.

La città sarebbe sua. Lei recita la battuta che nel copione non c'era, dice chi è e poi esce di scena: preferisce il teatro. Se ne va con un ducato, che è solo una moneta.`] },
  coperto: { c: `I clienti della notte sono persone che hanno smesso di dire che cosa vogliono, e a forza di rispondere «no grazie» sono diventate animali. La Fame che sale dal pavimento è fatta di tutti quei no. Tessa ha il dono opposto: capisce che cosa serve agli altri prima che lo chiedano.`, f: [`Tessa decide di pensarci lei. Cucina per tutti, indovina ogni piatto, e i clienti sono contenti. Così però nessuno deve più chiedere niente, e nessuno guarisce.

Quando le domandano che cosa vuole lei, risponde «no grazie, sto bene così». L'inverno dopo, all'ultimo tavolo c'è un uccello rosso col grembiule storto. È Tessa. La zia Olga si siede di fronte a lei: ha tutta la notte, e le chiede che cosa vuole.`, `Tessa sa che cosa vogliono, ma non glielo porta: glielo fa dire ad alta voce, uno davanti all'altro. È difficile per tutti. Uno alla volta ci riescono, e tornano persone. La Fame diventa piccola.

Poi la zia Olga lo chiede a lei. «Non lo so», risponde Tessa. È la prima risposta sincera, e da lì si può cominciare.`, `Tessa li chiama con il loro nome da umani e li invita a mezzogiorno, quando non possono nascondersi dietro la notte. Vengono. Ognuno porta un piatto e ne chiede uno.

Anche Tappo, che era un tasso e desiderava solo sedersi a tavola, ha la sua sedia. E a Tessa, che ha sempre chiesto agli altri, finalmente qualcuno domanda che cosa vuole lei.`] },
  testimone: { c: `Nessuno aveva rovinato il matrimonio. Fermo, il padre di Viola, morto da tempo, era tornato per una sola notte a fare le cose che non aveva fatto in tempo a fare: la capra, il prosciutto e la campana erano opera sua. Viola ha passato quella notte con lui, ma all'alba il ricordo se n'è andato, perché è la regola di chi torna.`, f: [`Dalia le racconta tutto. Viola non riesce a crederci. Le sembra una bella storia, e la ringrazia come si ringrazia per un regalo.

La terrà da parte e un giorno la racconterà ai suoi figli. Senza saperlo, racconterà una cosa vera.`, `Dalia decide di non dirle niente. Viola cammina verso l'altare, ventidue passi, con un braccio piegato come se qualcuno la accompagnasse.

Non sa perché lo fa. Dalia sì, e se lo tiene per sé.`, `Dalia le legge la lista scritta da suo padre. Nell'orlo del vestito c'è un nodo da traghettatore, che Viola non sa fare. «Non me lo ricordo», dice, «ma è successo».

Marta la accompagna all'altare, e camminano come se fossero in tre. Intanto, dal lago, comincia ad arrivare qualcun altro.`] },
  carovana: { c: `Il mare non era sparito, stava tornando: seguiva la lampada del faro. L'aveva accesa Diomira, la madre di Ambra, perché lui ritrovasse la strada. Adesso la lampada è in mano ad Ambra. Se la lascia accesa il mare torna, e sommerge chi oggi vive nel deserto. Se la spegne si ferma.`, f: [`Ambra spegne la lampada. Il mare si ferma dov'è, con l'acqua all'altezza del ginocchio.

Nasce il Mare Basso: troppo poco per le navi, abbastanza per pescare, lavarsi e bagnarsi i piedi. Nessuno ha perso la casa, e la carovana ci cammina in mezzo.`, `Ambra lascia la lampada accesa e il mare torna tutto. Il deserto finisce, e chi ci viveva impara a nuotare.

La tartaruga nuotava già, nessuno se lo ricordava. La carovana diventa un traghetto, e al cartello dei posti, che ha sempre detto di no, si può finalmente scrivere «sì».`, `Una sera la accende, una sera no. Il mare va e viene: Ambra ha inventato la marea, con tanto di orario appeso.

Per metà del tempo si cammina e per metà si naviga, così c'è posto per chi vive all'asciutto e per chi aspettava il mare.`] },
  fratelli: { c: `La notte in cui morì il loro padre qualcuno lasciò andare la corda. Nello ha sempre creduto che fosse stato Martino. Erano le sue mani, di Nello, che allora era un bambino. Martino lo sapeva, e ha preferito farsi odiare per otto anni piuttosto che dirglielo. Alla fine si ritrovano sulla stessa corda, uno in acqua e l'altro sulla riva.`, f: [`Troppe cose non se le sono dette, e la diga sta per cedere. Martino scioglie la corda da solo, per salvare la riva di suo fratello, e il fiume lo porta via.

Nello scopre la verità dopo, leggendola nel registro. La guerra finisce, le due sponde restano. Adesso, quando guarda il fiume, dall'altra parte non c'è più nessuno con cui essere arrabbiato.`, `Nello tiene la corda, e gente di tutte e due le rive lo aiuta a tirare su il fratello.

Non si perdonano a parole. La diga viene abbassata a metà, e sopra il fiume si costruisce un ponte: un'asse la mettono da una parte, una dall'altra, e ogni riva aspetta la sua volta. Va piano, ma ogni giorno i due fratelli si dicono buongiorno.`, `Nello si ritrova con la corda in mano, come da bambino, e le mani gli si aprono allo stesso modo. Questa volta però sono mani grandi, e decide lui: non molla. Lo tirano su in cinque.

Un anno dopo la diga è bassa, ferma le piene e lascia passare il fiume. Il traghetto del padre ricomincia a funzionare. Nello è ancora arrabbiato, certe mattine, e lo dice. Quando suona la campana prendono la corda insieme, e davanti c'è lui.`] },
  smemora: { c: `A rubare le parole era Sottovoce, che manteneva un patto. Anni prima sette bambini erano morti nel lago ghiacciato. Il paese, per non soffrire, aveva chiesto di dimenticarli, e da allora ogni notte se ne andava qualche altra parola. Una dei sette era Uma, la sorella di Odilla. Lei era la loro maestra.`, f: [`Odilla lascia che anche quella parola sparisca. Il paese resta sereno, e lei con lui: non ricorda più Uma, né perché era tornata.

Prima di dimenticare, però, aggiunge una riga per sé stessa: «Torna». Da qualche parte dentro di lei la porta è rimasta aperta.`, `Odilla fa l'appello. Chiama i sette bambini per nome, uno alla volta, davanti a tutti.

Il paese piange per tre giorni, tutto il pianto che aveva rimandato. Poi le parole tornano, e con loro la scuola, che riapre. Il dolore c'è, ma adesso è di tutti.`, `Odilla prende il ricordo su di sé: lo porterà lei per l'intero paese. Gli altri vivono tranquilli, senza sapere.

La sera apparecchia per otto, per lei e per i sette bambini. Una sera Virgilio, che non capisce ma vede i piatti, si siede accanto a lei e le chiede di raccontare.`] },
  faro: { c: `Da quarant'anni Elvira crede di aver fatto affondare la Rondine, perché quella notte il faro rimase spento per undici minuti. Non è vero: la nave arrivò sana e salva, con tredici persone a bordo. Quel buio la tenne lontana dagli scogli.

I tre lampi che ogni notte le rispondevano dal mare li faceva Elmo, il guardiano di un altro faro. Anche lui, da quarant'anni, si credeva colpevole di quella notte.`, f: [`All'alba il faro si spegne come previsto. Elvira non resta a guardarlo: scende dallo scoglio per la prima volta dopo una vita e rema verso Elmo.

Sulla porta lascia un cartello: «La guardiana è uscita».`, `Il faro non si spegne. L'olio lo porta la gente: chi è stato salvato, chi si è asciugato in quella cucina.

Elvira ed Elmo continuano a parlarsi a lampi, ma adesso sanno chi sono. Sulle carte i fari tornano due.`, `Elvira spegne la lampada senza aver scoperto tutto, e se ne resta seduta al buio.

Dall'altra parte del mare Elmo vede sparire la sua luce e teme il peggio. Dopo undici minuti non resiste più, prende la barca e viene lui.`] },
  muro: { c: `Quelli che ogni notte bussavano al cancello non erano nemici. Erano i trenta soldati del turno precedente, usciti ventidue anni prima. Da allora stanno fuori, nel gelo, e tengono fermo l'inverno perché non scenda a valle. Bussavano perché qualcuno desse loro il cambio.`, f: [`Tosca e i suoi escono e prendono il loro posto. I trenta possono finalmente rientrare e dormire.

Nel forte Ferro scrive al comando: vuole altri trenta soldati, e questa volta dice a che cosa servono. Isolde esce a dare il cambio, così Tosca saprà che il cambio esiste.`, `Tosca porta via i suoi: nessuno di loro resterà fuori a congelare. I trenta restano dove sono, e Mosè sceglie di fermarsi con Isolde.

A casa Tosca fa porte, di mestiere. Ogni sera si mette ad ascoltare se qualcuno bussa. E se bussano va ad aprire, che è la cosa che quella volta non ha fatto.`, `Il cancello resta aperto. Fuori si sta un'ora a testa, a turno, quelli di prima e quelli di adesso, e poi si rientra a scaldarsi.

Nessuno si sacrifica e nessuno viene dimenticato. In sessanta, un'ora per uno, l'inverno non passa.`] },
  drago: { c: `I tre eserciti arrivano all'incrocio e ognuno vuole il drago per sé. Quarant'anni prima era già successo: Sante aveva ordinato ai suoi draghi di combattere, loro avevano ubbidito e poi erano diventati pietra. Le rocce bianche sulla collina sono loro. Gelsa deve decidere che cosa chiedere a Pastina.`, f: [`Gelsa gli dà un ordine: «Fermali». Pastina ubbidisce. Fonde le armi di tutti e tre gli eserciti, e la guerra finisce lì. Poi diventa pietra, come gli altri.

Ogni sera Gelsa sale sulla collina con un secchio di minestra e lo lascia davanti a lui. Una mattina di aprile il secchio è vuoto.`, `Gelsa non gli chiede niente e gli apre la strada. Pastina vola via, e senza un drago da contendersi gli eserciti perdono la voglia: a novembre la guerra si spegne.

Un anno dopo, in ottobre, sopra la strada compare un puntino che vola male, inciampando nella stessa ala. Fa un giro e scende. Nessuno l'ha chiamato.`, `È l'alba, e nessuno ha dato da mangiare alle bestie. Gelsa volta le spalle a tremila lance e va a prendere un secchio. Manlio suona il rancio, che è uguale per tutti gli eserciti del mondo.

Si mettono in fila, blu, rossi e verdi. La battaglia viene rimandata a dopo, e dopo non arriva più. Pastina resta alla posta, e scalda i pentoloni.`] },
  carta: { c: `La macchia bianca nasconde un'isola vera, Pera. Era stata tolta dalle carte per coprire una strage: quarantuno persone uccise, di cui portano la colpa il comandante Falk e Ubaldo, il capo di Marzia. Gli abitanti rimasti hanno imparato a vivere nascosti. Adesso Marzia ha in mano la carta giusta.`, f: [`Marzia pubblica la carta, con l'isola, i quarantuno nomi e le ricevute che provano tutto. Falk finisce sotto processo.

Pera torna nel mondo. Ogni mese arriva una nave, con qualcuno che porta notizie e qualcuno che chiede scusa.`, `Marzia ridisegna la macchia. Gli isolani vogliono restare nascosti, e lei decide di proteggerli.

Diventa la nuova custode del bianco, come lo era stato Ubaldo. Fa la stessa cosa per la ragione opposta: lui copriva una colpa, lei difende qualcuno. La parte più importante della carta è quella vuota.`, `Marzia consegna la carta bianca agli abitanti: tocca a loro decidere che cosa mostrare. La disegnano insieme e ci scrivono una parola sola, «Bussare».

Chi vuole venire può, se chiede permesso. La domenica Falk va sull'isola a sbucciare cipolle, in silenzio. Per Ubaldo c'è una sedia.`] },
  centralino: { c: `La frana arriva davvero, ma il paese è stato avvertito in tempo e si salvano tutti.

La voce sulla linea 27 era quella di Savina bambina. Undici anni prima aveva telefonato di notte per chiedere aiuto, e Ersilio le aveva risposto «domattina». Lei si salvò da sola; lui non se l'è mai perdonato, e la telefonata è rimasta nel cristallo.`, f: [`Orsola passa la chiamata a Ersilio, si toglie le cuffie ed esce dalla stanza. È l'unica telefonata che sceglie di non ascoltare.

Poi entra Savina, quella adulta. Che cosa si dicono non lo sa nessuno. Il giorno dopo Ersilio dorme fino alle nove, per la prima volta da undici anni.`, `Orsola collega tutti i telefoni del paese. Ascoltano insieme la voce della bambina, e uno alla volta dicono la loro parte: chi aveva sentito, chi aveva fatto finta di niente.

La colpa non era solo di Ersilio. Ricostruiscono il paese più in là, e mettono un palo nuovo con il numero 27.`, `A rispondere, questa volta al primo squillo, è Savina adulta. Dice alla bambina che era quello che le serviva sentire: che si salverà.

La voce nel cristallo ripeteva da undici anni le stesse parole. Adesso ne dice due che non c'erano mai state: «Va bene».`] },
  trasloco: { c: `Isaura ha servito tutta la vita in casa del Generale. Lui le ha lasciato la villa, intestandola all'oca, e Lamberto voleva portargliela via. Caduta la sua macchina, Lamberto rinuncia a tutto. Isaura, a ottantun anni, può scegliere per la prima volta dove stare.`, f: [`Torna alla villa, ma non per servire. Le centodue stanze sono aperte a chi passa di lì, si paga quello che si può e si mangia nei piatti buoni.

Lamberto impara a rifare i letti: la camera sette, alla fine, gli viene. E Isaura, davanti a tutti, si siede finalmente sul divano del salone.`, `Isaura resta nella casetta sul Prato e tiene una cosa sola fra tutte. Le altre, sparse fra tre valli, non le ha perse: dice di averle arredate.

Ogni tanto un pallone storto fa tre ore controvento per venirla a trovare. Il tè è già pronto. Non lo lascia più raffreddare aspettando il momento giusto.`, `Isaura parte con Nilla e Zanobi: alla ditta serviva qualcuno che sapesse dove va messa la roba. La casetta resta aperta per chi passa, con un biglietto: «Fermatevi. Non dite *poi*».

La vecchia pendola batteva tredici colpi, e adesso Isaura sa che ora è, la tredicesima. È adesso.`] },
  ferro: { c: `Il primo inverno in cui la fucina fu solo sua, a Ponteluce si ruppe una cosa al giorno. A cedere era sempre un ribattino di ferro dolce. Li aveva messi suo padre, ad agosto, casa per casa: «Quando si rompe, portaglielo. Non dirle niente. E resta un po'.»

Il dodicesimo era sotto la griglia della forgia. Quando cedette, il fuoco si spense, per la prima volta in tre generazioni. Rimase spento dieci minuti.`, f: [`Mina lo riaccese con l'acciarino che le aveva lasciato lui. Il primo colpo venne storto. Al nono saltò una scintilla, e quel fuoco non era più di nessun altro.

Tobia partì la mattina dopo. Dell'insegna Mina aggiustò una lettera sola, l'ultima.`, `Ogni casa portò una paletta di brace. Erano tutte figlie di quel fuoco: da tre generazioni le stufe di Ponteluce si accendevano lì.

Tobia partì la mattina dopo. Per un po' non si ruppe più niente, e alle otto bussarono lo stesso.`, `Sopra la locanda c'era una candela accesa al fuoco di Mina, sera dopo sera, da qualcuno che la aspettava. Lei andò a prenderla. E prima di riportarla giù, si sedette a cenare.

Tobia partì la mattina dopo. In paese parlano ancora di quei dieci minuti, e nessuno ha mai chiesto perché proprio dieci.`] },
  programma: { c: `Quell'autunno il Circo Serafini partì in sette, e a ogni piazza qualcuno rimase giù dal carro. Olimpia trovò un forno murato, Timoteo undici bambini e una lavagna, Pino e Gino mezzo elefante per uno, Brace una squadra che andava dalla parte sbagliata.

Ognuno, prima di andare, cucì una toppa. E ogni volta Mela scoprì che le mancava una cosa di cui non si era mai accorta.`, f: [`L'ultimo spettacolo lo fecero in tre, davanti alle panche e a una signora entrata per la pioggia. Milo saltò. Mela strizzò gli occhi, come ogni sera, e lui arrivò.

Lo zio Ubaldo partì la mattina dopo, con una sedia già in testa. Fuori, un cartello: «Torniamo subito».`, `Milo scrisse cinque lettere, e tornarono tutti su un carro del pane. Lo spettacolo fu un disastro, e la zuppa finì.

Da allora, l'ultima sera di ottobre, su una strada della Marca passa un carro del pane con dentro un pagliaccio che spiega i verbi.`, `Mela fece una domanda sola, sulla zuppa. E sette persone scoprirono, tutte insieme, di aver tenuto per nove anni lo stesso segreto: ognuna credeva di essere l'unica.

Quella sera, quando Milo saltò, sotto c'era qualcuno che guardava lei. A lui dissero che parlavano di scarpe.`] },
  tacca: { c: `Le tacche corte non le faceva il nonno. Le faceva prima la nonna Tilde, poi Agnese: due lavandaie, che le guerre le vedevano arrivare dai panni. Una tacca si fa a metà, e poi si fa di tutto perché resti così.

Quella guerra l'aveva cominciata il nonno. Per un bicchiere, e per essere ascoltato, aveva detto a ognuno dei due comandi che l'altro si preparava. Tutti e due ci avevano creduto.`, f: [`Orso disse che la tacca l'aveva fatta lui, per scherzo. Una guerra per lo scherzo di un ragazzino non si può scrivere in un rapporto, e i due comandanti se ne tornarono a casa.

Lo chiamarono Mezza Tacca per altri quarant'anni. Da allora, prima delle cinque, le tacche le fece lui.`, `Canuto tolse il cuneo, e il ponte si sedette nel fiume. Non c'era più niente da prendere prima degli altri. Fu un inverno lungo, col pane in un cesto e il medico pure.

In primavera lo ricostruirono metà per parte. Non si incontrarono di un palmo, e per questo il ponte è storto.`, `Il nonno arrivò in mezzo al ponte e disse: «Sono la fonte attendibile». I due comandanti si scambiarono gli ordini, e trovarono la stessa riga.

Poi il nonno diede il coltello del pane ad Agnese, davanti a tutti. L'inverno dopo, la sera, a raccontare era lei. Lui teneva la candela.`] },
  polvere: { c: `La Corsa della Polvere era una semina. Otto carri, un sacco col buco e quarant'anni di strada: la Compagnia aveva comprato tutti i campi, ma non le strade.

Chi arrivava ultimo non era lento. Passava dopo, con le ruote rigate, e copriva i semi prima che li mangiassero i corvi. Vespina l'ha fatto ventidue volte. Arduino, penultimo, le rompeva la terra davanti.`, f: [`Odilia ha corso per vincere, e la bottega Bellandi è ancora lì. Dietro, quel giorno, non è passato nessuno: il grano è cresciuto fino alla Sella, e poi basta.

L'anno dopo ha regalato a tutti un paio di ruote rigate. Il numero otto l'ha preso lei.`, `Odilia ha montato le ruote di suo padre ed è passata per ultima, piano, fino a Portachiara. Ha perso la borsa e la bottega. «Io ero solo penultimo», ha detto lui.

In aprile è spuntata una striscia verde larga un metro e sessanta, lunga quaranta chilometri. La bottega, adesso, ha le ruote.`, `Otto carri uno accanto all'altro, da un fosso all'altro, al passo. L'articolo 31 diceva che la borsa si divide, e nessun sacco era il primo da aprire.

Quello che mancava per la bottega l'ha messo Amneris, che aveva sette borse e non sapeva che farsene. La strada vecchia si miete a luglio, tutti in fila, e non vince nessuno.`] },
  correre: { c: `Il Mugghio era un costume: due trampoli, una pelle di capra e un corno. Per nove anni ha tenuto lontana la leva, e ha nascosto undici ragazzi.

Ma il corno era vero, e una bestia vera ha risposto. Non dava la caccia a nessuno: riportava indietro chi scappava, come si fa con i piccoli del branco.`, f: [`Ilde l'ha portata sul lago, dove il ghiaccio reggeva lei e nessun altro. La bestia non ha lottato quasi per niente: aspettava che le dicessero che cosa fare.

A Selvarupe il costume è tornato al suo chiodo, e il conto è rimasto ventitré. Quando suonano il corno, dal bosco non risponde più nessuno.`, `Il corno è finito in pezzi su un sasso, e Ilde ha detto il numero vero: trentaquattro. Poi ha chiesto che a quei ragazzi, per una volta, qualcuno domandasse che cosa volevano.

In quattro sono partiti, e sono tornati. Gli altri sette, la tenente ha scritto di non averli visti.`, `Tre notti a piedi, verso nord, col corno a tracolla e una bestia alta come una casa che le camminava dietro. Sempre al passo. Di là dal Valico Bianco le hanno risposto in quaranta.

Sul registro c'è scritto ventitré, e sotto una nota: «Bestia vera. Prende chi corre. Si sconsiglia di farci marciare un esercito». La nota era tutta vera.`] },
  bandiera: { c: `Non era un contagio. Era la farina: grano da semina, conciato con una polvere azzurra, e macinato lo stesso. I malati peggioravano perché mangiavano il pane bianco, e il pane bianco l'aveva ordinato Eleonora.

Il primo di loro aveva soltanto il mal di mare.`, f: [`Eleonora ha gettato le cime, e ha aspettato un'ora a dire della farina, per far scendere i suoi. In quell'ora ne hanno mangiato in undici.

Li ha guariti tutti, ed è rimasta fino a primavera. Una donna, ogni mattina, cambiava marciapiede. Eleonora le dava ragione, e il giorno dopo ripassava.`, `Trecento sacchi in acqua, uno alla volta, davanti a una città che aveva fame. Il vento portava via le parole: dal molo si vedeva solo il pane andare a fondo.

Ci hanno fatto una canzone. Ad aprile è arrivata una busta con una piuma, un pizzico di polvere azzurra e un biglietto. Il congiuntivo, quella volta, era giusto. Quasi.`, `È andata al molo da sola, e ha mangiato davanti a tutti col cucchiaio dei malati. Poi è rimasta due notti su una sedia, a farsi guardare.

Il comandante le ha fatto la guardia fino alla terza mattina. Poi ha slegato la catena: prima i malati, e nessuna farina. Per un mese, a Calaferma, zuppa di galletta.`] },
  oca: { c: `Il Conte Quondam prestava soldi, e chi non poteva renderli pagava con un'attesa: firmava, e non aspettava più. Le attese finivano nel suo gioco dell'oca, una per casella.

Alla cinquantotto Zelinda ha trovato la domenica di sua madre. L'aveva data via per pagarle gli studi. Il Conte, alla sessantatré, non aveva trovato nessuno.`, f: [`Zelinda si è ripresa solo la sua, e l'ha riportata a casa fra due piatti. Era ancora calda.

«Tre anni, Zelinda.» «Lo so.» L'acqua, sul fuoco, bolliva già.`, `Il Conte ha aperto tutte le caselle, in una notte sola. In paese si sono accese le finestre, una dopo l'altra.

Qualcuno ha benedetto Zelinda e qualcuno l'ha maledetta. La mattina dopo, alla fermata, c'era di nuovo la panchina.`, `Un'attesa si può finire: basta arrivare. Tibaldo ha preso il treno delle sei, Ildebrando ha ammesso di avere un po' torto.

Il Conte è stato invitato a pranzo, domenica all'una. È arrivato alle undici, e ha aspettato giù. Dice che sono state le due ore più lunghe della sua vita.`] },
  giganti: { c: `I giganti di Ferralba non erano lottatori. Ansaldo, il fondatore, li aveva costruiti per tenere su la volta di roccia sotto la città, sopra un lago. Morì prima di spiegarlo, e tre furono venduti alle fiere.

Costante, rimasto solo, reggeva tutto da sessant'anni. Primo, il gigante nuovo della Compagnia, era il quarto: voleva soltanto tornare a casa.`, f: [`Egle gli ha detto «Reggi», e loro reggono. La fonderia non l'ha comprata nessuno: nessuno compra una fonderia che tiene su una città.

Ogni mattina qualcuno scende col carbone, e chiede ai quattro se hanno bisogno di qualcosa.`, `Brigida ha fuso tutto: i cancelli, le macchine, il martello di famiglia. Ne sono venute quattro colonne, e Costante ha abbassato le braccia.

Adesso i giganti posano le rotaie verso nord, e comanda lei. La prima notte Costante le ha alzate ancora, sotto le stelle. Per abitudine.`, `Egle aveva letto il registro, l'asta dell'acqua e la scritta: d'inverno in quattro, d'estate ne basta uno. «Datevi il cambio.»

Il Palio adesso è questo: il primo del mese un gigante esce dalla scala e un altro scende. Sul manifesto c'è scritto: «Costante. Oggi riposa».`] },
  posa: { c: `Elmo, il falegname, non era sceso verso il mare. È morto nel rifugio, la decima notte, dopo aver dato la coperta a Ilda e i fagioli a tutti. Aveva chiesto lui di dire che era scappato: Adalgisa arrabbiata avrebbe continuato a vivere.

L'ultima mattina gli altri otto lo misero in posa in mezzo a loro. Da allora, a turno, ogni primo del mese lasciano qualcosa sullo scalino di Adalgisa.`, f: [`Nedda le ha detto la verità. Adalgisa ha ringraziato, ha pagato la stampa, e ha riportato a ognuno degli otto quello che le avevano lasciato.

A primavera sulla lapide c'era un nome in più. Loro stavano in fondo, vicini, come in posa. Lei si è spostata un poco sulla panca.`, `Nedda le ha detto che rideva. Adalgisa ha litigato con mezzo paese, e quell'inverno ha spaccato la legna da sola.

Il primo del mese, prima dell'alba, sullo scalino adesso arrivano nove cose. L'ultima è una candela.`, `Adalgisa è entrata da sola nell'ultima lastra, e ha sentito Elmo. Poi ha detto che lo sapeva dalla prima sera: chi scappa si porta il cappello buono. Non l'aveva mai detto agli otto perché, se lo diceva, smettevano di venire.

Hanno cenato tutti insieme. Nella fotografia nuova non sta fermo nessuno.`] },
  maschere: { c: `Il lampadario del Teatro Lauri è caduto per tre cose piccole. Cardone aveva venduto una catena usata. La contessa Eufemia l'aveva fatto abbassare di due braccia, per il vestito. Serafino aveva firmato un controllo mai fatto. Ognuno conosceva soltanto la sua parte, e credeva di essere l'unico.

Non era morto nessuno. Lo aveva inventato Vieri, il suggeritore, per far scappare Lucilla prima che la arrestassero. È lui che, quindici anni dopo, le ha scritto la verità.`, f: [`Lucilla ha suonato la campana delle prime e ha raccontato tutto davanti alla città, con quei quattro che reggevano la corda. La gente ha riso di loro come per quindici anni aveva riso di lei.

Ha riavuto il nome, su una targa. Chi si era affezionato a una delle sue facce ha chiesto dov'era finita. «È partita», ha risposto lei.`, `Lucilla ha fatto posare il lampadario, e ha detto ai tre che cosa si erano nascosti a vicenda per quindici anni di cene. Poi se n'è andata all'alba, con una valigia sola.

Una settimana dopo, sul teatro, c'era una targa nuova: «Il lampadario lo abbiamo fatto cadere noi». Quattro firme.`, `Lucilla è salita sulla scala e ha acceso le ottantotto candele, mentre chi reggeva la corda raccontava la sua parte, uno per volta. Alla fine nessuno aveva mollato, e pesava meno.

Chi le voleva bene l'ha riconosciuta senza le facce. A Candelora si dice ancora «fare come la Lucilla». Adesso vuol dire accendere tutto.`] },
  nome: { c: `Sul registro di Forte Falco c'erano quarantaquattro nomi, e nel forte quarantatré persone. Isacco Forse non è mai esistito: lo aveva inventato la sergente Loris, perché il suo rancio andasse a chi arrivava affamato al cancello. Chi arrivava era Isacco, finché non se la sentiva di dire il suo nome.

Sono stati Isacco tutti, uno per volta. Anche Holt, per ventidue giorni.`, f: [`Holt ha scritto il nome di Miretta senza chiederglielo. L'ha salvata, e si è preso anche il suo debito: tre corone al mese, per quattro anni.

«Potevi chiedermelo», gli ha detto lei. «Era mio.» Da allora, prima di scrivere un nome, aspetta.`, `Il caporale ha salutato il signor Isacco Forse, undici anni di servizio, e se n'è andato. Miretta ha portato quel nome per nove anni, prima di riprendersi il suo.

Il rancio in più, però, adesso aveva un padrone. Così Holt ha cominciato a mettere in tavola metà del suo, per chi arriva.`, `Holt ha fatto l'appello davanti al caporale. Al nome di Isacco nessuno ha risposto per nessuno. Poi la ragazza ha fatto un passo avanti: «Corsi, Miretta. Presente».

Sotto il suo nome la sergente ha riscritto quello di Isacco. Il posto si lascia sempre.`] },
  tavola: { c: `L'ordine di tenere Passo Lungo fino all'ultimo uomo era del generale Vohl. Lassù c'era suo figlio, e lui lo sapeva. Tre ore dopo ne ha mandato un altro, «scendete, subito», che non è mai arrivato: la linea era interrotta.

Kasimir è sceso lo stesso, con centoventi persone. A tavola suo padre non gli ha chiesto niente, perché Kasimir non sa mentire: finché taceva, nessuno poteva scrivere niente.`, f: [`Kasimir ha detto la verità in piedi, davanti al commissario. Lo hanno degradato a tenente.

Le mostrine gliele ha scucite suo padre, un punto alla volta, sulla porta di casa. «Hai parlato troppo», ha detto. E poi: «L'hai detto bene».`, `Kasimir ha taciuto, e il generale ha messo sul tavolo il suo telegramma. Si è preso anche l'ordine di scendere. Gli hanno tolto il comando la sera stessa.

Alle due di notte si è seduto sugli scalini, accanto a suo figlio. Non si sono detti niente fino a quando ha fatto chiaro.`, `Kasimir si è alzato e ha detto a memoria i nomi dei suoi soldati, col grado, e dopo ogni nome «a casa». Ci sono volute tre ore. Ne mancava uno, e l'ha detto suo padre: «Vohl, Kasimir. A casa».

Il verbale di Selene è di una riga: «Cena in famiglia. Nessun rilievo».`] },
  traduttrice: { c: `La guerra era cominciata per una parola: «vàrd», cioè «di tutti e due». Nella traduzione che fece partire i treni c'era scritto «nostro», e per cinque anni Vanda ha creduto di averla sbagliata lei.

La sua traduzione era giusta. L'aveva corretta il maresciallo Belcastro, col righello. Il generale Ragna se n'era accorta, e aveva taciuto. Tutti e due parlano le due lingue: al tavolo Vanda serviva solo per dare la colpa a qualcuno.`, f: [`Vanda ha firmato: «errore di traduzione». A mezzanotte la guerra è finita, e trecentododici persone sono tornate a casa.

Il suo nome è nei libri di scuola, fra parentesi. Lei fa lezione ai bambini nella dogana, e ogni anno rimanda indietro la busta del maresciallo.`, `Vanda ha letto la lettera nel cortile, nelle due lingue. I soldati hanno posato i fucili sulla riga, ma nessuno aveva firmato: la pace vera è arrivata ventitré giorni dopo, e in quei giorni, sui monti, sono morte duecentoundici persone.

Il trattato dice la verità. L'elenco dei nomi lo ha copiato lei.`, `Vanda ha scritto «vàrd» in tutte e due le colonne, senza tradurla. Niente traduzione, niente errore, niente colpevole. Timo era pronto a testimoniare, e i due comandanti hanno firmato.

Com'è cominciata la guerra, nei libri, non c'è. C'è una nota: «Vedi traduttrice». E chi vuole sapere che cosa vuol dire quella parola, deve andare dall'altra parte a chiederlo.`] },
  orecchio: { c: `A trent'anni Celeste perde la vista per una febbre che svuota mezza Ponteluce. Ogni notte qualcuno bussa tre volte, sempre un po' più lontano, e un filo di lana le fa strada. Lei crede che sia Elia, il suo fidanzato.

Era Adele, sua sorella: bussava perché Celeste si alzasse dal letto e imparasse di nuovo a camminare. Elia era morto il nove di marzo, dopo averla curata per undici notti. Il medaglione con le nove tacche era il suo regalo di nozze.`, f: [`Celeste ha risposto con tre colpi, da dentro. Le due sorelle non ne hanno mai parlato: per trentun anni, quando una non riusciva ad alzarsi, l'altra bussava.

Poi è rimasta una sola a bussare. Celeste ha preso le due tazze, ha passato il ponte, ed è andata a stare di là.`, `Celeste ha aperto, e ha detto tutto: di avere riconosciuto i passi, e di avere creduto vivo un uomo che non lo era. Adele non l'ha più fatto. Il tè, invece, sì.

A maggio Celeste è andata a vivere nella casa di Elia, con una finestra sola. Ha imparato a lavorare a maglia con la lana del filo. La sera il tè era per due.`, `Celeste ha lasciato bussare Adele, ha aperto, e ha detto «Buonasera! Chi è?» come se non lo sapesse.

È diventata un'abitudine, con chiunque arrivi. La gente, quando qualcuno è contento di vederla, cambia passo. E lei lo sente.`] },
  scelte: { c: `La Compagnia dell'Alba è morta sessant'anni fa, il secondo giorno di guerra. Da allora la città riempie gli stessi quattro costumi con altre persone: trentuno, prima di Argia, Gaudenzio, Tolomeo e Settimio. La Marescialla che assedia Montecalvo era Noemi, sarta, la quarta Dama Bianca. L'avevano data per morta e sostituita il giorno dopo.`, f: [`Argia ha detto la verità in piazza, e ha letto tutti i nomi. Poi si è rimessa le ali un'ultima volta, perché i nemici ci credevano ancora.

Noemi ha perso la battaglia e ha riavuto la sua riga nel registro: «Tornata». Nella sala del municipio le armature sono voltate al contrario, con la fodera e i nomi in vista. Adesso, quando qualcuno ha bisogno, cerca Argia.`, `Argia ha tenuto il segreto. Montecalvo ha vinto ridendo di Noemi, che diceva il vero, e ha gridato il nome di Elettra a tutte e due.

L'armatura bianca ha un nome nuovo nella fodera, il sesto. Dalla finestra del guardaroba si vede il lavatoio, dove lavora una ragazza alta, con le braccia forti. Argia, senza volerlo, le sta già prendendo le misure.`, `Argia ha detto la verità, e le quattro armature sono diventate undici anelli della catena del portone. Hanno combattuto in grembiule, e il portone ha tenuto.

Noemi ha toccato l'anello bianco e se n'è andata. La Compagnia dell'Alba non c'è più: ci sono i turni, scritti sulla lavagna. Quando un paese chiede aiuto partono in undici, con la minestra.`] },
  cronaca: { c: `Il 3 novembre di trent'anni fa pioveva, e a Montefosco non ci fu nessuna grande battaglia. Il Generale, da lontano, fece bruciare il mulino senza sapere che dentro c'erano ventinove persone. Il sergente Corsi aprì il portone al nemico per farle uscire. La Cronaca la inventò un alfiere di diciassette anni, per salvare tutti dalla forca, e per farlo servivano un traditore e un morto: Corsi si offrì per il primo, lui per il secondo. Oggi si chiama Maestro Oddone.`, f: [`Pierino apre il libro e legge «Piove». In piazza si alzano uno dopo l'altro quelli che c'erano, e il Maestro Oddone per ultimo, col suo vero nome.

Il processo dura un inverno e finisce in niente, ma il Maestro perde il posto. Il Generale muore a febbraio, convinto che ci fosse il sole, e nessuno lo corregge. A marzo Dalmazio Corsi torna a casa a piedi. Il cancello gliel'ha aperto Iolanda.`, `La Cronaca si legge com'è, con tutte le voci, ed è un successo. I vecchi guardano per terra. Iolanda, che ora sa, guarda loro.

In primavera chiude la bottega e va oltre confine, da suo padre. Erminia prende il posto del Maestro: ogni 3 novembre porta i fiori a una tomba vuota. Quando un'apprendista le chiede come fa il libro a sapere che cosa pensava l'Alfiere, risponde: «Si chiama stile».`, `Erminia aggiunge una riga: Corsi aprì il portone per ordine del Generale. Non è vero, ma il Generale la legge, se lo ricorda benissimo, e firma.

Corsi torna con la banda, festeggiato per avere obbedito, lui che non aveva obbedito a nessuno. La verità la racconta in casa, a Iolanda. Dieci anni dopo Pierino, che ora è archivista, trova un registro sotto la gamba di un tavolo e dice che c'è una cosa che non torna: pioveva. Erminia gli mette in mano la matita.`] },
  cinque: { c: `Cinque chiavi, e una porta che da vent'anni nessuno riapriva: le avevano girate da fuori, con undici persone dentro. Ognuna delle cinque famiglie credeva di essere la sola a saperlo. Ma dal vecchio camino in nove erano usciti, e uno di loro, Sesto, aveva scritto le lettere.`, f: [`Zelmira ha capito chi lavorava per il Consorzio, e ha scelto di lasciargli le mani libere. In cinque hanno riaperto la porta, e il registro è arrivato in superficie proprio in quelle mani.

In piazza si è fatto l'appello del turno di notte, vent'anni dopo. Qualcuno, dal fondo, ha risposto: presente. Sul muro del municipio il nome Tagliavia non è più un insulto.`, `Il registro si è perso nell'acqua. Senza carte non c'è un processo, e sul giornale continuano a non esserci vittime.

Nella casa dell'argano, però, ci sono undici medagliette nuove appese ai ganci. Ogni sera Zelmira legge i nomi ad alta voce. Li sa a memoria.`, `Hanno firmato, come avevano firmato i loro genitori. Zelmira ha una barca nuova, e in paese nessuno parla più male di suo padre.

Le pompe sono ferme e il lago è liscio. Certe notti, nel tubo che passa dentro il muro di casa, si sentono tre colpi. È il gelo, si dice Zelmira. È giugno.`] },
  legno: { c: `La guerra finta delle due valli ricordava una guerra vera, che nessuno voleva più nominare. Il Maggiore Grifa è venuto per il ponte, e la chiave la vuole sul serio. Le spade di legno di Berta si trovano davanti spade di ferro.`, f: [`Berta ha raccontato la verità a tutte e due le valli, e adesso combattono insieme. Grifa si arrende.

Non lo cacciano. Alla guerra seguente, sette anni dopo, le squadre sono tre e lui fa il giudice: alle sei fischia, e si smette. Soprattutto se si sta vincendo.`, `Il ponte è salvo, ma Berta si tiene per sé quello che ha scoperto. La gente festeggia una vittoria e non sa quanto ci è andata vicino.

Lei ogni mattina trova del pane sulla soglia, e ogni tanto va a dare la calce sul muro che nasconde la verità. Dovrà farlo sempre.`, `A un certo punto le spade di legno non bastano, e Berta ne fa di vere. Vincono. Ottone però muore, e nella conta della sera il numero non torna.

Il ponte adesso ha due cancelli e la guerra finta non si fa più. Berta ci va lo stesso, da sola, e aspetta fino alle sei.`] },
  fila: { c: `La guerra era già finita. L'ordine diceva «restate dove siete», ma Folco non sapeva leggere e non aveva avuto il coraggio di dirlo. La marcia sul passo, e tutto quello che è costata, non serviva più a niente. Tullia lo scopre quando sono già in fondo.`, f: [`Lo scoprono in tempo per dirlo anche a quelli dell'altro versante, che stavano facendo la stessa marcia inutile.

Al passo costruiscono un cippo insieme e fanno la conta tutti in fila, senza più dividersi per esercito: i vivi rispondono, e per gli altri rispondono i compagni.`, `Tullia legge il foglio in piazza, ad alta voce, davanti alle famiglie. Dice che comandava lei e che la colpa è sua. Non scarica niente su Folco.

Poi apre una scuola serale, per insegnare a leggere ai grandi. In fondo al primo foglio, dove prima metteva una croce, Folco scrive il suo nome.`, `Tullia tace. Ci sono un monumento, una fanfara e un discorso sugli eroi di Passo Croce, e nessuno saprà che erano morti a guerra finita.

Dall'altra parte del monte una madre scrive per sapere com'è andata. Tullia ha la lettera in tasca e non le ha mai risposto.`] },
  casa: { c: `Trent'anni fa Lea entrò nello stanzino segreto della casa e non ne uscì più. Là dentro il tempo quasi non passa: per lei è trascorsa appena un'ora. La lettera sotto la terza asse era sua, e chiedeva a Edda di non demolire la casa prima di averla aperta.`, f: [`Lo sportello si apre e Lea esce. Ha ancora ventiquattro anni. Arriva anche sua sorella Albina, che l'aspettava da trenta.

Edda strappa l'ordine di demolizione. Sul muro della cucina, dove si segnava chi era tornato a casa, qualcuno scrive: «Mangiato. Tutte».`, `Lea esce, ma Albina non c'è: se n'era andata da tempo, convinta che nessuno sarebbe tornato.

La cercano insieme al signor Olmo, seguendo l'oca di casa in casa. Alla settima porta apre lei.`, `Lo sportello si richiude prima che Lea riesca a passare. Per riaprirlo bisogna aspettare altri trent'anni.

Edda tiene la casa e aspetta. Ogni sera apparecchia per tre. Quando lo sportello si apre, lei è vecchia e Lea è ancora giovane: per lei è passata un'altra ora, e a tavola c'è il suo posto.`] },

  // ---------------------------------------------------------------- Il mondo dopo
  dopo1: { c: `Le cose e le persone che il fiume porta a Ponteluce vengono dai mondi finiti. La signora con la bilancia vorrebbe rimandarle indietro, perché per ogni cosa che arriva il mondo ne perde un'altra: il sale, un minuto, una parola. Ma il mondo di Dora, la bambina, non esiste più. Nives, Brando e Aren rifiutano di consegnarla, e lei resta.

L'ultima mattina, accanto al ponte storto, ce n'è un altro, dritto. Sopra c'è un secondo Aren, più vecchio, che chiede se Dora è arrivata a contare fino a cento. Una voce legge il suo nome: «Presente due volte».`, f: [`Per pareggiare la bilancia Aren ci mette la sua mappa della Marca, un anno e mezzo di lavoro. Basta, ma solo per questa volta.

Il giorno dopo compra un foglio nuovo e ricomincia a disegnare, dalle case di Ponteluce. Sono diventate ventitré.`, `Aren non mette niente sull'altro piatto. A Ponteluce è tutto un po' storto e sta in piedi lo stesso: può pendere anche il mondo.

Qualche cosa piccola continuerà a sparire. La parola «ombrello», per esempio, non torna. Aren ogni mattina fa il giro del paese, conta, e scrive quello che manca.`, `Aren mette vicini i due elenchi, quello che arriva e quello che manca, e capisce che sono lo stesso. A Lina mancava proprio una scarpa. A Ugo mancava qualcuno con cui mangiare. Le cose arrivate non sono di troppo: hanno trovato il loro posto.

La bilancia si pareggia da sola, e tornano il sale, il minuto e le parole.`] },
  dopo2: { c: `Oltre il ponte dritto c'è la sponda di un mondo finito. Il Registro tiene in vita dodicimila nomi copiandoli ogni notte, da solo e senza dormire, e le pagine si stanno spegnendo. Con lui c'è l'altro Aren, che cerca Dora da allora.

All'alba lei finisce di contare e lo trova. Anche nonna Tina ritrova il fratello gemello, rimasto bambino. Sull'ultima pagina del libro, però, c'è una richiesta: riportare il mondo al numero giusto di persone. È scritta con la calligrafia di Aren, e nessuno dei due Aren l'ha scritta.`, f: [`L'altro Aren prende la penna. Non dorme comunque, tanto vale che serva a qualcosa: di notte i nomi li copia lui.

Il Registro, dopo duemila anni, può sdraiarsi e chiudere gli occhi. Dorme malissimo, come un principiante.`, `Si fa a turno. I nomi passano il fiume in una cesta e tutta Ponteluce ne copia un pezzo, con errori e macchie.

Il Registro all'inizio corregge tutto. Poi legge un nome scritto male e si accorge che tiene lo stesso. Non doveva essere perfetto, e non doveva farlo da solo.`, `Aren gli chiede di chiudere il libro. Un nome non esiste perché è scritto, esiste perché qualcuno lo chiama, e quelli che hanno conosciuto li sanno a memoria.

Il libro resta chiuso, e nessuno sparisce. Gli altri il Registro li presenterà uno alla volta, a tavola, con calma.`] },
  dopo3: { c: `La richiesta l'aveva scritta un terzo Aren. Nel suo mondo aveva perso tutti, e chiedeva quattro posti per riaverli, anche a costo di toglierli a qualcun altro. Dopo l'udienza il Numero, che sa solo finire i conti, si ribella e viene fermato.

Rifatto il conto, si scopre che al mondo non c'è mai stato qualcuno di troppo: manca uno, dall'inizio. È la riga uno, un bambino. Quella notte, sotto il ponte, si apre una porticina chiusa da duemila anni. In fondo alla scala qualcuno conta, e chiede: «Posso uscire, adesso?».`, f: [`Aren non risponde alla richiesta, invita a cena chi l'ha scritta. Quattro posti subito non si trovano, uno sì: lo sgabello che Brando teneva occupato con una giacca.

Il terzo Aren ritira il ricorso. Per quella sera si siede, e il giorno dopo se ne cercherà un altro.`, `Aren chiede chi abbia contato, la prima volta. Nessuno lo sa. Allora si rifà il conto, perché un numero che lascia fuori Dora e il terzo Aren non vale niente.

Il numero nuovo il Registro lo scrive a matita. Così sbiadisce, e ogni tanto bisogna ricontrollare chi c'è.`, `Il terzo Aren porta con sé quattro cose: un mestolo, una benda, un tovagliolo e un gesso. I proprietari le riconoscono. I quattro posti che cercava non sono vuoti, sono loro.

Non sono gli stessi che ha perso, ma può chiamarli per nome, e gli rispondono.`] },
  dopo4: { c: `Il bambino sotto il ponte si era nascosto per gioco, duemila anni fa, e nessuno aveva mai smesso di cercarlo né era riuscito a trovarlo. La torre, il registro e i cento mondi sono nati da lì. Chi contava era suo fratello: è il vecchio giudice, che si chiama Secondo. Lui si chiama Primo.

Una volta fuori, Primo finisce il gioco come si deve: tocca il ponte e grida «Tana libera tutti». Dal buio si svegliano in dodicimila, tutti quelli dei mondi finiti. Il primo a salire è un altro Brando, e rivuole il suo mestolo.`, f: [`Aren si fa da parte. Era il giudice a contare, e tocca a lui: scosta la tenda e dice «Trovato», con duemila anni di ritardo.

Il fratello lo guarda e gli dice che è diventato vecchissimo. Poi gli prende la mano.`, `Aren si siede per terra con gli altri, senza contare. «Esci quando vuoi», gli dice.

È la prima volta che nessuno lo cerca e nessuno se ne va. Dopo un po' la tenda si apre da dentro.`, `Aren ha messo insieme gli indizi e lo chiama per nome: «Primo! È pronto in tavola!».

Era il nome che il bambino aveva dimenticato, e quella era la frase che aspettava. Esce, perché a tavola si va.`] },
  dopo5: { c: `Aren ha disegnato le case per tutti i dodicimila arrivati, ma dove finiva il vecchio mondo resta un buco, un vuoto che tira giù ogni cosa. Un vuoto non si sconfigge: bisogna decidere che cosa farne.

A primavera Ponteluce ha tremilaventitré case e balla tutta intera. Nella locanda di Brando c'è sempre un piatto in più. Una sera piove, è tutto pieno e qualcuno bussa. Brando risponde: «Avanti. Ci si stringe».`, f: [`Ognuno ci butta una cosa piccola, una che ha doppia: un mestolo, un guanto, mezzo biscotto. Ci vuole tutta la notte.

Nessuno dà niente di importante, e danno tutti qualcosa. Alla fine il buco è pieno, e sopra ci cresce un prato.`, `Aren non lo chiude, ci mette una porta. Se un altro mondo finisce, chi scappa deve avere un posto dove bussare.

Un vuoto con qualcuno seduto accanto e una luce accesa diventa un ingresso. Fanno i turni, e quella sedia non è mai vuota.`, `Aren guarda la mappa e nota che alle tremila case manca la cantina. Disegna un quadratino sotto ognuna, e il grande buco si divide in tanti buchi piccoli.

Quello che faceva paura a tutti adesso tiene al fresco il vino e i formaggi, un poco per casa.`] },

  // ---------------------------------------------------------------- Cose spaiate
  spai1: { c: `A lasciare la refurtiva a Zaira è una signora molto anziana con un guanto solo, che lavora per un certo Ufficio e raccoglie metà di cose. Le tiene accesa la lampada per qualcuno che è stanco.

Zaira racconta a Brando della Scuola di Vetro. Divideva un paio di scarpe con una bambina che chiamava «Sinistra», e che le resse la scala la notte della fuga: lei non è mai riuscita a tornare a prenderla. Adesso riparte per cercarla. Intanto arrivano ventuno cartellini azzurri con quello che manca a ognuno. Su quello di Dora c'è scritto: «Non manca niente. *Per ora*».`, f: [`Le cose sono tornate, ma non al loro posto. In paese si accorgono che qualcuno è entrato in casa, e che ha riportato la roba. Non sanno se ringraziare o arrabbiarsi.`, `Quasi tutto è tornato dov'era. I derubati si convincono di aver guardato male, tutti e tre nello stesso momento: c'era poca luce.

Sara non ci crede, ma sorride e lascia perdere.`, `Ogni cosa è esattamente dove doveva essere, quindi non è mai mancato niente. Le guardie arrivate da Forte Falco restano a mangiare il pane.

È il furto più perfetto nella vita di Zaira: un furto che non c'è stato.`] },
  spai2: { c: `La risposta che mancava a Brando era di Tobia, il tamburino di quindici anni che credeva morto a Varco Grigio. Quella notte Tobia lo vide andarsene, capì che si poteva scegliere, e se ne andò anche lui. Per questo è vivo. Dodici anni fa gli scrisse: «Ti ho visto uscire. Allora si poteva. Sono uscito anch'io. Grazie». La lettera non era mai arrivata.

Tobia fa il fornaio e ha una bambina, Agnese. L'ha chiamata come il mestolo di Brando. Selene intanto trova una vecchia bussola con il cartellino di Dragan: indica un posto, e il posto si sta muovendo.`, f: [`A Brando basta sapere che Tobia è vivo. Non entra in casa sua, perché con lui entrerebbe anche la guerra.

Gli chiede solo di mandargli il pane. Poi, prima di andarsene, sente come si chiama la bambina, e annuisce fino alla porta.`, `Brando attraversa il muro e va a vedere dove vive Tobia. Agnese gli dice che è quello che cucina malissimo.

A cena c'è zuppa di pane. Manca sempre qualcosa, e nessuno lo dice tranne lei. Per dodici anni Brando ha contato quelli che aveva lasciato indietro: quella sera, a tavola, ce n'è uno in meno.`, `Brando ricomincia dallo sportello, con le domande nel verso giusto. Le due metà dell'ufficio postale vengono unite e il registro diventa uno solo: la domanda e la risposta stanno finalmente sulla stessa riga.

Tobia risponde all'appello: «Presente». Fuori c'è la fila, tutta gente che aveva qualcosa da dire a chi sta di là.`] },
  spai3: { c: `La bussola di Dragan non segna il nord, segna Bice, che lo cerca da due anni con l'altra metà. Lui le scappava davanti, sempre con un giorno di vantaggio, perché aveva paura di raccontare com'era andata. A Treluci accende tre luci e la aspetta.

Vera, la mattina dopo, trova una scheda a suo nome: «Manca la dodici», la pietra che le aveva fatto compagnia un inverno. In fondo alla piazza, dove non c'era niente, è comparsa una porta azzurra.`, f: [`Dragan riparte un minuto prima che arrivino. Questa volta però lascia il cappello in pegno, la paga di tutti e una data: quattro settembre, alle sette, all'Ancora.

L'equipaggio pensa a un'altra balla. Il quattro settembre, alle sette meno quattro, la porta si apre e lui è lì, senza cappello e in anticipo.`, `Dragan resta, si siede a tavola con tutti e racconta la storia del fiocco nella versione più assurda. Bice sa che non è vera.

Scrive lo stesso sul registro: «Il vento». Con lui è sempre stato il vento, che tira dove vuole e poi torna. Sotto il tavolo le due mezze bussole tornano insieme.`, `Dragan resta in piedi e per una volta racconta la verità. Il fuoco l'ha acceso lui, perché l'equipaggio si salvasse. E a Treluci c'era già stato, anni prima, su una delle navi mandate a bombardarla. Non lo fece.

Lo sapevano quasi tutti, e aspettavano che lo dicesse. Bice gli porge la penna, e la riga «il vento» la corregge lui.`] },
  spai4: { c: `La porta azzurra dà su trentatré anni più avanti. L'Ufficio Cose Spaiate lo tiene aperto qualcuno che Vera conosce bene, e lavora con la luce di trenta sere: quelle passate da Teo a parlare con Latta in discarica. Per ogni cosa ritrovata, una sera si spegneva. Le due signore dell'ufficio sono Dora, a due età diverse, e la più vecchia rubava metà di cose per non farle finire.

Vera trova il rimedio: una sera chiusa in un cassetto si consuma, una sera raccontata a qualcuno no. Torna a casa con una busta azzurra per Teo. Dentro c'è la risposta che Latta gli diede la prima sera, e che lui non ha mai sentito.`, f: [`La numero dodici era la pietra a cui Vera parlava, un inverno in cui aveva la febbre, prima di consumarla per scaldare il tè. Vera gira la scheda e legge il suo vero nome. Non lo dice a nessuno.

A casa ha altre quattromila pietre, e decide di chiedere il nome a tutte, cominciando dalla uno.`, `Vera lascia la scheda com'è. Un nome quella pietra lo aveva già, e il nome Dodici glielo ha dato lei.

Resta a cena. Alle otto e un minuto l'ufficio è chiuso e si racconta una delle trenta sere, tutti insieme, così non si perderà più.`, `Vera, che ha sempre saputo solo riferire dati, racconta agli altri l'inverno passato con la Dodici. La pietra le correggeva le somme scaldandosi, e lei lo capisce mentre lo dice.

Sul pannello si accende una luce nuova. Le sere, quindi, si possono anche aggiungere. La vecchia Dora appende il suo guanto accanto all'altro: ha finito di rubare.`] },
  spai5: { c: `Le trenta sere di Teo e Latta vengono raccontate a tavola, da Brando, e adesso le sanno in ventiquattro. Non serve più che qualcuno le custodisca da solo. La vecchia Dora fa la domanda che non aveva mai fatto, cioè se l'Ufficio vuole chiudere. La risposta è sì: chi lo teneva aperto è stanco del timbro, e vuole cenare con gli altri.

Resta la busta di Teo. La prima sera, in discarica, aveva detto: «Non che ti importi». Dentro c'è la risposta di Latta, in una parola: «Importa».

I visitatori tornano nel loro tempo, e dove c'era la porta azzurra resta un muro. Dora, la bambina, conta fino a cento. Sa che li rivedrà fra trentatré anni.`, f: [`Teo apre la busta da solo, alla finestra, vicino a Latta. Piega il biglietto e lo mette nella tasca con il bottone, dove tiene il cacciavite buono.

A tavola nessuno gli chiede niente. Il suo piatto è ancora caldo. L'Ufficio resterà aperto, ma solo il giovedì.`, `Teo sale su una sedia e legge la parola davanti a tutti. Per la prima volta quella risposta la sente qualcuno, anzi la sentono in ventiquattro.

Uno alla volta gli dicono che importa anche a loro. L'Ufficio chiude, con un cartello: «Siamo a cena».`, `Teo non apre la busta. Fa invece la domanda che quella sera aveva nascosto dentro una battuta: «Ti importava?».

La trentesima luce si accende, e lui rivede la prima sera: mentre era voltato a cercare il cacciavite, nel petto dell'automa si era accesa una luce. Gli aveva risposto subito. L'Ufficio non ha più niente da appaiare, e chiude.`] },

  // ---------------------------------------------------------------- Compagni di viaggio e altri ricordi
  capitana: { c: `Nel mondo numero cento Ilaria incontra di nuovo suo padre, che è un bambino e non sa chi lei sia. Questa volta fa una scelta diversa da tutte le altre: lo addestra, ma non gli dà una casa. Se lui si affezionasse al forte non se ne andrebbe mai, e per salvarsi deve andarsene.

Scrive i nomi delle quarantuno persone della miniera di Ponteluce, perché almeno lei li ricordi. L'ultima mattina vorrebbe dirgli altro. Gli dice solo: «Torna intero».

Poi, senza pensarci, prende due piatti. La storia principale comincia qui, e la severità della capitana adesso ha una spiegazione.` },
  primo: { c: `Per dodici anni Ione ha usato la campanella per riprendere un minuto alla volta e salvare tutti. Ogni minuto lo pagava con un pezzo di sé, e Aren non lo sapeva. Quando lui lo capisce è troppo tardi: Ione non c'è più.

Aren sale alla torre e affronta il ricordo di sé stesso da giovane. Sente la figlia, la piccola Ilaria, che lo chiama per la cena. Tira lo stesso la corda della campana grande, per ricominciare e riaverla.

Tutto si azzera, tranne Ilaria. Resta sola in un mondo che non la conosce, conta fino a quaranta, e poi uno. Seppellisce mezza campanella e cammina verso una luce. I cento mondi cominciano così, da una persona che non voleva lasciarne andare un'altra.`, imp: `In questa partita hai chiesto a Ione più di otto minuti. Lei te li ha dati volentieri, e ogni volta sapeva quanto costavano.` },
  latta: { c: `Per trenta sere Teo ha parlato a un automa rotto che non rispondeva. Lui però sentiva tutto. Quando la pressa sta per prendere Teo, si alza e la ferma, anche se sa che la bobina non reggerà.

Teo lavora tutta la notte e lo riaccende. Con la voce arriva la prima frase di Latta: «Hai già cenato?». Teo aveva sempre detto di sì, ed era una bugia. E il piatto sul muretto, che credeva per il cane, Genoveffa lo lasciava a lui. Non c'era nessun cane.`, f: [`Latta ha tenuto soprattutto i ricordi di Teo, e ricomincia da lui. Quella notte si coprono a vicenda con la stessa coperta, convinti ognuno che l'altro abbia freddo.

È lì che nasce il nome, Latta. Prima era solo una cosa trovata in discarica.`, `Fra i cassetti è rimasto anche l'uomo dai capelli rossi, l'inventore che lo costruì. Latta ne fischia le tre note mentre avvita, senza sapere da dove vengano.

Quell'uomo aveva lasciato una domanda a metà. Latta la finisce per lui, ogni volta che chiede a qualcuno se ha cenato.`, `Latta decide che una cosa non si deve più rischiare di perdere, e la copia uguale in tutti e quattro i cassetti: Teo che gli offre metà del suo stufato e gli chiede «Ne vuoi?».

Non ha uno stomaco, non poteva dire di sì. Ma nessuno gliel'aveva mai chiesto prima.`] },
  guado: { c: `Per tre notti Corvo vende mappe sbagliate a due eserciti, perché si cerchino senza trovarsi mai. Tutti e due finiscono per considerarlo un incapace. Per lui è la sera più bella della sua vita: se è un incapace, vuol dire che non è morto nessuno. A Guado Secco, anni prima, una sua mappa giusta aveva portato altri soldati a morire.`, f: [`Gli eserciti non si incontrano e tornano a casa. Wanda, che ha perso qualcuno per colpa di quella vecchia mappa, sa chi è Corvo e non lo manda via.

A primavera costruiscono insieme la casa che lui aveva disegnato dove non c'era. Adesso la mappa è giusta: hanno corretto il posto.`, `Wanda non c'è più. Se n'è andata prima dell'alba, e gli ha lasciato la mappa.

Corvo ogni inverno torna al rifugio con la legna, per chi si perde. Ogni inverno trova che qualcuno ne ha portata dell'altra, con una «effe» incisa sopra. Non si incontrano mai, ma il fuoco è sempre pronto.`, `Wanda ha saputo la verità e parte. Corvo non cerca di fermarla.

Da allora, su ogni mappa che vende, vera o falsa, disegna Guado Secco nel punto esatto e ci scrive accanto: «Qui non c'è riparo». È l'unica cosa su cui non mente mai.`] },
  esame: { c: `Il regolamento dice che perdere un soldato su tre è accettabile. Ottavia non lo accetta, né sul tavolo con i soldatini né nella valle vera, quando l'esame smette di essere un esame e ci sono delle persone da riportare indietro.`, f: [`Tornano tutti, compresi i dodici prigionieri che Trinca teneva al mulino. Nessuno ha vinto e nessuno ha perso.

Nel registro Ottavia aggiunge una colonna che non esisteva: «Tornati». È l'unico voto che le interessa.`, `Per far uscire i ragazzi Ottavia si offre come ostaggio e resta al mulino. A Trinca e ai suoi l'esercito non aveva mai dato la paga: era tutto lì.

Prospero la va a prendere e la porta. Pagato il conto, tornano tutti, anche lei.`, `Ottavia sbaglia una mossa, e lo ammette subito. Prende i due gruppi, quello che doveva salvare e quello che doveva battere, e marcia con loro fino al comando a chiedere la paga arretrata.

Alla fine il voto se lo dà da sola: insufficiente. Da allora, il lunedì, insegna una cosa sola, come si riportano tutti a casa.`] },
  debito: { c: `A pagare il debito di Oreste è stato Berengario, l'uomo che quarant'anni prima, in guerra, uccise Leandro, il suo migliore amico. La cavalla legata al pero era il modo di chiedere scusa senza farsi vedere. La madre di Leandro, Egidia, aspetta ancora che qualcuno le racconti di suo figlio.`, f: [`Egidia va alla tomba di Leandro e ci trova Berengario. «È occupato?», chiede lui. Lei gli fa posto.

Stanno seduti insieme, la madre e l'uomo che le uccise il figlio. Lei racconta la barzelletta che Leandro non finiva mai, e questa volta la porta fino in fondo.`, `Oreste torna da Egidia ogni giovedì. Non dà consigli e non chiede niente: fa parlare gli altri, e ascolta.

Pian piano viene anche la gente del paese, e ognuno racconta dei propri morti. È diventata un'abitudine, tutti i giovedì.`, `Oreste ha tanta paura di farle male che dice subito la cosa peggiore, e nel modo sbagliato. Egidia lo ferma: esca e rientri da capo.

Lui bussa di nuovo e questa volta comincia dal principio: è un amico di suo figlio. Lei gli dà una sedia.`] },
  ese1: { c: `Questo è il mondo sessantuno, uno di quelli che nessuno ricorda. Aren è rimasto con Ilaria invece di fuggire con gli amici, e ogni sera le ha scritto una bugia per proteggerli. Lei lo sapeva, e le ha lette lo stesso, perché così cenavano insieme.

La campana suona comunque e il mondo finisce. Prima di ricominciare Ilaria prende nota: per salvarlo dovrà fargli passare quel ponte, e lasciare che la odi. È quello che farà nella storia principale. Poi, nel mondo dopo, incontra di nuovo Aren bambino e gli dice della sciarpa: «Stringila».`, f: [`Aren torna al forte con lei. Lascia il sacco di sale davanti alla cascata, e la mattina dopo al suo posto trova una scodella calda: gli amici hanno capito.

Una sera le chiede chi è lui per lei, e Ilaria glielo dice. Lui cucina la pappa bruciata che le faceva da piccola. Quando suona la campana manca un minuto, e il piatto non è ancora vuoto. «Siediti», le dice, «non hai finito».`, `Aren non entra nel nascondiglio e non torna al forte. Si costruisce una capanna davanti alla cascata e fa la guardia: se non sa niente, nessuno può farglielo dire.

Ilaria gli porta il pane una volta alla settimana. Da dietro l'acqua si sente cantare Ione. Quando suona la campana lui si mette in mezzo con la spada. Non serve, e lo sa, ma è di guardia.`, `Aren attraversa l'acqua e raggiunge gli amici. Erano in cinquantatré, con lui fanno cinquantaquattro, e la sua scodella la pulivano ogni sera.

Non ha però abbandonato Ilaria: ogni sera esce dalla cascata e va a mangiare con lei. Per la prima volta ha tutti e due, chi ha scelto e chi non voleva perdere.`] },
  scuse: { c: `Saya riporta alla sua scuola il vecchio maestro Jun, che non ricorda più niente: nemmeno chi è lei. Anni prima era arrivata in ritardo, e gli altri allievi erano già morti. Da allora chiede scusa per tutto. Il maestro ha dimenticato i nomi, ma non le forme: le sue mani sanno ancora la spada, e con lui Saya ritrova anche l'ultima.`, f: [`La scuola resta chiusa, ma non a chiave. Saya porta il maestro in viaggio con sé, perché per fare lezione bastano due persone.

Torneranno in autunno. Alla domanda che apre ogni lezione, il numero dei presenti, adesso c'è una risposta.`, `Saya resta e riapre la scuola: adesso la maestra è lei.

Ogni mattina Jun si presenta come se fosse la prima volta, e le chiede come si chiama. Lei glielo dice. «Che bel nome», risponde lui. Tutte le mattine.`, `La maestra è Saya, ma gli allievi imparano guardando il vecchio che spazza il cortile, perché in ogni gesto della scopa c'è una forma.

Sul muro c'è la lista di quelli che non ci sono più. Sotto, Saya comincia ad aggiungere i nomi di quelli nuovi.`] },
  zuppa: { c: `Alla zuppa mancava la ruta, che non serviva al sapore. Era un antidoto. Il marito di Ersilia, Gualberto, voleva avvelenare i bambini che lei nascondeva in casa, e ogni sera lei li salvava tutti in silenzio, col mestolo.

Fosco lo capisce perché quel veleno l'aveva venduto lui, nella sua vita di prima, quando lo chiamavano il Sarto. Adesso deve decidere quanto dirne agli eredi.`, f: [`Fosco mente: dice che mancava il rosmarino. La trattoria apre, la zuppa è buona, e tutti dicono che manca ancora qualcosa.

Solo lui sa che cosa. Ogni sera assaggia per primo, prima degli altri, come faceva lei.`, `Fosco dice metà della verità, che Ersilia proteggeva qualcuno. Clelia capisce anche l'altra metà, e guarda le mani di lui.

Non lo caccia. Gli dice di sedersi. Da allora Fosco viene ogni lunedì, e in tavola c'è sempre un piatto in più, per chi non si sa.`, `Fosco racconta tutto, anche che il veleno era suo. Secondo il testamento la casa toccherebbe a lui, perché la ricetta l'ha trovata.

La restituisce, a una condizione: la finestra della cucina, quella da cui scappavano i bambini, non si deve chiudere mai. A febbraio bussa un uomo adulto. È uno di loro, il settimo.`] },
  fabbro: { c: `Goran torna al paese dove morì suo fratello, che anni prima gli aveva chiesto aiuto e si era sentito rispondere «dopo». Porta un carro di porte, e non riesce a spiegare perché.

Nela, la ragazza che vuole imparare il mestiere, era la bambina che suo fratello salvò quel giorno. Ci riuscì perché la porta che la proteggeva tenne, e quella porta l'aveva fatta Goran.`, f: [`Goran non riesce a dirglielo. Le parole non bastano, e Nela parte senza averlo saputo da lui.

Da quel giorno lui lascia aperta la porta della bottega, notte e giorno. A Natale, sul banco, trova del pane.`, `Qualche parola gli esce, storta, ed è quella che serviva. Nela resta con lui.

Sulla lapide del paese, fra i morti di quel giorno, c'era per sbaglio anche il suo nome. Lo cancella lei stessa, con lo scalpello. Il segno viene storto di un pelo, e va bene così.`, `Alla festa Goran si alza e parla davanti a tutti. Ventisei parole, le conta Nela. Per lui è il discorso più lungo della vita.

Dice di suo fratello, della porta e di quel «dopo». Poi prende il piatto e va a mangiare seduto accanto alla sua tomba.`] },
  orme: { c: `Il lupo Grigio se n'è andato per non farsi vedere vecchio e malato. Runa lo segue leggendo le orme, e sulla stessa neve trova quelle di Isa, una bambina sola. Suo zio Oddo l'aveva lasciata nel bosco perché in casa non c'era più farina. Il lupo l'ha trovata prima di tutti ed è rimasto con lei.`, f: [`Quando arrivano gli uomini del paese, un dardo colpisce Grigio. Runa e Isa lo tengono caldo tutta la notte, una per parte, e lui ce la fa.

Vanno a vivere tutti alla Rocca. Grigio zoppica e dorme di traverso, dove dà più fastidio. La domenica viene Oddo a trovare la bambina.`, `Oddo l'aveva abbandonata, e poi era tornato indietro a cercarla. Isa lo ascolta, ma non torna con lui.

La sua casa adesso è il lupo. «È lui, la casa», dice, e va con lui e con Runa alla Rocca.`, `Oddo lo confessa da sé, davanti a tutto il paese, prima che qualcuno lo accusi. Da allora la farina si conta in piazza, perché nessun altro si trovi a scegliere come lui.

Isa resta al villaggio con Tecla, e Grigio torna con Runa. Lei ripensa ai propri genitori, che avevano abbandonato anche lei, e per la prima volta riesce a capirli un poco.`] },
  bugie: { c: `Tutto il paese mente all'inquisitrice Selene, e mente male, per proteggere un ragazzo: Nando, un disertore, che la madre Filomena e i vicini si passano di casa in casa. Selene lo capisce. Il suo mestiere sarebbe denunciarlo, e lei era lì solo perché non riusciva a dormire.`, f: [`I suoi verbali sono perfetti, e concludono: «Nessuna irregolarità». Nando può tornare a casa. Sua madre, che faceva finta di non sapere dov'era, lo sapeva dal primo giorno.

Quella notte Selene dorme nove ore di fila.`, `Nando si è salvato, ma deve stare lontano. Sua madre aspetta una lettera ogni giovedì, e la lettera non può arrivare.

Allora la scrive Selene, inventandola, con tanto di apostrofo sbagliato per farla sembrare di lui. È la prima bugia della sua vita, e dopo dorme nove ore.`, `Qualcosa nei verbali non torna, e Nando non può più restare. Selene lo accompagna lei stessa al confine, di notte, e lo lascia andare.

Qualche tempo dopo, con la posta, arriva a Filomena la prima lettera vera. Selene, che non dormiva mai, si fa nove ore.`] },
  conti: { c: `Brando apre la locanda e invita a cena le persone a cui deve qualcosa. Con Nella il conto è diverso dagli altri: suo padre, Ottone, era uno dei soldati che Brando lasciò indietro. Lei non sa come morì.`, f: [`Vengono tutti, e i dodici tavoli sono pieni. Arriva anche la madre di Nella.

I debiti non si cancellano con una cena. Però sono seduti alla sua tavola, e si può cominciare a pagare un piatto alla volta.`, `Vengono in pochi. Al tavolo storto, quella sera, mangiano soltanto Brando e Nella.

Lui le racconta di Ottone, chi era e com'è andata. Poi si mettono a scrivere di nuovo gli inviti e li rispediscono: venerdì prossimo si riprova.`, `Brando ha taciuto con Nella la verità su suo padre. Lei la scopre e se ne va.

Lui scrive il nome di Ottone sul muro, appende il cartello «Si riapre domani» e, per la prima volta, chiude per andare a cercare qualcuno invece di scappare. Alla fine è Nella che torna, e bussa.`] },
  venerdi: { c: `Alla tavola di Brando si ritrovano i protagonisti delle storie brevi, ognuno con quello che gli è successo. Sul muro Brando tiene una fila di tacche, una per chi è venuto.

Se qualche sedia resta vuota non se la prende. «Non mancano», dice. «Arrivano». E venerdì prossimo apparecchia di nuovo per tutti.`, imp: `Questa volta ci siete tutti, e nessuna sedia è vuota. Allora Brando ne aggiunge una, per chi una notte se ne andò e nessuno lo sentì uscire. Bussano: tre colpi. Dalla cucina qualcuno chiede già se ha cenato.` },
};
export const PRINCIPALI = ['campana', 'silenzio', 'maschera', 'venti'];
// Per i finali che mancano: dove la strada poteva cambiare, senza dire che cosa succede. Stesso ordine di `fini`; per un'impresa uno solo.
// Una riga, al massimo 170 caratteri, e mai il titolo del finale. Se cambia la condizione di un finale, va cambiata anche qui
const ULTIMA = 'Tutto si decide con l\'ultima scelta: prova una risposta che non hai ancora dato.';
export const INDIZI = {
  campana: ['L\'ultima scelta del capitolo 5, se lungo la strada non hai perso quasi nessuno.'], silenzio: ['L\'ultima scelta del capitolo 5. Da lì si può sempre passare.'], maschera: ['Non basta l\'ultima scelta: conta anche quanti compagni non sono più con te quando arrivi in cima.'], venti: ['Bisogna arrivare in cima con tutti, ma proprio tutti, i compagni. Anche quelli facili da perdere.'],
  zaira: ['La notte del furto conta quanto rumore si fa. Pensa bene a chi mandare avanti, e come.'], nord: ['Il carbone non basta per sbagliare. Prima di dare del bugiardo a qualcuno, guarda bene le prove.'], rotta: ['Sulla rotta c\'è sempre un modo per non perdere niente del carico. Di solito non è il più veloce.'],
  corone: [ULTIMA, ULTIMA, 'Nella capitale qualcuno vende carta usata da pacchi. Vale la pena di guardare che cosa c\'è scritto sopra.'],
  borgo: [ULTIMA, ULTIMA, 'Durante la settimana, in paese, ci sono delle vecchie cartoline. Cercale prima di domenica.'],
  torneo: [ULTIMA, ULTIMA, 'Non contano solo gli scontri: fra una gara e l\'altra c\'è chi si può conquistare con un gesto gentile.'],
  mostro: [ULTIMA, ULTIMA, 'Serve un quaderno pieno di appunti, e nessuna diagnosi sbagliata. Visita tutti, e con calma.'],
  fantasmi: [ULTIMA, ULTIMA, 'In ognuno dei tre casi c\'è una soluzione che accontenta sia i vivi sia i morti. Trovale tutte.'],
  ricordi: [ULTIMA, ULTIMA, 'Cerca tutte le tracce in ogni sogno, anche nell\'ultimo: aprono risposte che altrimenti non compaiono.'],
  giallo: ['Dipende da chi accusi. Prova a sbagliare.', 'Bisogna accusare bene, e poi scegliere che cosa fare della chiave.', 'Bisogna accusare bene, e poi scegliere che cosa fare della chiave.'],
  posta: [ULTIMA, ULTIMA, 'Conta quante lettere arrivano in tempo. Studia la carta prima di scegliere la strada.'],
  recita: [ULTIMA, ULTIMA, 'Usa gli intervalli per cercare indizi, e dai un\'occhiata ai bauli della compagnia.'],
  coperto: ['Dipende da che cosa risponde Tessa, l\'ultima notte.', 'Dipende da che cosa risponde Tessa, l\'ultima notte.', 'Il registro dei clienti va riempito giusto: prima dell\'ultima notte bisogna capire chi sono di giorno.'],
  testimone: [ULTIMA, ULTIMA, 'Rimettere le cose al loro posto non basta: di ognuna bisogna scoprire anche il perché.'],
  carovana: [ULTIMA, ULTIMA, 'Quando l\'acqua sale, conta quanti ne riprendi prima che si bagnino. L\'ordine in cui vai è importante.'],
  fratelli: ['Conta quello che i due fratelli non si dicono. Prova a tacere dove avevi parlato.', 'Conta quello che i due fratelli si dicono. Prova a cambiare solo una delle scelte importanti.', 'Il rapporto, la domanda sulla zattera, la polvere: tre volte ci si può fidare dell\'altro.'],
  smemora: [ULTIMA, 'Prima di scendere sul ghiaccio, parla con tutti e fatti dire tutto: all\'ultima scelta ti servirà.', ULTIMA],
  trasloco: ['Dipende dal consiglio che Nilla dà a Isaura, alla fine.', 'Dipende dal consiglio che Nilla dà a Isaura, alla fine.', 'Dipende dal consiglio che Nilla dà a Isaura, alla fine.'],
  centralino: ['Dipende da a chi passi l\'ultima telefonata.', 'Dipende da a chi passi l\'ultima telefonata.', 'Dipende da a chi passi l\'ultima telefonata.'],
  carta: ['Dipende da che cosa Marzia fa della carta finita.', 'Dipende da che cosa Marzia fa della carta finita.', 'Dipende da che cosa Marzia fa della carta finita.'],
  drago: [ULTIMA, ULTIMA, 'Conta come ti sei avvicinata a lui, stagione dopo stagione. Con la corda si fa prima, ma se ne ricorda.'],
  muro: [ULTIMA, ULTIMA, 'La notte, quando bussano, si può anche rispondere. Più di una volta.'],
  faro: ['Nel faro ci sono carte e oggetti che raccontano una vecchia notte. Leggi tutto prima dell\'alba.', 'Dipende dall\'ultima scelta, all\'alba.', 'Si può arrivare all\'alba anche senza aver capito tutto.'],
  ferro: ['Dipende da dove Mina va a prendere quello che le serve, l\'ultima notte.', 'Dipende da dove Mina va a prendere quello che le serve, l\'ultima notte.', 'La terza strada c\'è solo per chi ha messo in fila i ribattini, ha guardato sotto ai candelieri e, l\'ultima notte, ha parlato con tutti.'],
  programma: ['Dipende da come Mela vuole l\'ultimo spettacolo.', 'Dipende da come Mela vuole l\'ultimo spettacolo.', 'La terza strada c\'è solo per chi, strada facendo, si è accorto di che cosa mancava: a tavola, davanti a una porta e in fondo a un baule.'],
  tacca: ['Dipende da che cosa dice Orso l\'ultima notte.', 'Dipende da che cosa dice Orso l\'ultima notte.', 'La terza strada c\'è solo per chi ha letto tutto quello che c\'era da leggere, e poi ha fatto una domanda in famiglia.'],
  polvere: ['Dipende da come Odilia decide di correre l\'ultima tappa.', 'Dipende da come Odilia decide di correre l\'ultima tappa.', 'La terza strada c\'è solo per chi, l\'ultima sera, si guarda intorno e parla con chi di solito vince.'],
  correre: ['Dipende da che cosa decide Ilde in riva al lago.', 'Dipende da che cosa decide Ilde in riva al lago.', 'La terza strada c\'è solo per chi, l\'ultimo giorno, ha guardato bene tutto quello che c\'è in paese.'],
  bandiera: ['Dipende da che cosa decide Eleonora all\'alba, davanti al molo.', 'Dipende da che cosa decide Eleonora all\'alba, davanti al molo.', 'La terza strada c\'è solo per chi, l\'ultima sera, ha guardato bene tutto quello che c\'è sul ponte.'],
  oca: ['Dipende da che cosa decide Zelinda nell\'ultima casella.', 'Dipende da che cosa decide Zelinda nell\'ultima casella.', 'La terza risposta c\'è solo per chi, strada facendo, ha parlato con tutti quelli che aspettavano.'],
  giganti: ['Dipende da che cosa dice Egle alla fine.', 'Dipende da che cosa dice Egle alla fine.', 'La terza risposta c\'è solo per chi ha letto bene: un registro, una scritta e un\'asta.'],
  posa: ['Dipende da che cosa si risponde l\'ultima mattina.', 'Dipende da che cosa si risponde l\'ultima mattina.', 'La terza risposta c\'è solo per chi ha guardato bene la casa di Adalgisa: la finestra e lo scalino.'],
  maschere: ['Dipende da che cosa si decide sotto il lampadario.', 'Dipende da che cosa si decide sotto il lampadario.', 'La terza strada si apre solo a chi ha sentito tutte e tre le risposte: ognuno le dice a una faccia sola.'],
  nome: ['Dipende da che cosa si fa del registro, all\'alba.', 'Dipende da che cosa si dice al caporale, all\'alba.', 'La terza risposta non c\'è sempre: conta la prima domanda fatta nel bosco.'],
  tavola: ['Dipende da che cosa fa Kasimir, davanti all\'ultima domanda.', 'Dipende da che cosa fa Kasimir, davanti all\'ultima domanda. L\'altra risposta.', 'La terza risposta non c\'è sempre: conta come si è stati a tavola tutte e tre le sere.'],
  traduttrice: ['Dipende da che cosa si fa della penna, l\'ultimo giorno.', 'Dipende da chi deve sentire, l\'ultimo giorno.', 'La terza risposta non c\'è sempre: conta come si è tradotto nei primi due giorni.'],
  orecchio: ['Dipende da chi bussa, l\'ultima sera.', 'Dipende da che cosa si dice, quando si apre la porta.', 'Dipende da che cosa non si dice, quando si apre la porta.'],
  scelte: ['La città può sapere, oppure no. Poi c\'è una cosa da tenere addosso ancora un giorno.', 'La città può sapere, oppure no. C\'è chi il segreto lo ha sempre tenuto.', 'Se la città sa, qualcuno chiederà del ferro.'],
  cronaca: ['Dipende da che cosa si trova sul leggio, l\'ultima sera.', 'Dipende da che cosa si trova sul leggio, l\'ultima sera.', 'Il secondo giorno, in piazza, c\'è chi ama raccontare. Prova ad ascoltarlo fino in fondo, senza correggerlo.'],
  cinque: ['Conta chi si accusa, e quello che si fa subito dopo.', 'Conta chi si accusa, e quello che si fa subito dopo.', 'Quando la porta è aperta, qualcuno fa un\'offerta.'],
  legno: ['Berta scopre qualcosa sul passato delle due valli. Alla fine può decidere che cosa farne.', 'Berta scopre qualcosa sul passato delle due valli. Alla fine può decidere che cosa farne.', 'Prima dello scontro decisivo si sceglie con quali armi andarci.'],
  fila: ['Lungo la discesa ci sono indizi che non quadrano. Raccoglili, e parlane prima che sia finita.', 'Dipende da che cosa fa Tullia di un certo foglio, alla fine.', 'Dipende da che cosa fa Tullia di un certo foglio, alla fine.'],
  casa: ['Conta dove si nasconde una cosa: scegli un posto che regga davvero agli anni.', 'Conta dove si nasconde una cosa. Prova un posto buono, ma non il migliore, la prima volta.', 'Conta dove si nasconde una cosa. Nell\'ultima epoca si può anche sbagliare posto.'],
  dopo1: [ULTIMA, ULTIMA, 'Tieni due elenchi: quello che arriva col fiume e quello che manca in paese. Cercali tutti e due per intero.'],
  dopo2: [ULTIMA, ULTIMA, 'Impara a conoscere tutti quelli che incontri, su tutte e due le sponde: qualcuno te ne chiederà il nome.'],
  dopo3: [ULTIMA, ULTIMA, 'Nei tre ricordi si può scegliere se abbellire le cose. Prova a lasciarle sempre com\'erano.'],
  dopo4: [ULTIMA, ULTIMA, 'Ogni indizio ha due metà: va guardato in piedi e anche in ginocchio.'],
  dopo5: [ULTIMA, ULTIMA, 'Conta dove metti ognuno sulla mappa. Ascolta bene che cosa chiedono: si può arrivare ad accontentare tutti.'],
  spai1: ['Dipende da quante cose tornano al posto giusto. Prova a essere meno precisa.', 'Dipende da quante cose tornano al posto giusto. Quasi tutte, ma non tutte.', 'Dipende da quante cose tornano al posto giusto. Guardati bene intorno prima di posarle.'],
  spai2: [ULTIMA, ULTIMA, 'Le conversazioni a metà vanno ricomposte bene, sbagliando il meno possibile.'],
  spai3: [ULTIMA, ULTIMA, 'A Treluci non avere fretta: ci sono una panca su cui restare seduti e una nave su cui salire.'],
  spai4: [ULTIMA, ULTIMA, 'Guarda bene la lampada, e poi chiedi, invece di usarla e basta.'],
  spai5: [ULTIMA, ULTIMA, 'Conta quanto combaciano le sere raccontate in due. Prova a ricostruirle senza errori.'],
  primo: ['La campanella può riprendere un minuto molte volte. Conta quante volte la usi.'],
  latta: ['Dipende da quali ricordi tieni nei cassetti. Prova a pensare soprattutto al ragazzo.', 'Dipende da quali ricordi tieni nei cassetti. Ce ne sono alcuni che vengono da un altro tempo.', 'Dipende da quali ricordi tieni nei cassetti. Prova a mescolarli, o a tenere quelli utili.'],
  guado: ['Conta l\'ultima notte, e anche quanto Corvo è sincero con Wanda, a voce e per scritto.', 'Conta quanto Corvo è sincero con Wanda. Prova a esserlo solo a metà.', 'Prova a non essere sincero mai, o a sbagliare l\'ultima notte.'],
  esame: ['Servono manovre quasi perfette, soprattutto l\'ultima.', 'Dipende dall\'ultima manovra e da quelle prima: basta qualche errore.', 'Dipende dall\'ultima manovra. Prova a sbagliarla.'],
  debito: ['Nei tre colloqui bisogna arrivare al punto con tutto il tatto possibile, sempre.', 'Nei tre colloqui si può arrivare al punto anche con qualche inciampo.', 'Dipende dall\'ultimo colloquio. Prova a dirlo troppo presto.'],
  ese1: ['Dipende da dove Aren sceglie di stare, alla fine.', 'Conta quanto sono buoni i rapporti della sera. Se reggono, alla fine c\'è un posto in più dove stare.', 'Dipende da dove Aren sceglie di stare, alla fine.'],
  scuse: ['Dipende da che cosa Saya decide per la scuola.', 'Dipende da che cosa Saya decide per la scuola.', 'Ritrova bene le tre forme, e alla fine lascia che a decidere sia qualcun altro.'],
  zuppa: ['Dipende da quanto dice Fosco, alla fine.', 'Dipende da quanto dice Fosco, alla fine.', 'Ritrova bene le ricette, e alla fine di\' le cose come stanno.'],
  fabbro: ['Dipende dalle parole che restano per l\'ultima sera. Prova a finirle prima.', 'Dipende da quanto ti fai capire. Anche qualche parola storta va bene.', 'Ogni parola conta: fatti capire bene ogni giorno, e tieni le migliori per l\'ultima sera.'],
  orme: ['Dipende da come segui le piste. Prova a perderti un po\'.', 'Le piste vanno seguite bene. Poi conta che cosa risponde Runa quando tutti la guardano.', 'Segui le piste senza errori. Quando tutti guardano Runa, non sempre tocca a lei parlare.'],
  bugie: ['L\'ultimo verbale deve reggere. Poi conta dove mandi chi deve partire.', 'L\'ultimo verbale deve reggere. Poi conta dove mandi chi deve partire.', 'Dipende dall\'ultimo verbale. Prova a sbagliarlo.'],
  conti: ['Con le tre porte serve il discorso giusto, almeno quasi sempre. E con Nella bisogna essere sinceri.', 'Con Nella bisogna essere sinceri. Con gli altri, può andare storta.', 'Conta il discorso che fai a Nella. Prova a sbagliarlo.'],
  venerdi: ['Finisci le altre storie brevi sui compagni, poi torna a cena.'],
};
