// Il tavolo dei rompicapi, a schermo: l'elenco degli schemi con il proprio risultato migliore. Gli schemi stanno in data/tavolo.js. Nelle prove si giocano tutti in fila.
import { ui, el, auto, esc } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { specchi } from './specchi.js';
import { barche } from './barche.js';
import { stelle } from './stelle.js';
import { pesa } from './pesa.js';
import { orme } from './orme.js';
import { lanterna } from './lanterna.js';
import { bivi } from './bivi.js';
import { bugie } from './bugie.js';
import { manovra } from './manovra.js';
import { assaggio } from './assaggio.js';
import { spende } from './spende.js';
import { fardire } from './fardire.js';
import { mezza } from './mezza.js';
import { sportello } from './sportello.js';
import { insegui } from './insegui.js';
import { GIOCHI, SCHEMI, cisono, migliore, segna } from './data/tavolo.js';
// Dal risultato di ogni gioco al numero da ricordare (meno è meglio); undefined se non è riuscito, null se si smette
const CONTA = { orme: r => r.voto ? r.errori : undefined, lanterna: r => r.arenate.length, bivi: r => r.incontro || r.paese.length ? undefined : r.girati.length, bugie: r => r.voto ? 2 - r.voto : undefined, manovra: r => r.v === 2 ? r.mosse : undefined, assaggio: r => r.v === 2 ? r.prove : undefined, spende: r => r.v === 2 ? r.spese : undefined, fardire: r => r.v === 2 ? r.passi.length : undefined, mezza: r => r.prove, sportello: r => r.errori ? undefined : r.chieste, insegui: r => r.errori > 2 ? undefined : r.errori };
let dopo = ''; // che cosa hanno capito gli altri, in «Poche parole»
export const gioca = async s => { if (s.g === 'pesa') return pesa(...s.q); const r = await { specchi, barche, stelle, orme, lanterna, bivi, bugie, manovra, assaggio, spende, fardire, mezza, sportello, insegui }[s.g](CONTA[s.g] ? { ...s.q, smetti: 1 } : s.q); dopo = s.g === 'spende' && r ? r.senso?.r || s.q.no : ''; return r && CONTA[s.g] ? CONTA[s.g](r) : r; };
export async function tavolo() {
  if (auto.on) { for (const s of cisono()) { auto.log?.('', s.nota); const n = await gioca(s); if (n !== null && n !== undefined) segna(s, n); } return; }
  let su = 0, aperto = '';
  for (;;) {
    const s = await new Promise(res => {
      const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#tavolo win', '<h3>Il tavolo dei rompicapi</h3>', ui.root), via = r => { su = L.scrollTop; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(r); }, L = el('div', 'fogli', '', d), C = cisono(); el('p', 'v', `Fatti: ${C.filter(q => migliore(q) !== undefined).length} su ${C.length}`, L);
      for (const [k, [nome, conto]] of Object.entries(GIOCHI)) {
        const Q = C.filter(q => q.g === k); if (!Q.length) continue; const fatti = Q.filter(q => migliore(q) !== undefined).length, G = el('details', fatti === Q.length ? 'tutti' : '', `<summary><b>${nome}</b><small>${fatti} su ${Q.length}</small></summary>`, L); aperto ||= fatti < Q.length ? k : ''; G.open = k === aperto; for (const q of Q) { const m = migliore(q), b = el('button', 'btn' + (m === undefined ? '' : ' fatto'), `<b>${esc(Array.isArray(q.q) ? q.q[1] : q.q.titolo)}</b><small>${m === undefined ? esc(q.nota) : m <= q.top ? 'Meglio di così non si può' : `Il tuo migliore: ${m} ${conto}. Si può fare in ${q.top}`}</small>`, G); b.onclick = () => { Audio.sfx('ok'); aperto = k; via(q); }; }
      }
      if (C.length < SCHEMI.length) el('p', 'v', 'C\'è ancora posto sul tavolo: qualcuno ne porterà altri.', L); const c = el('button', 'btn k', 'Chiudi', d); c.onclick = () => { Audio.sfx('ok'); via(null); }; Input.onMenu = () => via(null); Input.onOk = () => {}; L.scrollTop = su;
    });
    if (!s) return; const n = await gioca(s); const meglio = n !== null && n !== undefined && segna(s, n) && n <= s.top; if (dopo) ui.toast(dopo); else if (n === undefined) ui.toast('Non è riuscito. Il foglio resta sul tavolo'); else if (meglio) ui.toast('Meglio di così non si può');
  }
}
