// Che cosa conviene indossare: dà un voto a ogni oggetto per chi lo porta, e veste uno o tutti con il meglio che c'è.
import { ITEMS } from './data/chars.js';
import { EFF } from './data/doni.js';
import { S, stats, give } from './state.js';
const POSTI = ['arm', 'acc'];
// Il voto dipende da come combatte: a chi picchia serve l'attacco, a chi lancia arti la magia
export function voto(id, k) { const it = ITEMS[k]; if (!it) return 0; const m = S.roster[id], prima = m[it.slot]; m[it.slot] = null; const s = stats(id); m[it.slot] = prima; const a = s.atk / (s.atk + s.mag), P = { pv: .12, pe: .04, atk: 1.7 * a, mag: 1.7 * (1 - a), dif: .7, res: .7, vel: 2 }; let v = it.grant ? 5 : 0; for (const q in it.mod || {}) v += it.mod[q] * (P[q] ?? 1); return it.dono && !(EFF[it.dono].arti && a > .5) ? v * 1.12 : v; } // un effetto vale qualcosa, non più dei numeri
// Le mosse da fare: [chi, posto, oggetto, da chi]. Con riserve si prende anche da chi non combatte
export function consiglio(chi, riserve) {
  const zaino = {}, porta = {}; for (const k in S.items) if (ITEMS[k].slot) zaino[k] = S.items[k]; for (const id in S.roster) porta[id] = { arm: S.roster[id].arm, acc: S.roster[id].acc }; const L = [], altri = riserve ? Object.keys(S.roster).filter(id => !chi.includes(id)) : [];
  for (const id of chi) for (const p of POSTI) {
    let b = porta[id][p], bv = b ? voto(id, b) : 0, da = null; for (const k in zaino) if (zaino[k] > 0 && ITEMS[k].slot === p && voto(id, k) > bv + .01) { b = k; bv = voto(id, k); da = null; } for (const q of altri) { const k = porta[q][p]; if (k && voto(id, k) > bv + .01) { b = k; bv = voto(id, k); da = q; } }
    if (b === porta[id][p]) continue; const via = porta[id][p]; if (via) zaino[via] = (zaino[via] || 0) + 1; if (da) porta[da][p] = null; else zaino[b]--; porta[id][p] = b; L.push([id, p, b, da]);
  }
  return L;
}
export function vesti(chi, riserve) {
  const L = consiglio(chi, riserve); for (const [id, p, k, da] of L) { const m = S.roster[id]; if (m[p]) give(m[p]); if (da) S.roster[da][p] = null; else give(k, -1); m[p] = k; }
  for (const id in S.roster) { const m = S.roster[id], n = stats(id); m.pv = Math.min(n.pv, m.pv); m.pe = Math.min(n.pe, m.pe); } return L;
}
