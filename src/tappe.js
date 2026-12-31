// I segnalibri delle storie a parte: il gioco li mette da solo mentre si gioca, all'inizio di ogni parte e nell'ultimo momento libero prima di una scelta che lascia un segno.
// A storia finita «Riparti da…» (Altre storie) riapre da lì. Stanno in due posti: `tappe+` è il giro in corso, `tappe` l'ultimo giro finito. Non toccano i salvataggi.
// S.tappe: quanti segnalibri ha già messo questa partita. Prova: test/tappe.cjs.
import { S, store, copia, chiave, conserva } from './state.js';
const K = (id, w = '') => 'suikofantasy.' + id + '.tappe' + w;
// Come si chiamano le parti: [segnale, nome, quanto vale all'inizio, quante sono]. Le storie che qui non ci sono si dividono secondo l'obiettivo: «Parte N»
export const UNITA = {
  borgo: ['giorno', 'Giorno', 1, 7], recita: ['atto', 'Atto', 0, 3], coperto: ['giornoCu', 'Giorno', 1, 4], carovana: ['tappaCv', 'Tappa', 0, 9], fratelli: ['capFb', 'Parte', 1, 9], smemora: ['capOb', 'Parte', 1, 9], trasloco: ['capTc', 'Parte', 1, 9], centralino: ['notteLz', 'Parte', 1, 9], carta: ['giornoCb', 'Giorno', 1, 9], drago: ['stagDr', 'Stagione', 0, 4], muro: ['giornoMu', 'Giorno', 0, 3],
  conti: ['giornoBu', 'Giorno', 0, 4], guado: ['notteMp', 'Notte', 0, 3], bugie: ['giornoSl', 'Giorno', 0, 3], orme: ['tappaRn', 'Tappa', 0, 3], fabbro: ['giornoGf', 'Giorno', 0, 3], zuppa: ['giornoFs', 'Giorno', 0, 3], esame: ['giornoOt', 'Giorno', 0, 3], casa: ['attoAs', 'Parte', 0, 6], debito: ['tappaDb', 'Tappa', 0, 3], scuse: ['giornoSk', 'Giorno', 0, 3], fila: ['attoFl', 'Notte', 0, 3], ese1: ['giornoEs', 'Giorno', 0, 3],
  spai2: ['attoDl', 'Parte', 0, 3], spai3: ['attoNs', 'Tappa', 0, 4], spai4: ['attoUf', 'Parte', 0, 2], spai5: ['attoPa', 'Parte', 0, 5], legno: ['attoVq', 'Parte', 0, 4], cronaca: ['attoVu', 'Parte', 0, 5], ferro: ['attoFd', 'Parte', 0, 4], programma: ['attoFp', 'Tappa', 0, 4], tacca: ['attoMt', 'Giorno', 0, 4], polvere: ['attoSg', 'Parte', 0, 4], correre: ['attoNc', 'Parte', 0, 6], bandiera: ['attoQr', 'Notte', 0, 4], oca: ['attoOc', 'Parte', 0, 6], giganti: ['attoGg', 'Parte', 0, 4], posa: ['attoPs', 'Parte', 0, 6], maschere: ['attoCn', 'Giorno', 0, 3], nome: ['attoPn', 'Parte', 0, 3], tavola: ['attoVt', 'Giorno', 1], traduttrice: ['attoTr', 'Parte', 0, 5], orecchio: ['attoAo', 'Parte', 0, 8], scelte: ['attoSz', 'Parte', 0, 5], cinque: ['attoKc', 'Parte', 0, 5],
};
// Un segnalibro è una partita intera, ma dal secondo in poi si scrive solo quello che cambia rispetto al primo: { s: messi, x: tolti, d: dentro }
const og = v => v && typeof v === 'object' && !Array.isArray(v);
export function cambia(a, b) { const o = {}; for (const k in b) { const t = JSON.stringify(b[k]); if (k in a && JSON.stringify(a[k]) === t) continue; if (og(a[k]) && og(b[k])) (o.d ||= {})[k] = cambia(a[k], b[k]); else if (t !== undefined) (o.s ||= {})[k] = b[k]; } for (const k in a) if (!(k in b)) (o.x ||= []).push(k); return o; }
export function rimetti(a, o) { const b = { ...a, ...o.s }; for (const k of o.x || []) delete b[k]; for (const k in o.d) b[k] = rimetti(a[k], o.d[k]); return b; }
const leggi = (id, w) => { try { const q = JSON.parse(store.get(K(id, w))); return q?.p && Array.isArray(q.L) ? q : null; } catch { return null; } };
let libero = null, sospeso = null, messo = null;
const vale = () => S.storia && !/^(giro|occhi)$/.test(S.storia) && !S.flags.finita;
const parte = d => { const u = UNITA[d.storia]; if (!u) return d.obj ? { k: d.obj } : null; const n = (d.flags[u[0]] ?? u[2]) - u[2] + 1; return n > u[3] ? { k: 'fine', n: 'Finale' } : { k: n, n: `${u[1]} ${n}` }; };
// Il giro in corso di questa partita. Chi riparte da un punto, o ricarica una partita di prima, tiene solo i segnalibri che aveva già messo
function giro(d) { const q = [leggi(d.storia, '+'), leggi(d.storia)].find(q => q?.p === d.partita); return q ? { ...q, L: q.L.slice(0, d.tappe || 0) } : { p: d.partita, L: [], ...(d.tappe === undefined && { mezzo: 1 }) }; }
function metti(d, scelte) {
  const q = giro(d), L = q.L, P = parte(d), u = L.at(-1); if (!P && !scelte) return; const k = P?.k ?? u?.k ?? '', n = P?.n || `Parte ${u ? u.k === k ? u.n.slice(6) : +u.n.slice(6) + 1 : 1}`;
  S.tappe = L.length + 1; const t = { ...d, tappe: S.tappe }; delete t.capVisto; L.push({ k, n, o: d.obj, m: d.map, ...(scelte && { q: scelte }), d: L.length ? cambia(L[0].d, t) : t }); store.set(K(d.storia, '+'), JSON.stringify(q));
}
// Una scelta conta se la scena in cui si è fatta ha lasciato un segno nella partita
const posa = () => {
  const q = sospeso; sospeso = null; if (!q || JSON.stringify(q.d.flags) === JSON.stringify(S.flags)) return; const g = giro(q.d), u = g.L.at(-1);
  if (u && q.d === messo) { u.q = q.q; store.set(K(q.d.storia, '+'), JSON.stringify(g)); } else metti(q.d, q.q);
};
// Chi gioca è libero di muoversi: alla fine di una scena, o appena entrato in una mappa. È lo stesso momento in cui il gioco salva da solo
export function respira(W) {
  if (!vale() || W.lock) { if (!vale()) libero = sospeso = null; return; } posa(); const h = W.hero, d = JSON.parse(JSON.stringify(S)); if (W.g.keep && h) { const x = [S.x, S.y, S.dir]; W.g.keep(); Object.assign(d, { x: S.x, y: S.y, dir: S.dir }); [S.x, S.y, S.dir] = x; }
  libero = d; const P = parte(d), u = giro(d).L.at(-1); if (P && u?.k !== P.k) { metti(d); messo = d; } d.tappe = S.tappe;
}
// Da ui.choose, durante una scena
export function scelta(W, q, t) { if (!vale() || !W.lock || !libero || libero.partita !== S.partita || !q) return; (sospeso ||= { d: libero, q: [] }).q.push([q, t]); }
export const comincia = () => { S.tappe = 0; libero = sospeso = null; };
// La storia è finita: il giro in corso diventa quello da cui si riparte. Un giro cominciato a metà non ne sostituisce uno intero
export function concludi(id) { if (S.storia !== id) return; posa(); const q = leggi(id, '+'); if (q?.p === S.partita && q.L.length && !(q.mezzo && leggi(id) && !leggi(id).mezzo)) store.set(K(id), JSON.stringify(q)); store.del(K(id, '+')); }
export const tappe = id => leggi(id)?.L || [];
// Prepara la partita di un segnalibro nel salvataggio automatico, e ne dice la chiave
export function riparti(id, i) { const L = tappe(id); if (!L[i]) return null; const d = i ? rimetti(L[0].d, L[i].d) : L[i].d, k = chiave('auto', id); conserva(id); return copia({ ...d, when: Date.now() }, k) ? k : null; }
