# Rapporto delle fasi

Un resoconto per ogni fase del piano del 27 dicembre 2026. Senza spoiler.

## Rapporto complessivo

Le otto fasi sono concluse, dalla 0.68.0 alla 0.72.0. Ogni versione è stata unita solo con la suite completa superata.

| Fase | Versione | Che cosa è cambiato |
|---|---|---|
| 1 e 2 | 0.68.0 | I compagni ricordano le scelte; gli incarichi conclusi tornano più avanti |
| 3 e 4 | 0.69.0 | Legami che nascono da come si gioca; cinque scontri con un obiettivo |
| 5 e 6 | 0.70.0 | Un sentimento che può sbocciare; un mistero facoltativo in sette posti |
| 7 | 0.71.0 | Aperture per le altre storie, rimandi e persone di passaggio |
| 8 | 0.72.0 | Storia nuova con due protagonisti, tre finali e campo di battaglia largo |

**Storia principale**: battute, finali e personalità esistenti non sono stati cambiati, solo aggiunte. **Salvataggi**: quelli vecchi si aprono e continuano. **Senza rete**: i file nuovi rientrano da soli nella copia salvata.

**Restano aperti**
- Nessuno degli scontri nuovi è stato giocato da una persona: le misure vengono da partite automatiche.
- Il campo largo e la fluidità non sono stati provati su un telefono vero.
- Gli incarichi lasciati indietro non hanno conseguenze.

## Fasi 1 e 2: compagni che ricordano, incarichi che lasciano traccia (0.68.0)

**Fatto**
- Quindici conversazioni al falò, una per compagno, che cambiano secondo una scelta già fatta: 38 varianti.
- Trentasei frasi che i compagni dicono camminando, senza fermare il gioco. Ognuna si sente una volta sola.
- Diciannove ritorni: ognuno dei 13 incarichi ha almeno una conseguenza più avanti, con qualcosa da dire e spesso un dono.

**File**: `src/data/memorie.js`, `src/voci.js`, `src/data/tracce.js` (nuovi); agganci in `src/world.js`, `src/main.js`, `css/stile.css`.

**Prove**: `test/tracce.cjs` (nuova) gioca tutte le varianti, controlla che ogni frase possa comparire, che a ogni persona si arrivi a piedi e che i doni si prendano una volta sola. L'esito della suite completa è nella richiesta di unione della versione.

**Problemi risolti**
- Quattro ritorni erano in punti non raggiungibili o addosso ad altre persone: spostati.
- Una conversazione leggeva la proposta fatta prima di un voto invece del suo esito: corretta.

**Salvataggi**: compatibili. Chi non ha fatto una scelta, o l'ha fatta in una versione che non la registrava, non vede quella conversazione.

**Limiti**: i ritorni riguardano solo gli incarichi conclusi; quelli lasciati indietro non hanno conseguenze.

## Fasi 3 e 4: legami che crescono, obiettivi negli scontri (0.69.0)

**Fatto**
- Il gioco tiene il conto, senza mostrarlo, di chi combatte insieme, delle combo usate e di chi rimette in piedi chi.
- Da lì nascono 19 conversazioni al falò e 38 scambi di battute dopo lo scontro. Una combo usata sei volte guadagna una stella, una volta sola.
- Le otto combo che non avevano una conversazione adesso ce l'hanno.
- Cinque scontri dei capitoli 2, 3 e 4 hanno un obiettivo: due da reggere, due in cui proteggere, uno in cui fermare qualcuno. Scene e battute intorno non cambiano.

**File**: `src/data/legami.js`, `src/legami.js`, `src/data/obiettivi.js` (nuovi); `src/battle.js`, `src/world.js`, `src/data/chats.js`, `src/art/creatures.js`, `css/stile.css`.

**Prove**: `test/legami.cjs` (nuova), `test/obiettivi.cjs` (estesa). Misure degli scontri con obiettivo, giocati dal computer: a Normale fra 83% e 100% di vittorie, a Difficile in genere fra 70% e 100%; il più duro stava fra 33% e 67% ed è stato accorciato di due turni dopo la misura. Uno resta facile anche a Difficile (100%).

**Problemi risolti**: due obiettivi erano troppo severi alla prima misura (fino al 17% a Difficile) e sono stati ammorbiditi.

**Salvataggi**: compatibili; i conti partono da zero alla prima vittoria.

**Limiti**: gli scontri con obiettivo sono stati giocati dal computer, non da una persona.

## Fasi 5 e 6: il filo sentimentale, un mistero nel mondo (0.70.0)

**Fatto**
- Un sentimento della storia principale può sbocciare ed essere detto chiaramente, se tre scelte già esistenti lo hanno preparato (ne bastano due). Resta possibile non ricambiare. Un secondo legame, fra due compagni, nasce dagli scontri affrontati insieme.
- Due finali se ne ricordano con poche righe in più. Nessun finale cambia.
- Un mistero facoltativo in sette posti: si trova, si legge, si riconosce. Sbagliare non costa niente. Gli aiuti crescono a richiesta, e chi cammina con il gruppo può accorgersi della prossima cosa da trovare.

**File**: `src/data/cuore.js`, `src/data/postina.js` (nuovi); righe aggiunte in `src/data/story5.js`, `src/data/finali.js`, `src/diario.js`.

**Prove**: `test/cuore.cjs` (64 combinazioni di scelte, tutte le risposte) e `test/mistero.cjs` (ogni cosa raggiunta a piedi in tre momenti della storia, compagni assenti, errori e aiuti toccando i pulsanti).

**Salvataggi**: compatibili. Nelle partite vecchie valgono le scelte già registrate.

**Limiti**: «Il mondo dopo» se ne ricorda dalla 0.73.0.

## Fase 7: aperture illustrate, rimandi e camei (0.71.0)

**Fatto**
- Quindici aperture: un quadro animato e poche righe prima del titolo di ogni storia che si apre dal menu. Si salta con un tocco. Il seguito e le due storie da leggere dopo restano com'erano.
- Quattordici oggetti che parlano di un'altra storia e tre persone di passaggio. Facoltativi, senza premi e senza anticipazioni.

**Problema trovato e risolto**: nei quadri a pixel (quelli che si vedono se le illustrazioni sono spente o non arrivano) le persone mancavano dalla 0.44.0. Ora ci sono, anche in stile anime, e la prova lo controlla.

**File**: `src/data/aperture.js`, `src/data/camei.js` (nuovi), `src/quadri.js`, `src/data/storie.js`, `src/main.js`.

**Prove**: `test/aperture.cjs` (tutte le figure di tutti i quadri nei due orientamenti, ogni rimando raggiunto a piedi, avvio vero dal titolo).

**Salvataggi**: nessun dato nuovo.

## Fase 8: «Due fratelli, due bandiere» (0.72.0)

**Fatto**
- Storia nuova, autonoma, dal menu «Altre storie». Si guidano i due protagonisti a turno: quello che decide uno cambia ciò che trova l'altro. Cinque scelte che pesano, tre finali.
- Alcuni lavori scelti prima di uno scontro ne cambiano davvero il campo.
- Campo di battaglia largo, con muri, alture e un obiettivo nuovo (le bandiere). È una regola riutilizzabile, usata per ora in tre scontri.
- Sedici volti nuovi composti da ritratti già presenti, un'apertura, Quaderno, guida verso l'obiettivo.

**File**: `src/data/story30.js`, `scene30.js`, `chars30.js`, `looks30.js`, `maps30.js`, `src/art/props30.js`, `src/coreo30.js` (nuovi); `src/battle-core.js`, `src/battle.js`, `css/stile.css` per il campo largo.

**Prove**: `test/fratelli.cjs` (tre partite fino ai tre finali, anche con scontri veri; regole del campo largo), `test/obiettivi.cjs` (campo largo giocato sullo schermo, in verticale e in orizzontale), `test/guida2.cjs`, `test/orfani.cjs`, `test/arti.cjs`, `test/aperture.cjs`.

**Equilibrio** (40 partite automatiche per misura, vittorie a Normale e Difficile): scontro centrale 85% e 40%, primo capo 88% e 40%, capo finale 100% e 60%.

**Problema trovato e risolto**: con un obiettivo e un capo nello stesso scontro, in orizzontale il suggerimento copriva il nome del capo.

**Salvataggi**: compatibili. La storia ha i suoi, separati.

**Limiti**: il campo largo è stato provato sul computer con uno schermo da telefono, non su un telefono vero.

## «Il paese che dimentica» (0.75.0)

**Fatto**
- Storia nuova, autonoma, dal menu «Altre storie»: quattro giornate, tre notti in cui si sceglie quali parole salvare, tre finali. Le parole perse spariscono davvero dai testi, e cambiano case, incontri e scontri.
- Regola nuova per gli scontri: alcune tecniche nemiche fanno dimenticare una mossa per tre turni; una cura la rende.
- Nove volti composti da ritratti già presenti, Quaderno, guida, apertura.

**File**: `src/data/story31.js`, `scene31.js`, `chars31.js`, `looks31.js`, `maps31.js`, `src/art/props31.js`, `src/coreo31.js`, `src/vocabolario.js` (nuovi); `src/battle-core.js`, `src/scheda.js`.

**Prove**: `test/smemora.cjs` (tre partite fino ai tre finali con parole diverse, anche con scontri veri; regola della mossa dimenticata), più la suite completa.

**Equilibrio** (40 partite automatiche per misura, vittorie a Normale e Difficile): primo capo 100% e 48%, la sua variante a due 100% e 70%, capo finale 95-100% e 48-85% secondo le parole salvate.

**Salvataggi**: compatibili. La storia ha i suoi, separati.

## «Traslochi celesti» (0.76.0)

**Fatto**
- Storia nuova, autonoma e allegra, dal menu «Altre storie»: un viaggio in mongolfiera in cui tre volte si sceglie che cosa buttare. Le cose cadute restano nei posti in cui atterrano; quelle rimaste a bordo cambiano alcuni momenti e uno scontro. Tre finali.
- Dieci volti generati dall'autore, tre protagonisti con tecniche e intese proprie, Quaderno, guida, apertura.

**File**: `src/data/story32.js`, `scene32.js`, `chars32.js`, `looks32.js`, `maps32.js`, `src/art/props32.js`, `src/coreo32.js`, `src/zavorra.js` (nuovi).

**Prove**: `test/trasloco.cjs` (tre partite fino ai tre finali, in cui cadono tutte e dieci le cose, anche con scontri veri), più la suite completa.

**Equilibrio** (40 partite automatiche per misura, vittorie a Normale e Difficile): primo capo 100% e 53%, la sua variante alleggerita 100% e 68%, capo finale 100% e 55%.

**Salvataggi**: compatibili. La storia ha i suoi, separati.

**Limiti**: gli altri volti hanno solo l'espressione di base; le illustrazioni d'apertura dipinte arrivano a gruppi.

## Favori lasciati indietro (0.77.0)

- Nella storia principale, gli incarichi accettati e mai finiti dei capitoli 1-4 hanno un seguito alla Rocca: undici seguiti, tredici persone o animali da incontrare. Le parole cambiano secondo quanto si era fatto, e il Diario annota com'è andata. Nessun premio: finire un incarico resta la scelta migliore.

**File**: `src/data/sospesi.js` (nuovo), `src/data/tracce.js`, `src/data/incarichi.js`.

**Prove**: `test/tracce.cjs`, estesa: ogni seguito compare, si raggiunge a piedi e si legge; partite con favori finiti e favori lasciati a metà insieme, senza persone una sopra l'altra. Più la suite completa.

**Salvataggi**: compatibili, valgono anche per le partite già iniziate.

**Limiti**: gli incarichi del capitolo 5 non hanno un seguito, perché dopo non c'è più un luogo in cui ritrovarsi; quelli mai accettati restano senza conseguenze.

## Aperture, ombre e lampi (0.78.0)

- Quattro aperture in stile anime: Sette giorni a Borgo Sale, Il torneo delle lame spuntate, Il mostro di Nives, La banda dei fantasmi. In tutto sono nove; le altre arrivano a gruppi, e fino ad allora resta il quadro a pixel.
- Mondo in 3D: ombra di contatto alla base di case, pareti e arredi, calcolata nel materiale già esistente, senza passaggi di disegno in più.
- Opzione «Lampi di luce» (Sì, Ridotti, No) e un intervallo minimo fra due lampi. Chi aveva spento le scosse ritrova i lampi ridotti come prima.

**Prove**: `test/racconti.cjs` e `test/aperture.cjs` (immagini e carrellate), `test/prepara.cjs` (nessun programma grafico nuovo entrando nelle mappe), `test/visuale.cjs` (lampi), più la suite completa.

**Limiti**: la fluidità dell'ombra di contatto non è stata misurata su un telefono vero.

## Skill di progetto e leggibilità (0.79.0)

- `.claude/skills/`: `rpg`, `prove-gioco`, `storia-nuova`. Solo testo, nessun programma. La prima è adattata da una raccolta esterna con licenza Apache 2.0, conservata accanto; delle altre raccolte esaminate non è stato copiato niente.
- `test/schermate.cjs` calcola il contrasto dei testi in 195 schermate. Ha trovato tre punti sotto soglia (storie chiuse, scritta «Chiusa», creature non incontrate), corretti.
- Controllo sull'equilibrio: fra le tecniche che fanno solo danni nessuna è resa inutile da un'altra dello stesso personaggio (quelle con effetti non sono confrontate), nessun oggetto da indossare reso inutile da un altro venduto nello stesso capitolo. Mettere e togliere ogni oggetto e ogni perla riporta i valori di prima (342 casi, tre personaggi).

**Limiti**: il contrasto è calcolato dai colori dichiarati, non dai pixel; i testi sopra le immagini e nel mondo di gioco non sono compresi.

## Altri tre sguardi (0.80.0)

- Tre momenti nuovi da rivivere con un altro personaggio, nei capitoli 1, 2 e 3 (in tutto sono otto). Rispondono a piccole cose che la storia lasciava senza spiegazione, senza cambiarne le battute né i fatti. Due cambiano qualche riga secondo le scelte fatte.
- Tre conversazioni al falò, una per ricordo, che compaiono dopo averlo rivissuto.
- Aperture in stile anime per Ladri di ricordi e Posta d'inverno: in tutto undici.
- Equilibrio, solo controllo: confrontate tutte le tecniche di ogni personaggio, anche quelle con effetti (334 confronti); nessuna è resa inutile da un'altra. Nessun numero cambiato.

**File**: `src/data/occhi.js`, `src/occhi.js`, `src/art/props3.js`, `src/data/illustrazioni.js`.

**Prove**: `test/occhi.cjs` rigioca gli otto ricordi in quattro condizioni diverse, camminando fino a ogni persona, e controlla che la partita torni identica. Più la suite completa.

**Salvataggi**: compatibili, valgono anche per le partite già iniziate.

**Limiti**: il terzo ricordo compare solo a chi ha fatto certe scelte, quindi non tutti lo vedranno.

## Compagni che non si erano mai parlati (0.81.0)

- Alcuni compagni avevano molte conversazioni al falò, altri pochissime, e quelli incontrati in capitoli diversi quasi non si parlavano. Dodici conversazioni nuove (circa 1500 parole), dal capitolo 2 in poi. Adesso ogni compagno ne ha almeno cinque.
- Corretto: al falò la persona o la creatura che accompagna sempre qualcuno finiva disegnata sopra chi sedeva accanto. Ora le si lascia il posto.

**File**: `src/data/chats6.js` (nuovo), `src/world.js`, `src/main.js`.

**Prove**: `test/incontri.cjs` (nuova): quando si aprono, che si ascoltino davvero al falò, i posti a sedere, e almeno tre conversazioni per compagno. Più la suite completa.

**Salvataggi**: compatibili. Nessun effetto sugli scontri: queste conversazioni non danno premi.

**Limiti**: compaiono in fondo all'elenco, quindi chi ne ha molte da ascoltare le trova dopo le altre.

## Difficile più regolare (0.82.0)

Rimisurati tutti gli scontri della storia principale, con tre percorsi e tre squadre diverse.

- **Inizio a Difficile.** Fino al livello 5 gli scontri comuni erano quasi uguali a Normale. Ora i nemici hanno un po' di forza in più, che sparisce verso il livello 11 (`presto` in `DIFF`). Non vale per i capi, per gli scontri con un obiettivo e per le storie a parte.
- **Due capi verso la fine** erano molto sotto gli altri. Vittorie in automatico, media delle tre squadre:

| | Normale prima | Normale dopo | Difficile prima | Difficile dopo |
|---|---|---|---|---|
| Ultimo scontro del capitolo 4 | 73% | 77% | 22% | 47% |
| Ultimo scontro del capitolo 5 | 89% | 85% | 29% | 37% |

Prima: 100 partite per misura. Dopo: 80. L'oscillazione è di qualche punto, quindi le differenze a Normale non significano niente.

- Aperture in stile anime per La regina ha tre battute, Un coperto in più e La testimone non ricorda niente.

**Lasciato com'è**: gli altri capi cambiano molto secondo la squadra (per esempio dal 10% al 60% a Difficile per lo stesso capo). È voluto: la squadra si sceglie.

**Limiti**: il combattimento automatico gioca peggio di una persona attenta e non usa il cambio. I numeri servono per confrontare gli scontri fra loro, non per dire quanto vincerà chi gioca.

**Salvataggi**: compatibili.

## 0.83.0: ognuno al suo posto

**Che cosa si è fatto**

- Lo strumento `tools/occhio.cjs` gioca una storia e segnala chi parla da dentro un muro, un arredo o un'altra persona. Era rotto: riparato, e reso più preciso.
- Corretti quattro punti: una persona dietro un carro, una dietro una torre, due coppie disegnate nello stesso posto.
- Una delle coppie veniva da una causa generale: se una scena disponeva i compagni due volte, chi restava senza posto non tornava al suo. Corretto in `accanto()`.

**Lasciato com'è**: una trentina di segnalazioni a pochi punti dal bordo di un arredo. Le dieci più dubbie sono state guardate su schermo: otto si vedono bene.

**Limiti**: lo strumento passa solo per le strade che le prove percorrono, con due serie di scelte per storia.

**Salvataggi**: compatibili.

## 0.84.0: Pronto, chi parla?

**Che cosa si è fatto**

- Storia nuova di mistero, circa 5.400 parole scritte, di cui 2.900-3.500 lette in una partita: le telefonate non ascoltate non si leggono. Tre finali.
- Schermo nuovo: il centralino. Funziona col tocco e con la tastiera, e si legge su tutte le misure provate.

**Capi, in automatico, 80 partite per misura**

| Scontro | Storia | Normale | Difficile |
|---|---|---|---|
| Primo capo | 100% | 100% | 54% |
| Ultimo capo | 100% | 95% | 43% |

**Corretto prima dell'uscita**: chiudendo il gioco durante un turno si poteva restare in una stanza senza uscite. Ora non si salva a metà turno, la stanza ha una porta e la prova lo controlla.

**Limiti**: apertura a pixel, in attesa di quella anime. Il ritmo va ancora provato da una persona.

**Salvataggi**: compatibili.

## 0.85.0: si riparte sempre

**Problema trovato**: alcune scene salvano mentre si svolgono in un luogo senza uscite. Chi chiudeva il gioco in quel momento, riaprendolo, non poteva più andare avanti. Riaperti i salvataggi fatti giocando tutte le storie: cinque luoghi nella storia principale e uno ne Il paese che dimentica.

**Correzione**: riaprendo la partita si torna dove la scena avrebbe riportato il gruppo. Vale anche per i salvataggi già bloccati. La regina ha tre battute e Il Crepuscolo delle Corone ora segnano la partita come finita.

**Limite**: si controllano i salvataggi che le prove producono, non ogni istante in cui il gioco può essere chiuso. Aperture anime: ne mancano tre.

**Salvataggi**: compatibili.

## 0.86.0: luce, mare e pioggia

**Che cosa si è fatto**: direzione della luce secondo l'ora, mare che prende il colore del cielo con la scia del sole, terreno bagnato con pozze e gocce. Solo nella grafica 3D.

**Velocità**, millesimi per fotogramma senza scheda grafica, due giri, prima e dopo: mare 65 e 70, poi 67 e 65; pioggia 81 e 81, poi 86 e 84; prato 111 e 111, poi 125 e 105.

**Limite**: non provato su un telefono vero.

**Salvataggi**: compatibili.

**Trovato dalla prova `partita 1`**: ad Altariva una persona che passeggia poteva fermarsi addosso a un'altra e impedire di parlarle. Spostata di qualche passo. Controllate allo stesso modo le altre città della storia principale: era l'unico caso.

## 0.87.0: Carta bianca

**Che cosa si è fatto**: storia nuova d'avventura, con la mappa disegnata da chi gioca. Tre finali, circa 3900 parole per partita, nove luoghi facoltativi di cui se ne vedono da quattro a sei. Un'apertura anime.

**Misure**, 40 partite in automatico, vittorie a Normale e Difficile: primo capo 100% e circa 65-70%, capo finale 93-95% e 50-68% secondo la strada scelta. Il primo capo è stato poi inasprito di poco a Difficile in una delle due versioni.

**Limiti**: volti classici finché non arrivano quelli dell'autore; apertura a pixel provvisoria; non provata su un telefono vero.

## 0.88.0: i volti di Carta bianca

**Che cosa si è fatto**: nove ritratti e due aperture generati dall'autore, ritagliati e inseriti. Resta a pixel solo l'apertura di Traslochi celesti.

**Difetto trovato dalla suite**: `scontri` è fallita una volta. Un nemico `fisso` annunciava la difesa, ma la decisione non era mai considerata valida e veniva rifatta a sorte al momento di agire. Riprodotto con il codice vecchio su 300 ripetizioni dello stesso scontro, assente con il nuovo. Con la correzione il capo interessato scendeva al 68% a Normale: ritoccato (`lieve` .95, `clemente` .9) e rimisurato su 120 partite, 84% a Normale e 50% a Difficile.

**Nota sulle prove**: nella suite della 0.87.0, mai unita da sola, anche `riaperta` è scaduta una volta, mentre sulla stessa macchina si facevano schermate; ripetuta, passa.

## 0.89.0: due scene riviste

**Che cosa si è fatto**: due momenti della storia principale, uno del capitolo 4 e uno del 5, visti da chi era lì accanto; circa 700-800 parole ciascuno. Ultima apertura anime e un ritratto. Nessuna battuta esistente è cambiata.

**Limite**: ritmo e leggibilità non provati da una persona su un telefono vero.

## 0.90.0: gente per strada

**Che cosa si è fatto**: passanti che camminano in quattro luoghi della storia principale e tredici scenette fra due di loro, coi fumetti, che cambiano con la storia. Non bloccano il passo e non fermano il gioco. Prova nuova `test/folla.cjs`: posti raggiungibili, nessun doppione, nessuno dentro i muri, ogni battuta sentita una volta sola, aggiornamento più lungo sotto i 10 millesimi sulla macchina di prova.

**Limiti**: non cambiano con l'ora, perché le città hanno una luce sola. Fluidità non misurata su un telefono vero.

## 0.91.0: momenti dei capi

**Che cosa si è fatto**: ingresso con nome e volto, crepa di luce quando la guardia si spezza, caduta al buio. Le regole non cambiano. Prova nuova `test/capi.cjs`: tre capi su tre misure di schermo, uno con le animazioni spente, i nomi di tutti i 58 capi su uno schermo stretto.

**Limiti**: la durata è stata scelta a occhio; va sentita giocando su un telefono vero.

## 0.92.0: interfaccia

**Che cosa si è fatto**: riguardate le 213 schermate della prova su tre misure. Copertine, generi e filtri in «Altre storie»; acquisti a cinque; il suggerimento degli scontri sparisce quando non serve più. Prove ampliate: `test/altre.cjs` e `test/capi.cjs`.

**Limiti**: le schermate dicono se una cosa si legge, non se è comoda: serve chi gioca davvero sul telefono.

## 0.93.0: Prima mangiano le bestie

**Che cosa si è fatto**: storia nuova, circa 6400 parole a partita, tre finali. Un modo di giocare nuovo (`src/governo.js`) e una creatura in squadra che ubbidisce secondo come è stata trattata.

**Prove**: `test/drago.cjs` con tre modi di giocare, anche con scontri veri nelle tre difficoltà; salvataggi riaperti; persone fuori posto controllate. Capi in automatico, con tre modi diversi di crescere la creatura (40 partite ciascuno): Normale 98-100%, Difficile 55-65%. Il modo scelto cambia come si combatte, non quanto è difficile.

**Limiti**: ritratti classici e apertura provvisoria. In automatico la creatura gioca bene da sola; a mano, chi non la controlla sempre può trovarla più scomoda di così. Nulla è stato provato su un telefono vero.

## 0.93.1: i volti di Prima mangiano le bestie

Nove ritratti e apertura generati dall'autore, sfondo verde tolto dallo script, copertina ricavata dall'apertura. Nessuna regola cambiata. Non provato su un telefono vero.

## 0.94.0: Non aprite a nessuno

Storia nuova (circa 6000 parole lette in una partita completa), tre notti, tre finali, uno schermo nuovo per i turni di guardia.

- Capi misurati in automatico, 40 partite per misura, in tre partite diverse. Primo: 95-100% a Normale, 48-63% a Difficile. Ultimo: 98-100% e 45-63%.
- Trovato guardando le schermate: due mappe non si disegnavano, e le prove non lo vedevano. Corretto, e aggiunto un controllo per tutto il gioco.
- Ritratti classici e apertura provvisoria. Non provata su un telefono vero.
- La prima serie completa ha trovato uno scontro scritto e mai usato: ora è quello della seconda notte per chi mette la squadra al posto giusto.
- La bacheca della Rocca: sei fili da tre passi, provati con ogni riga possibile. Nessun premio, nessun effetto sugli scontri.

## 0.94.1: i volti di Forte Zero

Dieci ritratti e apertura generati dall'autore (tolto uno stemma dal cappello di uno), copertina ricavata dall'apertura. Nessuna regola cambiata. Non provato su un telefono vero.

## 0.95.0: colpi in due

- Diciotto coppie di nemici comuni, solo nella storia principale. Prova nuova `test/coppie.cjs`: si preparano, si fermano in sei modi, chi si sposta non è colpito.
- Prima versione scartata: con una preparazione lunga gli scontri a Difficile diventavano più facili (per esempio dall'8% al 35% in uno di essi).
- Misura finale, 60 partite per scontro, 22 scontri, con e senza: nessuno spostamento costante. Le squadre della misura non hanno equipaggiamento, quindi le percentuali valgono solo per il confronto.
- In alcuni scontri brevi (miniera, rovine) il colpo in due si vede di rado, perché finiscono prima.
- Non provato su un telefono vero.
- La prova degli scontri ha trovato un difetto: chi annunciava un colpo in due poteva cambiare bersaglio. Corretto.

### Filmato d'apertura

- Prova nuova `test/filmato.cjs`: una scena per volta, nomi e titolo dentro lo schermo, «Salta», una volta sola, immagine mancante, durata (48 secondi nella prova, 44 previsti: il computer delle prove è lento).
- Dal colletto e dalla manica di una figura sono state ricolorate le croci rosse, che sono un simbolo protetto.
- Da verificare su un telefono vero: fluidità e sincronia con la musica.

## 0.96.0: nemici che si aiutano

- Prima solo quattro nemici su 203 sapevano curare un compagno, e due lo riparavano. Ora venti nemici comuni della storia principale hanno un ruolo.
- Prima versione scartata: chi incitava perdeva un turno e lo scontro diventava più facile (a Difficile, in uno, dal 22% al 60% di vittorie). Reso svelto e rimisurato, 80 partite per scontro con e senza: nessuno spostamento costante, con oscillazioni di 10-20 punti a Difficile dovute al caso.
- Le squadre misurate non hanno equipaggiamento: i numeri servono a confrontare, non dicono quanto si vince giocando.
- La prova nuova ha trovato un difetto, corretto: due nemici che annunciavano insieme superavano il limite di due volte.

## 0.97.0: tavolo dei rompicapi

- Dodici schemi nuovi, cercati da un programma e risolti dai risolutori del gioco: il numero minimo di mosse o di specchi scritto a schermo è calcolato, non stimato.
- Corretta la scritta degli specchi quando le pietre sono tre.
- Se piacciano e se siano della difficoltà giusta può dirlo solo chi li gioca.

## 0.98.0: Trenta sere

- Storia breve, circa 2600 parole a partita (le altre storie arrivano a 6000-8000): è voluto, ma è la più corta fra quelle nuove.
- Capo misurato in automatico, 40 partite: vinto sempre a Normale; a Difficile 48%, oppure 80% per chi ha tenuto il ricordo che serve.
- Due ritratti e l'apertura sono provvisori.
- Dal primo salvataggio alla fine ce n'è uno solo a metà: chi chiude prima ricomincia dalle prime sere.

## 0.98.1: icone degli stati

- Prima lentezza e mossa dimenticata non avevano nessun segno: si leggevano solo aprendo la scheda. Con cinque stati insieme sulle schede restano le icone senza numero; sui volti se ne vedono al massimo tre.

## 0.99.0: due incarichi e i segni sulle storie

- Trovati guardando le schermate, prima dell'uscita: un arredo con lo stesso nome di uno esistente e un aspetto scritto male che lasciava nera la mappa. Il primo ora lo controlla `test/orfani.cjs`, il secondo lo prende `test/figure.cjs`.
- «Completa» vuol dire tutti i finali visti, oppure l'impresa riuscita nelle storie con un finale solo.

## 0.100.0: il primo filmato nella storia e quattro scene riviste

- Il filmato dura 24 secondi. La prova controlla che il quadro copra lo schermo in verticale e in orizzontale, che filmato e musica finiscano insieme, che si possa saltare, spegnere e rivedere, e che senza immagini la storia vada avanti.
- Due immagini su cinque sono provvisorie: il limite giornaliero gratuito del sito che le crea era finito.
- Non provato su un telefono vero. Le singole inquadrature sono state controllate con le misure, non a occhio in tutti i momenti.

## 0.101.0: L'ultimo giro di luce

- Circa 2000-2400 parole a partita, 4800 in tutto: più corta delle storie 6-10, per scelta. Tutta in una notte.
- I tre schemi del mare sono stati cercati da un programma: il risolutore controlla che si possano salvare tutte le navi, e che al buio non basti.
- Capi misurati in automatico, 40 partite: a Normale 95% e 100%, a Difficile 55% tutti e due.
- Undici ritratti classici e apertura a pixel, provvisori. Non provata su un telefono vero.

## 0.102.0: un filmato per ogni capitolo

- Quattro filmati nuovi, fra 24 e 28 secondi, controllati come il primo da `test/film.cjs`: coprono lo schermo nei due versi, finiscono con la loro musica, si saltano, si spengono e si rivedono.
- Le immagini sono state create con un programma in locale, salvo cinque paesaggi fatti dall'autore. L'autore non le ha viste prima, per sua richiesta.
- Non provati su un telefono vero.

## 0.103.0: Il conto, per favore

- Storia breve dopo un finale, con un modo di giocare nuovo: guardare una casa, poi scegliere tre frasi.
- Prova dall'inizio ai tre finali, con discorsi diversi; salvataggi riaperti e persone in scena controllate.
- Capo, 40 partite in automatico: in tre Normale 85%, Difficile 65%; in due Normale 90%, Difficile 63%.
- Non provata su un telefono vero.

## 0.104.0: Guado Secco

- Storia breve dopo un finale, con un modo di giocare nuovo: girare i cartelli di una mappa.
- Prova dall'inizio ai tre finali, con quattro partite diverse; ogni carta ha almeno una soluzione e non si risolve da sola.
- Scontri rigiocati 40 volte in automatico per difficoltà: capo vinto il 98% a Normale e il 55% a Difficile.
- Non provata su un telefono vero.

## 0.105.0: Mentono tutti

- Storia breve dopo un finale, con un modo di giocare nuovo: confrontare delle risposte e trovare quelle che non possono stare insieme.
- Prova dall'inizio ai tre finali, con quattro partite diverse; ogni verbale ha una soluzione sola, cercata fra tutte.
- Scontri rigiocati 40 volte in automatico per difficoltà: capo vinto il 95% a Normale e il 65% a Difficile, il primo scontro sempre.
- La suite ha trovato un difetto della 0.96.0: ogni tanto un nemico cambiava idea all'ultimo e aiutava i suoi senza averlo annunciato. Succedeva in 4 prove su 24. Corretto.
- La prova `riaperta` è fallita una volta per tempo scaduto, con quattro prove insieme: limite portato da 8 a 30 secondi.
- Volti classici provvisori. Non provata su un telefono vero.

## 0.106.0: altre quattro scene riviste

- Quattro momenti della storia principale rivissuti da un altro personaggio (diciotto in tutto) e quattro conversazioni al falò. Le battute già esistenti non cambiano.
- Prova `occhi`: tutti e diciotto dall'inizio alla fine in quattro partite diverse, con la partita vera che torna identica.
- Schermate delle scene finali guardate in verticale e in orizzontale: corretti una posizione, una figura doppia e una pioggia che si leggeva ma non si vedeva.
- Non provata su un telefono vero.

## 0.107.0: Dove finiscono i passi

- Storia breve dopo un finale, con un modo di giocare nuovo: seguire una pista di orme fra tante, leggendo com'è fatta.
- Prova dall'inizio ai tre finali, con quattro partite diverse; per ogni pista la prova controlla che la luce basti e che le piste false siano diverse da quella vera.
- Scontri rigiocati 40 volte in automatico per difficoltà: capo vinto il 98% a Normale e il 40% a Difficile, il primo scontro il 100% e il 78%.
- Schermate guardate in verticale, in orizzontale e su un telefono piccolo.
- Volti classici provvisori. Non provata su un telefono vero.

## 0.108.0: il tavolo si allarga

- Dodici schemi nuovi al tavolo dei rompicapi, per quattro giochi già presenti in altre storie: nessuno schermo nuovo da imparare e niente trama.
- La prova `tavolo` risolve tutti e ventiquattro gli schemi e controlla che il meglio dichiarato sia davvero il meglio; per le bugie, che la risposta sia una sola.
- In quei quattro giochi c'è un pulsante «Smetti», solo al tavolo. Schermate guardate in verticale e in orizzontale.
- Chi aveva già finito i primi dodici schemi tiene il suo premio; per quelli nuovi ce n'è un altro.
- Non provata su un telefono vero.

## 0.109.0: Una parola l'una

- Storia breve dopo un finale, con un modo di giocare nuovo: da una frase intera si scelgono le poche parole da dire ad alta voce.
- Prova dall'inizio ai tre finali, con cinque partite diverse; per ogni frase la prova controlla che ogni risposta si possa ottenere e che le parole del giorno bastino per tutti.
- Scontri rigiocati 40 volte in automatico per difficoltà: capo vinto il 95-100% a Normale e il 40-50% a Difficile, il primo scontro sempre.
- Schermate guardate in verticale, in orizzontale e su un telefono piccolo.
- Volti classici provvisori. Non provata su un telefono vero.

## 0.110.0: Manca qualcosa

- Storia breve dopo un finale, con un modo di giocare nuovo: ritrovare una ricetta assaggiando, con gli indizi raccolti in giro.
- Prova dall'inizio ai tre finali, con quattro partite diverse; per ogni ricetta la prova controlla che gli indizi dicano il vero, che servano e che gli assaggi bastino.
- Scontri rigiocati 40 volte in automatico per difficoltà: capo vinto il 100% a Normale e il 50% a Difficile, il primo scontro sempre.
- Schermate guardate in verticale, in orizzontale e su un telefono piccolo. Il controllo automatico ha trovato una scritta poco leggibile, corretta.
- Volti classici provvisori. Non provata su un telefono vero.

## 0.111.0: Venerdì da Brando

- Una serata senza scontri, che si apre dopo aver finito alcune storie brevi. Chi c'è e che cosa dice dipende da quali storie sono finite e con quale finale.
- Provata sei volte: con due, tre e sei ospiti, con tutti i finali, con brindisi diversi, con tutte le conversazioni in due.
- Per chi aveva finito quelle storie prima di questa versione vale l'ultimo dei finali già segnati: il gioco prima non teneva l'ordine.
- Schermate guardate in verticale e in orizzontale. Nessun volto nuovo. Non provata su un telefono vero.

## 0.112.0: Pareggio

- Storia breve dopo un finale, con un modo di giocare nuovo: portare tre pezzi oltre le ronde, sapendo in anticipo dove guarderanno.
- Prova dall'inizio ai tre finali, con quattro partite diverse; per ogni manovra la prova controlla che si possano portare fuori tutti, con un margine di mosse, e che perderne uno sia sempre la via più corta.
- Scontri rigiocati 40 volte in automatico per difficoltà: capo vinto fra l'85% e il 98% a Normale e fra il 60% e il 65% a Difficile; il primo scontro sempre.
- Schermate guardate in verticale, in orizzontale e su un telefono piccolo: mancava un fiume, dipinto come erba, corretto.
- Volti classici provvisori. Non provata su un telefono vero.

## 0.113.0: altri nove fogli sul tavolo

- Tavolo dei rompicapi: trentatré schemi. Per ognuno dei nove nuovi la prova calcola il risultato migliore; per le ricette controlla che gli indizi lascino una sola risposta e che nessuno sia inutile (ne ha trovati quattro, corretti).
- Pulsante «Smetti» nei tre giochi nuovi, solo al tavolo. La prova ora controlla anche i pulsanti tagliati e lo schermo in orizzontale: ne ha trovato uno, corretto.
- «Venerdì da Brando» ha sette posti: riprovato con due, tre e sette ospiti e con tutti i finali. Chi aveva già fatto l'impresa con sei la conserva.
- Non provata su un telefono vero.

## 0.114.0: Sotto la terza asse

- Storia nuova aperta a tutti, con un modo di giocare nuovo: nascondere una cosa in un'epoca perché arrivi in un'altra, ragionando su quello che la casa ha passato.
- Prova dall'inizio ai tre finali, con cinque partite diverse; per ogni nascondiglio la prova controlla che il posto giusto sia uno solo e che ogni posto sbagliato si possa scartare guardandosi intorno.
- Scontri rigiocati 40 volte in automatico per difficoltà: capo vinto fra il 93% e il 100% a Normale e fra il 45% e il 50% a Difficile; gli altri sempre a Normale, dall'88% in su a Difficile.
- Schermate guardate in verticale, in orizzontale e su un telefono piccolo.
- Volti classici provvisori. Non provata su un telefono vero.

## 0.115.0: A primavera

- Storia breve su un compagno di viaggio, aperta dopo un finale, con un modo di giocare nuovo: far dire una cosa a qualcuno passando da un argomento all'altro.
- Prova dall'inizio ai tre finali, con quattro partite diverse. Per ogni colloquio la prova controlla che ogni argomento si possa aprire, che la strada stia nella pazienza con almeno due domande di margine, e che a caso si riesca di rado (2000 tentativi: 1% al massimo).
- Scontri rigiocati 40 volte in automatico per difficoltà: capo sempre vinto a Normale, 48% a Difficile.
- Schermate guardate in verticale e in orizzontale.
- Volti classici provvisori. Non provata su un telefono vero.

## 0.116.0: tre schemi «Far dire» e un ospite in più

- Tavolo dei rompicapi: trentasei schemi. La prova li risolve tutti e controlla che ogni argomento si possa aprire e che resti qualche domanda di margine.
- «Venerdì da Brando»: otto ospiti, sette conversazioni a due nuove, provate con tutti i finali.
- La suite della 0.115.0 aveva trovato un cartello senza testo, corretto prima dell'unione.
- Non provata su un telefono vero.
- Tredici volti anime mandati dall'autore: otto in «Mentono tutti», cinque in «Una parola l'una».

## 0.117.0: volti di «Sotto la terza asse»

- Dodici volti anime mandati dall'autore, tutti nello stesso stile, tre in «A primavera» e quattro in «Manca qualcosa».
- Non provata su un telefono vero.

### Capitolo 1, scena per scena

- Strumento nuovo `tools/scene.cjs`: fotografa ogni scena mentre la prova gioca. La prima versione non spostava la camera su chi parla e segnalava difetti inesistenti: corretta prima di toccare le scene.
- Corretti: persone nascoste dietro la porta delle rovine (la scena più colpita), dietro il pozzo della piazza e dentro il fuoco del bosco; inquadrature del cimitero e della miniera; più movimento in ufficio e al campo d'allenamento. Nessuna battuta cambiata.
- Cinque volti dell'autore per «Il conto, per favore».
- Limiti: foto a gioco fermo, in verticale e in orizzontale; i movimenti fra una battuta e l'altra non si vedono. Non provato su un telefono vero.

## 0.118.0: quattro strumenti per seguire la storia

- Parole toccabili, riassunto alla ripresa, dialoghi che vanno avanti da soli, consiglio e cambio di squadra dopo una sconfitta.
- Prova nuova `test/aiuti.cjs` su tre misure di schermo: apertura e chiusura della scheda senza far avanzare il dialogo, parole mai segnate prima di conoscerle, tempi, riassunto più lungo dentro lo schermo, scontro che riparte con la squadra nuova.
- Il riassunto usa le stesse condizioni delle voci del Diario: non dice niente che non si sia già visto.
- Sedici volti dell'autore: con questi non ne manca nessuno di quelli richiesti.
- Limiti: il ritmo di «Auto» è una stima, da regolare quando qualcuno ci gioca. Non provata su un telefono vero.

## 0.119.0: capitolo 2, scena per scena

- Circa 140 scene fotografate e guardate, in verticale e in orizzontale.
- Corretti: una persona presente due volte nella stessa scena, il protagonista dentro il falò, compagni coperti da alberi, totem e fuoco, due persone sovrapposte. Nessuna battuta cambiata.
- `tools/occhio.cjs` trova da solo persone doppie e persone nel fuoco.
- La prova `aiuti` era scaduta durante la suite della 0.118.0, con quattro prove insieme: disegnava il mondo anche quando non servivano immagini. Alleggerita, ora dura mezzo minuto.
- Limiti: i movimenti fra una battuta e l'altra non si vedono nelle foto. Non provata su un telefono vero.

## 0.120.0: capitoli 3, 4 e 5, e dieci conversazioni

- Circa 400 scene dei tre capitoli fotografate e guardate, in verticale e in orizzontale. Corretti: persone coperte da banchi, lampioni e compagni; chi al cristallo finiva seduto lontano, sul ponte, quando intorno c'era molta gente. Nessuna battuta esistente cambiata.
- Dieci conversazioni facoltative nuove, circa 1500 parole, per i compagni con meno spazio. Non cambiano scelte, finali o salvataggi: si aprono anche in una partita già avviata.
- Limiti: i movimenti fra una battuta e l'altra non si vedono nelle foto. Non provata su un telefono vero.

## 0.121.0: sette scene al buio, e le storie più vecchie

- Trovato rivedendo le storie più vecchie: in cinque storie a parte (6, 18, 30, 32, 33) sette scene si svolgevano a schermo nero, alcune fin dalla prima uscita. Le prove non se ne accorgevano perché non guardano lo schermo.
- Controllate con lo strumento 43 prove, giocate dall'inizio alla fine: il resto delle battute a schermo nero è voluto (titoli dei finali, mattine che passano, occhi chiusi). Le segnalazioni nella storia principale dipendono dalla prova, che prosegue dove il gioco vero si ricarica.
- Nuova prova `test/buio.cjs`: segnala sei dei sette casi nella versione precedente e nessuno in questa. Il settimo (storia 18) non passava da `palco()`: lo trova solo `tools/occhio.cjs`.
- Storie 6-10 e 13-15 guardate in foto (circa 70-110 scene ciascuna): spostate una quindicina di persone. In orizzontale guardate le storie 6-9. Nessuna battuta cambiata.
- Limiti: restano da rivedere in foto le storie dalla 16 in poi. Non provata su un telefono vero.

## 0.122.0: il resto delle altre storie

- Guardate in foto verticali le storie da 16 a 48, compresi i cinque capitoli del seguito. In orizzontale solo sei: `dopo1`, `dopo5`, `mostro`, `fantasmi`, `fratelli`, `conti`.
- Spostate persone coperte in dieci storie: `mostro`, `fantasmi`, `giallo`, `dopo1`, `dopo5`, `posta`, `fratelli`, `centralino`, `conti`, `zuppa`. Nessuna battuta cambiata.
- Prove: `vere` per tutte e dieci, più la suite completa.
- Limiti: le foto sono una battuta ogni 7-9, quindi un difetto breve può essere sfuggito. Le altre storie non sono state riguardate in orizzontale.

## 0.123.0: i primi passi

- Rigiocato l'inizio con tocchi veri a 412×860 e 860×390: nessuno diceva come si cammina, né a che cosa serve il pulsante in basso a destra. Ora lo dice `src/passi.js`, solo a chi resta fermo.
- Caselle dove ci si può muovere: azzurro più pieno e bordo attorno alla zona. Guardate sulla sabbia al sole, a 412×860, 860×390 e 667×375.
- Comandi del turno in orizzontale: righe piene, senza un pulsante solo in fondo.
- Caselle guardate anche in altre undici arene (teatro, neve, prato, pietra, spiaggia).
- Limiti: niente prova su un telefono vero.

## 0.124.0: chi parla si vede

- Nuovo controllo automatico su tutte le storie e sulla storia principale, in verticale e in orizzontale: posizione di chi parla sullo schermo a ogni battuta.
- Trovati e corretti: compagni con una copia al posto di lavoro, invisibili durante la conversazione al cristallo; persone sostituite da un'altra figura, che l'inquadratura non seguiva; scene con chi parla a 10-12 caselle.
- Restano fuori dallo schermo, per scelta, le voci mentre si guarda altro (una nave in arrivo, un panorama).
- `test/schermate.cjs` segnala anche le parole attaccate; senza la correzione della scheda Lettere fallisce.
- Prestazioni: 28-37 chiamate di disegno per fotogramma, 0,1-0,4 ms di calcoli; geometrie, immagini e memoria ferme dopo 60 mappe e 8 scontri. Misurato su computer, non su un telefono.

## 0.125.0: Scusi il ritardo

- Storia breve su una compagna di viaggio, dopo un finale della storia principale. Quattro partite automatiche, tre finali, più tre partite con scontri veri.
- Ogni forma ha una sola soluzione e nessun gesto inutile: lo controlla la prova.
- Capi misurati con il gruppo che si ha in quel momento.
- Tutte le scene guardate in foto, in verticale e in orizzontale. Prima della correzione le pietre consumate sembravano un muretto davanti alle persone.
- Limiti: quattro volti ancora classici; niente prova su un telefono vero.

## 0.126.0: l'atlante del mondo

- Carta dal titolo con 46 luoghi: tutte le storie a parte e i luoghi della storia principale. Posizioni ricavate dai testi delle storie; dove i testi non dicono niente, scelte senza contraddirli.
- 119 testi su com'è un luogo dopo ogni finale, scritti rileggendo i finali.
- La prova controlla che chi non ha giocato non veda nessun luogo della storia principale, che una partita al primo capitolo scopra solo quello che ha visto, trascinamento, due dita, bordi della carta, scheda dentro lo schermo a 412x860, 360x640 e 860x390.
- `test/schermate.cjs` non guarda i nomi sopra la carta: è più grande dello schermo, e il loro fondo è un'immagine.
- Limiti: due dita provate con eventi simulati, non su un telefono vero.

## 0.127.0: «Contatevi»

- Storia nuova, dura, circa 7500 parole: tre notti, una fila da decidere ogni notte, tre finali. Chi si perde manca davvero nelle scene, nei conti e nei finali.
- La prova gioca otto partite con file diverse e controlla che nessuno parli dopo essere morto, che ogni regola sia detta da qualcuno, serva a qualcosa e possa decidere, che le file buone siano quelle volute.
- Corretto prima di uscire: in tre casi parlava ancora chi si era appena perso.
- Capi misurati con il gruppo che si ha in quel momento.
- Tutte le scene guardate in foto, in verticale e in orizzontale. Prima della correzione il lago sembrava terra scura e in fila gli ultimi restavano fuori dallo schermo.
- Limiti: dieci volti ancora classici; niente prova su un telefono vero.

## 0.128.0: i fili fra le storie

- Dodici cose divise in due, in ventiquattro storie. La prova le cerca tutte nei due versi, controlla che si raggiungano a piedi, che non stiano addosso a nessuno e che il racconto arrivi solo con la seconda metà.
- La passeggiata dall'atlante è provata nei ventiquattro luoghi: nessuno in giro, la cosa si raggiunge, nessun salvataggio cambia.
- Tutte le cose guardate in foto nel loro posto: quattro erano coperte da un tetto o da un vagone, spostate.
- Corretto anche: con la tastiera l'atlante poteva spostarsi due volte e mostrare il luogo sbagliato.
- Limiti: niente prova su un telefono vero.

## 0.129.0: «E se fossi rimasto?»

- Primo «E se...»: episodio breve, circa 3200 parole, tre giorni, tre scontri, tre finali. Non legge né scrive niente della storia principale.
- La prova gioca quattro partite, controlla che ogni rapporto abbia una sola soluzione e che i finali arrivino tutti e tre.
- Scontri misurati, 40 partite per misura: a Normale vittorie dall'85% al 100%; a Difficile dal 40% al 55%, salvo il primo scontro comune, sempre vinto.
- Scene guardate in foto. Corretti due incontri in cui chi parlava era lontano o assente, e chi stava fuori dallo schermo o coperto.
- Integrati i dieci volti di «Contatevi» e i tre di questa storia, mandati dall'autore.
- Limiti: niente prova su un telefono vero.

## 0.130.0: «Cose spaiate», capitolo 1

- Primo di cinque capitoli di un nuovo seguito: circa 3000-3500 parole a partita, tre case, due scontri, tre finali, due mondi.
- La prova gioca tre partite e controlla che ogni cosa abbia un posto solo, che ogni posto sbagliato abbia un indizio che lo spiega, che da fermi non si faccia rumore, che muovendosi al momento sbagliato sì, e che al quarto scricchiolio non si possa più guardare.
- Scontri misurati, 40 partite per misura, in due: Normale 100% e 80%; Difficile 48% e 58%.
- Scene guardate in foto in verticale; chi parla è nello schermo anche in orizzontale. Le case guardate in tutti e due i versi: il riquadro di chi dorme copriva l'obiettivo, spostato.
- Limiti: niente prova su un telefono vero.

## 0.131.0: «Si riceve»

- Incarico facoltativo nel capitolo 1, circa 3000 parole: sei visite, ognuna da capire guardando tre cose su cinque. Trama, battute esistenti e salvataggi non cambiano.
- La prova lo gioca tre volte, in ordine diverso, con errori e con una pausa imposta dalla storia; controlla che ogni causa sbagliata sia smentita da qualcosa, che si paghi una volta sola e che dopo la storia riparta.
- Lo schermo è provato toccando davvero i pulsanti, su tre misure.
- Limiti: niente prova su un telefono vero.

## 0.132.0: «Cose spaiate», capitolo 2

- Secondo di cinque capitoli, circa 4400 parole a partita: due metà di un paese, tre conversazioni da rimettere insieme, due scontri, tre finali, due mondi.
- La prova gioca tre partite e controlla che ogni conversazione abbia una soluzione sola, che ogni posto sbagliato sia spiegato, che le parole sentite siano davvero nelle risposte e che il terzo finale compaia solo a chi se lo è preparato.
- Lo schermo delle conversazioni è provato toccando davvero i pulsanti, su tre misure; ora è anche in `test/schermate.cjs`.
- Scontri misurati, 40 partite per misura: Normale 93% e 80%; Difficile 75% e 50%.
- Scene guardate in foto in verticale e in orizzontale: una persona era nascosta dietro un tetto, spostata.
- Limiti: niente prova su un telefono vero.

## 0.133.0: «Che cosa gioco stasera?»

- Durata di ogni storia ricavata dalle prove, non a occhio: parole dette, scontri, un quinto in più per strada e rompicapi. È una stima: chi legge piano ci mette di più.
- `test/altre.cjs` controlla che ogni storia abbia la sua durata, che i capitoli dicano quale viene prima e che la scelta a caso prenda solo storie aperte, in vista e mai finite.
- Tre schemi nuovi al tavolo, con una soluzione sola ciascuno.
- Limiti: niente prova su un telefono vero.

## 0.134.0: «Cose spaiate», capitolo 3

- Il gioco nuovo è una carta in cui rincorrere non serve. La prova controlla che la via più corta sia una sola, che finisca restando fermi e che andare sempre dove segna l'ago non basti mai. Dopo tre errori si va avanti comunque.
- Persone e luoghi vengono da storie già presenti: i loro testi sono stati riletti prima di scrivere, e le mappe sono copie di quelle di allora con qualche arredo in più.
- Scontri misurati, quaranta partite per misura, due volte: il primo è vinto all'80% circa a Normale e al 40% circa a Difficile, il capo al 70-80% e al 35-50%. Le vittorie oscillano di qualche punto da una misura all'altra.
- Limite: niente prova su un telefono vero.

## 0.135.0: «Un giorno in più»

- Parte da una frase che nel capitolo 2 c'era già e che non era mai stata spiegata. Nessuna battuta esistente è cambiata.
- Schermo nuovo, il fiuto: la prova controlla che ogni posto abbia una risposta sola e che ogni errore sia spiegato.
- Si può cominciare solo dopo l'arrivo di una certa compagna e prima di un certo punto del capitolo: chi l'ha già superato non lo trova.
- Limite: niente prova su un telefono vero.

## 0.136.0: «Cose spaiate», capitolo 4

- Il gioco nuovo è uno sportello: le risposte dei clienti lasciano una scheda sola su otto. La prova controlla che le domande tutte insieme bastino, che nessuna basti da sola e che ogni errore sia spiegato.
- Chi racconta la storia cambia secondo il finale della storia principale: le due versioni sono state giocate tutte e due, con cinque giri della prova.
- Scontri misurati, quaranta partite per misura, tre volte: il primo è vinto al 90-100% a Normale e al 53-70% a Difficile, il capo al 95% circa e al 63-70%. Le vittorie oscillano di qualche punto da una misura all'altra.
- Una scena si giocava a schermo nero: trovata da `test/buio.cjs` e corretta prima dell'uscita.
- La prova del capitolo 1 (`test/spai1.cjs`) falliva ogni tanto per caso: chi camminava si spostava meno di quanto serve per fare rumore. Corretta la prova, il gioco è lo stesso.
- Limiti: otto volti classici provvisori, in attesa di quelli dell'autore. Niente prova su un telefono vero.

## 0.137.0: tavolo e tavolata

- Sei schemi nuovi per due giochi già presenti. La prova controlla che nessuna domanda basti da sola, che ci sia una sola via più corta per farsi trovare, che finisca restando fermi e che rincorrere e basta non funzioni mai.
- L'elenco del tavolo era arrivato a 45 schemi, uno sotto l'altro: ora sono gruppi, uno aperto all'inizio.
- Controllato in orizzontale, in tutte le storie, che chi parla sia nello schermo: corretta un'inquadratura in «Rotta Malanotte», rimasta lontana dall'equipaggio dopo uno scontro. Le altre segnalazioni sono voci da lontano, volute, o dipendono da dove la prova mette chi guida.
- Un posto in più a «Venerdì da Brando», con otto conversazioni a due. Provata con ogni finale della storia breve da cui viene.
- Limite: niente prova su un telefono vero.

## 0.138.0: Cose spaiate, capitolo 5

- Il seguito in cinque capitoli è finito. Il quinto riunisce tutti in un posto solo, in tre momenti, con tre finali; il terzo si apre solo a chi ha messo insieme bene le sere.
- Schermo nuovo: la stessa sera raccontata da due persone. La prova controlla che ci sia un modo solo di metterle insieme, che ogni errore sia spiegato e che un ricordo in più non sia di nessuno. Uno dei tre schemi aveva due soluzioni: corretto prima di uscire.
- Prova della storia: sei partite, nei due mondi, fino ai tre finali, con e senza le scelte dei capitoli prima; anche con gli scontri combattuti davvero, a ogni difficoltà.
- Capo misurato e reso più abbordabile: alla prima misura a Normale si vinceva una volta su venti. Le misure sono di 40 partite, quindi con qualche punto di oscillazione.
- Diciotto volti anime mandati dall'autore.
- Limite: niente prova su un telefono vero.

## 0.139.0: comodità di gioco

- Passo svelto, battaglie a velocità tripla, battute che scorrono tenendo premuto, forgia fino al livello che ci si può permettere, vendita in blocco con conferma, scorciatoie nelle Opzioni.
- Corretto: dopo ogni tocco in Gruppo, Oggetti ed Equipaggia la pagina tornava in cima; una pozione si poteva usare su chi stava già bene, e andava persa.
- Nuova prova `test/comodo.cjs`, su tre schermi, con tocchi veri.
- Limite: il passo svelto non è stato provato a mano su un telefono.

## 0.140.0: Senza rete

- Incarico facoltativo all'inizio del capitolo 4 (circa 1200 parole), per due compagni con meno battute degli altri: si sono contate le parole di tutti, e loro erano fra gli ultimi.
- Schermo nuovo: una mossa sola muove due persone, una allo specchio. La prova controlla che ogni schema si risolva, che la via più corta sia quella dichiarata e che lo schermo si usi con pulsanti, trascinamenti e tasti, su tre misure.
- Scene guardate in foto, in verticale e in orizzontale: spostate le persone che finivano nel fuoco, dietro un tavolo e dietro i cartelli.
- Limiti: chi ha già superato quel punto del capitolo 4 lo trova solo in una partita nuova. Niente prova su un telefono vero.

## 0.141.0: comprato e indossato

- In bottega si tocca il volto di chi ci guadagna: si compra, lo indossa, e quello che portava torna nello zaino. Provato su tre schermi, anche senza corone.
- Tolti genere, durata e i loro filtri da «Altre storie» e dall'atlante, chiesto dall'autore perché anticipavano troppo. La prova controlla che non tornino.
- Limite: niente prova su un telefono vero.

## 0.142.0: più spazio per combattere

- Cinque scontri su campo grande (uno con le bandiere), due con l'acqua che sale, diciassette nemici delle storie a parte con un ruolo, sei colpi in due nuovi. Nessuna battuta cambiata.
- Misurati prima e dopo con le stesse squadre, da 40 a 120 partite per scontro. A Normale le vittorie restano quasi uguali. A Difficile qualche scontro oscilla di 10-15 punti in su o in giù; il capo del valico resta com'era (26% e 26%, in automatico).
- Campi guardati in foto, in verticale e in orizzontale.
- Limiti: misure in automatico, non giocate da una persona. Niente prova su un telefono vero.

## 0.143.0: giochi che tornano

- Dieci giochi che si trovavano in un posto solo tornano in dieci storie già esistenti, con schemi e battute nuovi. Nessuna battuta di prima è cambiata; trama, finali e scontri restano gli stessi.
- Nuova prova `test/bis.cjs`: risolve ogni schema, legge le battute di ogni esito, misura gli schermi su tre misure e ne gioca sette con i pulsanti. Le dieci storie rigiocate per intero.
- Scene e schermi guardati in foto; gli schermi anche in orizzontale.
- Limiti: chi è a metà di una di queste storie e ha già passato quel punto lo trova solo ricominciandola. Niente prova su un telefono vero.

## 0.144.0: Spade di legno

**Fatto**
- Storia nuova d'avventura, aperta dal titolo: cinque scontri su campo largo, quattro personaggi, tre finali. Nessun modo di giocare nuovo. Tredici volti e immagine d'apertura dell'autore.
- Le scelte cambiano gli scontri: chi si affronta, quanti turni si hanno, con quali spade.

**Prove**
- `test/legno.cjs`: quattro partite con scelte diverse, anche con scontri veri a tre difficoltà. Misure: Normale 100% nei due capi, Difficile fra il 50 e il 90% circa.
- Salvataggi riaperti a ogni passo, chi parla sempre nello schermo, scene e campi guardati in foto in verticale e in orizzontale.

**Limiti**
- Due scontri a Difficile si vincono sempre in automatico, ma con poca vita rimasta.
- Nessuna prova su un telefono vero.

## 0.145.0: profili

- Un pulsante nel titolo mostra il profilo in uso. Ognuno ha partite, finali e fili suoi; le opzioni sono comuni. Le partite che c'erano già sono nel primo profilo, con le stesse chiavi di prima: non vengono spostate né riscritte.
- Nuova prova `test/profili.cjs`, su tre misure di schermo: confronta tutto il contenuto del profilo vecchio prima e dopo aver giocato nel nuovo, cambia, rinomina, elimina, e riapre con un elenco rovinato.
- Limiti: i profili stanno sul dispositivo, come i salvataggi. Niente prova su un telefono vero.

## 0.146.0: segnalibri nelle storie

- Il gioco mette da solo un segnalibro all'inizio di ogni parte e nell'ultimo momento libero prima di ogni scelta che lascia un segno. A storia finita «Riparti da…» riapre da lì, con tutto com'era; i salvataggi non si toccano.
- Nuova prova `test/tappe.cjs` su tre misure di schermo, e nuovo strumento `tools/tappe.cjs`: giocate tutte le storie a parte e riaperti tutti i loro segnalibri, nessuno lascia in un posto senza uscita. Occupano al massimo 34 KB a storia.
- Limiti: le storie finite prima non hanno segnalibri finché non si rigiocano. Se fra due momenti liberi c'è una scena lunga, si riparte dall'inizio di quella scena. Nessuna prova su un telefono vero.

## 0.147.0: salta quello che hai già letto

- «Salta» compare in alto nei dialoghi solo su una battuta già letta. Passano in un attimo battute, camminate e attese; si ferma alla prima battuta nuova e a ogni scelta, e a fine scena si spegne.
- Nuova prova `test/salta.cjs` su tre misure di schermo: persone e inquadratura finiscono dove sarebbero state leggendo. Provato anche in una storia vera, cominciata due volte dal titolo.
- Limiti: le battute lette prima di questa versione non risultano lette. I giochi, i filmati e gli scontri dentro una scena restano. Nessuna prova su un telefono vero.

## 0.148.0: scontri già vinti

- Rigiocando una storia a parte già finita, davanti a uno scontro già vinto si sceglie se combattere o andare avanti. Chi va avanti prende la stessa esperienza e le stesse corone, così il resto della storia non diventa più difficile.
- Restano sempre da giocare i duelli e gli scontri il cui esito cambia la storia. La storia principale non cambia.
- Nuova prova `test/vinti.cjs`.
- Limiti: valgono solo gli scontri vinti da questa versione in poi, e gli oggetti lasciati dai nemici non si riprendono saltando. Nessuna prova su un telefono vero.

## 0.149.0: riletta la storia principale

- Letti per intero i testi di capitoli, finali, conversazioni, incarichi, case, libri, lettere, bacheca, scene riviste e Diario. Corrette diciassette frasi: chi parla poco chiaro, soggetti che mancavano, tre cognomi diversi da quelli del Diario, una riga del riassunto che diceva una cosa non successa.
- Trama, finali, scelte e salvataggi non cambiano.
- Limiti: è una lettura dei testi, non una partita vista in ogni scena.

## 0.150.0: continuità della storia principale

- Corretti nove punti in cui due capitoli raccontavano lo stesso fatto in modo diverso, sette passaggi poco chiari e dieci battute troppo lunghe, ora divise in due. Uniformati «ecolite» (femminile) e «sé stesso».
- Una scena del capitolo 5 ora tiene conto di una scelta del capitolo 1, e una riga in più del capitolo 4 compare solo dopo una certa scelta del capitolo 2.
- Tolto dagli obiettivi un avviso rimasto dallo sviluppo, e il genere da sette descrizioni di «Altre storie».
- Trama, finali, scelte, scontri e salvataggi non cambiano.
- Limiti: le altre storie sono da leggere per intero; l'autore, giocandole, ne ha trovate alcune pesanti e non sempre chiare.

## 0.152.0: «Altre storie» in ordine

- Copertine divise in gruppi, scheda che si apre toccando, storie in corso in cima, storie chiuse in un riquadro solo. L'elenco iniziale passa da circa undici schermate a meno di quattro.
- «Da dove comincio?» propone prima la storia lasciata a metà, poi la prossima di un ordine consigliato.
- Prove aggiornate: `altre`, `salvataggi`, `aperture`, `tappe`.
- Limiti: niente prova su un telefono vero.

## 0.153.0: musiche nuove e scontri

- Quattordici brani nuovi (quattro per i capi, due per gli scontri, otto per i momenti di calma, tristezza e viaggio). Nelle storie a parte e nei seguiti prendono il posto di quelli che tornavano quasi ovunque: il brano dei capi passa da 45 storie e capitoli a 4, la ninna nanna da 50 a 16. La storia principale tiene i suoi temi.
- Capitolo 5: un nemico in più negli scontri comuni, forza un po' più alta alle tre soglie, uno scontro lungo accorciato e reso più teso. Capitolo 4: due capi e uno scontro comune un po' più deboli.
- Obiettivi nuovi in due scontri: uno nel capitolo 1 (proteggere), uno nel 5 (resistere).
- Misure sulla stessa partita, 60 prove a scontro, a Normale e a Difficile: scontri comuni del capitolo 5 vinti dal 95 al 100% a Normale e dal 75 al 100% a Difficile; capi dei capitoli 4 e 5 dal 78 al 100% e dal 37 al 63%.
- Limiti: le musiche sono controllate per durata, volume e accordi, ma nessuno le ha ancora ascoltate; gli scontri li gioca il computer, non una persona.

## 0.154.0: ritratti vivi

- Nei dialoghi il ritratto respira, e 74 volti battono le ciglia con qualunque espressione, tranne a occhi già chiusi o sgranati. Nessuna immagine nuova. Voce nelle Opzioni; parte spento solo per chi ha chiesto al telefono meno movimento.
- In orizzontale le prime lettere della battuta non finiscono più sotto il ritratto.
- Nuova prova `test/vivi.cjs` su tre misure di schermo. Guardati a occhio tutti e 74 i volti, con ogni espressione.
- Limiti: non provato su un telefono vero.

## 0.155.0: storie più leggere, primi due gruppi

- «Ladri di ricordi» e «Due fratelli, due bandiere»: riscritti i passaggi in cui non si capiva chi parlava, dove si era o perché succedeva una cosa.
- Divise le scene più lunghe di nove storie, con momenti liberi e qualche battuta nuova per chi si ferma a parlare. Parole lette di fila, prima e dopo: «Cose spaiate» 5 da 1690 a circa 700, «Cose spaiate» 2 da 1435 a circa 930, «Il mondo dopo» 2 da 1247 a circa 600, «Cose spaiate» 4 da 1221 a circa 800, «Rotta Malanotte» da 1155 a circa 600, «L'ultimo treno per il Nord» da 1134 a circa 840, «Il colpo di Zaira» da 1095 a circa 950 (con uno scontro in mezzo), «La Capitana» da 1079 a circa 860 (con tre scontri in mezzo).
- Lo stesso in altre sette: «Posta d'inverno» da 946 a circa 440, «Cose spaiate» 1 da 1092 a circa 510 e 3 da 1009 a circa 530 dopo lo scontro, «Il mondo dopo» 1 da 1064 a circa 890 e 3 da 1063 a circa 810 (con uno scontro in mezzo), «Il Crepuscolo delle Corone» da 971 a circa 640, «Il conto, per favore» da 912 a circa 590. In «Trenta sere» il primo momento in cui si sceglie dove guardare arriva alla seconda sera.
- Nuovo strumento `tools/lungo.cjs`, che misura quanto si legge fra un momento libero e l'altro.
- Trama, scelte, finali e scontri non cambiano; le partite già iniziate continuano.
- Limiti: restano da alleggerire le altre storie. Le misure contano le parole, non quanto pesa davvero leggerle su un telefono.

## 0.156.0: finali da rileggere

- La schermata finale resta aperta finché non la si chiude, e spiega com'è andata a finire. I finali ottenuti si rileggono da «Finali», «Altre storie» e Atlante, anche quelli visti prima.
- Un indizio vago per ogni finale mancante.
- Prova nuova `finali`; aggiornata `schermate`.
- Limiti: le battute dell'ultima scena si conservano solo da questa versione. Niente prova su un telefono vero.

## 0.157.0: «Chi è chi» nelle altre storie

- Una pagina con le persone già incontrate nella storia che si sta giocando: volto, nome, chi sono e legami. Si apre dal Quaderno e, durante i dialoghi, da «Rileggi».
- Ognuno compare quando dice la prima battuta, col nome che ha mostrato lui. Un legame compare solo quando si sono incontrate tutte e due le persone.
- Vale per tutte e cinquanta le storie. Le partite già cominciate restano valide: l'elenco parte dal gruppo e si riempie da lì.
- Nuova prova `test/chi.cjs`: ogni persona che parla ha la sua riga, e nessuna riga nomina chi non si è ancora incontrato. `test/schermate.cjs` guarda la pagina piena di ogni storia.
- Limiti: le righe sono scritte a mano leggendo i testi; niente prova su un telefono vero.

## 0.158.0: altre pause e rilettura finita

- Divise le scene più lunghe di «Il mostro di Nives», «Carta bianca», «L'ultimo treno per il Nord», «Il primo rintocco», «E se fossi rimasto?» e «Prima mangiano le bestie», con un momento libero in mezzo.
- Finita la rilettura per chiarezza di tutte le «Altre storie» e dei due seguiti. Corrette piccole incoerenze di giorni, numeri e nomi.
- Trama, scelte, finali e scontri non cambiano.
- Limiti: qualche scena resta lunga dove una pausa toglierebbe tensione. Letture fatte sul testo, non su un telefono vero.

## 0.159.0: la posizione conta

- Colpi alle spalle, terreni (erba alta, ghiaccio, fiamme), vento e pioggia, scelta dei posti prima degli scontri che contano, danno previsto uguale a quello vero.
- Corretti: l'anteprima della spinta sbagliava sui campi larghi e vicino ai muri; chi veniva spinto a volte non si vedeva muovere.
- Misurati 281 scontri con le stesse squadre, prima e dopo: in media Normale invariato, Difficile uno o due punti più facile. Ritoccati i capi che si erano spostati di più.
- Nuova prova `terreni`; aggiornate `capi` (ora preme «Comincia») e `schermate` (la scelta dei posti).
- Limiti: i terreni ci sono solo in diciannove scontri, la pioggia in due. Le misure vengono da partite automatiche, non da una persona. Niente prova su un telefono vero.

## 0.160.0: incarichi che si incrociano

- Otto scene nuove alla Rocca, dal capitolo 2 al 5: compaiono quando due incarichi precisi sono finiti tutti e due e si sono già salutate le persone aiutate. Una riga in più nel Diario.
- Gli incontri singoli, i doni e la trama non cambiano; nessun premio nuovo.
- `test/tracce.cjs` le gioca tutte in due varianti: non compaiono con un favore solo, si vedono una volta sola, ognuno torna al suo posto.
- Limiti: chi ha già superato il momento in cui due persone sono alla Rocca insieme non vede quella scena. Guardate in foto solo in verticale.

## 0.161.0: «Cinque chiavi»

- Storia nuova aperta a tutti, circa 4500 parole a partita, cinque momenti liberi, quattro scontri, tre finali. Un ruolo cambia persona a ogni partita, mai la stessa due volte di fila.
- Nuovo schermo: il taccuino dei sospetti. Nuova regola per gli scontri: `evita`.
- Prova `cinque`: dodici partite con ruoli, accuse e scelte diverse; controlla anche che gli indizi portino sempre a una persona sola e che nessun indizio da solo basti.
- Capi misurati in automatico: Normale 100%, Difficile fra il 55% e l'80%.
- Limiti: volti classici finché non arrivano quelli dell'autore; niente prova su un telefono vero.

## 0.162.0: La versione ufficiale

- Storia nuova a parte, aperta a tutti: sei scontri a coppie, ognuno giocato come lo racconta il libro e poi com'è andata, sullo stesso campo. Nessun gioco nuovo: riusa le frasi che si contraddicono e la sera raccontata in due.
- Misure dei capi in automatico: Normale 100%, Difficile dal 50% al 78% negli scontri veri; quelli del libro sono facili apposta.
- Prova `test/cronaca.cjs`: quattro giri con scelte diverse, tre finali, scontri veri.
- Limiti: volti classici e apertura a pixel provvisori (i minuti gratuiti per creare immagini erano finiti). Niente prova su un telefono vero.

## 0.163.0: «Le seconde scelte»

- Storia nuova aperta a tutti, circa 3700 parole a partita, cinque momenti liberi, quattro scontri, tre finali.
- Nuova regola per gli scontri: il bluff, con la fama. Vale solo dove uno scontro ha `fama`: gli altri non cambiano.
- Prova `seconde`: sei partite con scelte diverse, e le regole del bluff una per una. Schermata del bluff guardata in verticale e in orizzontale.
- Capi misurati in automatico: Normale 100%, Difficile fra il 40% e l'85%.
- Limiti: volti classici finché non arrivano quelli dell'autore; niente prova su un telefono vero.

## 0.169.0: il viaggio raccontato, la Gazzetta, chi viene scavalcato

- **Il viaggio**: arrivando a un finale della storia principale si scrive com'è andata quella partita, compagno per compagno (scelte, scontri fianco a fianco, soccorsi, tecniche cambiate). Resta sul dispositivo, uno per finale. Non dice niente sul futuro di nessuno, così non contraddice i seguiti. Nuova prova `test/ricordo.cjs`.
- **La Gazzetta di Altariva**: quattro numeri alla bacheca, con pezzi che cambiano secondo sei scelte. Nuova prova `test/gazzetta.cjs`.
- **Chi viene scavalcato**: il riquadro del bersaglio dice chi agirà prima di lui dopo un colpo che ritarda. Nuova prova `test/ritardo.cjs`: 122 tecniche, 2196 colpi, detto e successo coincidono.
- Limiti: chi ha già finito la storia non ha un viaggio da rileggere finché non arriva di nuovo a un finale.

## 0.167.0: ti copro, chi si arrende, guarda ancora

- **Ti copro**: dopo quindici scontri vinti insieme, chi è accanto a un compagno prende tre quarti del colpo che lo butterebbe a terra, e resta in piedi. Una volta per scontro, solo nella storia principale. 462 partite a Difficile: 339 vittorie senza legami e 350 con tutti i legami al massimo (dal 73,4% al 75,8%). Nuova prova `test/copro.cjs`.
- **Chi si arrende**: un nemico comune rimasto solo, sotto metà dei PV e che sa parlare, posa l'arma. Si vede prima, fra le intenzioni, e vale come una vittoria. Mai negli scontri con un obiettivo o con un capo. Nuova prova `test/resa.cjs`.
- **Guarda ancora**: ventuno cartelli e oggetti hanno un testo nuovo per chi ci ripassa in un capitolo successivo. Nuova prova `test/osserva.cjs`: ognuno compare al suo momento, ci si arriva e si legge una volta sola.
- Limiti: misure da partite automatiche. Niente prova su un telefono vero.

## 0.164.0: tecniche che cambiano con l'uso, Rocca che cresce

- Ventuno compagni, quarantadue tecniche, due strade ciascuna: si contano gli usi negli scontri della storia principale, poi si sceglie dal menu. La scelta si può sempre cambiare.
- Le strade spostano il modo di combattere, non la forza. Misurati 48 scontri con le stesse squadre, a Normale e a Difficile: vittorie 97,5% prima e 97,2% con l'una o l'altra strada a Normale, 82,5% prima e 81,8% o 84% a Difficile.
- Nuova prova `test/evolvi.cjs`: usa ogni strada in uno scontro e fa la scelta dal menu, in verticale e in orizzontale.
- Limiti: misure da partite automatiche. Niente prova su un telefono vero.
- La Rocca che cresce: otto opere da scegliere al tavolo dei progetti, ognuna con il suo disegno, una scena breve e un aiuto piccolo. Si pagano in «mani», non in corone: due a capitolo e una per ogni incarico concluso, 20 in tutto su 26 possibili.
- Misurati 49 scontri con e senza le quattro opere che contano in battaglia: vittorie 97,4% e 97,8% a Normale, 83,4% e 85,4% a Difficile.
- Nuova prova `test/cantiere.cjs`: tutte le opere nei due modi in cui la Rocca può presentarsi, tutti ancora raggiungibili a piedi, e ogni aiuto controllato. Scene guardate in foto in verticale, due anche in orizzontale.
- Avviso prima dei sette punti da cui non si torna indietro, se restano favori da finire: `test/partita.cjs` controlla che ogni favore sia annunciato in tempo. In Gruppo, che cosa sa fare la squadra. Nove volti dell'autore in «La versione ufficiale».
- Mappa delle scelte: che cosa ne è venuto (nuova prova `test/esiti.cjs`). Corretto: dopo il ritorno di un personaggio, una scelta del capitolo 1 risultava al contrario, anche nella Nuova partita +. Ai bordi dello scontro, quanti restano fuori dallo schermo.

## 0.165.0: «A orecchio»

- Storia breve su un personaggio della storia principale, dopo un finale: circa 3000 parole a partita, otto momenti liberi, due riconoscimenti, tre finali, nessuno scontro.
- Schermo buio illuminato dai suoni e passi da riconoscere: valgono solo in questa storia.
- Prova `orecchio`: quattro partite con scelte ed errori diversi; controlla che ogni passo sia di una persona sola, che il buio si apra dove serve e che sparisca fuori dalla storia.
- Limiti: volti classici finché non arrivano quelli dell'autore; niente prova su un telefono vero.

## 0.168.0: «La traduttrice»

- Storia seria aperta a tutti: circa 3000 parole a partita, cinque momenti liberi, cinque frasi da tradurre, tre finali, nessuno scontro.
- Prova `traduttrice`: cinque partite, traducendo fedele, dolce, duro e misto; controlla che le risposte dei comandanti vadano d'accordo con quello che si è detto.
- Limiti: volti classici finché non arrivano quelli dell'autore; niente prova su un telefono vero.

## 0.170.0: parole in battaglia, cedere il turno

- Dieci capi della storia principale, 52 voci. Una parola costa poco più di mezzo turno e ha uno di tre effetti: il capo perde tempo, abbassa la guardia, o il gruppo prende forza.
- Misurati nove capi, 60 partite per caso, con la squadra che si ha davvero in quel momento, zitti e parlando appena si può: le vittorie oscillano nei due sensi, al massimo di dieci punti su un singolo capo, e in media sono 93% e 94% a Normale, 58% e 59% a Difficile.
- Cedere il turno: 60 casi controllati, i nemici non perdono né guadagnano tempo, stati e doni non valgono due volte, e non si può rimbalzare il turno all'infinito.
- Chi entra dalla riserva al posto di un compagno con cui ha combattuto tanto entra prima e con 20 PS in più.
- Nuove prove `test/parla.cjs` e `test/cedi.cjs`, con foto in verticale e in orizzontale.
- Limiti: misure da partite automatiche. Niente prova su un telefono vero.

## 0.171.0: imparare da un compagno, squadre pronte

- Ventuno compagni, ognuno insegna una tecnica o un'arte sua, che costa di più a chi la impara. Una sola per volta, da chi ha combattuto a lungo accanto.
- Misurate 489 partite a Difficile con lezioni scelte a caso e altrettante senza: 325 vittorie e 323.
- Nuova prova `test/maestri.cjs`: tutti imparano da tutti, quaranta lezioni usate davvero in uno scontro, scelta dal menu in verticale e in orizzontale.
- Squadre pronte: tre al massimo, nel menu del gruppo (prova `test/comodo.cjs`, su tre misure di schermo).
- Limiti: misure da partite automatiche. Niente prova su un telefono vero.

## 0.172.0: racconti al falò, «Un Vohl a tavola», «Il primo nome», «Buonasera a tutti e tre», «Fermi così», «Braccia in alto»

- Racconti al falò: quattro leggende da circa 500 parole ciascuna, giocate con lo stesso motore delle scene riviste. La partita vera torna identica: lo controlla la prova `leggende`, in versione piccola e gonfiata.
- «Un Vohl a tavola»: breve, tre cene in cui anche il silenzio è una risposta, un duello, tre finali. Prova `tavola`, cinque partite.
- «Il primo nome»: breve, tre appelli, uno scontro, tre finali. Prova `nome`, quattro partite e scontri veri.
- «Buonasera a tutti e tre»: tre giorni a ore contate, nove colloqui, due scontri che cambiano col sospetto, tre finali. Prova `maschere`, quattro partite e scontri veri.
- «Fermi così»: circa 2600 parole a partita, nessuno scontro, tre finali. Prova `posa`, tre partite.
- «Braccia in alto»: circa 2000 parole a partita, tre scontri con la regola nuova del vapore, tre finali. Prova `giganti`, tre partite e scontri veri; misurati in automatico quaranta partite per difficoltà (Normale 93-100%, Difficile 48-95%).
- Aperture anime delle cinque storie, e quella di «La versione ufficiale». Suite completa: 145 prove; due fallite al primo giro, una corretta (una posa sbagliata in un quadro) e una dovuta al carico della macchina, ripassata da sola.
- Limiti: volti classici nelle cinque storie finché non arrivano quelli dell'autore; niente prova su un telefono vero.

## 0.173.0: spiegazioni con calma

- Trovato analizzando i primi scontri: le spiegazioni si accavallavano davanti al primo capo, sparivano da sole, non si potevano rileggere e si ripetevano in ogni storia.
- Ora tre righe al massimo per scontro (controllati tutti gli scontri del gioco), ferme finché non si tocca, una volta sola per profilo. Chi ha già giocato non le rivede. Venti voci in Opzioni.
- Nuova prova `test/lezioni.cjs`. Corretta `test/bersaglio.cjs`, che falliva ogni tanto per caso.
- Limiti: niente prova su un telefono vero.

## 0.174.0: prendere fiato

- Misurate con `tools/lungo.cjs` le parole lette di fila nella storia principale: due scene superavano le duemila (13-15 minuti), un'altra le milletrecento, senza salvare.
- Cinque momenti liberi nei finali dei capitoli 3 e 4, con salvataggio. Le battute di prima non cambiano. Ora la parte più lunga di quei finali è di circa sette minuti, scontro compreso.
- Provata la storia intera tre volte con scelte diverse, e riaperti 128 salvataggi: nessuno resta bloccato.
- Non diviso il finale del capitolo 1 (circa nove minuti, con quattro scontri e una battaglia): lì una pausa toglierebbe tensione.
- Limiti: niente prova su un telefono vero.

## 0.175.0: «Il Gioco dell'Oca del Conte» e «Bandiera gialla»

- Storia surreale, circa 3500 parole a partita: sei luoghi, quattro tabelloni, tre scontri, tre finali. Prova `oca`: tre partite dall'inizio alla fine, scontri veri, una sola soluzione per tabellone, schermata giocata coi tasti.
- Misurati quaranta scontri per difficoltà: Normale 100%, Difficile 63-100%.
- Limiti: volti classici finché non arrivano quelli dell'autore; niente prova su un telefono vero.
- «Bandiera gialla»: circa 3400 parole a partita, tre notti, tre scontri, tre finali. La prova `bandiera` gioca quattro partite con cure diverse e controlla tutti i 386 modi in cui possono finire le tre notti: si può sempre andare avanti, con le cure giuste si salvano tutti, e chi non c'è più non parla. Misure: Normale 98-100%, Difficile 55-100%.

## 0.176.0: «Non correre»

- Storia di paura, circa 2600 parole a partita: tre giorni, tre notti da attraversare a piedi, tre scontri, tre finali. Prova `correre`: quattro partite dall'inizio alla fine.
- La ricerca sulla mappa è giocata davvero dalla prova, in tutte e tre le notti: con prudenza si arriva sempre (20-50 secondi), dritti senza badarci si viene presi quasi sempre, di corsa pure. Chi resta fermo quando è visto non viene preso.
- Misurati quaranta scontri per difficoltà: Normale 93-100%, Difficile 40-100%.
- Limiti: volti classici finché non arrivano quelli dell'autore; la ricerca non è stata provata con le dita su un telefono vero.

## 0.177.0: a ognuno la sua musica

- Misurati prima attese negli scontri (circa un secondo e mezzo a mossa, mezzo a velocità tripla), corone guadagnate e spese, parole di fila in ventiquattro storie a parte: niente da correggere.
- Trovato invece che le 149 conversazioni al falò della storia principale tenevano tutte la musica del posto. Ora venti temi, uno per compagno, otto battute ciascuno (5 MB in tutto). Valgono anche al falò delle altre storie, per le stesse persone.
- Nuova prova `test/temi.cjs`. `test/musica.cjs` controlla che melodia, accordi e durata dei file tornino.
- Limiti: la musica è controllata sugli spartiti e sui file, non a orecchio.
- Corretto: a volte un nemico che aveva annunciato la resa riprendeva a combattere, se la casella del turno lo curava un po'. L'aveva trovato `test/scontri.cjs`; dopo la correzione sei giri di fila senza errori.

## 0.178.0: «Sette giorni di polvere»

- Storia d'avventura, circa 2600 parole a partita: quattro tappe giocate su sette, tre scontri, tre finali. Prova `polvere`: quattro partite dall'inizio alla fine.
- Gioco nuovo, la corsa dei carri (`src/corsa.js`): si scelgono i pezzi adatti alla strada, poi si guida. La prova fa correre tutte le combinazioni: con i pezzi giusti si arriva fra i primi, con quelli sbagliati in fondo.
- Misurati gli scontri alle tre difficoltà, riaperti salvataggi e segnalibri, scene e schermi guardati in foto, in verticale e in orizzontale.
- Limiti: volti classici provvisori; il ritmo della corsa va sentito su un telefono vero.

## 0.180.0: «Mezza tacca»

- Mistero di famiglia, circa 3400 parole a partita: quattro giorni, tre scontri, tre finali. Prova `tacca`: quattro partite dall'inizio alla fine.
- Nessun gioco nuovo: taccuino dei sospetti e colloquio, con schemi nuovi. La prova controlla che gli indizi portino a una persona sola e che nessuno sia di troppo.
- Misurati quaranta scontri per difficoltà, riaperti salvataggi e segnalibri, scene guardate in foto.
- Limiti: volti classici finché non arrivano quelli dell'autore.
## 0.179.0: le commissioni, e altri occhi che si chiudono

- Dal capitolo 3 i compagni sono una quindicina e in campo ne vanno quattro: gli altri restavano fermi alla Rocca. Nove commissioni alla bacheca, ognuna adatta a cinque di loro: quarantacinque biglietti, diciotto righe in più per certe coppie, circa 1700 parole. Mentre sono fuori contano solo gli scontri vinti senza di loro; portarli in campo non annulla niente, ferma il conto.
- Doni piccoli, una volta sola, più tre punti di affiatamento. Prova `commissioni`: tutte le novanta coppie, uno scontro vero, lo schermo su tre misure.

- Con la 0.154.0 battevano le ciglia 74 volti. Pesati per quanto parlano, circa metà delle battute con un ritratto anime era ancora detta da volti fermi, compresi quasi tutti i protagonisti delle altre storie.
- Disegnate 58 versioni a occhi chiusi con `tools/ciglia.py`, partendo dal ritratto che c'è già: cambia solo la fascia degli occhi. Ora ci arrivano circa sette battute su dieci. Restano fuori maschere, macchine, chi è cieco e le comparse.
- Controllati uno per uno nel foglio di `tools/palpebre.py`, anche sopra le altre espressioni. Le 74 fasce di prima non sono cambiate.

## 0.181.0: ogni capo, una regola sua

- Riletti uno accanto all'altro i dieci capi della storia principale: quasi tutti avevano un'area annunciata, un colpo da vicino e un effetto. Cambiavano numeri e battute, non il modo di affrontarli.
- Ora ognuno ha una regola sola, spiegata in una riga, sempre in vista in alto con a che punto è: chi guarda, che mosse ricorda, fra quanto suona, chi è legato a chi.
- Misurati a Normale e Difficile, 150 scontri per caso (300 per i due ritoccati), con e senza regola, in automatico. A Normale le vittorie restano fra l'82% e il 99%; a Difficile si spostano di una dozzina di punti al massimo, in su o in giù.
- Nuova prova `regole`: ogni regola fa quello che dice, non vale nelle storie a parte, si legge su tre misure di schermo.
- Limiti: chi combatte in automatico non sfrutta le regole, tranne quella delle mosse già viste. Quanto aiutino chi gioca lo dirà l'autore.

## 0.182.0: «Fuori programma» e «Ferro dolce»

- Due storie su persone della storia principale, circa 3300 parole a partita ciascuna, tre finali. Prove `programma` e `ferro`: quattro partite ciascuna, dall'inizio alla fine.
- Nessun gioco nuovo: la fila di «Contatevi» diventa la scaletta di uno spettacolo, l'avvicinarsi a una bestia diventa un ferro nel fuoco.
- Quarantotto volti dell'autore in sei storie. `tools/ritratti.py` ora riconosce anche gli aspetti costruiti con una funzione.
- Misurati quaranta scontri per difficoltà, riaperti salvataggi e segnalibri, scene e schermi guardati in foto.
- Limiti: volti classici finché non arrivano quelli dell'autore.
- **Giornali in tre città**: dieci numeri, circa cinquanta pezzi, che cambiano secondo scelte e incarichi. Provati in `test/gazzetta.cjs`.
- **La nicchia delle cose**: ventinove oggetti già presenti nel gioco, ognuno con disegno, storia e due particolari. Circa 2600 parole, tutte facoltative. Prova `test/cose.cjs` su tre misure di schermo.

## 0.183.0: che cosa c'è adesso

- Con le versioni di oggi le cose facoltative della storia principale sono diventate una decina, sparse fra Rocca, falò e menu. Per sapere se c'era qualcosa di nuovo bisognava girarle tutte.
- Ora il Diario, nella scheda Storia, le elenca sotto l'obiettivo. Toccandone una si accendono le luci della guida, o si apre la scheda giusta. Dice dove c'è qualcuno da ascoltare, mai chi.
- Prova `daffare`: trentacinque punti della storia, con e senza incarichi conclusi; ogni voce si legge, porta a una cosa che c'è davvero e sparisce quando è fatta.
- Dopo una sconfitta con un capo il primo consiglio è sulla sua regola, il secondo quello di prima.
- Altri ottantotto volti a occhi chiusi, quelli arrivati con la 0.180.0 e la 0.182.0, disegnati con `tools/ciglia.py` e guardati uno per uno. Restano fuori tre: due con gli occhiali davanti agli occhi e un'oca.

## 0.184.0: il mondo parla di oggi

- Fatte parlare quarantasei persone in venti momenti della storia principale: trentaquattro dicevano le stesse due frasi dal capitolo 2 alla fine. Fra loro quasi tutti i compagni rimasti alla Rocca, e chi vive nelle città dove si può tornare.
- Centoquarantatré momenti nuovi per quarantacinque persone, circa 3700 parole, legati ai fatti e a due scelte. Nessuna battuta esistente è stata tolta; niente premi, niente segni sopra le teste.
- Nuova prova `oggi`: ogni voce si riesce a sentire, una volta sola; negozi e incarichi restano; chi parla di una cosa che poi finisce ha anche la voce per dopo.
- Corretto un difetto raro trovato da `scontri`: contro un capo che guarda qualcuno, o dopo una provocazione, il nemico poteva annunciare un colpo e farne un altro (`primi()` in `decidi()`).
- Limite: chi salta un momento non lo recupera. È voluto: si parla di oggi.

## 0.185.0: chi aiuta vale il posto

- Misurati i venti compagni a turno accanto ad Aren, stessi ventotto scontri, a Difficile e con i livelli pari, circa duemila partite a testa: dal 53% al 33% di vittorie. In fondo quasi solo chi aiuta gli altri.
- Il motivo: proteggere o dare forza costava un turno intero e rendeva meno di un attacco (due punti e mezzo in meno a chi lo faceva), e «Auto» non lo faceva mai.
- Dodici mosse ora costano il 40 o il 60% di un turno. «Auto» le usa in circa un turno su otto, solo quando servono a qualcuno. Goran e Celeste hanno qualche punto in più.
- Dopo: Goran +2 e +4, Celeste +3 e +6, Brando +2 e +1; la media sale di 0,6 punti al livello 10 e di 2,2 al 19. Resta davanti chi era davanti.
- Nuovo strumento `tools/compagni.cjs`, nuova prova `sostegno`, una spiegazione in più in «Come si combatte».
- Limite: le mosse simili delle storie a parte restano a tempo pieno, perché quegli scontri sono regolati uno per uno.

## 0.186.0: il posto combatte

- Guardati tutti gli scontri della storia principale: nei capitoli 3, 4 e 5 quasi tutti i campi erano caselle vuote.
- Nove cose da usare in quattordici scontri comuni, scelte secondo il luogo. Una volta sola, colpiscono chi sta accanto, compagni compresi. Prima di usarle si legge chi prenderanno e con quanto danno. Anche «Auto» le usa, mai se c'è un compagno vicino.
- Misurati con e senza, stesse squadre, centocinquanta partite a scontro: a Normale vittorie alla pari o qualche punto in più; a Difficile quattro scontri diventavano più facili di dieci o trenta punti, e lì i nemici sono ora più forti, così si torna alle percentuali di prima.
- Guardate le nove cose in 2D, tre in 3D, e i comandi in verticale e in orizzontale. Nuova prova `posto`.
- Limite: i nemici non le usano, e nelle storie a parte non ci sono.

## 0.187.0: accessori che fanno qualcosa

- I quarantaquattro accessori della storia principale davano solo numeri, tranne quattro che insegnano un'arte: si metteva sempre l'ultimo trovato.
- Ora quaranta hanno un effetto, scelto secondo che cos'è l'oggetto, e scritto nella descrizione. I numeri non cambiano.
- Misurati uno per uno, trecento partite a testa a Difficile: messi addosso a tutti e quattro valgono fra zero e quattordici punti di vittorie. Fa eccezione la Scarpetta Spaiata (ventisette), che però è una sola e arriva nell'ultimo capitolo.
- «Indossa il meglio» dà agli effetti il 12% in più sul voto dell'oggetto, e quelli per le arti li conta solo per chi le lancia.
- Nuova prova `doni`: ogni effetto fa quello che dice, confrontato con lo stesso scontro senza.
- Limite: gli accessori delle storie a parte restano com'erano.

## 0.188.0: una porta che canta

- Contate le parole di ogni compagno in tutta la storia principale, conversazioni e incarichi compresi: i due che si sentivano meno ne avevano 554 e 754, contro le oltre 2500 di chi parla di più.
- Un incarico facoltativo per loro due all'inizio del capitolo 4, circa 1600 parole: tre scene, tre persone da ascoltare, un ragionamento, due modi di finire.
- Nessun modo di giocare nuovo: l'ascolto del capitolo 2, con una frase da rifare al contrario.
- Quello che si costruisce resta alla Rocca; ci sono una conversazione al falò, un ritorno dopo il capitolo 4 (che cambia se qualcuno se n'è andato) e un seguito per chi lascia a metà.
- Scene guardate in foto: la notte era dietro una bancarella, spostata accanto alla strada.
- Limite: chi è già oltre l'inizio del capitolo 4 non lo trova, se non in una nuova partita.
- Rimisurati i nove capi della storia principale a Difficile, 100 partite ciascuno con due squadre: gli ultimi quattro si vincevano in media tra il 71% e l'89% delle volte, per gli aiuti delle versioni 0.185-0.187. Ritoccati solo a Difficile (`clemente`), ora stanno tra il 47% e il 72%. A Normale restano sopra il 90%.
- Trovato da `test/oggi.cjs`: l'incarico restava aperto anche oltre un punto in cui la storia cambia tono. Ora si chiude prima.

## 0.189.0: nessuna parte piccola

- Misurati tutti gli scontri della storia principale a Difficile, 60 partite ciascuno, prima e dopo gli aiuti delle versioni 0.185-0.187: quelli comuni sono rimasti impegnativi come prima, quindi nessun ritocco. I capi erano già stati sistemati nella 0.188.0.
- Un incarico facoltativo nel capitolo 5, alla Rocca, per tre compagni con poche battute: due scene, tre persone da convincere, una scelta a testa e due nella scena finale. Se qualcuno non è nel gruppo, le sue battute non ci sono e il resto regge.
- Nessun modo di giocare nuovo: l'appello di «Il primo nome», con un altro schema.
- Quello che si costruisce resta alla Rocca; ci sono una conversazione al falò, un oggetto con il suo effetto e la sua nicchia, e un segno da ritrovare più avanti.
- Scene guardate in foto: una persona del pubblico era coperta dai compagni, spostata; la chiusura era più chiara della serata, ora resta notte.
- Limite: chi ha già passato la Rocca del capitolo 5 non lo trova, se non in una nuova partita.

## 0.190.0: riprendere una partita vecchia

- Raccolti 445 salvataggi facendo giocare le prove originali delle versioni 0.22.27, 0.45.1 e 0.100.0, e riaperti nella versione di oggi: nessuno resta chiuso, numeri e menu a posto. Da dieci di quelli la storia principale è stata giocata fino al finale.
- Trovati due buchi piccoli: un obiettivo con parole che il gioco non usa più, e un momento in cui i favori si perdevano senza avviso. Succedeva solo a chi riprendeva una partita vecchia.
- Una scheda, una volta sola, dice che cosa c'è di nuovo per la partita che si riapre. Da oggi ogni salvataggio ricorda con quale versione è stato scritto: quelli di prima non lo sanno, quindi chi ha giocato di recente può rivedere cose che conosce già.
- Prova nuova `test/vecchie.cjs`, con 45 di quelle partite conservate come sono.
- Limite: le partite vengono da un pilota automatico, non da una persona.

## 0.191.0: pagine più corte

- Misurati i menu con una partita alla fine del capitolo 4 su uno schermo di 412×860: la scheda Storia del Diario era lunga 9,7 schermate, lo zaino 7,3, le altre meno di 5.
- In cima alle due pagine c'è un indice, lo stesso delle Opzioni; compare solo se la pagina supera le due schermate.
- Oggetti da usare in un ordine fisso; incarichi conclusi e non più possibili piegati quando sono più di due.
- Limite: la scheda Storia resta lunga, si arriva solo prima dove serve.

## 0.192.0: colpi a tre

- Dodici trii, ognuno con nome, effetto, animazione e tre battute dopo lo scontro; tutti e ventuno i personaggi della storia principale compaiono almeno una volta.
- Si sbloccano da soli con gli scontri vinti insieme, anche quelli già vinti in una partita cominciata. Una volta per scontro.
- Misurati con e senza, stesse squadre, 500 scontri per trio a Difficile: vittorie dal 62% al 63%. Uno era più forte degli altri di cinque punti, ritoccato.
- Prova nuova `test/trii.cjs`: dati, sblocco, costo, i dodici disegni a schermo su tre misure, menu.
- Limiti: «Auto» non usa i due che curano soltanto, come già succede con le combo che curano. Una persona che li sceglie bene ne ricava più di «Auto».

## 0.193.0: un incarico in più nel capitolo 3

- «Pronto per domani», circa 1500 parole, per tre compagni fra quelli con meno battute nella storia principale. Il capitolo 3 era quello con meno incarichi: ora ne ha quattro.
- Nessun gioco nuovo: riusa lo sportello, con due schemi che la prova controlla (una soluzione sola, due domande bastano).
- Un oggetto con il suo effetto e il suo posto nella nicchia, un ritorno e un seguito per chi lo lascia a metà, una conversazione al falò.
- Scene guardate in foto con due squadre diverse, in verticale e in orizzontale.

## 0.194.0: caccia agli errori, e «Ancora»

- Strumento nuovo `tools/scimmia.cjs`: apre partite vere, tocca a caso pulsanti, persone e cose, cammina, combatte, e segnala errori, schermate ferme, testi e numeri rotti. Le partite vengono dalle prove (`RACCOGLI` in `tools/riapri.cjs`).
- Giocate così 45 partite vecchie, una partita per ognuna delle altre 67 storie e 323 scontri e duelli, in verticale e in orizzontale.
- Trovati e corretti due casi rari: un oggetto toccato due volte di fila, e una scena che cominciava mentre era aperta la domanda per uscire da un ricordo (stessa correzione per la passeggiata dei fili).
- «Ancora» negli scontri: l'ultima tecnica di ognuno, con un tocco. Da due tocchi in meno a ogni turno in cui si ripete. Prova `test/ancora.cjs`.
- Limiti: chi gioca a caso non segue la trama. Trova blocchi ed errori, non scene che stonano.

## 0.195.0: «Chi ci pensa?»

- Dodici ostacoli nei luoghi pericolosi della storia principale, con 63 modi di superarli: da due a sei compagni per ogni posto, ognuno a modo suo. Circa 3500 parole nuove e 24 disegni.
- Stesso premio per tutti, una volta sola. Chi non ha nessuno di adatto lo sa, e può cambiare squadra e tornare; il Diario se lo ricorda finché si è lì.
- Prova nuova `test/capaci.cjs`: ogni ostacolo si vede, si raggiunge, non chiude strade, e ogni compagno lo supera; foto di tutti i posti, chiusi e aperti.
- «Intanto»: quattordici scene brevi dei compagni in giro per le città (circa 1300 parole), facoltative e senza premi. Un avviso da toccare, che non ferma niente, e una riga nel Diario. Prova nuova `test/intanto.cjs`; posti guardati in foto, in verticale e in orizzontale.
- Controllati col dizionario tutti i testi del gioco (611.000 parole) e cercati gli errori più comuni: nessuna correzione necessaria.
- Limiti: vale per i luoghi che si possono ancora visitare. Chi è già più avanti trova solo quelli che mancano.

## 0.196.0: «Dove l'ho messo»

- Otto disegni a matita di luoghi veri del gioco, ricavati dalle mappe (`tools/schizzi.py`): si riconosce il posto, si scava, si trova una scatola. Circa 1000 parole, premi piccoli, nessun aiuto sul luogo salvo un cenno nel Diario quando ci si è dentro.
- Chi è già oltre non perde niente: le due scatole dei luoghi chiusi arrivano alla Rocca.
- Prova nuova `test/schizzi.cjs`: fogli e posti si raggiungono a piedi, il foglio sta intero in tre misure di schermo, ogni scatola si apre una volta sola. Posti guardati in foto: cinque spostati, perché alberi, tetti e casse li coprivano.
- `tools/scimmia.cjs` con `OPZ=1` gioca a caso anche con opzioni diverse e disegnando davvero il mondo. Trovato e corretto un ritratto classico che fermava il disegno di uno scontro; ora `test/figure.cjs` li disegna tutti.
- Limiti: quanto sia facile riconoscere i posti lo può dire solo chi gioca.

## 0.197.0: «Senza fretta»

- Misurate, rigiocando la storia principale, le cose facoltative pronte a ogni obiettivo: una o due nel capitolo 1, da sei a quattordici nel 2, da undici a diciassette nel 3, una decina dopo.
- Controllato in trentacinque punti della storia che cosa sparisce se non lo si fa: fra conversazioni e scene «Intanto», una conversazione sola, nel capitolo 1.
- «Che cosa c'è adesso» mostra prima il posto e le persone; il resto è piegato quando le righe sono più di cinque. Ogni tipo si può nascondere (`S.flags.basta`) e rimettere. Prova `test/daffare.cjs` ampliata.
- Limiti: le frasi nuove delle persone cambiano con la storia, e per questo restano in alto.

## 0.198.0: «Fotografia»

- `src/foto.js`: il gioco fermo, inquadratura libera fino a sette caselle da chi guida, sei pose, quattro tinte, cornice col nome del luogo. L'immagine ha la misura vera dello schermo e si salva o si condivide; nella partita non resta niente.
- Le tinte usano solo le fusioni del foglio da disegno, senza filtri che certi telefoni non hanno.
- Prova nuova `test/foto.cjs`: 3D e 2D, tre schermi, un dito, due dita e rotella, dodici scatti controllati nei colori, e la partita identica dopo aver chiuso.
- Limiti: «Condividi» compare solo dove il telefono lo permette, e da qui non si può provare.

## 0.199.0: «La seconda volta»

- Fotografati tutti gli scontri della storia principale in tre Nuove partite + intere (162 fotografie, cinquanta scontri), col gruppo che si ha davvero in quel momento, e rigiocati in automatico.
- Prima: capi vinti al 100% a Normale e al 96% a Difficile, scontri comuni sempre. Ora: capi intorno al 95% e al 60%, scontri comuni 99% e 90% circa.
- In più ai nemici: 10% di PV, 35% di forza, 15% di velocità (`PIU`). Dieci scontri ne prendono solo una parte, perché con tutto l'aumento diventavano un muro.
- Limiti: le misure sono del combattimento automatico. Chi gioca con cura fa meglio.

## 0.200.0: «Musica di battaglia»

- Contati i brani in una partita intera della storia principale: su cinquanta scontri, quarantuno avevano lo stesso, di venticinque secondi.
- Quattro brani nuovi (`scontro2`-`scontro5`), ventiquattro battute ciascuno, dalla neve alla scala: tonalità, ritmo e strumenti diversi, e strumenti che cambiano a metà.
- Prova `test/musica.cjs` ampliata: battute, accordi, durata dei file, e il brano giusto in ogni capitolo. Le altre storie non cambiano.
- Limiti: Claude non può ascoltare, controlla solo note, accordi e volume. Il giudizio vero è di chi gioca.

## 0.201.0: «Le stagioni»

- Fotografati gli stessi luoghi nei capitoli 2, 3, 4 e 5: la Rocca era identica, anche se la storia racconta un inverno, un disgelo e una primavera.
- `src/data/stagioni.js`: neve che si ferma vicino al fuoco, cascata mezza gelata, poi chiazze e primi fiori; il Varco che si scopre; neve leggera a Portoventa nel capitolo 3. Due cose nuove da guardare alla Rocca, due al Varco.
- La musica della Rocca ha due versioni in più della stessa melodia, per l'inverno e per il disgelo.
- Prova nuova `test/stagioni.cjs`: luce, terreno, ingombri uguali, neve che si ritira, niente nelle altre storie.
- Limiti: gli scontri che partono in quei luoghi hanno il campo di sempre.

## 0.202.0: «Chi va e chi viene»

- Contato chi c'è alla Rocca in ogni momento della storia: una dozzina di abitanti, sempre negli stessi posti dal capitolo 2 al 5, e nessuno che cammina. Le città invece avevano già i passanti.
- `src/data/folla.js`: cinque persone nuove e una gallina alla Rocca, con undici scenette secondo stagione e scelte; tre persone e tre scenette a Forte Falco; due galline a Ponteluce.
- Alla Rocca nessuno cammina nella sera del consiglio, e dalla notte dei lumi in poi: lì il silenzio fa parte della storia.
- `test/folla.cjs` mette ogni scenetta nel suo momento, controlla che nessuno stia sopra a chi c'è e che i posti non siano dentro un muro.
- Limite: chi sta fermo resta dov'era, perché incarichi e scene contano su quei posti.

## 0.203.0: «Mai due volte lo stesso»

- Contati gli scontri che si incontrano camminando: nella storia principale 52, di cui 22 copie identiche di un altro nella stessa mappa (nelle caldaie lo stesso quattro volte).
- `src/data/varianti.js`: ogni copia ha ora avversari diversi, scelti fra quelli dello stesso capitolo; campo, terreno e cose del posto restano quelli. Sei varianti anche in tre storie a parte.
- Misurate con le squadre fotografate durante la storia, 50-60 partite per scontro e difficoltà: a Normale 98-100% di vittorie come prima; a Difficile entro una decina di punti dallo scontro di partenza. Ritoccate sei varianti troppo dure o troppo facili.
- Limite: in cinque storie a parte resta qualche coppia uguale (due scontri per mappa), dove gli avversari disponibili non bastavano per una variante alla pari.
- Corretto un difetto vecchio, trovato da una prova che falliva una volta su molte: tre tecniche (`appello`, `lanternaR`, `caricaR`) avevano lo stesso nome interno di altre tre e ne prendevano l'effetto. Rinominate le tre più recenti; `test/arti.cjs` ora segnala ogni nome doppio. Rimisurati gli scontri di «La Capitana» e de «L'ultimo treno per il Nord»: restano nei limiti voluti.
- La 0.202.0 non è uscita da sola: è compresa in questa.

## 0.204.0: «Che cosa fa davvero»

- Confrontate le descrizioni con i dati delle mosse: 157 su 883 non dicevano qualche effetto (di solito che fanno perdere tempo), una non diceva che rialza.
- `src/effetti.js`: una riga uguale per tutte, scritta dai dati, negli elenchi degli scontri, nella scheda Tecniche e nelle strade delle tecniche.
- `test/effetti.cjs` esegue 1.100 fra mosse, combo e colpi a tre e controlla che l'effetto promesso succeda. Trovate e corrette 21 combo in 19 storie a parte che non curavano, e una tecnica di «Trenta sere».
- Misurate 19 storie prima e dopo: «Auto» non usa le combo che curano, quindi le percentuali non cambiano; per chi gioca sono un aiuto in più, come nella storia principale. Ritoccato un capo di «Trenta sere», che con la cura funzionante era diventato facile.

## 0.205.0: «Conosci il nemico»

- Le 468 mosse dei nemici avevano solo un nome. Ora la scheda (per quelle già viste) e il Bestiario (per le voci complete) dicono che effetto hanno, con le stesse parole delle mosse del gruppo.
- Sei coppie di scontri identici in cinque storie a parte: il secondo ha altri avversari. 120 partite per scontro con la squadra vera di quel momento: vittorie alla pari, PV rimasti entro sette punti.
- Guardate e non toccate: le tecniche dei compagni (nessuna inutile), i suoni dei luoghi, le cose da guardare nelle storie a parte (già tante).
- Delle trenta scelte della storia principale, tre non lasciavano nessun segno dopo la loro scena. Ora ognuna ha una conversazione al falò, diversa secondo la risposta data (otto testi).
- Una variante della 0.203.0 (`scala1b`) era più dura dell'originale con una squadra poco preparata: 65% contro 79%. Ritoccata, 76%. La prova rigioca più volte quando il risultato è incerto.

## 0.206.0: «Mezze borse»

- Contate le battute dei compagni per sistema: Zaira pesa molto nella storia principale, ma non compariva in nessuno dei ventuno incarichi facoltativi. Ora ne ha uno, ad Altariva, che ne aveva uno solo nella piazza.
- Circa 1100 parole, in tre scene, più un ritorno alla Rocca nel capitolo 4, diverso per chi l'ha finito e per chi l'ha lasciato in sospeso. Nessun gioco nuovo: è «farsi trovare», con una carta sua, che ha una via sola (lo controlla `test/incarichi.cjs`).
- Scene riguardate in foto, in verticale e in orizzontale, e spostate due volte: la canna da pesca copriva chi parlava.
- Guardati e non toccati: diciassette rompicapi su quattro misure di schermo (niente fuori dal bordo), le scelte delle storie a parte.

## 0.207.0: «Nessuno ha chiesto dove»

Contate le battute di ogni compagno nella storia principale, Vera era ultima. Il suo incarico sta nel capitolo 4, alla Rocca, e riusa lo sportello con otto posti uguali per tre interlocutori. I testi reggono con entrambe le decisioni sulle lanterne. Limite: come il ragionamento riesce a chi gioca davvero non si può misurare; ogni rompicapo si risolve con due domande e ogni errore spiega quale risposta non torna.

## 0.208.0: una regola anche per i capi delle storie a parte

- Trentasei scontri di trentadue storie, con i dieci tipi di regola che la storia principale aveva già e parole scritte per ciascuno. Restano fuori chi combatte da solo e chi aveva già qualcosa di suo (vapore, acqua, campo largo, obiettivo).
- Misurati con e senza regola, stesse squadre, da 120 a 200 partite per difficoltà, con un gruppo automatico che della regola non sa niente. A Normale quasi nessuno si sposta. A Difficile sei sono stati ritoccati; gli altri restano entro una quindicina di punti, quasi tutti fra 50% e 90%.
- Limite: quanto aiuta capire la regola, a una persona vera, non è misurato.
- La riga in alto è stata guardata in tutti i trentasei scontri con il gruppo vero di quella storia, a 360×740 e a 860×390: non copre niente.

## 0.209.0: «Cose che servono»

- Quarantasette accessori delle storie a parte avevano solo numeri. Ora ognuno ha uno degli effetti che la storia principale usa già. Nove scelte della prima stesura sono state cambiate: non servivano contro nessun nemico di quella storia, o erano troppo forti. Le prime le segnala ora la prova.
- Ventidue scontri in cinque storie a Difficile, ottanta partite con e ottanta senza effetti, accessori addosso: in media nessuna differenza (da -7 a +6, dentro l'oscillazione). Limite: negli altri scontri l'accessorio non era in mano alla squadra che li ha giocati, e non sono stati misurati.

## 0.210.0: il posto conta anche nelle storie a parte

- Contati gli scontri delle storie a parte: 136 su 245 non avevano terreno, tempo, cose da usare, obiettivo, regola o ruoli. Ora 60 hanno qualcosa, scelto guardando la foto di ogni campo.
- Misurati con e senza, stesse squadre, cento partite per difficoltà: a Normale e a Difficile quasi nessuno si sposta. Tolto il vento in uno scontro (da 69% a 50%) e il ghiaccio dove non si distingueva dalla neve. Due scontri, che nessuna prova fotografa, non sono stati misurati.
- Limite: il gruppo automatico usa poco le cose del posto; quanto cambiano lo scontro per una persona non è misurato.
- La suite ha trovato di nuovo troppo dura la variante `scala1b` della storia principale (62-70% contro 80-86%): il ritocco della 0.203.0 non bastava. Abbassata ancora, ora 80-84% su trecento partite.

## 0.211.0: «Uno che non bussa»

- Incarico facoltativo nel capitolo 3, tre scene e una scelta, circa 1100 parole, con un gioco che c'era già (i passi da riconoscere). Un oggetto con un effetto, una voce nella nicchia delle cose, un ritorno nel capitolo 4 per chi lo finisce e uno per chi lo lascia, una conversazione al falò.
- Provato con la compagna in squadra e fuori, rifiutato e poi accettato, nei due modi di chiuderlo, e fuori tempo. Scene guardate in foto, in verticale e in orizzontale: corretti i compagni presenti in due scene che chiedevano di essere in due.
- Limite: non c'è in tutte le partite, perché dipende da una scelta del capitolo 1.

## 0.212.0: «Otto su otto»

Incarico facoltativo del capitolo 5, a Ponteluce ferma, solo per chi ha un certo compagno con sé: era uno degli ultimi tre senza un incarico suo. Nessun modo di giocare nuovo: riusa la fila da mettere in ordine (`src/cordata.js`), con regole che si imparano guardando le persone una per una. Una scelta alla fine, una busta alla Rocca, una conversazione al falò, una voce nella nicchia delle cose. Quattro volti nuovi, composti ricolorando ritratti già presenti.

Prove: l'appello ha una soluzione sola e nessuna delle prime cinque regole è inutile (la sesta serve solo a spiegare chi è l'ultimo); due giri completi, con il compagno in squadra e fuori, appello sbagliato e lasciato a metà. Scene guardate in foto in verticale e in orizzontale. Limite: nell'appello le regole sono sei e sul telefono si scorrono; toccando una persona restano solo le sue.

## 0.213.0: trenta volti

- Trenta ritratti dell'autore in tre storie. Controllati uno per uno su fondo scuro dopo il ritaglio.
- Limite: non battono ancora le ciglia.
