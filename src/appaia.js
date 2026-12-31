// Appaiare: una sera l'hanno vissuta in due, e ognuno ne ricorda metà. Si toccano un ricordo di qua e uno di là: sono della stessa sera se i fatti vanno d'accordo. I giudizi no, quelli non contano. Lo usa «Cose spaiate», capitolo 5.
// q: { titolo, dice, na, nb: di chi sono i ricordi, A: { id: { t: testo, k: { fatto: valore } } }, B: come A (uno in più, che non è di nessuna sera), va: { idA: idB }, forse: frase per chi appaia due ricordi che vanno d'accordo ma non sono la stessa sera, aiuto, fatto, mai?: al posto di «Non è la stessa sera.» }
//   Due ricordi si smentiscono se hanno lo stesso fatto con valori diversi. Le coppie complete possibili sono una sola: lo controlla la prova.
// → { v: 0-2, errori }: 2 senza errori, 1 con uno o due, 0 con di più. Dopo il quarto errore il resto si appaia da sé. Nelle prove decide auto.appaia(q), che restituisce quanti errori.
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const voto = errori => errori > 2 ? 0 : errori ? 1 : 2;
// Il primo fatto che non torna fra due ricordi: [fatto, valore di qua, valore di là], o null
export const contrasto = (q, a, b) => { const x = q.A[a].k, y = q.B[b].k, f = Object.keys(x).find(k => k in y && x[k] !== y[k]); return f ? [f, x[f], y[f]] : null; };
export function soluzioni(q) { const K = Object.keys(q.A), out = [], va = (i, m, u) => { if (i === K.length) { out.push(m); return; } for (const b in q.B) if (!u.includes(b) && !contrasto(q, K[i], b)) va(i + 1, { ...m, [K[i]]: b }, [...u, b]); }; va(0, {}, []); return out; }
const grande = t => t[0].toUpperCase() + t.slice(1);
export const perche = (q, a, b) => { const c = contrasto(q, a, b); return c ? `${q.mai || 'Non è la stessa sera.'} ${grande(c[1])}, di qua. ${grande(c[2])}, di là.` : q.forse; };
export function appaia(q) {
  const testi = [q.titolo, q.dice, q.fatto, q.forse, q.aiuto, ...Object.values({ ...q.A }).map(x => x.t), ...Object.values(q.B).map(x => x.t)];
  if (auto.on) { auto.log?.('', testi.join('\n')); const n = auto.appaia ? auto.appaia(q) : 0; return Promise.resolve({ v: voto(n), errori: n }); }
  return new Promise(res => {
    let a = null, b = null, errori = 0, dice = q.dice; const fatte = {}, tot = Object.keys(q.A).length, okP = Input.onOk, menuP = Input.onMenu, corsivo = t => t.replace(/\*(.+?)\*/g, '<em>$1</em>');
    const d = el('div', '#appaia win', `<div class="testa"><b>${q.titolo}</b><p class="dice" aria-live="polite"></p></div><div class="col" data-c="A"><small>${q.na}</small></div><div class="col" data-c="B"><small>${q.nb}</small></div><div class="giu"><button class="btn ok"></button></div>`, ui.root), $ = s => d.querySelector(s);
    const esci = r => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(r); };
    for (const c of ['A', 'B']) for (const k in q[c]) { const x = el('button', 'ric', corsivo(q[c][k].t), $(`[data-c=${c}]`)); x.dataset.k = k; x.onclick = () => tocca(c, k); }
    const fine = () => Object.keys(fatte).length === tot;
    const disegna = () => {
      $('.dice').innerHTML = corsivo(dice); const n = Object.keys(fatte).length;
      for (const x of d.querySelectorAll('.ric')) { const c = x.parentNode.dataset.c, k = x.dataset.k, i = c === 'A' ? Object.keys(fatte).indexOf(k) : Object.values(fatte).indexOf(k), s = k === (c === 'A' ? a : b); x.classList.toggle('si', s); x.setAttribute('aria-pressed', s); x.classList.toggle('fatta', i >= 0); x.dataset.n = i >= 0 ? i + 1 : ''; x.disabled = i >= 0 || fine(); }
      const o = $('.ok'); o.disabled = !fine(); o.textContent = fine() ? 'Continua' : `${n} ${n === 1 ? 'sera' : 'sere'} su ${tot}`; d.classList.toggle('fatto', fine());
    };
    const tocca = (c, k) => {
      if (c === 'A') a = a === k ? null : k; else b = b === k ? null : k; if (!a || !b) { Audio.sfx('passo'); return disegna(); }
      if (q.va[a] === b) { fatte[a] = b; dice = fine() ? q.fatto : 'Sì. Era la stessa sera.'; Audio.sfx(fine() ? 'bell' : 'ok'); }
      else { errori++; dice = perche(q, a, b); Audio.sfx('no'); if (errori > 4) { Object.assign(fatte, q.va); dice = q.aiuto; } }
      a = b = null; disegna(); if (fine()) $('.ok').focus?.();
    };
    $('.ok').onclick = () => { if (fine()) { Audio.sfx('ok'); esci({ v: voto(errori), errori }); } };
    smetti($('.giu'), q, () => esci(null)); Input.onOk = () => { const x = document.activeElement; if (d.contains(x)) x.click(); }; Input.onMenu = () => {}; disegna();
  });
}
