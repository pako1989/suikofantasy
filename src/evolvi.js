// Le tecniche che cambiano con l'uso (dati in src/data/evolvi.js): si contano gli usi negli scontri della storia principale, e dopo un po' si sceglie una di due strade. Si può cambiare idea quando si vuole.
// Nella partita: S.roster[id].usi = { tecnica: volte }, S.roster[id].evo = { tecnica: 1 | 2 }. In battaglia arriva già la versione scelta: la traduce skillsOf() in state.js.
import { S } from './state.js';
import { SKILLS, CHARS } from './data/chars.js';
import { EVOLVE } from './data/evolvi.js';
// Va chiamata quando tutti i capitoli hanno messo le loro tecniche (main.js)
export function preparaTecniche() { for (const k in EVOLVE) EVOLVE[k].forEach(([name, mod, d], i) => { SKILLS[`${k}_${i + 1}`] = { ...SKILLS[k], name, ...mod, d, da: k }; }); }
const base = k => SKILLS[k]?.da || k;
// Chi arriva tardi nella storia ci mette meno: è già bravo
export const servono = id => Math.max(4, 12 - Math.max(0, S.roster[id].lv - 8));
export const manca = (id, k) => Math.max(0, servono(id) - (S.roster[id].usi?.[base(k)] || 0));
export const cambia = (id, k) => !S.storia && !!EVOLVE[base(k)] && CHARS[id].sk.some(([q]) => q === base(k));
export const scelta = (id, k) => S.roster[id].evo?.[base(k)] || 0;
export const strade = k => [base(k), `${base(k)}_1`, `${base(k)}_2`];
export function scegli(id, k, n) { const m = S.roster[id]; m.evo ||= {}; if (n) m.evo[base(k)] = n; else delete m.evo[base(k)]; (m.visto ||= {})[base(k)] = 1; }
// Quelle pronte che non si sono ancora guardate: il segno accanto a «Tecniche»
export const pronte = id => !S.storia && S.roster[id] ? CHARS[id].sk.filter(([k, lv]) => EVOLVE[k] && lv <= S.roster[id].lv && !manca(id, k) && !S.roster[id].visto?.[k]).map(([k]) => k) : [];
// Una mossa negli scontri: restituisce la tecnica se è pronta a cambiare proprio adesso
export function usa(u, a) { if (S.storia || u.side || a.k !== 'sk' || !S.roster[u.id] || !cambia(u.id, a.id)) return null; const m = S.roster[u.id], k = base(a.id), prima = manca(u.id, k); m.usi ||= {}; if (prima) m.usi[k] = (m.usi[k] || 0) + 1; return prima && !manca(u.id, k) ? k : null; }
