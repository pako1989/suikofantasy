// Le schermate del Diario: Storia, Personaggi, Il mondo, Lettere e pagine.
import { S } from './state.js';
import { ui, el, esc } from './ui.js';
import { Audio } from './audio.js';
import { CHARS } from './data/chars.js';
import { miniatura, portraitURL } from './art/portraits.js';
import { mappaScelte } from './data/scelte.js';
import { persone, mondo, nuova, leggi, novita, tutte, GRUPPI, CAPITOLI_MONDO } from './data/diario.js';
import { PAGINE, trovata, mancanti, foglio } from './data/pagine.js';
import { mappe } from './mappe.js';
import { RACCONTI } from './data/racconti.js';
import { racconta, anteprima } from './quadri.js';
import { vale } from './data/diario.js';
import { elenco, testo } from './data/incarichi.js';
let sez = 0; const stato = {};
const SEGNO = { imperatore: '♛', telaio: '✳', bertoN: '' };
const ritratto = (v, cl = '') => v.look && v.look !== 'vuoto' ? `<img class="${cl}" alt="" data-r="${v.look}">` : `<i class="senza ${cl}">${SEGNO[v.id] || '?'}</i>`;
// I ritratti si disegnano uno alla volta e solo quando servono, così la pagina si apre subito anche sul telefono
function pigri(box) {
  const Q = []; let va = false; const giro = () => { const i = Q.shift(); if (!i || !box.isConnected) { va = false; return; } i.src = miniatura(i.dataset.r); setTimeout(giro, 0); };
  const o = new IntersectionObserver(L => { for (const e of L) if (e.isIntersecting) { o.unobserve(e.target); Q.push(e.target); } if (Q.length && !va) { va = true; setTimeout(giro, 0); } }, { root: box, rootMargin: '200px' }); box.querySelectorAll('img[data-r]').forEach(i => o.observe(i));
}
export function diario(main, g) {
  const vuota = () => { main.innerHTML = ''; main.scrollTop = 0; }, tasto = (h, cl, f, p) => { const b = el('button', cl, h, p); b.onclick = () => { Audio.sfx('ok'); f(); }; return b; };
  const tab = () => { const r = el('div', 'full schede', '', main), n = [0, novita(persone()), novita(mondo()), 0, 0]; ['Storia', 'Personaggi', 'Il mondo', 'Mappe', 'Lettere'].forEach((t, i) => tasto(t + (n[i] ? `<sup>${n[i]}</sup>` : ''), i === sez ? 'on' : '', () => { sez = i; stato.luogo = null; mostra(); }, r)); };
  // Il punto sul Diario si spegne appena non resta niente da leggere; con molte novità si possono segnare tutte insieme
  const punto = () => { if (!novita(tutte())) document.querySelector('#menu nav sup')?.remove(); }, lette = L => { if (novita(L) > 4) tasto('Segna tutto come letto', 'btn lette', () => { L.forEach(leggi); punto(); mostra(); }, main); };
  const mostra = () => { vuota(); tab(); [storia, gente, luoghi, () => mappe(main, g, { tasto, mostra, stato }), pagine][sez](); };
  // Una voce aperta: si torna all'elenco nel punto in cui si era, e si può passare alla vicina
  const apri = (L, i, disegna) => { const y = main.scrollTop, vai = j => { vuota(); const r = el('div', 'full naviga', '', main); tasto('‹ Indietro', 'btn', () => { mostra(); main.scrollTop = y; }, r); const g = el('span', '', '', r); const a = tasto('‹', 'btn', () => vai(j - 1), g), b = tasto('›', 'btn', () => vai(j + 1), g); a.disabled = !j; b.disabled = j === L.length - 1; a.setAttribute('aria-label', 'Precedente'); b.setAttribute('aria-label', 'Successiva'); disegna(L[j]); punto(); }; vai(i); };
  const righe = (v, prima) => v.righe.map((t, i) => `<p${i >= prima && prima ? ' class="nuova"' : ''}>${esc(t)}</p>`).join('');
  function storia() {
    el('div', 'card win full', `<div class="sp"><h3>Obiettivo</h3><p>${esc(S.obj || 'Nessuno')}</p></div>`, main);
    incarichi();
    const r = el('div', 'full racconti', '<h4>Racconti illustrati</h4>', main); for (const k in RACCONTI) if (vale(RACCONTI[k].se)) { const R = RACCONTI[k], b = tasto(`<span>${esc(R.t)}<small>${esc(R.sotto || 'Prima di cominciare')}</small></span>`, 'win', async () => { const m = Audio.current; await racconta(k); Audio.music(m); }, r); b.prepend(anteprima(k)); }
    el('div', 'card win full', `<div class="sp"><h3>Compagni incontrati</h3><div class="stelle">${Array.from({ length: Math.max(20, Object.keys(S.roster).length) }, (_, i) => { const id = Object.keys(S.roster)[i]; return `<div class="${id ? '' : 'no'}">${id ? esc(CHARS[id].full) : '· · ·'}</div>`; }).join('')}</div></div>`, main);
    el('div', 'card win full', `<div class="sp"><h3>Mappa delle scelte</h3>${mappaScelte(esc)}</div>`, main);
    el('div', 'card win full', `<div class="sp"><h3>Ultime battute</h3>${ui.log.slice(-40).map(([n, t]) => n === '»' ? `<p><i>Hai scelto: ${esc(t)}</i></p>` : `<p>${n ? `<b style="color:var(--oro)">${esc(n)}</b> ` : ''}${n ? esc(t) : `<i>${esc(t)}</i>`}</p>`).join('') || '<p>Ancora niente.</p>'}</div>`, main);
  }
  // I favori chiesti per strada: che cosa manca, quelli fatti, quelli rimasti indietro. Se in giro c'è qualcuno che chiede una mano si dice solo dove
  function incarichi() {
    const E = elenco(); if (!Object.values(E).some(L => L.length)) return; const riga = (q, cl, s) => `<div class="incarico ${cl}"><small>${s} · ${esc(q.dove)}</small><b>${esc(q.t)}</b><p>${esc(testo(q))}</p></div>`;
    el('div', 'card win full', `<div class="sp"><h3>Incarichi</h3>${E.nuovi.map(q => `<p class="voce"><i>Dicono che a ${esc(q.dove)} qualcuno cerchi una mano.</i></p>`).join('')}${E.corso.map(q => riga(q, 'on', 'In corso')).join('')}${E.fatti.map(q => riga(q, 'ok', 'Concluso')).join('')}${E.persi.map(q => riga(q, 'no', 'In sospeso')).join('')}</div>`, main);
  }
  function gente() {
    const L = GRUPPI.flatMap(g => persone().filter(p => p.gruppo === g)); el('p', 'full nota', 'Dagli appunti di Aren. Le schede si allungano quando si scopre qualcosa.', main); lette(L);
    for (const g of GRUPPI) { const Q = L.filter(p => p.gruppo === g); if (!Q.length) continue; const c = el('div', 'full', `<h4>${g}</h4>`, main), r = el('div', 'facce', '', c); for (const p of Q) tasto(`${ritratto(p)}<span>${esc(p.nome || '. . .')}</span>${nuova(p) ? '<sup>nuovo</sup>' : ''}`, 'win', () => apri(L, L.indexOf(p), scheda), r); }
    pigri(main);
  }
  function scheda(p) { const prima = S.letto?.[p.k] || 0; leggi(p); const c = el('div', 'win full scheda', `${ritratto(p, 'grande')}<div class="sp"><small>${esc(p.ruolo)}</small><h3>${esc(p.nome || '. . .')}</h3>${righe(p, prima)}</div>`, main), i = c.querySelector('img'); if (i) i.src = portraitURL(p.look); }
  function luoghi() {
    const L = CAPITOLI_MONDO.flatMap(g => mondo().filter(p => p.gruppo === g)); el('p', 'full nota', 'Quello che Aren ha imparato finora. Un luogo compare dopo averlo visto.', main); lette(L);
    for (const g of CAPITOLI_MONDO) { const Q = L.filter(p => p.gruppo === g); if (!Q.length) continue; const c = el('div', 'full', `<h4>${g}</h4>`, main), r = el('div', 'voci', '', c); for (const p of Q) tasto(`<span>${esc(p.nome)}</span>${nuova(p) ? '<sup>nuovo</sup>' : ''}`, 'win', () => apri(L, L.indexOf(p), v => { const prima = S.letto?.[v.k] || 0; leggi(v); el('div', 'win full scheda', `<div class="sp"><small>${esc(v.gruppo)}</small><h3>${esc(v.nome)}</h3>${righe(v, prima)}</div>`, main); }), r); }
  }
  function pagine() {
    const L = PAGINE.filter(p => trovata(p.id)), M = mancanti(), F = S.flags, cap = F.cap5 ? 5 : F.cap4 ? 4 : F.cap3 ? 3 : F.cap2 ? 2 : 1;
    el('div', 'full nota', `<p>Fogli che la gente ha perso, nascosto o lasciato lì apposta. Trovati: <b>${L.length} di ${PAGINE.length}</b>.</p>${M.length ? `<p>Fra i posti che conosci manca ancora qualcosa a: ${M.map(([n, q]) => esc(n) + (q > 1 ? ` (${q})` : '')).join(' · ')}.</p>` : ''}`, main);
    for (let k = 1; k <= 5; k++) { const Q = PAGINE.filter(p => p.cap === k); if (k > cap && !Q.some(p => trovata(p.id))) continue; const c = el('div', 'full', `<h4>Capitolo ${k}</h4>`, main), r = el('div', 'voci', '', c); for (const p of Q) if (trovata(p.id)) tasto(`<span>${esc(p.t)}</span>`, 'win', () => apri(L, L.indexOf(p), q => el('div', 'carta full', foglio(q), main)), r); else el('div', 'vuoto', '· · ·', r); }
  }
  mostra();
}
