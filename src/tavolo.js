// Il tavolo dei rompicapi, a schermo: l'elenco degli schemi con il proprio risultato migliore. Gli schemi stanno in data/tavolo.js. Nelle prove si giocano tutti in fila.
import { ui, el, auto, esc } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { specchi } from './specchi.js';
import { barche } from './barche.js';
import { stelle } from './stelle.js';
import { pesa } from './pesa.js';
import { GIOCHI, SCHEMI, cisono, migliore, segna } from './data/tavolo.js';
export const gioca = s => s.g === 'pesa' ? pesa(...s.q) : { specchi, barche, stelle }[s.g](s.q);
export async function tavolo() {
  if (auto.on) { for (const s of cisono()) { auto.log?.('', s.nota); const n = await gioca(s); if (n !== null) segna(s, n); } return; }
  let su = 0;
  for (;;) {
    const s = await new Promise(res => {
      const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#tavolo win', '<h3>Il tavolo dei rompicapi</h3>', ui.root), via = r => { su = L.scrollTop; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(r); }, L = el('div', 'fogli', '', d), C = cisono();
      for (const [k, [nome, conto]] of Object.entries(GIOCHI)) {
        el('h4', '', nome, L); for (const q of C.filter(q => q.g === k)) { const m = migliore(q), b = el('button', 'btn' + (m === undefined ? '' : ' fatto'), `<b>${esc(Array.isArray(q.q) ? q.q[1] : q.q.titolo)}</b><small>${m === undefined ? esc(q.nota) : m <= q.top ? 'Meglio di così non si può' : `Il tuo migliore: ${m} ${conto}. Si può fare in ${q.top}`}</small>`, L); b.onclick = () => { Audio.sfx('ok'); via(q); }; }
      }
      if (C.length < SCHEMI.length) el('p', 'v', 'C\'è ancora posto sul tavolo: qualcuno ne porterà altri.', L); const c = el('button', 'btn k', 'Chiudi', d); c.onclick = () => { Audio.sfx('ok'); via(null); }; Input.onMenu = () => via(null); Input.onOk = () => {}; L.scrollTop = su;
    });
    if (!s) return; const n = await gioca(s); if (n !== null && n !== undefined && segna(s, n) && n <= s.top) ui.toast('Meglio di così non si può');
  }
}
