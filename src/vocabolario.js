// La pagina del vocabolario: cinque parole a matita, e inchiostro per ripassarne solo alcune. La usa «Il paese che dimentica» (story31.js).
// q: { titolo, max, voci: [{ id, d }] } → gli id scritti a penna. Non si esce senza scegliere: la notte arriva comunque.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export function vocabolario({ titolo, max, voci }) {
  if (auto.on) { auto.log?.('', [titolo, ...voci.map(v => `${v.id}. ${v.d}`)].join('\n')); return Promise.resolve(auto.parole ? auto.parole(voci.map(v => v.id), max) : voci.slice(0, max).map(v => v.id)); }
  return new Promise(res => {
    let su = [], fine = false; const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#parole win', `<b>${titolo}</b><p>Domattina quelle a matita non ci saranno più.</p><div class="pagina"></div><div class="boccetta" aria-live="polite"></div><button class="btn k scrivi">Scrivi</button>`, ui.root), $ = s => d.querySelector(s);
    const B = voci.map(v => { const b = el('button', 'voce', `<b>${v.id}</b><span>${v.d}</span>`, $('.pagina')); b.dataset.id = v.id; b.onclick = () => { const a = su.includes(v.id); if (!a && su.length >= max) { Audio.sfx('no'); $('.boccetta').classList.remove('vuota'); void d.offsetWidth; $('.boccetta').classList.add('vuota'); return; } su = a ? su.filter(k => k !== v.id) : [...su, v.id]; Audio.sfx(a ? 'passo' : 'ok'); disegna(); }; return b; });
    const disegna = () => { B.forEach(b => { const a = su.includes(b.dataset.id); b.classList.toggle('su', a); b.setAttribute('aria-pressed', a); }); const n = max - su.length; $('.boccetta').innerHTML = `${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'si' : ''}"></i>`).join('')}<span>${n > 1 ? `Inchiostro per ${n} parole` : n ? 'Inchiostro per una parola' : 'La boccetta è vuota'}</span>`; $('.scrivi').disabled = n > 0; };
    $('.scrivi').onclick = () => { if (fine || su.length < max) return; fine = true; Audio.sfx('save'); d.classList.add('fatto'); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(su); }, 700); };
    Input.onOk = () => $('.scrivi').click(); Input.onMenu = () => {}; disegna();
  });
}
