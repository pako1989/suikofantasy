// Il rapporto della sera: per ogni cosa vista si scrive il vero, si tace, o si scrive una bugia. Lo usa «E se fossi rimasto?» (story51.js).
// q: { titolo, dice, sa: [quello che si è saputo], voci: { id: { n, vero, bugie: [[testo, perché non regge (o niente)]], visto, porta } } }
//   visto: l'ha visto anche qualcun altro, e tacere si nota. porta: scritto com'è, porta dritto da loro.
// → { v: 0-2, detti: { id: 'v' | 't' | numero della bugia }, errori: [[id, perché]] }. Nelle prove decide auto.rapporto(q).
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const TACE = 'Non scriverlo';
export const errore = (v, d) => d === 'v' ? (v.porta ? 'Porta dritto da loro.' : '') : d === 't' ? (v.visto ? 'L\'aveva visto anche Dario: tacere si nota.' : '') : !v.visto ? 'Non l\'aveva visto nessuno: adesso qualcuno andrà a guardare.' : !v.porta ? 'Non serviva mentire, e Dario ha raccontato il contrario.' : v.bugie[d][1] || '';
export const legge = (q, detti) => { const errori = Object.entries(q.voci).map(([k, v]) => [k, errore(v, detti[k])]).filter(e => e[1]); return { v: Math.max(0, 2 - errori.length), detti, errori }; };
export const scelte = v => ['v', 't', ...v.bugie.keys()];
export const soluzioni = q => Object.entries(q.voci).reduce((L, [k, v]) => L.flatMap(d => scelte(v).filter(c => !errore(v, c)).map(c => ({ ...d, [k]: c }))), [{}]);
const riga = (v, d) => d === 'v' ? v.vero : d === 't' ? '' : v.bugie[d][0];
export function rapporto(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...(q.sa || []), ...Object.values(q.voci).flatMap(v => [v.n, v.vero, ...v.bugie.map(b => b[0])])].join('\n')); return Promise.resolve(legge(q, auto.rapporto ? auto.rapporto(q) : soluzioni(q)[0])); }
  return new Promise(res => {
    const K = Object.keys(q.voci), detti = {}; let i = 0, fine = false; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#rapporto win', `<b>${q.titolo}</b><p>${q.dice}</p><div class="foglio"></div>${q.sa?.length ? `<div class="sa">${q.sa.map(s => `<span>${s}</span>`).join('')}</div>` : ''}<div class="scrivi" aria-live="polite"></div><button class="btn k via" disabled>Firma</button>`, ui.root), $ = s => d.querySelector(s);
    const disegna = () => {
      const F = $('.foglio'); F.innerHTML = ''; K.forEach((k, n) => { const v = q.voci[k], c = detti[k], b = el('button', 'riga' + (n === i ? ' su' : '') + (c === undefined ? ' vuota' : c === 't' ? ' tace' : ''), `<i>${n + 1}</i><span>${c === undefined ? v.n : c === 't' ? v.n : riga(v, c)}</span>`, F); b.dataset.k = k; b.setAttribute('aria-pressed', n === i); b.onclick = () => { i = n; Audio.sfx('passo'); disegna(); }; });
      const v = q.voci[K[i]], W = $('.scrivi'); W.innerHTML = `<em>${v.n}</em>`; for (const c of scelte(v)) { const b = el('button', 'modo' + (detti[K[i]] === c ? ' su' : ''), `<small>${c === 'v' ? 'Il vero' : c === 't' ? 'Taci' : 'Una bugia'}</small>${c === 't' ? TACE : riga(v, c)}`, W); b.dataset.c = c; b.setAttribute('aria-pressed', detti[K[i]] === c); b.onclick = () => { if (fine) return; detti[K[i]] = c; Audio.sfx('ok'); const p = K.findIndex(k => detti[k] === undefined); if (p >= 0) i = p; disegna(); }; }
      $('.via').disabled = K.some(k => detti[k] === undefined);
    };
    $('.via').onclick = async () => { if (fine) return; fine = true; Audio.sfx('door'); d.classList.add('fatto'); await new Promise(r => setTimeout(r, 420)); Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(legge(q, detti)); };
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; disegna();
  });
}
