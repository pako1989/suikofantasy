// La zavorra: che cosa si butta dal pallone. La usa «Traslochi celesti» (story32.js).
// q: { titolo, dove, serve, voci: [{ id, n, d, p }] } → gli id buttati. Appena il peso basta, non si butta altro. Non si esce senza scegliere.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const chili = n => '●'.repeat(n);
export function zavorra({ titolo, dove, serve, voci }) {
  const peso = L => voci.filter(v => L.includes(v.id)).reduce((a, v) => a + v.p, 0);
  if (auto.on) { auto.log?.('', [titolo, dove, ...voci.map(v => `${v.n}. ${v.d}`)].join('\n')); const L = [], Q = auto.zavorra ? auto.zavorra(voci.map(v => v.id), serve) : voci.map(v => v.id); for (const k of Q) if (peso(L) < serve) L.push(k); return Promise.resolve(L); }
  return new Promise(res => {
    let su = [], fine = false; const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#zavorra win', `<b>${titolo}</b><p>${dove}</p><div class="cose"></div><div class="quota" aria-live="polite"></div><button class="btn k giu">Butta</button>`, ui.root), $ = s => d.querySelector(s);
    const B = voci.map(v => { const b = el('button', 'cosa', `<b>${v.n}<i aria-label="peso ${v.p}">${chili(v.p)}</i></b><span>${v.d}</span>`, $('.cose')); b.dataset.id = v.id; b.onclick = () => { const a = su.includes(v.id); if (!a && peso(su) >= serve) return Audio.sfx('no'); su = a ? su.filter(k => k !== v.id) : [...su, v.id]; Audio.sfx(a ? 'passo' : 'ok'); disegna(); }; return b; });
    const disegna = () => { const n = Math.max(0, serve - peso(su)); B.forEach(b => { const a = su.includes(b.dataset.id); b.classList.toggle('su', a); b.classList.toggle('no', !a && !n); b.setAttribute('aria-pressed', a); }); $('.quota').innerHTML = `${Array.from({ length: serve }, (_, i) => `<i class="${i < serve - n ? 'si' : ''}"></i>`).join('')}<span>${n > 1 ? `Bisogna alleggerire di ${n}` : n ? 'Manca ancora 1' : 'Così si vola'}</span>`; $('.giu').disabled = n > 0; };
    $('.giu').onclick = () => { if (fine || peso(su) < serve) return; fine = true; Audio.sfx('wind'); d.classList.add('fatto'); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(su); }, 600); };
    Input.onOk = () => $('.giu').click(); Input.onMenu = () => {}; disegna();
  });
}
