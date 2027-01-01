// La scheda di chi combatte: si apre tenendo premuto su qualcuno, toccando il suo volto nell'ordine dei turni o con il tasto I.
// Dice solo quello che si è già visto: le mosse compaiono dopo che un nemico le ha usate (S.mosse: { specie: [mosse] }), o tutte se la sua voce del Bestiario è completa.
import { S } from './state.js';
import { SKILLS, ELEM, ENEMIES } from './data/chars.js';
import { COPPIE } from './data/coppie.js';
import { DETTO } from './data/ruoli.js';
import { quanti, soglia, BESTIE } from './data/bestiario.js';
import { el, esc } from './ui.js';
import { effetti } from './effetti.js';
import { Audio } from './audio.js';
import { Input } from './input.js';
const STATI = { furia: ['Attacco più forte', 1], scudo: ['Difesa più forte', 1], dot: ['Perde PV a ogni turno', 0], lento: ['Rallentato', 0], muto: ['Ha dimenticato una mossa', 0], paura: ['Vi crede: il prossimo colpo fa più male', 0] };
// Gli stessi stati in piccolo, su volti e schede: disegno e turni che mancano. Uno stato nuovo vuole il suo disegno
const SEGNI = {
  furia: '<path d="M6 1 10.500 6H7.800v5H4.200V6H1.500Z"/>', scudo: '<path d="M6 1 10.500 2.600V6C10.500 8.700 8.600 10.300 6 11.300 3.400 10.300 1.500 8.700 1.500 6V2.600Z"/>',
  dot: '<path d="M6 .8C8 4 9.800 5.700 9.800 7.800a3.800 3.600 0 0 1-7.600 0C2.200 5.700 4 4 6 .8Z"/>', lento: '<path d="M2 1h8v1.600L7.300 6 10 9.400V11H2V9.400L4.700 6 2 2.600Z"/>', muto: '<path d="M1.500 2h9v6H6.500L4 10.500V8H1.500Zm2.200 1.600 4.600 3 .6-.9-4.600-3Z" fill-rule="evenodd"/>',
  paura: '<path d="M6 1.200a4.800 4.800 0 1 0 0 9.600a4.800 4.800 0 0 0 0-9.600ZM4.300 3.900a.9.9 0 1 1 0 1.800a.9.9 0 0 1 0-1.800Zm3.400 0a.9.9 0 1 1 0 1.800a.9.9 0 0 1 0-1.800ZM6 6.800c.9 0 1.400.7 1.400 1.500S6.900 9.600 6 9.600s-1.400-.6-1.400-1.300S5.100 6.800 6 6.800Z" fill-rule="evenodd"/>',
};
const MALE = ['', 'Sta male: colpisce più piano', 'Sta molto male: colpisce piano, e agisce tardi', 'Sta malissimo: si regge appena in piedi'], TERMO = '<svg viewBox="0 0 12 12"><path d="M4.700 1.500h2.600v5.200a2.600 2.600 0 1 1-2.600 0Z"/></svg>';
export const segni = u => u.pv > 0 ? (u.mal ? `<i class="giu" title="${MALE[u.mal]}" aria-label="${MALE[u.mal]}">${TERMO}${u.mal}</i>` : '') + Object.keys(STATI).filter(k => u.st?.[k] > 0).map(k => `<i class="${STATI[k][1] ? 'su' : 'giu'}" title="${STATI[k][0]}" aria-label="${STATI[k][0]}, ${turni(u.st[k])}"><svg viewBox="0 0 12 12">${SEGNI[k]}</svg>${u.st[k]}</i>`).join('') : '';
const nome = id => SKILLS[id]?.name;
// Segna una mossa usata da un nemico. sk è la tecnica com'è in SKILLS
export function vista(u, sk) {
  if (!u?.side || !u.kind || sk.basic) return; const id = (u.sk || []).map(([k]) => k).find(k => SKILLS[k] === sk || SKILLS[k]?.name === sk.name); if (!id) return;
  const M = S.mosse ||= {}, L = M[u.kind] ||= []; if (!L.includes(id)) L.push(id);
}
export function conosce(u) {
  const tutte = [...new Set((u.sk || []).map(([k]) => k))].filter(nome), piena = !S.storia && BESTIE.some(b => b[0] === u.kind) && quanti(u.kind) >= soglia(u.kind), V = S.mosse?.[u.kind] || [];
  const note = piena ? tutte : tutte.filter(k => V.includes(k)); return { note, mancano: tutte.length - note.length };
}
const pillola = (t, c = '') => `<span class="${c}">${t}</span>`, turni = n => n === 1 ? '1 turno' : `${n} turni`;
export function corpo(u, B) {
  const c = B.core, riga = (a, b) => `<dt>${a}</dt><dd>${b}</dd>`, tacca = `<i class="tacca"></i>`, st = [];
  if (u.rotta) st.push(pillola('Senza guardia', 'giu')); if (u.mal) st.push(pillola(MALE[u.mal], 'giu')); if (u.def) st.push(pillola('In difesa', 'su')); for (const k in u.st) if (STATI[k] && u.st[k] > 0) st.push(pillola(`${STATI[k][0]} · ${turni(u.st[k])}`, STATI[k][1] ? 'su' : 'giu')); if (u.casting) st.push(pillola(`Prepara ${esc(u.casting.sk.name)}${u.side ? effetti(u.casting.sk).map(t => ` · ${t}`).join('') : ''}`, 'arte'));
  const pv = u.side && u.boss ? '???' : `${u.pv}/${u.maxPv}`; let R = riga('PV', `${pv}<div class="bar ${u.side || u.pv < u.maxPv * .3 ? 'bad' : ''}"><b style="width:${u.pv / u.maxPv * 100}%"></b></div>`);
  if (!u.side) { if (u.maxPe) R += riga('PE', `${u.pe}/${u.maxPe}`) + riga('PS', `${u.ps}/100`); }
  else {
    if (u.weak) { const chi = c.alive(0).map(q => [q, (q.sk || []).find(k => SKILLS[k]?.el === u.weak && SKILLS[k].pow)]).filter(q => q[1]); R += riga('Punto debole', `<b style="color:${ELEM[u.weak][1]}">${ELEM[u.weak][0]}</b>${chi.length ? `<small>${chi.map(([q, k]) => `${esc(q.name)}: ${nome(k)}`).join('<br>')}</small>` : ''}`); } else R += riga('Punto debole', 'Nessuno');
    if (u.boss && c.reg) R += riga('La sua regola', `${c.reg.t}<small>${c.reg.d}</small>`);
    { const r = c.parte(u); if (r) R += riga('Per i suoi', `${DETTO[r.k][0]}<small>${DETTO[r.k][1]}</small>`); if (u.copre && u.copre.pv > 0) R += riga('Coperto da', esc(u.copre.name)); }
    { const d = COPPIE.find(q => (!S.storia || q.st) && q.di.includes(u.kind) && c.alive(1).some(v => v !== u && v.kind === (q.di[0] === u.kind ? q.di[1] : q.di[0]))); if (d && !c.duo && !u.boss) R += riga('In due', `${esc(d.name)}<small>La prepara con ${esc(ENEMIES[d.di[0] === u.kind ? d.di[1] : d.di[0]].name)}: si ferma spezzando la guardia o abbattendo uno dei due.</small>`); }
    if (u.gdMax) R += riga('Guardia', u.rotta ? 'Spezzata: subisce più danni' : `<span class="gd" style="color:${u.weak ? ELEM[u.weak][1] : '#cfd6ee'}">${tacca.repeat(u.gd)}${tacca.replace('tacca', 'tacca no').repeat(Math.max(0, u.gdMax - u.gd))}</span>`);
    const { note, mancano } = conosce(u); R += riga('Mosse', `${note.map(k => `<span class="mo">${esc(nome(k))}${SKILLS[k].el ? ` <em style="color:${ELEM[SKILLS[k].el][1]}">${ELEM[SKILLS[k].el][0]}</em>` : ''}${effetti(SKILLS[k]).length ? `<small>${effetti(SKILLS[k]).join(' · ')}</small>` : ''}</span>`).join('')}${mancano ? `<small>${note.length ? mancano === 1 ? 'Un\'altra ancora da vedere.' : `Altre ${mancano} ancora da vedere.` : 'Non ne ha ancora usate.'}</small>` : note.length ? '' : 'Solo colpi normali'}`);
  }
  return `<header class="${u.side ? '' : 'noi'}"><img alt="" src="${B.icon(u)}"><div><h3>${esc(u.name)}</h3>${u.boss ? '<p>Capo</p>' : u.side ? '' : '<p>Dalla vostra parte</p>'}</div></header>${st.length ? `<p class="stati">${st.join('')}</p>` : ''}<dl>${R}</dl>${u.side && u.nota ? `<p class="abi">${esc(u.nota.replace(/<[^>]+>/g, ''))}</p>` : ''}`;
}
// Si apre solo mentre si sceglie che cosa fare: lo scontro è fermo e nessuno perde il turno
export function scheda(B, u) {
  if (!B.onTap || B.dSch || !u || u.pv <= 0) return false; const L = [...B.core.alive(1), ...B.core.alive(0)].filter(q => !q.v?.in), d = B.dSch = el('div', '#scheda', '', B.root), c = el('div', 'win', '', d), ok = Input.onOk, menu = Input.onMenu; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Scheda'); const corpoEl = el('div', 'corpo', '', c), giu = el('div', 'row', '', c);
  const chiudi = () => { if (!B.dSch) return; B.dSch = null; d.remove(); Input.onOk = ok; Input.onMenu = menu; Audio.sfx('no'); }, mostra = q => { u = q; corpoEl.innerHTML = corpo(q, B); corpoEl.scrollTop = 0; }, passa = n => { Audio.sfx('ok'); mostra(L[(L.indexOf(u) + n + L.length) % L.length]); };
  const b = (t, f, a) => { const x = el('button', 'btn', t, giu); if (a) x.setAttribute('aria-label', a); x.onclick = f; return x; }; if (L.length > 1) b('‹', () => passa(-1), 'Precedente'); b('Chiudi', chiudi).classList.add('pri'); if (L.length > 1) b('›', () => passa(1), 'Successivo');
  // Il dito che ha aperto la scheda non deve anche chiuderla
  const t0 = performance.now(); d.onclick = e => { if (e.target === d && performance.now() - t0 > 350) chiudi(); }; Input.onOk = Input.onMenu = chiudi; Audio.sfx('ok'); mostra(u); B.dSch.chiudi = chiudi; return true;
}
