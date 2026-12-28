// Far dire una cosa a qualcuno senza dirla. La usa «A primavera» (story48.js).
// q: { titolo, dice, chi: 'look di chi parla', meta: 'che cosa deve dire', pazienza, da: ['argomenti all\'inizio'], quasi: ['argomenti a cui basta arrivare'], sa: ['che cosa si è notato'], v: { id: { n: 'come si nomina', r: [{ dopo: 'argomento di prima', t: 'risposta', apre: ['argomenti nuovi'], fine: 1 }] } } }
//   Vale la prima risposta il cui «dopo» è l'argomento appena toccato, altrimenti quella senza «dopo». Ogni domanda costa un po' di pazienza.
// → { v: 0-2, passi: [id] }: 2 l'ha detto, 1 ci è arrivato vicino, 0 no (anche se lo si dice al posto suo). soluzione(q) dà la via più corta. Nelle prove decide auto.fardire(q), che restituisce la fila degli argomenti.
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { portraitURL as ritratto } from './art/portraits.js';
export const risposta = (q, id, prima) => { const R = q.v[id].r; return R.find(r => r.dopo && [].concat(r.dopo).includes(prima)) || R.find(r => !r.dopo); };
export function soluzione(q) {
  const k = s => s[0] + '|' + [...s[1]].sort().join(), L = [['', new Set(q.da), []]], visti = new Set([k(L[0])]);
  for (const [u, A, P] of L) { if (P.length > 16) break; for (const id of A) { const r = risposta(q, id, u); if (r.fine) return [...P, id]; const B = new Set([...A, ...(r.apre || [])]), n = [id, B, [...P, id]], c = k(n); if (!visti.has(c)) { visti.add(c); L.push(n); } } }
  return null;
}
export function gioca(q, passi) { let u = '', A = new Set(q.da), n = 0; for (const id of passi) { if (!A.has(id) || n >= q.pazienza) break; n++; const r = risposta(q, id, u); if (r.fine) return { v: 2, passi: passi.slice(0, n) }; for (const a of r.apre || []) A.add(a); u = id; } return { v: q.quasi.every(a => A.has(a)) ? 1 : 0, passi: passi.slice(0, n) }; }
const bello = t => t.replace(/\*(.+?)\*/g, '<b>$1</b>');
export function fardire(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, q.meta, ...q.sa, ...Object.values(q.v).flatMap(v => [v.n, ...v.r.map(r => r.t)])].join('\n')); return Promise.resolve(gioca(q, auto.fardire ? auto.fardire(q) : soluzione(q))); }
  return new Promise(res => {
    const fatti = [], aperti = [...q.da], usati = new Set(); let prima = '', dice = q.dice, fine = 0, vago = false; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#fardire win', `<div class="sin"><b>${q.titolo}</b><div class="meta">Deve dire: <strong>${q.meta}</strong><small>La risposta può cambiare secondo che cosa hai nominato subito prima.</small></div><div class="chi"><img alt="" src="${ritratto(q.chi, 'n')}"><div class="bocca" aria-live="polite"></div></div><div class="paz"></div></div><div class="des"><div class="temi"></div><details class="sa"><summary>Che cosa hai notato</summary><ul>${q.sa.map(t => `<li>${t}</li>`).join('') || '<li>Niente. Non ti sei guardato intorno.</li>'}</ul></details><div class="fondo"><button class="btn tu">Dillo tu</button><button class="btn k ok" hidden>Continua</button></div></div>`, ui.root), $ = s => d.querySelector(s);
    const chiudi = v => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(v); };
    const disegna = () => {
      const resta = q.pazienza - fatti.length; $('.bocca').innerHTML = (prima ? `<small>${q.v[prima].n}</small>` : '') + bello(dice); $('.paz').innerHTML = `<span>Pazienza</span>${Array.from({ length: q.pazienza }, (_, i) => `<i class="${i < resta ? 'si' : ''}"></i>`).join('')}`; $('.paz').setAttribute('aria-label', `Pazienza rimasta: ${resta} su ${q.pazienza}`);
      $('.temi').replaceChildren(...aperti.map(id => { const b = el('button', 'tema' + (usati.has(id) ? ' usato' : '') + (id === prima ? ' ora' : ''), q.v[id].n); b.dataset.k = id; b.disabled = !!fine; b.onclick = () => chiedi(id); return b; }));
      $('.ok').hidden = !fine; $('.tu').hidden = !!fine || !!q.smetti; $('.tu').textContent = vago ? 'Sicuro? Lo dici tu' : 'Dillo tu';
    };
    const chiedi = id => {
      if (fine) return; vago = false; const r = risposta(q, id, prima); fatti.push(id); usati.add(id); dice = r.t; for (const a of r.apre || []) if (!aperti.includes(a)) aperti.push(a); prima = id;
      if (r.fine) { fine = 2; Audio.sfx('bell'); d.classList.add('fatto'); } else if (fatti.length >= q.pazienza) { fine = 1; dice += `<em>${q.basta}</em>`; Audio.sfx('time'); } else Audio.sfx(r.apre?.length ? 'ok' : 'passo'); disegna();
    };
    $('.tu').onclick = () => { if (!vago) { vago = true; disegna(); return; } Audio.sfx('no'); chiudi({ v: 0, passi: fatti, detto: 1 }); }; $('.ok').onclick = () => chiudi(gioca(q, fatti));
    smetti($('.fondo'), q, () => chiudi(null)); Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; disegna();
  });
}
