// Menu di gioco: gruppo, oggetti, equipaggiamento, diario, opzioni. E le botteghe.
import { S, DIFF, PASTI, stats, skillsOf, xpNext, give, save, opts, saveOpts, peek, POSTI, posto, descrivi } from './state.js';
import { CHARS, ITEMS, SKILLS, ELEM, COMBOS } from './data/chars.js';
import { ui, el, esc, auto } from './ui.js';
import { portraitURL } from './art/portraits.js';
import { Audio } from './audio.js';
import { STORY } from './data/story.js';
import { MAPS } from './data/maps.js';
import { mappaScelte } from './data/scelte.js';
const LAB = { pv: 'PV', pe: 'PE', atk: 'Attacco', dif: 'Difesa', mag: 'Magia', res: 'Resistenza', vel: 'Velocità' };
const members = () => [...S.party, ...Object.keys(S.roster).filter(k => !S.party.includes(k))];
const btn = (t, f, p, cls = '', dis = false) => { const b = el('button', 'btn ' + cls, t, p); b.disabled = dis; b.onclick = () => { Audio.sfx('ok'); f(); }; return b; };
const bars = (id) => { const m = S.roster[id], s = stats(id); return `<p>PV ${m.pv}/${s.pv}</p><div class="bar ${m.pv < s.pv * .3 ? 'bad' : ''}"><i style="width:${m.pv / s.pv * 100}%"></i></div><p>PE ${m.pe}/${s.pe}</p><div class="bar pe"><i style="width:${m.pe / s.pe * 100}%"></i></div>`; };
const who = (id, extra = '') => `<img alt="" src="${portraitURL(id)}"><div class="sp"><h3>${esc(CHARS[id].name)} <small>liv. ${S.roster[id].lv}</small></h3>${extra}</div>`;
const orario = s => `${Math.floor(s / 3600)} h ${String(Math.floor(s / 60) % 60).padStart(2, '0')} min`;
let root = null, main = null;
function shell(tabs, onClose) {
  root = el('div', '#menu', '', ui.root); const nav = el('nav', '', '', root); main = el('main', '', '', root); const bs = [];
  tabs.forEach(([t, f], i) => { const b = el('button', '', t, nav); bs.push(b); b.onclick = () => { bs.forEach(x => x.classList.toggle('on', x === b)); main.innerHTML = ''; main.scrollTop = 0; f(); if (i >= 0) Audio.sfx('ok'); }; });
  const x = el('button', 'x', 'Chiudi', nav); x.onclick = () => { root.remove(); root = null; Audio.sfx('no'); onClose(); }; openMenu.close = () => x.onclick(); bs[0].onclick(); return { close: () => x.onclick(), tab: i => bs[i].onclick() };
}
export const menuOpen = () => !!root;
export function openMenu(g) {
  return new Promise(res => { const done = () => { g.world.followers(); res(); }; const re = f => { main.innerHTML = ''; f(); };
    shell([['Gruppo', () => gruppo(re)], ['Oggetti', () => oggetti(re)], ['Equipaggia', () => equip(re)], ['Tecniche', tecniche], ['Diario', diario], ['Opzioni', () => opzioni(g)]], done); });
}
function gruppo(re) {
  const lock = S.flags.gruppoFesta && !S.flags.fuoco; const L = members(); el('p', 'full', lock ? 'Stasera ognuno festeggia per conto suo.' : L.length > 4 ? 'Combattono in quattro. Aren resta sempre nel gruppo.' : 'I compagni che viaggiano con te.', main).style.margin = 0;
  for (const id of L) { const c = el('div', 'card win' + (S.party.includes(id) ? '' : ' fuori'), who(id, `<p>${esc(CHARS[id].role)}</p>${bars(id)}<p>Esperienza ${S.roster[id].xp}/${xpNext(S.roster[id].lv)}</p><div class="bar xp"><i style="width:${S.roster[id].xp / xpNext(S.roster[id].lv) * 100}%"></i></div>`), main); if (id !== 'aren' && L.length > 4 && !lock) { const on = S.party.includes(id); btn(on ? 'A riposo' : 'Schiera', () => { if (on) S.party = S.party.filter(p => p !== id); else S.party.push(id); re(() => gruppo(re)); }, c, on ? '' : 'pri', !on && S.party.length >= 4); } }
  el('div', 'full row', `<span>Corone: <b>${S.gold}</b></span><span>Tempo di gioco: <b>${orario(S.time)}</b></span>${S.pasto ? `<span>Pasto: <b>${PASTI[S.pasto].n}</b> (${PASTI[S.pasto].d})</span>` : ''}`, main);
}
function oggetti(re) {
  const ids = Object.keys(S.items); if (!ids.length) el('p', 'full', 'Lo zaino è vuoto.', main);
  for (const id of ids.sort((a, b) => (ITEMS[a].key || 0) - (ITEMS[b].key || 0))) { const it = ITEMS[id], c = el('div', 'card win', `<div class="sp"><h3>${it.name} ×${S.items[id]}</h3><p>${it.d}</p></div>`, main); if (['heal', 'pe', 'healall', 'ps'].includes(it.use)) btn('Usa', () => usa(id, re), c); }
}
function usa(id, re) {
  const it = ITEMS[id], back = () => re(() => oggetti(re)); main.innerHTML = ''; btn('‹ Indietro', back, el('div', 'full', '', main));
  const apply = k => { const m = S.roster[k], s = stats(k); if (it.use === 'pe') m.pe = Math.min(s.pe, m.pe + it.v); else if (it.use === 'ps') m.ps = Math.min(100, m.ps + it.v); else m.pv = Math.min(s.pv, m.pv + it.v); };
  if (it.use === 'healall') { S.party.forEach(apply); give(id, -1); Audio.sfx('heal'); return back(); }
  for (const k of members()) { const c = el('button', 'card win', who(k, bars(k)), main); c.onclick = () => { apply(k); give(id, -1); Audio.sfx('heal'); if (S.items[id]) usa(id, re); else back(); }; }
}
const delta = (id, slot, it) => { const m = S.roster[id], a = stats(id), o = m[slot]; m[slot] = it; const b = stats(id); m[slot] = o; return Object.keys(LAB).filter(k => a[k] !== b[k]).map(k => `<span style="color:var(--${b[k] > a[k] ? 'verde' : 'rosso'})">${LAB[k]} ${b[k] > a[k] ? '+' : ''}${b[k] - a[k]}</span>`).join(' · ') || 'Nessuna differenza'; };
let sel = 'aren';
function equip(re) {
  if (!S.roster[sel]) sel = 'aren'; const r = el('div', 'full row', '', main); for (const id of members()) btn(CHARS[id].name, () => { sel = id; re(() => equip(re)); }, r, id === sel ? 'pri' : '');
  const m = S.roster[sel], s = stats(sel); el('div', 'card win', who(sel, `<p>${esc(CHARS[sel].bio)}</p><p>Arma: livello ${m.wl}</p>`), main); el('div', 'card win', `<div class="stat sp">${Object.keys(LAB).map(k => `<span>${LAB[k]} <b>${s[k]}</b></span>`).join('')}<span>Passi <b>${s.mov}</b></span><span>Portata <b>${s.rng}</b></span></div>`, main);
  const set = (slot, id) => { if (m[slot]) give(m[slot]); m[slot] = id; if (id) give(id, -1); const n = stats(sel); m.pv = Math.min(n.pv, m.pv); m.pe = Math.min(n.pe, m.pe); re(() => equip(re)); };
  for (const [slot, n] of [['arm', 'Armatura'], ['acc', 'Accessorio']]) { const it = m[slot] && ITEMS[m[slot]]; const c = el('div', 'card win full', `<div class="sp"><h3>${n}: ${it ? it.name : 'niente'}</h3>${it ? `<p>${it.d}</p>` : ''}</div>`, main); if (it) btn('Togli', () => set(slot, null), c); const L = Object.keys(S.items).filter(k => ITEMS[k].slot === slot); for (const k of L) { const q = el('div', 'card win', `<div class="sp"><h3>${ITEMS[k].name}</h3><p>${ITEMS[k].d}</p><p>${delta(sel, slot, k)}</p></div>`, main); btn('Indossa', () => set(slot, k), q, 'pri'); } if (!L.length) el('p', 'full', `Nessun altro ${n.toLowerCase()} nello zaino.`.replace('altro armatura', 'altra armatura').replace('Nessun altra', 'Nessun\'altra'), main).style.opacity = .7; }
}
function tecniche() {
  for (const id of members()) { const L = [...skillsOf(id), CHARS[id].ris]; el('div', 'card win', `<div class="sp"><h3>${esc(CHARS[id].name)}</h3>${L.map(k => { const s = SKILLS[k]; return `<p><b>${s.name}</b> <span style="opacity:.75">${s.kind === 'arte' ? s.pe + ' PE' : s.kind === 'ris' ? '100 PS' : s.ps + ' PS'}${s.el ? ' · ' + ELEM[s.el][0] : ''}</span><br>${s.d}</p>`; }).join('')}</div>`, main); }
  const C = COMBOS.filter(c => c.pair.every(p => S.roster[p])); if (C.length) el('div', 'card win', `<div class="sp"><h3>Combo</h3><p>Servono i due compagni vicini, con 30 PS a testa.</p>${C.map(c => `<p><b>${c.name}</b> <span style="opacity:.75">${c.pair.map(p => CHARS[p].name).join(' e ')}${S.bond?.[c.id] ? ` · legame ${'★'.repeat(Math.min(3, S.bond[c.id]))}` : ''}</span><br>${c.d}</p>`).join('')}</div>`, main);
}
function diario() {
  el('div', 'card win full', `<div class="sp"><h3>Obiettivo</h3><p>${esc(S.obj || 'Nessuno')}</p></div>`, main);
  el('div', 'card win full', `<div class="sp"><h3>Compagni incontrati</h3><div class="stelle">${Array.from({ length: Math.max(20, Object.keys(S.roster).length) }, (_, i) => { const id = Object.keys(S.roster)[i]; return `<div class="${id ? '' : 'no'}">${id ? esc(CHARS[id].full) : '· · ·'}</div>`; }).join('')}</div></div>`, main);
  el('div', 'card win full', `<div class="sp"><h3>Mappa delle scelte</h3>${mappaScelte(esc)}</div>`, main);
  el('div', 'card win full', `<div class="sp"><h3>Ultime battute</h3>${ui.log.slice(-40).map(([n, t]) => n === '»' ? `<p><i>Hai scelto: ${esc(t)}</i></p>` : `<p>${n ? `<b style="color:var(--oro)">${esc(n)}</b> ` : ''}${n ? esc(t) : `<i>${esc(t)}</i>`}</p>`).join('') || '<p>Ancora niente.</p>'}</div>`, main);
}
export function opzioni(g, box = main) {
  const c = el('div', 'card win full', '', box), s = el('div', 'sp', '', c); const sl = (t, k, f) => { const l = el('label', '', `${t}<input type="range" min="0" max="1" step="0.05" value="${opts[k]}" aria-label="${t}">`, s); l.lastChild.oninput = e => { opts[k] = +e.target.value; saveOpts(); f?.(); }; }; sl('Musica', 'mus', () => Audio.vol()); sl('Effetti', 'sfx', () => Audio.vol());
  const pick = (t, k, L, f) => { el('p', '', t, s); const r = el('div', 'row', '', s); const B = L.map(([n, v]) => { const b = btn(n, () => { opts[k] = v; saveOpts(); f?.(); B.forEach(([q, w]) => q.classList.toggle('pri', w === v)); }, r, opts[k] === v ? 'pri' : ''); return [b, v]; }); };
  pick('Velocità del testo', 'txt', [['Lenta', 0], ['Normale', 1], ['Veloce', 2], ['Subito', 3]]); pick('Scosse dello schermo', 'shake', [['Sì', 1], ['Ridotte', .4], ['No', 0]], () => g.shakeK = opts.shake); pick('Colpi finali e combo', 'anim', [['Animazioni complete', 1], ['Brevi', 0]]); pick('Velocità degli scontri', 'vel', [['Normale', 1], ['Rapida', 2]]); pick('Grafica', 'g3', [['3D', 1], ['2D', 0]], () => g.grafica()); pick('Qualità grafica', 'q', [['Leggera', 1], ['Media', 2], ['Alta', 3]], () => { g.autoK = 3; g.quality(); });
  if (S.map && g.mode !== 'title') { el('p', '', 'Difficoltà di questa partita', s); const r = el('div', 'row', '', s), n = el('p', '', '', s); const B = DIFF.map((d, i) => btn(d.n, () => { S.diff = i; upd(); }, r)); const upd = () => { B.forEach((b, i) => b.classList.toggle('pri', i === (S.diff ?? 1))); n.textContent = DIFF[S.diff ?? 1].d; }; upd(); }
  const r = el('div', 'row', '', s); r.style.marginTop = '14px'; if (document.documentElement.requestFullscreen) btn('Schermo intero', () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }, r);
  if (S.map && g.mode !== 'title' && self === top) btn('Esporta salvataggio', () => { g.keep(); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'suikofantasy-salvataggio.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }, r);
  btn('Importa salvataggio', () => { const f = document.createElement('input'); f.type = 'file'; f.accept = '.json,application/json'; f.onchange = async () => { try { const d = JSON.parse(await f.files[0].text()); if (!d.v || !d.roster || !d.map) throw 0; localStorage.setItem('suikofantasy.1', JSON.stringify(d)); localStorage.setItem('suikofantasy.auto', JSON.stringify(d)); location.reload(); } catch { ui.toast('Questo file non è un salvataggio valido.'); } }; f.click(); }, r);
  if (g.mode !== 'title') { btn('Salva', async () => { const n = await ui.choose('Dove vuoi salvare?', [...POSTI.map(p => descrivi(p, MAPS) + (p === posto() ? ' (questa partita)' : '')), 'Annulla']); if (!POSTI[n]) return; g.keep(); S.slot = POSTI[n]; ui.toast(save(S.slot) ? 'Partita salvata.' : 'Questo browser non permette di salvare. Usa Esporta.'); }, r, 'pri'); btn('Torna al titolo', async () => { const n = await ui.choose('Tornare al titolo? I progressi dopo l\'ultimo salvataggio si perdono.', ['Resta', 'Torna al titolo']); if (n === 1) location.reload(); }, r); }
  void peek;
}
// --- Botteghe ---
const STOCK = { ada: ['pozione', 'pozione2', 'tisana', 'sale', 'grappa', 'bomba', 'ciondolo', 'anello', 'sigFuoco', 'sigTerra'], mina: ['giubba', 'cotta', 'veste'], ada2: ['pozione', 'pozione2', 'pozione3', 'tisana', 'tisana2', 'sale', 'grappa', 'bomba', 'bomba2', 'anello', 'sigFuoco', 'sigTerra'], mina2: ['cotta', 'veste', 'mantello'], goran: ['mantello', 'cotta2', 'veste2', 'corazzaF', 'stivali', 'spilloro'], porto: ['pozione2', 'pozione3', 'tisana2', 'sale', 'grappa', 'bomba2', 'stivali', 'spilloro', 'sigGelo'], vostrad: ['pozione3', 'tisana2', 'sale', 'grappa', 'bomba2', 'pelliccia', 'stivali'], altariva: ['pozione3', 'pozione4', 'tisana2', 'tisana3', 'sale', 'bomba2', 'frac', 'corazzaV', 'mascheraA', 'scarpette'], lume: ['pozione4', 'pozione5', 'tisana3', 'tisana4', 'sale', 'bomba2', 'camice', 'occhialiV'], bivio: ['pozione4', 'pozione5', 'tisana3', 'sale', 'grappa', 'bomba2', 'armatura4', 'mantelloC', 'piumaN'], bianca: ['pozione5', 'pozione6', 'tisana4', 'tisana5', 'sale', 'grappa', 'bomba2', 'mantelloB', 'corazzaT'] };
const maxWl = () => S.roster.goran ? 8 : 5;
export function openShop(g, id) {
  if (auto.on) { auto.shop?.(id, { STOCK, buy, forge }); return Promise.resolve(); }
  return new Promise(res => { const re = f => { const y = main.scrollTop; main.innerHTML = ''; f(); main.scrollTop = y; };
    const stock = () => { el('p', 'full', `Hai <b>${S.gold}</b> corone.`, main).style.margin = 0; for (const k of STOCK[id]) { const it = ITEMS[k]; const c = el('div', 'card win', `<div class="sp"><h3>${it.name}</h3><p>${it.d}</p><p>${it.price} corone · ne hai ${S.items[k] || 0}</p></div>`, main); btn('Compra', () => { buy(k); re(stock); }, c, 'pri', S.gold < it.price); } };
    const armi = () => { el('p', 'full', `Hai <b>${S.gold}</b> corone. Ogni livello dell'arma aumenta Attacco e Magia.`, main).style.margin = 0; for (const k of members()) { const m = S.roster[k], p = m.wl * 100; const c = el('div', 'card win', who(k, `<p>Arma livello ${m.wl}</p><p>${m.wl >= maxWl() ? (S.roster.goran ? 'Neanche Goran può fare di meglio, per ora.' : 'Mina non può fare di meglio, per ora.') : `Prossimo livello: ${p} corone`}</p>`), main); if (m.wl < maxWl()) btn('Forgia', () => { forge(k); Audio.sfx('hit'); re(armi); }, c, 'pri', S.gold < p); } };
    shell(['mina', 'mina2', 'goran'].includes(id) ? [['Forgia', armi], ['Armature', stock]] : [['Merci', stock]], res); });
}
function buy(k) { if (S.gold < ITEMS[k].price) return false; S.gold -= ITEMS[k].price; give(k); return true; }
function forge(k) { const m = S.roster[k], p = m.wl * 100; if (m.wl >= maxWl() || S.gold < p) return false; S.gold -= p; m.wl++; return true; }
void STORY;
