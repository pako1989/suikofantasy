// Quello che si vive insieme negli scontri: chi c'era, quale combo si è usata, chi ha rimesso in piedi chi. Solo nella storia principale, senza numeri a schermo.
// Apre conversazioni al falò e scambi di battute dopo lo scontro (testi in src/data/legami.js). Una combo usata ABITUDINE volte diventa un'intesa: una stella in piu, una volta sola.
import { S } from './state.js';
import { DOPO } from './data/legami.js';
import { nuovi } from './maestri.js';
import { nuovi3 } from './data/trii.js';
export const ABITUDINE = 6;
const chiave = (a, b) => [a, b].sort().join('+');
const libro = () => { const L = S.legami ||= {}; for (const k of ['fianco', 'combo', 'salva']) L[k] ||= {}; L.detti ||= []; L.intese ||= []; return L; };
const piu = (o, k) => o[k] = (o[k] || 0) + 1;
// Prima e dopo ogni mossa: chi era sotto un quarto dei PV (o a terra) ed è stato curato da un altro
export const foto = core => core.units.filter(u => !u.side && !u.fermo && u.pv < u.maxPv * .25).map(u => [u, u.pv]);
export function mossa(core, u, a, F) {
  if (S.storia || u.side) return; const L = libro(), o = core.uniti ||= [];
  if (a.k === 'combo') { if (!a.combo.terzo) piu(L.combo, a.combo.id); o.push('combo:' + a.combo.id); }
  for (const [v, pv] of F) if (v !== u && v.pv > pv && S.roster[v.id] && S.roster[u.id]) { piu(L.salva, `${u.id}:${v.id}`); o.push(`salva:${u.id}:${v.id}`); }
}
// A scontro vinto: { intese: combo con una stella in piu, parole: due battute o niente }
export function vinto(core) {
  if (S.storia) return { intese: [] }; const L = libro(), Q = core.units.filter(u => !u.side && u.pv > 0 && S.roster[u.id]).map(u => u.id), o = [...core.uniti || []], intese = [];
  Q.forEach((a, i) => Q.slice(i + 1).forEach(b => { if (piu(L.fianco, chiave(a, b)) >= 10) o.push('fianco:' + chiave(a, b)); }));
  for (const id in L.combo) if (L.combo[id] >= ABITUDINE && !L.intese.includes(id)) { L.intese.push(id); const b = S.bond ||= {}; if ((b[id] || 0) < 3) { b[id] = (b[id] || 0) + 1; intese.push(id); } }
  if (core.detto) { L.parla ||= {}; for (const k of core.detto) piu(L.parla, k); }
  if (core.coperto) { L.copre ||= {}; piu(L.copre, `${core.coperto.q.id}:${core.coperto.v.id}`); }
  const k = o.find(q => DOPO[q] && !L.detti.includes(q)); if (k) L.detti.push(k); return { intese, parole: k && DOPO[k], lezioni: [...new Set(nuovi(Q).flat())], trii: nuovi3(Q) };
}
