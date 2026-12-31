// Nuova partita +: cosa si eredita e chi, nel mondo, si accorge che non è la prima volta.
import { S, store } from '../state.js';
import { D } from './story.js';
import { CHATS } from './chats.js';
import { visti } from './finali.js';
// Senza argomenti dice se si può cominciare; con prepara = 1 mette l'eredità nella partita appena creata
// Le scelte della partita precedente. Chi l'ha finita prima della 0.66.0 non le ha salvate: si ricavano dalla mappa delle scelte, quando la strada percorsa è una sola
const prima = (e, v) => { const o = { ...e.scelte }; if (e.scelte) { if (o.zairaFine) o.borsa = o.zairaPersa !== undefined ? 1 : 0; return o; } for (const [k, voce, L] of [['promessa', '1La promessa a Ilaria', [0, 1, 2]], ['borsa', '1La borsa rubata', [0, 1]], ['salvata', '1La notte del fuoco', ['celeste', 'minatori']], ['kasimir', '1L\'ufficiale ferito', [true, false]], ['trappole', '2Le trappole nella selva', [0, 1]], ['goranScelta', '2Il fabbro del Varco', [0, 1]], ['linea', '2La luce della Rocca', ['apri', 'chiudi']], ['voce', '3La voce sul trono', [true, false]], ['melaScelta', '3Il settimo rintocco', [0, 1, 2]], ['luci', '4Le lanterne della Rocca', ['spegni', 'usa']], ['ioneVeglia', '4La veglia con Ione', [0, 1, 2]]]) { const x = v.s?.[voce]; if (x?.length === 1) o[k] = L[x[0]]; } o.fine = Object.keys(v.f || {}).at(-1); return o; };
export const nuovaPiu = prepara => { const v = visti(), e = v.eredita; if (!e) return false; if (prepara) { S.eredita = { lv: e.lv, wl: e.wl, arte: e.arte }; S.prima = prima(e, v); S.gold = Math.max(S.gold, e.gold); if (e.pagine?.length) S.pagine = [...e.pagine]; if (e.mosse) S.mosse = structuredClone(e.mosse); if (e.bestie) S.bestie = { ...e.bestie }; if (e.pesci) S.pesci = { ...e.pesci }; if (e.libri) S.libri = [...e.libri]; for (const k in e.items) S.items[k] = Math.max(S.items[k] || 0, e.items[k]); S.flags.plus = v.giri = (v.giri || 0) + 1; store.set('suikofantasy.finali', JSON.stringify(v)); } return true; };
export const prologoPiu = async C => {
  C.scene(); await D(C, `| Buio. Una scala. Un passo, e poi un altro.
    campanaro c| ...
    campanaro c| Sali più in fretta, questa volta. Senza guardare dove metti i piedi.
    aren n| Conosco la strada.
    campanaro c| No. Non puoi conoscerla.
    | Per la prima volta, nella sua voce, c'è qualcosa che assomiglia alla curiosità.`);
};
const piu = k => () => !!S.flags.plus && (!k || !!S.flags[k]);
CHATS.push(
  { id: 'plusNives', t: 'Già visto', who: ['nives'], if: piu(), txt: `nives n| Da quando hai quei muscoli?
aren s| Quali muscoli?
nives n| Ieri non riuscivi a sollevare il paiolo. Stamattina l'hai spostato con una mano, leggendo una mappa.
aren n| Era vuoto.
nives n| Era pieno, Aren. Lo so perché me lo sono rovesciato sui piedi.` },
  { id: 'plusBrando', t: 'Il coltello buono', who: ['brando'], if: piu(), txt: `brando n| La tua spada. Chi te l'ha rifatta?
aren n| Nessuno. È quella dell'esercito.
| Brando la gira verso la luce. Passa il pollice sul filo, piano.
brando s| Solvane, questa lama è stata affilata per un anno, tutte le sere. Da una mano che non è la tua.
aren t| ...Me la ricordavo così.
brando n| Va be'. Tu taglia le cipolle, che lei è capace.` },
  { id: 'plusIone', t: 'La domanda di Ione', who: ['ione'], if: piu(), txt: `ione t| Posso chiederti una cosa strana?
aren n| Di solito non chiedi il permesso.
ione n| Quando ci siamo incontrati hai tirato indietro il piede. Prima di pestare il mio.
aren s| È buona educazione.
ione s| No. È memoria.
| Lei lo guarda a lungo. Poi, con molta calma, mette il piede sotto il suo.
ione f| Ecco. Così siamo pari.` },
  { id: 'plusCeleste', t: 'Il conto di Celeste', who: ['celeste'], if: piu(), txt: `celeste n| Siediti. Ti devo dire che ho sbagliato il conto.
aren n| Quale conto?
celeste n| Novantanove. Lo dicevo sempre. Invece adesso ce n'è uno in più, e non l'ho aggiunto io.
celeste r| Qualcuno ha ricominciato di nascosto! Alla mia età mi tocca ancora stupirmi!
| Gli stringe la guancia con due dita.
celeste f| Questa volta fai qualcosa di diverso, ragazzo. Anche una cosa piccola. Io guardo.` },
  { id: 'plusVera', t: 'Dato anomalo', who: ['vera'], if: piu('cap4'), txt: `vera n| Lei risponde alle mie domande prima che io le finisca.
aren n| Scusi.
vera n| Non si scusi. Qual è la mia prossima domanda?
aren n| «Ha già...»
vera s| «...mangiato»! Volevo chiederle se ha già mangiato! Io non lo chiedo mai a nessuno!
vera t| O uno dei due sta leggendo l'altro, o uno dei due sta rileggendo.` },
  { id: 'plusIlaria', t: 'Centouno', who: ['ilaria'], if: piu('cap5'), txt: `ilaria n| C'è una volta che non ho contato.
aren n| Quale?
ilaria n| Questa. Io tengo il conto da sempre, e stamattina il conto era già più avanti di me.
| Gli guarda la guardia. Poi la sciarpa. Poi, a lungo, la faccia.
ilaria t| Tu lo sapevi già, vero? Dal primo giorno. Quando ti ho detto: Solvane, la sciarpa.
aren f| Volevo sentirtelo dire.` },
);
