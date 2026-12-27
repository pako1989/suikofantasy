// I cassetti della memoria: pochi posti, e ogni sera due ricordi nuovi. Li usa «Trenta sere» (story37.js).
// q: { titolo, dice, max, ho: [id], nuovi: [id], voci: { id: { n, d } } } → gli id tenuti, mai più di max. Se ci stanno tutti si tengono tutti: scegliere serve solo quando i posti finiscono.
// Nelle prove decide auto.cassetti(tutti, max).
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export function cassetti({ titolo, dice, max, ho, nuovi, voci }) {
  const tutti = [...ho, ...nuovi], posti = Math.min(max, tutti.length);
  if (auto.on) { auto.log?.('', [titolo, dice, ...tutti.map(k => `${voci[k].n}. ${voci[k].d}`)].join('\n')); const L = auto.cassetti ? auto.cassetti(tutti, max) : tutti.slice(-max); return Promise.resolve(tutti.filter(k => L.includes(k)).slice(0, max)); }
  return new Promise(res => {
    let su = tutti.length <= max ? [...tutti] : [...ho], fine = false; const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#cassetti win', `<b>${titolo}</b><p>${dice}</p><div class="cose"></div><div class="quota" aria-live="polite"></div><button class="btn k giu">Chiudi i cassetti</button>`, ui.root), $ = s => d.querySelector(s);
    const B = tutti.map(k => { const v = voci[k], b = el('button', 'cosa', `<b>${v.n}${nuovi.includes(k) ? '<i>stasera</i>' : ''}</b><span>${v.d}</span>`, $('.cose')); b.dataset.id = k; b.onclick = () => { if (fine) return; const a = su.includes(k); if (!a && su.length >= posti) return Audio.sfx('no'); su = a ? su.filter(j => j !== k) : [...su, k]; Audio.sfx(a ? 'passo' : 'ok'); disegna(); }; return b; });
    const disegna = () => { const n = posti - su.length; B.forEach(b => { const a = su.includes(b.dataset.id); b.classList.toggle('su', a); b.classList.toggle('no', !a && !n); b.setAttribute('aria-pressed', a); }); $('.quota').innerHTML = `${Array.from({ length: max }, (_, i) => `<i class="${i < su.length ? 'si' : ''}"></i>`).join('')}<span>${n ? `C'è ancora posto per ${n === 1 ? 'uno' : n}` : tutti.length > max ? 'Pieni. Per tenerne un altro, togline uno' : 'Per ora ci sta tutto'}</span>`; $('.giu').disabled = n > 0; };
    $('.giu').onclick = () => { if (fine || su.length !== posti) return; fine = true; Audio.sfx('door'); d.classList.add('fatto'); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(tutti.filter(k => su.includes(k))); }, 450); };
    Input.onOk = () => $('.giu').click(); Input.onMenu = () => {}; disegna();
  });
}
