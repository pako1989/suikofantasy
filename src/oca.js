// Il tabellone dell'oca: i dadi non si tirano, sono già usciti. Si sceglie in che ordine spenderli, e bisogna fermarsi esattamente sulla casella d'arrivo. Lo usa «Il Gioco dell'Oca del Conte» (story68.js).
// q: { titolo, dice, da, a: caselle di partenza e d'arrivo, dadi: [1-6], cas: { casella: ['oca'] | ['ponte', dove] | ['buca', dove] | ['sosta'] }, fatto }
//   oca: si rifà lo stesso numero · ponte e buca: si va a un'altra casella, e lì ci si ferma · sosta: si perde il dado più basso che resta. Se il numero è di troppo, si arriva e si torna indietro di quello che avanza.
// → { v: 0-2, errori }: 2 al primo tentativo, 1 con uno o due di più, 0 oltre; si arriva sempre in fondo. Nelle prove decide auto.oca(q), che restituisce quanti errori.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const voto = n => n ? n < 3 ? 1 : 0 : 2;
// Una mossa: s = { p: casella, d: dadi rimasti }, i quale dado. Restituisce le tappe, una per ogni spostamento, e lo stato dopo
export function mossa(q, s, i) {
  const n = s.d[i], d = s.d.filter((_, k) => k !== i), T = []; let p = s.p;
  for (let k = 0; k < 6; k++) {
    let v = p + n; const troppo = v > q.a; if (troppo) v = q.a - (v - q.a); p = v; const c = p === q.a ? null : q.cas[p]; T.push({ p, k: troppo ? 'torna' : 'passo' }); if (!c) break;
    if (c[0] === 'oca') { T.push({ p, k: 'oca' }); continue; }
    if (c[0] === 'sosta') { if (d.length) { const m = Math.min(...d); d.splice(d.indexOf(m), 1); T.push({ p, k: 'sosta', perso: m }); } break; }
    p = c[1]; T.push({ p, k: c[0] }); break;
  }
  return { p, d, T };
}
// Tutti i modi diversi di arrivare: ognuno è la fila dei numeri spesi
export function soluzioni(q) {
  const S = new Set(), va = (s, f) => { if (s.p === q.a) return S.add(f.join('')); s.d.forEach((n, i) => { if (s.d.indexOf(n) === i) { const r = mossa(q, s, i); va(r, [...f, n]); } }); };
  va({ p: q.da, d: q.dadi }, []); return [...S];
}
const PUNTI = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const dado = n => `<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="8" fill="#f2ead8" stroke="#a8905a"/>${PUNTI[n].map(([x, y]) => `<circle cx="${20 + x * 9.5}" cy="${20 + y * 9.5}" r="3.6" fill="#8a2f3a"/>`).join('')}</svg>`;
const SEGNI = {
  oca: '<path d="M7 25q-2-8 6-8 6 0 8-9 1-4 4-4t3 4l3 2-3 1q0 7-3 12-3 5-9 5-7 0-9-3Z" fill="#f6f4ee"/><circle cx="25" cy="7" r="1" fill="#222"/>',
  ponte: '<path d="M4 24q12-16 24 0M4 24v3M28 24v3M10 19v8M16 16v11M22 19v8" fill="none" stroke="#e8c477" stroke-width="2.200"/>',
  buca: '<ellipse cx="16" cy="19" rx="11" ry="7" fill="#17131f" stroke="#7a6a9a" stroke-width="2"/>',
  sosta: '<path d="M9 5v22M9 17h14v10M23 17" fill="none" stroke="#c89a6a" stroke-width="3" stroke-linecap="round"/>',
};
const DICE = { oca: () => 'Un\'oca: si rifà lo stesso numero.', torna: () => 'Di troppo: si torna indietro.', ponte: p => `Il ponte porta alla ${p}.`, buca: p => `Una buca: si torna alla ${p}.`, sosta: (p, n) => `Fermi un giro: il ${n} è perso.` };
const LEGGI = { oca: 'rifà il numero', ponte: 'porta avanti', buca: 'porta indietro', sosta: 'perde il dado più basso' };
export function oca(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, q.fatto].join('\n')); const n = auto.oca ? auto.oca(q) : 0; return Promise.resolve({ v: voto(n), errori: n }); }
  return new Promise(res => {
    let s = { p: q.da, d: [...q.dadi] }, errori = 0, fermo = false, fine = false; const okP = Input.onOk, menuP = Input.onMenu, N = [];
    for (let n = q.da; n <= q.a; n++) N.push(n);
    const R = []; for (let i = 0; i < N.length; i += 5) R.push(i / 5 % 2 ? N.slice(i, i + 5).reverse() : N.slice(i, i + 5)); if (R.length % 2 === 0) { const u = R.at(-1); while (u.length < 5) u.unshift(0); }
    const usa = [...new Set(Object.entries(q.cas).filter(([n]) => +n > q.da && +n < q.a).map(([, c]) => c[0]))];
    const d = el('div', '#tavoloca win', `<b class="tit">${q.titolo}</b><p class="dice" aria-live="polite">${q.dice}</p><div class="cas">${R.flat().map(n => n ? `<div data-n="${n}" class="${q.cas[n]?.[0] || ''}${n === q.a ? ' meta' : ''}">${q.cas[n] ? `<svg viewBox="0 0 32 32" aria-hidden="true">${SEGNI[q.cas[n][0]]}</svg>` : ''}<span>${n}${q.cas[n]?.[1] ? `<em>${q.cas[n][0] === 'ponte' ? '→' : '←'}${q.cas[n][1]}</em>` : ''}</span></div>` : '<div class="vuota"></div>').join('')}</div><p class="leggi">${usa.map(k => `<span><svg viewBox="0 0 32 32" aria-hidden="true">${SEGNI[k]}</svg>${LEGGI[k]}</span>`).join('')}</p><div class="dadi"></div><button class="btn k daccapo">Ricomincia</button>`, ui.root);
    const $ = x => d.querySelector(x), segna = () => { d.querySelectorAll('.qui').forEach(e => e.classList.remove('qui')); $(`[data-n="${s.p}"]`).classList.add('qui'); }, w = ms => new Promise(r => setTimeout(r, ms));
    const disegna = () => { segna(); $('.dadi').innerHTML = s.d.map((n, i) => `<button data-i="${i}" aria-label="Avanti di ${n}">${dado(n)}</button>`).join(''); d.querySelectorAll('.dadi button').forEach(b => { b.onclick = () => spendi(+b.dataset.i); }); $('.daccapo').disabled = !fine && s.d.length === q.dadi.length; };
    const spendi = async i => {
      if (fermo || fine) return; fermo = true; Audio.sfx('knock'); const da = s.p, r = mossa(q, s, i); d.querySelectorAll('.dadi button')[i].classList.add('speso'); let p = da, detto = '';
      for (const t of r.T) { if (DICE[t.k]) { detto += (detto && ' ') + DICE[t.k](t.p, t.perso); $('.dice').textContent = detto; Audio.sfx(t.k === 'buca' || t.k === 'sosta' || t.k === 'torna' ? 'no' : 'ok'); await w(420); } const v = t.k === 'torna' ? [q.a, t.p] : [t.p]; for (const z of v) { const salta = t.k === 'ponte' || t.k === 'buca'; while (p !== z) { p = salta ? z : p + Math.sign(z - p); s = { p, d: s.d }; segna(); Audio.sfx('passo'); await w(110); } } }
      s = { p: r.p, d: r.d }; if (!detto) $('.dice').textContent = s.p === q.a ? '' : `Casella ${s.p}. Alla ${q.a} ne mancano ${q.a - s.p}.`; fermo = false; disegna();
      if (s.p === q.a) { fine = true; Audio.sfx('crit'); d.classList.add('fatta'); $('.dice').textContent = q.fatto; $('.dadi').innerHTML = ''; const b = $('.daccapo'); b.disabled = false; b.textContent = 'Continua'; }
      else if (!s.d.length) $('.dice').textContent = `${detto} I dadi sono finiti alla ${s.p}. Si torna alla ${q.da}.`.trim();
    };
    $('.daccapo').onclick = () => { if (fermo) return; if (fine) { Input.onOk = okP; Input.onMenu = menuP; d.remove(); return res({ v: voto(errori), errori }); } errori++; Audio.sfx('time'); s = { p: q.da, d: [...q.dadi] }; $('.dice').textContent = q.dice; disegna(); };
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; disegna();
  });
}
