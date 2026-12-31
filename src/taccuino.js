// Il taccuino dei sospetti: in alto i volti, sotto un indizio per riga e, per ogni volto, un segno da mettere a mano. La usa «Cinque chiavi» (data/story58.js).
// q: { titolo, dice, gente: [{ id, n, sa: ['che cosa si sa', ...] }], indizi: [{ k, t }], segni: { 'indizio.persona': 1 può essere, 2 no }, accusa, nessuno: 'come si dice di non accusare' }
//   Il gioco non ragiona al posto di chi gioca: non dice se un segno è sbagliato. I segni restano in `segni`, che si può conservare nella partita.
// → con `accusa`: l'id di chi si accusa, 'nessuno', oppure null se ci si vuole pensare ancora; senza: null. Nelle prove decide auto.taccuino(q).
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { portraitURL as ritratto } from './art/portraits.js';
const SEGNI = ['', '✓', '✗'], DETTI = ['nessun segno', 'può essere', 'no'];
export function taccuino(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...q.gente.flatMap(g => [g.n, ...g.sa]), ...q.indizi.map(i => i.t)].join('\n')); return Promise.resolve(auto.taccuino ? auto.taccuino(q) : q.accusa ? q.gente[0].id : null); }
  return new Promise(res => {
    let scelto = null; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#taccuino win', `<div class="su"><b class="tit">${q.titolo}</b><p class="dice">${q.dice}</p><div class="volti"></div><div class="sa" aria-live="polite"></div></div><div class="sotto"><div class="indizi"></div><div class="tasti"></div></div>`, ui.root), $ = s => d.querySelector(s); if (q.gente.length > 4) { d.classList.add('cinque'); d.style.setProperty('--n', q.gente.length); }
    const fine = r => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(r); };
    const disegna = () => {
      const g = q.gente.find(x => x.id === scelto); for (const b of d.querySelectorAll('.volto')) { b.classList.toggle('on', b.dataset.k === scelto); b.setAttribute('aria-pressed', b.dataset.k === scelto); }
      $('.sa').innerHTML = g ? `<b>${g.n}</b>${g.sa.map(t => `<span>${t}</span>`).join('')}` : '<span>Tocca un volto.</span>'; const a = $('.accuso'); if (a) { a.disabled = !g; a.textContent = g ? `Accuso ${g.n}` : 'Tocca chi accusi'; }
    };
    for (const g of q.gente) { const b = el('button', 'volto', `<img alt="" src="${ritratto(g.id, 'n')}"><i>${g.n.replace(/^Suor /, '')}</i>`, $('.volti')); b.dataset.k = g.id; b.onclick = () => { scelto = scelto === g.id && !q.accusa ? null : g.id; Audio.sfx('ok'); disegna(); }; }
    if (!q.indizi.length) el('p', 'vuoto', 'Ancora nessun indizio. Le mani, le lampade e le scarpe, intanto, si possono guardare.', $('.indizi'));
    for (const i of q.indizi) { const r = el('div', 'indizio', `<p>${i.t}</p><div class="riga"></div>`, $('.indizi')); for (const g of q.gente) { const k = `${i.k}.${g.id}`, b = el('button', 'spunta', '', r.querySelector('.riga')), su = () => { const s = q.segni[k] || 0; b.textContent = SEGNI[s]; b.dataset.s = s; b.setAttribute('aria-label', `${g.n}: ${DETTI[s]}`); }; b.onclick = () => { q.segni[k] = ((q.segni[k] || 0) + 1) % 3; Audio.sfx('ok'); su(); }; su(); } }
    if (q.accusa) { el('button', 'btn accuso', '', $('.tasti')).onclick = () => scelto && fine(scelto); el('button', 'btn nessuno', q.nessuno, $('.tasti')).onclick = () => fine('nessuno'); }
    el('button', 'btn chiudi', q.accusa ? 'Ci penso ancora' : 'Chiudi', $('.tasti')).onclick = () => fine(null);
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b) && b.matches('button')) b.click(); }; Input.onMenu = () => fine(null); disegna();
  });
}
