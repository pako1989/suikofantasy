// Stato della partita e salvataggi (con versione e copia di riserva)
import { INSEGNA } from './data/maestri.js';
import { CHARS, ITEMS, SKILLS } from './data/chars.js';
import { VERSION as GIOCO } from './version.js';
export const S = {};
export const VERSION = 1;
// Chi si guida: Aren nel gioco, un'altra persona nelle storie da sbloccare (S.storia dice quale, S.eroe chi)
export const eroe = () => S.eroe || 'aren';
export function newGame() {
  for (const k in S) delete S[k];
  Object.assign(S, { v: VERSION, gv: GIOCO, chi: {}, map: 'ufficio', x: 0, y: 0, dir: 'down', partita: Date.now().toString(36), flags: {}, party: [], roster: {}, items: { pozione: 4, tisana: 1 }, gold: 80, time: 0, chests: {}, met: {}, bond: {}, chat: {}, diff: 1, obj: '' });
}
export function addMember(id, lv) { if (S.roster[id]) return; const avg = S.party.length ? Math.round(S.party.reduce((a, k) => a + S.roster[k].lv, 0) / S.party.length) : 1; const e = S.eredita, m = S.roster[id] = { lv: Math.max(lv || avg, e?.lv[id] || 0), xp: 0, wl: Math.max(1, e?.wl[id] || 1), arm: null, acc: null, ps: 20 }; if (e?.arte?.[id]) [m.usi, m.evo] = structuredClone(e.arte[id]); const s = stats(id); m.pv = s.pv; m.pe = s.pe; if (S.party.length < 4) S.party.push(id); }
// Il piatto scelto alla cucina della Rocca vale fino al prossimo pasto
// Un'opera della Rocca già costruita (src/data/cantiere.js)
export const opera = k => !S.storia && !!S.flags.opere?.includes(k);
export const PASTI = { arrosto: { n: 'Arrosto della Lega', d: 'Attacco +10%', mod: { atk: 1.1 } }, zuppa: { n: 'Zuppa di funghi e pazienza', d: 'Magia e Resistenza +10%', mod: { mag: 1.1, res: 1.1 } }, polenta: { n: 'Polenta che non perdona', d: 'PV massimi e Difesa +10%', mod: { pv: 1.1, dif: 1.1 } } };
export function stats(id) {
  const c = CHARS[id], m = S.roster[id], o = {}; for (const k in c.st) o[k] = Math.floor(c.st[k][0] + c.st[k][1] * (m.lv - 1));
  o.atk += (m.wl - 1) * 4; o.mag += (m.wl - 1) * 3; for (const s of ['arm', 'acc']) if (m[s]) for (const k in ITEMS[m[s]].mod) o[k] += ITEMS[m[s]].mod[k];
  if (S.pasto && PASTI[S.pasto]) for (const k in PASTI[S.pasto].mod) o[k] = Math.round(o[k] * PASTI[S.pasto].mod[k]);
  for (const k of m.perle || []) for (const s in ITEMS[k]?.per || {}) o[s] = Math.round(o[s] * (1 + ITEMS[k].per[s] / 100)); o.mov = c.mov + (ITEMS[m.acc]?.dono === 'passi' ? 1 : 0); o.rng = c.rng; return o;
}
// Perle legate all'arma: quante ne regge (una, poi due dal livello 3 e tre dal 5) e che cosa danno in battaglia. Vale un solo elemento, il primo
export const fori = id => { const w = S.roster[id].wl + (opera('mola') ? 1 : 0); return w >= 5 ? 3 : w >= 3 ? 2 : 1; };
export function perleDi(id) { const o = {}; for (const k of S.roster[id]?.perle || []) { const q = ITEMS[k]; if (!q) continue; if (q.el) o.colpoEl ??= q.el; if (q.fiato) o.fiato = (o.fiato || 0) + q.fiato; if (q.sorso) o.sorso = (o.sorso || 0) + q.sorso; } return o; }
export function lega(id, k) { const m = S.roster[id]; m.perle ||= []; if (m.perle.length >= fori(id) || !S.items[k]) return false; m.perle.push(k); give(k, -1); aggiusta(id); return true; }
export function slega(id, i) { const m = S.roster[id], k = m.perle?.splice(i, 1)[0]; if (k) give(k); aggiusta(id); }
const aggiusta = id => { const m = S.roster[id], n = stats(id); m.pv = Math.min(n.pv, m.pv); m.pe = Math.min(n.pe, m.pe); };
// La storia, per una sera, tiene fermo il gruppo
export const bloccato = () => !!(S.flags.gruppoFesta && !S.flags.fuoco);
export const skillsOf = id => { const m = S.roster[id]; const l = CHARS[id].sk.filter(([, v]) => v <= m.lv).map(([k]) => m.evo?.[k] && SKILLS[`${k}_${m.evo[k]}`] ? `${k}_${m.evo[k]}` : k); for (const s of ['arm', 'acc']) { const g = m[s] && ITEMS[m[s]].grant; if (g) l.push(g); } const q = !S.storia && INSEGNA[m.imp] && INSEGNA[m.imp][0] + '_m'; if (q && SKILLS[q]) l.push(q); return l; };
export const xpNext = lv => Math.round(26 + 17 * lv + 5.5 * lv * lv);
export function gainXp(xp, lvFoe) {
  const ups = []; for (const id in S.roster) { const m = S.roster[id]; const k = Math.max(.2, Math.min(1.8, 1 + (lvFoe - m.lv) * .18)) * (S.party.includes(id) || opera('scuola') ? 1 : .8); m.xp += Math.round(xp * k); const from = m.lv; while (m.xp >= xpNext(m.lv)) { const a = stats(id); m.xp -= xpNext(m.lv); m.lv++; const b = stats(id); m.pv = Math.min(b.pv, m.pv + b.pv - a.pv + 20); m.pe = Math.min(b.pe, m.pe + b.pe - a.pe + 10); } if (m.lv > from) ups.push({ id, from, to: m.lv, sk: CHARS[id].sk.filter(([, v]) => v > from && v <= m.lv).map(([k2]) => SKILLS[k2].name) }); } return ups;
}
export const give = (id, n = 1) => { S.items[id] = (S.items[id] || 0) + n; if (S.items[id] <= 0) delete S.items[id]; };
export const healAll = () => { for (const id in S.roster) { const s = stats(id), m = S.roster[id]; m.pv = s.pv; m.pe = s.pe; } };
const mem = {}; const memoria = { get(k) { try { return localStorage.getItem(k) ?? mem[k] ?? null; } catch { return mem[k] ?? null; } }, set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); return true; } catch { return false; } }, del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch { /* niente memoria */ } } };
const KEY = n => 'suikofantasy.' + n;
// Profili: ognuno ha le sue partite e le sue scoperte (finali, fili). Il primo usa le chiavi di sempre, così chi giocava già non perde nulla; gli altri le hanno con davanti «@<id>.». Le opzioni valgono per tutti.
// Tutto quello che si scrive sul dispositivo passa da qui: chi usa `store` non deve sapere in che profilo si è
const COMUNI = ['opzioni', 'profili'].map(KEY), PRE = KEY('@');
const chiavi = () => { try { return [...new Set([...Object.keys(mem), ...Object.keys(localStorage)])]; } catch { return Object.keys(mem); } };
const leggiProfili = () => { try { const p = JSON.parse(memoria.get(KEY('profili'))), L = p.L.filter(q => q && /^[1-9]\d*$/.test(q.id) && typeof q.n === 'string'); if (L.length) return { attivo: L.some(q => q.id === p.attivo) ? p.attivo : L[0].id, L }; } catch { /* niente profili, o scritti male: si ritrovano dalle partite */ } return { attivo: '1', L: ['1', ...new Set(chiavi().filter(k => k.startsWith(PRE)).map(k => k.slice(PRE.length).split('.')[0]))].map(id => ({ id, n: 'Profilo ' + id })) }; };
let profilo = leggiProfili().attivo;
const dentro = (k, id = profilo) => id === '1' || COMUNI.includes(k) ? k : PRE + id + '.' + k.slice(KEY('').length);
export const store = { get: k => memoria.get(dentro(k)), set: (k, v) => memoria.set(dentro(k), v), del: k => memoria.del(dentro(k)) };
export const MAX_PROFILI = 8, profili = () => leggiProfili().L, profiloAttivo = () => profili().find(q => q.id === profilo) || { id: profilo, n: 'Profilo ' + profilo };
const scriviProfili = (L, attivo = leggiProfili().attivo) => memoria.set(KEY('profili'), JSON.stringify({ attivo, L }));
// Cambiare profilo si può solo dal titolo, quando non c'è una partita aperta
export function usaProfilo(id) { const L = profili(); if (!L.some(q => q.id === id) || !scriviProfili(L, id)) return false; profilo = id; return true; }
export function nuovoProfilo() { const L = profili(); if (L.length >= MAX_PROFILI) return null; let n = 1; while (L.some(q => q.id === '' + n || q.n === 'Profilo ' + n)) n++; const id = '' + n; svuota(id); return scriviProfili([...L, { id, n: 'Profilo ' + n }]) ? id : null; }
export function rinominaProfilo(id, n) { n = n.replace(/\s+/g, ' ').trim().slice(0, 20); return !!n && scriviProfili(profili().map(q => q.id === id ? { ...q, n } : q)); }
// Quello in uso non si può eliminare
export function eliminaProfilo(id) { const L = profili(); if (id === profilo || !L.some(q => q.id === id) || !scriviProfili(L.filter(q => q.id !== id))) return false; svuota(id); return true; }
function svuota(id) { const suo = k => id === '1' ? k.startsWith(KEY('')) && !k.startsWith(PRE) && !COMUNI.includes(k) : k.startsWith(PRE + id + '.'); for (const k of chiavi()) if (suo(k)) memoria.del(k); }
// Guarda dentro un altro profilo senza entrarci: f legge i salvataggi come se fosse quello in uso
export function nelProfilo(id, f) { const prima = profilo; profilo = id; try { return f(); } finally { profilo = prima; } }
// Ogni storia a parte ha i suoi salvataggi, così non tocca quelli del gioco
export const posto = (slot, d = S) => d.storia ? d.storia + '.' + slot : slot;
// Capitolo di un salvataggio del gioco principale; 0 nelle storie a parte
export const capitolo = d => { if (d.storia) return 0; for (let n = 5; n > 1; n--) if (d.flags?.['cap' + n]) return n; return 1; };
const scrivi = (k, d) => { const old = store.get(KEY(k)); if (old) store.set(KEY(k) + '.bak', old); return store.set(KEY(k), d); };
// I posti di ogni storia: auto (cambio di zona), 1 (cristalli), p1...p6 (scelti da chi gioca), prima (la partita lasciata per un'altra), c2...c5 (inizio dei capitoli)
export const POSTI = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'], DEL_GIOCO = ['auto', '1', 'prima'], CAPITOLI = ['c2', 'c3', 'c4', 'c5'];
export const chiave = (slot, storia) => storia ? storia + '.' + slot : slot;
export function save(...quali) {
  if (S.storia === 'giro') return true; // una passeggiata dall'atlante (src/fili.js): non è una partita
  if (!quali.length) quali = ['auto']; S.when = Date.now(); const n = capitolo(S); if (n) { if (S.capVisto && n > S.capVisto) quali = [...quali, 'c' + n]; S.capVisto = n; }
  const d = JSON.stringify(S); return quali.map(q => scrivi(posto(q), d)).every(Boolean);
}
export function peek(slot) { for (const k of [KEY(slot), KEY(slot) + '.bak']) { try { const d = JSON.parse(store.get(k)); if (d && d.v && d.v <= VERSION && d.roster && d.map) return d; } catch { /* prova la copia */ } } return null; }
// Chi riapre una partita di una versione vecchia può avere un obiettivo scritto con parole che il gioco non usa più: la guida e gli avvisi lo cercano per testo
const RISCRITTI = { 'Il capitolo 3 è in arrivo. Intanto la Rocca è tua': 'Riposati alla Rocca. L\'inverno è vicino' };
// Restituisce la versione del gioco con cui la partita era stata salvata ('' se non c'era ancora scritto). Da qui in poi vale quella di oggi
const metti = d => { for (const k in S) delete S[k]; Object.assign(S, d); if (!S.storia) S.obj = RISCRITTI[S.obj] || S.obj; S.gv = GIOCO; return true; };
export function load(slot) { const d = peek(slot); return !!d && metti(d); }
export const elimina = k => { store.del(KEY(k)); store.del(KEY(k) + '.bak'); };
export const copia = (d, k) => scrivi(k, JSON.stringify(d));
// Una partita è al sicuro se un altro posto della stessa storia la contiene, a meno di un minuto di gioco
export const alSicuro = (d, storia, posti = [...POSTI, 'prima']) => posti.some(q => { const p = peek(chiave(q, storia)); return p && ((p.when && p.when === d.when) || (p.partita && p.partita === d.partita && Math.abs(p.time - d.time) < 60)); });
// Prima di cominciare o caricare un'altra partita, quella in corso passa in «prima»: il salvataggio automatico non cancella mai nulla di unico
export function conserva(storia) { const a = peek(chiave('auto', storia)); if (a && !alSicuro(a, storia)) copia(a, chiave('prima', storia)); }
// sempre: anche se si carica proprio l'automatico, quando la partita in corso ci è appena finita dentro
export function riprendi(k, d = peek(k), sempre) { if (!d) return false; if (sempre || k !== chiave('auto', d.storia)) { conserva(d.storia); copia(d, chiave('auto', d.storia)); } return metti(d); }
// Opzioni salvate male non devono impedire l'avvio
// Dalla 0.22.28 i ritratti partono in stile anime: chi aveva opzioni salvate prima ci passa una volta sola, poi vale la sua scelta
function leggiOpts() { try { const o = JSON.parse(store.get(KEY('opzioni')) || '{}'); if (!o.anime) { o.ritratti = 1; o.anime = 1; } return o; } catch { return {}; } }
export const opts = Object.assign({ mus: .7, sfx: .8, txt: 1, shake: 1, q: 3, anim: 1, g3: 1, ritratti: 1, figure: 0, quadri: 1, film: 1, avanti: 0, parole: 1, ripasso: 1, vel: 1, passo: 1, intenti: 1, vicina: 0, schiera: 0 }, leggiOpts());
// Lampi: chi aveva già spento le scosse li ha ridotti, come prima
opts.lampi ??= opts.shake ? 1 : .3;
// Ritratti che respirano e battono le ciglia: spenti da subito solo per chi ha chiesto al telefono meno movimento
opts.vivi ??= globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 1;
// Difficoltà scelta per questa partita: moltiplica i PV dei nemici e i danni che fanno. I salvataggi precedenti valgono Normale.
// Con il crescere del gruppo (salita: 0 fino al livello 5, 1 al 18, 1,5 dal 24) i nemici diventano anche più forti (forte), più svelti (vel) e i capi ancora di più (capi). gd: tacche di guardia in più.
// presto: a Difficile, forza in più per gli scontri comuni della storia principale finché la salita è bassa (tutta fino al livello 5, niente dal 12). I capi e gli scontri con un obiettivo hanno già la loro misura.
// Le storie a parte hanno la loro misura: lì Normale resta com'è, Difficile cresce poco anche per loro (altrove: il massimo della salita).
export const DIFF = [{ n: 'Storia', pv: .75, dmg: .55, d: 'Scontri leggeri, per chi vuole godersi il racconto.' }, { n: 'Normale', pv: 1, dmg: 1, forte: .4, capi: .38, vel: .1, gd: 0, d: 'La sfida pensata per il gioco: i capi chiedono attenzione.' }, { n: 'Difficile', pv: 1.2, dmg: 1.12, forte: .6, capi: .52, vel: .16, gd: 1, altrove: .35, presto: .24, d: 'Nemici più forti e più svelti, capi molto impegnativi: posizioni, guardie e combo contano.' }];
// Nuova partita +: il gruppo ricomincia con livelli, armi e perle di fine gioco, e i nemici al suo livello non bastano. Qui c'è quanto in più (non a «Storia»); `piano`: gli scontri che con quell'aumento diventano troppo duri, e quanta parte ne prendono.
export const PIU = { pv: .1, forza: .35, vel: .15, piano: { bosco3: .2, cardo1: .2, nave: .7, varco1: .8, branco: .5, trivella: .5, vostrad1: .5, ladri: .5, esattore: .65, telaio5: .7 } };
export const diff = () => DIFF[S.diff ?? 1] || DIFF[1];
export const salita = d => { const tetto = S.storia ? d.altrove || 0 : 1.5; if (!tetto || !S.party.length) return 0; const L = S.party.reduce((a, k) => a + S.roster[k].lv, 0) / S.party.length; return Math.max(0, Math.min(tetto, (L - 5) / 13)); };
export const saveOpts = () => store.set(KEY('opzioni'), JSON.stringify(opts));
