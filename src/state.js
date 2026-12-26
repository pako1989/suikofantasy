// Stato della partita e salvataggi (con versione e copia di riserva)
import { CHARS, ITEMS, SKILLS } from './data/chars.js';
export const S = {};
export const VERSION = 1;
export function newGame() {
  for (const k in S) delete S[k];
  Object.assign(S, { v: VERSION, map: 'ufficio', x: 0, y: 0, dir: 'down', flags: {}, party: [], roster: {}, items: { pozione: 4, tisana: 1 }, gold: 80, time: 0, chests: {}, met: {}, bond: {}, chat: {}, diff: 1, obj: '' });
}
export function addMember(id, lv) { if (S.roster[id]) return; const avg = S.party.length ? Math.round(S.party.reduce((a, k) => a + S.roster[k].lv, 0) / S.party.length) : 1; const e = S.eredita, m = S.roster[id] = { lv: Math.max(lv || avg, e?.lv[id] || 0), xp: 0, wl: Math.max(1, e?.wl[id] || 1), arm: null, acc: null, ps: 20 }; const s = stats(id); m.pv = s.pv; m.pe = s.pe; if (S.party.length < 4) S.party.push(id); }
// Il piatto scelto alla cucina della Rocca vale fino al prossimo pasto
export const PASTI = { arrosto: { n: 'Arrosto della Lega', d: 'Attacco +10%', mod: { atk: 1.1 } }, zuppa: { n: 'Zuppa di funghi e pazienza', d: 'Magia e Resistenza +10%', mod: { mag: 1.1, res: 1.1 } }, polenta: { n: 'Polenta che non perdona', d: 'PV massimi e Difesa +10%', mod: { pv: 1.1, dif: 1.1 } } };
export function stats(id) {
  const c = CHARS[id], m = S.roster[id], o = {}; for (const k in c.st) o[k] = Math.floor(c.st[k][0] + c.st[k][1] * (m.lv - 1));
  o.atk += (m.wl - 1) * 4; o.mag += (m.wl - 1) * 3; for (const s of ['arm', 'acc']) if (m[s]) for (const k in ITEMS[m[s]].mod) o[k] += ITEMS[m[s]].mod[k];
  if (S.pasto && PASTI[S.pasto]) for (const k in PASTI[S.pasto].mod) o[k] = Math.round(o[k] * PASTI[S.pasto].mod[k]);
  o.mov = c.mov; o.rng = c.rng; return o;
}
export const skillsOf = id => { const m = S.roster[id]; const l = CHARS[id].sk.filter(([, v]) => v <= m.lv).map(([k]) => k); for (const s of ['arm', 'acc']) { const g = m[s] && ITEMS[m[s]].grant; if (g) l.push(g); } return l; };
export const xpNext = lv => Math.round(26 + 17 * lv + 5.5 * lv * lv);
export function gainXp(xp, lvFoe) {
  const ups = []; for (const id in S.roster) { const m = S.roster[id]; const k = Math.max(.2, Math.min(1.8, 1 + (lvFoe - m.lv) * .18)) * (S.party.includes(id) ? 1 : .8); m.xp += Math.round(xp * k); const from = m.lv; while (m.xp >= xpNext(m.lv)) { const a = stats(id); m.xp -= xpNext(m.lv); m.lv++; const b = stats(id); m.pv = Math.min(b.pv, m.pv + b.pv - a.pv + 20); m.pe = Math.min(b.pe, m.pe + b.pe - a.pe + 10); } if (m.lv > from) ups.push({ id, from, to: m.lv, sk: CHARS[id].sk.filter(([, v]) => v > from && v <= m.lv).map(([k2]) => SKILLS[k2].name) }); } return ups;
}
export const give = (id, n = 1) => { S.items[id] = (S.items[id] || 0) + n; if (S.items[id] <= 0) delete S.items[id]; };
export const healAll = () => { for (const id in S.roster) { const s = stats(id), m = S.roster[id]; m.pv = s.pv; m.pe = s.pe; } };
const mem = {}; const store = { get(k) { try { return localStorage.getItem(k) ?? mem[k] ?? null; } catch { return mem[k] ?? null; } }, set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); return true; } catch { return false; } } };
export { store };
const KEY = n => 'suikofantasy.' + n;
export function save(slot = 'auto') { S.when = Date.now(); const d = JSON.stringify(S), old = store.get(KEY(slot)); if (old) store.set(KEY(slot) + '.bak', old); return store.set(KEY(slot), d); }
export function peek(slot) { for (const k of [KEY(slot), KEY(slot) + '.bak']) { try { const d = JSON.parse(store.get(k)); if (d && d.v && d.v <= VERSION && d.roster && d.map) return d; } catch { /* prova la copia */ } } return null; }
// Tre posti per i salvataggi a mano. Una partita ricorda il suo; i salvataggi vecchi stanno nel primo.
export const POSTI = ['1', '2', '3'];
export const posto = () => POSTI.includes(S.slot) ? S.slot : '1';
export const postoLibero = () => POSTI.find(p => !peek(p)) || '1';
export function descrivi(slot, MAPS) { const d = peek(slot); if (!d) return `Posto ${slot}: vuoto`; const t = d.time || 0; return `Posto ${slot}: ${MAPS[d.map]?.name || 'In viaggio'} · liv. ${d.roster.aren?.lv || 1} · ${Math.floor(t / 3600)} h ${String(Math.floor(t / 60) % 60).padStart(2, '0')} min`; }
export function load(slot) { const d = peek(slot); if (!d) return false; for (const k in S) delete S[k]; Object.assign(S, d); return true; }
// Un file di opzioni rovinato non deve impedire l'avvio
function leggiOpts() { try { return JSON.parse(store.get(KEY('opzioni')) || '{}'); } catch { return {}; } }
export const opts = Object.assign({ mus: .7, sfx: .8, txt: 1, shake: 1, q: 3, anim: 1, g3: 1, vel: 1 }, leggiOpts());
// Difficoltà scelta per questa partita: moltiplica i PV dei nemici e i danni che fanno. I salvataggi precedenti valgono Normale.
export const DIFF = [{ n: 'Storia', pv: .75, dmg: .55, d: 'Scontri leggeri, per chi vuole godersi il racconto.' }, { n: 'Normale', pv: 1, dmg: 1, d: 'La sfida pensata per il gioco.' }, { n: 'Difficile', pv: 1.2, dmg: 1.12, d: 'Nemici resistenti e colpi pesanti: posizioni e combo contano.' }];
export const diff = () => DIFF[S.diff ?? 1] || DIFF[1];
export const saveOpts = () => store.set(KEY('opzioni'), JSON.stringify(opts));
