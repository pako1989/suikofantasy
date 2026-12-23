// Dialoghi facoltativi del capitolo 5. Stesso formato di chats.js.
import { S } from '../state.js';
import { CHATS } from './chats.js';
const F = k => !!S.flags[k], dopo = k => () => F('cap5') && (!k || F(k));
CHATS.push(
  { id: 'piedeultimo', t: 'La lezione del mattino', who: ['ilaria'], bond: 'lezionefinita', if: dopo('ilaria5'), txt: `ilaria n| Guardia.
aren s| Adesso?
ilaria n| Il mondo finisce stasera, non la lezione.
| Lui si mette in guardia. Lei gli gira intorno, con le mani dietro la schiena. Una volta. Due.
ilaria s| ...
aren n| Il piede sinistro?
ilaria t| È giusto.
aren n| Da quando?
ilaria f| Non lo so. Ho smesso di guardarlo per vedere te.` },
  { id: 'trecapi', t: 'Dividere, incrociare, tirare', who: ['ione', 'ilaria'], bond: 'treccia', if: dopo('casa5'), txt: `ione n| Hai saltato un passaggio. Dietro.
ilaria n| Lo salto sempre. Da dietro non mi vedo.
ione n| Girati.
| Le dita di Ione vanno da sole. Dividere, incrociare, tirare. Non sa dove l'ha imparato.
ilaria t| Tira più forte. Lei tirava più forte.
ione n| Lei chi?
ilaria c| ...Nessuno. Va bene anche così.
| Ione tira un po' più forte.` },
  { id: 'coperta', t: 'Mezza coperta', who: ['nives', 'ilaria'], bond: 'quarantuno', if: dopo('ilaria5'), txt: `nives n| Io non dormo. Lei non dorme. Tanto vale non dormire dalla stessa parte del fuoco.
ilaria n| Tenente.
nives n| Dottoressa. Mi sono promossa da sola.
| Restano zitte finché la brace non fa un rumore.
nives t| Il ventitreesimo. Sandro Miele. Russava così forte che la terza branda aveva chiesto il trasferimento.
ilaria t| Tre volte. L'ho respinto tre volte. La quarta branda dormiva solo se lui russava.
nives s| ...Questo non lo sapevo.
ilaria t| Li so tutti così.` },
  { id: 'patta', t: 'Centesima partita', who: ['ottavia', 'ilaria'], bond: 'allieva', if: dopo('ilaria5'), txt: `ottavia n| Lei perdeva apposta, quando avevo undici anni.
ilaria n| No.
ottavia n| Capitana. Lasciava la torre scoperta alla nona mossa.
ilaria n| Volevo vedere se me lo avresti detto.
ottavia s| E quanti anni ha aspettato?
ilaria f| Undici. Alla nona mossa.
| Ottavia guarda la scacchiera. Poi sposta la propria torre, e la lascia scoperta.
ottavia f| Vediamo quanto ci mette lei.` },
  { id: 'terzopiatto', t: 'Quanto sale', who: ['brando', 'fosco'], if: dopo('bianca'), txt: `brando n| Quell'oste laggiù. Quello trasparente. Fa la minestra nel verso sbagliato.
fosco n| Gira a sinistra, signore?
brando n| A sinistra! E sa cosa? Gli viene buona.
fosco n| Vuole che gli chieda la ricetta?
brando t| Gliel'ho chiesta. Ha ricominciato la barzelletta. A metà ha detto: «Un pizzico, collega. E poi ne togli mezzo.»
fosco f| Come si toglie mezzo pizzico?
brando f| È quello che mi terrà sveglio stanotte. Altro che la fine del mondo.` },
  { id: 'copie', t: 'Numero di serie', who: ['latta', 'vera'], if: dopo('bianca'), txt: `vera n| Tu sei fatto dello stesso materiale della torre. Lo sai?
latta n| LO SAPEVO DA QUANDO SONO ENTRATO IN GIARDINO. LA PORTA MI HA SALUTATO.
teo s| E non me l'hai detto?
latta n| NON ERA RILEVANTE. SONO DI TEO.
vera n| Tecnicamente saresti di...
latta n| DOTTORESSA. SONO DI TEO.
vera f| Prendo nota. Con l'inchiostro buono.` },
  { id: 'gradini', t: 'Contare i gradini', who: ['runa', 'dragan'], if: dopo('soglia1'), txt: `dragan n| Duecentosei, duecentosette... una volta ho salito una scala così lunga che in cima avevo già i nipoti.
runa n| E come sono?
dragan s| Chi?
runa n| I nipoti.
| Dragan apre la bocca. Ci ripensa. Si siede su un gradino.
dragan t| ...Rumorosi, spero.
runa f| Grigio dice che questa la crede.` },
  { id: 'ultimodiario', t: 'Quello che resta', who: ['nives'], if: dopo('porte'), txt: `nives n| Mi fai vedere la mano?
| Aren gliela mostra. La sinistra. Senza la luce, sembra più piccola.
nives n| Fa male?
aren t| No. È quello che non mi piace.
| Lei tira fuori una benda, e la fascia. Con cura, dal polso alle dita. Non c'è nessuna ferita.
aren s| Nives. Non serve.
nives t| Lo so. È per tenere il posto.` },
);
