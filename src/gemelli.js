// Il numero dei gemelli: una mossa sola li muove tutti e due, lei come in uno specchio. gemelli({ titolo, dice, righe, passi, fatto }) restituisce { v: 0-2, mosse, cadute }. nomi, volti e cade cambiano chi si muove e che cosa si legge quando si sbaglia.
// righe: due metà divise da «|», a sinistra lui, a destra lei. «.» si passa, «#» ferma chi ci va contro, «o» è il vuoto (si ricomincia), «M» chi parte, «x» il segno dove fermarsi. Le due metà sono larghe uguali.
// Vince chi arriva sui due segni nello stesso momento. passi: la via più corta, controllata dalla prova. Nelle prove decide auto.gemelli(q), che dà { mosse, cadute }.
import { ui, el, esc, auto } from './ui.js';
import { wait } from './util.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { miniatura } from './art/portraits.js';
export const LATI = { su: [0, -1, '↑'], giu: [0, 1, '↓'], fuori: [-1, 0, '←'], dentro: [1, 0, '→'] };
export const leggi = q => { const M = [0, 1].map(k => q.righe.map(r => [...r.split('|')[k]])), trova = (m, c) => { for (let y = 0; y < m.length; y++) { const x = m[y].indexOf(c); if (x >= 0) return [x, y]; } }; return { M, da: M.map(m => trova(m, 'M')), a: M.map(m => trova(m, 'x')) }; };
// Dove finisce uno dei due: k 0 lui, 1 lei, che a destra e a sinistra fa il contrario
export const passo = (m, [x, y], l, k) => { const [dx, dy] = LATI[l], X = x + (k ? -dx : dx), Y = y + dy, c = m[Y]?.[X]; return c === undefined || c === '#' ? [x, y] : [X, Y]; };
export const muovi = (t, p, l) => p.map((q, k) => passo(t.M[k], q, l, k));
export const caduto = (t, p) => p.map(([x, y], k) => t.M[k][y][x] === 'o'), arrivati = (t, p) => p.every(([x, y], k) => t.M[k][y][x] === 'x');
export function soluzione(q, da) {
  const t = leggi(q), inizio = da || t.da, visti = new Map([[inizio.join(), null]]), coda = [inizio];
  for (const p of coda) { if (arrivati(t, p)) { const via = []; let k = p.join(); while (visti.get(k)) { const [d, l] = visti.get(k); via.unshift(l); k = d; } return via; } for (const l in LATI) { const n = muovi(t, p, l); if (caduto(t, n).some(Boolean) || visti.has(n.join())) continue; visti.set(n.join(), [p.join(), l]); coda.push(n); } }
  return null;
}
export const voto = (q, mosse, cadute) => !cadute && mosse <= q.passi + 4 ? 2 : cadute < 3 ? 1 : 0;
export async function gemelli(q) {
  const t = leggi(q), W = t.M[0][0].length, H = t.M[0].length; if (auto.on) { const r = auto.gemelli?.(q) || { mosse: q.passi, cadute: 0 }; return { v: voto(q, r.mosse, r.cadute), ...r }; } const N = q.nomi || ['Milo', 'Mela'], volti = q.volti || ['milo', 'mela'], ferma_ = q.nomi ? k => `${N[k]} non può andare oltre. ${N[1 - k]} sì.` : k => k ? 'Mela è ferma contro qualcosa. Milo si è mosso.' : 'Milo è fermo contro qualcosa. Mela si è mossa.'; ui.endSay();
  return new Promise(res => {
    const d = el('div', '#gemelli win', `<div class="testa"><b>${esc(q.titolo)}</b><p class="dice"></p></div><div class="pista" style="--w:${W};--h:${H}">${[0, 1].map(k => `<div class="meta">${t.M[k].flatMap((r, y) => r.map((c, x) => `<i class="${{ '#': 'muro', o: 'vuoto', x: 'gesso' }[c] || ''}" style="grid-area:${y + 1}/${x + 1}"></i>`)).join('')}<img class="chi" alt="${N[k]}" src="${miniatura(volti[k])}"></div>`).join('')}</div>`, ui.root);
    const giu = el('div', 'sotto', '', d), croce = el('div', 'croce', '', giu), P = d.querySelector('.dice'), C = [...d.querySelectorAll('.chi')], prima = Input.onOk; let p = t.da, mosse = 0, cadute = 0, ferma = false, finito = false;
    const di = s => { P.innerHTML = s; }, posa = () => p.forEach(([x, y], k) => { C[k].style.gridArea = `${y + 1}/${x + 1}`; C[k].classList.toggle('posto', t.M[k][y][x] === 'x'); });
    const B = {}; for (const [l, n] of [['su', 'Su'], ['fuori', `${N[0]} a sinistra, ${N[1]} a destra`], ['dentro', `${N[0]} a destra, ${N[1]} a sinistra`], ['giu', 'Giù']]) { B[l] = el('button', 'btn ' + l, LATI[l][2], croce); B[l].dataset.l = l; B[l].setAttribute('aria-label', n); B[l].onclick = () => vai(l); }
    const lato = el('div', 'lato', '', giu), torna = el('button', 'btn torna', 'Da capo', lato), aiuto = el('button', 'btn aiuto', 'Un passo giusto', lato), ok = el('button', 'btn pri ok', 'Applausi', lato); ok.disabled = true;
    const chiudi = () => { if (!finito) return; removeEventListener('keydown', tasti, true); Input.onOk = prima; d.remove(); res({ v: voto(q, mosse, cadute), mosse, cadute }); };
    const vai = async l => {
      if (ferma || finito) return; const n = muovi(t, p, l); if (n.join() === p.join()) { Audio.sfx('no'); di('Da quella parte non si muove nessuno dei due.'); return; } mosse++; const soli = n.map((q, k) => q.join() === p[k].join()); p = n; posa(); Audio.sfx('passo'); const giù = caduto(t, p);
      if (giù.some(Boolean)) { ferma = true; cadute++; C.forEach((c, k) => c.classList.toggle('cade', giù[k])); Audio.sfx('no'); di(`${giù[0] && giù[1] ? 'Tutti e due' : giù[0] ? N[0] : N[1]} ${q.cade || 'nel vuoto. La rete regge.'} <b>Da capo.</b>`); await wait(750); C.forEach(c => c.classList.remove('cade')); p = t.da; posa(); ferma = false; return; }
      if (arrivati(t, p)) { finito = true; d.classList.add('fatto'); for (const b of [...Object.values(B), torna, aiuto]) b.disabled = true; ok.disabled = false; di(esc(q.fatto)); Audio.sfx('chest'); return; }
      di(soli[0] ? ferma_(0) : soli[1] ? ferma_(1) : p.some(([x, y], k) => t.M[k][y][x] === 'x') ? 'Uno dei due è al suo posto. <b>Ci devono essere insieme.</b>' : esc(q.dice));
    };
    torna.onclick = () => { if (ferma || finito) return; p = t.da; posa(); Audio.sfx('passo'); di('Si ricomincia dall\'inizio. Le mosse contano lo stesso.'); };
    aiuto.onclick = () => { if (ferma || finito) return; const s = soluzione(q, p); if (!s) { p = t.da; posa(); return di('Da qui non ci si arriva più. Si ricomincia dall\'inizio.'); } mosse += 4; vai(s[0]); };
    const tasti = e => { const l = { ArrowUp: 'su', KeyW: 'su', ArrowDown: 'giu', KeyS: 'giu', ArrowLeft: 'fuori', KeyA: 'fuori', ArrowRight: 'dentro', KeyD: 'dentro' }[e.code]; if (!l) return; e.preventDefault(); e.stopPropagation(); if (!e.repeat) vai(l); }; addEventListener('keydown', tasti, true);
    ok.onclick = chiudi; Input.onOk = chiudi; let g = null; const pista = d.querySelector('.pista'); pista.onpointerdown = e => { g = [e.clientX, e.clientY]; pista.setPointerCapture?.(e.pointerId); }; pista.onpointerup = e => { if (!g) return; const x = e.clientX - g[0], y = e.clientY - g[1]; g = null; if (Math.max(Math.abs(x), Math.abs(y)) > 22) vai(Math.abs(x) > Math.abs(y) ? x > 0 ? 'dentro' : 'fuori' : y > 0 ? 'giu' : 'su'); };
    di(esc(q.dice)); posa();
  });
}
