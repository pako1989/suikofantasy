---
name: prove-gioco
description: >
  Come provare Suikofantasy: prove automatiche con Playwright, schermate su telefono, leggibilità, misure degli
  scontri, prima di unire una versione. Da usare dopo ogni modifica al gioco, per una prova nuova, per una prova che
  fallisce o quando qualcosa si vede male. Non serve per scrivere storie (`storia-nuova`) o regolare numeri (`rpg`).
---

# Provare il gioco

## Avvio

`python3 -m http.server 8123`, poi `node test/<nome>.cjs`. `http://localhost:8123/#prova` espone `window.G`; `window.ok` dice che è pronto.
In `#prova` il mondo **non si disegna**: per le foto va fatto partire il ciclo di `frame` di `src/main.js`.

## Metodo

1. **Prima, azione, dopo.** Leggere un valore, fare l'azione con un tocco o un tasto vero, controllare che sia cambiato. Una prova che era già vera all'inizio non prova niente.
2. **Provare anche il contrario**: chi non ha il requisito, chi torna indietro, chi tocca due volte, un salvataggio vecchio.
3. **Mai aggiustare lo stato per far passare la prova.** Preparare la situazione di partenza va bene; scrivere il risultato atteso no.
4. **Guardare le immagini**, non solo il codice d'uscita. E leggere il testo stampato: `ERRORE`, `NO`, `PROBLEMI`.
5. Una correzione si verifica rifacendo la stessa strada, poi una diversa.

## Schermate e leggibilità

- `node test/schermate.cjs` (con `foto <cartella>` le salva): 360×640, 412×860 e 844×390. Cerca testi tagliati o fuori dal bordo, immagini rotte, pulsanti bassi, contrasto insufficiente. Una schermata nuova va aggiunta lì.
- Contrasto: 4,5 a 1, oppure 3 a 1 per il testo grande. Attenzione a `opacity` su un riquadro intero: schiarisce anche le scritte.
- Il colore non è mai l'unico segnale: accanto a rosso e verde serve un segno, una parola o una forma.
- Pulsanti da toccare col pollice: almeno 32 pixel, meglio 44. Rispettare `env(safe-area-inset-*)`.
- Movimenti e lampi: passano dalle opzioni (`opts.shake`, `opts.lampi`).
- Testi sopra le immagini e nel mondo di gioco non sono misurati: vanno guardati.

## Quali prove

| Che cosa si è toccato | Prove mirate |
|---|---|
| storia principale | `partita` 0, 1 e 2, `incarichi`, `tracce`, `guida` |
| storia a parte | la sua, anche `vere`, `guida2`, `aperture`, `altre` |
| scontri | `obiettivi`, `scontri`, `arti`, `difficolta`, `tools/misure*.cjs` |
| menu e stile | `schermate`, `diario`, `scheda` |
| grafica | `visuale`, `prepara`, `figure`, `coperti` |
| file, uso senza rete | `rete`, `orfani` |
| ogni versione | `novita` |

Per una storia nuova, o dopo aver toccato interfaccia e scene: `tools/scimmia.cjs`, che tocca a caso e trova blocchi ed errori (uso in cima al file). Dieci secondi per partita bastano; un guaio va riprodotto prima di correggerlo.

Poi **sempre la serie completa** prima di unire. `pesca` misura tempi reali: da sola, dopo le altre.

## Quando una prova fallisce

- Riprodurla da sola. Se da sola passa, cercare la causa (caso, tempi, carico della macchina), non rilanciare finché è verde.
- Mai saltare, spegnere o ammorbidire una prova per farla passare. Se la regola è cambiata davvero, si aggiorna la prova e si dice perché.
- Riferire anche quello che non si è provato, per esempio la fluidità su un telefono vero.
