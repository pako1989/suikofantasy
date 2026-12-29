// Le battute già lette, storia per storia: servono a «Salta» (src/ui.js). Di ognuna si tiene una sigla di quattro lettere, mai il testo; si ricordano nel profilo, non nella partita.
// Si scrive ogni tanto e a fine scena, non a ogni battuta. Prova: test/salta.cjs.
import { S, store, profiloAttivo } from './state.js';
const K = id => 'suikofantasy.' + (id || 'princ') + '.lette', AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
export const sigla = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return AZ[h & 63] + AZ[h >>> 6 & 63] + AZ[h >>> 12 & 63] + AZ[h >>> 18 & 63]; };
let di = '', L = null, chi = '', nuove = 0;
function apri() { const k = profiloAttivo().id + '/' + (S.storia || ''); if (L && k === di) return L; fissa(); di = k; chi = S.storia; const t = store.get(K(chi)) || ''; L = new Set(); for (let i = 0; i + 4 <= t.length; i += 4) L.add(t.slice(i, i + 4)); return L; }
export const letta = t => apri().has(sigla(t));
export function segnaLetta(t) { const s = sigla(t); if (apri().has(s)) return; L.add(s); if (++nuove >= 20) fissa(); }
export function fissa() { if (!nuove || !L) return; nuove = 0; store.set(K(chi), [...L].join('')); }
addEventListener('pagehide', fissa); document.addEventListener('visibilitychange', () => { if (document.hidden) fissa(); });
