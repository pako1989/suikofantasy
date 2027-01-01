// Colpi a tre, solo nella storia principale: tre compagni precisi, tutti e tre vicini, una volta sola per scontro.
// Si sbloccano quando ogni coppia dei tre ha vinto insieme TRE scontri (S.legami.fianco), quindi valgono anche per le partite già cominciate.
// Regole in battle-core.js (`combos()`, `exec()`, `inDue()`), disegni in src/coreoT.js, le battute dopo lo scontro in DOPO di data/legami.js ('combo:<id>'). Prova: test/trii.cjs.
// Un compagno nuovo dovrebbe comparire almeno in uno.
import { S } from '../state.js';
export const TRE = 10, PS3 = 30;
export const TRII = [
  { id: 'tCasa', tre: ['aren', 'nives', 'brando'], name: 'Primo Bivacco', pow: 3.5, area: 1, el: 'terra', healTre: .25, d: 'Brando apre, Aren passa, Nives rimette in piedi tutti e tre. In quest\'ordine, dalla prima sera.' },
  { id: 'tStato', tre: ['aren', 'kasimir', 'ottavia'], name: 'Consiglio di Guerra', pow: 3, area: 2, delay: 30, d: 'Una decide dove, due arrivano insieme. Per una volta nessuno discute.' },
  { id: 'tScuola', tre: ['aren', 'saya', 'oreste'], name: 'Tre Scuole', pow: 4.4, area: 0, hits: 3, delay: 20, d: 'Un affondo perfetto, uno cortese e uno col piede sbagliato.' },
  { id: 'tForte', tre: ['aren', 'nives', 'ilaria'], name: 'Guardia del Mattino', pow: 3.9, area: 0, hits: 2, healTre: .3, d: 'Il turno che al forte non voleva nessuno. Stavolta lo fanno insieme.' },
  { id: 'tOmbre', tre: ['zaira', 'fosco', 'corvo'], name: 'Porta di Servizio', pow: 4.3, area: 0, hits: 6, d: 'Entrano in tre, escono in tre. In mezzo, nessuno ha visto niente.' },
  { id: 'tOfficina', tre: ['latta', 'vera', 'goran'], name: 'Garanzia Scaduta', pow: 3.5, area: 1, el: 'fuoco', buff: 'scudo', d: 'Uno forgia, una misura, uno avvisa che potrebbe esplodere. Protegge il gruppo.' },
  { id: 'tNotte', tre: ['ione', 'celeste', 'runa'], name: 'Ora Piccola', heal: .55, haste: 25, all: 1, d: 'Una canta, una conta, un lupo fa la guardia. Cura tutti e anticipa i turni.' },
  { id: 'tSpettacolo', tre: ['dragan', 'amalia', 'milo'], name: 'Gran Finale', pow: 3, area: 2, el: 'fuoco', slow: 1, d: 'Capriole, fuochi e un inchino. Chi guarda si dimentica di combattere.' },
  { id: 'tNobili', tre: ['kasimir', 'selene', 'oreste'], name: 'Saluto d\'Onore', pow: 3.5, area: 1, delay: 22, d: 'Tre lame si alzano insieme. Due accademie e un vecchio manuale.' },
  { id: 'tFuoco', tre: ['brando', 'goran', 'dragan'], name: 'Ultimo Giro', pow: 4.3, area: 0, el: 'fuoco', delay: 25, d: 'Due martelli e un barile. Il barile è del capitano, e lo sa solo lui.' },
  { id: 'tMensa', tre: ['nives', 'fosco', 'amalia'], name: 'Cena di Gala', heal: .5, buff: 'furia', all: 1, d: 'Una prescrive, uno cucina, una annuncia le portate. Cura tutti e aumenta l\'attacco.' },
  { id: 'tMente', tre: ['ottavia', 'vera', 'corvo'], name: 'Tutto Previsto', pow: 2.8, area: 2, delay: 28, d: 'Una lo calcola, una lo pensa, uno l\'ha già riferito al nemico. Sbagliato.' },
];
const fianco = (a, b) => S.legami?.fianco?.[[a, b].sort().join('+')] || 0;
export const coppie3 = t => [[t[0], t[1]], [t[0], t[2]], [t[1], t[2]]];
// Quanti scontri hanno vinto insieme: conta la coppia che si conosce meno
export const passi3 = c => Math.min(...coppie3(c.tre).map(([a, b]) => fianco(a, b)));
export const pronto3 = c => !S.storia && passi3(c) >= TRE;
// I trii di una persona, quelli con compagni che ci sono già
export const trii = id => S.storia ? [] : TRII.filter(c => c.tre.includes(id) && c.tre.every(k => S.roster[k]));
// A scontro vinto: quelli arrivati adesso (fra chi ha vinto in piedi, la coppia in ritardo è appena arrivata a TRE)
export const nuovi3 = Q => S.storia ? [] : TRII.filter(c => c.tre.every(k => Q.includes(k)) && passi3(c) === TRE);
