// Terreni, tempo e cose del posto negli scontri comuni delle storie a parte: stesse regole di campi.js, niente di nuovo. Solo dove il luogo disegnato lo giustifica. Prove test/terreni.cjs e test/posto.cjs.
// Si carica dopo tutte le storie (main.js), prima delle varianti.
import { FIGHTS } from './chars.js';
const erba = (id, ...L) => { FIGHTS[id].terra = { erba: L }; }, cielo = (k, ...ids) => { for (const id of ids) FIGHTS[id].cielo = k; }, cose = (id, ...L) => { FIGHTS[id].cose = L; };
// Erba alta: boschi, orti, prati, campi incolti
erba('boscoI1', [3, 1], [4, 1], [4, 4], [5, 4]);
erba('boscoI2', [3, 2], [4, 2], [4, 5], [6, 4], [6, 0]);
erba('boscoI3', [3, 0], [4, 0], [4, 3], [5, 3], [6, 2]);
erba('bosY1', [3, 1], [4, 1], [5, 4], [4, 5]);
erba('bosY2', [3, 4], [4, 4], [5, 1], [6, 0]);
erba('cimiteroR', [4, 0], [4, 1], [5, 4], [5, 5]);
erba('serraGi', [3, 0], [4, 0], [4, 2], [4, 5], [5, 5]);
erba('appesiTn', [3, 1], [4, 4], [5, 4], [4, 0]);
erba('campoAp', [3, 1], [4, 1], [4, 4], [3, 5]);
erba('vespeCu', [3, 2], [4, 2], [4, 5], [5, 5]);
erba('funghiCu', [3, 1], [4, 1], [4, 4], [5, 4]);
erba('ocheTe', [3, 0], [4, 0], [4, 3], [4, 4]);
erba('corviTc', [3, 1], [4, 1], [4, 4], [4, 5]);
erba('echiLz', [3, 0], [3, 1], [4, 3], [4, 5]);
erba('nebbieCb', [4, 0], [5, 1], [4, 4], [5, 4]);
erba('paludeCb', [3, 0], [3, 1], [4, 3], [4, 4], [6, 2]);
erba('banditiBu', [3, 0], [4, 0], [3, 4], [4, 5]);
erba('cercaSl', [3, 1], [4, 1], [3, 4], [4, 5]);
erba('ladriDb', [3, 0], [4, 0], [3, 5], [4, 5]);
// Ghiaccio: il lago gelato
FIGHTS.lagoFl.terra = { ghiaccio: [[3, 2], [4, 2], [5, 2], [3, 3], [4, 3], [5, 3], [4, 4], [5, 4], [4, 1]] };
// Fiamme: quello che brucia ancora
FIGHTS.valicoI2.terra = { fuoco: [[4, 0], [4, 5], [7, 3]] };
// Vento: tetti, creste, coste, deserto. Pioggia: dove pioveva già
cielo('vento', 'tettiZ', 'crestaFl', 'salQ1', 'scorpCv', 'gabbFa', 'guantiCs', 'sellaSg', 'nuboliTc', 'sillabeOb', 'polvereTn');
cielo('pioggia', 'voloD1', 'notteD');
// Cose da usare (che cosa fanno: posto.js)
cose('valicoI1', ['pece', 4, 2]);
cose('ponteI1', ['pece', 4, 4]);
cose('torreU1', ['nodo', 5, 3]);
cose('torreU2', ['nodo', 5, 2], ['nodo', 4, 5]);
cose('lupiU2', ['tronchi', 4, 2]);
cose('relD1', ['puntello', 4, 5]);
cose('relD2', ['puntello', 4, 1]);
cose('cisE1', ['valvola', 5, 2]);
cose('cisE2', ['valvola', 4, 4]);
cose('sbarroE', ['puntello', 4, 0]);
cose('tagJ', ['tronchi', 4, 1], ['tronchi', 4, 5]);
cose('sotJ1', ['puntello', 5, 2]);
cose('sotJ2', ['puntello', 4, 4]);
cose('onda2W', ['nodo', 5, 3]);
cose('onda3W', ['specchio', 5, 2]);
cose('brividi2Mu', ['pece', 4, 1], ['pece', 4, 5]);
cose('brividi3Mu', ['pece', 4, 3]);
cose('sottoSp', ['puntello', 5, 1]);
cose('gorghiFb', ['tronchi', 4, 2]);
cose('topiLt', ['pece', 4, 4]);
cose('cinghialiRn', ['tronchi', 4, 4]);
cose('ferriGf', ['pece', 4, 1]);
cose('ladriAs', ['tronchi', 5, 3]);
cose('forbiciDl', ['nodo', 5, 1], ['nodo', 5, 4]);
cose('lupiNc', ['tronchi', 5, 2]);
cose('sciacalliEs', ['tronchi', 4, 2]);
cose('zanniSg', ['pece', 5, 3]);
