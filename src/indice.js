// Le pagine lunghe del menu: in cima, un pulsante per ogni parte. Ogni parte si segna con data-sez (il nome breve); l'indice compare solo se la pagina è lunga davvero.
// Prova: test/comodo.cjs.
import { el } from './ui.js';
import { Audio } from './audio.js';
export const LUNGA = 2; // schermate
export function indice(main, dopo) {
  const P = [...main.querySelectorAll('[data-sez]')]; if (P.length < 3 || main.scrollHeight < main.clientHeight * LUNGA) return null;
  const r = el('div', 'full visi salti', '', main); r.setAttribute('aria-label', 'Parti della pagina'); if (dopo) dopo.after(r); else main.prepend(r);
  for (const p of P) { const b = el('button', 'btn', p.dataset.sez, r); b.onclick = () => { Audio.sfx('ok'); p.scrollIntoView({ block: 'start', behavior: 'smooth' }); }; } return r;
}
