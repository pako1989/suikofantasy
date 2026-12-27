// Il pubblico di una recita: tre gusti diversi, da 0 a PIENO, sempre in vista mentre si è in scena. Lo usa «La regina ha tre battute» (story26.js).
import { ui, el, auto } from './ui.js';
import { Audio } from './audio.js';
export const GUSTI = { l: ['Loggione', 'Ride, urla, vuole che succeda qualcosa'], p: ['Platea', 'Vuole belle frasi, e un po\' di lacrime'], d: ['Il Duca', 'Non si sa. Ma ascolta ogni parola'] };
export const PIENO = 16;
let d = null;
const segni = q => { for (const e of d.children) e.querySelector('i').style.setProperty('--v', q[e.dataset.k] / PIENO); };
export const mostra = q => { if (auto.on) return; if (!d?.isConnected) d = el('div', '#platea', Object.entries(GUSTI).map(([k, g]) => `<div data-k="${k}"><b>${g[0]}</b><i></i></div>`).join(''), ui.root), d.classList.add('win'); segni(q); };
export const nascondi = () => { d?.remove(); d = null; };
// v: quanto cambia ogni gusto. Aggiorna q e fa sentire la sala
export function reagisce(q, v) {
  let n = 0; for (const k in GUSTI) { const x = v[k] || 0; q[k] = Math.max(0, Math.min(PIENO, q[k] + x)); n += x; } if (auto.on) return n;
  mostra(q); for (const e of d.children) { const x = v[e.dataset.k] || 0; e.className = x > 0 ? 'su' : x < 0 ? 'giu' : ''; } setTimeout(() => { if (d) for (const e of d.children) e.className = ''; }, 1500); Audio.sfx(n >= 2 ? 'buff' : n < 0 ? 'no' : 'ok'); return n;
}
