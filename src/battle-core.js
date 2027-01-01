// Regole del combattimento, senza grafica: così si possono provare e bilanciare da sole.
import { CHARS, SKILLS, ENEMIES, FIGHTS, COMBOS, ITEMS } from './data/chars.js';
import { TRII, PS3, pronto3 } from './data/trii.js';
import { COPPIE } from './data/coppie.js';
import { COSE } from './data/posto.js';
import { RUOLI } from './data/ruoli.js';
import { COPRO, INSIEME, PARTE } from './data/copro.js';
import { ARRESI, RESA } from './data/resa.js';
import { PARLA, VOLTE } from './data/parla.js';
import { REGOLE } from './data/regole.js';
import { REGOLE2 } from './data/regole2.js';
import { PIU, opera, S, stats, skillsOf, diff, salita, perleDi, bloccato, eroe } from './state.js';
export const GW = 9, GH = 6; // la larghezza vera è quella dello scontro: `core.w`
const ALTURA = 1.25; // danni in più per chi colpisce dall'alto verso il basso
const K = 58; export const dist = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
const SPALLE = 1.25; // danni in più per attacchi e tecniche che arrivano alle spalle
const ESITA = 20; // quanto tempo perde un capo che ascolta
export const VAPMAX = 5; // oltre, salta la valvola
const PAURA = 1.3; // danni in più su chi ha creduto a una minaccia
const ERBA = .8, VENTO = .85; // l'erba alta ripara da lontano; col vento forte i colpi da lontano perdono forza
const FIAMMA = 9; // per quante azioni brucia l'erba
const ROTTA = 1.35; // danni in più su chi ha la guardia spezzata
export class Core {
  constructor(fight, rand = Math.random, o = {}) {
    this.rand = rand; const f = this.f = FIGHTS[fight]; this.id = fight; this.w = f.campo?.w || GW; this.muri = new Set((f.campo?.muri || []).map(([x, y]) => x + ',' + y)); this.alture = new Set((f.campo?.alto || []).map(([x, y]) => x + ',' + y)); this.bandiere = f.meta?.k === 'bandiere' ? f.meta.posti.map(([x, y, di = 1]) => ({ x, y, di })) : []; this.sorpresa = !!o.back; this.units = []; this.round = 0; this.turn = 0; this.spezzate = this.cadute = this.fermate = 0; this.usati = {}; this.casts = []; this.voltano = []; this.cose = (f.cose || []).map(([k, x, y]) => ({ k, x, y })); this.cielo = f.cielo || null; this.evita = f.evita?.() || null; this.reg = (S.storia ? REGOLE2 : REGOLE)[fight] || null; this.rv = { L: [], n: this.reg?.n || 0 }; this.fama = f.fama === undefined ? null : Math.max(0, Math.min(100, Math.round(typeof f.fama === 'function' ? f.fama() : f.fama))); this.terra = new Map(Object.entries(f.terra || {}).flatMap(([k, L]) => L.map(([x, y]) => [x + ',' + y, { k }])));
    const pos = f.campo?.pos || [[2, 3], [1, 2], [1, 4], [0, 3]]; S.party.forEach((id, i) => this.units.push(this.eroe(id, ...pos[i])));
    this.diff = diff(); this.salita = salita(this.diff); this.cnt = {}; this.fasi = [...(f.fasi || [])]; const tutti = [...f.foes, ...this.fasi.flatMap(q => q.foes || [])]; this.many = id => tutti.filter(q => q[0] === id).length > 1; for (const q of f.foes) this.foe(...q); this.meta = f.meta || null; this.marea = f.marea ? { i: 0, n: f.marea.ogni } : null; this.plausi = 0; this.viste = []; this.fatti = 0; if (this.meta?.chi) this.protetto(this.meta);
    if (S.schiera && this.schierabile) this.schiera(S.schiera); for (const u of this.units) this.fronte(u); if (o.back) for (const u of this.alive(1)) u.fac = [1, 0];
    if (this.reg) this.rv.pv = this.capo?.pv;
    for (const u of this.units) u.at = 420 / u.vel * (.6 + this.rand() * .5) * (u.dono === 'presto' ? .6 : 1) + (o.back && u.side ? 26 : 0); this.bonus = [0, 0, 0, 0].concat(Array.from({ length: 8 }, () => this.rollBonus()));
  }
  eroe(id, x, y) { const s = stats(id), m = S.roster[id], mal = CHARS[id].malato?.() || 0; if (mal) { s.pv = Math.round(s.pv * (1 - mal * .08)); for (const k of ['atk', 'mag', 'vel']) s[k] = Math.round(s[k] * (1 - mal * .09)); } /* `malato: () => 0-3` in CHARS: chi sta male combatte peggio */ const dono = ITEMS[m.acc]?.dono; return { id, look: id, name: CHARS[id].name, side: 0, x, y, ...s, maxPv: s.pv, maxPe: s.pe, pv: Math.max(1, mal ? Math.min(s.pv, m.pv) : m.pv), pe: m.pe, ps: Math.min(100, Math.max(this.f.tut ? 40 : 20, m.ps || 0) + (opera('locanda') ? 15 : 0) + (dono === 'avvio' ? 25 : 0)), lv: m.lv, magA: CHARS[id].magA, sk: skillsOf(id), ris: CHARS[id].ris, st: dono === 'furia' || dono === 'scudo' ? { [dono]: 4 } : {}, el: null, dono, ...(mal ? { mal } : {}), ...(CHARS[id].vapore ? { vap: CHARS[id].vapore } : {}), ...perleDi(id) }; }
  // Vapore (`vapore: n` in CHARS o ENEMIES: con quanto si comincia): sale di uno a ogni turno di chi lo porta, le tecniche con `vap` negativo lo consumano, `soffia` in una tecnica lo dà o lo toglie a un altro.
  // Più ce n'è, più i colpi fanno male; oltre VAPMAX salta la valvola: si riparte da uno, si perde il turno dopo e una tacca di guardia
  vapora(ev, u, n) { if (u.vap === undefined || u.pv <= 0 || !n) return; const da = u.vap; u.vap = Math.max(0, u.vap + n); if (u.vap <= VAPMAX) { if (n < 0 || n > 1) ev.push({ t: 'txt', u, s: `Vapore ${u.vap > da ? '+' : ''}${u.vap - da}` }); return; } u.vap = 1; u.salta = 1; u.piano = null; ev.push({ t: 'sfiata', u }); this.ferma(ev, u); if (u.gdMax && !u.rotta) this.incrina(ev, u, 1); }
  regge(u, sk) { return !(sk.vap < 0) || (u.vap ?? 0) >= -sk.vap; }
  // Da che parte guarda ognuno (`fac`: [1, 0] a destra). Chi agisce si volta verso il bersaglio, chi si sposta o si difende verso il nemico più vicino, chi è colpito alle spalle verso chi l'ha colpito (se non ha la guardia spezzata)
  centro(u) { const k = u.big ? .5 : 0; return [u.x + k, u.y + k]; }
  guarda(u, c) { const [a, b] = this.centro(u), [p, q] = this.centro(c), X = p - a, Y = q - b; if (X || Y) u.fac = Math.abs(X) >= Math.abs(Y) ? [Math.sign(X), 0] : [0, Math.sign(Y)]; }
  fronte(u) { u.fac ||= [u.side ? -1 : 1, 0]; const v = this.alive(1 - u.side).map(v => ({ v, n: this.d(u, v) + Math.hypot(u.x - v.x, u.y - v.y) * .1 })).sort((a, b) => a.n - b.n)[0]?.v; if (v) this.guarda(u, v); }
  // Alle spalle: chi colpisce sta nel quarto di campo dietro al bersaglio. Chi si difende non le scopre
  spalle(u, v) { if (v.dono === 'occhi' || !v.fac || v.fermo || v.def || u.x === undefined) return false; const [a, b] = this.centro(u), [p, q] = this.centro(v), X = a - p, Y = b - q, k = -(X * v.fac[0] + Y * v.fac[1]); return k > 0 && k >= Math.abs(v.fac[0] ? Y : X); }
  // Terreni (f.terra) e tempo (f.cielo): che cosa fanno è spiegato in data/terreni.js
  suolo(x, y) { return this.terra.get(x + ',' + y)?.k; }
  sta(u, k) { return !!this.terra.size && (u.big ? [0, 1, 2, 3] : [0]).some(i => this.suolo(u.x + i % 2, u.y + (i >> 1)) === k); }
  brucia(x, y) { return this.suolo(x, y) === 'fuoco'; }
  scotta(ev, u) { const n = Math.min(u.pv - 1, Math.round(u.maxPv * (u.boss ? .02 : .06))); if (n <= 0) return; u.pv -= n; ev.push({ t: 'txt', u, s: 'Scotta' }, { t: 'dmg', u, n, dot: 1 }); }
  // Il fuoco brucia l'erba e scioglie il ghiaccio, l'acqua spegne le fiamme
  cambiaTerra(ev, el, cell, area) {
    if (!this.terra.size || el !== 'fuoco' && el !== 'acqua') return; let che = ''; for (const [k, t] of [...this.terra]) { const [x, y] = k.split(',').map(Number); if (this.d(cell, { x, y }) > area) continue; if (el === 'acqua') { if (t.k === 'fuoco') { this.terra.delete(k); che = 'spento'; } } else if (t.k === 'ghiaccio') { this.terra.delete(k); che = 'sciolto'; } else if (t.k === 'erba' && this.cielo !== 'pioggia') { this.terra.set(k, { k: 'fuoco', fino: this.turn + FIAMMA }); che = 'brucia'; } }
    if (che) ev.push({ t: 'terra', che, cell });
  }
  // Schieramento: prima di cominciare i compagni si possono disporre nelle prime tre colonne. Non dove la storia decide i posti, né quando si è presi alla sprovvista
  get schierabile() { return !this.f.tut && !this.f.campo?.pos && this.squadra().length > 1; }
  posto(x, y) { return x >= 0 && y >= 0 && x < 3 && y < GH && !this.muro(x, y) && !this.brucia(x, y) && !this.units.some(u => u.pv > 0 && (u.fermo || u.side) && this.d(u, { x, y }) <= (u.side ? 1 : 0)); }
  schiera(P) { const G = this.squadra(), presi = new Set(), va = []; for (const u of G) { const [x, y] = P[u.id] || [u.x, u.y], k = x + ',' + y; if (!this.posto(x, y) || presi.has(k)) return false; presi.add(k); va.push([u, x, y]); } for (const [u, x, y] of va) { u.x = x; u.y = y; } return true; }
  // Campo largo (f.campo, facoltativo): { w: colonne, muri: [[x, y]], alto: [[x, y]], pos: quattro posti del gruppo }. Sui muri non si passa, ma si tira oltre; dalle alture si colpisce più forte chi sta sotto
  muro(x, y) { return this.muri.has(x + ',' + y) || this.cose.some(c => c.x === x && c.y === y); }
  alto(u) { return (u.big ? [0, 1, 2, 3] : [0]).some(i => this.alture.has(u.x + i % 2 + ',' + (u.y + (i >> 1)))); }
  chiuso(u, x, y) { return u.big ? [0, 1, 2, 3].some(i => { const X = x + i % 2, Y = y + (i >> 1); return X >= this.w || Y >= GH || this.muro(X, Y); }) : this.muro(x, y); }
  // Bandiere (meta 'bandiere'): vince chi le tiene tutte. Si prendono fermandocisi sopra, e restano di chi le ha prese finché l'altro non ci torna
  alza(ev) { for (const b of this.bandiere) { const u = this.at(b.x, b.y); if (!u || u.fermo || u.side === b.di) continue; b.di = u.side; ev.push({ t: 'bandiera', u, b }); } }
  // Cambio: una volta sola per scontro, al prezzo del turno. Chi esce non rientra, chi entra aspetta il suo turno; chi è a terra non si sostituisce, e chi guida la storia non esce.
  // Solo con il gruppo al completo: quando la storia divide i compagni, non arriva nessuno
  puoCambiare(u) { return u.id !== eroe() && !u.casting && this.riserva().length > 0; }
  // Cedere il turno: chi lo riceve agisce adesso, chi lo cede prende il suo posto nell'ordine. Nessuno ci guadagna tempo. Il Critico passa a chi agisce, gli altri doni li ha già presi chi era di turno
  aChiCedere(u) { return this.f.tut || u.ceduto || u.preso ? [] : this.squadra().filter(v => v !== u && !v.casting && !v.fermo && !v.preso && !v.ceduto && !CHARS[v.id]?.turno && !CHARS[u.id]?.turno); }
  cedi(u, v) { u.at = v.at + .01; v.at = -.001; u.ceduto = v.preso = 1; this.turn--; this.bonus.unshift(this.turnBonus === 'crit' ? 'crit' : 0); this.bonus.pop(); return [{ t: 'cedi', u, v }]; }
  // Chi ha combattuto tanto accanto a chi esce entra prima e più carico
  affiatati(a, b) { return !S.storia && (S.legami?.fianco?.[[a, b].sort().join('+')] || 0) >= INSIEME; }
  riserva() { return this.cambiato || this.f.tut || S.party.length < 4 || bloccato() ? [] : Object.keys(S.roster).filter(k => !S.party.includes(k) && CHARS[k] && S.roster[k].pv > 0); }
  // Scontri con un obiettivo (meta): resisti (reggere un certo numero di turni del gruppo, i nemici tornano), proteggi (qualcuno che non combatte), ferma (un nemico da battere prima che scappi),
  // applauso (sul palco: conta piacere al pubblico, e le mosse già viste annoiano. A fine turni cala il sipario, senza sconfitta)
  protetto(m) { const G = this.units.filter(u => !u.side), md = k => Math.round(G.reduce((a, u) => a + u[k], 0) / G.length); this.units.push({ id: 'protetto', look: m.spr ? undefined : m.chi, spr: m.spr, name: m.nome, side: 0, x: m.x, y: m.y, atk: 1, mag: 1, dif: md('dif'), res: md('res'), vel: 10, mov: 0, rng: 1, maxPv: Math.round(md('maxPv') * (m.pv || 1)), pv: Math.round(md('maxPv') * (m.pv || 1)), pe: 0, maxPe: 1, ps: 0, lv: md('lv'), sk: [], ris: null, st: {}, el: null, fermo: 1 }); }
  // Marea: il campo si allaga e si asciuga (f.marea: { alt: sei righe di nove cifre, ciclo: livelli, ogni: azioni fra un cambio e l'altro }). Sotto il livello c'è acqua: si cammina a metà, l'acqua fa più male e il fuoco meno. Chi ha `nuota` non se ne accorge
  livello(k = 0) { const m = this.f.marea; return m ? m.ciclo[(this.marea.i + k) % m.ciclo.length] : 0; }
  allagata(x, y, l = this.livello()) { return !!this.marea && +(this.f.marea.alt[y]?.[x] ?? 9) < l; }
  bagnato(u) { return !u.nuota && this.cielo === 'pioggia' && !u.fermo || !!this.marea && !u.nuota && (u.big ? [0, 1, 2, 3] : [0]).some(i => this.allagata(u.x + i % 2, u.y + (i >> 1))); }
  ondata(ev) { const m = this.marea; if (!m || --m.n > 0) return; const da = this.livello(); m.i = (m.i + 1) % this.f.marea.ciclo.length; m.n = this.f.marea.ogni; const a = this.livello(); if (a !== da) ev.push({ t: 'marea', su: a > da, a }); }
  // Spinta: sposta di n caselle, lontano da chi colpisce (o verso, se n è negativo). Chi trova qualcuno o il bordo sbatte e si fa male, e fa male al nemico che ha urtato. I giganti non si spostano
  // Dove finisce, senza spostarlo: serve anche a chi gioca, prima di decidere. Il vento aggiunge una casella, sul ghiaccio non ci si ferma
  scivola(u, v, n) {
    const X = v.x - u.x, Y = v.y - u.y, s = Math.sign(n), ox = Math.abs(X) >= Math.abs(Y), dx = ox ? Math.sign(X) * s : 0, dy = ox ? 0 : Math.sign(Y) * s, q = { x: v.x, y: v.y, dx, dy, urto: false }; let k = Math.abs(n) + (n > 0 && this.cielo === 'vento' ? 1 : 0);
    if (!dx && !dy) return q; while (k > 0 || this.suolo(q.x, q.y) === 'ghiaccio' && (q.x !== v.x || q.y !== v.y)) { const x = q.x + dx, y = q.y + dy; if (x < 0 || y < 0 || x >= this.w || y >= GH || this.taken(x, y, v)) { q.urto = n > 0; break; } q.x = x; q.y = y; k--; } return q;
  }
  spingi(ev, u, v, n) {
    if (v.big || v.fermo || v.guardia === 2 || v.dono === 'saldo') { ev.push({ t: 'txt', u: v, s: 'Non si sposta' }); return; } const { x, y, dx, dy, urto } = this.scivola(u, v, n); if (x !== v.x || y !== v.y) { v.x = x; v.y = y; ev.push({ t: 'spinta', u: v }); v.piano = null; if (this.brucia(x, y)) this.scotta(ev, v); } if (!urto) return;
    const altro = this.units.find(q => q !== v && q.pv > 0 && this.d(q, { x: v.x + dx, y: v.y + dy }) === 0); for (const q of [v, altro]) { if (!q || q !== v && q.side !== v.side) continue; const d = Math.min(q.boss && this.f.until ? q.pv - 1 : q.pv, Math.round(Math.min(q.maxPv * .12, 12 + u.lv * 3))); if (d <= 0) continue; q.pv -= d; ev.push({ t: 'dmg', u: q, n: d, urto: 1 }); if (q.pv <= 0) this.cade(ev, q); }
  }
  // Bluff (f.fama, da 0 a 100: quanto i nemici credono a quello che si racconta di voi). Chi ci casca arretra, perde tempo e per due turni ha paura: il primo colpo che riceve fa più male, e la fama sale.
  // Se nessuno mantiene la minaccia, la fama scende. Chi non ci casca si arrabbia, e chi ne ha già sentita una ci crede di meno. Con `sa` un nemico non ci casca mai
  crede(v) { return v.sa ? 0 : Math.max(.05, Math.min(.95, .25 + this.fama * .0075 - .28 * (v.gab || 0) - (v.boss ? .2 : 0) + (v.pv < v.maxPv * .4 ? .12 : 0) + (v.rotta ? .1 : 0))); }
  daSpaventare(u) { return this.fama === null || !CHARS[u.id]?.bluff ? [] : this.alive(1).filter(v => !v.st.paura && !v.fermo && this.d(u, v) <= 5); }
  gloria(ev, u, n, s) { if (this.fama === null) return; const da = this.fama; this.fama = Math.max(0, Math.min(100, da + n)); if (this.fama !== da) ev.push({ t: 'txt', u, s: `${s ? s + ' ' : ''}Fama ${n > 0 ? '+' : '−'}${Math.abs(this.fama - da)}` }); }
  minaccia(ev, u, v) {
    const ok = this.rand() < this.crede(v), F = CHARS[u.id].bluff, frasi = typeof F === 'function' ? F() : F, R = v.replica || ['Certo, certo.']; ev.push({ t: 'bluff', u, v, ok, frase: frasi[Math.floor(this.rand() * frasi.length)], risposta: ok ? '' : R[Math.floor(this.rand() * R.length)] }); v.gab = (v.gab || 0) + 1;
    if (!ok) { this.buff(ev, v, 'furia'); v.piano = null; this.gloria(ev, u, -15); return; }
    v.st.paura = 2; v.piano = null; v.at += v.boss ? 18 : 45; ev.push({ t: 'txt', u: v, s: 'Ci crede' }); this.ferma(ev, v); if (!v.big && !v.fisso) { const q = this.scivola(u, v, 1); if (q.x !== v.x || q.y !== v.y) { v.x = q.x; v.y = q.y; ev.push({ t: 'spinta', u: v }); } }
  }
  // Parlare in battaglia (data/parla.js): che cosa può dire `u` al capo, adesso. Nulla se ha già parlato, se si è già parlato abbastanza o se il capo è a terra
  parola(u) { if (S.storia || u.side) return null; const v = this.alive(1).find(q => q.boss), q = v && !(this.detto?.size >= VOLTE) && !this.detto?.has(u.id) && PARLA[this.id]?.find(q => q.chi === u.id); return q ? { ...q, v } : null; }
  dice(ev, u) {
    const q = this.parola(u); if (!q) return; const v = q.v; (this.detto ||= new Set()).add(u.id); ev.push({ t: 'parla', u, v, q });
    if (q.e === 'esita') { v.at += ESITA; ev.push({ t: 'txt', u: v, s: 'Ritardo' }); }
    if (q.e === 'apre') this.incrina(ev, v, v.gdMax && !v.rotta ? Math.min(v.gd, 2) : 0);
    if (q.e === 'cuore') for (const k of this.squadra()) { k.ps = Math.min(100, k.ps + 15); ev.push({ t: 'txt', u: k, s: '+15 PS' }); }
  }
  // La regola del capo (data/regole.js): una per scontro, nella storia principale e nelle storie a parte (regole2.js). `rv` è a che punto è
  get capo() { return this.units.find(u => u.boss && u.side && u.pv > 0); }
  chiave(sk) { return sk.basic ? 'atk' : sk.combo ? sk.id : sk.name; }
  // Da chi va il capo, se può arrivarci: chi lo ha colpito per ultimo, o chi prepara un'arte
  rPunta(u) { const k = u.boss && u.side && this.reg?.k; return k === 'fissa' && this.rv.u?.pv > 0 && this.rv.u.side === 0 && this.units.includes(this.rv.u) ? this.rv.u : k === 'arti' ? this.casts.find(c => !c.u.side && c.u.pv > 0)?.u : null; }
  // Quanto cambia un danno
  rDanno(u, v, sk) {
    const r = this.reg; if (!r) return 1;
    if (v.boss && v.side && !u.side) return r.k === 'ripete' && this.rv.L.includes(this.chiave(sk)) || r.k === 'voci' && this.alive(1).length > 1 ? r.giu : 1;
    if (!u.boss || !u.side || v.side) return 1; if (r.k === 'vicini') return this.alive(0).some(q => q !== v && this.d(q, v) <= 1) ? r.su : r.giu; if (r.k === 'balla') return v.mosso === false ? r.su : r.giu; return 1;
  }
  // I due legati dal filo, finché stanno in piedi e abbastanza vicini
  get legati() { const f = this.rv.f; return f && f.every(q => q.pv > 0 && this.units.includes(q)) && this.d(...f) <= this.reg.n ? f : null; }
  rInizio(ev, u) {
    const r = this.reg; if (!r || !u.boss || !u.side) return;
    if (r.k === 'riscuote') { const v = this.squadra().filter(q => q.ps > 0).sort((a, b) => b.ps - a.ps)[0]; if (v) { const n = Math.min(r.n, v.ps); v.ps -= n; ev.push({ t: 'txt', u: v, s: `${r.dice || 'Riscosso'}: −${n} PS` }); } }
    if (r.k === 'filo' && !u.salta && !this.legati) { const L = this.squadra(); let b = null, m = 99; for (const x of L) for (const y of L) if (x !== y && this.d(x, y) <= r.n) { const n = Math.hypot(x.x - y.x, x.y - y.y) + this.rand() * .5; if (n < m) { m = n; b = [x, y]; } } this.rv.f = b; if (b) for (const q of b) ev.push({ t: 'txt', u: q, s: r.dice || 'Legato' }); }
  }
  // Dopo ogni azione (e dopo ogni arte che arriva, `arte`)
  rFine(ev, arte) {
    const r = this.reg, q = this.rv, b = this.capo; if (!r) return; if (q.colpo && r.k === 'ripete') q.L = [q.colpo, ...q.L.filter(k => k !== q.colpo)].slice(0, r.n); q.colpo = null;
    if (r.k === 'filo' && q.f && !this.legati) { for (const v of q.f) if (v.pv > 0) ev.push({ t: 'txt', u: v, s: 'Filo spezzato' }); q.f = null; }
    if (r.k === 'rintocco' && b && !arte && --q.n <= 0) { q.n = r.n; const n = Math.round((q.pv - b.pv) * r.su); ev.push({ t: 'rintocco', u: b, muta: !!q.zitta }); if (!q.zitta && n > 0) this.heal(ev, b, n); q.pv = b.pv; q.zitta = 0; }
  }
  cade(ev, v) { ev.push({ t: 'ko', u: v }); if (this.reg?.k === 'voci' && v.side && !v.boss && this.capo && !this.capo.rotta) this.incrina(ev, this.capo, Math.min(this.capo.gd, this.reg.n)); if (this.fama !== null) this.gloria(ev, v, v.side ? 3 : -15); if (!v.side) this.cadute++; this.ferma(ev, v); if (v.scoppio) for (const q of this.alive()) if (q !== v && this.d(q, v) <= 1) { q.st.dot = 3; ev.push({ t: 'txt', u: q, s: 'Spore' }); } }
  get restano() { return Math.max(0, (this.meta?.turni || 0) - this.fatti); }
  rinforzi(ev) { const m = this.meta; if (m?.k !== 'resisti' || !this.restano || !this.squadra().length) return; for (let i = 0; this.alive(1).length < m.almeno && i < 6; i++) { const [id, x, y] = m.arrivi[this.arrivati = ((this.arrivati ?? -1) + 1) % m.arrivi.length], c = this.libera(x, y); if (!c) return; const u = this.foe(id, c.x, c.y); u.at = this.delay(u, 60); ev.push({ t: 'arriva', u }); } }
  // Applauso: quanto vale una mossa. Il pubblico ricorda le ultime tre del gruppo, chiunque le abbia fatte
  mossa(a) { return a.k === 'sk' ? a.id : a.k === 'combo' ? a.combo.id : a.k; }
  gia(k) { return this.meta?.k === 'applauso' ? this.viste.includes(k) : this.reg?.k === 'ripete' && (this.rv.L.includes(k) || this.rv.L.includes(SKILLS[k]?.name)); }
  plaude(ev, u, a) {
    if (this.meta?.k !== 'applauso' || u.side) return; const k = this.mossa(a), s = a.k === 'sk' && SKILLS[a.id], g = this.gia(k); if (a.k === 'move' || a.k === 'salta') return;
    let n = a.k === 'combo' ? 20 : s ? s.kind === 'ris' ? 22 : 10 : a.k === 'atk' ? 5 : 3; if (g) n = -4; this.viste = [k, ...this.viste].slice(0, 3); this.plauso(ev, u, n, g && 'Già visto');
  }
  plauso(ev, u, n, s) { this.plausi = Math.max(0, Math.min(100, this.plausi + n)); ev.push({ t: 'txt', u, s: s || `Applausi +${n}` }); }
  squadra() { return this.units.filter(u => !u.side && !u.fermo && u.pv > 0); }
  foe(id, x, y, o) { const e = { ...ENEMIES[id], ...o }, n = this.cnt[id] = (this.cnt[id] || 0) + 1; if (!this.f.tut) { if (S.flags.plus || this.f.cresce) this.cresce(e); const su = this.piu; e.pv = Math.round(e.pv * this.diff.pv * (e.boss ? 1.08 : 1)); const k = e.boss ? 1.12 : e.lv > 8 ? 1.05 : 1; e.atk = Math.round(e.atk * k); e.mag = Math.round(e.mag * k); const lv = (this.f.lieve || 1) * (this.diff.altrove && this.f.clemente || 1); if (lv !== 1) for (const z of ['pv', 'atk', 'mag']) e[z] = Math.round(e[z] * lv); /* la guardia toglie mosse ai nemici: qui le restituisce in forza */ e.vel = Math.round(e.vel * (1 + (this.diff.vel || 0) * this.salita)); if (su) { e.pv = Math.round(e.pv * (1 + PIU.pv * su)); for (const z of ['atk', 'mag']) e[z] = Math.round(e[z] * (1 + PIU.forza * su)); e.vel = Math.round(e.vel * (1 + PIU.vel * su)); } e.forza = 1 + ((e.boss ? this.diff.capi : this.diff.forte) || 0) * this.salita + (S.storia || this.f.meta || this.f.foes.some(q => ENEMIES[q[0]].boss) ? 0 : (this.diff.presto || 0) * Math.max(0, 1 - 2 * this.salita)); } const u = { ...e, id: id + n, kind: id, name: e.name + (this.many(id) ? ' ' + 'ABCDEF'[(n - 1) % 6] : ''), side: 1, x, y, maxPv: e.pv, ...(e.vapore ? { vap: e.vapore } : {}), ps: 0, pe: 0, st: {}, foe: 1, el: null, big: !!e.big, piano: null }; u.gd = u.gdMax = this.f.tut ? 0 : e.gd ?? (e.boss ? 8 : e.big ? 5 : e.guardia ? 4 : e.lv <= 8 ? 2 : 3); if (u.gd && this.salita) u.gd = u.gdMax += this.diff.gd || 0; u.fac = [-1, 0]; this.units.push(u); return u; }
  // Svolte di uno scontro: scattano quando il capo scende sotto una soglia (at) o quando sono caduti abbastanza nemici (caduti)
  svolte(ev) {
    const c = this.coperto; if (c && !c.fine) { c.fine = 1; ev.push({ t: 'copro', u: c.q, v: c.v, s: COPRO[c.q.id] }); }
    for (;;) {
      const boss = this.units.find(u => u.boss && u.side), giu = this.units.filter(u => u.side && u.pv <= 0).length, i = this.fasi.findIndex(q => q.at ? boss && boss.pv > 0 && boss.pv / boss.maxPv <= q.at : giu >= q.caduti); if (i < 0 || this.status()) return ev; const q = this.fasi.splice(i, 1)[0]; ev.push({ t: 'fase', u: boss, f: q });
      if (q.fugge) for (const u of this.alive(1)) if (u.kind === q.fugge) { u.pv = 0; u.casting = null; this.casts = this.casts.filter(c => c.u !== u); ev.push({ t: 'via', u }); }
      for (const [id, x, y] of q.foes || []) { const c = this.libera(x, y); if (!c) continue; const u = this.foe(id, c.x, c.y); u.at = this.delay(u, 60); ev.push({ t: 'arriva', u }); }
      if (boss) { for (const k in q.mod || {}) boss[k] = Math.round(boss[k] * q.mod[k]); if (q.sk) { boss.sk = q.sk; boss.piano = null; } if (q.weak) boss.weak = q.weak; if (q.nota) boss.nota = q.nota; if (q.cura) this.heal(ev, boss, boss.maxPv * q.cura); if (q.buff) this.buff(ev, boss, q.buff); }
    }
  }
  libera(x, y) { let b = null, bd = 99; for (let j = 0; j < GH; j++) for (let i = 4; i < this.w; i++) if (!this.taken(i, j)) { const d = Math.hypot(i - x, j - y); if (d < bd) { bd = d; b = { x: i, y: j }; } } return b; }
  // Nella Nuova partita + i nemici hanno anche qualcosa in più (PIU): 0 niente, 1 tutto, una parte negli scontri già duri
  get piu() { return !S.flags.plus || S.storia || this.f.cresce || !(S.diff ?? 1) ? 0 : PIU.piano[this.id] ?? 1; }
  // Nuova partita +: i nemici salgono al livello del gruppo, seguendo la crescita media dei nemici del gioco
  cresce(e) { const L = Math.round(S.party.reduce((a, k) => a + S.roster[k].lv, 0) / S.party.length), l = e.lv || 1; if (L <= l) return; const k = f => f(L) / f(l), pv = k(x => 40 + 24 * x), at = k(x => 16 + 4.1 * x), di = k(x => 7 + 1.55 * x); e.pv = Math.round(e.pv * pv); for (const s of ['atk', 'mag']) if (e[s]) e[s] = Math.round(e[s] * at); for (const s of ['dif', 'res']) if (e[s]) e[s] = Math.round(e[s] * di); e.vel = Math.round(e.vel * k(x => 12 + .3 * x)); e.xp = Math.round(e.xp * k(x => 8 + 6 * x + .4 * x * x)); e.lv = L; }
  rollBonus() { const r = this.rand(); return r < .1 ? 'crit' : r < .2 ? 'cura' : r < .3 ? 'spirito' : 0; }
  alive(side) { return this.units.filter(u => u.pv > 0 && (side === undefined || u.side === side)); }
  at(x, y) { return this.units.find(u => u.pv > 0 && u.x === x && u.y === y); }
  // I nemici grandi occupano più caselle ai fini della distanza
  d(a, b) { const n = u => u.big ? [[u.x, u.y], [u.x + 1, u.y], [u.x, u.y + 1], [u.x + 1, u.y + 1]] : [[u.x, u.y]]; let m = 99; for (const [x, y] of n(a)) for (const [p, q] of n(b)) m = Math.min(m, Math.max(Math.abs(x - p), Math.abs(y - q))); return m; }
  taken(x, y, me) { return this.muro(x, y) || this.units.some(u => u !== me && u.pv > 0 && (u.big ? x >= u.x && x <= u.x + 1 && y >= u.y && y <= u.y + 1 : u.x === x && u.y === y)); }
  delay(u, base = 100) { return base * 14 / u.vel * (u.st.lento ? 1.45 : 1); }
  queue(n = 9) { const q = [], sim = this.alive().filter(u => !u.fermo).map(u => ({ u, at: u.at })); for (const c of this.casts) sim.push({ u: c.u, at: c.at, cast: c }); for (let i = 0; i < n && sim.length; i++) { sim.sort((a, b) => a.at - b.at); const s = sim[0]; q.push({ u: s.u, cast: !!s.cast, bonus: this.bonus[i] }); if (s.cast) sim.shift(); else s.at += this.delay(s.u); } return q; }
  // Chi scavalca chi: `t` in più (o in meno) sul turno di v. Dà chi agirà prima di lui (o chi si lascia dietro). Non conta chi sta scegliendo adesso
  slitta(v, t, u) { const da = v.at, a = Math.max(1, v.at + t); return this.alive().filter(q => q !== v && q !== u && !q.fermo && (t > 0 ? q.at >= da && q.at < a : q.at <= da && q.at > a)).sort((a, b) => a.at - b.at); }
  next() { const L = [...this.alive().filter(u => !u.fermo).map(u => ({ u, at: u.at })), ...this.casts.map(c => ({ u: c.u, at: c.at, cast: c }))].sort((a, b) => a.at - b.at); const n = L[0]; const t = n.at; for (const u of this.units) u.at -= t; for (const c of this.casts) c.at -= t; this.turnBonus = this.bonus.shift(); this.bonus.push(this.rollBonus()); this.turn++; if (n.cast) this.casts.splice(this.casts.indexOf(n.cast), 1); return n; }
  startTurn(u) { const ev = []; if (u.ceduto) return ev; /* è lo stesso turno di prima, solo più tardi */ for (const [k, t] of this.terra) if (t.fino < this.turn) this.terra.delete(k); if (this.sta(u, 'fuoco')) this.scotta(ev, u); if (u.rotta) { u.rotta = 0; if (u.boss) u.gdMax = Math.min(12, u.gdMax + 1); u.gd = u.gdMax; u.salta = 1; ev.push({ t: 'ripresa', u }); } if (u.dono === 'coro') for (const v of this.squadra()) if (v !== u && this.d(u, v) <= 1 && v.pv < v.maxPv) this.heal(ev, v, v.maxPv * .08); if (this.turnBonus === 'cura') { const n = Math.round(u.maxPv * .1); u.pv = Math.min(u.maxPv, u.pv + n); ev.push({ t: 'heal', u, n }); } if (u.fiato) u.ps = Math.min(100, u.ps + u.fiato); if (this.turnBonus === 'spirito') { u.ps = Math.min(100, u.ps + 20); } if (u.st.dot) { const n = Math.min(u.pv - 1, Math.round(u.maxPv * (u.boss ? .025 : .07))); if (n > 0) { u.pv -= n; ev.push({ t: 'dmg', u, n, dot: 1 }); } } const temeva = u.st.paura; for (const k in u.st) if (--u.st[k] <= 0) delete u.st[k]; if (temeva && !u.st.paura) this.gloria(ev, u, -10, 'Erano parole.'); if (u.tolte && !u.st.muto) this.ridai(ev, u); u.def = false; u.passi = 0; u.da = u.x + ',' + u.y; this.rInizio(ev, u); if (!u.salta) this.vapora(ev, u, 1); return ev; }
  reach(u, mov = u.mov) { const m = new Map([[u.x + ',' + u.y, { x: u.x, y: u.y, d: 0, p: null }]]), q = [m.get(u.x + ',' + u.y)]; while (q.length) { if (this.marea) q.sort((a, b) => a.d - b.d); const c = q.shift(); if (c.d >= mov) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = c.x + a, y = c.y + b, k = x + ',' + y; if (x < 0 || y < 0 || x >= this.w || y >= GH || m.has(k) || this.muri.size && this.chiuso(u, x, y)) continue; const o = this.units.find(v => v.pv > 0 && v !== u && this.d(v, { x, y }) === 0); if (o && o.side !== u.side) continue; const d = c.d + (!u.nuota && this.allagata(x, y) ? 2 : 1); if (d > mov) continue; const n = { x, y, d, p: c, no: !!o }; m.set(k, n); q.push(n); } } for (const [k, v] of m) if (v.no) m.delete(k); return m; }
  path(c) { const p = []; while (c) { p.unshift([c.x, c.y]); c = c.p; } return p; }
  // Miglior casella da cui colpire tgt con una certa gittata
  spot(u, tgt, range, moved) {
    // Chi arretra, con pochi PV, colpisce dalla casella più lontana dal gruppo
    if (!moved && range > 2 && !u.fisso && u.pv < u.maxPv * .45 && this.parte(u)?.k === 'arretra') { const V = this.alive(0); let b = null, bs = -1; for (const c of this.reach(u).values()) { if (this.d(c, tgt) > range) continue; const s = Math.min(...V.map(v => this.d(c, v))) * 10 - c.d * .5; if (s > bs) { bs = s; b = c; } } return b; }
    // Chi decide da solo (`moved` non detto) cerca anche le spalle, se ci arriva; chi gioca ci va toccando la casella
    const solo = moved === undefined && !u.fisso, gira = solo && this.aggira(u, tgt), qui = this.d(u, tgt) <= range; if (moved || qui && !gira && !(solo && this.sta(u, 'fuoco'))) return qui ? { x: u.x, y: u.y, d: 0, p: null } : null; let b = null, bs = -1e9; for (const c of this.reach(u).values()) { const d = this.d(c, tgt); if (d > range) continue; const s = -c.d * .5 + (range > 1 ? d * 1.2 : 0) - c.y * .01 + (this.spalle({ x: c.x, y: c.y, big: u.big }, tgt) ? gira ? 1.6 : .3 : 0) - (this.brucia(c.x, c.y) ? 5 : 0); if (s > bs) { bs = s; b = c; } } return b; }
  // I nemici alle prime armi non ci pensano, gli altri una volta su due (`astuto`, deciso insieme all'intenzione); quelli grandi non ce la fanno
  aggira(u, tgt) { return !tgt.fermo && !u.big && (!u.side || !!u.astuto); }
  // Da dove partirà il colpo, e quanto farà: la stessa cosa che poi succede davvero
  daDove(u, v, sk, moved) { if (sk.dash) { const c = this.adj(v, u); if (c) return c; } return this.spot(u, v, sk.basic ? u.rng : sk.range, moved) || u; }
  stima(u, v, sk, c) { if (!c || u.x === undefined) return this.dmg(u, v, sk, false); const { x, y } = u; u.x = c.x; u.y = c.y; const r = this.dmg(u, v, sk, false); r.push(sk.basic || sk.kind === 'tec' ? this.spalle(u, v) : false, sk.spinge && !v.big && !v.fermo ? this.scivola(u, v, sk.spinge) : null); u.x = x; u.y = y; return r; }
  cost(u, id) { const s = SKILLS[id]; if (!this.regge(u, s)) return false; if (s.kind === 'ris') return u.ps >= 100; if (s.kind === 'tec') return u.ps >= (s.ps || 0); return u.pe >= this.pe(u, s); }
  // Quanto costa un'arte a chi la lancia
  pe(u, s) { return Math.round((s.pe || 0) * (u.dono === 'risparmio' ? .8 : 1)); }
  combos(u) { return [...this.a3(u), ...COMBOS.filter(c => c.pair.includes(u.id) && !(c.tranne && c.tranne === S.storia) && (!c.solo || c.solo === S.storia)).map(c => { const o = this.units.find(v => v.id === c.pair.find(p => p !== u.id) && v.side === u.side); return o && { ...c, mate: o, ok: o.pv > 0 && u.ps >= 30 && o.ps >= 30 && dist(u, o) <= 3, why: o.pv <= 0 ? 'Compagno a terra' : dist(u, o) > 3 ? 'Troppo lontani (massimo 3 caselle)' : `Servono 30 PS a testa: ${u.name} ne ha ${u.ps}, ${o.name} ${o.ps}` }; }).filter(Boolean)]; }
  // I colpi a tre (data/trii.js): uno solo per scontro. `mate` e `terzo` sono gli altri due
  a3(u) {
    if (u.side || this.fatto3) return []; return TRII.filter(c => c.tre.includes(u.id) && pronto3(c)).map(c => {
      const Q = c.tre.filter(k => k !== u.id).map(k => this.units.find(v => v.id === k && v.side === u.side)); if (!Q.every(Boolean)) return null; const giu = Q.find(q => q.pv <= 0), lungi = Q.find(q => dist(u, q) > 3), fiacco = [u, ...Q].find(q => q.ps < PS3);
      return { ...c, mate: Q[0], terzo: Q[1], ok: !giu && !lungi && !fiacco, why: giu ? `${giu.name} è a terra` : lungi ? `${lungi.name} è lontano (massimo 3 caselle)` : fiacco ? `Servono ${PS3} PS a testa: ${fiacco.name} ne ha ${Math.floor(fiacco.ps)}` : '' };
    }).filter(Boolean);
  }
  targets(c, area, side) { return this.alive(side).filter(u => this.d(u, c) <= area); }
  // Una combo colpisce con la forza media di chi la fa, e cresce col legame
  inDue(u, c) { const L = [u, c.mate, c.terzo].filter(Boolean); return [{ mag: 0, atk: L.reduce((n, q) => n + Math.max(q.atk, q.mag), 0) / L.length, st: u.st, ps: 0, at: 0 }, { pow: c.pow * (1 + .1 * Math.min(3, S.bond?.[c.id] || 0)), el: c.el, delay: c.delay, slow: c.slow, combo: 1, id: c.id }]; }
  dmg(u, v, sk, crit) { const mag = sk.kind === 'arte' || sk.mag || (sk.basic && u.magA), A = (mag ? u.mag : u.atk) * (u.st.furia ? 1.3 : 1), D = (mag ? v.res : v.dif) * (v.st.scudo ? 1.6 : 1) * (v.def ? 1.6 : 1); let n = A * (sk.pow || 1) * (u.foe ? this.f.tut ? 1 : 1.62 * this.diff.dmg * (u.forza || 1) : 1.06) * K / (K + D); const weak = sk.el && v.weak === sk.el; if (weak) n *= 1.5; if (v.st.paura) n *= PAURA; if (u.vap !== undefined) n *= .7 + .15 * u.vap; if (crit) n *= 1.5; if (this.alture.size && this.alto(u) && !this.alto(v)) n *= ALTURA; if (sk.el === 'acqua' && this.bagnato(v)) n *= 1.25; if (sk.el === 'fuoco' && this.bagnato(v)) n *= .7; if ((sk.basic || sk.kind === 'tec') && this.spalle(u, v)) n *= SPALLE + (u.dono === 'spalle' ? .2 : 0); const lontano = this.d(u, v); if (lontano > 1 && this.sta(v, 'erba')) n *= ERBA; if (lontano > 2 && this.cielo === 'vento') n *= VENTO; if (u.branco && this.alive(u.side).some(q => q !== u && q.branco === u.branco && this.d(q, v) <= 1)) n *= 1.2; if (u.carica) n *= 1 + .09 * (u.passi || 0); const pro = v.fermo ? this.squadra().some(q => q.def && this.d(q, v) <= 1) : !v.guardia && v.side === 1 && this.alive(1).some(q => q !== v && q.guardia && this.d(q, v) <= 1); if (pro) n *= .65; if (v.rotta) n *= ROTTA; n *= this.rDanno(u, v, sk); return [n, weak, pro]; }
  // «Ti copro» (data/copro.js): chi si mette in mezzo prende quasi tutto il colpo (PARTE) e lo regge. Vale fino alla fine di quella mossa, poi basta per tutto lo scontro
  salva(v, n) {
    if (v.side || v.fermo || S.storia || this.f.tut) return null; const c = this.coperto; if (c) return c.v === v && !c.fine && c.q.pv > n * PARTE ? c.q : null; if (n < v.pv) return null;
    const F = S.legami?.fianco || {}, q = this.squadra().filter(q => q !== v && COPRO[q.id] && !q.casting && !q.copre && this.d(q, v) <= 1 && q.pv > n * PARTE + q.maxPv * .1 && (F[[q.id, v.id].sort().join('+')] || 0) >= INSIEME).sort((a, b) => b.pv - a.pv)[0]; if (q) this.coperto = { q, v }; return q || null;
  }
  hurt(ev, u, v, sk, k = 1, i = 0) { const crit = this.turnBonus === 'crit' || this.rand() < (u.dono === 'fortuna' ? .16 : .06); const dietro = !i && (sk.basic || sk.kind === 'tec') && this.spalle(u, v); if (dietro) this.voltano.push([v, u]); let [n, weak, pro] = this.dmg(u, v, sk, crit); n = Math.max(1, Math.round(n * k * (.92 + this.rand() * .16))); if (this.f.until && v.boss) n = Math.min(n, Math.max(0, v.pv - 1)); const q = this.salva(v, n); if (q) { ev.push({ t: 'txt', u: v, s: 'Al riparo' }); v = q; n = Math.max(1, Math.round(n * PARTE)); weak = pro = false; } if (this.coperto?.q === v && !this.coperto.fine) n = Math.min(n, v.pv - 1); if (v.boss && v.side && !u.side) { if (this.reg?.k === 'ripete' && !i && this.rv.L.includes(this.chiave(sk))) ev.push({ t: 'txt', u: v, s: 'Già visto' }); this.rv.u = u; this.rv.colpo = this.chiave(sk); } if (v.dono === 'ultimo' && n >= v.pv && v.pv > 1 && !v.usato) { v.usato = 1; n = v.pv - 1; ev.push({ t: 'txt', u: v, s: 'Resta in piedi' }); } v.pv = Math.max(0, v.pv - n); if (v.dono === 'riparo' && !v.usato && v.pv > 0 && v.pv < v.maxPv / 2) { v.usato = 1; this.buff(ev, v, 'scudo'); } if (v.dono === 'spina' && u.side !== v.side && !i && (sk.basic || sk.kind === 'tec') && this.d(u, v) <= 1) { const m = Math.min(u.pv - 1, Math.round(n * .3)); if (m > 0) { u.pv -= m; ev.push({ t: 'dmg', u, n: m, dot: 1 }); } } if (v.pv <= 0 && u.dono === 'scatto' && u.side !== v.side) u.svelto = 1; v.ps = Math.min(100, v.ps + Math.round(5 + n / v.maxPv * 55)); u.ps = Math.min(100, u.ps + (sk.basic ? 11 : 4)); ev.push({ t: 'dmg', u: v, n, crit, weak, dietro }); if (pro && k === 1) ev.push({ t: 'txt', u: v, s: 'Protetto' }); if (this.reg?.k === 'arti' && u.boss && v.pv > 0 && v.casting) this.ferma(ev, v);
    if (u.side && !v.side && this.reg?.k === 'filo' && this.legati?.includes(v)) { const q = this.legati.find(q => q !== v), m = Math.min(q.pv - 1, Math.round(n * this.reg.su)); if (m > 0) { q.pv -= m; ev.push({ t: 'dmg', u: q, n: m }); } }
    if (v.st.paura && v.side) { delete v.st.paura; this.gloria(ev, v, 6, 'Parola mantenuta.'); }
    if (v.pv > 0) { if (!i) this.incrina(ev, v, this.tacche(v, sk, weak, crit, u)); if (sk.delay) { v.at += sk.delay * (v.boss ? .4 : 1); ev.push({ t: 'txt', u: v, s: 'Ritardo' }); if (!v.boss) this.ferma(ev, v); } if (sk.slow && v.dono !== 'asciutto' && this.rand() < (v.boss ? .5 : .85)) { v.st.lento = 3; ev.push({ t: 'txt', u: v, s: 'Lentezza' }); } if (sk.dot && v.dono !== 'pulito' && this.rand() < .7) { v.st.dot = 3; ev.push({ t: 'txt', u: v, s: sk.el === 'fuoco' ? 'Scottatura' : 'Veleno' }); } if (sk.ruba && !i) this.ruba(ev, v); } else this.cade(ev, v); }
  // Guardia dei nemici: i colpi normali la toccano solo se critici, le tecniche tolgono una tacca, il punto debole e i colpi grossi una in più
  tacche(v, sk, weak, crit, u) { if (v.side !== 1 || !v.gdMax || v.rotta) return 0; return Math.min(v.gd, (sk.basic ? +(!!crit || u?.dono === 'tacca') : sk.kind === 'arte' && u?.dono === 'incrina' ? 2 : 1) + (weak ? 1 : 0) + (sk.kind === 'ris' || sk.combo ? 1 : 0)); }
  incrina(ev, v, n) {
    if (!n) return; v.gd -= n; ev.push({ t: 'guardia', u: v, n }); if (v.gd > 0) return; v.rotta = 1; if (v.boss) this.rv.zitta = 1; this.spezzate++; v.piano = null; v.at += v.boss ? 12 : 25; ev.push({ t: 'rotta', u: v }); this.gloria(ev, v, 2);
    this.ferma(ev, v);
  }
  // Chi preparava qualcosa smette: se lo preparava in due, si fermano tutti e due
  ferma(ev, v) {
    for (const c of this.casts.filter(q => q.u === v || q.mate === v)) { this.casts.splice(this.casts.indexOf(c), 1); c.u.casting = null; if (c.mate) { c.mate.casting = null; this.fermate++; } ev.push({ t: 'stop', c }); const w = v.pv > 0 ? v : c.mate && (c.u === v ? c.mate : c.u); if (w && w.pv > 0) ev.push({ t: 'txt', u: w, s: 'Interrotto!' }); } v.casting = null;
  }
  // Un colpo in due: una volta per scontro, dopo i primi turni, se c'è un compagno adatto e libero. Nelle storie a parte solo quelli con `st`; mai con i capi e negli scontri con un obiettivo
  // Che cosa fa per i suoi (data/ruoli.js). Due volte per tipo di nemico in uno scontro, così non si allunga all'infinito
  parte(u) { return u.side === 1 && u.foe && !u.boss && !this.f.tut && !this.meta && (!S.storia || RUOLI[u.kind]?.st) && RUOLI[u.kind] || null; }
  ruolo(u) {
    const r = this.parte(u); if (!r?.id || (this.usati[u.kind] || 0) + this.alive(1).filter(q => q !== u && q.kind === u.kind && q.piano?.id === r.id).length >= 2) return null; // conta anche chi l'ha già annunciata
    const sk = SKILLS[r.id], L = this.alive(1).filter(q => q !== u && !q.rotta && this.d(u, q) <= sk.range), q = v => v.pv / v.maxPv;
    const v = r.k === 'incita' ? L.filter(v => !v.st.furia && RUOLI[v.kind]?.k !== 'cura').sort((a, b) => Math.max(b.atk, b.mag) - Math.max(a.atk, a.mag))[0] : L.filter(v => q(v) < (r.k === 'cura' ? .8 : .75) && (r.k === 'cura' ? !this.casts.some(c => c.follow === v) : q(u) > .5 && q(u) > q(v) && !v.copre && !v.big && this.adj(v, u))).sort((a, b) => q(a) - q(b))[0];
    return v ? { k: 'sk', id: r.id, cell: { x: v.x, y: v.y }, target: v } : null;
  }
  // Un colpo su un solo bersaglio lo prende chi gli si è messo davanti, se è ancora in piedi e in guardia. Una volta sola
  copre(ev, v, area) { const q = v.copre; if (!q || area) return v; v.copre = null; if (q.pv <= 0 || q.rotta || this.d(q, v) > 1) return v; ev.push({ t: 'txt', u: v, s: 'Coperto' }); return q; }
  coppia(u) {
    if (u.side !== 1 || this.duo || this.f.meta || this.f.tut || this.turn < 4 || this.units.some(q => q.boss)) return null;
    const libero = q => q.pv > 0 && !q.casting && !q.rotta && !q.salta;
    for (const d of COPPIE) { if (S.storia && !d.st || !d.di.includes(u.kind) || !libero(u)) continue; const altro = d.di[0] === u.kind ? d.di[1] : d.di[0], m = this.alive(1).find(q => q !== u && q.kind === altro && libero(q)); if (!m) continue; const cell = this.alive(0).map(v => ({ v, n: this.targets(v, 1, 0).length + this.rand() * .5 })).sort((a, b) => b.n - a.n)[0]?.v; if (cell) return { k: 'coppia', d, mate: m, target: cell }; }
    return null;
  }
  // `ruba` in una tecnica: chi viene colpito dimentica una mossa per tre turni, una sola alla volta e mai l'unica. `ridai` in una cura gliela rende
  ruba(ev, v) { if (v.side || v.fermo || v.tolte || v.sk.length < 2) return; const id = v.sk[Math.floor(this.rand() * v.sk.length)]; v.tolte = v.sk; v.sk = v.sk.filter(k => k !== id); v.st.muto = 3; ev.push({ t: 'txt', u: v, s: `Dimentica ${SKILLS[id].name}` }); }
  ridai(ev, v) { if (!v.tolte) return; v.sk = v.tolte; delete v.tolte; delete v.st.muto; ev.push({ t: 'txt', u: v, s: 'Se la ricorda' }); }
  heal(ev, v, n) { if (v.pv <= 0) return; if (v.dono === 'cura') n *= 1.33; n = Math.min(v.maxPv - v.pv, Math.round(n)); v.pv += n; ev.push({ t: 'heal', u: v, n }); }
  buff(ev, v, b) { v.st[b] = 4; ev.push({ t: 'txt', u: v, s: b === 'furia' ? 'Attacco ↑' : 'Difesa ↑' }); }
  // Risolve l'effetto di una tecnica su una casella
  apply(u, sk, cell) {
    const ev = []; const foe = 1 - u.side; if (sk.soffia) for (const v of this.targets(cell, sk.area || 0, sk.target === 'ally' ? u.side : foe)) this.vapora(ev, v, sk.soffia); if (sk.target === 'allies') { for (const v of this.units.filter(q => q.side === u.side)) { if (v.pv <= 0 && sk.revive) { v.pv = 1; v.at = 60; ev.push({ t: 'rise', u: v }); } this.heal(ev, v, v.maxPv * sk.healPct); if (sk.haste && v.pv > 0) { v.at = Math.max(1, v.at - sk.haste); ev.push({ t: 'txt', u: v, s: 'Turno anticipato' }); } if (sk.buff && v.pv > 0) this.buff(ev, v, sk.buff); } }
    else if (sk.target === 'ally' || sk.target === 'self') { for (const v of this.targets(sk.target === 'self' ? u : cell, sk.area || 0, u.side)) { if (sk.heal) this.heal(ev, v, u.mag * sk.heal + 12); if (sk.quota || sk.healPct) this.heal(ev, v, v.maxPv * (sk.quota || sk.healPct)); if (sk.copre) { v.copre = u; ev.push({ t: 'txt', u: v, s: 'Coperto' }); } if (sk.ridai) this.ridai(ev, v); if (sk.haste) { v.at = Math.max(1, v.at - sk.haste); ev.push({ t: 'txt', u: v, s: 'Turno anticipato' }); } if (sk.buff) this.buff(ev, v, sk.buff); if (sk.buff2) this.buff(ev, v, sk.buff2); } if (sk.chiama) for (const v of this.squadra()) if (CHARS[v.id]?.turno) { v.ascolta = 1; v.at = Math.max(1, v.at - sk.chiama); ev.push({ t: 'txt', u: v, s: 'Ti ascolta' }); } if (sk.taunt) { this.taunt = { u, n: 3 }; ev.push({ t: 'txt', u, s: 'Provocazione' }); } }
    else { const L = sk.target === 'foes' ? this.alive(foe) : this.targets(cell, sk.area || 0, foe); const h = sk.hits || 1; for (const v0 of L) { const v = this.copre(ev, v0, sk.area || L.length > 1); for (let i = 0; i < h && v.pv > 0; i++) this.hurt(ev, u, v, sk, 1 / h, i); if (sk.spinge && v.pv > 0) this.spingi(ev, u, v, sk.spinge); } if (sk.pow) this.cambiaTerra(ev, sk.el, cell, sk.target === 'foes' ? 99 : sk.area || 0); if (sk.steal && L[0] && this.rand() < .6) { const e = ENEMIES[L[0].kind], it = e?.drop?.[0]; if (it && !ITEMS[it].slot && !L[0].robbed) { L[0].robbed = 1; S.items[it] = (S.items[it] || 0) + 1; ev.push({ t: 'steal', u: L[0], s: ITEMS[it].name }); } else ev.push({ t: 'txt', u: L[0], s: 'Niente da rubare' }); } }
    return ev;
  }
  // Finita un'azione: chi l'ha fatta guarda il bersaglio, chi è stato preso alle spalle si volta
  gira(u, a) { const v = a.target || a.k === 'combo' && a.cell; if (v && v.side !== u.side && v !== u && a.k !== 'cambio' && (a.k !== 'item' || v.side === 1)) this.guarda(u, v); else if (a.k !== 'salta') this.fronte(u); this.volta(); }
  volta() { for (const [v, u] of this.voltano.splice(0)) if (v.pv > 0 && !v.rotta) this.guarda(v, u); }
  end(u, base = 100) { u.ceduto = u.preso = 0; if (!u.side) this.fatti++; if (u.da) u.mosso = u.da !== u.x + ',' + u.y; u.at += this.delay(u, u.svelto ? base * .55 : base); u.svelto = 0; if (this.taunt && --this.taunt.n <= 0) this.taunt = null; }
  // azione: {k:'atk'|'sk'|'combo'|'item'|'def'|'move', to, id, cell, target}
  exec(u, a) { if (a.k === 'cedi') return this.cedi(u, a.target);
    const ev = []; u.piano = null; if (a.k === 'salta') { u.salta = 0; this.end(u, 100); return ev; } if (a.k === 'resa') { const L = ARRESI[u.kind]; u.pv = 0; u.arreso = 1; ev.push({ t: 'resa', u, s: L[Math.floor(this.rand() * L.length)] }, { t: 'via', u }); return ev; } if (a.to && (a.to.x !== u.x || a.to.y !== u.y)) { const path = this.path(a.to); u.passi = path.length - 1; ev.push({ t: 'move', u, path }); u.x = a.to.x; u.y = a.to.y; }
    if (a.k === 'cambio') { const n = this.eroe(a.id, u.x, u.y); this.cambiato = { esce: u, entra: n }; n.fac = u.fac; this.units[this.units.indexOf(u)] = n; if (this.taunt?.u === u) this.taunt = null; for (const q of this.units) if (q.piano?.target === u) q.piano = null; for (const q of this.casts) if (q.follow === u) q.follow = n; ev.push({ t: 'cambio', u, n }); this.fatti++; const svelto = this.affiatati(u.id, n.id); n.at = this.delay(n, svelto ? 40 : 100); if (svelto) { n.ps = Math.min(100, n.ps + 20); ev.push({ t: 'txt', u: n, s: 'Il posto è tuo' }); } }
    if (a.k === 'atk') { const v = a.target, sk = { pow: 1, basic: 1, el: u.colpoEl, fx: u.rng > 1 ? (u.magA ? 'time' : 'shot') : 'slash' }; ev.push({ t: 'act', u, sk, cell: { x: v.x, y: v.y }, v }); const e2 = []; this.hurt(e2, u, this.copre(e2, v), sk); if (u.sorso) u.pe = Math.min(u.maxPe, u.pe + u.sorso); ev.push({ t: 'fx', fx: sk.fx, cell: v, ev: e2, u }); this.end(u, 100); }
    if (a.k === 'sk') { const sk = { ...SKILLS[a.id], id: a.id }; if (RUOLI[u.kind]?.id === a.id) this.usati[u.kind] = (this.usati[u.kind] || 0) + 1; if (sk.kind === 'ris') u.ps = 0; else if (sk.kind === 'tec') u.ps -= sk.ps || 0; else u.pe -= this.pe(u, sk);
      if (sk.cast || sk.kind === 'arte') { const c = { u, sk, cell: { x: a.cell.x, y: a.cell.y }, follow: a.target && sk.target === 'ally' ? a.target : null, at: (sk.cast || 12) * 14 / u.vel * 1.5 * (u.dono === 'rapide' ? .4 : 1) }; this.casts.push(c); u.casting = c; ev.push({ t: 'cast', u, sk, cell: c.cell }); this.end(u, sk.svelta || 100); u.at = Math.max(u.at, c.at + 5); }
      else { ev.push({ t: 'act', u, sk, cell: a.cell, v: a.target, big: sk.kind === 'ris' }); if (sk.dash && a.target) { const c = this.adj(a.target, u); if (c) { u.x = c.x; u.y = c.y; ev.push({ t: 'dash', u, x: c.x, y: c.y }); } } ev.push({ t: 'fx', fx: sk.fx, cell: a.cell, area: sk.area, all: sk.target === 'foes' || sk.target === 'allies', ev: this.apply(u, sk, a.cell), u }); if (sk.vap) this.vapora(ev, u, sk.vap); this.end(u, sk.svelta || (sk.kind === 'ris' ? 130 : 110)); } }
    if (a.k === 'coppia') { const [g, m] = a.d.di[0] === u.kind ? [u, a.mate] : [a.mate, u], sk = { ...a.d, kind: 'arte', area: 1, warn: 1, mag: g.magA, target: 'foe' }, c = this.duo = { u: g, mate: m, sk, cell: { x: a.target.x, y: a.target.y }, at: 58 }; this.casts.push(c); g.casting = m.casting = c; g.piano = m.piano = null; ev.push({ t: 'cast', u: g, m, sk, cell: c.cell }); this.end(u, 60); for (const q of [g, m]) q.at = Math.max(q.at, c.at + 5); }
    if (a.k === 'combo') { const c = a.combo, m = c.mate, m3 = c.terzo; for (const q of [u, m, m3]) if (q) q.ps -= 30; if (m3) this.fatto3 = c.id; ev.push({ t: 'combo', u, m, m3, c, cell: a.cell }); const e2 = []; if (c.heal || c.buff || c.haste) for (const v of this.alive(u.side)) { if (c.heal) this.heal(e2, v, v.maxPv * c.heal); if (c.buff) this.buff(e2, v, c.buff); if (c.haste && v !== u) v.at = Math.max(1, v.at - c.haste); } if (c.pow) { const [j, colpo] = this.inDue(u, c); for (const v of this.targets(a.cell, c.area || 0, 1 - u.side)) for (let i = 0; i < (c.hits || 1) && v.pv > 0; i++) this.hurt(e2, j, v, colpo, 1 / (c.hits || 1), i); this.cambiaTerra(e2, c.el, a.cell, c.all ? 99 : c.area || 0); } if (c.healPair) for (const v of [u, m]) this.heal(e2, v, v.maxPv * c.healPair); if (c.healTre) for (const v of [u, m, m3]) this.heal(e2, v, v.maxPv * c.healTre); ev.push({ t: 'fx', fx: c.heal ? 'heal' : { tempo: 'time', terra: 'smash', acqua: 'ice', fuoco: 'fire', vento: 'wind' }[c.el] || 'slash', cell: a.cell || u, area: c.area, all: c.all, ev: e2, u, big: 1 }); this.end(u, 120); }
    if (a.k === 'item') { const it = ITEMS[a.id]; S.items[a.id]--; if (!S.items[a.id]) delete S.items[a.id]; const e2 = [], v = a.target; if (it.use === 'heal') this.heal(e2, v, it.v); if (it.use === 'healall') for (const q of this.alive(u.side)) this.heal(e2, q, it.v); if (it.use === 'pe') { v.pe = Math.min(v.maxPe, v.pe + it.v); e2.push({ t: 'txt', u: v, s: `+${it.v} PE` }); } if (it.use === 'ps') { v.ps = Math.min(100, v.ps + it.v); e2.push({ t: 'txt', u: v, s: `+${it.v} PS` }); } if (it.use === 'revive') { v.pv = Math.round(v.maxPv * it.v); v.at = 60; e2.push({ t: 'rise', u: v }); } if (it.use === 'bomb') for (const q of this.targets(a.cell, 1, 1 - u.side)) { q.pv = Math.max(this.f.until && q.boss ? 1 : 0, q.pv - it.v); e2.push({ t: 'dmg', u: q, n: it.v }); if (q.pv <= 0) { e2.push({ t: 'ko', u: q }); this.ferma(e2, q); } } ev.push({ t: 'act', u, sk: { name: it.name, kind: 'obj' }, cell: a.cell || v }, { t: 'fx', fx: it.use === 'bomb' ? 'fire' : 'heal', cell: a.cell || v, area: it.use === 'bomb' ? 1 : 0, ev: e2, u }); this.end(u, 80); }
    if (a.k === 'cosa') this.usa(ev, u, a.cosa);
    if (a.k === 'bluff') { this.minaccia(ev, u, a.target); this.end(u, 70); }
    if (a.k === 'parla') { this.dice(ev, u); this.end(u, 60); }
    if (a.k === 'def') { u.def = true; u.ps = Math.min(100, u.ps + 12); ev.push({ t: 'txt', u, s: 'In guardia' }); this.end(u, 70); } if (a.k === 'move') this.end(u, 60); if (this.meta?.k === 'applauso' && !u.side) { this.plaude(ev, u, a); if (ev.some(e => e.t === 'rotta' || e.ev?.some(q => q.t === 'rotta'))) this.plauso(ev, u, 6); }
    this.gira(u, a); this.alza(ev); this.rinforzi(ev); this.ondata(ev); this.rFine(ev); return this.svolte(ev);
  }
  adj(v, u) { let b = null, bd = 99; for (let y = 0; y < GH; y++) for (let x = 0; x < this.w; x++) if (this.d({ x, y }, v) === 1 && !this.taken(x, y, u)) { const d = dist({ x, y }, u); if (d < bd) { bd = d; b = { x, y }; } } return b; }
  resolveCast(c) { c.u.casting = null; if (c.mate) c.mate.casting = null; if (c.u.pv <= 0) return []; const cell = c.follow || c.cell; const ev = [{ t: 'act', u: c.u, m: c.mate, sk: c.sk, cell, go: 1 }, { t: 'fx', fx: c.sk.fx, cell, area: c.sk.area, ev: this.apply(c.u, c.sk, cell), u: c.u }]; this.volta(); this.rinforzi(ev); this.rFine(ev, 1); return this.svolte(ev); }
  // I meriti di una vittoria: valgono qualche corona in più
  meriti() { return [!this.cadute && 'nessuno a terra', this.spezzate && (this.spezzate > 1 ? `${this.spezzate} guardie spezzate` : 'guardia spezzata'), this.fermate && 'colpo in due fermato', this.sorpresa && 'di sorpresa'].filter(Boolean); }
  status() { const m = this.meta; if (!this.squadra().length || m?.k === 'proteggi' && !this.units.some(u => u.fermo && u.pv > 0)) return 'lose'; if (m?.k === 'ferma') { if (!this.alive(1).some(u => u.scappa)) return 'win'; if (!this.restano) return 'lose'; } if (m?.k === 'resisti' && !this.restano || m?.k === 'bandiere' && this.bandiere.every(b => !b.di)) return 'win'; if (m?.k === 'applauso' && (this.plausi >= 100 || !this.restano)) return 'win'; if (!this.alive(1).length) return 'win'; if (this.f.until) { const b = this.units.find(u => u.boss); if (b && b.pv / b.maxPv <= this.f.until) return 'win'; } return null; }
  // Scelta automatica: vale per i nemici e per il gruppo nelle prove
  ai(u) { if (u.salta) return { k: 'salta' }; const b = !u.side && this.bandiere.length && this.versoBandiera(u); if (b) return b; if (u.side === 1 && this.vale(u)) { const p = u.piano; if (p.k === 'coppia') return p; return p.target && p.target !== u && p.target.side !== u.side ? { ...p, to: this.spot(u, p.target, this.gittata(u, p)), cell: { x: p.target.x, y: p.target.y } } : p; } return this.decidi(u, 1); }
  // Le cose del posto (data/posto.js): chi ci arriva, con la portata del suo attacco, le usa una volta sola. Colpiscono chi sta accanto, compagni compresi, tranne chi le usa
  mosso(u, c, moved) { return this.spot(u, c, Math.max(1, u.rng), moved); }
  colti(u, c) { return this.alive().filter(v => v !== u && !v.fermo && this.d(v, c) <= 1); }
  mossa1(u, c) { const q = COSE[c.k]; return { ...q.sk, name: q.n, kind: 'cosa', area: 1, mag: u.mag > u.atk ? 1 : 0 }; }
  usa(ev, u, c) {
    if (!this.cose.includes(c)) return; const sk = this.mossa1(u, c), e = []; ev.push({ t: 'act', u, sk, cell: { x: c.x, y: c.y } }); const L = this.colti(u, c); this.cose.splice(this.cose.indexOf(c), 1);
    for (const v of L) { this.hurt(e, u, v, sk); if (sk.tacca && v.side && v.pv > 0 && !v.rotta && v.gdMax) this.incrina(e, v, Math.min(v.gd, sk.tacca)); if (sk.spinge && v.pv > 0) this.spingi(e, { x: c.x, y: c.y, lv: u.lv }, v, sk.spinge); }
    this.cambiaTerra(e, sk.el, c, 1); if (COSE[c.k].fiamme) { for (const [x, y] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = c.x + x, Y = c.y + y; if (X >= 0 && Y >= 0 && X < this.w && Y < GH && !this.muro(X, Y)) this.terra.set(X + ',' + Y, { k: 'fuoco', fino: this.turn + 12 }); } }
    ev.push({ t: 'cosa', c }, { t: 'fx', fx: sk.fx, cell: { x: c.x, y: c.y }, area: 1, ev: e, u }); this.end(u, 70);
  }
  // Il pilota le usa se prende due nemici, o ne mette a terra uno, e nessuno dei suoi
  conviene(u) { let b = null, bs = 0; for (const c of this.cose) { const to = this.mosso(u, c); if (!to) continue; const L = this.colti(u, c), sk = this.mossa1(u, c); if (L.some(v => !v.side)) continue; const n = L.length + L.filter(v => this.dmg(u, v, sk)[0] * .92 >= v.pv).length; if (n >= 2 && n > bs) { bs = n; b = { k: 'cosa', cosa: c, to, cell: { x: c.x, y: c.y } }; } } return b; }
  // Bandiere: chi può arrivare a una dell'altro ci va, e da lì colpisce se ha qualcuno a tiro
  versoBandiera(u) {
    const foes = this.alive(1), da = c => foes.filter(v => this.d(c, v) <= u.rng).sort((a, b) => a.pv - b.pv)[0], L = this.bandiere.filter(b => b.di), r = this.reach(u); for (const b of L) { const c = r.get(b.x + ',' + b.y); if (c) { const v = da(c); return v ? { k: 'atk', to: c, target: v } : { k: 'move', to: c }; } }
    if (!L.length || foes.some(v => this.d(u, v) <= u.mov + u.rng)) return null; const b = L.sort((a, q) => dist(a, u) - dist(q, u))[0]; let c = null, m = 99; for (const q of r.values()) { const d = Math.hypot(q.x - b.x, q.y - b.y) + (this.brucia(q.x, q.y) ? 2 : 0); if (d < m) { m = d; c = q; } } return c && c.d ? { k: 'move', to: c } : null;
  }
  // I nemici ogni tanto vanno a riprendersene una (`vuole`): la tengono in mente finché non ci arrivano o finché qualcuno non ci si ferma sopra
  riprende(u) {
    if (!this.bandiere.length || u.big || u.fisso) return null; if (u.vuole && (u.vuole.di || this.taken(u.vuole.x, u.vuole.y, u))) u.vuole = null; if (!u.vuole && this.rand() < .3) u.vuole = this.bandiere.filter(b => !b.di && !this.taken(b.x, b.y, u)).sort((a, q) => dist(a, u) - dist(q, u))[0] || null;
    const b = u.vuole; if (!b) return null; let c = null, m = 99; for (const q of this.reach(u).values()) { const d = Math.hypot(q.x - b.x, q.y - b.y); if (d < m) { m = d; c = q; } } return c && c.d ? { k: 'move', to: c } : null;
  }
  // Intenzioni: ogni nemico decide in anticipo e tiene la decisione finché si può fare. Quello che si vede è quello che farà
  gittata(u, p) { return p.k === 'atk' ? u.rng : SKILLS[p.id].range; }
  // Chi resta solo e ferito si arrende. L'intenzione si vede prima, come le altre
  // Chi ha annunciato la resa mantiene la parola anche se la casella del turno lo cura un po' (un decimo)
  cede(u) { return u.side === 1 && !!ARRESI[u.kind] && !u.boss && !S.storia && !this.meta && !this.f.tut && !this.f.until && !this.fasi.length && !u.casting && !u.rotta && u.pv <= u.maxPv * (RESA + (u.piano?.k === 'resa' ? .12 : 0)) && this.alive(1).length === 1 && this.units.filter(q => q.side).length > 1; }
  vale(u) {
    const p = u.piano; if (!p || p.k === 'move' || p.k === 'sk' && !this.regge(u, SKILLS[p.id]) || (p.k === 'resa') !== this.cede(u)) return false; if (p.k === 'resa') return true; if (p.k === 'coppia') return !this.duo && p.target.pv > 0 && p.mate.pv > 0 && !p.mate.casting && !p.mate.rotta && !p.mate.salta; if (p.k === 'def') return !this.alive(1 - u.side).some(v => this.spot(u, v, u.rng)); const sk = p.k === 'sk' && SKILLS[p.id], v = p.target; if (sk?.target === 'self') return !u.st[sk.buff]; if (!v || v.pv <= 0) return false; if (sk?.target === 'ally') return this.d(u, v) <= sk.range && (sk.quota ? v.pv < v.maxPv * .9 : sk.copre ? !v.copre && !!this.adj(v, u) && v.pv < v.maxPv * .85 : sk.heal ? v.pv < v.maxPv * .6 : !v.st[sk.buff]);
    const g = this.gittata(u, p), t = this.taunt?.u || this.rPunta(u); if (!this.spot(u, v, g)) return false; return !(t && t !== v && t.side !== u.side && t.pv > 0 && this.spot(u, t, g));
  }
  intenti() { if (!this.alive(0).length) return; for (const u of this.alive(1)) { if (u.casting || u.rotta || u.salta || u.vap >= VAPMAX) u.piano = null; /* con la caldaia piena salta la valvola: niente da annunciare */ else if (!this.vale(u)) u.piano = this.decidi(u); } }
  // Danno previsto dell'intenzione di un nemico, con le difese di adesso
  previsto(u) { const p = u.piano; if (!p || !p.target || p.target.side === u.side || p.k === 'coppia') return 0; const sk = p.k === 'atk' ? { pow: 1, basic: 1 } : SKILLS[p.id]; if (!sk.pow) return 0; const to = this.spot(u, p.target, this.gittata(u, p)), k = u.passi; u.passi = to ? to.d : 0; const [n] = this.stima(u, p.target, sk, sk.dash ? this.adj(p.target, u) || to : to); u.passi = k; return Math.round(n); }
  // Se il colpo annunciato arriverà alle spalle
  insidia(u) { const p = u.piano, sk = p?.k === 'atk' ? { basic: 1 } : p?.k === 'sk' && SKILLS[p.id]; if (!sk || !p.target || p.target.side === u.side || !sk.basic && sk.kind !== 'tec') return false; const c = sk.dash ? this.adj(p.target, u) : this.spot(u, p.target, this.gittata(u, p)); return !!c && this.spalle({ x: c.x, y: c.y, big: u.big }, p.target); }
  // subito: ha cambiato idea al momento di agire. Un aiuto ai suoi, allora, no: si deve vedere prima
  decidi(u, subito) {
    if (this.cede(u)) return { k: 'resa' };
    if (u.side) u.astuto = (u.lv || 0) >= 8 && this.rand() < .5;
    // `evita` in uno scontro: una persona del gruppo che i nemici, se c'è qualcun altro in piedi, lasciano stare
    let foes = this.alive(1 - u.side); if (u.side && this.evita && foes.some(v => v.id !== this.evita)) foes = foes.filter(v => v.id !== this.evita); const punta = this.rPunta(u), val = v => { const [n] = this.dmg(u, v, { pow: 1, basic: 1 }); let s = n / v.pv * 30 + (n >= v.pv ? 40 : 0) - this.d(u, v) * 3 + this.rand() * 14; if (v.dono === 'guida') s += 22; if (this.taunt?.u === v) s += 80; else if (punta === v) s += 60; if (v.casting?.mate) s += 25; if (v.def) s -= 8; if (v.fermo) s += 12; if (u.mira) s += (1 - v.pv / v.maxPv) * 40; return s; };
    if (this.meta?.k === 'ferma' && !u.side) foes.sort((a, b) => (b.scappa || 0) - (a.scappa || 0));
    if (u.side === 0) { const r = this.aiHero(u, foes); if (r) return r; }
    if (u.side) { const q = this.riprende(u) || this.rand() < .5 && this.coppia(u) || !subito && this.rand() < .75 && this.ruolo(u); if (q) return q; }
    // Chi scappa non combatte: va dove è più lontano dal gruppo
    if (u.scappa) { let c = null, m = -1; for (const q of this.reach(u).values()) { const d = Math.min(...foes.map(v => this.d(q, v))) + foes.reduce((a, v) => a + Math.hypot(q.x - v.x, q.y - v.y), 0) * .05; if (d > m) { m = d; c = q; } } return { k: 'move', to: c }; }
    // Chi lo provoca, o chi la sua regola gli fa guardare, viene prima di tutti se ci arriva: `vale()` pretende lo stesso, e senza questo annuncerebbe un colpo per poi farne un altro
    const chi = this.taunt?.u || punta, primi = g => u.side && chi && chi.side !== u.side && chi.pv > 0 && foes.includes(chi) && this.spot(u, chi, g) ? [chi] : foes;
    const bossCasting = this.casts.some(c => c.u === u); for (const [id, p] of (u.foe ? u.sk : [])) if (this.rand() < p) { const sk = SKILLS[id]; if (!this.regge(u, sk)) continue; if (sk.target === 'self') { if (!u.st[sk.buff]) return { k: 'sk', id, cell: u }; continue; } if (sk.target === 'ally') { const v = this.alive(u.side).filter(q => q !== u && (sk.heal ? q.pv < q.maxPv * .6 : !q.st[sk.buff]) && this.d(u, q) <= sk.range).sort((a, b) => a.pv / a.maxPv - b.pv / b.maxPv)[0]; if (v) return { k: 'sk', id, cell: { x: v.x, y: v.y }, target: v }; continue; } if (sk.kind === 'arte' && bossCasting) continue; let best = null, bs = -1; for (const v of primi(sk.range)) { const to = this.spot(u, v, sk.range); if (!to) continue; const n = this.targets(v, sk.area || 0, 1 - u.side).length * 20 + val(v); if (n > bs) { bs = n; best = { k: 'sk', id, to, cell: { x: v.x, y: v.y }, target: v }; } } if (best) return best; }
    let best = null, bs = -1e9; for (const v of primi(u.rng)) { const to = this.spot(u, v, u.rng); if (to && val(v) > bs) { bs = val(v); best = { k: 'atk', to, target: v }; } } if (best) return best;
    if (u.fisso) return { k: 'def' }; // di guardia: colpisce chi si avvicina, ma non lascia il posto
    const t = this.meta?.k === 'ferma' && !u.side ? foes[0] : foes.sort((a, b) => val(b) - val(a))[0]; let c = null, cd = 99; for (const q of this.reach(u).values()) { const d = this.d(q, t) + Math.hypot(q.x - t.x, q.y - t.y) * .1 + (this.brucia(q.x, q.y) ? 2 : 0); if (d < cd) { cd = d; c = q; } } return { k: 'move', to: c };
  }
  // parco: con il pulsante Auto il gruppo non tocca gli oggetti di chi gioca
  // Il gruppo in automatico aiuta anche i suoi: cure che valgono tutto intorno, attacco, difesa, turni anticipati, provocazione. Solo quando serve a qualcuno
  sostegno(u, foes, has) {
    const q = v => v.pv / v.maxPv, miei = this.alive(0), mira = v => foes.filter(e => e.piano?.target === v && e.piano.k !== 'move').length, vivi = foes.reduce((a, e) => a + e.pv, 0), lungo = vivi > miei.reduce((a, v) => a + Math.max(v.atk, v.mag), 0) * 3; let best = null, bs = 1;
    for (const id of u.sk) { const s = SKILLS[id]; if (!(s.target === 'ally' || s.target === 'self') || !has(id) || s.soffia || s.chiama || this.gia(id)) continue;
      const vale = v => { let p = 0; if (s.heal) p += Math.max(0, .75 - q(v)) * 2.2; for (const b of [s.buff, s.buff2]) { if (b === 'furia' && lungo && !(v.st.furia > 1)) p += .5; if (b === 'scudo' && !(v.st.scudo > 1)) p += mira(v) ? .3 + (1 - q(v)) * .5 : .1; } if (s.haste) p += s.haste / 100 * (v === u ? .8 : 1); return p; };
      let p = 0, c = null;
      if (s.target === 'self') { c = u; p = this.targets(u, s.area || 0, 0).reduce((a, v) => a + vale(v), 0); if (s.taunt && q(u) > .5) p += miei.filter(v => v !== u && q(v) < .6 && mira(v)).length * .7; }
      else for (const v of miei) if (this.d(u, v) <= s.range && !(s.haste && v === u)) { const t = this.targets(v, s.area || 0, 0).reduce((a, w) => a + vale(w), 0); if (t > p) { p = t; c = v; } }
      if (!s.svelta && !s.heal && !s.haste) p *= .6; // costa un turno intero: deve servire di più
      if (c && p > bs) { bs = p; best = { k: 'sk', id, cell: c === u && s.target === 'self' ? u : { x: c.x, y: c.y }, target: c }; } }
    return best;
  }
  aiHero(u, foes) {
    const nuova = id => !this.gia(id) || this.rand() < .25, low = this.alive(0).filter(v => v.pv < v.maxPv * .5).sort((a, b) => a.pv / a.maxPv - b.pv / b.maxPv)[0]; const dead = this.units.find(v => v.side === 0 && v.pv <= 0); const has = id => u.sk.includes(id) && this.cost(u, id);
    if (dead && S.items.sale && !this.parco) return { k: 'item', id: 'sale', target: dead }; if (low && !this.casts.some(c => c.sk.heal)) { for (const id of new Set(['curae', 'giagia', 'cura', 'riavvolgi', 'brodo', ...u.sk.filter(k => SKILLS[k].heal && SKILLS[k].target === 'ally')])) if (has(id) && this.d(u, low) <= 5) return { k: 'sk', id, cell: { x: low.x, y: low.y }, target: low }; if (low.pv < low.maxPv * .35 && !this.parco) for (const id of ['pozione3', 'pozione2', 'pozione']) if (S.items[id]) return { k: 'item', id, target: low }; }
    if (this.fama !== null && !this.alive(1).some(v => v.st.paura) && this.rand() < .4) { const v = this.daSpaventare(u).filter(v => this.crede(v) >= .55 && !v.casting?.mate).sort((a, b) => Math.max(b.atk, b.mag) - Math.max(a.atk, a.mag))[0]; if (v) return { k: 'bluff', target: v }; }
    if (this.cose.length) { const r = this.conviene(u); if (r) return r; }
    if (this.meta?.k !== 'applauso') { const r = this.sostegno(u, foes, has); if (r) return r; }
    if (u.ps >= 100 && SKILLS[u.ris].pow) { const s = SKILLS[u.ris]; for (const v of foes) { const to = s.target === 'foes' ? { x: u.x, y: u.y, d: 0 } : this.spot(u, v, s.range); if (to) return { k: 'sk', id: u.ris, to: to.d ? to : null, cell: v, target: v }; } }
    const co = this.combos(u).find(c => c.ok && c.pow && nuova(c.id)); if (co && this.rand() < .6) return { k: 'combo', combo: co, cell: foes[0] };
    // Il carbone: a chi ne ha poco fra i suoi, a chi sta per far saltare la valvola fra gli altri; l'acqua a chi è a metà strada. Chi è al massimo lo spende
    for (const id of u.sk) { const s = SKILLS[id]; if (!s.soffia || !this.cost(u, id) || this.rand() < .3) continue; const v = this.alive(s.target === 'ally' ? u.side : 1 - u.side).find(v => v.vap !== undefined && !v.salta && (s.target === 'ally' ? v.vap + s.soffia < VAPMAX : s.soffia > 0 ? v.vap + s.soffia > VAPMAX : v.vap === 3)), to = v && this.spot(u, v, s.range); if (to) return { k: 'sk', id, to, cell: { x: v.x, y: v.y }, target: v }; }
    for (const id of [...u.sk].reverse()) { const s = SKILLS[id]; if (!s.pow || s.soffia > 0 || !this.cost(u, id) || (u.vap === undefined || u.vap < VAPMAX) && this.rand() < .35 || !nuova(id) || (u.id === 'nives' && u.pe < 30)) continue; for (const v of foes) { const to = this.spot(u, v, s.range); if (to) return { k: 'sk', id, to, cell: { x: v.x, y: v.y }, target: v }; } } return null;
  }
}
