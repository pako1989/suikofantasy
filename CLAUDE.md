# Suikofantasy: guida per chi ci lavora

JRPG in italiano che gira nel browser, pensato prima di tutto per il telefono. Questo file non contiene spoiler: deve restare così.

## Regole

- Partire sempre da `main` aggiornato (0.22.27 o successiva).
- Una pull request verso `main` per ogni versione, dopo aver eseguito le prove.
- Con l'autore si parla in italiano e **senza spoiler**: le idee di trama si descrivono in modo generico. Vale anche per pull request, commit e questo file.
- Ritratti anime: se non si possono generare, si dà un prompt per ogni volto; le immagini le manda l'autore.
- A ogni uscita aggiornare la versione in `src/version.js`, `package.json` e `sw.js`.
- `src/data/ritratti.js` lo scrive `tools/ritratti.py`: non modificarlo a mano.
- Le storie aperte a tutti dal titolo non devono anticipare la trama principale.

## Avvio e prove

Nessuna compilazione: moduli ES serviti così come sono.

```
python3 -m http.server 8123     # poi http://localhost:8123
node test/<nome>.cjs            # con il server acceso; serve Playwright
node test/partita.cjs 0         # anche 1 e 2: la storia principale con scelte diverse
node test/zaira.cjs vere        # «vere» combatte davvero; anche capitana, nord, primo, rotta
```

- `http://localhost:8123/#prova` non apre il titolo ed espone `window.G` (`g, S, auto, ui, MAPS, STORY, ...`). In questa modalità **non si disegna il mondo**: per le schermate va fatto partire il ciclo di `frame` di `src/main.js`.
- `window.ok` segnala che il gioco è pronto. Le prove usano uno schermo di 412×860.
- `test/mira.js` dice se il pulsante Azione raggiunge davvero una cosa o una persona.
- Leggere anche il testo stampato dalle prove, non solo il codice d'uscita.

## Struttura

| Dove | Che cosa |
|---|---|
| `index.html`, `css/stile.css`, `sw.js` | pagina, stile, uso senza rete |
| `src/main.js`, `state.js`, `world.js`, `scene.js` | ciclo di gioco, stato e salvataggi, esplorazione, mappe disegnate |
| `src/battle-core.js`, `battle.js`, `coreo*.js` | regole degli scontri, regia, animazioni |
| `src/duel.js`, `ronda.js`, `cura.js`, `corredo.js` | duelli e battaglie campali, guardie, cura rapida, equipaggiamento consigliato |
| `src/ui.js`, `menu.js`, `diario.js`, `quaderno.js`, `salvataggi.js` | interfaccia |
| `src/gl.js`, `src/tre/`, `src/art/` | grafica 2D (WebGL2), 3D (three.js), disegni e ritratti classici |
| `src/data/story.js`, `story2`-`story5` | storia principale, capitoli 1-5 |
| `src/data/story6`-`story10`, `scene6`-`scene10` | La Capitana, Il colpo di Zaira, L'ultimo treno per il Nord, Il primo rintocco, Rotta Malanotte |
| `src/data/expansion.js`, `story_brando.js`, `story11.js`, `story12.js` | Il Crepuscolo delle Corone, Il giuramento spezzato, Il Retaggio dei Cento, L'Ombra delle Aquile |
| `src/data/storie.js` | elenco, sblocco, avvio e chiusura delle storie a parte |
| `src/data/` (il resto) | personaggi, mappe, aspetti, musiche, diario, finali |
| `ritratti/`, `quadri/`, `audio/` | immagini e musica |
| `test/`, `tools/` | prove automatiche, strumenti |

Residui che il gioco non usa: `src/App.tsx`, `src/main.tsx`, `src/index.css`, `src/data/spinoff.js`, `vite.config.ts`, `tsconfig.json`, `.aistudio/`, `dist/` (vecchia compilazione) e le dipendenze di `package.json`. Prima di toglierli, verificare come viene pubblicato il sito.

## Come si scrive una storia

- Battute: `chi umore| testo`; senza nome è il narratore. Umori: `n` neutro, `f` felice, `r` ride, `a` arrabbiato, `t` triste, `s` sorpreso, `d` deciso, `c` occhi chiusi, `g` ghigno.
- Regia: righe `@comando dati ; comando dati` (elenco in `REGIA`, `src/data/story.js`).
- `stage.prop(id)` cerca per **id**, non per tipo di oggetto. Un oggetto senza `id` non si trova e la sua azione non compare, senza alcun errore.
- Alla fine servono `chiudi('<id>')`, `C.save()` e `C.theEnd()`.
- Una storia nuova va aggiunta a `STORIE` e deve avere una prova come `test/zaira.cjs`: dall'inizio alla fine, con scelte diverse e scontri veri.
- Riferimento per qualità di scrittura e regia: le storie 6-10 (circa 6000-8000 parole ciascuna).

## Ritratti anime

PNG trasparenti **720×840**, nome `<id>.png` e `<id>_<umore>.png` (`sorriso`, `triste`, `sorpreso`, `arrabbiato`, `chiusi`), poi `python3 tools/ritratti.py <cartella>`, che li salva a 600×700. Stile: busto di tre quarti rivolto a destra, linee pulite, ombre nette. Se un ritratto manca, il gioco usa da solo quello classico.

## Risultati dell'analisi (0.22.27, 26 dicembre 2026)

Prove: 28 esecuzioni, tutte passate. Nessuna copre le quattro storie deboli, giocate a parte con uno script.

| Gravità | Storia | Problema | Stato |
|---|---|---|---|
| Bloccante | Il giuramento spezzato | L'azione alla fucina non compare e l'uscita resta chiusa: gli oggetti `cassa`, `fucina`, `cristallino` non hanno `id` | confermato |
| Bloccante | Il Retaggio dei Cento | Dopo il primo scontro la stele non risponde: non ha `id` | confermato |
| Bloccante | Il Crepuscolo delle Corone | Si comincia al livello 1 e lo scontro finale è fuori portata: 0 vittorie su 60 simulazioni a ogni difficoltà, ancora 0 su 60 al livello 2 a difficoltà normale | confermato col pilota automatico |
| Alta | Il Crepuscolo delle Corone | Manca `chiudi('expansion')`: mai segnata come completata | confermato |
| Alta | L'Ombra delle Aquile | Aperta a tutti, ma anticipa la trama principale; in misura minore anche Il Retaggio dei Cento | confermato |
| Media | Il giuramento spezzato | Contraddice il capitolo 1 su più punti | confermato |
| Media | L'Ombra delle Aquile | Contraddice il capitolo 1; dal forte si esce nel bosco della storia principale | contraddizione confermata; uscita letta nel codice |
| Bassa | Il Crepuscolo delle Corone | Mancano i ritratti anime di Aethel, Vespera, Caspian (compaiono quelli classici); la scelta iniziale non cambia nulla | confermato |
| Bassa | Il giuramento spezzato | Il forte non cambia nome: il controllo avviene al caricamento | confermato |
| Bassa | Il Retaggio dei Cento | La descrizione cita Brando, ma nel gruppo c'è Zaira; braciere e punto di riposo sono sulla stessa casella e il riposo non si raggiunge | confermato |
| Bassa | tutte e quattro | Sono in cima ad «Altre storie», prima di quelle curate | confermato |

Le due storie bloccate e L'Ombra delle Aquile hanno circa 200-400 parole ciascuna.

Da controllare ancora: prova a mano su un telefono vero (fluidità, tocco), modalità anime per tutte le figure, ritmo degli scontri giocati da una persona, lettura completa di `scene*.js` e dei file grafici.
