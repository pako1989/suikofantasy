// Le barche incastrate: ogni barca scorre solo avanti e indietro, per il verso della prua, e una deve arrivare in un certo punto.
// Si trascina, oppure si tocca la metà verso cui spingerla; con la tastiera, le frecce. Non si perde. Restituisce le mosse fatte, oppure null se si smette.
// righe: '.' acqua, '#' palo, una lettera per ogni barca (almeno due caselle in fila). chi: la barca da portare a `meta` (la sua prima casella). fuori: quando ci arriva esce dal canale. case: le barche abitate, con il lume.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export function leggi(righe) {
  const w = righe[0].length, h = righe.length, muro = new Set(), B = {};
  righe.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#') muro.add(y * w + x); else if (c !== '.') { const b = B[c] ||= { k: c, x, y, n: 0 }; b.n++; if (b.n === 2) b.v = y > b.y; } }));
  return { w, h, muro, barche: Object.values(B) };
}
// Fin dove può scorrere la barca i: [indietro, avanti] in caselle. p: la posizione di ognuna lungo il suo verso
export const posto = q => q.barche.map(b => b.v ? b.y : b.x);
export function corsa(q, p, i) {
  const pieno = new Set(q.muro); q.barche.forEach((b, j) => { if (j !== i) for (let n = 0; n < b.n; n++) pieno.add(b.v ? (p[j] + n) * q.w + b.x : b.y * q.w + p[j] + n); });
  const b = q.barche[i], lim = b.v ? q.h : q.w, libera = a => a >= 0 && a < lim && !pieno.has(b.v ? a * q.w + b.x : b.y * q.w + a); let su = 0, giu = 0; while (libera(p[i] - su - 1)) su++; while (libera(p[i] + b.n + giu)) giu++; return [su, giu];
}
const arrivo = (q, chi, meta) => { const i = q.barche.findIndex(b => b.k === chi); return [i, q.barche[i].v ? meta[1] : meta[0]]; };
// La soluzione più corta da una posizione: [[barca, spostamento], ...], oppure null
export function soluzione(q, chi, meta, p0 = posto(q)) {
  const [t, a] = arrivo(q, chi, meta), visti = new Map([[p0.join(), null]]), coda = [p0];
  for (let n = 0; n < coda.length; n++) {
    const p = coda[n]; if (p[t] === a) { const L = []; let k = p.join(); while (visti.get(k)) { const [da, i, d] = visti.get(k); L.unshift([i, d]); k = da; } return L; }
    for (let i = 0; i < p.length; i++) { const [su, giu] = corsa(q, p, i); for (let d = -su; d <= giu; d++) if (d) { const r = [...p]; r[i] += d; const k = r.join(); if (!visti.has(k)) { visti.set(k, [p.join(), i, d]); coda.push(r); } } }
  }
  return null;
}
export function barche({ titolo, righe, chi, meta, fuori = 0, case: abitate = '', dice = 'Trascina le barche: vanno solo avanti e indietro.', fatto = 'Fatto.' }) {
  if (auto.on) { auto.log?.('', [titolo, dice, fatto].join('\n')); return Promise.resolve(auto.barche ? auto.barche(titolo) : 0); }
  return new Promise(res => {
    const q = leggi(righe), [t0, a0] = arrivo(q, chi, meta); let p = posto(q), mosse = 0, si = false, fine = false, t; const X = q.barche[t0], pc = (n, d) => n / d * 100 + '%', cas = (x, y, w, h) => `left:${pc(x, q.w)};top:${pc(y, q.h)};width:${pc(w, q.w)};height:${pc(h, q.h)}`;
    const d = el('div', '#barche win', `<b>${titolo}</b><div class="acqua${fuori ? ' varco' : ''}" style="--w:${q.w};--h:${q.h};--r:${pc(X.y, q.h)};--a:${pc(1, q.h)}"><i class="meta" style="${X.v ? cas(X.x, a0, 1, X.n) : cas(a0, X.y, X.n, 1)}"></i>${[...q.muro].map(i => `<i class="palo" style="${cas(i % q.w, i / q.w | 0, 1, 1)}"></i>`).join('')}${q.barche.map((b, i) => `<button class="ba${b.v ? ' v' : ''}${i === t0 ? ' mia' : ' t' + i % 4}${abitate.includes(b.k) ? ' casa' : ''}" data-i="${i}" style="${b.v ? cas(b.x, 0, 1, b.n) : cas(0, b.y, b.n, 1)}"><u></u></button>`).join('')}</div><p aria-live="polite"></p><div class="row"><button class="btn aiuto">Un aiuto</button><button class="btn capo">Da capo</button><button class="btn via">Smetti</button></div>`, ui.root);
    const $ = s => d.querySelector(s), E = [...d.querySelectorAll('.ba')], dico = s => { $('p').textContent = s; }, okPrima = Input.onOk, menuPrima = Input.onMenu;
    const chiudi = r => { if (fine) return; fine = true; clearTimeout(t); Input.onOk = okPrima; Input.onMenu = menuPrima; d.remove(); res(r); };
    const metti = (i, a) => { const b = q.barche[i]; E[i].style[b.v ? 'top' : 'left'] = pc(a, b.v ? q.h : q.w); };
    const disegna = () => { p.forEach((a, i) => { metti(i, a); const [su, giu] = corsa(q, p, i), b = q.barche[i]; E[i].setAttribute('aria-label', `${i === t0 ? 'La barca da spostare' : 'Barca'}, riga ${(b.v ? a : b.y) + 1}, colonna ${(b.v ? b.x : a) + 1}, ${su + giu ? `può scorrere di ${su} ${b.v ? 'in su' : 'a sinistra'} e ${giu} ${b.v ? 'in giù' : 'a destra'}` : 'ferma'}`); }); $('.aiuto').disabled = si || mosse < 6; $('.capo').disabled = si || !mosse; d.dataset.mosse = mosse; d.dataset.fase = si ? 'si' : 'gioca'; };
    const segna = i => E.forEach((e, j) => { e.classList.toggle('qui', j === i); if (j !== i) delete e.dataset.va; });
    const sposta = (i, a) => { if (si) return; if (a === p[i]) return disegna(); p[i] = a; mosse++; segna(-1); dico(''); Audio.sfx('passo'); if (p[t0] === a0) { si = true; Audio.sfx('chest'); dico(fatto); disegna(); if (fuori) E[t0].classList.add('esce'); t = setTimeout(() => chiudi(mosse), 1900); } else disegna(); };
    E.forEach((e, i) => {
      const b = q.barche[i]; let g = null;
      e.onpointerdown = v => { if (si || g) return; const r = $('.acqua').getBoundingClientRect(), [su, giu] = corsa(q, p, i); g = { id: v.pointerId, da: b.v ? v.clientY : v.clientX, passo: b.v ? r.height / q.h : r.width / q.w, su, giu, a: p[i], mosso: 0 }; try { e.setPointerCapture(v.pointerId); } catch { /* il dito è già via */ } e.classList.add('presa'); };
      e.onpointermove = v => { if (!g || v.pointerId !== g.id) return; const n = (b.v ? v.clientY : v.clientX) - g.da; if (Math.abs(n) > 6) g.mosso = 1; g.a = p[i] + Math.max(-g.su, Math.min(g.giu, n / g.passo)); if (g.mosso) metti(i, g.a); };
      const lascia = v => {
        if (!g || v.pointerId !== g.id) return; const m = g; g = null; e.classList.remove('presa'); if (m.mosso) return sposta(i, Math.round(m.a)); if (v.type !== 'pointerup') return disegna();
        const r = e.getBoundingClientRect(), avanti = b.v ? v.clientY > r.top + r.height / 2 : v.clientX > r.left + r.width / 2; if (!m.su && !m.giu) { Audio.sfx('no'); return dico('Questa non si muove. È chiusa da tutte e due le parti.'); } sposta(i, p[i] + (avanti ? m.giu ? 1 : -1 : m.su ? -1 : 1));
      };
      e.onpointerup = e.onpointercancel = lascia;
      e.onkeydown = v => { const n = b.v ? { ArrowUp: -1, ArrowDown: 1 }[v.key] : { ArrowLeft: -1, ArrowRight: 1 }[v.key]; if (!n) return; v.preventDefault(); v.stopPropagation(); const [su, giu] = corsa(q, p, i); if (n < 0 ? su : giu) sposta(i, p[i] + n); };
    });
    // L'aiuto riparte sempre da come stanno le barche in quel momento
    $('.aiuto').onclick = () => { if (si) return; const m = soluzione(q, chi, meta, p)?.[0]; if (!m) return; const [i, n] = m, b = q.barche[i]; segna(i); E[i].dataset.va = b.v ? n < 0 ? '↑' : '↓' : n < 0 ? '←' : '→'; Audio.sfx('ok'); dico(`Quella segnata, ${b.v ? n < 0 ? 'in su' : 'in giù' : n < 0 ? 'a sinistra' : 'a destra'}${Math.abs(n) > 1 ? `, di ${['', '', 'due', 'tre', 'quattro'][Math.abs(n)]}` : ''}.`); };
    $('.capo').onclick = () => { if (si) return; p = posto(q); mosse = 0; segna(-1); Audio.sfx('knock'); dico(dice); disegna(); }; $('.via').onclick = () => { if (!si) chiudi(null); }; Input.onOk = () => {}; Input.onMenu = () => { if (!si) chiudi(null); };
    disegna(); dico(dice);
  });
}
