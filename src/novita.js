// La schermata «Novità» del titolo: che cosa è cambiato in ogni versione, con un segno su quello che non si è ancora letto (`opts.letta`: l'ultima versione vista).
import { NOVITA } from './data/novita.js';
import { VERSION } from './version.js';
import { opts, saveOpts } from './state.js';
import { el } from './ui.js';
import { Audio } from './audio.js';
const num = v => v.split('.').map(Number), dopo = (a, b) => { const A = num(a), B = num(b); for (let i = 0; i < 3; i++) if (A[i] !== B[i]) return A[i] > B[i]; return false; };
// Chi giocava già prima che questa pagina esistesse trova segnata solo la più recente
const nuova = v => dopo(v, opts.letta || (NOVITA[1]?.v ?? '0'));
export const daLeggere = () => NOVITA.filter(n => nuova(n.v)).length;
// Chi apre il gioco per la prima volta non ha niente di nuovo da scoprire: lo decide il titolo
export const tuttoLetto = () => { if (opts.letta !== VERSION) { opts.letta = VERSION; saveOpts(); } };
const TIPI = [['Tutte', ''], ['Storie', 'storie'], ['Gioco', 'gioco'], ['Aspetto', 'aspetto']], NOME = { storie: 'Storie', gioco: 'Gioco', aspetto: 'Aspetto' };
export function novitaVersioni(main) {
  const nuove = new Set(NOVITA.filter(n => nuova(n.v)).map(n => n.v)); tuttoLetto();
  el('p', 'full nota', `Che cosa è cambiato, versione per versione, senza anticipazioni sulla trama. Stai giocando alla <b>${VERSION}</b>.`, main);
  const s = el('div', 'schede full', '', main), box = el('div', 'full novita', '', main);
  const mostra = k => { box.innerHTML = ''; NOVITA.filter(n => !k || n.k.includes(k)).forEach((n, i) => { const d = el('details', 'win' + (nuove.has(n.v) ? ' nuova' : ''), `<summary><span class="v">${n.da ? `${n.da} – ${n.v}` : n.v}</span><b>${n.t}</b>${nuove.has(n.v) ? '<sup>nuovo</sup>' : ''}</summary><small>${n.g} · ${n.k.map(q => NOME[q]).join(', ')}</small><ul>${n.L.map(r => `<li>${r}</li>`).join('')}</ul>`, box); d.open = nuove.has(n.v) || i < 3; }); };
  const T = TIPI.map(([n, k]) => { const b = el('button', k ? '' : 'on', n, s); b.setAttribute('aria-pressed', !k); b.onclick = () => { Audio.sfx('ok'); T.forEach(q => { q.classList.toggle('on', q === b); q.setAttribute('aria-pressed', q === b); }); mostra(k); }; return b; }); mostra('');
}
