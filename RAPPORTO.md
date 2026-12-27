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
