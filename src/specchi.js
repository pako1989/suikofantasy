// Gli specchi: un raggio entra da un lato, si toccano gli specchi per girarli, e la luce deve arrivare su tutte le pietre insieme.
// Non si perde e il raggio si muove subito. Restituisce quanti specchi si sono girati, oppure null se si smette.
// righe: '.' vuoto, '#' mobile, '/' e '\' specchi da girare, 'l' e 'r' gli stessi ma fissi (/ e \), 'Y' vetro a metà (fa passare e riflette, da girare; parte come /), 'o' pietra. da: [colonna, riga, direzione] da cui entra la luce. oro: quali pietre (in ordine) si accendono d'oro invece che di verde.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const DX = [1, 0, -1, 0], DY = [0, 1, 0, -1], GIRA = { '/': [3, 2, 1, 0], '\\': [1, 0, 3, 2] }; // direzioni: destra, giù, sinistra, su
// Che cosa fa la luce: segmenti da disegnare, pietre accese, specchi toccati. m[i] dice come sta lo specchio della casella i
export function raggio(righe, da, m) {
  const w = righe[0].length, h = righe.length, visti = new Set(), tratti = [], accese = new Set(), tocca = new Set(), coda = [da];
  while (coda.length) {
    let [x, y, d] = coda.pop(); const p = [[x - DX[d], y - DY[d]]];
    for (;;) {
      if (x < 0 || y < 0 || x >= w || y >= h || righe[y][x] === '#') { p.push([x - DX[d] * .5, y - DY[d] * .5]); break; }
      const k = (y * w + x) * 4 + d; if (visti.has(k)) { p.push([x, y]); break; } visti.add(k); const c = righe[y][x], i = y * w + x;
      if (c === 'o') accese.add(i); else if (c !== '.') { tocca.add(i); p.push([x, y]); if (c === 'Y') { tratti.push([...p]); coda.push([x + DX[d], y + DY[d], d]); p.splice(0, p.length, [x, y]); } d = GIRA[m[i]][d]; }
      x += DX[d]; y += DY[d];
    }
    tratti.push(p);
  }
  return { tratti, accese, tocca };
}
export const inizio = righe => { const m = {}; righe.forEach((r, y) => [...r].forEach((c, x) => { if ('/\\lrY'.includes(c)) m[y * r.length + x] = c === '\\' || c === 'r' ? '\\' : '/'; })); return m; };
export const pietre = righe => righe.join('').split('').filter(c => c === 'o').length;
// Una soluzione, per l'aiuto e per la prova: si decide uno specchio solo quando la luce ci arriva
export function soluzione(righe, da) {
  const w = righe[0].length, tot = pietre(righe), gira = i => '/\\Y'.includes(righe[i / w | 0][i % w]); let giusta = null;
  const f = (m, decisi) => { if (giusta) return; const q = raggio(righe, da, m); if (q.accese.size === tot) { giusta = { ...m }; return; } for (const i of q.tocca) if (gira(i) && !decisi.has(i)) { const d = new Set(decisi).add(i); for (const c of ['/', '\\']) f({ ...m, [i]: c }, d); return; } };
  f(inizio(righe), new Set()); return giusta;
}
export function specchi({ titolo, righe, da, fatto = 'Fatto.', oro = [] }) {
  if (auto.on) { auto.log?.('', [titolo, fatto].join('\n')); return Promise.resolve(auto.specchi ? auto.specchi(titolo) : 0); }
  return new Promise(res => {
    const w = righe[0].length, h = righe.length, m = inizio(righe), giusta = soluzione(righe, da), tot = pietre(righe); let giri = 0, si = false, fine = false, t, mostra = -1;
    const cella = (c, x, y) => { const s = `style="grid-area:${y + 1}/${x + 1}"`; return c === '.' ? '' : c === '#' ? `<i class="mob" ${s}></i>` : c === 'o' ? `<i class="pie" ${s}></i>` : 'lr'.includes(c) ? `<i class="sp fisso" data-i="${y * w + x}" ${s}><u></u></i>` : `<button class="sp${c === 'Y' ? ' meta' : ''}" data-i="${y * w + x}" ${s}><u></u></button>`; };
    const d = el('div', '#specchi win', `<b>${titolo}</b><div class="tavolo" style="--w:${w};--h:${h}"><svg viewBox="-.5 -.5 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"></svg>${righe.map((r, y) => [...r].map((c, x) => cella(c, x, y)).join('')).join('')}<i class="sole" style="left:${(da[0] + .5 - DX[da[2]] * .5) / w * 100}%;top:${(da[1] + .5 - DY[da[2]] * .5) / h * 100}%"></i></div><p aria-live="polite"></p><div class="row"><button class="btn aiuto">Un aiuto</button><button class="btn via">Smetti</button></div>`, ui.root);
    const q = s => d.querySelector(s), P = [...d.querySelectorAll('.pie')], posti = righe.join('').split('').flatMap((c, i) => c === 'o' ? [i] : []), dico = s => { q('p').textContent = s; }, okPrima = Input.onOk, menuPrima = Input.onMenu;
    const chiudi = r => { if (fine) return; fine = true; clearTimeout(t); Input.onOk = okPrima; Input.onMenu = menuPrima; d.remove(); res(r); };
    const disegna = () => {
      const r = raggio(righe, da, m), linee = c => r.tratti.map(l => `<polyline class="${c}" points="${l.join(' ')}"/>`).join(''); q('svg').innerHTML = linee('alone') + linee('luce');
      P.forEach((e, i) => e.classList.toggle('su', r.accese.has(posti[i]))); d.querySelectorAll('.sp').forEach(e => { const i = +e.dataset.i; e.classList.toggle('inv', m[i] === '\\'); e.classList.toggle('lume', r.tocca.has(i)); e.classList.toggle('qui', i === mostra); e.setAttribute('aria-label', `Specchio, riga ${(i / w | 0) + 1}, colonna ${i % w + 1}, ${m[i] === '/' ? 'verso destra' : 'verso sinistra'}`); });
      q('.aiuto').disabled = si || giri < 8; d.dataset.fase = si ? 'si' : 'gira'; return r.accese.size;
    };
    d.querySelectorAll('button.sp').forEach(b => { b.onclick = () => { if (si) return; const i = +b.dataset.i; m[i] = m[i] === '/' ? '\\' : '/'; giri++; mostra = -1; Audio.sfx('knock'); const n = disegna(); if (n === tot) { si = true; Audio.sfx('chest'); dico(fatto); disegna(); t = setTimeout(() => chiudi(giri), 1900); } else dico(tot > 1 && n ? `${n} su ${tot}. Devono accendersi insieme.` : ''); }; });
    // L'aiuto indica uno specchio girato male fra quelli che servono
    q('.aiuto').onclick = () => { if (si) return; const serve = [...raggio(righe, da, giusta).tocca].filter(i => m[i] !== giusta[i]); mostra = serve[0] ?? -1; Audio.sfx('ok'); dico('Quello segnato è girato male.'); disegna(); };
    q('.via').onclick = () => { if (!si) chiudi(null); }; Input.onOk = () => {}; Input.onMenu = () => { if (!si) chiudi(null); };
    for (const i of oro) P[i].classList.add('oro'); disegna(); dico(tot > 1 ? `Tocca gli specchi. Tutte e ${['', '', 'due', 'tre', 'quattro'][tot]} le pietre, insieme.` : 'Tocca uno specchio per girarlo.');
  });
}
