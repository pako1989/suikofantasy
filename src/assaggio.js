// Una ricetta da ritrovare assaggiando: si mettono in fila gli ingredienti nell'ordine in cui entrano in pentola, e chi assaggia dice quanti sono giusti. La usa «Manca qualcosa» (story44.js).
// q: { titolo, dice, sa: [cose capite guardando in giro], ing: { id: [nome, colore] }, sol: [id in ordine], prove }
//   Pallino pieno: ingrediente giusto al momento giusto. Pallino vuoto: ingrediente giusto, ma prima o dopo.
// → { v: 0-2, prove: quante se ne sono usate, meglio: quanti al posto giusto nell'assaggio migliore }. 2 se la ricetta torna, 1 se ne torna almeno metà. Nelle prove decide auto.assaggio(q), che restituisce gli assaggi in fila.
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const voto = (q, t) => { const qui = t.filter((k, i) => k === q.sol[i]).length, c = t.filter(k => q.sol.includes(k)).length; return { qui, altrove: c - qui }; };
export const tutte = q => { const K = Object.keys(q.ing), R = []; (function f(t) { if (t.length === q.sol.length) { R.push(t); return; } for (const k of K) if (!t.includes(k)) f([...t, k]); })([]); return R; };
const esito = (q, L) => { const V = L.map(t => voto(q, t).qui), m = Math.max(0, ...V); return { v: m === q.sol.length ? 2 : m * 2 >= q.sol.length ? 1 : 0, prove: L.length, meglio: m }; };
const frase = (q, r) => r.qui === q.sol.length ? 'È lei.' : [r.qui ? `${r.qui === 1 ? 'Una cosa giusta' : r.qui + ' cose giuste'} al momento giusto` : '', r.altrove ? `${r.altrove === 1 ? 'una c\'è' : r.altrove + ' ci sono'}, ma prima o dopo` : ''].filter(Boolean).join('; ') || 'Non c\'entra niente. Buona, però.';
export function assaggio(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...q.sa].join('\n')); const L = [], G = auto.assaggio ? auto.assaggio(q) : [q.sol]; for (const t of G.slice(0, q.prove)) { L.push(t); if (voto(q, t).qui === q.sol.length) break; } return Promise.resolve(esito(q, L)); }
  return new Promise(res => {
    const N = q.sol.length, okP = Input.onOk, menuP = Input.onMenu, L = []; let t = Array(N).fill(null), fine = false;
    const d = el('div', '#assaggio win', `<div class="sin"><b>${q.titolo}</b><p>${q.dice}</p>${q.sa.length ? `<ul>${q.sa.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}<small><span class="pp"><i></i></span> al momento giusto &nbsp; <span class="pp"><i class="o"></i></span> c'è, ma prima o dopo</small><div class="fatti"></div></div><div class="des"><div class="fila"></div><div class="cose"></div><div class="esito" aria-live="polite"></div><div class="giu"><button class="btn k via">Assaggia</button></div></div>`, ui.root), $ = s => d.querySelector(s);
    const pallini = r => '<i></i>'.repeat(r.qui) + '<i class="o"></i>'.repeat(r.altrove) + '<i class="no"></i>'.repeat(N - r.qui - r.altrove), pezzo = k => `<span class="pz" style="--c:${q.ing[k][1]}"></span>`;
    const disegna = m => {
      $('.fila').innerHTML = ''; t.forEach((k, i) => { const b = el('button', 'posto' + (k ? ' su' : ''), `<em>${i + 1}</em>${k ? pezzo(k) + q.ing[k][0] : '<s>vuoto</s>'}`, $('.fila')); b.setAttribute('aria-label', `Posto ${i + 1}: ${k ? q.ing[k][0] + ', togli' : 'vuoto'}`); b.onclick = () => { if (fine || !k) return; t[i] = null; Audio.sfx('passo'); disegna(); }; });
      $('.cose').innerHTML = ''; for (const k in q.ing) { const b = el('button', 'cosa' + (t.includes(k) ? ' su' : ''), pezzo(k) + q.ing[k][0], $('.cose')); b.dataset.k = k; b.setAttribute('aria-pressed', t.includes(k)); b.onclick = () => mette(k); }
      $('.fatti').innerHTML = L.map(([x, r]) => `<div><span class="pp" role="img" aria-label="${frase(q, r)}">${pallini(r)}</span><span>${x.map(k => q.ing[k][0]).join(', ')}</span></div>`).join(''); const n = q.prove - L.length;
      $('.esito').textContent = m || (n === 1 ? 'Resta un assaggio.' : `Restano ${n} assaggi.`); $('.via').disabled = fine || t.includes(null); $('.via').textContent = 'Assaggia';
    };
    const mette = k => { if (fine) return; const i = t.indexOf(k), v = t.indexOf(null); if (i >= 0) t[i] = null; else if (v < 0) { Audio.sfx('no'); return disegna('La pentola è piena. Togline uno, prima.'); } else t[v] = k; Audio.sfx('passo'); disegna(); };
    const chiudi = () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(esito(q, L.map(x => x[0]))); };
    $('.via').onclick = () => {
      if (fine) return chiudi(); if (t.includes(null)) return; const r = voto(q, t); L.push([t, r]); const ok = r.qui === N; Audio.sfx(ok ? 'heal' : r.qui + r.altrove ? 'ok' : 'no'); fine = ok || L.length >= q.prove; const m = frase(q, r); t = [...t];
      disegna(fine && !ok ? m + ' Gli assaggi sono finiti.' : ok ? m : `${m}. ${q.prove - L.length === 1 ? 'Resta un assaggio.' : `Restano ${q.prove - L.length} assaggi.`}`.replace('..', '.')); if (fine) { d.classList.add('fatto'); const b = $('.via'); b.disabled = false; b.textContent = 'In tavola'; b.focus(); }
      const f = $('.fatti'); f.scrollTop = f.scrollHeight;
    };
    const esce = () => { if (!d.isConnected) return; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(null); }; smetti($('.giu'), q, esce); Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => { if (q.smetti) esce(); }; disegna();
  });
}
