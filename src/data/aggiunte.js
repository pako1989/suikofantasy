// «Da quando hai salvato»: le cose nuove che servono anche a una partita già cominciata, mostrate una volta a chi la riapre dopo un aggiornamento (aggiunte() in ../ripasso.js).
// da: la versione che le ha portate. se: quando servono in questa partita (S è già quella aperta). Solo cose da usare, mai trama. Prova: test/vecchie.cjs.
// Qui va solo quello che non si nota da soli: al massimo QUANTE per volta, le prime che valgono.
import { S } from '../state.js';
export const QUANTE = 5;
const alla = () => !!S.flags.cap2, provati = () => Object.keys(S.legami?.fianco || {}).length > 0 || !!S.flags.teo;
export const AGGIUNTE = [
  { da: '0.199.0', t: 'Nemici più forti', d: 'Nella Nuova partita + gli scontri erano diventati troppo facili: ora i nemici colpiscono di più e sono più svelti. Se vuoi, la difficoltà si cambia dalle Opzioni.', se: () => !!S.flags.plus },
  { da: '0.183.0', t: 'Che cosa c\'è adesso', d: 'Nel Diario, alla scheda Storia, c\'è l\'elenco delle cose facoltative che puoi fare in questo momento. Toccandone una, delle luci mostrano la strada.' },
  { da: '0.159.0', t: 'Alle spalle', d: 'Chi viene colpito alle spalle subisce più danno, i tuoi e i nemici. Una freccia ai piedi dice da che parte guarda ognuno.', se: provati },
  { da: '0.164.0', t: 'Tecniche che cambiano', d: 'Le tecniche con cui ogni compagno comincia cambiano con l\'uso, in due modi diversi. Si sceglie dal menu, in Tecniche.', se: provati },
  { da: '0.164.0', t: 'La Rocca si costruisce', d: 'Alla Rocca, al tavolo dei progetti, si scelgono le opere da fare. Ognuna resta, e dà un piccolo aiuto.', se: alla },
  { da: '0.179.0', t: 'Commissioni', d: 'Alla bacheca della Rocca si affidano piccole richieste a due compagni che non stanno combattendo. Tornano con qualcosa in mano.', se: alla },
  { da: '0.187.0', t: 'Accessori', d: 'Ogni accessorio adesso ha un effetto suo, scritto nella descrizione. Vale la pena riguardare quelli che hai.' },
  { da: '0.171.0', t: 'Imparare da un compagno', d: 'Chi vince molti scontri accanto a un compagno può imparare una sua tecnica. Si sceglie dal menu, in Tecniche.', se: provati },
  { da: '0.192.0', t: 'Colpi a tre', d: 'Certi gruppi di tre compagni, se hanno già vinto dieci scontri insieme, possono colpire in tre. Quali sono si legge nel menu, in Tecniche.', se: provati },
  { da: '0.173.0', t: 'Come si combatte', d: 'Le spiegazioni degli scontri si rileggono dalle Opzioni, quando vuoi.' },
  { da: '0.118.0', t: 'Parole da toccare', d: 'Nei dialoghi, le parole sottolineate aprono la loro pagina del Diario.' },
];
const numero = v => (v || '').split('.').reduce((a, n) => a * 1000 + (+n || 0), 0);
export const diNuovo = gv => AGGIUNTE.filter(v => numero(v.da) > numero(gv) && (!v.se || v.se())).slice(0, QUANTE);
