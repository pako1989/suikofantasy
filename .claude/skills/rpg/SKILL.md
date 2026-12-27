---
name: rpg
description: >
  Regole di gioco di Suikofantasy: danni, crescita ed esperienza, equipaggiamento e perle, incarichi
  facoltativi, salvataggi. Da usare quando si aggiunge o si riequilibra un nemico, un capo, una tecnica,
  un oggetto, un incarico, o quando un valore resta sbagliato. Non serve per scene, dialoghi, grafica e mappe.
---

# Regole di gioco (adattata a Suikofantasy)

Versione adattata della skill `rpg` di awesome-gamedev-agent-skills (Apache 2.0, commit 2edd54a, vedi `LICENSE` e `NOTICE`).
Il testo d'origine è in `references/originale.md` e `references/stats-combat-quests.md`: sono generici, e **dove non vanno d'accordo vale questo file**.

I sistemi qui sotto funzionano e sono provati: si estendono, non si riscrivono. `CLAUDE.md` vale sempre e viene prima.

## Danni (`src/battle-core.js`)

- Famiglia a rapporto, già in uso: `A * pow * K / (K + D)` con `K = 58`. Niente formula sottrattiva.
- Punto debole 1,5 (non 2). Critico 6%, 1,5. Oscillazione dell'8%. Si arrotonda una volta sola, in `hurt()`.
- Non ci sono resistenze in percentuale, quindi non serve un tetto. Non aggiungerle senza motivo.
- I moltiplicatori a parte sono voluti: difesa, scudo, furia, alture, guardia spezzata, acqua. Uno nuovo va in `dmg()`, mai nella regia.
- Turni a tempo: chi è più veloce agisce prima (`next()`, `queue()`). Non introdurre barre ATB.
- `dmg()`, `hurt()` e le altre regole stanno senza grafica in `battle-core.js`: lì si provano da sole.

## Bersagli di equilibrio

Al posto dei «colpi per abbattere» dell'originale valgono le vittorie misurate in automatico, 40 partite per misura:

| | Normale | Difficile |
|---|---|---|
| Capi delle storie a parte | 80-100% | 40-65% |
| Scontri comuni | circa 100% | più duri, ma da vincere |

- Strumenti: `node tools/misure.cjs [0|1|2]` per la storia principale, `node tools/misure2.cjs <prova>` per le altre.
- Per ritoccare un capo: `lieve` (sempre) e `clemente` (solo Difficile); sopra 1 inaspriscono.
- L'autore vuole capi anche lunghi, ma impegnativi.

## Crescita (`src/state.js`)

- Esperienza: `xpNext(lv) = 26 + 17·lv + 5,5·lv²`. È già quadratica. Non cambiarla: sposterebbe i livelli di tutti i salvataggi e tutte le misure.
- Chi è sotto il livello del nemico impara di più, chi è sopra di meno (da 0,2 a 1,8); chi resta fuori dal gruppo prende l'80%.
- Valori: `CHARS[id].st` dà [valore al livello 1, crescita]. `stats(id)` li ricalcola ogni volta.
- I nemici seguono solo in parte il livello del gruppo (`salita()`, con un tetto): non farli crescere del tutto.

## Oggetti ed equipaggiamento

- Un oggetto è un dato in `ITEMS`: `slot` ('arm' o 'acc'), `mod` (valori fissi), `grant` (una tecnica), oppure `perla: 1` con `per` (percentuali).
- Lo zaino è `S.items` (id e quantità), quello che si indossa è `S.roster[id].arm` e `.acc`, le perle `S.roster[id].perle`.
- Non serve una pila di modificatori con la sorgente: `stats()` riparte sempre dalla base, quindi togliere un oggetto rimette i valori di prima. **Mai salvare un valore calcolato.**
- Cambiando equipaggiamento i PV restano quelli, con il nuovo massimo come tetto: niente cure gratis. Vale la stessa regola ovunque.
- Niente rarità, qualità a caso, tabelle di bottino o contatori di fortuna: ogni oggetto ha un nome, un posto e una battuta.

## Incarichi

- Stato in `S.flags['i_' + id]`: assente, 1 accettato, 2 concluso. I passi intermedi sono altri `S.flags`, quindi si salvano da soli.
- Un incarico nuovo: voce in `INCARICHI`, chi lo affida (`affida()`), inneschi, almeno una traccia in `tracce.js`, un seguito in `sospesi.js` (capitoli 1-4).
- Niente quarto stato «consegnato», niente contatori generici di uccisioni, niente esperienza come premio: il premio è un oggetto, qualche corona e una scena.

## Salvataggi (`src/state.js`)

- `save()` scrive tutto `S` in JSON, con copia di riserva `.bak`. Ogni storia a parte ha i suoi posti (`posto()`).
- I salvataggi vecchi devono sempre aprirsi: un campo nuovo si legge con un valore di ripiego (`S.nuovo ||= …`, `?? 1`). Non alzare `VERSION` e non rinominare id di oggetti, personaggi, mappe o flag.
- In `S` solo dati semplici: niente funzioni, Set, Map o riferimenti a oggetti del mondo.

## Lista di controllo sull'equilibrio

Quando si aggiungono tecniche, oggetti o premi, cercare:

- una tecnica che ne rende inutile un'altra dello stesso personaggio: stesso elemento, costo (`ps` o `pe`) uguale o minore, `pow`, `range` e `area` uguali o maggiori, nessun effetto in meno;
- un oggetto in vendita (`STOCK` in `src/menu.js`) che costa più di uno migliore in tutto, venduto nello stesso periodo;
- una difesa che annulla i danni, o una mossa che ripetuta vince da sola ogni scontro;
- un guadagno senza fine: qualcosa che si rivende a più di quanto costa (si rivende al 40%), o un premio che si prende più volte;
- un salto brusco: uno scontro molto più duro o più facile di quelli accanto, con lo stesso gruppo.

Se manca un dato per giudicare, scriverlo: «non misurato» è una risposta giusta, «tutto a posto» senza misura no.

## Controlli prima di chiudere

`difficolta`, `obiettivi`, `perle`, `corredo`, `incarichi`, `tracce`, `salvataggi`, `arti`, `orfani`, e `scontri` per le regole; poi la suite completa, come dice `CLAUDE.md`.

## Dell'originale non si usa

Le sezioni per Godot e Unity, le skill citate (`save-systems`, `dialogue-systems`, `survival-crafting`, `roguelike`, `game-ai`: qui non ci sono), rarità e affissi, la formula sottrattiva, i minuti per livello.
