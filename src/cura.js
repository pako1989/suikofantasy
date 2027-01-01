// Cura il gruppo con un tocco: sceglie da sé quali oggetti usare, senza sprecarli, per riportare tutti sopra il 60%
import { S, stats } from './state.js';
import { ITEMS } from './data/chars.js';
const SOGLIA = .6, FILA = ['heal', 'healall', 'revive', 'pe', 'ps', 'bomb'];
// Gli oggetti da usare sempre nello stesso ordine, nello zaino e negli scontri: prima i PV, poi il resto, dal più piccolo al più grande
export const inOrdine = (a, b) => FILA.indexOf(ITEMS[a].use) - FILA.indexOf(ITEMS[b].use) || (ITEMS[a].v || 0) - (ITEMS[b].v || 0);
export function pianoCura() {
  const scorte = Object.keys(S.items).filter(k => ITEMS[k]?.use === 'heal' && S.items[k] > 0).map(k => ({ k, v: ITEMS[k].v, n: S.items[k] })).sort((a, b) => a.v - b.v), pv = Object.fromEntries(S.party.map(k => [k, S.roster[k].pv])), max = Object.fromEntries(S.party.map(k => [k, stats(k).pv])), usati = {};
  for (;;) {
    const giu = S.party.filter(k => pv[k] / max[k] < SOGLIA).sort((a, b) => pv[a] / max[a] - pv[b] / max[b])[0], ci = scorte.filter(s => s.n); if (!giu || !ci.length) break;
    const manca = max[giu] - pv[giu], s = ci.filter(q => q.v <= manca * 1.2).at(-1) || ci[0]; s.n--; usati[s.k] = (usati[s.k] || 0) + 1; pv[giu] = Math.min(max[giu], pv[giu] + s.v);
  }
  const L = Object.entries(usati); return L.length ? { pv, usati, testo: 'Cura il gruppo: ' + L.map(([k, n]) => `${ITEMS[k].name} ×${n}`).join(', ') } : null;
}
export function curaGruppo(p) { for (const k in p.pv) S.roster[k].pv = p.pv[k]; for (const k in p.usati) { S.items[k] -= p.usati[k]; if (S.items[k] <= 0) delete S.items[k]; } }
