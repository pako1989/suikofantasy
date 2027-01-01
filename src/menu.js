// Menu di gioco: gruppo, oggetti, equipaggiamento, tecniche, diario, salvataggi, opzioni. E le botteghe.
import { foto, puoiFoto } from './foto.js';
import { indice } from './indice.js';
import { INSEGNA } from './data/maestri.js';
import { elenco } from './lezioni.js';
import { maestri, impara } from './maestri.js';
import { sipuo, scarica, mancano } from './rete.js';
import { consiglio, vesti, voto } from './corredo.js';
import { S, opera, eroe, DIFF, PASTI, stats, skillsOf, xpNext, give, save, opts, saveOpts, fori, lega, slega, bloccato } from './state.js';
import { CHARS, ITEMS, SKILLS, ELEM, COMBOS } from './data/chars.js';
import { trii, pronto3, passi3, TRE, PS3 } from './data/trii.js';
import { ui, el, esc, auto } from './ui.js';
import { portraitURL, miniatura } from './art/portraits.js';
import { salva } from './salvataggi.js';
import { ANIME } from './data/ritratti.js';
import { Audio } from './audio.js';
import { pianoCura, curaGruppo, inOrdine } from './cura.js';
import { STORY } from './data/story.js';
import { diario } from './diario.js';
import { quaderno } from './quaderno.js';
import { novita, tutte } from './data/diario.js';
import { riassunto } from './squadra.js';
import { riga } from './effetti.js';
import { cambia, manca, scelta, strade, scegli, pronte } from './evolvi.js';
const LAB = { pv: 'PV', pe: 'PE', atk: 'Attacco', dif: 'Difesa', mag: 'Magia', res: 'Resistenza', vel: 'Velocità' };
const members = () => [...S.party, ...Object.keys(S.roster).filter(k => !S.party.includes(k))];
const btn = (t, f, p, cls = '', dis = false) => { const b = el('button', 'btn ' + cls, t, p); b.disabled = dis; b.onclick = () => { Audio.sfx('ok'); f(); }; return b; };
const bars = (id) => { const m = S.roster[id], s = stats(id); return `<div class="due2"><div><p>PV ${m.pv}/${s.pv}</p><div class="bar ${m.pv < s.pv * .3 ? 'bad' : ''}"><i style="width:${m.pv / s.pv * 100}%"></i></div></div><div><p>PE ${m.pe}/${s.pe}</p><div class="bar pe"><i style="width:${m.pe / s.pe * 100}%"></i></div></div></div>`; };
const who = (id, extra = '') => `<img alt="" src="${portraitURL(id)}"><div class="sp"><h3>${esc(CHARS[id].name)} <small>liv. ${S.roster[id].lv}</small></h3>${extra}</div>`;
const orario = s => `${Math.floor(s / 3600)} h ${String(Math.floor(s / 60) % 60).padStart(2, '0')} min`;
// Le icone della barra del menu, disegnate a tratto
const ICONE = {
  Gruppo: 'M8 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 8 11Zm8.5 0a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM2.5 19c0-3.2 2.4-5.2 5.5-5.2s5.5 2 5.5 5.2M15.5 13.8c3 0 5.5 1.7 5.5 4.6',
  Oggetti: 'M9 3.5h6M10 3.5v4.2c-3 1-5 3.5-5 6.8a7 6.5 0 0 0 14 0c0-3.300-2-5.8-5-6.8V3.5M5.6 13.5h12.8',
  Equipaggia: 'M12 3.2 4.5 6v5.5c0 4.6 3.2 7.7 7.5 9.300 4.300-1.6 7.5-4.7 7.5-9.300V6L12 3.2ZM12 3.2v17.6',
  Tecniche: 'M12 2.8l2.300 6.900 6.900 2.300-6.900 2.300L12 21.2l-2.300-6.900L2.8 12l6.900-2.300L12 2.8Z',
  Diario: 'M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3v-12ZM5 16.5a3 3 0 0 1 3-3h11M9 8h6',
  Quaderno: 'M6 3.5h12v17H6zM3.8 7.5H8M3.8 12H8M3.8 16.5H8M11 8h4M11 12h4',
  Salva: 'M6.5 3.5h11v17L12 16l-5.5 4.5v-17Z',
  Opzioni: 'M4 7h8M17 7h3M4 17h3M12 17h8M14.5 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM9.5 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  Chiudi: 'M5.5 5.5l13 13M18.5 5.5l-13 13',
  Merci: 'M4 9.5h16l-1.5 10h-13L4 9.5ZM8 9.5l3-5.5M16 9.5 13 4',
  Vendi: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM14.8 9c-.6-1-1.6-1.400-2.8-1.400-1.5 0-2.7.8-2.7 2.100 0 3 5.6 1.5 5.6 4.5 0 1.400-1.300 2.2-2.900 2.2-1.300 0-2.400-.5-3-1.6',
  Forgia: 'M3.5 8h12.5c0 3 2 4.2 4.5 4.5-1.5 2-4 2.5-6.5 2.5v2l2.5 3h-11l2.5-3v-2C5.5 14 3.5 11.5 3.5 8Z',
  Armature: 'M12 3.2 4.5 6v5.5c0 4.6 3.2 7.7 7.5 9.300 4.300-1.6 7.5-4.7 7.5-9.300V6L12 3.2ZM12 3.2v17.6',
};
const icona = t => ICONE[t] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONE[t]}"/></svg>` : '';
let root = null, main = null, ultima = 0, vaiA = null;
function shell(tabs, onClose, da = 0, scelta) {
  root = el('div', '#menu', '', ui.root); const nav = el('nav', '', '', root); nav.style.setProperty('--n', Math.min(4, tabs.length + 1)); main = el('main', '', '', root); const bs = [];
  tabs.forEach(([t, f], i) => { const b = el('button', '', icona(t.split(' ')[0]) + `<span>${t}</span>`, nav); bs.push(b); b.onclick = () => { bs.forEach(x => x.classList.toggle('on', x === b)); main.innerHTML = ''; f(); main.scrollTop = 0; scelta?.(i); Audio.sfx('ok'); }; });
  const x = el('button', 'x', icona('Chiudi') + '<span>Chiudi</span>', nav); x.onclick = () => { root.remove(); root = null; Audio.sfx('no'); onClose(); }; chiudiMenu = () => x.onclick(); (bs[da] || bs[0]).onclick(); vaiA = i => bs[i].onclick(); return { close: () => x.onclick(), tab: i => bs[i].onclick() };
}
export const menuOpen = () => !!root;
// Dal Diario: le tecniche di una persona
export const apriTecniche = k => { sel = k; vaiA(3); };
export let chiudiMenu = () => {};
// Una schermata sola, con il suo titolo: serve nella schermata iniziale
export const pannello = (titolo, f, poi) => { const a = shell([[titolo, () => f(main)]], poi); root.classList.add('solo'); return a; };
// Dopo una sconfitta, prima di riprovare: solo quello che serve allo scontro. Qui non si salva
export function preparati(g, gente) {
  return new Promise(res => { const prima = S.party.join(), re = f => { const y = main.scrollTop; main.innerHTML = ''; f(); main.scrollTop = y; }; shell([...(gente ? [['Gruppo', () => gruppo(re)]] : []), ['Equipaggia', () => equip(re)], ['Tecniche', () => tecniche(re)]], () => { if (S.party.join() !== prima) g.world.followers(); res(); }); root.querySelector('nav .x span').textContent = 'Riprova'; });
}
export function openMenu(g) {
  return new Promise(res => { let api; const done = () => { g.world.followers(); res(); }; const re = f => { const y = main.scrollTop; main.innerHTML = ''; f(); main.scrollTop = y; };
    api = shell([['Gruppo', () => gruppo(re)], ['Oggetti', () => oggetti(re)], ['Equipaggia', () => equip(re)], ['Tecniche' + (!S.flags.basta?.strade && members().some(k => pronte(k).length) ? ' <sup></sup>' : ''), () => tecniche(re)], S.storia ? ['Quaderno', () => quaderno(main)] : ['Diario' + (novita(tutte()) ? ' <sup></sup>' : ''), () => diario(main, g)], ['Salva', () => salva(main, g, k => { api.close(); g.riprendi(k); })], ['Opzioni', () => opzioni(g)]], done, ultima, i => { ultima = i; }); openMenu.close = () => api.close(); });
}
// Chi guardare in Equipaggia e Tecniche: una fila di volti, prima chi combatte
function volti(rifai) {
  if (!S.roster[sel]) sel = eroe(); const r = el('div', 'full visi', '', main); for (const id of members()) { const b = el('button', (id === sel ? 'on' : '') + (S.party.includes(id) ? '' : ' fuori'), `<img alt="" src="${miniatura(id)}"><span>${esc(CHARS[id].name)}</span>`, r); b.onclick = () => { Audio.sfx('ok'); sel = id; const x = r.scrollLeft; rifai(); main.querySelector('.visi').scrollLeft = x; }; }
  const on = r.querySelector('.on'); r.scrollLeft = on.offsetLeft - r.clientWidth / 2 + 32;
}
function gruppo(re) {
  const lock = bloccato(); const L = members(); el('p', 'full', lock ? 'Stasera ognuno festeggia per conto suo.' : L.length > 4 ? `Combattono in quattro. ${CHARS[eroe()].name} resta sempre nel gruppo.` : 'I compagni che viaggiano con te.', main).style.margin = 0; const cura = pianoCura(); if (cura) btn(cura.testo, () => { curaGruppo(cura); Audio.sfx('heal'); re(() => gruppo(re)); }, main, 'full pri');
  meglio(S.party, true, 'Dai a chi combatte il meglio che avete', () => re(() => gruppo(re)));
  if (L.length > 4 && !lock) squadre(() => re(() => gruppo(re)));
  for (const id of L) { const c = el('div', 'card win membro' + (S.party.includes(id) ? '' : ' fuori'), who(id, `<p>${esc(CHARS[id].role)}</p>${bars(id)}<p>Esperienza ${S.roster[id].xp}/${xpNext(S.roster[id].lv)}</p><div class="bar xp"><i style="width:${S.roster[id].xp / xpNext(S.roster[id].lv) * 100}%"></i></div>`), main); if (id !== eroe() && L.length > 4 && !lock) { const on = S.party.includes(id); btn(on ? 'A riposo' : 'Schiera', () => { if (on) S.party = S.party.filter(p => p !== id); else S.party.push(id); re(() => gruppo(re)); }, c, on ? '' : 'pri', !on && S.party.length >= 4); } }
  if (S.party.length > 1) el('div', 'card win full squadra', `<div class="sp">${riassunto(esc)}</div>`, main);
  el('div', 'full row', `<span>Corone: <b>${S.gold}</b></span><span>Tempo di gioco: <b>${orario(S.time)}</b></span>${S.pasto ? `<span>Pasto: <b>${PASTI[S.pasto].n}</b> (${PASTI[S.pasto].d})</span>` : ''}`, main);
}
// Squadre pronte: tre al massimo, da richiamare con un tocco (S.squadre). Chi non c'è più si salta; l'ordine conta, perché decide i posti in battaglia
function squadre(rifai) {
  const Q = (S.squadre || []).map((q, i) => [q.filter(k => S.roster[k]), i]).filter(([q]) => q.length > 1), uguale = q => [...q].sort().join() === [...S.party].sort().join(), nuova = !Q.some(([q]) => uguale(q)) && S.party.length > 1; if (!Q.length && !nuova) return;
  const c = el('div', 'card win full squadre', '<div class="sp"><h3>Squadre pronte</h3></div>', main), s = c.firstElementChild;
  for (const [q, i] of Q) { const r = el('div', 'fila', `<span>${q.map(k => `<img alt="${esc(CHARS[k].name)}" src="${portraitURL(k)}">`).join('')}</span>`, s), on = uguale(q); btn(on ? 'In campo' : 'Richiama', () => { S.party = [eroe(), ...q.filter(k => k !== eroe())].slice(0, 4); rifai(); }, r, on ? '' : 'pri', on); const x = btn('Togli', () => { S.squadre = S.squadre.filter((_, n) => n !== i); rifai(); }, r); x.setAttribute('aria-label', 'Togli la squadra ' + (i + 1)); }
  if (nuova) { if (Q.length < 3) btn('Tieni da parte questa squadra', () => { S.squadre = [...Q.map(([q]) => q), [...S.party]]; rifai(); }, el('div', 'row', '', s)); else el('p', 'nota', 'Ne stanno tre. Per tenere questa, togline una.', s); }
}
function oggetti(re) {
  const ids = Object.keys(S.items); if (!ids.length) el('p', 'full', 'Lo zaino è vuoto.', main);
  const usabile = k => ['heal', 'pe', 'healall', 'ps'].includes(ITEMS[k].use), G = [['Da usare', usabile], ['In battaglia', k => ITEMS[k].use && !usabile(k)], ['Da indossare', k => ITEMS[k].slot], ['Perle', k => ITEMS[k].perla], ['Oggetti importanti', k => !ITEMS[k].use && !ITEMS[k].slot && !ITEMS[k].perla]];
  for (const [t, f] of G) { const L = ids.filter(f); if (f === usabile) L.sort(inOrdine); if (L.length) el('h4', 'full', t, main).dataset.sez = t.replace('Oggetti importanti', 'Importanti'); for (const id of L) { const it = ITEMS[id], c = el('div', 'card win', `<div class="sp"><h3>${it.name} ×${S.items[id]}</h3><p>${it.d}</p></div>`, main); if (usabile(id)) btn('Usa', () => usa(id, re), c); else if (it.slot) { c.firstElementChild.insertAdjacentHTML('beforeend', aChiServe(id)); btn('Indossa', () => { sel = aChi(id) || sel; vaiA(2); }, c); } else if (it.perla) btn('Lega', () => vaiA(2), c); } }
  indice(main);
}
function usa(id, re, prima) {
  const it = ITEMS[id], alto = prima ?? main.scrollTop, back = () => { re(() => oggetti(re)); main.scrollTop = alto; }; main.innerHTML = ''; btn('‹ Indietro', back, el('div', 'full', '', main));
  const apply = k => { const m = S.roster[k], s = stats(k); if (it.use === 'pe') m.pe = Math.min(s.pe, m.pe + it.v); else if (it.use === 'ps') m.ps = Math.min(100, m.ps + it.v); else m.pv = Math.min(s.pv, m.pv + it.v); };
  if (it.use === 'healall') { S.party.forEach(apply); give(id, -1); Audio.sfx('heal'); return back(); }
  for (const k of members()) { const m = S.roster[k], s = stats(k), pieno = it.use === 'pe' ? m.pe >= s.pe : it.use === 'ps' ? m.ps >= 100 : m.pv >= s.pv, c = el('button', 'card win', who(k, bars(k) + (it.use === 'ps' ? `<p>PS ${Math.floor(m.ps)}/100</p>` : '') + (pieno ? '<p>Non ne ha bisogno.</p>' : '')), main); c.disabled = pieno; c.onclick = () => { apply(k); give(id, -1); Audio.sfx('heal'); if (S.items[id]) usa(id, re, alto); else back(); }; }
}
const delta = (id, slot, it) => { const m = S.roster[id], a = stats(id), o = m[slot]; m[slot] = it; const b = stats(id); m[slot] = o; return Object.keys(LAB).filter(k => a[k] !== b[k]).map(k => `<span style="color:var(--${b[k] > a[k] ? 'verde' : 'rosso'})">${LAB[k]} ${b[k] > a[k] ? '+' : ''}${b[k] - a[k]}</span>`).join(' · ') || 'Nessuna differenza'; };
let sel = 'aren', fatte = null;
// Il pulsante appare solo se c'è davvero qualcosa di meglio; dopo, dice che cosa è cambiato
function meglio(chi, riserve, testo, rifai) {
  if (fatte) { const c = el('div', 'card win full'); c.innerHTML = `<div class="sp"><h3>Equipaggiamento cambiato</h3>${fatte.map(([id, , k, da]) => `<p><b>${esc(CHARS[id].name)}</b>: ${ITEMS[k].name}${da ? ` (da ${esc(CHARS[da].name)})` : ''}</p>`).join('')}</div>`; main.append(c); fatte = null; return; }
  if (consiglio(chi, riserve).length) btn(testo, () => { fatte = vesti(chi, riserve); rifai(); }, main, 'full');
}
function equip(re) {
  volti(() => re(() => equip(re)));
  const m = S.roster[sel], s = stats(sel); el('div', 'card win', who(sel, `<p>${esc(CHARS[sel].bio)}</p><p>Arma: livello ${m.wl}</p>`), main); el('div', 'card win', `<div class="stat sp">${Object.keys(LAB).map(k => `<span>${LAB[k]} <b>${s[k]}</b></span>`).join('')}<span>Passi <b>${s.mov}</b></span><span>Portata <b>${s.rng}</b></span></div>`, main);
  meglio([sel], false, 'Indossa il meglio dello zaino', () => re(() => equip(re)));
  const set = (slot, id) => { if (m[slot]) give(m[slot]); m[slot] = id; if (id) give(id, -1); const n = stats(sel); m.pv = Math.min(n.pv, m.pv); m.pe = Math.min(n.pe, m.pe); re(() => equip(re)); };
  perle(re, m);
  for (const [slot, n] of [['arm', 'Armatura'], ['acc', 'Accessorio']]) { const it = m[slot] && ITEMS[m[slot]]; const c = el('div', 'card win full', `<div class="sp"><h3>${n}: ${it ? it.name : 'niente'}</h3>${it ? `<p>${it.d}</p>` : ''}</div>`, main); if (it) btn('Togli', () => set(slot, null), c); const L = Object.keys(S.items).filter(k => ITEMS[k].slot === slot); for (const k of L) { const q = el('div', 'card win', `<div class="sp"><h3>${ITEMS[k].name}</h3><p>${ITEMS[k].d}</p><p>${delta(sel, slot, k)}</p></div>`, main); btn('Indossa', () => set(slot, k), q, 'pri'); } if (!L.length) el('p', 'full', `Nessun altro ${n.toLowerCase()} nello zaino.`.replace('altro armatura', 'altra armatura').replace('Nessun altra', 'Nessun\'altra'), main).style.opacity = .7; }
}
// Perle legate all'arma. La voce compare solo quando se n'è trovata almeno una
function perle(re, m) {
  const L = Object.keys(S.items).filter(k => ITEMS[k]?.perla), P = m.perle || [], n = fori(sel); if (!L.length && !P.length) return; const rifai = () => { Audio.sfx('ok'); re(() => equip(re)); };
  const c = el('div', 'card win full perle', `<div class="sp"><h3>Perle: ${P.length} su ${n}</h3><p>${n < 3 ? `L'arma ne regge ${n === 1 ? 'una' : 'due'}. Con l'arma al livello ${(n === 1 ? 3 : 5) - (opera('mola') ? 1 : 0)} ce ne sta un'altra.` : 'L\'arma non ne regge di più.'}</p></div>`, main);
  P.forEach((k, i) => { const q = el('div', 'card win', `<div class="sp"><h3><i class="perla ${k}"></i>${ITEMS[k].name}</h3><p>${ITEMS[k].d}</p></div>`, main); btn('Slega', () => { slega(sel, i); rifai(); }, q); }); void c;
  const el1 = P.some(k => ITEMS[k].el); for (const k of L) { const q = el('div', 'card win', `<div class="sp"><h3><i class="perla ${k}"></i>${ITEMS[k].name}${S.items[k] > 1 ? ' ×' + S.items[k] : ''}</h3><p>${ITEMS[k].d}</p>${el1 && ITEMS[k].el ? '<p>Di elementi ne vale uno solo: il primo legato.</p>' : ''}</div>`, main); btn('Lega', () => { if (lega(sel, k)) rifai(); }, q, 'pri', P.length >= n); }
}
let aperta = ''; // la tecnica di cui si stanno guardando le strade
function tecniche(re) {
  volti(() => re(() => tecniche(re))); const id = sel, costo = k => { const s = SKILLS[k]; return (s.kind === 'arte' ? s.pe + ' PE' : s.kind === 'ris' ? '100 PS' : s.ps + ' PS') + (s.svelta ? ' · rapida' : ''); };
  for (const k of [...skillsOf(id), CHARS[id].ris]) {
    const s = SKILLS[k]; el('div', 'card win tecnica', `<div class="sp"><h3>${s.name}</h3><p>${s.d || ''}${riga(s)}</p>${s.maestro ? `<p class="nota">Imparata da ${esc(CHARS[s.maestro].name)}</p>` : ''}${cambia(id, k) && manca(id, k) ? `<p class="nota">Usala ancora ${manca(id, k) === 1 ? 'una volta' : manca(id, k) + ' volte'} e potrà cambiare.</p>` : ''}</div><p><b>${costo(k)}</b>${s.el ? `<br>${ELEM[s.el][0]}` : ''}</p>`, main);
    if (!cambia(id, k) || manca(id, k)) continue; const n = scelta(id, k), apre = `${id} ${strade(k)[0]}`, rifai = () => re(() => tecniche(re));
    if (aperta !== apre) { const c = el('div', 'full riga-strade', '', main); btn(n ? 'Cambia strada' : 'Scegli come cambia', () => { aperta = apre; Audio.sfx('ok'); rifai(); }, c, pronte(id).includes(strade(k)[0]) ? 'pri' : ''); continue; }
    const c = el('div', 'full strade', '<p>Scegline una. Puoi cambiare idea quando vuoi.</p>', main); strade(k).forEach((q, i) => { const t = SKILLS[q], b = el('button', 'strada' + (i === n ? ' on' : ''), `<b>${i ? '' : 'Com\'era: '}${t.name}</b><i>${costo(q)}</i><small>${t.d}${riga(t)}</small>`, c); b.onclick = () => { scegli(id, k, i); aperta = ''; if (!members().some(q => pronte(q).length)) root.querySelectorAll('nav button')[3]?.querySelector('sup')?.remove(); Audio.sfx('ok'); rifai(); }; });
  }
  // Una cosa imparata da un compagno, fra quelli con cui si è combattuto tanto
  const M = maestri(id), ora = S.roster[id].imp; if (M.length) {
    const apre = id + ' maestri', rifai = () => re(() => tecniche(re)), q = el('div', 'full riga-strade', '', main); if (aperta !== apre) btn(ora ? 'Impara un\'altra cosa' : 'Impara da un compagno', () => { aperta = apre; rifai(); }, q, ora ? '' : 'pri');
    else { const c = el('div', 'full strade maestri', '<p>Una sola per volta. Costa un po\' più che a chi la insegna, e puoi cambiarla quando vuoi.</p>', main), voce = (h, m) => { const b = el('button', 'strada' + (m === (ora || '') ? ' on' : ''), h, c); b.onclick = () => { impara(id, m); aperta = ''; Audio.sfx('ok'); rifai(); }; };
      for (const m of M) { const [k, dice] = INSEGNA[m], t = SKILLS[k + '_m']; voce(`<img alt="" src="${portraitURL(m)}"><b>${t.name}</b><i>${costo(k + '_m')}</i><small>Da ${esc(CHARS[m].name)}. ${t.d}</small><small class="dice">«${esc(dice)}»</small>`, m); } if (ora) voce('<b>Niente</b><small>Si torna alle proprie tecniche.</small>', ''); }
  }
  const C = COMBOS.filter(c => c.pair.includes(id) && c.pair.every(p => S.roster[p]) && !(c.tranne && c.tranne === S.storia) && (!c.solo || c.solo === S.storia)); if (C.length) el('h4', 'full', 'Combo', main); for (const c of C) el('div', 'card win tecnica', `<div class="sp"><h3>${c.name}</h3><p>Con ${c.pair.filter(p => p !== id).map(p => esc(CHARS[p].name)).join(' e ')}${S.bond?.[c.id] ? ` · legame ${'★'.repeat(Math.min(3, S.bond[c.id]))}` : ''}</p><p>${c.d}${riga(c)}</p></div><p><b>30 PS</b><br>a testa</p>`, main);
  if (C.length) el('p', 'full nota', 'Per una combo servono i due compagni vicini.', main);
  // I colpi a tre: quelli pronti per intero, degli altri quanto manca
  const A3 = trii(id); if (A3.length) el('h4', 'full', 'In tre', main); for (const c of A3) { const ok = pronto3(c), m = TRE - passi3(c); el('div', 'card win tecnica', `<div class="sp"><h3>${c.name}</h3><p>Con ${c.tre.filter(p => p !== id).map(p => esc(CHARS[p].name)).join(' e ')}</p><p>${ok ? c.d : `Devono ancora vincere ${m === 1 ? 'uno scontro' : m + ' scontri'} insieme.`}</p></div><p><b>${PS3} PS</b><br>a testa</p>`, main); }
  if (A3.length) el('p', 'full nota', 'Una volta per scontro, con tutti e tre vicini.', main);
}
export function opzioni(g, box = main) {
  // In cima, una scorciatoia per ogni gruppo di opzioni
  const salti = el('div', 'full visi salti', '', box); let s; const gruppo = t => { const c = el('div', 'card win opz', '', box); s = el('div', 'sp', `<h3>${t}</h3>`, c); btn(t, () => c.scrollIntoView({ block: 'start', behavior: 'smooth' }), salti); };
  const sl = (t, k, f) => { const l = el('label', '', `${t}<input type="range" min="0" max="1" step="0.05" value="${opts[k]}" aria-label="${t}">`, s); l.lastChild.oninput = e => { opts[k] = +e.target.value; saveOpts(); f?.(); }; };
  const pick = (t, k, L, f) => { el('p', '', t, s); const r = el('div', 'row', '', s); const B = L.map(([n, v]) => { const b = btn(n, () => { opts[k] = v; saveOpts(); f?.(); B.forEach(([q, w]) => q.classList.toggle('pri', w === v)); }, r, opts[k] === v ? 'pri' : ''); return [b, v]; }); };
  if (S.map && g.mode !== 'title') { gruppo('Questa partita'); el('p', '', 'Difficoltà', s); const r = el('div', 'row', '', s), n = el('p', '', '', s); const B = DIFF.map((d, i) => btn(d.n, () => { S.diff = i; upd(); }, r)); const upd = () => { B.forEach((b, i) => b.classList.toggle('pri', i === (S.diff ?? 1))); n.textContent = DIFF[S.diff ?? 1].d; }; upd();
    if (puoiFoto(g.world)) { el('p', '', 'Fotografia', s); btn('Scatta una foto', () => { chiudiMenu(); setTimeout(() => foto(g.world), 120); }, el('div', 'row', '', s)); }
    const q = el('div', 'row fine', '', s); btn('Torna al titolo', async () => { const n = await ui.choose('Tornare al titolo?', ['Resta', 'Salva e torna al titolo', 'Torna senza salvare'], { menu: 1 }); if (n === 1) { g.keep(); if (!save('auto')) return ui.toast('Questo browser non permette di salvare. Da Salva puoi esportare la partita.'); } if (n) location.reload(); }, q); }
  gruppo('Audio'); sl('Musica', 'mus', () => Audio.vol()); sl('Effetti', 'sfx', () => Audio.vol());
  gruppo('Testo e animazioni'); pick('Filmato d\'apertura', 'filmato', [['Una volta', 0], ['Sempre', 1], ['Mai', 2]]); pick('Filmati nella storia', 'film', [['Sì', 1], ['No', 0]]); pick('Dialoghi', 'avanti', [['Vanno avanti toccando', 0], ['Da soli', 1]]); el('p', '', 'Tieni premuto sul riquadro per far scorrere in fretta le battute.', s); pick('Ritratti che respirano e battono le ciglia', 'vivi', [['Sì', 1], ['No', 0]]); pick('Parole da toccare nei dialoghi', 'parole', [['Sì', 1], ['No', 0]]); pick('Riassunto quando si riprende', 'ripasso', [['Sì', 1], ['No', 0]]); pick('Velocità del testo', 'txt', [['Lenta', 0], ['Normale', 1], ['Veloce', 2], ['Subito', 3]]); pick('Passo quando si cammina', 'passo', [['Normale', 1], ['Svelto', 1.4]]); pick('Velocità delle battaglie', 'vel', [['Normale', 1], ['Doppia', 2], ['Tripla', 3]]); pick('Intenzioni dei nemici', 'intenti', [['Solo il bersaglio', 1], ['Tutto', 2], ['Nascoste', 0]]); pick('Scegliere i posti prima dello scontro', 'schiera', [['Quando conta', 0], ['Sempre', 1], ['Mai', 2]]); pick('Visuale delle battaglie in verticale', 'vicina', [['Tutta la griglia', 0], ['Vicina', 1]]); el('p', '', 'Da vicino le caselle sono più grandi e la visuale segue chi agisce. Trascina il dito per guardare intorno.', s); pick('Scosse dello schermo', 'shake', [['Sì', 1], ['Ridotte', .4], ['No', 0]], () => g.shakeK = opts.shake); pick('Lampi di luce', 'lampi', [['Sì', 1], ['Ridotti', .3], ['No', 0]]); pick('Colpi finali e combo', 'anim', [['Animazioni complete', 1], ['Brevi', 0]]);
  if (Object.keys(ANIME).length) { gruppo('Stile dei disegni'); pick('Personaggi', 'figure', [['Classici', 0], ['Anime', 1]], () => g.figure()); pick('Ritratti', 'ritratti', [['Classici', 0], ['Anime', 1]]); el('p', '', 'Chi non ha ancora la versione anime resta con il ritratto classico.', s); pick('Racconti illustrati', 'quadri', [['Anime', 1], ['Pixel', 0]]); }
  gruppo('Grafica'); pick('Mondo', 'g3', [['3D', 1], ['2D', 0]], () => g.grafica()); pick('Qualità', 'q', [['Leggera', 1], ['Media', 2], ['Alta', 3]], () => { g.autoK = 3; delete opts.regola; saveOpts(); g.quality(); });
  if (document.documentElement.requestFullscreen) btn('Schermo intero', () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }, el('div', 'row fine', '', s));
  gruppo('Come si combatte'); for (const q of elenco()) el('details', 'lezione', `<summary>${q.t}</summary>${q.L.map(t => `<p>${t}</p>`).join('')}`, s);
  if (sipuo()) { gruppo('Senza rete'); const n = el('p', '', '', s), b = btn('Scarica tutto il gioco', async () => { b.disabled = true; const p = await scarica(k => { n.textContent = `Scarico: ${Math.round(k * 100)}%. Puoi continuare a giocare.`; }); b.disabled = false; await stato(); if (p) n.textContent = `${p} file non sono arrivati. Riprova con una connessione migliore.`; }, el('div', 'row fine', '', s)), stato = async () => { const q = await mancano(); b.hidden = !q; n.textContent = q ? `Quello che hai già visto funziona anche senza rete. Per avere anche il resto (${q} file fra ritratti, quadri e musiche, circa 40 MB in tutto) conviene il Wi-Fi.` : 'Il gioco è tutto sul telefono: funziona anche senza rete.'; }; stato().catch(() => {}); }
}
// --- Botteghe ---
const STOCK = { zaira: ['pozione', 'pozione2', 'tisana', 'sale', 'grappa', 'bomba', 'giubba', 'veste', 'anello', 'ciondolo', 'sigTerra'], ada: ['pozione', 'pozione2', 'tisana', 'sale', 'grappa', 'bomba', 'ciondolo', 'anello', 'sigFuoco', 'sigTerra'], mina: ['giubba', 'cotta', 'veste'], ada2: ['pozione', 'pozione2', 'pozione3', 'tisana', 'tisana2', 'sale', 'grappa', 'bomba', 'bomba2', 'anello', 'sigFuoco', 'sigTerra'], mina2: ['cotta', 'veste', 'mantello'], goran: ['mantello', 'cotta2', 'veste2', 'corazzaF', 'stivali', 'spilloro'], porto: ['pozione2', 'pozione3', 'tisana2', 'sale', 'grappa', 'bomba2', 'stivali', 'spilloro', 'sigGelo', 'perVita'], vostrad: ['pozione3', 'tisana2', 'sale', 'grappa', 'bomba2', 'pelliccia', 'stivali', 'perPasso'], altariva: ['pozione3', 'pozione4', 'tisana2', 'tisana3', 'sale', 'bomba2', 'frac', 'corazzaV', 'mascheraA', 'scarpette', 'perVita', 'perPasso'], lume: ['pozione4', 'pozione5', 'tisana3', 'tisana4', 'sale', 'bomba2', 'camice', 'occhialiV'], bivio: ['pozione4', 'pozione5', 'tisana3', 'sale', 'grappa', 'bomba2', 'armatura4', 'mantelloC', 'piumaN'], bianca: ['pozione5', 'pozione6', 'tisana4', 'tisana5', 'sale', 'grappa', 'bomba2', 'mantelloB', 'corazzaT'] };
const maxWl = () => S.roster.goran ? 8 : 5;
// Quanto costa una cosa in bottega, e un livello d'arma: le opere della Rocca li abbassano
export const prezzo = k => Math.round(ITEMS[k].price * (opera('bottega') ? .9 : 1)), lavoro = wl => wl * (opera('mantice') ? 90 : 100);
export const ricavo = k => Math.floor(ITEMS[k].price * .4);
// A chi gioverebbe di più: chi combatte viene prima
const guadagno = (id, k) => voto(id, k) - (S.roster[id][ITEMS[k].slot] ? voto(id, S.roster[id][ITEMS[k].slot]) : 0);
const aChi = k => members().filter(id => guadagno(id, k) > .01).sort((a, b) => S.party.includes(b) - S.party.includes(a) || guadagno(b, k) - guadagno(a, k))[0];
// Sotto un'armatura o un accessorio, i volti di chi starebbe meglio che con quello che porta adesso
const aChiServe = k => { const L = members().filter(id => guadagno(id, k) > .01), v = L.slice(0, 5); return `<p class="serve">${L.length ? 'Migliora:' : 'Avete già di meglio.'}</p>${L.length ? `<div class="serve">${v.map(id => `<img alt="${esc(CHARS[id].name)}" title="${esc(CHARS[id].name)}" class="${S.party.includes(id) ? '' : 'fuori'}" src="${miniatura(id)}">`).join('')}${L.length > 5 ? `<span>+${L.length - 5}</span>` : ''}</div>` : ''}`; };
// In bottega gli stessi volti si toccano: si compra e lo si indossa subito; quello di prima torna nello zaino. Sotto ogni volto, la differenza più grande
const scarti = (id, slot, k) => { const m = S.roster[id], a = stats(id), o = m[slot]; m[slot] = k; const b = stats(id); m[slot] = o; return Object.keys(LAB).map(q => [q, b[q] - a[q]]).filter(q => q[1]); };
const CORTI = { pv: 'PV', pe: 'PE', atk: 'Att', dif: 'Dif', mag: 'Mag', res: 'Res', vel: 'Vel' };
export function compraPer(k, id) { const m = S.roster[id], p = ITEMS[k].slot; if (!buy(k)) return false; if (m[p]) give(m[p]); m[p] = k; give(k, -1); const s = stats(id); m.pv = Math.min(s.pv, m.pv); m.pe = Math.min(s.pe, m.pe); return true; }
function chiLoVuole(k, c, fatto) {
  const p = ITEMS[k].slot, L = members().filter(id => guadagno(id, k) > .01).sort((a, b) => S.party.includes(b) - S.party.includes(a) || guadagno(b, k) - guadagno(a, k)); if (!L.length) { el('p', 'serve', 'Avete già di meglio.', c); return; }
  el('p', 'serve', S.gold < prezzo(k) ? 'Migliora:' : 'Compra e fai indossare a:', c); const r = el('div', 'serve vesti', '', c);
  for (const id of L.slice(0, 6)) { const q = scarti(id, p, k).sort((a, b) => b[1] - a[1])[0], b = el('button', S.party.includes(id) ? '' : 'fuori', `<img alt="" src="${miniatura(id)}"><span>${q ? `${CORTI[q[0]]} ${q[1] > 0 ? '+' : ''}${q[1]}` : ''}</span>`, r); b.dataset.chi = id; b.setAttribute('aria-label', `Compra per ${CHARS[id].name}`); b.title = CHARS[id].name; b.disabled = S.gold < prezzo(k); b.onclick = () => { if (!compraPer(k, id)) return; Audio.sfx('ok'); ui.toast(`<b>${esc(CHARS[id].name)}</b> indossa: ${ITEMS[k].name}`); fatto(); }; }
}
export function openShop(g, id) {
  if (auto.on) { auto.shop?.(id, { STOCK, buy, forge }); return Promise.resolve(); }
  return new Promise(res => { const re = f => { const y = main.scrollTop; main.innerHTML = ''; f(); main.scrollTop = y; };
    const stock = () => { el('p', 'full', `Hai <b>${S.gold}</b> corone.`, main).style.margin = 0; for (const k of STOCK[id]) { const it = ITEMS[k]; const c = el('div', 'card win', `<div class="sp"><h3>${it.name}</h3><p>${it.d}</p><p>${prezzo(k)} corone · ne hai ${S.items[k] || 0}</p></div>`, main); if (it.slot) { c.classList.add('avvolge'); chiLoVuole(k, el('div', 'sotto', '', c), () => re(stock)); } const r = it.slot || it.perla ? c : el('div', 'due', '', c); btn('Compra', () => { buy(k); re(stock); }, r, 'pri', S.gold < prezzo(k)); if (r !== c) btn('Compra 5', () => { for (let i = 0; i < 5; i++) buy(k); re(stock); }, r, '', S.gold < prezzo(k) * 5); } };
    const vendi = () => { const L = Object.keys(S.items).filter(k => ITEMS[k].slot && ITEMS[k].price > 0); el('p', 'full', `Hai <b>${S.gold}</b> corone. ${L.length ? 'Qui trovi solo quello che non indossa nessuno.' : 'Non hai niente da vendere: quello che è indossato non si tocca.'}`, main).style.margin = 0; const via = L.filter(k => !members().some(id => guadagno(id, k) > .01)), tot = via.reduce((a, k) => a + ricavo(k) * S.items[k], 0); if (via.length > 1) btn(`Vendi tutto quello che non serve a nessuno (+${tot})`, async () => { if (await ui.choose(`Vendere ${via.map(k => ITEMS[k].name + (S.items[k] > 1 ? ' ×' + S.items[k] : '')).join(', ')}?`, ['No', `Sì, per ${tot} corone`], { menu: 1 }) !== 1) return; for (const k of via) give(k, -S.items[k]); S.gold += tot; re(vendi); }, main, 'full'); for (const k of L) { const it = ITEMS[k], c = el('div', 'card win', `<div class="sp"><h3>${it.name} ×${S.items[k]}</h3><p>${it.d}</p>${aChiServe(k)}</div>`, main); btn(`Vendi a ${ricavo(k)}`, () => { S.gold += ricavo(k); give(k, -1); re(vendi); }, c); } };
    const armi = () => { el('p', 'full', `Hai <b>${S.gold}</b> corone. Ogni livello dell'arma aumenta Attacco e Magia.`, main).style.margin = 0; for (const k of members()) { const m = S.roster[k], p = lavoro(m.wl); const c = el('div', 'card win', who(k, `<p>Arma livello ${m.wl}</p><p>${m.wl >= maxWl() ? (S.roster.goran ? 'Neanche Goran può fare di meglio, per ora.' : 'Mina non può fare di meglio, per ora.') : `Prossimo livello: ${p} corone`}</p>`), main); if (m.wl < maxWl()) { const [fino, costo] = finoA(m.wl), r = fino > m.wl + 1 ? el('div', 'due', '', c) : c; btn('Forgia', () => { forge(k); Audio.sfx('hit'); re(armi); }, r, 'pri', S.gold < p); if (r !== c) btn(`Fino al ${fino} (${costo})`, () => { while (m.wl < fino && forge(k)); Audio.sfx('hit'); re(armi); }, r); } } };
    shell(['mina', 'mina2', 'goran'].includes(id) ? [['Forgia', armi], ['Armature', stock], ['Vendi', vendi]] : [['Merci', stock], ['Vendi', vendi]], res); });
}
// Fin dove arriva l'arma con le corone che ci sono, e quanto costa
export function finoA(wl, soldi = S.gold) { let tot = 0; while (wl < maxWl() && tot + lavoro(wl) <= soldi) tot += lavoro(wl++); return [wl, tot]; }
function buy(k) { if (S.gold < prezzo(k)) return false; S.gold -= prezzo(k); give(k); return true; }
function forge(k) { const m = S.roster[k], p = lavoro(m.wl); if (m.wl >= maxWl() || S.gold < p) return false; S.gold -= p; m.wl++; return true; }
void STORY;
