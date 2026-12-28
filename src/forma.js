// Una forma da ritrovare: gesti da mettere in fila, che lasciano i piedi sulle assi consumate di un pavimento. La usa «Scusi il ritardo» (story49.js).
// q: { titolo, dice, w, h, da: [x, y, verso 0 su, 1 destra, 2 giù, 3 sinistra], usura: ['.1.2.', ...] quante volte è stata calpestata ogni asse, gesti: { id: [nome, mosse, visto] }, n: quanti gesti, prove }
//   mosse: A un passo avanti, D gira a destra, S a sinistra, G mezzo giro. Conta solo dove si posa il piede. Un gesto non visto si può usare, ma non si sa com'è fatto finché non lo si prova.
// → { v: 0-2, prove, meglio: quante assi giuste nella prova migliore }. 2 se la forma torna tutta, 1 se ne torna almeno metà. Nelle prove decide auto.forma(q), che restituisce le file provate.
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const V = [[0, -1], [1, 0], [0, 1], [-1, 0]];
export const conta = q => q.usura.map(r => [...r].map(c => +c || 0)), quante = q => conta(q).flat().reduce((a, b) => a + b, 0);
// Fa i gesti in fila: { passi: [[x, y, verso, quale gesto]], buoni: quanti prima del primo sbaglio, ok }
export function cammina(q, L) {
  const C = conta(q), passi = []; let [x, y, d] = q.da, buoni = -1;
  L.forEach((k, i) => { for (const m of q.gesti[k][1]) { if (m === 'D') d = (d + 1) % 4; else if (m === 'S') d = (d + 3) % 4; else if (m === 'G') d = (d + 2) % 4; else { x += V[d][0]; y += V[d][1]; if (buoni < 0 && !(C[y]?.[x] > 0)) buoni = passi.length; if (C[y]?.[x] !== undefined) C[y][x]--; passi.push([x, y, d, i]); } } });
  if (buoni < 0) buoni = passi.length; return { passi, buoni, ok: L.length === q.n && buoni === passi.length && buoni === quante(q) };
}
export const soluzioni = q => { const R = []; (function f(t) { const c = cammina(q, t); if (c.buoni < c.passi.length) return; if (t.length === q.n) { if (c.ok) R.push(t); return; } for (const k in q.gesti) f([...t, k]); })([]); return R; };
const esito = (q, L) => { const R = L.map(t => cammina(q, t)), m = Math.max(0, ...R.map(r => r.buoni)); return { v: R.some(r => r.ok) ? 2 : m * 2 >= quante(q) ? 1 : 0, prove: L.length, meglio: m }; };
// Il gesto disegnato: si parte dal basso, guardando in su
function segno(m) {
  let x = 0, y = 0, d = 0; const P = [[0, 0]]; for (const c of m) { if (c === 'D') d = (d + 1) % 4; else if (c === 'S') d = (d + 3) % 4; else if (c === 'G') d = (d + 2) % 4; else { x += V[d][0]; y += V[d][1]; P.push([x, y]); } }
  const X = P.map(p => p[0]), Y = P.map(p => p[1]), a = Math.min(...X), b = Math.max(...X), c = Math.min(...Y), e = Math.max(...Y), k = Math.max(b - a, e - c, 1), s = 24 / k, px = p => 20 + (p[0] - (a + b) / 2) * s, py = p => 20 + (p[1] - (c + e) / 2) * s, [ux, uy] = V[d];
  // Chi torna sui suoi passi lo fa un po' di lato, sennò non si vede
  const Q = P.map((p, i) => { const torna = P.slice(0, i).some(o => o[0] === p[0] && o[1] === p[1]); return [px(p) + (torna ? 5 : 0), py(p)]; }), l = Q.at(-1);
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M${Q.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><circle cx="${px(P[0])}" cy="${py(P[0])}" r="3.4" fill="none" stroke="currentColor" stroke-width="1.8"/>${Q.slice(1, -1).map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" fill="currentColor"/>`).join('')}<path d="M${l[0] + ux * 6} ${l[1] + uy * 6}L${l[0] - uy * 4.6 - ux * 2} ${l[1] + ux * 4.6 - uy * 2}L${l[0] + uy * 4.6 - ux * 2} ${l[1] - ux * 4.6 - uy * 2}Z" fill="currentColor"/></svg>`;
}
export const aParole = m => [...m].map(c => ({ A: 'un passo', D: 'gira a destra', S: 'gira a sinistra', G: 'mezzo giro' })[c]).join(', ');
export function forma(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...Object.values(q.gesti).map(g => g[0])].join('\n')); const L = [], G = auto.forma ? auto.forma(q) : [soluzioni(q)[0]]; for (const t of G.slice(0, q.prove)) { L.push(t); if (cammina(q, t).ok) break; } return Promise.resolve(esito(q, L)); }
  return new Promise(res => {
    const okP = Input.onOk, menuP = Input.onMenu, L = [], noti = new Set(Object.keys(q.gesti).filter(k => q.gesti[k][2])); let t = [], fine = false, giro = 0, corre = false;
    const d = el('div', '#forma win', `<div class="sin"><b>${q.titolo}</b><p>${q.dice}</p><div class="assi" style="--w:${q.w};--h:${q.h}"></div></div><div class="des"><div class="fila"></div><div class="gesti"></div><div class="esito" aria-live="polite"></div><div class="giu"><button class="btn k via">Prova</button></div></div>`, ui.root), $ = s => d.querySelector(s), C = conta(q);
    const assi = []; for (let y = 0; y < q.h; y++) for (let x = 0; x < q.w; x++) { const b = el('i', 'asse u' + C[y][x], C[y][x] > 1 ? `<u>${C[y][x]}</u>` : '', $('.assi')); assi.push(b); if (x === q.da[0] && y === q.da[1]) { b.classList.add('da'); el('em', '', '', b).style.rotate = q.da[2] * 90 + 'deg'; } }
    const disegna = m => {
      $('.fila').innerHTML = ''; for (let i = 0; i < q.n; i++) { const k = t[i], b = el('button', 'posto' + (k ? ' su' : ''), k ? (noti.has(k) ? segno(q.gesti[k][1]) : '<s>?</s>') : `<s>${i + 1}</s>`, $('.fila')); b.setAttribute('aria-label', `Gesto ${i + 1}: ${k ? q.gesti[k][0] + ', togli' : 'vuoto'}`); b.onclick = () => { if (fine || corre || !k) return; t.splice(i, 1); Audio.sfx('passo'); pulisci(); disegna(); }; }
      $('.gesti').innerHTML = ''; for (const k in q.gesti) { const [n, mm] = q.gesti[k], b = el('button', 'gesto', `${noti.has(k) ? segno(mm) : '<s>?</s>'}<span>${n}</span>`, $('.gesti')); b.dataset.k = k; b.setAttribute('aria-label', `${n}: ${noti.has(k) ? aParole(mm) : 'non lo hai visto'}`); b.onclick = () => { if (fine || corre) return; if (t.length >= q.n) { Audio.sfx('no'); return disegna('La fila è piena. Tocca un gesto per toglierlo.'); } t.push(k); Audio.sfx('passo'); pulisci(); disegna(); }; }
      const n = q.prove - L.length; $('.esito').textContent = m || (n === 1 ? 'Resta una prova.' : `Restano ${n} prove.`); $('.via').disabled = corre || !fine && t.length < q.n; $('.via').textContent = fine ? 'In guardia' : 'Prova';
    };
    const pulisci = () => { giro++; for (const a of assi) for (const p of a.querySelectorAll('b')) p.remove(); };
    const fuori = () => { giro++; Input.onOk = okP; Input.onMenu = menuP; d.remove(); };
    $('.via').onclick = async () => {
      if (corre) return; if (fine) { fuori(); return res(esito(q, L)); } if (t.length < q.n) return; pulisci(); const io = giro, r = cammina(q, t); L.push([...t]); corre = true; disegna('...');
      for (const [i, [x, y, v]] of r.passi.entries()) { if (i > r.buoni) break; const a = x >= 0 && y >= 0 && x < q.w && y < q.h ? assi[y * q.w + x] : null, no = i === r.buoni; if (a) { const o = el('b', (no ? 'no ' : '') + (i % 2 ? 'dx' : ''), '', a); o.style.rotate = v * 90 + 'deg'; } Audio.sfx(no ? 'no' : 'passo'); await new Promise(f => setTimeout(f, 190)); if (io !== giro) return; }
      corre = false; for (const k of t.slice(0, (r.passi[r.buoni]?.[3] ?? q.n) + 1)) noti.add(k); fine = r.ok || L.length >= q.prove; if (r.ok) Audio.sfx('heal'); const n = q.prove - L.length, di = r.ok ? 'Il pavimento è d\'accordo.' : r.buoni === r.passi.length ? 'Fin qui torna, ma restano assi consumate.' : r.buoni ? `Tornano ${r.buoni === 1 ? 'un passo' : r.buoni + ' passi'}, poi no.` : 'Il primo passo è già sbagliato.';
      disegna(r.ok ? di : fine ? di + ' Le prove sono finite.' : `${di} ${n === 1 ? 'Resta una prova.' : `Restano ${n} prove.`}`); if (fine) { d.classList.add('fatto'); $('.via').focus(); }
    };
    const esce = () => { if (!d.isConnected) return; fuori(); res(null); }; smetti($('.giu'), q, esce); Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => { if (q.smetti) esce(); }; disegna();
  });
}
