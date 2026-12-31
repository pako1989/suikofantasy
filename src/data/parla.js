// Parlare in battaglia: contro i capi della storia principale chi ha qualcosa da dire può dirla, al posto di un attacco. Regole in battle-core.js (`parola()`, `dice()`), prova test/parla.cjs.
// Una voce per scontro (FIGHTS): `chi` parla, `e` che cosa ne viene (EFFETTI), `t` le battute [chi, testo] come nelle svolte: null è il narratore, il capo si chiama col suo nome in ENEMIES.
// Ognuno parla una volta sola, e in uno scontro si parla due volte in tutto (VOLTE). Aren è sempre nel gruppo, quindi ogni capo vuole la sua voce. Solo cose che si sanno già in quel momento, 150 caratteri al massimo.
export const VOLTE = 2;
export const EFFETTI = {
  esita: { t: 'Perde tempo', d: 'Se ascolta, il suo turno arriva più tardi.' },
  apre: { t: 'Si scopre', d: 'Se ascolta, abbassa la guardia di due tacche.' },
  cuore: { t: 'Coraggio', d: 'Dà forza ai vostri: tutto il gruppo guadagna 15 PS.' },
};
export const PARLA = {
  custode: [
    { chi: 'aren', e: 'esita', t: [['aren', 'Non vogliamo portarle via niente! Vogliamo solo sapere chi è!'], [null, 'Il Custode si ferma a metà di un passo. Poi lo finisce.']] },
    { chi: 'latta', e: 'apre', t: [['latta', 'COLLEGA. TURNO FINITO. PUOI ANDARE.'], ['guardiano', '...TURNO... NON... FINITO.'], ['latta', 'LO DICEVO ANCH\'IO.']] },
    { chi: 'nives', e: 'cuore', t: [['nives', 'Se qualcuno si rompe un osso qui sotto, glielo aggiusto da arrabbiata. Siete avvisati.']] },
    { chi: 'brando', e: 'cuore', t: [['brando', 'È grosso. Anche il forno era grosso, e il pane lo facciamo lo stesso.']] },
  ],
  ilaria: [
    { chi: 'aren', e: 'esita', t: [['aren', 'Mi hai insegnato tu che si chiede, prima di colpire!'], ['ilaria', '...Te l\'ho insegnato, sì.'], [null, 'La lama resta alta un istante di troppo.']] },
    { chi: 'nives', e: 'apre', t: [['nives', 'Li conoscevo anch\'io, quei nomi! Uno per uno!'], ['ilaria', 'Lo so, Nives. È per questo che non ti guardo.']] },
    { chi: 'brando', e: 'cuore', t: [['brando', 'Capitana, ha mangiato alla mia tavola. Io il posto non glielo tolgo. Però adesso passo.']] },
    { chi: 'latta', e: 'esita', t: [['latta', 'CAPITANA ILARIA. BATTITO IRREGOLARE. LEI NON VUOLE.'], ['ilaria', 'No. Non voglio.']] },
  ],
  esattore: [
    { chi: 'aren', e: 'esita', t: [['aren', 'Quanto costa lasciarci passare?'], ['esattore', 'Dunque: passaggio, disturbo, orario notturno... un momento che faccio la somma.']] },
    { chi: 'fosco', e: 'apre', t: [['fosco', 'Trecento corone anticipate. Le ho spese in spezie.'], ['esattore', 'In SPEZIE?!']] },
    { chi: 'ottavia', e: 'apre', t: [['ottavia', 'Il sigillo sul mio ordine d\'arresto è storto. Lei l\'ha guardato, prima di eseguire?'], ['esattore', 'Io guardo le cifre, signora! ...Storto quanto?']] },
    { chi: 'kasimir', e: 'esita', t: [['kasimir', 'Per la mia cella mi ha fatto pagare la finestra. Non c\'era una finestra.'], ['esattore', 'Era una finestra prevista!']] },
    { chi: 'brando', e: 'cuore', t: [['brando', 'Ragazzi, uno che fa pagare l\'aria non sa respirare. Teniamolo in movimento.']] },
    { chi: 'nives', e: 'cuore', t: [['nives', 'Se vinciamo gli mando io una fattura. Bende, ago, filo e pazienza.']] },
  ],
  mietitore: [
    { chi: 'aren', e: 'esita', t: [['aren', 'Vi sentiamo! Resistete ancora un poco!'], [null, 'Dentro la gabbia le luci battono tutte insieme, una volta sola. Le lame perdono il ritmo.']] },
    { chi: 'latta', e: 'apre', t: [['latta', 'SPINGETE DA DENTRO. NOI TIRIAMO DA FUORI.'], [null, 'La gabbia del petto si gonfia. Una saldatura cede.']] },
    { chi: 'ottavia', e: 'cuore', t: [['ottavia', 'È una macchina: fa sempre la stessa apertura. E noi la conosciamo già.']] },
    { chi: 'nives', e: 'cuore', t: [['nives', 'Là dentro c\'è gente. E io non ho mai lasciato un paziente a metà.']] },
    { chi: 'runa', e: 'cuore', t: [['runa', 'Grigio non ha paura. Ha solo le orecchie basse perché tira vento.']] },
    { chi: 'kasimir', e: 'cuore', t: [['kasimir', 'Una macchina non si arrende e non si offende. Per una volta, posso colpire senza chiedere scusa.']] },
  ],
  inquisitrice: [
    { chi: 'aren', e: 'esita', t: [['aren', 'Con due dita. Salutava così. E sorrideva!'], ['inquisitrice', '...Mio fratello non sorride in servizio.'], [null, 'La punta della lancia trema appena.']] },
    { chi: 'ottavia', e: 'apre', t: [['ottavia', 'Ci arresta, ma non ci crede colpevoli. È una mossa che non si può difendere, Inquisitrice.'], ['inquisitrice', 'È la legge. Non è una mossa.']] },
    { chi: 'nives', e: 'esita', t: [['nives', 'Da quanto non dorme?'], ['inquisitrice', 'Non è pertinente.'], ['nives', 'Lo è sempre.']] },
    { chi: 'brando', e: 'cuore', t: [['brando', 'Ha freddo anche lei, ragazzi. Finiamo presto, che poi si scalda qualcosa per tutti.']] },
    { chi: 'dragan', e: 'cuore', t: [['dragan', 'Tre contro uno! ...No, aspetta. Siamo noi, i tanti? Che strana sensazione!']] },
  ],
  cerimoniera: [
    { chi: 'milo', e: 'apre', t: [['milo', 'Signore e signori, attenzione alla mano sinistra!'], [null, 'Dodici braccia si voltano a sinistra. A destra non c\'è più nessuno di guardia.']] },
    { chi: 'aren', e: 'esita', t: [['aren', 'Non so ballare! Me l\'hanno sempre detto!'], [null, 'La Cerimoniera inclina il viso di porcellana. Un ballerino che sbaglia il tempo non lo aveva previsto.']] },
    { chi: 'latta', e: 'esita', t: [['latta', 'RICHIESTA: UN BRANO PIÙ LENTO.'], [null, 'La musica, per qualche battuta, rallenta davvero.']] },
    { chi: 'amalia', e: 'cuore', t: [['amalia', 'Era solo un disegno su una scatola! E i disegni li so finire!']] },
    { chi: 'ottavia', e: 'cuore', t: [['ottavia', 'Tre passi e un giro, sempre uguali. Contate con me e siete già salvi.']] },
    { chi: 'nives', e: 'cuore', t: [['nives', 'Nessuno balla finché non lo dico io. È un ordine del medico.']] },
  ],
  ilaria4: [
    { chi: 'aren', e: 'apre', t: [['aren', 'Undici volte hai salvato quella casa. Chi ha salvato te?'], ['ilaria4', 'Non era nel conto.'], ['aren', 'Allora il conto era sbagliato!']] },
    { chi: 'nives', e: 'esita', t: [['nives', 'Non sono qui per odiarla. Ci ho provato. Costa troppa fatica.'], ['ilaria4', '...Sei cresciuta, Nives.']] },
    { chi: 'brando', e: 'cuore', t: [['brando', 'Quando abbiamo finito si mangia. Tutti. Anche lei, capitana, e non voglio discutere.']] },
    { chi: 'ottavia', e: 'esita', t: [['ottavia', 'Questa apertura la conosco, Ilaria. L\'ho battuta una volta.'], ['ilaria4', 'E io ho riso. Lo ricordo.']] },
  ],
  coro: [
    { chi: 'aren', e: 'esita', t: [['aren', 'Ricominciare non serve! Diteci come vi chiamate!'], ['coro', '...COME... ...CI CHIAMIAMO...']] },
    { chi: 'oreste', e: 'apre', t: [['oreste', 'Leandro! Guardia bassa! Quarant\'anni che te lo ripeto!'], [null, 'Fra diecimila voci, una ride. Un braccio di vetro si abbassa.']] },
    { chi: 'vera', e: 'apre', t: [['vera', 'Uno alla volta! Vi sento, ma uno alla volta! Ho tutta la notte!'], ['coro', '...UNO... ...ALLA VOLTA...']] },
    { chi: 'nives', e: 'cuore', t: [['nives', 'Hanno solo paura del buio. E noi col buio siamo bravi.']] },
    { chi: 'latta', e: 'esita', t: [['latta', 'SIETE STRETTI, LÀ DENTRO. LO SO COM\'È.'], ['coro', '...TU... ...SAI...']] },
    { chi: 'brando', e: 'cuore', t: [['brando', 'Piano con quelle schegge, ragazzi. C\'è gente, lì dentro.']] },
  ],
  campanaro5: [
    { chi: 'aren', e: 'apre', t: [['aren', 'Io non sono solo! È l\'unica differenza, fra me e te!'], ['campanaro5', 'È quello che manca a me. Lo so. Non serve gridarlo.']] },
    { chi: 'nives', e: 'esita', t: [['nives', 'Guardami. Ti sembro una che ha bisogno di essere salvata?'], ['campanaro5', '...No. Non lo sei mai sembrata.']] },
    { chi: 'ilaria', e: 'esita', t: [['ilaria', 'Il piede sinistro. Anche a te avrei dovuto dirlo.'], [null, 'Novantanove ombre guardano in basso, tutte insieme.']] },
    { chi: 'brando', e: 'cuore', t: [['brando', 'In alto siamo arrivati. Adesso si tratta solo di tornare giù per cena.']] },
    { chi: 'latta', e: 'cuore', t: [['latta', 'CAMPANE: UNA. NOI: DI PIÙ.']] },
  ],
  telaio5: [
    { chi: 'aren', e: 'esita', t: [['aren', 'Non hai contato male! Nessuno può contarci tutti!'], ['telaio5', 'NESSUNO? ...NEMMENO IO?']] },
    { chi: 'nives', e: 'apre', t: [['nives', 'Ne ho perse anch\'io, di persone. Si smette di contare e si fascia chi c\'è.'], ['telaio5', 'E QUELLI CHE NON CI SONO?'], ['nives', 'Quelli si ricordano.']] },
    { chi: 'latta', e: 'apre', t: [['latta', 'ANCHE IO SONO STATO COSTRUITO PER UNA COSA SOLA. POI HO SMESSO.'], ['telaio5', 'SI PUÒ SMETTERE?'], ['latta', 'SÌ. FA PAURA. POI NO.']] },
    { chi: 'milo', e: 'cuore', t: [['milo', 'Ione, resisti! È un trucco! Se si vede non è un trucco!']] },
    { chi: 'brando', e: 'cuore', t: [['brando', 'Come con Grigio: voce bassa, mani larghe, e nessuno scappa.']] },
    { chi: 'runa', e: 'cuore', t: [['runa', 'Chi si difende ha male. Lo so fare, questo. Fatemi vedere la zampa.']] },
  ],
};
