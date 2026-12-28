// Mappe e campi di battaglia di «Cose spaiate», capitolo 3. Hanno tutte un nome che finisce in Ns. Molte sono copie dei luoghi di «Rotta Malanotte», qualche anno dopo.
import { M, MAPS, ARENAS, arena } from './maps.js';
import { stanza } from './maps19.js';
import './maps10.js';
import '../art/props54.js';
import '../art/props52.js';
const via = { chests: [], exits: [], doors: [], foes: [], save: undefined }, NEVE = ['pinoN', 'pinoN2', 'pinoN3', 'pinoN', 'seccoN'];
// Una copia con qualcosa in più e qualcosa in meno (togli: id o tipo d'arredo)
const copia = (m, o, metti = [], togli = []) => ({ ...MAPS[m], ...via, ...o, build: () => { const q = MAPS[m].build(); return { ...q, props: [...q.props.filter(p => !togli.includes(p[3]?.id) && !togli.includes(p[0])), ...metti] }; } });
Object.assign(MAPS, {
  naveNs: copia('naveD', { env: 'salpaD', save: [18.6, 11.8] }),
  mercatoNs: copia('mercatoD', { save: [10, 13.6] }, [['bancoNs', 21, 17.6, { id: 'banco' }], ['ormeggioNs', 13.6, 16.2, { id: 'ormeggio' }], ['palloniNs', 24.8, 11.4, { id: 'pallone' }]], ['naveM']),
  piniNs: { name: 'I Sei Pini', theme: 'neve', env: 'brinaS', music: 'brina', ...via, build: () => { const m = new M(28, 22, 'T'); m.blob(14, 12, 9.4, 6.6, 'n').blob(14, 12, 3.6, 2.2, 'v').forest(NEVE, 61, .62, 'n'); for (const [x, y] of [[7.4, 7.6], [11.4, 6.4], [17, 6.4], [21, 7.8]]) m.put(['pinoN', x, y]); m.put(['elencoNs', 14, 7.4, { id: 'elenco' }], ['cimaNs', 9.4, 11.6, { id: 'cima' }], ['fuocoNs', 18.4, 13.4, { id: 'fuoco' }], ['cumulo', 7.6, 14.6], ['cassa', 20.6, 10.6]); return m.out(); }, save: [14, 15.4] },
  osteriaNs: copia('osteriaD', { save: [15.6, 12] }, [['sediaNs', 15.6, 9.2, { id: 'sedia' }], ['letteraNs', 9.6, 4.2, { id: 'lettera' }], ['registroNs', 17.6, 10.6, { id: 'registro' }]], ['formaD', 'forma']),
  treNs: { name: 'Treluci', theme: 'neve', env: 'brinaS', music: 'ninna', ...via, build: () => {
    const m = new M(42, 30, 'T'); m.blob(21, 16, 17, 10, 'n').rect(12, 11, 18, 9, 'v').blob(8, 21, 6, 4, 'n').path([[21, 20], [21, 26]], 3, 'n').forest(NEVE, 17, .6, 'n');
    return m.put(['naveM', 7.4, 18.6, { id: 'naveNsP' }], ['casaK2', 14, 9.6], ['casaK', 21, 8.4], ['casaK2', 28, 10], ['capanna', 34, 14], ['caselloF', 31, 21.6], ['lumeD1', 16, 13.6, { id: 'lume1' }], ['lumeD1', 21, 12.6, { id: 'lume2' }], ['lumeD1', 26, 13.6, { id: 'lume3' }], ['pozzo', 28.6, 16.4], ['falo', 24.6, 17, { id: 'falo' }], ['pancaNs', 22.6, 20, { id: 'pancaNs' }], ['libriNs', 28, 20.6, { id: 'libri' }], ['cumulo', 31.6, 15], ['cumulo', 9, 14], ['staccionata', 33, 17.6], ['fieno', 36, 16.6]).out(); },
    doors: [{ x: 28, y: 10, to: 'cantinaNs', tx: 7, ty: 8.6, dir: 'up' }], save: [18, 20.6] },
  cantinaNs: { ...stanza('La cantina di Treluci', 17, 11, 'memoria', 'treNs', [28, 11.6], [['formeNs', 7.6, 4, { id: 'cantina' }], ['barile', 1.8, 4.4], ['barile', 1.8, 8.2], ['sacchi', 14, 4.4], ['lanterna', 11.6, 3.8], ['lanterna', 3.4, 3.8], ['cassa', 14.4, 8.2]], 'internoN'), fuori: 'neve' },
});
Object.assign(ARENAS, {
  ponteNs: { ...ARENAS.ponteD, env: 'salpaD' },
  rosaNs: arena('neve', 'treluciD', 'n', m => m.put(['lumeD0', 4, 3.6], ['lumeD0', 8, 3.4], ['lumeD0', 12, 3.6], ['cumulo', 13, 11], ['cumulo', 2.4, 10.6]), NEVE, 'n'),
});
