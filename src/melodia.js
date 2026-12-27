// L'ascolto: si sente una frase fischiata e si ripete, un tasto per nota. Si può giocare anche senza audio: i tasti si accendono.
// Non si perde mai: dopo un errore si riascolta, dal secondo in poi si accende la nota giusta. Restituisce quanti errori, oppure null se si smette.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const NOTE = [523.25, 587.33, 659.25, 783.99, 880]; // do re mi sol la
const CADENZA = 520;
export function melodia(frase, nome, { memoria } = {}) {
  if (auto.on) return Promise.resolve(auto.melodia ? auto.melodia(frase, nome) : 0);
  return new Promise(res => {
    const d = el('div', '#melodia win', `<b>${nome}</b><div class="fatte">${frase.map(() => '<i></i>').join('')}</div><p aria-live="polite"></p><div class="tasti">${NOTE.map((_, i) => `<button class="n${i}" aria-label="Nota ${i + 1}">${i + 1}</button>`).join('')}</div><div class="row"><button class="btn ri">Riascolta</button><button class="btn via">Smetti</button></div>`, ui.root);
    const B = [...d.querySelectorAll('.tasti button')], P = [...d.querySelectorAll('.fatte i')], p = d.querySelector('p'); let k = 0, errori = 0, qui = 0, fine = false, giro = 0, t;
    const accendi = i => { const b = B[i]; b.classList.remove('su'); void b.offsetWidth; b.classList.add('su'); Audio.nota(NOTE[i]); }, segna = () => P.forEach((q, i) => q.classList.toggle('su', i < k));
    const chiudi = r => { if (fine) return; fine = true; Audio.piano(0); clearTimeout(t); removeEventListener('keydown', tasto, true); Input.onOk = okPrima; Input.onMenu = menuPrima; d.remove(); res(r); };
    const tocca = () => { giro++; d.dataset.fase = 'tocca'; p.textContent = k ? 'Avanti.' : 'Ora ripetila.'; if (qui > 1) B[frase[k]].classList.add('aiuto'); };
    const ascolta = () => { const me = ++giro; clearTimeout(t); k = 0; segna(); B.forEach(b => b.classList.remove('aiuto', 'su')); d.dataset.fase = 'ascolta'; p.textContent = 'Ascolta…'; let i = 0; const passo = () => { if (fine || me !== giro) return; if (!d.isConnected) return chiudi(null); if (i === frase.length) return tocca(); accendi(frase[i++]); t = setTimeout(passo, CADENZA); }; t = setTimeout(passo, 600); };
    const suona = i => {
      if (fine || d.dataset.fase !== 'tocca') return; B.forEach(b => b.classList.remove('aiuto')); accendi(i);
      if (i !== frase[k]) { errori++; qui++; d.dataset.fase = 'no'; p.textContent = 'Non era così.'; t = setTimeout(memoria && qui < 2 ? () => { k = 0; segna(); tocca(); } : ascolta, 800); return; }
      k++; segna(); if (k === frase.length) { d.dataset.fase = 'si'; p.textContent = 'Era così.'; t = setTimeout(() => chiudi(errori), 900); return; } if (qui > 1) B[frase[k]].classList.add('aiuto'); p.textContent = '';
    };
    const tasto = e => { const n = /^(?:Digit|Numpad)([1-5])$/.exec(e.code); if (n && !e.repeat) { e.preventDefault(); suona(n[1] - 1); } }, okPrima = Input.onOk, menuPrima = Input.onMenu;
    // pointerdown e non click: la nota parte quando si tocca. Il click resta per chi usa Invio
    B.forEach((b, i) => { let ora = 0; b.onpointerdown = e => { e.preventDefault(); ora = performance.now(); suona(i); }; b.onclick = () => { if (performance.now() - ora > 700) suona(i); }; });
    d.querySelector('.ri').onclick = () => { if (d.dataset.fase === 'tocca') ascolta(); }; d.querySelector('.via').onclick = () => chiudi(null); Input.onOk = () => {}; Input.onMenu = () => chiudi(null); addEventListener('keydown', tasto, true);
    Audio.piano(1); memoria ? tocca() : ascolta(); if (memoria) p.textContent = 'A memoria. Se serve, si riascolta.';
  });
}
