// Imparare da un compagno (dati in src/data/maestri.js). Una cosa sola per volta, e si può cambiare quando si vuole: S.roster[id].imp = chi l'ha insegnata.
// In battaglia arriva da skillsOf() in state.js come `<tecnica>_m`: è uguale all'originale, ma costa di più a chi non ce l'ha nel sangue. Resta anche se chi l'ha insegnata se ne va.
import { S } from './state.js';
import { SKILLS, CHARS } from './data/chars.js';
import { INSEGNA } from './data/maestri.js';
export const LEZIONI = 20; // scontri vinti fianco a fianco (S.legami.fianco)
// Va chiamata quando tutti i capitoli hanno messo le loro tecniche (main.js)
export function preparaMaestri() { for (const id in INSEGNA) { const k = INSEGNA[id][0], s = SKILLS[k]; SKILLS[k + '_m'] = { ...s, ...s.kind === 'arte' ? { pe: Math.round(s.pe * 1.35) } : { ps: s.ps + 10 }, da: k, maestro: id }; } }
const fianco = (a, b) => S.legami?.fianco?.[[a, b].sort().join('+')] || 0;
// Chi può insegnare qualcosa a `id`: i compagni che ci sono ancora, e chi gli ha già insegnato
export const maestri = id => S.storia || !INSEGNA[id] ? [] : Object.keys(INSEGNA).filter(m => m !== id && (S.roster[m] && fianco(id, m) >= LEZIONI || S.roster[id].imp === m) && !CHARS[id].sk.some(([k]) => k === INSEGNA[m][0]));
export function impara(id, m) { if (m) S.roster[id].imp = m; else delete S.roster[id].imp; }
// Le coppie arrivate adesso, a scontro vinto: [chi impara, chi insegna]
export const nuovi = Q => S.storia ? [] : Q.flatMap((a, i) => Q.slice(i + 1).filter(b => INSEGNA[a] && INSEGNA[b] && fianco(a, b) === LEZIONI).map(b => [a, b]));
