# Suikofantasy: guida per chi ci lavora

JRPG in italiano che gira nel browser, pensato prima di tutto per il telefono. Questo file non contiene spoiler: deve restare così.

## Regole

- Partire sempre da `main` aggiornato (0.22.27 o successiva).
- Una pull request verso `main` per ogni versione, dopo aver eseguito le prove.
- Le pull request le unisce Claude su `main` quando tutte le prove passano (autorizzato dall'autore il 26 dicembre 2026). Se una prova fallisce, non si unisce. Dopo ogni unione, un breve riassunto in chat.
- Con l'autore si parla in italiano e **senza spoiler**: le idee di trama si descrivono in modo generico. Vale anche per pull request, commit e questo file.
- Ritratti anime: se non si possono generare, si dà un prompt per ogni volto; le immagini le manda l'autore.
- A ogni uscita aggiornare la versione in `src/version.js`, `package.json` e `sw.js`.
- `src/data/ritratti.js` lo scrive `tools/ritratti.py`: non modificarlo a mano.
- Le storie aperte a tutti dal titolo non devono anticipare la trama principale.

Le prossime cose da fare sono in `ROADMAP.md`.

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
| `src/data/case.js` | case visitabili della storia principale (prova: `test/case.cjs`) |
| `src/data/case2.js` | case visitabili di Portoventa, Vostrad e Altariva (prova: `test/case2.cjs`). Per aggiungerne una: voce in `CASE2`, mappa, `GENTE`, `VESTE`, e la voce in `DOVE` di `diario.js` |
| `src/data/bestiario.js` | bestiario del Diario (prova: `test/bestiario.cjs`). Un nemico nuovo della storia principale va aggiunto qui, altrimenti la prova fallisce |
| `src/data/passanti.js` | gente di città con figura, nome e volto propri (prova: `test/passanti.cjs`). Le figure degli abitanti di Ponteluce valgono solo per loro: per una persona nuova, aspetto nuovo |
| `src/data/libri.js`, `src/libro.js` | libri illustrati e lettore a tutto schermo (prova: `test/libri.cjs`). Per aggiungerne uno: voce in `LIBRI`, con i disegni in SVG a due inchiostri |
| `src/data/impronte.js` | quello che si era scelto nella partita precedente, nella Nuova partita + (prova: `test/impronte.cjs`) |
| `src/data/occhi.js`, `src/occhi.js` | momenti della storia principale rivissuti da un altro personaggio, dal falò o dal Diario (prova: `test/occhi.cjs`). Per aggiungerne uno: voce in `OCCHI` con condizione, mappa (una copia senza uscite), gente, posti e fine (`return 'fine'`) |
| `src/data/memorie.js`, `src/voci.js` | compagni che ricordano: conversazioni al falò che cambiano secondo una scelta (`M()`) e frasi dette camminando (`VOCI`), prova `test/tracce.cjs` |
| `src/data/tracce.js` | chi è stato aiutato negli incarichi ritorna più avanti (`TRACCE`, stessa prova): un incarico nuovo vuole almeno una traccia, altrimenti la prova fallisce |
| `src/data/incarichi.js` | incarichi facoltativi della storia principale (prova: `test/incarichi.cjs`). Per aggiungerne uno: voce in `INCARICHI`, chi lo affida, inneschi |
| `src/data/incarichi2.js`, `src/art/propsI.js` | incarichi dei capitoli 4 e 5 e i loro arredi (stessa prova) |
| `src/data/story6`-`story10`, `scene6`-`scene10` | La Capitana, Il colpo di Zaira, L'ultimo treno per il Nord, Il primo rintocco, Rotta Malanotte |
| `src/data/story13.js`, `scene13.js`, `chars13.js`, `looks13.js`, `maps13.js` | Il Crepuscolo delle Corone |
| `src/data/story14.js`, `scene14.js`, `chars14.js`, `looks14.js`, `maps14.js` | Sette giorni a Borgo Sale (id `borgo`, prova `test/borgo.cjs`) |
| `src/data/story15.js`, `scene15.js`, `chars15.js`, `looks15.js`, `maps15.js` | Il torneo delle lame spuntate (id `torneo`, prova `test/torneo.cjs`) |
| `src/data/story16.js`, `scene16.js`, `chars16.js`, `looks16.js`, `maps16.js`, `src/art/props16.js` | Il mostro di Nives (id `mostro`, prova `test/mostro.cjs`) |
| `src/data/story17.js`, `scene17.js`, `chars17.js`, `looks17.js`, `maps17.js`, `src/art/props17.js` | La banda dei fantasmi (id `fantasmi`, prova `test/fantasmi.cjs`). A casi: per aggiungerne uno, voce in `CASI`, scena e inneschi |
| `src/data/story18.js`, `scene18.js`, `chars18.js`, `looks18.js`, `maps18.js`, `src/art/props18.js`, `src/coreo18.js` | Ladri di ricordi (id `ricordi`, prova `test/ricordi.cjs`). Per ogni sogno: tracce (`TRACCE`), serratura (`SERRE`), sonno di chi dorme |
| `src/data/story19.js`, `scene19.js`, `chars19.js`, `looks19.js`, `maps19.js`, `src/art/props19.js` | Il mondo dopo, capitolo 1: il seguito della storia principale (id `dopo1`, prova `test/dopo.cjs`). Contiene la fine del gioco |
| `src/data/story20.js`, `scene20.js`, `chars20.js`, `looks20.js`, `maps20.js`, `src/art/props20.js`, `src/coreo20.js` | Il mondo dopo, capitolo 2 (id `dopo2`, prova `test/dopo2.cjs`). Due gruppi: quello che non si guida resta in `S.flags.altri` |
| `src/scheda.js` | la scheda di chi combatte: tenendo premuto, dal volto nell'ordine dei turni o col tasto I (prova `test/scheda.cjs`) |
| `src/rete.js` | gioco senza rete e scarico completo (prova: `test/rete.cjs`) |
| `src/data/story21.js`, `scene21.js`, `chars21.js`, `looks21.js`, `maps21.js`, `src/art/props21.js`, `src/coreo21.js` | Consegnare a mezzanotte (id `giallo`, prova `test/giallo.cjs`, anche `vere 0/1/2`). Per una deposizione: voce in `DEP` (`frasi`, `falsa`, `serve`); per una prova: voce in `PROVE` |
| `src/data/story22.js`, `scene22.js`, `chars22.js`, `looks22.js`, `maps22.js`, `src/art/props22.js`, `src/coreo22.js` | Il mondo dopo, capitolo 3 (id `dopo3`, prova `test/dopo3.cjs`, anche `vere 0/1/2`). Si entra nei ricordi di qualcuno: chi non si guida resta in `S.flags.altri` |
| `src/data/story23.js`, `scene23.js`, `chars23.js`, `looks23.js`, `maps23.js`, `src/art/props23.js`, `src/coreo23.js` | Il mondo dopo, capitolo 4 (id `dopo4`, prova `test/dopo4.cjs`, anche `vere 0/1/2`). Stanze a coppie (`COPPIA` in `maps23.js`): stesse misure, ostacoli diversi, stesso punto. Per un indizio: voce in `INDIZI` e `NOTA`, oggetto con quell'`id` nelle due mappe |
| `src/data/story24.js`, `scene24.js`, `chars24.js`, `looks24.js`, `maps24.js`, `src/art/props24.js`, `src/coreo24.js` | Il mondo dopo, capitolo 5, che chiude il seguito (id `dopo5`, prova `test/dopo5.cjs`, anche `vere 0/1/2`). Sei posti (`POSTI` in `maps24.js`) e sei popoli (`POPOLI`, `GIUSTO` in `story24.js`): chi va dove resta in `S.flags.lottiAp`, e `veste()` rimette le case |
| `src/data/story25.js`, `scene25.js`, `chars25.js`, `looks25.js`, `maps25.js`, `src/art/props25.js`, `src/coreo25.js` | Posta d'inverno (id `posta`, prova `test/posta.cjs`, anche `vere 0/1/2` e poi il giro 0/1/2). Un viaggio a tappe: `TAPPE`, `STRADE` e `giro()` in `story25.js` |
| `src/viaggio.js` | la carta del viaggio: tappe, strade, luce e calore. Nelle prove decide `auto.viaggio` |
| `src/data/incarichi3.js`, `src/melodia.js` | incarico del capitolo 2 a Portoventa e schermo dell'ascolto (prove `test/incarichi.cjs`, `test/melodia.cjs`) |
| `src/data/incarichi4.js`, `src/pesa.js` | secondo incarico del capitolo 1 e schermo della bilancia (prove `test/incarichi.cjs`, `test/pesa.cjs`) |
| `src/guida.js`, `src/data/guida.js` | la guida: toccando l'obiettivo (tasto V) delle luci mostrano la strada (prova `test/guida.cjs`; che porti nel posto giusto lo controlla `test/partita.cjs`). Un obiettivo nuovo della storia principale va aggiunto a `GUIDA` o a `LIBERI`, altrimenti la prova fallisce |
| `src/data/guida2.js` | la guida nelle storie a parte: voce in `GUIDE` (inizio dell'obiettivo e meta), passaggi in `PASSI2`. Senza voce la guida non compare: indagini e cose da cercare restano così (prova `test/guida2.cjs`, che rigioca le storie e controlla che l'obiettivo si compia proprio lì) |
| `src/data/incarichi6.js`, `src/stelle.js` | terzo incarico del capitolo 3 e schermo dei disegni in un tratto solo (prove `test/incarichi.cjs`, `test/stelle.cjs`) |
| `src/data/incarichi7.js`, `src/specchi.js` | terzo incarico del capitolo 4 e schermo degli specchi (prove `test/incarichi.cjs`, `test/specchi.cjs`) |
| `src/data/incarichi8.js`, `src/barche.js` | terzo incarico del capitolo 2 e schermo delle barche incastrate (prove `test/incarichi.cjs`, `test/barche.cjs`) |
| `src/data/incarichi5.js`, `src/disegno.js` | secondo incarico del capitolo 5 e schermo del disegno che perde i pezzi (prove `test/incarichi.cjs`, `test/disegno.cjs`) |
| `src/data/story26.js`, `scene26.js`, `chars26.js`, `looks26.js`, `maps26.js`, `src/art/props26.js`, `src/coreo26.js` | La regina ha tre battute (id `recita`, prova `test/recita.cjs`, anche `vere 0/1/2` e poi il giro 0/1/2). Una recita in tre atti: battute da improvvisare (`improvvisa()`), macchine (`MACCHINE`) e indizi (`INDIZI`) che costano un minuto d'intervallo |
| `src/data/story27.js`, `scene27.js`, `chars27.js`, `looks27.js`, `maps27.js`, `src/art/props27.js`, `src/coreo27.js` | Un coperto in più (id `coperto`, prova `test/coperto.cjs`, anche `vere 0/1/2` e poi il giro 0/1/2). Quattro giorni e quattro notti: clienti e piatti in `CLIENTI`, registro in `PAGINE` e `GENTE27` (`story27.js`). Le creature che parlano lo fanno come narratore, tra virgolette |
| `src/data/story28.js`, `scene28.js`, `chars28.js`, `looks28.js`, `maps28.js`, `src/art/props28.js`, `src/coreo28.js` | La testimone non ricorda niente (id `testimone`, prova `test/testimone.cjs`, anche `vere 0/1/2` e poi il giro 0/1/2). Una notte giocata all'indietro: sei cose (`COSE28`), otto posti (`POSTI28`) e come stanno a ogni ora (`STATI`); la fine di un'ora è l'inizio di quella dopo |
| `src/data/story29.js`, `scene29.js`, `chars29.js`, `looks29.js`, `maps29.js`, `src/art/props29.js`, `src/coreo29.js` | La carovana (id `carovana`, prova `test/carovana.cjs`, anche `vere 0/1/2` e poi il giro 0/1/2). Acqua, posti e passeggeri in `GENTE29` e `parti()` (`story29.js`). Le mappe che finiscono in `ACv` si ridisegnano secondo `S.flags.acquaCv` |
| `src/carico.js` | la schermata del carico: `carico({ titolo, posti, otri, max, base, gente, arrivo, dopo })` restituisce chi parte o `null` se si torna indietro. Nelle prove decide `auto.carico` |
| `src/mani.js` | il riquadro di che cosa si ha in mano: `regge(testo)`, senza testo sparisce |
| `src/cucina.js` | i fornelli: `cucina({ titolo, dice, ho, voglio, suo })` restituisce `{ voto: 0-2, suo }`; `ricetta(q)` trova le soluzioni. Nelle prove decide `auto.cucina`. Per un piatto nuovo: controllare che la soluzione esatta esista e che senza `suo` non si arrivi |
| `src/platea.js` | il pubblico della recita: tre gusti da 0 a `PIENO`, sempre in vista mentre si è in scena |
| `src/abiti.js` | abiti: la stessa persona vestita in un altro modo, in figura e ritratto, senza cambiare id, tecniche e legami. Una storia aggiunge la sua regola a `REGOLE` |
| `src/data/storie.js` | elenco, sblocco, avvio e chiusura delle storie a parte |
| `src/data/` (il resto) | personaggi, mappe, aspetti, musiche, diario, finali |
| `ritratti/`, `quadri/`, `audio/` | immagini e musica |
| `test/`, `tools/` | prove automatiche, strumenti |

Il gioco non usa `src/App.tsx`, `src/main.tsx`, `src/index.css`, `vite.config.ts`, `tsconfig.json`, `.aistudio/`, `metadata.json`, `.env.example`, `dist/` e le dipendenze di `package.json`, ma servono a Google AI Studio, da cui l'autore ha caricato modifiche: **non toglierli** senza chiederglielo.

## Come si scrive una storia

- Battute: `chi umore| testo`; senza nome è il narratore. Umori: `n` neutro, `f` felice, `r` ride, `a` arrabbiato, `t` triste, `s` sorpreso, `d` deciso, `c` occhi chiusi, `g` ghigno.
- Regia: righe `@comando dati ; comando dati` (elenco in `REGIA`, `src/data/story.js`).
- `stage.prop(id)` cerca per **id**, non per tipo di oggetto. Un oggetto senza `id` non si trova e la sua azione non compare, senza alcun errore.
- Alla fine servono `chiudi('<id>', finale)`, `C.save()` e `C.theEnd()`.
- Una storia nuova va aggiunta a `STORIE` e deve avere una prova come `test/zaira.cjs`: dall'inizio alla fine, con scelte diverse e scontri veri.
- Riferimento per qualità di scrittura e regia: le storie 6-10 (circa 6000-8000 parole ciascuna).

## Ritratti anime

PNG trasparenti **720×840**, nome `<id>.png` e `<id>_<umore>.png` (`sorriso`, `triste`, `sorpreso`, `arrabbiato`, `chiusi`), poi `python3 tools/ritratti.py <cartella>`, che li salva a 600×700. Stile: busto di tre quarti rivolto a destra, linee pulite, ombre nette. Se un ritratto manca, il gioco usa da solo quello classico.

## Risultati dell'analisi (26 dicembre 2026)

Trovati nella 0.22.27 e corretti nella 0.22.28:

- Il giuramento spezzato e Il Retaggio dei Cento non si potevano finire (oggetti senza `id`).
- Il Crepuscolo delle Corone: scontro finale fuori portata al livello 1 (ora si parte dall'8) e storia mai segnata come completata.
- Livello di partenza portato a 7 anche in Il Retaggio dei Cento e L'Ombra delle Aquile, che usano lo stesso scontro.
- «Altre storie»: prima quelle curate; L'Ombra delle Aquile è `nascosta`, salvo per chi l'ha già cominciata, perché anticipa la trama principale.
- Il forte cambia nome solo durante Il giuramento spezzato; nel Retaggio il punto di riposo si raggiunge e la descrizione cita il gruppo giusto.
- Ritratti anime attivi da subito; chi aveva opzioni salvate ci passa una volta sola (`opts.anime`), poi vale la sua scelta.
- Nella 0.22.29: ritratti anime di Aethel, Vespera (con le espressioni) e Caspian (solo volto base), composti da parti di ritratti già presenti.
- Nuova prova `test/brevi.cjs` per le storie brevi (ora tre).

- Nella 0.22.30: opzione «Vicina» per la visuale delle battaglie in verticale (`opts.vicina`, spenta all'inizio), con il pulsante +/− nello scontro e il trascinamento per guardare intorno.
- Nella 0.23.0: Il Crepuscolo delle Corone riscritto da zero (id `corone`; il vecchio `expansion` non c'è più, e i suoi salvataggi non compaiono). Ambientato in un impero diverso da quello della trama principale. Prova: `test/corone.cjs`, anche con `vere`. Otto ritratti nuovi, solo volto base.
- Nella 0.25.0: Sette giorni a Borgo Sale prende il posto de Il giuramento spezzato, eliminato (i suoi salvataggi non compaiono più). Otto ritratti nuovi, solo volto base.
- Nella 0.26.0: Il torneo delle lame spuntate prende il posto de Il Retaggio dei Cento, eliminato (i suoi salvataggi non compaiono più). Quattordici ritratti nuovi, solo volto base.
- Nella 0.27.0: Il mostro di Nives prende il posto de L'Ombra delle Aquile, eliminata: non restano storie che anticipano la trama principale. `test/brevi.cjs` è diventata `test/altre.cjs` (menu «Altre storie» e opzione dei ritratti).
- Nella 0.28.0: La banda dei fantasmi, storia nuova a casi, con indizi, bacheca e registro di cassa nel Quaderno.
- Nella 0.29.0: pulsante «Auto» negli scontri (`opts.auto`; non usa oggetti, si ferma se qualcuno è in pericolo, contro i capi parte spento), corone in più per i meriti (`meriti()` in `battle-core.js`), capi dei capitoli 4 e 5 più brevi e più pericolosi. Misure con `node tools/misure.cjs [0|1|2]`, prova `test/auto.cjs`.
- Nella 0.30.0: tre incarichi facoltativi (`S.flags['i_<id>']`: 1 accettato, 2 concluso), elenco nella scheda Storia del Diario, richiamo «!» sopra persone e oggetti con `segno`. Un ritratto nuovo.
- Nella 0.31.0: scheda Bestiario (`S.bestie`: nemici battuti, contati solo nella storia principale; passa alla Nuova partita +) e avviso «Nel Diario: …» per le voci nuove sul mondo.
- Nella 0.32.0: la difficoltà cresce con il livello del gruppo (`DIFF` e `salita()` in `state.js`; `forza` dei nemici in `battle-core.js`). Nelle storie a parte Normale non cambia e Difficile sale poco; `clemente` addolcisce un singolo scontro a Difficile. Misure per difficoltà: `node tools/misure.cjs 0 1,2`. Prova `test/difficolta.cjs`. Indicazione dell'autore: capi anche lunghi ma impegnativi, Difficile più duro anche negli scontri comuni.
- Nella 0.33.0: scontri con un obiettivo. In `FIGHTS` si aggiunge `meta: { k: 'resisti' | 'proteggi' | 'ferma', titolo, spiega, ... }` (regole in `battle-core.js`, riquadro `#meta` in `battle.js`; esempi `allenaR`, `allenaP`, `allenaF` in `chars2.js`); `cresce: 1` porta i nemici al livello del gruppo. Un nemico può avere un quarto dato con le sue differenze, per esempio `scappa: 1`. Prova `test/obiettivi.cjs`.
- Nella 0.34.0: la pesca (`src/data/pesca.js` luoghi e prede, `src/pesca.js` schermo e regole, `S.pesci` misure migliori, che passano alla Nuova partita +). Le prede si pagano solo la prima volta. Nelle prove `auto.pesca` decide l'esito. Prova `test/pesca.cjs`.
- Nella 0.35.0: obiettivi anche in `rondaE`, `lupiY` e `soffittaR`. `meta.perso` è il messaggio di chi fallisce con il gruppo ancora in piedi.
- Nella 0.36.0: particolari a terra (`src/art/particolari.js`: erba, fiori, sassi, muschio, pozzanghere, crepe, foglie). Si dipingono dentro il terreno quando la mappa si prepara, quindi non pesano mentre si gioca e non bloccano il passo; valgono in 2D, in 3D, nelle arene e nella mappa del Diario. Per aggiungerne uno: disegno in `DISEGNI`, frequenza in `DOVE`. Arredi e luci in più ad Altariva, Vostrad, Portoventa e alla Rocca.
- Nella 0.37.0: Ladri di ricordi, storia nuova. Mappe e arene fluttuanti: con `fuori: 'mare'` o `'nuvole'` anche le caselle vuote (spazio) dentro la mappa mostrano mare o nuvole. Cappello `corona` per gli aspetti. Nove ritratti nuovi, tre con le espressioni.
- Nella 0.38.0: sei case visitabili (due a Portoventa, due a Vostrad, due ad Altariva) e un quarto incarico. Otto ritratti nuovi, solo volto base. Gli identificativi di `LOOKS` e `STORY.names` sono unici per tutto il gioco: prima di sceglierne uno, cercarlo.
- Nella 0.39.0: cinque libri illustrati (`S.libri`: letti, passano alla Nuova partita +), quattro nelle case e uno allo scaffale della Rocca, che raccoglie anche quelli dei luoghi non più raggiungibili (`perso`). Si rileggono dalla scheda Lettere.
- Nella 0.40.0: tolti i resti delle storie eliminate (due mappe, `spinoff.js`, nomi, aspetti e uno scontro). Messi in gioco quattro oggetti e un nemico già scritti ma mai raggiungibili (Il primo rintocco, Il Crepuscolo delle Corone, Sette giorni a Borgo Sale). Nuova prova `test/orfani.cjs`: segnala mappe, nemici, scontri, oggetti, abilità, aspetti, arredi e file che nessuno usa.
- Nella 0.41.0: tredici persone della storia principale che usavano figura e volto di un abitante di Ponteluce (segnalato dall'autore) ora sono distinte, con battute invariate. Tredici ritratti nuovi, solo volto base; rifatto quello di `bortolo`. Indicazione dell'autore: espressioni dei ritratti solo dove servono.
- Nella 0.42.0: 66 espressioni per 17 ritratti di chi parla di più (`latta`, `bruna`, `nilde`, `tore`, `arenP`, `ilariaB`, `tribuno`, `osvaldo`, `caspian`, `ademaro`, `dodo`, `quirino`, `marisol`, `zoppi`, `bimba`, `holt`, `sergente`), solo per gli umori che usano davvero nei testi. Gli altri restano con il volto base, per scelta dell'autore.
- Nella 0.43.0: tre incarichi facoltativi, due nel capitolo 4 e uno nel 5 (`gregge`, `atto`, `piatto`). In `meta` con `k: 'proteggi'` si può proteggere una creatura con `spr`. Un ritratto nuovo (`remigioB`). Corretto: nel capitolo 5 alla Rocca restava una persona che la storia dà per assente.
- Nella 0.44.0: Il mondo dopo, seguito della storia principale scelto dall'autore, a capitoli (uno per versione, ognuno giocabile da solo). Si apre dopo un finale in cui il tempo va avanti e ne tiene conto (`S.flags.mondo`; a fine capitolo `visti().seguito` ricorda le scelte per i capitoli successivi). Indicazioni dell'autore: ogni capitolo con qualche novità nella struttura, colpi di scena, finali in sospeso, varietà di volti, abiti e accessori. Quattro volti nuovi e quattro protagonisti con abiti nuovi ed espressioni (`arenA1`, `nivesA1`, `brandoA1`, `ioneA1`). L'autore può generare altri ritratti: basta dargli i prompt.
- Nella 0.44.0, anche: il foglio delle immagini (`Atlas` in `src/art/pixel.js`, 4096 righe al massimo) era pieno e le figure anime tornavano classiche. Ora all'avvio ci vanno solo creature e arredi; le figure delle persone, classiche o anime, si disegnano quando compaiono (`g.figure` in `main.js`). `test/figure.cjs` avvisa se la parte fissa supera i tre quarti. Le porte (`doors`) vogliono `y` intera.
- Nella 0.44.0, anche: l'incarico `gregge` è più abbordabile a Difficile (vinto dal 17% al 28% circa al livello 20).
- Nella 0.45.0: Il mondo dopo, capitolo 2. Due gruppi da scambiare, ognuno su una mappa, e cose che passano da uno all'altro (`COSE` e `NOMI` in `story20.js`, scambio in `scene20.js`). Cinque ritratti mandati dall'autore; altri cinque sono pronti per i prossimi capitoli. Le scelte si ricordano in `visti().seguito.c2`.
- Nella 0.45.0, anche: `*parola*` nelle battute si mostra in corsivo (prima si vedevano gli asterischi). Vale solo per i dialoghi, non per menu e scelte.
- Nella 0.45.1: il gioco senza rete. `sw.js` tiene due copie: `suikofantasy-<versione>` per il codice (prima la rete) e `suikofantasy-media` per ritratti, quadri e musiche (prima la copia, resta fra le versioni). `src/rete.js` salva i file della pagina e scarica tutto dalle Opzioni. Un modulo nuovo caricato con `import()` va aggiunto a `pagina()`. Prova `test/rete.cjs`, che accende da sola il suo server.
- Nella 0.46.0: Consegnare a mezzanotte, storia nuova a indagine: prove, deposizioni da smontare, accusa che può essere sbagliata, tre finali. Quattro ritratti dell'autore; `maestroGi` usa quello classico (prompt già dato all'autore).
- Nella 0.46.0, anche: l'elemento `luce` mancava in `ELEM`, e l'elenco Arti di quattro personaggi delle storie a parte non si apriva. Nuova prova `test/arti.cjs`: elementi, schede di tutti, elenco aperto in uno scontro. Ogni personaggio o combo nuovi vogliono la loro coreografia (`RIS`, `COMBO`).
- Nella 0.47.0: Il mondo dopo, capitolo 3. Le testimonianze di un'udienza si giocano: tre ricordi, ognuno con regole sue, e alla fine si sceglie se mostrarli com'erano (`S.flags.testi`: 1 com'era, 2 abbellita). La scelta si ricorda in `visti().seguito.c3`. Un ritratto dell'autore, due volti nuovi (`arenZ` con le espressioni, `elioUd`). Cappello `tocco`. Nel testo dell'obiettivo `\n` va a capo.
- Nella 0.47.1: rifinitura delle schermate sui telefoni stretti (bottega, fila dei volti, etichette «nuovo», lettore dei libri). Nuova prova `test/schermate.cjs`: 132 schermate su tre misure, cerca testi tagliati, immagini rotte, pulsanti bassi; con `foto <cartella>` le salva. Una schermata nuova va aggiunta lì.
- Nella 0.48.0: Il mondo dopo, capitolo 4. Pulsante «Giù/Su» (`china()` in `scene23.js`, tasto G) che scambia la stanza con la sua gemella nello stesso punto. `W.enter()` senza `quiet` fa partire da solo la scena d'ingresso: nelle prove si aspetta che `W.lock` torni a zero. La scelta si ricorda in `visti().seguito.c4`. Un personaggio dei capitoli precedenti diventa giocabile (tecniche in `chars23.js`). Due volti nuovi con le espressioni.
- Nella 0.49.0: Il mondo dopo, capitolo 5, fine del seguito. Chi gioca riempie la mappa e può cancellare e rifare; il risultato apre o chiude una delle scelte finali. Durante le scene il gruppo è il solo protagonista e gli altri li mette il palco (`scena()` in `scene24.js`); per gli scontri con squadre fisse `squadra()`, poi torna il gruppo scelto dal menu. La scelta finale si ricorda in `visti().seguito.c5`. Nove volti nuovi composti da ritratti già presenti, due con le espressioni.
- Nella 0.49.1: forzieri, oggetti e persone coperti da alberi o case si scoprono quando ci si avvicina (`scoperta()` in `world.js` sceglie `Stage.vicina`; 2D e 3D aprono il varco, lo stesso di chi parla). Prova `test/coperti.cjs`. Nuovo strumento `tools/occhio.cjs`: agganciato a una prova, segnala chi parla da dentro un muro o sopra un altro. Spostate sei persone finite nell'acqua o su altre.
- Nella 0.50.0: Posta d'inverno, storia nuova con la carta del viaggio: quattro giorni, otto ore di luce e dieci di calore; non c'è sconfitta, se il tempo finisce si prosegue e il finale cambia. Undici volti nuovi composti da ritratti già presenti, cinque con le espressioni. In uno scontro con squadra ridotta si usa una voce a parte (`colpoDuePo`). Nelle prove gli oggetti di `stage.props` hanno l'id in `p.o.id`, non in `p.id`.
- Nella 0.50.1: «Altre storie» mostra i finali già visti di ogni storia (`fini` in `STORIE`, tre titoli) o l'impresa di chi ha un finale solo (`impresa`). Alla fine di una storia: `chiudi('<id>', numero del finale)`, e il titolo si prende da `storia('<id>').fini[n]`. Prova: `test/altre.cjs`.
- Nella 0.51.0: avvio dalla copia salvata, senza aspettare la rete (`sw.js`; quanto detto alla 0.45.1 sul codice «prima la rete» non vale più). Il codice di una versione si scarica tutto insieme seguendo gli import: se manca un file non si installa niente. Una versione nuova aspetta e subentra al prossimo avvio (`index.html`) o col pulsante «Aggiorna il gioco» nel titolo (`aggiorna()` in `rete.js`), mai a metà partita. Un modulo con `import()` non va più aggiunto a mano: basta un percorso scritto per esteso fra apici singoli. Prova `test/rete.cjs`.
- Nella 0.52.0: incarico facoltativo `fischio` nel capitolo 2, a Portoventa (`src/data/incarichi3.js`), con un modo di giocare nuovo: l'ascolto (`src/melodia.js`: `melodia(frase, nome, { memoria })`, note da 0 a 4, restituisce gli errori o `null` se si smette; nelle prove decide `auto.melodia`). Prova dei tasti: `test/melodia.cjs`. `Audio.nota()` suona una nota, `Audio.piano(1)` abbassa la musica. Un volto nuovo, solo base.
- Nella 0.52.1: niente più scatti alla prima entrata in una mappa 3D. I programmi grafici si preparano durante il titolo (`prepara()` e `compila()` in `src/tre/motore.js`); un materiale nuovo in `src/tre/` va aggiunto a `campioni()` in `mondo.js`, altrimenti `test/prepara.cjs` fallisce. Se il gioco abbassa da solo la qualità, la misura si ricorda per tre giorni (`opts.regola`). Il controllo degli errori negli shader è attivo solo con `#prova`.
- Nella 0.53.0: La regina ha tre battute, storia nuova: una recita da portare in fondo davanti a tre pubblici con gusti diversi. Nuovo tipo di scontro `meta: { k: 'applauso', titolo, turni, spiega }`: ogni mossa vale applausi, quelle fra le ultime tre del gruppo annoiano («già visto» negli elenchi), e a fine turni si passa comunque; quanto è piaciuto resta in `S.flags.plausi`. Dodici ritratti composti da quelli già presenti (dieci persone, due con un secondo abito), due persone con le espressioni.
- Nella 0.54.0: incarico facoltativo `pesi` nel capitolo 1, a Ponteluce, con un rompicapo nuovo: la bilancia (`src/pesa.js`: `pesa(quanti, titolo, { falso, buone })`, restituisce le pesate o `null` se si smette; nelle prove decide `auto.pesa`). Un volto nuovo, solo base.
- Nella 0.55.0: incarico facoltativo `fogli` nel capitolo 5, con un gioco d'osservazione nuovo (`src/disegno.js`: `manca({ titolo, svg(dopo), domanda, opz, no, si, qui, aiuto })`, la prima risposta è quella giusta; restituisce gli errori o `null` se si smette; nelle prove decide `auto.disegno`). I disegni sono SVG a pastello in `incarichi5.js`. Nessun ritratto nuovo.
- Nella 0.56.0: la guida verso l'obiettivo, solo a richiesta e solo nella storia principale. `GUIDA` dice dove si compie ogni obiettivo, `verso()` sceglie il prossimo passaggio fra le mappe (uscite, porte, `PASSAGGI`, scali della Malanotte), `cammino()` cerca la strada a piedi. Un'azione che cambia mappa senza essere un'uscita o una porta con `to` va in `PASSAGGI`. Dove la scelta è libera la guida non compare. Le storie a parte non ce l'hanno.
- Nella 0.57.0: Un coperto in più, storia nuova con la cucina come modo di giocare: cinque sapori, tre ingredienti al massimo, quattro cotture, due piatti a testa e nessuna sconfitta. Dieci volti nuovi composti da ritratti già presenti, uno con le espressioni. `clemente` va misurato: `vere` gioca una partita sola, per le percentuali serve ripetere lo scontro molte volte.
- Nella 0.58.0: la guida verso l'obiettivo anche nelle storie a parte (quanto detto alla 0.56.0 non vale più): 17 storie, esclusi gli obiettivi in cui cercare è il gioco. Corretto nel capitolo 5 del seguito un obiettivo che non si poteva compiere con una certa persona nel gruppo. Una storia nuova: aggiungere le sue voci a `GUIDE` e la sua prova a `PROVE` in `test/guida2.cjs`.
- Nella 0.58.1: capi delle storie a parte rimisurati, con il gruppo che si ha davvero in quel momento. Bersaglio in automatico: Normale 80-100%, Difficile 40-65%. `lieve` (a ogni difficoltà) e `clemente` (solo Difficile) ora si sommano, e sopra 1 inaspriscono. Strumento: `node tools/misure2.cjs <prova>`, da usare per ogni capo nuovo; 40 partite per misura, quindi con qualche punto di oscillazione.
- Nella 0.59.0: incarico facoltativo `stelle` nel capitolo 3, a Vostrad, con un rompicapo nuovo: il disegno in un tratto solo (`src/stelle.js`: `stelle({ titolo, punti, linee, carta, spenta, fatto, aiuto })`, restituisce quante volte si è ricominciato o `null` se si smette; nelle prove decide `auto.stelle`). Un disegno si può fare solo se i punti con un numero dispari di linee sono due, o nessuno: lo controlla `test/stelle.cjs`. Un volto nuovo, solo base.
- Nella 0.60.0: incarico facoltativo `conta` nel capitolo 4, a Monte Lume, con un rompicapo nuovo: gli specchi (`src/specchi.js`: `specchi({ titolo, righe, da, fatto, oro })`, restituisce quanti specchi si sono girati o `null` se si smette; nelle prove decide `auto.specchi`). Gli schemi sono righe di caratteri, spiegati in cima al file; `soluzione()` dice se si possono risolvere, e `test/specchi.cjs` li prova tutti. Nessun ritratto nuovo.
- Nella 0.61.0: La testimone non ricorda niente, storia nuova che si gioca all'indietro: prima il mattino, poi la notte due ore alla volta, rimettendo ogni cosa dove la si è già vista. In `STATI` due cose non possono stare nello stesso posto alla stessa ora (lo controlla la prova). Nove volti nuovi composti da ritratti già presenti, tre con le espressioni. In uno scontro chi è `big` diventa trasparente se ha un altro nemico dietro: metterglielo davanti.
- Nella 0.62.0: incarico facoltativo `pegni` nel capitolo 2, a Portoventa, con un rompicapo nuovo: le barche incastrate (`src/barche.js`: `barche({ titolo, righe, chi, meta, fuori, case, dice, fatto })`, restituisce le mosse o `null` se si smette; nelle prove decide `auto.barche`). Si trascinano, si toccano o si usano le frecce; `soluzione()` trova la via più corta e fa anche da aiuto; `test/barche.cjs` prova tutti gli schemi. Due volti nuovi, solo base. Nelle prove che trascinano davvero bisogna aspettare che `#carica` sia sparita.
- Nella 0.63.0: sul telefono in verticale la barra del menu sta in basso, con un'icona per voce (`ICONE` in `menu.js`: una voce nuova vuole la sua); in orizzontale resta in alto. Scheda di chi combatte: punto debole, chi può colpirlo, guardia, stati, mosse già viste (`S.mosse`, passa alla Nuova partita +; tutte se la voce del Bestiario è completa). Uno stato nuovo va aggiunto a `STATI` in `src/scheda.js`. `Input.hold` risponde a chi tiene premuto. Prova `test/scheda.cjs`.
- Nella 0.64.0: La carovana, storia nuova con l'acqua contata e tre posti soli. Quindici volti nuovi composti da ritratti già presenti, uno con le espressioni. Tema di terreno `sabbia`. Due regole nuove per tutti gli scontri, per ora usate solo qui: `spinge: n` in una tecnica sposta il bersaglio di n caselle (negativo: lo tira; contro il bordo o qualcun altro fa male a entrambi; i nemici `big` non si muovono) e `marea: { alt, ciclo, ogni }` in uno scontro fa salire e scendere l'acqua sul campo (`nuota: 1` per chi non se ne accorge). Regole in `battle-core.js`, prova in `test/obiettivi.cjs`.
- Nella 0.65.0: cambio di personaggio durante lo scontro (`riserva()`, `puoCambiare()` e `k: 'cambio'` in `battle-core.js`, pulsante «Cambia»): uno solo per scontro, costa il turno, chi esce non rientra, solo con il gruppo al completo e mai per chi guida la storia. Misurato su 139 scontri, con e senza: le vittorie non si spostano. **Perle** da legare all'arma (in `ITEMS` con `perla: 1`; `per` percentuali, `el`, `fiato`, `sorso`; `S.roster[id].perle`, posti in `fori()`): dodici nei forzieri, due in vendita, passano alla Nuova partita +. La Spazzata di Brando spinge di una casella; l'acqua sale in due scontri della storia principale e in uno de Il colpo di Zaira. Un forziere nuovo si prova in `test/perle.cjs`, che controlla anche che ci si arrivi.
- Nella 0.66.0: le **impronte** della Nuova partita + (`src/data/impronte.js`, prova `test/impronte.cjs`): undici posti in cui si rivede che cosa si era scelto nella partita precedente (`S.prima`, salvato da `RICORDA` in `finali.js`), prima di dover scegliere di nuovo, e un'ultima scena per chi le guarda tutte. Una scelta nuova da ricordare va in `RICORDA` e in `IMPRONTE`. Non confonderle con `S.flags.echi`, che è del capitolo 5. Le perle dei posti chiusi si trovano nella cesta della Rocca (`CHIUSI` in `pagine.js`), per chi continua una partita già avviata.
- Nella 0.67.0: **scene riviste** (`src/occhi.js`): cinque momenti, uno per capitolo, ognuno con un personaggio diverso. `rivivi()` salva, mette da parte `S` intero e ne crea uno temporaneo con `S.storia = 'occhi'`; `torna()` rimette la partita com'era e aggiunge solo `S.occhi`. Gli agganci a `STORY` stanno in `allaccia()`, che `main.js` chiama per ultima: devono comandare sopra quelli dei capitoli. Le mappe hanno `copia: 1`. Nel ricordo il pulsante del menu serve solo per uscirne. Dopo averne rivissuto uno compare una chiacchiera in più al falò.
- Nella 0.68.0: **memoria**. Quindici conversazioni al falò lette da scelte già fatte (38 varianti; senza il fatto non compaiono, quindi i salvataggi vecchi vanno bene). Voci lungo la strada: un compagno del gruppo dice una frase senza fermare il gioco, una volta sola (`S.voci`), almeno un minuto fra l'una e l'altra; `auto.muto` le spegne nelle prove. Diciannove ritorni dai 13 incarichi (`S.flags.tracce`: già ascoltati), con un dono una volta sola; nel capitolo 5 arrivano alla Rocca da soli e li annota il registro.
- Indicazioni dell'autore: campo di battaglia più grande solo in pochi scontri, dove la storia lo giustifica; più profondità a storia e mondo per chi rigioca (piaciuta l'idea della stessa scena rivista da un altro personaggio); piccoli rimandi fra le storie e ogni tanto un cameo; atmosfere diverse, a turno: malinconica, mistero, avventura, guerra e famiglia; immagini d'apertura e intermezzi anche nelle altre storie, composti da Claude e non mostrati in anteprima.
- Piano dell'autore del 27 dicembre 2026, da portare avanti in autonomia: `ROADMAP.md`; quello che si è fatto, con prove e limiti, in `RAPPORTO.md` (da aggiornare a ogni fase). «Due fratelli, due bandiere»: si guidano tutti e due i fratelli a turno, tre finali secondo le scelte. Sentimenti nella storia principale: delicati ma chiari, e possono sbocciare solo se certe scelte li hanno preparati, senza punteggi.
- Il sito è pubblicato con GitHub Pages e l'autore usa l'app installata sul telefono: `sw.js` e `manifest` contano. L'autore ha chiesto di proseguire in autonomia, senza domande (27 dicembre 2026).
- La prova `test/pesca.cjs` misura tempi reali: va eseguita da sola, non insieme ad altre.

Nessun problema aperto fra quelli dell'analisi.

Da controllare ancora: prova a mano su un telefono vero (fluidità, tocco), modalità anime per tutte le figure, ritmo degli scontri giocati da una persona, lettura completa di `scene*.js` e dei file grafici.
