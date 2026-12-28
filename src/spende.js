// Una parola l'una: si vede tutta la frase che uno pensa, e si toccano le parole da dire ad alta voce. Ognuna costa. La usa «Una parola l'una» (story43.js).
// q: { titolo, dice, borsa, pensa: 'la frase intera', sensi: [{ p: [parole che bastano], v, ... }], gratis }
//   Vale il primo senso di `sensi` con tutte le sue parole dette. Le parole si scrivono minuscole e senza segni, e senza l'articolo con l'apostrofo («un'asse» è «asse»). gratis: la parola che non costa niente («Dopo.»)
// → { v: 0-2, senso (o null), detto: 'le parole dette', spese }. Non c'è sconfitta: che cosa si è capito lo racconta la storia. Nelle prove decide auto.spende(q).
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const nuda = w => w.toLowerCase().replace(/[^a-zàèéìòù']/g, '').replace(/^.*'(?=.)/, '');
export const parole = q => q.pensa.split(/\s+/);
export const capisce = (q, sel) => { const D = sel.map(i => nuda(parole(q)[i])); return q.sensi.find(s => s.p.every(w => D.includes(w))) || null; };
// Il modo più corto di farsi capire bene: indici delle parole
export const soluzione = (q, v = 2) => { const P = parole(q).map(nuda); return q.sensi.filter(s => s.v >= v).map(s => s.p.map(w => P.indexOf(w)).sort((a, b) => a - b)).filter(L => !L.includes(-1) && capisce(q, L)?.v >= v).sort((a, b) => a.length - b.length)[0]; };
const chiude = (q, sel) => { const s = sel.length ? capisce(q, sel) : null, P = parole(q), t = sel.map(i => P[i].replace(/[^\p{L}']+$/u, '')).join(' '); return { v: s?.v || 0, senso: s, detto: sel.length ? sel.map((i, n) => { const w = P[i].replace(/[^\p{L}']/gu, ''), c = !n || sel[n - 1] !== i - 1 || /[.:?!]$/.test(P[i - 1]); return (c && n ? (/[?]$/.test(P[sel[n - 1]]) ? '? ' : '. ') : n ? ' ' : '') + (c ? w[0].toUpperCase() + w.slice(1) : w); }).join('') + (/[?]$/.test(P[sel.at(-1)]) ? '?' : '.') : q.gratis || 'Dopo.', spese: sel.length, t }; };
export function spende(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, q.pensa].join('\n')); return Promise.resolve(chiude(q, (auto.spende ? auto.spende(q) : soluzione(q)).slice(0, q.borsa))); }
  return new Promise(res => {
    let sel = [], fine = false; const okP = Input.onOk, menuP = Input.onMenu, P = parole(q);
    const d = el('div', '#spende win', `<b>${q.titolo}</b><p>${q.dice}</p><div class="pensa"></div><div class="voce" aria-live="polite"></div><div class="borsa"></div><div class="giu"><button class="btn k zitto">«${q.gratis || 'Dopo.'}»</button><button class="btn k via">Dillo</button></div>`, ui.root), $ = s => d.querySelector(s);
    const G = $('.pensa'); P.forEach((w, i) => { const b = el('button', 'parola', w, G); b.onclick = () => tocca(i); });
    const disegna = t => {
      [...G.children].forEach((b, i) => { const su = sel.includes(i); b.classList.toggle('su', su); b.setAttribute('aria-pressed', su); });
      $('.voce').textContent = t || (sel.length ? `«${chiude(q, sel).detto}»` : 'Tocca le parole da dire ad alta voce'); $('.voce').classList.toggle('dice', !t && !!sel.length);
      const r = q.borsa - sel.length; $('.borsa').innerHTML = `<span role="img" aria-label="Parole rimaste: ${r}">${'<i></i>'.repeat(r)}${'<i class="no"></i>'.repeat(sel.length)}</span><em>${r === 1 ? 'Una parola' : r + ' parole'} ${r === 1 ? 'rimasta' : 'rimaste'}</em>`; $('.via').disabled = !sel.length;
    };
    const tocca = i => { if (fine) return; if (sel.includes(i)) sel = sel.filter(j => j !== i); else if (sel.length >= q.borsa) { Audio.sfx('no'); return disegna('Le parole sono finite. Se ne può rimettere via una.'); } else sel = [...sel, i].sort((a, b) => a - b); Audio.sfx('passo'); disegna(); };
    const esce = async L => { if (fine) return; fine = true; Audio.sfx(L.length ? 'hit' : 'no'); d.classList.add('fatto'); await new Promise(r => setTimeout(r, 420)); Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(chiude(q, L)); };
    $('.zitto').onclick = () => esce([]); $('.via').onclick = () => { if (sel.length) esce(sel); }; const via = () => { if (fine) return; fine = true; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(null); }; smetti($('.giu'), q, via); if (q.smetti) $('.zitto').remove(); Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => { if (q.smetti) via(); }; disegna();
  });
}
