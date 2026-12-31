// Le spiegazioni degli scontri: la prima volta che servono si leggono sul campo, poi si ritrovano nelle Opzioni, in «Come si combatte». Motore in src/lezioni.js, prova test/lezioni.cjs.
// Ognuna: id, t (titolo), L (righe), se(core) quando serve, qui: 1 se riguarda proprio questo scontro (passa avanti alle altre), solo: 1 se sta soltanto nelle Opzioni. L'ordine è quello in cui arrivano.
import { TERRE, CIELI } from './terreni.js';
const terra = k => core => [...core.terra.values()].some(t => t.k === k), cielo = k => core => core.cielo === k;
export const LEZIONI = [
  ...Object.entries(TERRE).map(([k, q]) => ({ id: k, t: q.nome, L: q.nota, se: terra(k), qui: 1 })),
  ...Object.entries(CIELI).map(([k, q]) => ({ id: k, t: q.nome, L: q.nota, se: cielo(k), qui: 1 })),
  { id: 'marea', t: 'L\'acqua che sale', qui: 1, se: c => !!c.marea, L: ['In questo scontro <b>l\'acqua sale e scende</b>. In alto vedi fra quante azioni cambia; le caselle con il bordo chiaro sono le prossime a bagnarsi.', 'Nell\'acqua si cammina a metà. Chi è bagnato subisce di più dalle tecniche d\'<b>acqua</b> e di meno da quelle di <b>fuoco</b>, e questo vale per tutti.'] },
  { id: 'fama', t: 'Fama e bluff', qui: 1, se: c => c.fama !== null, L: ['La barra in alto è la vostra <b>fama</b>. Con <b>Bluff</b> si minaccia un nemico, e prima di confermare si vede quanto ci crede.', 'Chi ci crede arretra e perde tempo. Se poi lo colpite davvero la fama sale; se lo lasciate lì scende. Chi non ci crede si arrabbia.'] },
  { id: 'campo', t: 'Campi grandi', qui: 1, se: c => c.w > 9, L: ['Questo campo è <b>più grande</b> dello schermo. Trascina con un dito per guardarti intorno; la visuale segue chi deve agire.'] },
  { id: 'alture', t: 'Alture', qui: 1, se: c => c.alture.size > 0, L: ['Le caselle dorate sono <b>alture</b>: da lì si colpisce più forte chi sta in basso. Vale anche per i nemici.'] },
  { id: 'parla', t: 'Parlare in battaglia', qui: 1, se: c => c.squadra().some(u => c.parola(u)), L: ['Qualcuno dei vostri ha qualcosa da dire a questo avversario. Con <b>Parla</b> lo dice al posto di attaccare: chi ascolta può esitare, scoprirsi, o dare coraggio a voi.'] },
  { id: 'intenti', t: 'Che cosa vogliono fare', L: ['Sopra ogni nemico vedi <b>chi vuole colpire</b>. Puoi difenderti, spostarti o fermarlo prima. In Opzioni scegli se vedere di più o niente.'] },
  { id: 'guardia', t: 'La guardia', L: ['Le tacche ai piedi di un nemico sono la <b>guardia</b>. Le tecniche e le arti ne tolgono una, il punto debole una in più. Il colore delle tacche dice qual è.', 'Quando finiscono, la guardia <b>si spezza</b>: il nemico perde il turno, le arti che prepara si interrompono e subisce più danni finché non si riprende.'] },
  { id: 'auto', t: 'Combattere da soli', L: ['Con il pulsante <b>Auto</b> il gruppo combatte da solo, senza usare i tuoi oggetti. Puoi fermarlo quando vuoi. Contro i capi parte spento.'] },
  { id: 'scheda', t: 'La scheda di chi combatte', L: ['Tieni premuto su qualcuno, o tocca il suo volto in alto, per aprire la sua <b>scheda</b>: punto debole, guardia e mosse già viste.'] },
  { id: 'spalle', t: 'Alle spalle', L: ['La punta ai piedi di ognuno dice <b>da che parte guarda</b>. Attacchi e tecniche <b>alle spalle</b> fanno più male. Le caselle col segno dorato sono dietro a un nemico.', 'Vale anche per voi: i nemici più esperti ci provano. Chi <b>si difende</b> non scopre le spalle, e nemmeno chi sta contro il bordo.'] },
  { id: 'compagni', t: 'Il pulsante Compagni', se: c => c.squadra().length > 1, L: ['Con <b>Compagni</b> si cede il turno: un altro agisce adesso, e chi lo cede prende il suo posto. Se il gruppo è al completo, da lì si fa anche entrare qualcuno.'] },
  { id: 'combo', t: 'Combo', solo: 1, L: ['Due compagni vicini, con 30 PS a testa, possono colpire insieme. Quali coppie, si legge nel menu, in Tecniche.'] },
  { id: 'ps', t: 'PS e PE', solo: 1, L: ['I <b>PS</b> crescono attaccando, difendendosi e subendo colpi: servono per le tecniche, e a 100 per la Risonanza.', 'I <b>PE</b> servono per le arti, e non tornano da soli: contano i pasti, il riposo e gli oggetti.'] },
  { id: 'crescere', t: 'Tecniche che cambiano', solo: 1, L: ['Nella storia principale le prime tecniche cambiano con l\'uso, e chi combatte tanto accanto a un compagno può imparare una cosa sua. Si sceglie nel menu, in Tecniche.'] },
];
