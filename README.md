# Suikofantasy: Il Centesimo Rintocco

Un gioco di ruolo a turni in italiano, da giocare nel browser del telefono o del computer. La storia è completa: **cinque capitoli**, con più di un finale.

Grafica, musica ed effetti sono originali. La grafica e gli effetti sonori vengono generati dal codice, i brani sono file già pronti in `audio/`, le illustrazioni dei racconti e i ritratti anime in `quadri/` e `ritratti/`. Il mondo è in 3D, con personaggi in pixel art; da Menu, Opzioni, Grafica si può passare al mondo in 2D in qualsiasi momento, da Personaggi si sceglie fra gli sprite classici e quelli in stile anime, più alti e definiti, e da Ritratti si sceglie fra lo stile classico e quello anime (chi non ha ancora la versione anime resta classico). L'introduzione e gli intermezzi fra i capitoli hanno illustrazioni a tutto schermo (da Racconti illustrati si torna ai quadri in pixel art). Non servono installazioni per giocare.

## Come si gioca

| | Telefono | Tastiera |
|---|---|---|
| Muoversi | trascina il dito sullo schermo | frecce o WASD |
| Parlare, aprire, confermare | pulsante in basso a destra, o tocco | Invio o Spazio |
| Menu | pulsante in alto a destra | Esc |

- **Combattimento:** tocca una casella azzurra per muoverti, poi scegli un'azione. In alto vedi l'ordine dei turni e i bonus: se il turno con il bonus è tuo, lo prendi tu.
- **Sorpresa:** i nemici vedono davanti e di lato. Se li raggiungi alle spalle senza farti notare, partono in ritardo.
- **Intenzioni:** sopra ogni nemico c'è chi vuole colpire. In Opzioni si possono vedere anche i danni e i nomi delle mosse, oppure nascondere tutto. Se il bersaglio si allontana troppo o cade, il nemico cambia idea.
- **Guardia:** le tacche ai piedi di un nemico. Le tecniche e le arti ne tolgono una, i colpi normali solo se sono critici; il punto debole, le combo e le Risonanze una in più. Il colore dice il punto debole. Quando finiscono il nemico perde il turno, le arti che prepara si interrompono e subisce più danni finché non si riprende.
- **Velocità:** il pulsante ×1 in alto a destra raddoppia la velocità delle battaglie. Si cambia anche in Opzioni.
- **Auto:** il pulsante sotto la visuale fa combattere il gruppo da solo. Non usa gli oggetti, si ferma se qualcuno è in pericolo e contro i capi parte spento.
- **PE e PS:** le arti consumano PE e partono dopo una breve preparazione. Le tecniche consumano PS, che si caricano colpendo e venendo colpiti. A 100 PS si sblocca la Risonanza.
- **Combo:** due compagni vicini con 30 PS a testa possono attaccare insieme.
- **Duelli:** ascolta la frase dell'avversario, che tradisce la prossima mossa.
- **Rileggi:** durante i dialoghi il pulsante Rileggi mostra le ultime battute.
- **Mappa delle scelte:** nel Diario ricorda le decisioni prese. Quelle non ancora viste restano nascoste.
- **Diario:** si riempie giocando. Personaggi raccoglie una scheda per chi hai incontrato, Il mondo i luoghi, i popoli e le parole importanti, Mappe la carta della Marca con i luoghi già visti e la pianta di ognuno, Lettere i trenta fogli nascosti nelle mappe. Un punto arancione sul menu avvisa quando c'è qualcosa di nuovo. I salvataggi di prima recuperano le voci dei capitoli già giocati, e le lettere dei posti in cui non si torna finiscono nella cesta alla Rocca.
- **Introduzione e intermezzi:** quadri illustrati all'inizio e fra un capitolo e l'altro. Si possono saltare, e rivedere dal titolo o dal Diario, alla voce Storia.
- **Chi e dove:** dentro Rileggi, spiega chi sta parlando e il posto in cui sei.
- **Nuova partita +:** compare nella schermata del titolo dopo il primo finale. Si riparte con livelli, armi, corone e oggetti, e i nemici crescono di conseguenza.
- **Altre storie:** dalla schermata del titolo si aprono storie più brevi, ognuna con i suoi salvataggi. Non toccano la partita principale.
- **Il colpo di Zaira:** la storia di un furto, lunga circa un capitolo. Si può giocare subito, anche senza conoscere il gioco, perché non ne anticipa nulla. Alcune guardie fanno la ronda: la luce della lanterna mostra dove guardano, e si possono sorprendere alle spalle.
- **L'ultimo treno per il Nord:** un'indagine in una notte sola, su un treno fermo nella neve. Anche questa si può giocare subito e non anticipa nulla. Si osservano i vagoni, si raccolgono fatti nel Quaderno e si mostrano a chi racconta una bugia. Ogni accusa sbagliata costa carbone.
- **Rotta Malanotte:** un'avventura in volo, aperta a tutti dal titolo e senza anticipazioni. Si guidano Dragan e il suo equipaggio con dodici casse di medicine, una tempesta davanti e due dogane alle spalle. A ogni tappa si sceglie la rotta sulla carta e un solo lavoro a bordo, e ogni episodio finisce nel registro in due versioni: com'è andata, e come la racconterà lui.
- **Il primo rintocco:** la storia che viene prima di tutte le altre. Si apre nel titolo dopo aver visto un finale, uno qualsiasi, perché racconta cose che il gioco vuole dire per primo. Quando un momento va male si può chiedere «ancora un minuto», oppure tenerselo com'è: il Quaderno ricorda ogni scelta.
- **La Capitana:** una storia a parte, lunga circa un capitolo, con un'altra protagonista. Si apre fra le altre storie dopo aver visto un finale qualsiasi, anche se il finale è stato visto con una versione precedente. Ha i suoi salvataggi e non tocca la partita principale. Al posto del Diario c'è un Quaderno.
- **Salvataggi:** il gioco salva da solo a ogni cambio di zona. I cristalli dorati curano il gruppo e salvano. Da Menu, Salva hai sei posti per ogni storia, da caricare, copiare, esportare o eliminare; l'inizio di ogni capitolo si conserva da solo. Nel titolo, Continua riprende l'ultima partita giocata, di qualsiasi storia, e Carica partita le mostra tutte. Cambiando partita, quella lasciata resta alla voce «Partita precedente».

## Avvio in locale

```sh
python3 -m http.server 8123
```

Poi apri `http://localhost:8123`. Serve un browser con WebGL 2.

## Prova automatica

`node test/partita.cjs 0` (richiede Playwright e il server avviato) gioca tutti e cinque i capitoli. Il numero indica quale risposta scegliere nelle decisioni. `node test/diario.cjs` controlla le voci del Diario e che ogni lettera si possa raggiungere. `node test/scontri.cjs` controlla le regole di battaglia in tutti gli scontri. `node test/porte.cjs` controlla che ogni porta si apra camminandoci contro. `node test/azione.cjs` controlla che il pulsante Azione prenda la persona che si ha davanti. `node test/cura.cjs` prova la cura rapida. `node test/ripresa.cjs` controlla che si riparta dal punto esatto. `node test/racconti.cjs` controlla introduzione, intermezzi e mappe. `node test/capitana.cjs`, `node test/zaira.cjs`, `node test/nord.cjs`, `node test/primo.cjs` e `node test/rotta.cjs` giocano le storie a parte con scelte diverse (con `vere` combattono anche gli scontri).

> Attenzione: in `src/data/` i file `story*.js`, `scene*.js`, `chats*.js`, `chars*.js`, `maps*.js`, `racconti.js`, `finali.js` e `scelte.js` contengono tutta la trama.

`node test/scelte.cjs` controlla che i tocchi rapidi non scelgano una risposta. `node test/salvataggi.cjs [cartella]` prova titolo, salvataggi e menu.

## Musica

Gli spartiti sono in `src/data/music.js`. Dopo averli cambiati, con un server locale sulla porta 8123, `node tools/musica.cjs [brano]` ricrea i file in `audio/` (servono Playwright e ffmpeg).

## Grafica 3D

Il motore 3D è in `src/tre/` e usa three.js (licenza MIT), incluso in `src/vendor/three.js` solo con le parti necessarie. `sh tools/three.sh <cartella>` lo ricrea.

## Versione

Il numero mostrato nella schermata del titolo è in `src/version.js`. A ogni uscita va aggiornato anche in `package.json` e in `sw.js`.
