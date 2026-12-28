// Il fascio del faro: si guidano le navi di notte, un giro alla volta e senza fretta. Lo usa «L'ultimo giro di luce».
// lanterna({ titolo, dice, righe, navi, olio, vede, fuoco }) → { salve: [id], arenate: [id] }
//   righe: il mare dall'alto, sette caselle per riga ('.' acqua, 'x' scoglio); il faro sta sotto, al centro. navi: [{ id, n, x, dopo }] entrano dall'alto (dopo: al giro n).
//   Ogni giro si illumina una colonna, o si copre la lampada. Chi vede la luce accosta di una casella verso il faro; se è già davanti si ferma. Chi è al buio va dritto.
//   vede: quante righe arriva il fascio (nebbia). fuoco: colonna di un falso fuoco, che attira di una casella chi è al buio nelle prime quattro righe.
//   Non c'è sconfitta: chi si incaglia si salva a piedi. Nelle prove decide auto.lanterna; se manca, si fa la strada migliore.
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const LARGO = 7, FARO = 3;
export const prima = q => ({ giro: 0, olio: q.olio, navi: q.navi.map(n => ({ id: n.id, x: n.x, y: -1 - (n.dopo || 0), s: 0 })) }); // s: 0 in viaggio, 1 salva, 2 incagliata
const scoglio = (q, x, y) => q.righe[y]?.[x] === 'x', arriva = (q, y) => y >= 0 && y >= q.righe.length - (q.vede || 99);
export const finito = s => s.navi.every(n => n.s);
// Un giro: c è la colonna illuminata, o null se la lampada è coperta
export function giro(q, s, c) {
  if (c !== null && !s.olio) c = null;
  return { giro: s.giro + 1, olio: s.olio - (c !== null), navi: s.navi.map(n => {
    if (n.s) return n; let { x, y } = n;
    if (c === x && arriva(q, y)) { if (x === FARO) return { ...n, luce: 1 }; x += Math.sign(FARO - x); n = { ...n, luce: 1 }; } else { n = { ...n, luce: 0 }; if (q.fuoco !== undefined && y >= 0 && y < 4) x += Math.sign(q.fuoco - x); }
    y++; return { ...n, x, y, s: y >= q.righe.length ? 1 : scoglio(q, x, y) ? 2 : 0 };
  }) };
}
// Le mosse che salvano più navi possibile (tutte, se si può): { salve, mosse }
export function soluzione(q, da = prima(q)) {
  let best = null, L = [[da, []]]; const visti = new Set();
  while (L.length) { const N = []; for (const [s, f] of L) { if (finito(s)) { const k = s.navi.filter(n => n.s === 1).length; if (!best || k > best.salve) best = { salve: k, mosse: f }; if (k === s.navi.length) return best; continue; } if (f.length > 24) continue;
    for (const c of [null, ...new Set(s.navi.filter(n => !n.s && arriva(q, n.y)).map(n => n.x))]) { if (c !== null && !s.olio) continue; const t = giro(q, s, c), k = t.olio + '|' + t.navi.map(n => [n.x, n.y, n.s]).join(';'); if (!visti.has(k)) { visti.add(k); N.push([t, [...f, c]]); } } } L = N; }
  return best;
}
const esito = s => ({ salve: s.navi.filter(n => n.s === 1).map(n => n.id), arenate: s.navi.filter(n => n.s === 2).map(n => n.id) });
export function lanterna(q) {
  const H = q.righe.length, gioca = M => { let s = prima(q); for (let i = 0; !finito(s) && i < 40; i++) s = giro(q, s, M[i] ?? null); return esito(s); };
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...q.navi.map(n => n.n)].join('\n')); return Promise.resolve(gioca(auto.lanterna ? auto.lanterna(q) : soluzione(q).mosse)); }
  return new Promise(res => {
    let storia = [prima(q)], fine = false, punta = null; const okP = Input.onOk, menuP = Input.onMenu, s = () => storia.at(-1), X = x => x * 40 + 20, Y = y => y * 40 + 20, B = H * 40 + 34;
    const d = el('div', '#lanterna win', `<b>${q.titolo}</b><p>${q.dice}</p><div class="mare"></div><p class="voce" aria-live="polite"></p><div class="gesti"></div>`, ui.root), $ = x => d.querySelector(x);
    const mare = () => { const S = s(), cono = c => { const t = arriva(q, 0) ? -4 : (H - q.vede) * 40; return `<path class="fascio" d="M140 ${B - 26}L${X(c) - 19} ${t}H${X(c) + 19}Z"/>`; };
      return `<svg viewBox="0 -44 280 ${B + 50}" role="group" aria-label="Il mare visto dal faro"><rect y="-44" width="280" height="${B + 50}" fill="#0b1c30"/>${q.vede ? `<rect y="-44" width="280" height="${(H - q.vede) * 40 + 44}" fill="#8fa3b4" opacity=".2"/>` : ''}${punta !== null ? cono(punta) : ''}
      ${q.righe.map((r, y) => [...r].map((c, x) => c === 'x' ? `<path class="sc" d="M${X(x) - 15} ${Y(y) + 11}l7-15 7-6 5 8 6-2 6 15z"/><path d="M${X(x) - 17} ${Y(y) + 13}q17 6 34 0" class="sp"/>` : `<path class="on" d="M${X(x) - 7} ${Y(y)}q4-3 7 0t7 0"/>`).join('')).join('')}
      ${q.fuoco !== undefined ? `<g transform="translate(${X(q.fuoco)} -26)"><circle r="13" fill="#ff7a3a" opacity=".25"/><path d="M0 -10q9 9 0 17q-9 -8 0 -17z" fill="#ffb04a"/></g>` : ''}
      <g transform="translate(140 ${B - 26})"><path d="M-11 30L-7 0H7L11 30z" fill="#e8e2d4"/><path d="M-9 14H9l1 8h-20z" fill="#b8473a"/><rect x="-8" y="-9" width="16" height="9" fill="${punta !== null ? '#ffe9a0' : '#3a4256'}"/><path d="M-10 -9L0 -18 10 -9z" fill="#b8473a"/></g>
      ${S.navi.map((n, i) => { if (n.s === 1) return ''; const v = q.navi[i], y = Math.max(-1, n.y); return `<g class="nv${n.luce ? ' lu' : ''}${n.s ? ' ko' : ''}" style="transform:translate(${X(n.x)}px,${Y(y) - (n.y < -1 ? 14 : 0)}px)" opacity="${n.y < -1 ? .45 : 1}"><g ${n.s ? 'transform="rotate(24)"' : ''}><path d="M-12 3h24l-5 9h-14z" fill="#8a5a34" stroke="#f0dcb8" stroke-width="1.500"/><path d="M0 2V-13L10 0z" fill="#f4ead2"/><path d="M-2 2V-9L-9 1z" fill="#d8c8a4"/></g><text y="24" ${n.x === 0 ? 'x="-17" style="text-anchor:start"' : n.x === LARGO - 1 ? 'x="17" style="text-anchor:end"' : ''}>${v.n}</text></g>`; }).join('')}
      ${[0, 1, 2, 3, 4, 5, 6].map(c => `<rect class="col" data-c="${c}" x="${c * 40}" y="-44" width="40" height="${H * 40 + 44}" tabindex="0" role="button" aria-label="Illumina la colonna ${c + 1}"/>`).join('')}</svg>`; };
    const disegna = t => { $('.mare').innerHTML = mare(); if (t) $('.voce').textContent = t; for (const r of d.querySelectorAll('.col')) { const c = +r.dataset.c; r.onclick = () => scegli(c); r.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); scegli(c); } }; }
      bV.disabled = fine; bV.textContent = punta === null ? 'Lampada coperta: avanti' : 'Gira la luce'; bT.disabled = fine || storia.length < 2; $('.voce').dataset.olio = `Olio: ${s().olio}`; };
    const scegli = c => { if (fine) return; if (!s().olio) { Audio.sfx('no'); return disegna('L\'olio è finito. Da qui in poi vanno da sole.'); } punta = punta === c ? null : c; Audio.sfx('ok'); disegna(punta === null ? 'La lampada è coperta. Vanno tutte dritte.' : punta === FARO ? 'Chi è lì davanti si ferma, e aspetta.' : 'Chi la vede accosta di una casella verso il faro.'); };
    const g = $('.gesti'), bT = el('button', 'btn', 'Torna indietro', g), bV = el('button', 'btn si', '', g);
    bT.onclick = () => { if (storia.length > 1 && !fine) { storia.pop(); punta = null; Audio.sfx('ok'); disegna('Il giro di prima.'); } };
    const avanti = bV.onclick = () => { if (fine) return; const p = s(), n = giro(q, p, punta); storia.push(n); punta = null; const di = (k, f) => n.navi.map((m, i) => m.s === k && !p.navi[i].s ? f(q.navi[i].n) : '').filter(Boolean).join(' '), ko = di(2, x => `${x}: un rumore di legno. Si è fermata sugli scogli.`), ok = di(1, x => `${x} è passata. Tre colpi di corno.`); Audio.sfx(ko ? 'smash' : ok ? 'heal' : 'wind');
      if (finito(n)) fine = true; disegna([ko, ok].filter(Boolean).join(' ') || 'Un giro.'); if (fine) { const e = esito(n); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(e); }, 1600); } };
    const esce = () => { if (fine) return; fine = true; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(null); }; smetti(g, q, esce); Input.onOk = avanti; Input.onMenu = () => { if (q.smetti) esce(); }; disegna('Tocca il mare per puntare la luce.');
  });
}
