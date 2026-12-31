// Quali spiegazioni dare all'inizio di uno scontro (testi in src/data/lezioni.js). Poche per volta: prima quello che riguarda proprio questo scontro, al massimo tre righe; il resto aspetta il prossimo.
// Quelle già lette si ricordano per profilo, non per partita: chi comincia un'altra storia non le rilegge da capo. Obiettivi e abitudini dei nemici invece si ripetono a ogni partita, perché il testo cambia.
import { S, opts, store } from './state.js';
import { esc, auto } from './ui.js';
import { ENEMIES } from './data/chars.js';
import { LEZIONI } from './data/lezioni.js';
export const RIGHE = 3;
const CHIAVE = 'suikofantasy.lezioni', leggi = () => { try { return JSON.parse(store.get(CHIAVE) || '{}'); } catch { return {}; } };
export const lette = leggi;
const nuova = (q, v) => !q.solo && !v[q.id] && !S.flags['nota_' + q.id];
export function spiega(core) {
  if (core.f.tut || auto.on || location.hash === '#prova' && !auto.lezioni) return [];
  const v = leggi(), o = [], m = core.meta, metti = L => { if (o.length && o.length + L.length > RIGHE) return false; o.push(...L); return true; };
  if (core.reg && !S.flags['nota_regola_' + core.id] && metti([`<b>${core.reg.t}</b>. ${core.reg.d}`])) S.flags['nota_regola_' + core.id] = 1; // la regola di un capo viene prima di tutto
  if (m && !S.flags['nota_meta_' + m.k] && metti([m.spiega])) S.flags['nota_meta_' + m.k] = 1;
  for (const k of new Set(core.units.filter(u => u.side && u.nota).map(u => u.kind))) if (!S.flags['nota_' + k] && metti([`<b>${esc(ENEMIES[k].name)}</b>. ${ENEMIES[k].nota}`])) S.flags['nota_' + k] = 1;
  for (const q of LEZIONI) if (S.flags['nota_' + q.id]) v[q.id] = 1; // partite cominciate prima che si ricordassero per profilo
  const segna = q => { v[q.id] = 1; S.flags['nota_' + q.id] = 1; };
  for (const q of LEZIONI) if (q.qui && nuova(q, v) && q.se(core) && metti(q.L)) segna(q);
  if (!o.length) { const q = LEZIONI.find(q => !q.qui && nuova(q, v) && (!q.se || q.se(core)) && (q.id !== 'intenti' || opts.intenti)); if (q) { o.push(...q.L); segna(q); } }
  store.set(CHIAVE, JSON.stringify(v)); return o;
}
// Per le Opzioni: quelle di sempre, e quelle particolari solo dopo averle incontrate
export const elenco = () => { const v = leggi(); return LEZIONI.filter(q => !q.qui || v[q.id]); };
