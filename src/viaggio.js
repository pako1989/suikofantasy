// La carta della valle: si tocca una tappa vicina, si vede quanto costa arrivarci, e si parte. La usa «Posta d'inverno» (story25.js).
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), pieni = (n, m, c) => `<span class="${c}">${'●'.repeat(Math.max(0, n))}<i>${'●'.repeat(Math.max(0, m - Math.max(0, n)))}</i></span>`;
// q: { giorno, giorni, luce, ore, caldo, max, qui, tappe: { id: { n, x, y, d, vista, fatta, casa } }, strade: [{ a, b, ore, freddo }], sfondo } → id della tappa scelta, oppure null
export function viaggio(q, C) {
  const vicine = Object.fromEntries(q.strade.filter(s => s.a === q.qui || s.b === q.qui).map(s => [s.a === q.qui ? s.b : s.a, s]));
  if (auto.on) return Promise.resolve(auto.viaggio ? auto.viaggio(q, vicine) : Object.keys(vicine)[0]);
  const g = C.W.g; return new Promise(res => {
    const T = q.tappe, segno = (id, t) => `<g class="tappa${id === q.qui ? ' qui' : ''}${vicine[id] ? ' via' : ''}" transform="translate(${t.x} ${t.y})"><circle r="11"/>${t.fatta ? '<path d="M-5 0l4 4 7-8" class="ok"/>' : t.lettera ? '<path d="M-6-4h12v8h-12zM-6-4l6 5 6-5" class="busta"/>' : t.casa ? '<path d="M-5 5v-5l5-5 5 5v5z" class="casa"/>' : ''}<text y="24">${esc(t.n)}</text></g>`;
    const d = el('div', '#viaggio', `<div class="win foglio"><header><b>Giorno ${q.giorno} di ${q.giorni}</b><span>Luce ${pieni(q.luce, q.ore, 'luce')}</span><span>Calore ${pieni(q.caldo, q.max, 'caldo')}</span></header><div class="carta"><svg viewBox="0 0 320 400" role="group" aria-label="Carta della valle">${q.sfondo || ''}${q.strade.map(s => { const a = T[s.a], b = T[s.b], v = s.a === q.qui || s.b === q.qui; return `<path class="strada${v ? ' via' : ''}" d="M${a.x} ${a.y}L${b.x} ${b.y}"/>${v ? `<g class="ore" transform="translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2})"><circle r="8"/><text y="4">${s.ore}</text></g>` : ''}`; }).join('')}${Object.entries(T).map(([id, t]) => segno(id, t)).join('')}</svg></div><p aria-live="polite">Tocca una tappa vicina. Il numero sulla strada dice quante ore di luce ci vogliono.</p><div class="mete"></div><div class="row"><button class="btn resta">Resta qui</button><button class="btn pri parti" disabled>Parti</button></div></div>`, ui.root);
    const $ = s => d.querySelector(s), p = $('p'), M = $('.mete'); let scelta = null;
    const chiudi = r => { Input.onOk = g.okFn; Input.onMenu = g.menuFn; d.remove(); res(r); };
    const mostra = id => { const s = vicine[id], t = T[id]; if (!s) return; scelta = id; Audio.sfx('ok'); $('.parti').disabled = false; for (const b of M.children) b.classList.toggle('on', b.dataset.id === id); d.querySelectorAll('.tappa').forEach((e, i) => e.classList.toggle('on', Object.keys(T)[i] === id));
      p.innerHTML = `<b>${esc(t.n)}</b>. ${esc(t.d)}<br>${s.ore} ${s.ore === 1 ? 'ora' : 'ore'} di luce, ${s.freddo} di calore.${s.ore > q.luce ? ' <em>Farà buio per strada: si dorme fuori.</em>' : ''}${s.freddo >= q.caldo ? ' <em>Arriverete gelati.</em>' : ''}`; };
    for (const id in vicine) { const b = el('button', 'btn', esc(T[id].n), M); b.dataset.id = id; b.onclick = () => mostra(id); }
    d.querySelectorAll('.tappa').forEach((e, i) => { const id = Object.keys(T)[i]; if (vicine[id]) e.onclick = () => mostra(id); });
    $('.resta').onclick = () => { Audio.sfx('ok'); chiudi(null); }; const parti = () => { if (scelta) { Audio.sfx('passo'); chiudi(scelta); } }; $('.parti').onclick = parti; Input.onOk = parti; Input.onMenu = () => chiudi(null);
  });
}
