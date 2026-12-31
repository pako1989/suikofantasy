// Quali scontri della storia principale hanno un terreno o un tempo (che cosa fanno: terreni.js).
// Il disegno del campo (ARENAS) deve essere d'accordo: ghiaccio dove c'è già ghiaccio, vento dove tira vento. Mai fuoco sotto chi comincia.
import { FIGHTS } from './chars.js';
const con = (id, terra, cielo) => Object.assign(FIGHTS[id], terra && { terra }, cielo && { cielo });
con('bosco2', { erba: [[3, 1], [4, 1], [4, 4], [5, 4], [7, 2]] });
con('bosco3', { erba: [[3, 2], [3, 3], [5, 0], [6, 2], [6, 3]] });
con('agguato', { erba: [[4, 0], [5, 0], [4, 3], [5, 3], [4, 5], [1, 1]] });
con('fuoco1', { fuoco: [[4, 1], [4, 4], [6, 3]] });
con('fuoco2', { fuoco: [[4, 0], [4, 5], [6, 2]] });
con('fuoco3', { fuoco: [[4, 1], [4, 4], [6, 0], [6, 4]] });
con('ilaria', { fuoco: [[4, 1], [4, 4], [8, 2]] });
const LAGO = [[3, 2], [4, 2], [5, 2], [2, 3], [3, 3], [4, 3], [5, 3], [4, 4], [5, 4]];
for (const id of ['brina1', 'brina2', 'brina3', 'branco', 'trivella', 'nave']) con(id, { ghiaccio: LAGO });
for (const id of ['valico1', 'valico2', 'mietitore']) con(id, null, 'vento');
con('bivio1', { erba: [[3, 1], [3, 2], [4, 4], [4, 5], [6, 2], [6, 3]] });
// Nelle storie a parte si scrivono direttamente nello scontro: `cielo: 'pioggia'` in vedovaD e pienaFb, dove già pioveva
