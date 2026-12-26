// Le case di Ponteluce che si possono visitare di giorno, nel capitolo 1. Nessuna è obbligatoria, e nessuna anticipa la trama.
// Il filo che le unisce: Brando deve dei soldi alla bottega, alla fucina e al mulino.
import { S } from '../state.js';
import { STORY, D, F, set, turns, dentro } from './story.js';
import { M, MAPS } from './maps.js';
import { LOOKS } from './looks.js';
import { OSSERVA } from './osserva.js';
LOOKS.zita = { ...LOOKS.donna, hair: '#ddd8d0', style: 'bun', coat: '#7a8a5a', skirt: '#5a4a38', old: 1 };
STORY.names.zita = 'Nonna Zita';
const casa = (name, w, h, mus, porta, metti) => ({ name, fuori: 'prato', theme: 'interno', env: 'interno', music: mus, build: () => { const c = (w - 3) / 2 | 0; return new M(w, h, '#').rect(1, 3, w - 2, h - 4, 'w').rect(c, h - 1, 3, 1, 'w').put(...metti).out(); }, exits: [{ x: (w - 3) / 2 | 0, y: h - 1, w: 3, h: 1, to: 'ponteluce', tx: porta[0], ty: porta[1], dir: 'down' }] });
Object.assign(MAPS, {
  bottegaP: casa('La bottega di Ada', 15, 11, 'villaggio', [6, 14], [['bancone', 7, 5.4], ['pegni0', 2.6, 3.4], ['pegni0', 11.8, 3.4], ['cassetti', 7, 3.2, { id: 'contiA' }], ['barile', 1.6, 7.6], ['cassa', 1.8, 8.6], ['sacchi', 12.6, 8.4], ['vaso', 12.8, 6.4]]),
  fucinaP: casa('La fucina di Mina', 15, 11, 'villaggio', [6.4, 28], [['fornace', 3.2, 3.8], ['incudine', 5.6, 6.4, { id: 'incudineM' }], ['cassa', 1.6, 8.2], ['barile', 12.8, 8.6], ['tavolo', 10.8, 6.8], ['libreria', 11.6, 3.2, { id: 'contiM' }], ['torcia', 7, 1.7]]),
  mulinoP: casa('Il mulino', 15, 12, 'villaggio', [32.5, 14], [['timone', 7.2, 5.4, { id: 'macina' }], ['sacchi', 2, 4], ['sacchi', 3.4, 4.2], ['sacchi', 12.6, 4.4], ['fieno', 12.4, 9.2], ['barile', 1.6, 8.6], ['scrivania', 11.4, 6.8, { id: 'contiU' }]]),
  casaSara: casa('Casa di Sara e Berto', 14, 11, 'villaggio', [20.6, 14], [['stufa', 2.6, 3.4], ['tavolo', 6.6, 6.2, { id: 'tavola' }], ['sgabello', 5, 6.2], ['sgabello', 8.2, 6.2], ['letto', 11.4, 4.4], ['vaso', 5, 3.2], ['cassetti', 7.4, 3.2]]),
  casaUgo: casa('Casa di Ugo', 14, 11, 'villaggio', [44, 16], [['camino', 6.6, 3.4], ['letto', 11.4, 4.4], ['tavolo', 3, 6.6], ['sgabello', 3, 8], ['sacchi', 11.8, 8.6], ['barile', 1.6, 4]]),
});
const giorno = () => !S.storia && !F('cap5') && !F('sera') && !F('fuoco'), CASE = { bottega: 'bottegaP', fucina: 'fucinaP', mulino: 'mulinoP', casaSara: 'casaSara', casaUgo: 'casaUgo' };
const una = { shop: STORY.shop, npcs: STORY.npcs, dress: STORY.dress };
STORY.shop = async (act, C) => { const m = !S.storia && CASE[act]; if (!m || !giorno()) return una.shop(act, C); const d = MAPS[m]; await C.fade(1, 220); C.sfx('door'); C.goto(m, d.exits[0].x + 1, d.exits[0].y - 1.6, 'up'); await C.fade(0, 260); };

// I debiti di Brando: tre registri, e alla fine si decide se pagarli
const DEBITI = { contiA: 'b_ada', contiM: 'b_mina', contiU: 'b_mulino' }, trovati = () => Object.values(DEBITI).filter(k => F(k)).length;
const br = () => dentro('brando');
const CONTI = {
  contiA: () => `| Il registro di Ada. «Brando. Una corda, due candele, un cappello. Paga domani.» È di nove anni fa. Accanto, ogni capodanno, Ada ha aggiunto: «Domani.»`,
  contiM: () => `| Il quaderno di Mina. «Brando, affilatura. Brando, affilatura. Brando, affilatura.» Poi un disegno di Brando, abbastanza cattivo e molto somigliante.`,
  contiU: () => `| Le bollette del mulino, infilzate su un chiodo. Una è vecchia e ingiallita: «Brando. Un sacco di farina. Dice che è per una torta. Un SACCO.»`,
};
async function conto(C, k) {
  const nuovo = !F(DEBITI[k]); C.scene(); await D(C, CONTI[k]()); if (!nuovo || !br()) return; set(DEBITI[k]);
  const n = trovati();
  if (n === 1) return D(C, `brando n| Ah. Quello.\nnives n| Quello?\nbrando n| Ero giovane. E avevo un cappello bellissimo da difendere.`);
  if (n === 2) return D(C, `nives g| Anche qui.\nbrando n| È un paese piccolo. Se devi dei soldi a uno, per educazione li devi a tutti.`);
  await D(C, `aren n| Bottega, fucina e mulino. Ci sono tutti e tre.\nbrando t| Sono partito di notte. Volevo tornare con i soldi in mano, a testa alta. Poi i soldi non c'erano, e a testa bassa non sono tornato.\n@wait 300\nnives n| Quanto fa?\nbrando n| Trenta corone. In nove anni ho speso di più per evitarli.`);
  const r = S.gold >= 30 ? await C.choose('Trenta corone per chiudere tre conti vecchi di nove anni.', ['Pagare insieme', 'È un conto di Brando']) : 1;
  if (r === 0) { C.gold(-30); set('b_pagati'); await D(C, `aren n| Dieci a testa.\nbrando s| Non dovete.\nnives n| Lo sappiamo. Scrivi.\n| Brando prende il carboncino. Ci mette un momento a scegliere la parola, poi la scrive in grande, su tutta la pagina: «PAGATO».\nbrando f| Però. È più leggero di una spada.`); C.give('pozione2', 2); C.give('sale', 1); await D(C, `| Sotto l'ultima pagina c'è una busta impolverata: «Per Brando, se torna. Tanto lo sapevamo che tornava. Ada, Mina e il mulino.» Dentro ci sono delle provviste, un po' stagionate.\nbrando c| ...\nnives f| C'è polvere, qui.\nbrando n| Tantissima.`); }
  else { set('b_dopo'); await D(C, `brando n| No, no. Questi li pago io. È l'unica cosa che ho lasciato qui: se la pagate voi, non è più mia.\n| Scrive una riga, in fondo. Non «domani». Stavolta ci mette il nome per intero.`); C.give('pozione', 1); await D(C, `nives n| E quella pozione?\nbrando n| Era nel cappello. L'ho sempre detto, che valeva la pena.`); }
}
const VESTE = {
  bottegaP: act => act('contiA', 'Leggi i conti', C => conto(C, 'contiA')), fucinaP(act) {
    act('contiM', 'Leggi i conti', C => conto(C, 'contiM'));
    act('incudineM', 'Batti il ferro', async C => { C.scene(); if (F('ferroM')) return D(C, `| Il chiodo è ancora lì. Continua a guardare a sinistra.`); set('ferroM'); await D(C, `| Sull'incudine c'è un ferro ancora rosso. Accanto, un martello e un cartello: «Non toccare. Se proprio devi, colpi dritti.»\n@sfx smash\n@wait 260\n@sfx smash\n@wait 200\n@sfx smash\n| Aren batte tre volte. È venuto un chiodo. Tira un po' a sinistra.\nnives n| È un bel chiodo.\naren f| Ha carattere.`); });
  },
  mulinoP(act) { act('contiU', 'Leggi i conti', C => conto(C, 'contiU')); act('macina', 'Guarda la ruota', C => D(C, `| La ruota che apre la chiusa. Qualcuno l'ha lasciata aperta: di sotto il fiume fa girare la macina, e non c'è niente da macinare.\naren n| Così, a vuoto?\nnives n| Si allena.`)); },
  casaSara: act => act('tavola', 'Guarda la tavola', C => D(C, F('teo') ? `| Due piatti, tutti e due sporchi. È la prima volta da un mese, a giudicare dalla faccia dei piatti.` : `| Due piatti. Uno è pulito. Accanto c'è un biglietto: «È nella stufa. Anche se fai tardi. Soprattutto se fai tardi. S.»`)),
};
STORY.dress = (m, W) => { una.dress(m, W); if (!S.storia) VESTE[m]?.((id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }); };
STORY.npcs = m => {
  const L = una.npcs(m); if (S.storia) return L;
  if (m === 'casaUgo') L.push({ look: 'zita', x: 7, y: 6, dir: 'down', talk: turns('zita', `zita n| Avanti, avanti. Le scarpe tenetele, tanto il pavimento è di Ugo.\nzita n| Mio figlio dice che il grano ascolta. Io gli dico: parlagli, allora. È maleducazione, stare lì zitti in due.`, `zita n| Vedete quella coperta? L'ho cominciata quando Ugo era piccolo. Lui cresceva, e io aggiungevo un giro. Adesso ha quarant'anni e la coperta esce dalla porta.`, `zita f| Ha vinto la gara delle zucche, l'anno scorso. Era l'unico in gara. Io ho votato per la zucca di Ada, che non partecipava.`, `zita n| Prima di andare via, passate a salutare. Non dico oggi. Dico in generale.`) });
  if (m === 'ponteluce' && F('sera') && !F('fuoco')) L.push({ look: 'zita', x: 21.6, y: 21.4, dir: 'up', talk: turns('zitaSera', `zita f| Ugo ha vinto di nuovo. Ho dovuto votare per lui, ero l'unica giuria.`, `zita n| Ho portato la coperta. Se fa freddo ci stiamo tutti.`) });
  if (m === 'rocca' && F('cap2') && !F('cap3')) L.push({ look: 'zita', x: 26.4, y: 24.8, dir: 'left', talk: turns('zitaR', `zita n| La casa no. La coperta sì. Ugo mi ha gridato di lasciarla, e io ho gridato più forte.\nzita n| Copre undici persone. Le ho contate stanotte.`, `zita n| Ci aggiungo un giro ogni sera. Qui siamo in tanti.`) });
  return L;
};
Object.assign(OSSERVA, {
  bottegaP: { pegni0: [`| Corde, candele, imbuti. Un cartellino: «Chi ruba lo vedo lo stesso.» Sotto c'è disegnato un occhio. Segue.`, `| Barattoli in ordine alfabetico. Alla B ci sono i bottoni, i biscotti e un barattolo vuoto con scritto «Brando».`] },
  fucinaP: { fornace: [`| Il fuoco di Mina non si spegne da tre generazioni. Una volta, sì, dieci minuti. In paese ne parlano ancora.`], tavolo: [`| Una spada e una zappa, una accanto all'altra, tutte e due finite. La zappa è venuta meglio, e Mina lo sa.`] },
  mulinoP: { sacchi: [`| Farina di Ponteluce. Il sacco pende un po', come la locanda. Dev'essere il paese.`] },
  casaSara: { stufa: [`| La pentola è ancora tiepida. Sul coperchio c'è un sasso, perché il gatto dei vicini ha imparato ad aprirla.`], cassetti: [`| In cima ai cassetti, una lampada da minatore di riserva. È lucida. Qualcuno la lucida ogni giorno.`], letto: [`| Una coperta fatta a mano. Sotto un cuscino c'è della cera per le orecchie. Dalla parte di Sara.`] },
  casaUgo: { letto: [`| La coperta parte dal letto, attraversa la stanza e finisce sotto il tavolo. A vederla tutta ci vorrebbe un prato.`], camino: [`| Sul camino, tre coccarde: «Primo premio, zucche.» La gara ha sempre avuto un concorrente solo.`], barile: [`| Semi di zucca. Un'etichetta: «Campioni».`] },
});
