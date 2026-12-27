// Il lettore dei libri illustrati: una pagina alla volta, disegno sopra e testo sotto. Si sfoglia con i pulsanti, con il dito o con le frecce.
import { ui, el, esc, auto } from './ui.js';
import { Audio } from './audio.js';
export const sfoglia = b => auto.on ? (auto.log?.('', [b.t, b.di, ...b.pag.map(p => p[0])].join('\n')), Promise.resolve()) : new Promise(res => {
  ui.endSay(); const N = b.pag.length + 1; let i = 0, x0 = null; const d = el('div', '#libro', '', document.getElementById('menu') || ui.root), f = el('div', 'fogli', '', d), r = el('div', 'giro', '', d), t0 = performance.now();
  const giu = el('button', 'btn', '‹', r), n = el('span', '', '', r), su = el('button', 'btn', '›', r), via = el('button', 'btn pri', 'Chiudi', r); giu.setAttribute('aria-label', 'Pagina precedente'); su.setAttribute('aria-label', 'Pagina seguente'); d.style.setProperty('--ink', b.c);
  const quadro = s => `<svg viewBox="0 0 300 180" role="img" aria-hidden="true">${s}</svg>`;
  const mostra = v => { f.innerHTML = ''; const p = b.pag[i - 1], q = el('div', `pag ${i ? '' : 'cop'} ${v > 0 ? 'av' : v < 0 ? 'ind' : ''}`, i ? `${quadro(p[1])}<p>${esc(p[0])}</p>` : `<h3>${esc(b.t)}</h3>${quadro(b.cop)}<small>${esc(b.di)}</small>`, f); q.scrollTop = 0; giu.disabled = !i; su.disabled = i === N - 1; n.textContent = i ? `${i} di ${N - 1}` : 'Copertina'; via.classList.toggle('pri', i === N - 1); };
  const vai = v => { if (i + v < 0 || i + v >= N) return; i += v; Audio.sfx('passo'); mostra(v); };
  const tasti = e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) vai(k); else if (e.key === 'Escape') fine(); else return; e.preventDefault(); e.stopPropagation(); };
  const fine = () => { if (performance.now() - t0 < 400) return; removeEventListener('keydown', tasti, true); d.remove(); ui.adv = null; res(); };
  giu.onclick = () => vai(-1); su.onclick = () => vai(1); via.onclick = fine; ui.adv = () => i < N - 1 ? vai(1) : fine(); addEventListener('keydown', tasti, true);
  f.onpointerdown = e => { x0 = [e.clientX, e.clientY]; }; f.onpointerup = e => { if (!x0) return; const a = e.clientX - x0[0], c = e.clientY - x0[1]; x0 = null; if (Math.abs(a) > 40 && Math.abs(a) > Math.abs(c)) vai(a < 0 ? 1 : -1); else if (Math.abs(a) < 9 && Math.abs(c) < 9) { const B = f.getBoundingClientRect(); vai(e.clientX < B.left + B.width * .3 ? -1 : 1); } }; f.onpointercancel = () => { x0 = null; };
  mostra(0);
});
