# Rapporto delle fasi

Un resoconto per ogni fase del piano del 27 dicembre 2026. Senza spoiler.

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

**Limiti**: «Il mondo dopo» non sa ancora di questo sentimento.

## Fase 7: aperture illustrate, rimandi e camei (0.71.0)

**Fatto**
- Quindici aperture: un quadro animato e poche righe prima del titolo di ogni storia che si apre dal menu. Si salta con un tocco. Il seguito e le due storie da leggere dopo restano com'erano.
- Quattordici oggetti che parlano di un'altra storia e tre persone di passaggio. Facoltativi, senza premi e senza anticipazioni.

**Problema trovato e risolto**: nei quadri a pixel (quelli che si vedono se le illustrazioni sono spente o non arrivano) le persone mancavano dalla 0.44.0. Ora ci sono, anche in stile anime, e la prova lo controlla.

**File**: `src/data/aperture.js`, `src/data/camei.js` (nuovi), `src/quadri.js`, `src/data/storie.js`, `src/main.js`.

**Prove**: `test/aperture.cjs` (tutte le figure di tutti i quadri nei due orientamenti, ogni rimando raggiunto a piedi, avvio vero dal titolo).

**Salvataggi**: nessun dato nuovo.
