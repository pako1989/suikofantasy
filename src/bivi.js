// I bivi: due colonne in marcia, e i cartelli da girare perché non si incontrino. Lo usa «Guado Secco» (story40.js).
// q: { titolo, dice, max, nodi: { id: { x, y, n?, t? } }, vie: { id: [id...] }, gira: [id], a: { da, n }, b: { da, n }, passi, male: [id], fatto? }
//   nodi: posti sulla carta (x 0-10, y 0-7; n il nome; t 'paese' o 'guado'); vie: dove porta ogni posto, la prima è quella segnata adesso; gira: i cartelli che si possono girare (hanno due vie)
//   le due colonne fanno un tratto per volta, insieme. male: posti dove non devono passare. Chi arriva in fondo si ferma.
// → { girati: [id], incontro: id o null, paese: [id], fine: { a, b } }. Non c'è sconfitta: si parte quando si vuole, e che cosa succede lo racconta la storia. Nelle prove decide auto.bivi(q).
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export function marcia(q, girati = []) {
  const va = k => { const v = q.vie[k]; return v?.length ? v[girati.includes(k) ? 1 : 0] : k; }, A = [q.a.da], B = [q.b.da]; let incontro = null;
  for (let i = 0; i < q.passi && !incontro; i++) { const a = va(A[i]), b = va(B[i]); A.push(a); B.push(b); if (a === b) incontro = a; else if (a === B[i] && b === A[i] && a !== b) incontro = a; }
  return { girati: [...girati], incontro, paese: [...new Set([...A, ...B])].filter(k => (q.male || []).includes(k)), fine: { a: A.at(-1), b: B.at(-1) }, A, B };
}
const scelte = (L, n) => n < 0 ? [] : L.length ? [...scelte(L.slice(1), n), ...scelte(L.slice(1), n - 1).map(r => [L[0], ...r])] : [[]];
// Tutte le soluzioni pulite (nessun incontro, nessun paese), dalle più corte
export const soluzioni = q => scelte(q.gira, q.max).filter(g => { const m = marcia(q, g); return !m.incontro && !m.paese.length; }).sort((a, b) => a.length - b.length);
export function bivi(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, q.a.n, q.b.n, ...Object.values(q.nodi).map(n => n.n || '')].join('\n')); return Promise.resolve(marcia(q, auto.bivi ? auto.bivi(q) : soluzioni(q)[0] || [])); }
  return new Promise(res => {
    let g = [], fine = false; const okP = Input.onOk, menuP = Input.onMenu, X = n => 24 + n.x * 31, Y = n => 24 + n.y * 29, N = q.nodi, calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const d = el('div', '#bivi win', `<b>${q.titolo}</b><p>${q.dice}</p><div class="carta"></div><div class="stato" aria-live="polite"></div><div class="giu"><button class="btn k prova">Segui col dito</button><button class="btn k via">Consegna la carta</button></div>`, ui.root), $ = s => d.querySelector(s);
    const freccia = (a, b, c) => { const [x0, y0, x1, y1] = [X(a), Y(a), X(b), Y(b)], l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l; return `<path class="${c}" d="M${x0 + ux * 11} ${y0 + uy * 11}L${x1 - ux * 13} ${y1 - uy * 13}"/>${c === 'no' ? '' : `<path class="${c} punta" d="M${x1 - ux * 11} ${y1 - uy * 11}l${-ux * 9 - uy * 5} ${-uy * 9 + ux * 5}l${uy * 10} ${-ux * 10}z"/>`}`; };
    const disegna = (seg = {}) => {
      const V = Object.entries(q.vie).flatMap(([k, L]) => L.map((j, i) => freccia(N[k], N[j], L.length < 2 || i === +g.includes(k) ? 'si' : 'no')));
      const P = Object.entries(N).map(([k, n]) => { const gi = q.gira.includes(k); return `<g class="nodo ${n.t || ''} ${gi ? 'gira' : ''} ${g.includes(k) ? 'su' : ''}" ${gi ? `data-k="${k}" role="button" tabindex="0" aria-label="Cartello ${n.n || ''}, ${g.includes(k) ? 'girato' : 'com\'era'}"` : ''}><circle cx="${X(n)}" cy="${Y(n)}" r="${gi ? 21 : 0}" class="tocca"/><circle cx="${X(n)}" cy="${Y(n)}" r="${n.t ? 9 : gi ? 8 : 5}"/>${n.n ? `<text x="${X(n)}" y="${Y(n) + (n.t === 'paese' ? -27 : n.su ? -14 : 22)}">${n.n}</text>` : ''}</g>`; });
      const C = [['a', q.a], ['b', q.b]].map(([k, c]) => { const n = N[seg[k] || c.da]; return `<g class="col ${k}" transform="translate(${X(n)} ${Y(n) - 4})"><path d="M0 0V-20"/><path d="M0 -20l16 5l-16 6z" class="b"/></g>`; });
      $('.carta').innerHTML = `<svg viewBox="0 0 358 252" role="group" aria-label="La carta">${V.filter(v => v.includes('"no"')).join('')}${V.filter(v => !v.includes('"no"')).join('')}${P.join('')}${C.join('')}</svg>`;
      for (const e of d.querySelectorAll('.nodo.gira')) { const f = () => gira(e.dataset.k); e.onclick = f; e.onkeydown = v => { if (v.code === 'Enter' || v.code === 'Space') { v.preventDefault(); v.stopPropagation(); f(); } }; }
      $('.stato').innerHTML = $('.stato').dataset.t || `Cartelli girati: <b>${g.length}</b> su ${q.max}`;
    };
    const gira = k => { if (fine || occupa) return; delete $('.stato').dataset.t; if (g.includes(k)) g = g.filter(j => j !== k); else if (g.length >= q.max) { Audio.sfx('no'); $('.stato').dataset.t = 'Di più se ne accorgono. Rimettine a posto uno.'; } else g = [...g, k]; Audio.sfx('passo'); disegna(); };
    let occupa = 0; const w = ms => new Promise(r => setTimeout(r, calma ? ms / 3 : ms));
    const segui = async () => { const m = marcia(q, g); occupa = 1; for (let i = 0; i < m.A.length; i++) { $('.stato').dataset.t = i ? `Tratto ${i}` : 'In marcia'; disegna({ a: m.A[i], b: m.B[i] }); Audio.sfx('passo'); await w(420); } $('.stato').dataset.t = m.incontro ? 'Qui si incontrano.' : m.paese.length ? `Passano da ${N[m.paese[0]].n}.` : 'Non si incontrano mai.'; disegna({ a: m.A.at(-1), b: m.B.at(-1) }); Audio.sfx(m.incontro || m.paese.length ? 'no' : 'ok'); occupa = 0; return m; };
    $('.prova').onclick = () => { if (!occupa && !fine) segui(); };
    $('.via').onclick = async () => { if (occupa || fine) return; fine = true; d.classList.add('fatto'); await w(450); Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(marcia(q, g)); };
    const esce = () => { if (fine || occupa) return; fine = true; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(null); }; smetti($('.giu'), q, esce); if (q.smetti) $('.via').textContent = 'Ecco fatto'; Input.onOk = () => $('.via').click(); Input.onMenu = () => { if (q.smetti) esce(); }; disegna();
  });
}
