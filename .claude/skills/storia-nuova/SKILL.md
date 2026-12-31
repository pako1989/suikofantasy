---
name: storia-nuova
description: >
  Come si progetta, si scrive e si collega una storia di Suikofantasy: battute, regia, mappe, volti, scontri, finali,
  apertura, file da toccare. Da usare per una storia nuova, un capitolo, un incarico o una scena da riscrivere.
  Non serve per l'equilibrio degli scontri (`rpg`) o per le prove (`prove-gioco`).
---

# Una storia nuova

Con l'autore si parla **senza spoiler**, anche in pull request, commit e documenti. Le storie aperte dal titolo non anticipano la trama principale.

## Prima di scrivere

- **Prima si riusa**: guardare gli schermi di gioco che ci sono già (tabella di `CLAUDE.md`) e prendere quello che sta bene con quello che si racconta, con schemi nuovi. Un modo di giocare nuovo si fa solo quando serve davvero alla storia; va bene anche una storia di sole scene e scontri.
- **Un'atmosfera a turno**: malinconica, mistero, avventura, guerra e famiglia, allegra. Guardare le ultime uscite e cambiare.
- Tre finali decisi dalle scelte, nessun punteggio mostrato. Meglio se perdere non ferma la storia.
- Almeno un colpo di scena preparato: gli indizi si devono poter ritrovare rileggendo.
- Riferimento: storie 6-10, circa 6000-8000 parole. Meglio più corta che allungata.

## Scrivere

- `chi umore| testo`; senza nome è il narratore. Umori e comandi di regia sono in `CLAUDE.md` e in `REGIA` (`src/data/story.js`).
- Ogni persona parla a modo suo: si deve riconoscere anche senza il nome.
- Concreto prima che solenne: un oggetto, un gesto, un'abitudine. L'emozione si vede, non si spiega.
- Battute brevi, adatte a un telefono. Comicità e tristezza possono stare nella stessa scena.
- Italiano curato: accenti, apostrofi, niente trattini lunghi, niente frasi fatte. `*parola*` è corsivo solo nei dialoghi.
- Le battute esistenti si cambiano solo se non si capisce chi parla, che cosa succede o perché. Trama e finali restano uguali; niente spiegoni: si scrive per un adulto.

## File, con N come numero

1. `src/data/storyN.js`, `sceneN.js`, `charsN.js`, `looksN.js`, `mapsN.js`; se servono `src/art/propsN.js`, `src/coreoN.js`.
2. Import in `src/main.js`, voce in `STORIE` (`src/data/storie.js`), pagina in `src/quaderno.js`, una riga per ogni persona in `src/data/chi.js` (prova `test/chi.cjs`).
3. Guida: voci in `GUIDE` (`src/data/guida2.js`), salvo dove cercare è il gioco.
4. Apertura (`a_<id>` in `RACCONTI`), in stile anime: non si mostra all'autore e non gli si chiede di farla.
5. Prova `test/<id>.cjs`, dall'inizio alla fine, scelte diverse e scontri veri; voce in `PROVE` di `test/guida2.cjs`; schermi nuovi in `test/schermate.cjs`.
6. Racconto di ogni finale e indizi in `src/data/epiloghi.js` (`EPILOGHI`, `INDIZI`): l'indizio non svela niente.
7. Riga nella tabella di `CLAUDE.md`, voce in `src/data/novita.js`.

Alla fine servono `chiudi('<id>', finale)`, `C.save()` e `C.theEnd()`.

## Errori già fatti

- Un oggetto senza `id` non si trova, e la sua azione non compare, senza alcun errore.
- Gli id di `LOOKS` e `STORY.names` sono unici in tutto il gioco: cercarli prima di sceglierli.
- Le porte vogliono `y` intera. I cartelli vogliono il testo in `src/data/cartelli.js`.
- Ogni personaggio e ogni combo vogliono la loro coreografia (`RIS`, `COMBO`).
- Nomi di arredi composti a pezzi non si ritrovano: `test/orfani.cjs` fallisce.
- Un nemico `big` ne copre un altro: metterglielo davanti.

## Volti e capi

- Persona nuova, aspetto nuovo: varietà di volti, abiti e accessori. Espressioni solo dove si usano. Se serve un volto, un prompt per ciascuno all'autore, con sfondo verde uniforme e senza spoiler.
- Ogni capo va misurato con `node tools/misure2.cjs <id>`. Bersagli nella skill `rpg`.
- Campo largo e regole speciali solo dove la storia lo giustifica.
