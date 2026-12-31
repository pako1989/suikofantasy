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
// Le cose del posto da usare (che cosa fanno: posto.js)
const cose = (id, ...L) => { FIGHTS[id].cose = L; };
cose('mina3', ['puntello', 4, 2]);
cose('varco1', ['tronchi', 4, 1], ['tronchi', 4, 5]);
cose('vostrad2', ['pece', 4, 2], ['pece', 7, 4]);
cose('trono1', ['valvola', 4, 3], ['valvola', 6, 1]);
cose('teatro1', ['riflettore', 6, 2]);
cose('circo1', ['rete', 6, 4], ['rete', 4, 1]);
cose('specchi1', ['specchio', 5, 2], ['specchio', 4, 5]);
cose('vetraia1', ['vetro', 5, 3]);
cose('vetraia2', ['vetro', 6, 1], ['vetro', 6, 4]);
for (const id of ['bianca1', 'bianca2']) cose(id, ['nodo', 6, 3]);
cose('soglia1', ['nodo', 6, 3], ['nodo', 4, 2]);
cose('soglia3', ['nodo', 5, 3]);
cose('scala1', ['nodo', 5, 2], ['nodo', 4, 4]);
// Dove le cose del posto aiutano di più, a Difficile i nemici sono un po' più forti (misurato: con e senza, stesse squadre)
for (const [id, n] of [['trono1', 1.08], ['teatro1', 1.1], ['circo1', 1.16], ['vetraia2', 1.12]]) FIGHTS[id].clemente = (FIGHTS[id].clemente || 1) * n;
