// «Che cosa c'è adesso»: le cose facoltative pronte in questo momento, in un posto solo (Diario, scheda Storia). Ogni sistema del gioco dice già se ha qualcosa di nuovo: qui si raccoglie e basta.
// cose(): [{ k: di che tipo è, ora: 1 se più avanti potrebbe cambiare (le altre aspettano, e nel Diario stanno piegate), g: gruppo, t: frase, map, id: dove portano le luci della guida, chi: di chi aprire la scheda in Tecniche }]. Solo nella storia principale. Prova test/daffare.cjs.
import { S } from './state.js';
import { CHARS, SKILLS } from './data/chars.js';
import { MAPS } from './data/maps.js';
import { resta, adatti } from './data/capaci.js';
import { avuti, ne, perse } from './data/schizzi.js';
import { pronteI } from './data/intanto.js';
import { nuoviB } from './data/bacheca.js';
import { nuoviG } from './data/gazzetta.js';
import { nuoviE, EDICOLE } from './data/gazzetta2.js';
import { nuoveC } from './data/cose.js';
import { novelle } from './data/oggi.js';
import { nuoviC, tornati } from './data/commissioni.js';
import { pronta, maturo, fatte } from './data/cantiere.js';
import { cisono, migliore } from './data/tavolo.js';
import { ritorni } from './data/tracce.js';
import { chatsNow } from './data/chats.js';
import { nuovi, racconti } from './occhi.js';
import { pronte } from './evolvi.js';
import { verso } from './guida.js';
import { maestri } from './maestri.js';
// I tipi che chi gioca ha scelto di non vedere più in elenco (S.flags.basta); nascosti() li rimette
export const via = k => !!S.flags.basta?.[k], basta = k => { (S.flags.basta ||= {})[k] = 1; }, nascosti = () => Object.keys(S.flags.basta || {}), rimetti = () => { delete S.flags.basta; };
const F = k => !!S.flags[k], quanti = (n, uno, molti) => n === 1 ? uno : `${n} ${molti}`, lista = L => L.length > 1 ? `${L.slice(0, -1).join(', ')} e ${L.at(-1)}` : L[0], nome = k => CHARS[k].name;
export function cose() {
  if (S.storia || !S.map) return []; const L = [], metti = (k, g, t, o) => { if (!via(k)) L.push({ k, g, t, ...o }); };
  // Chi è stato aiutato e adesso ha qualcosa da dire: si dice dove, non chi
  const R = {}; for (const t of ritorni()) (R[t.map] ||= []).push(t);
  for (const m in R) if (MAPS[m]) metti('ritorni', 'In giro', `${MAPS[m].name}: ${R[m].length === 1 ? 'una persona che conoscete vuole' : `${R[m].length} persone che conoscete vogliono`} parlarvi.`, { map: m, id: R[m][0].id });
  // L'ostacolo di questo posto, se lo si è già guardato e fra i compagni c'è chi può farcela (data/capaci.js)
  const o_ = resta(S.map); if (o_) metti('ostacolo', 'Qui', `${o_.t}: ${adatti(S.map).length ? 'qualcuno in squadra può pensarci' : 'in squadra non c\'è nessuno di adatto, fra gli altri compagni sì'}.`, { map: S.map, id: 'capace' });
  // Che cosa fanno i compagni da un'altra parte, in questa città (data/intanto.js)
  for (const q of pronteI(S.map)) metti('intanto', 'Qui', `Intanto, ${q.t}: ${quanti(q.chi.filter(([k]) => CHARS[k]).length, 'un compagno', 'compagni')} da andare a vedere.`, { intanto: q.id });
  // Uno schizzo trovato: dove sia il posto lo dice solo il disegno, ma se ci si è dentro lo si avverte (data/schizzi.js)
  const Z = avuti().filter(q => ne(q.id) === 1 && !perse().includes(q)), z = Z.filter(q => q.qui[0] === S.map); if (z.length) metti('schizzi', 'Qui', 'Questo posto somiglia a uno degli schizzi che hai nel Diario, fra le lettere.'); else if (Z.length) metti('schizzi', 'In giro', `${quanti(Z.length, 'Uno schizzo', 'schizzi')} da riconoscere: nel Diario, fra le lettere.`);
  if (F('cap2') && perse().length) metti('schizzi', 'Alla Rocca', 'Sulla strada che porta al Varco qualcuno ha lasciato una scatola di latta.', { map: 'rocca', id: 'sz_rocca' });
  // Le edicole: quella del posto in cui si è, e le altre solo se ci si è già fermati una volta e la strada è aperta
  for (const m in EDICOLE) if (nuoviE(m).length && (m === S.map || F('edi_' + m) && verso(S.map, m))) metti('edicola', m === S.map ? 'Qui' : 'In giro', `${MAPS[m].name}: all'edicola c'è un numero mai letto.`, { map: m, id: 'edicolaG' });
  if (F('cap2') && !F('soglia1')) {
    const B = [], b = nuoviB().length, g = nuoviG().length, v = tornati(), c = nuoviC(); if (v) B.push(`${lista(v.chi.map(nome))} di ritorno`); else if (c) B.push(quanti(c, 'una commissione da affidare', 'commissioni da affidare')); if (b) B.push(quanti(b, 'un biglietto nuovo', 'biglietti nuovi')); if (g) B.push('la Gazzetta');
    if (B.length) metti('bacheca', 'Alla Rocca', `In bacheca: ${lista(B)}.`, { map: 'rocca', id: 'sugheroB' });
    const a = novelle('rocca'); if (a.length) metti('oggi', 'Alla Rocca', `${quanti(a.length, 'Una persona ha', 'persone hanno')} qualcosa di nuovo da dire.`, { map: 'rocca', id: a[0].id || a[0].look });
    if (pronta()) metti('progetti', 'Alla Rocca', 'Al tavolo dei progetti: le mani bastano per costruire qualcosa.', { map: 'rocca', id: 'progettiRc' });
    if (fatte().includes('serra') && maturo()) metti('orto', 'Alla Rocca', 'Nell\'orto coperto: c\'è da raccogliere.', { map: 'rocca', id: 'op_serra' });
    const n = cisono().filter(s => migliore(s) === undefined).length; if (n) metti('rompicapi', 'Alla Rocca', `Al tavolo dei rompicapi: ${quanti(n, 'uno schema mai risolto', 'schemi mai risolti')}.`, { map: 'rocca', id: 'rompicapoB' });
    const u = nuoveC().length; if (u) metti('nicchia', 'Alla Rocca', `Nella nicchia: ${quanti(u, 'una cosa vostra da guardare', 'cose vostre da guardare')}.`, { map: 'rocca', id: 'nicchiaC' });
  }
  const q = chatsNow().length, o = nuovi().length, r = racconti().length, Q = [q && quanti(q, 'una conversazione', 'conversazioni'), o && quanti(o, 'un ricordo da rivivere', 'ricordi da rivivere'), r && quanti(r, 'un racconto', 'racconti')].filter(Boolean); if (Q.length) { const qui = MAPS[S.map]?.save ? S.map : F('cap2') ? 'rocca' : null; metti('cristallo', 'Al cristallo, riposando', `${lista(Q)}.`, qui ? { map: qui, id: 'salvataggio' } : {}); }
  // Le tecniche: in quattro o più si dice solo quanti sono, e il menu si apre sul primo
  const P = Object.keys(S.roster).filter(k => pronte(k).length), M = Object.keys(S.roster).filter(k => !S.roster[k].imp && maestri(k).length);
  if (P.length > 3) metti('strade', 'Dal menu', `${P.length} compagni possono scegliere come cambia una tecnica.`, { chi: P[0] }); else for (const k of P) metti('strade', 'Dal menu', `${nome(k)} può scegliere come cambia ${lista(pronte(k).map(s => SKILLS[s].name))}.`, { chi: k });
  if (M.length > 3) metti('maestri', 'Dal menu', `${M.length} compagni possono imparare una cosa da un altro.`, { chi: M[0] }); else for (const k of M) metti('maestri', 'Dal menu', `${nome(k)} può imparare una cosa da ${maestri(k).length > 3 ? `${maestri(k).length} compagni` : maestri(k).map(nome).join(' o da ')}.`, { chi: k });
  for (const x of L) { x.t = x.t[0].toUpperCase() + x.t.slice(1); x.ora = x.g === 'Qui' || ['ritorni', 'oggi'].includes(x.k) ? 1 : 0; } return [...L.filter(x => x.g === 'Qui'), ...L.filter(x => x.ora && x.g !== 'Qui'), ...L.filter(x => !x.ora)];
}
