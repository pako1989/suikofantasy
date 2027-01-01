// Che cosa sa fare la squadra che combatte: elementi, cure, chi rialza, chi rallenta, chi colpisce da lontano, combo pronte. Lo mostra la scheda Gruppo del menu. Prova: test/comodo.cjs.
import { S, skillsOf } from './state.js';
import { CHARS, SKILLS, COMBOS, ELEM } from './data/chars.js';
import { TRII, pronto3 } from './data/trii.js';
const mosse = id => [...skillsOf(id), CHARS[id].ris].map(k => SKILLS[k]).filter(Boolean), cura = s => s.heal || s.healPct;
const VOCI = [['Cura', s => cura(s) && s.target !== 'self'], ['Rialza chi cade', s => s.revive], ['Protegge', s => s.buff === 'scudo' && (s.area || s.target !== 'self')], ['Fa perdere tempo', s => s.pow && (s.delay || s.slow)], ['Colpisce in tanti', s => s.pow && s.area]];
export const combo = P => COMBOS.filter(c => c.pair.every(k => P.includes(k)) && !(c.tranne && c.tranne === S.storia) && (!c.solo || c.solo === S.storia));
// { el: { elemento: [chi] }, voci: [[che cosa, [chi]]], combo }
export function sa(P = S.party) {
  const M = P.map(id => [id, mosse(id)]), chi = f => M.filter(([, L]) => L.some(f)).map(([id]) => id), el = {};
  for (const k of Object.keys(ELEM)) { const L = chi(s => s.pow && s.el === k); if (L.length) el[k] = L; }
  return { el, voci: VOCI.map(([t, f]) => [t, chi(f)]), combo: combo(P), trii: TRII.filter(c => c.tre.every(k => P.includes(k)) && pronto3(c)) };
}
export function riassunto(esc, P) {
  const R = sa(P), nomi = L => L.map(k => esc(CHARS[k].name)).join(', '), tutti = Object.keys(ELEM).filter(k => k !== 'luce' || R.el.luce);
  return `<h3>Che cosa sa fare questa squadra</h3><p class="elem">${tutti.map(k => R.el[k] ? `<span style="color:${ELEM[k][1]}">${ELEM[k][0]}</span>` : `<s>${ELEM[k][0]}</s>`).join('')}</p>${R.voci.map(([t, L]) => `<p>${t}: ${L.length ? `<b>${nomi(L)}</b>` : '<i>nessuno</i>'}</p>`).join('')}<p>Combo: ${R.combo.length ? `<b>${R.combo.map(c => esc(c.name)).join(', ')}</b>` : '<i>nessuna</i>'}</p>${R.trii.length ? `<p>In tre: <b>${R.trii.map(c => esc(c.name)).join(', ')}</b></p>` : ''}`;
}
