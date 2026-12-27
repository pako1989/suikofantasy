// Il disegno che perde i pezzi: si guarda bene, si sbattono le palpebre, e una cosa non c'è più. Poi si dice quale.
// Non si perde: si sbaglia e si riprova, e dopo due errori arriva un aiuto. Restituisce quanti errori, oppure null se si smette.
// svg(dopo) dà il disegno prima e dopo; opz[0] è la risposta giusta, no[i] la risposta a chi sceglie quella sbagliata; qui [x, y, r] il punto che si accende come aiuto.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export function manca({ titolo, svg, domanda = 'Che cosa manca?', opz, no, si, qui, aiuto }) {
  if (auto.on) { auto.log?.('', [titolo, domanda, ...opz, ...no.filter(Boolean), si, aiuto || ''].join('\n')); return Promise.resolve(auto.disegno ? auto.disegno(titolo) : 0); }
  return new Promise(res => {
    const d = el('div', '#disegno win', `<b>${titolo}</b><div class="foglio"><svg viewBox="0 0 300 220" aria-hidden="true"></svg><i></i></div><p aria-live="polite">Guarda bene. Con calma.</p><div class="opz"></div><div class="row"><button class="btn pri chiudi">Sbatti le palpebre</button><button class="btn via">Smetti</button></div>`, ui.root);
    const q = s => d.querySelector(s), p = q('p'); let errori = 0, fase = 'guarda', fine = false, t; d.dataset.fase = fase;
    const metti = dopo => { q('svg').innerHTML = `<defs><filter id="cera" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs><g filter="url(#cera)">${svg(dopo)}</g>`; };
    const okPrima = Input.onOk, menuPrima = Input.onMenu, chiudi = r => { if (fine) return; fine = true; clearTimeout(t); Input.onOk = okPrima; Input.onMenu = menuPrima; d.remove(); res(r); };
    const vai = f => { fase = d.dataset.fase = f; };
    q('.chiudi').onclick = () => { if (fase !== 'guarda') return; vai('buio'); Audio.sfx('time'); t = setTimeout(() => {
      metti(1); vai('chiede'); p.textContent = domanda; q('.chiudi').remove(); const o = opz.map((s, i) => [s, i]); for (let i = o.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
      for (const [s, i] of o) { const b = el('button', 'btn', s, q('.opz')); b.dataset.i = i; b.onclick = () => { if (fase !== 'chiede') return; if (!i) { vai('si'); b.classList.add('si'); Audio.sfx('chest'); p.textContent = si; metti(0); t = setTimeout(() => chiudi(errori), 1600); return; } errori++; b.disabled = true; Audio.sfx('no'); p.textContent = errori > 1 && aiuto ? aiuto : no[i]; if (errori > 1 && qui) { const [x, y, r] = qui; q('svg').insertAdjacentHTML('beforeend', `<circle class="qui" cx="${x}" cy="${y}" r="${r}"/>`); } }; }
    }, 650); };
    q('.via').onclick = () => { if (fase !== 'si') chiudi(null); }; Input.onOk = () => {}; Input.onMenu = () => { if (fase !== 'si') chiudi(null); }; metti(0);
  });
}
