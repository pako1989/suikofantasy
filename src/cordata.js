// Una corda sola, e chi ci si lega in che ordine. La usa «Contatevi» (story50.js), e «Fuori programma» per la scaletta dello spettacolo (story73.js).
// q: { titolo, dice, gente: [{ id, n, d }], fissi: quanti restano dove sono (i primi), regole: [{ sa, chi: [id], d, va(posto, quanti), perde, r }], no(fila), torna: 1 }
//   posto è { id: 0, 1, ... }. La prima regola che non va decide chi si perde (perde: id, o funzione della fila) e perché (r). Quelle con sa: 0 valgono lo stesso, ma qui compaiono come cose che non si sanno.
//   no(fila) restituisce una frase se quella fila non si può proprio fare. torna: si può lasciar stare (null).
//   tasto, fermo, via: il pulsante, la frase su chi non si sposta e quella mentre si va, se la storia non è una marcia
// → { fila, perso: id o null, r }. Nelle prove decide auto.cordata(q), che restituisce la fila; soluzioni(q) le trova tutte.
import { ui, el, auto, esc } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { portraitURL } from './art/portraits.js';
const posti = L => Object.fromEntries(L.map((k, i) => [k, i]));
export function marcia(q, fila) { const p = posti(fila), g = q.regole.find(g => !g.va(p, fila.length)); return { fila: [...fila], perso: g ? typeof g.perde === 'function' ? g.perde(fila) : g.perde : null, r: g?.r || '' }; }
export function soluzioni(q) {
  const L = q.gente.map(g => g.id), R = [], n = q.fissi || 0, giro = (f, m) => { if (!m.length) { if (!q.no?.(f) && !marcia(q, f).perso) R.push(f); return; } for (const k of m) giro([...f, k], m.filter(x => x !== k)); };
  giro(L.slice(0, n), L.slice(n)); return R;
}
export function cordata(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...q.gente.map(g => `${g.n}. ${g.d}`), ...q.regole.map(r => r.d)].join('\n')); const f = auto.cordata ? auto.cordata(q) : soluzioni(q)[0]; return Promise.resolve(f ? marcia(q, f) : null); }
  return new Promise(res => {
    const okP = Input.onOk, menuP = Input.onMenu, n = q.fissi || 0; let L = q.gente.map(g => g.id), su = null, fine = false;
    const d = el('div', '#cordata win', `<div class="sin"><b>${q.titolo}</b><p>${q.dice}</p><div class="corda"></div></div><div class="des"><div class="dette" aria-live="polite"></div><div class="giu"><button class="btn k via">${q.tasto || 'In marcia'}</button></div></div>`, ui.root), $ = s => d.querySelector(s), di = k => q.gente.find(g => g.id === k);
    if (q.torna) { const b = el('button', 'btn indietro', 'Non ancora', $('.giu')); b.onclick = () => { if (!fine) esci(null); }; }
    const disegna = m => {
      const c = $('.corda'); c.innerHTML = ''; L.forEach((k, i) => { const g = di(k), b = el('button', 'uno' + (i < n ? ' fermo' : '') + (su === k ? ' su' : ''), `<i>${i + 1}</i><img alt="" src="${portraitURL(k)}"><b>${esc(g.n)}</b>`, c); b.dataset.k = k; b.setAttribute('aria-pressed', su === k); b.setAttribute('aria-label', `${g.n}, posto ${i + 1} di ${L.length}`); b.onclick = () => tocca(k, i); });
      const sai = q.regole.filter(r => r.sa), mie = su ? sai.filter(r => r.chi.includes(su)) : sai, no = q.regole.length - sai.length, vieta = q.no?.(L);
      $('.dette').innerHTML = (m || vieta ? `<p class="no">${m || vieta}</p>` : su ? `<p><b>${esc(di(su).n)}.</b> ${di(su).d}</p>` : '') + `<ul>${mie.map(r => `<li>${r.d}</li>`).join('')}</ul>` + (!mie.length ? `<em>${su ? 'Di questo posto in fila non ha detto niente.' : 'Non sai niente di utile.'}</em>` : '') + (no && !su ? `<em>${no === 1 ? 'Una cosa non la sai.' : no + ' cose non le sai.'}</em>` : ''); $('.dette').scrollTop = 0; $('.via').disabled = fine || !!vieta;
    };
    const tocca = (k, i) => {
      if (fine) return; if (i < n) { Audio.sfx('no'); su = null; return disegna(q.fermo || `${esc(di(k).n)} apre la strada. Quel posto non si cambia.`); }
      if (!su || su === k) { su = su ? null : k; Audio.sfx('ok'); return disegna(); }
      const a = L.indexOf(su); [L[a], L[i]] = [L[i], L[a]]; su = null; Audio.sfx('passo'); disegna();
    };
    const esci = r => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(r); };
    $('.via').onclick = async () => {
      if (fine || q.no?.(L)) return; fine = true; su = null; const r = marcia(q, L); disegna(); d.classList.add('va'); $('.dette').innerHTML = `<em>${q.via || 'Uno alla volta. Senza parlare.'}</em>`;
      for (const b of d.querySelectorAll('.uno')) { await new Promise(f => setTimeout(f, 260)); if (b.dataset.k === r.perso) { Audio.sfx('no'); b.classList.add('spento'); } else { Audio.sfx('passo'); b.classList.add('passa'); } }
      await new Promise(f => setTimeout(f, 700)); esci(r);
    };
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => { if (q.torna && !fine) esci(null); }; disegna();
  });
}
