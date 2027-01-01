// Le schermate del Diario: Storia, Personaggi, Il mondo, Lettere e pagine.
import { guardaS } from './schizzi.js';
import { SCHIZZI, avuti, ne, quante as quanteS } from './data/schizzi.js';
import { guardaI } from './intanto.js';
import { INTANTO } from './data/intanto.js';
import { S } from './state.js';
import { ui, el, esc } from './ui.js';
import { Audio } from './audio.js';
import { CHARS } from './data/chars.js';
import { miniatura, portraitURL } from './art/portraits.js';
import { mappaScelte } from './data/scelte.js';
import { conto } from './data/impronte.js';
import { aperti, rivivi, titolo, daSentire, fatta } from './occhi.js';
import { chiudiMenu, apriTecniche } from './menu.js';
import { cose, basta, nascosti, rimetti } from './daffare.js';
import { mostra as strada, meta } from './guida.js';
import { persone, mondo, nuova, leggi, novita, tutte, GRUPPI, CAPITOLI_MONDO } from './data/diario.js';
import { PAGINE, trovata, mancanti, foglio } from './data/pagine.js';
import { lettereD, LETTERE } from './data/postina.js';
import { LIBRI, letto, letti } from './data/libri.js';
import { sfoglia } from './libro.js';
import { mappe } from './mappe.js';
import { delCapitolo } from './data/finqui.js';
import { RACCONTI } from './data/racconti.js';
import { FILMATI, filmatoStoria } from './filmato.js';
import { racconta, anteprima, sprite } from './quadri.js';
import { vale } from './data/diario.js';
import { temaDi } from './data/temi.js';
import { elenco, testo, restano } from './data/incarichi.js';
import { BESTIE, capitoli, bestie } from './data/bestiario.js';
import { PESCI, LUOGHI, presi } from './data/pesca.js';
import { indice } from './indice.js';
import { ELEM, SKILLS, ITEMS } from './data/chars.js';
import { effetti } from './effetti.js';
let sez = 0; const stato = {};
const SEGNO = { imperatore: '♛', telaio: '✳', bertoN: '' };
const ritratto = (v, cl = '') => v.look && v.look !== 'vuoto' ? `<img class="${cl}" alt="" data-r="${v.look}">` : `<i class="senza ${cl}">${SEGNO[v.id] || '?'}</i>`;
// I ritratti si disegnano uno alla volta e solo quando servono, così la pagina si apre subito anche sul telefono
export function pigri(box) {
  const Q = []; let va = false; const giro = () => { const i = Q.shift(); if (!i || !box.isConnected) { va = false; return; } i.src = miniatura(i.dataset.r); setTimeout(giro, 0); };
  const o = new IntersectionObserver(L => { for (const e of L) if (e.isIntersecting) { o.unobserve(e.target); Q.push(e.target); } if (Q.length && !va) { va = true; setTimeout(giro, 0); } }, { root: box, rootMargin: '200px' }); box.querySelectorAll('img[data-r]').forEach(i => o.observe(i));
}
export function diario(main, g) {
  const vuota = () => { main.innerHTML = ''; main.scrollTop = 0; }, tasto = (h, cl, f, p) => { const b = el('button', cl, h, p); b.onclick = () => { Audio.sfx('ok'); f(); }; return b; };
  const tab = () => { const r = el('div', 'full schede', '', main), n = [0, novita(persone()), novita(mondo()), novita(bestie()), 0, 0]; ['Storia', 'Personaggi', 'Il mondo', 'Bestiario', 'Mappe', 'Lettere'].forEach((t, i) => tasto(t + (n[i] ? `<sup>${n[i]}</sup>` : ''), i === sez ? 'on' : '', () => { sez = i; stato.luogo = null; mostra(); }, r)); };
  // Il punto sul Diario si spegne appena non resta niente da leggere; con molte novità si possono segnare tutte insieme
  const punto = () => { if (!novita(tutte())) document.querySelector('#menu nav sup')?.remove(); }, lette = L => { if (novita(L) > 4) tasto('Segna tutto come letto', 'btn lette', () => { L.forEach(leggi); punto(); mostra(); }, main); };
  const mostra = () => { vuota(); tab(); [storia, gente, luoghi, bestiario, () => mappe(main, g, { tasto, mostra, stato }), pagine][sez](); };
  // Una voce aperta: si torna all'elenco nel punto in cui si era, e si può passare alla vicina
  const apri = (L, i, disegna) => { const y = main.scrollTop, vai = j => { vuota(); const r = el('div', 'full naviga', '', main); tasto('‹ Indietro', 'btn', () => { mostra(); main.scrollTop = y; }, r); const g = el('span', '', '', r); const a = tasto('‹', 'btn', () => vai(j - 1), g), b = tasto('›', 'btn', () => vai(j + 1), g); a.disabled = !j; b.disabled = j === L.length - 1; a.setAttribute('aria-label', 'Precedente'); b.setAttribute('aria-label', 'Successiva'); disegna(L[j]); punto(); }; vai(i); };
  const righe = (v, prima) => v.righe.map((t, i) => `<p${i >= prima && prima ? ' class="nuova"' : ''}>${esc(t)}</p>`).join('');
  function storia() {
    el('div', 'card win full', `<div class="sp"><h3>Obiettivo</h3><p>${esc(S.obj || 'Nessuno')}</p>${restano().length ? `<p class="voce"><i>Dopo non si torna indietro. ${restano().length > 1 ? 'Restano da finire' : 'Resta da finire'}: ${restano().map(q => esc(q.t)).join(', ')}.</i></p>` : ''}</div>`, main);
    adesso(); const Q = delCapitolo(); if (Q.length) el('div', 'card win full', `<div class="sp"><h3>Fin qui</h3>${Q.map(t => `<p>${esc(t)}</p>`).join('')}</div>`, main);
    incarichi();
    const r = el('div', 'full racconti', '<h4>Racconti illustrati</h4>', main); r.dataset.sez = 'Racconti'; for (const k in RACCONTI) if (vale(RACCONTI[k].se)) { const R = RACCONTI[k], b = tasto(`<span>${esc(R.t)}<small>${esc(R.sotto || 'Prima di cominciare')}</small></span>`, 'win', async () => { const m = Audio.current; await racconta(k); Audio.music(m); }, r); b.prepend(anteprima(k)); }
    const V = Object.entries(FILMATI).filter(([, f]) => vale(f.se)); if (V.length) { const q = el('div', 'full racconti occhi', '<h4>Filmati</h4>', main); q.dataset.sez = 'Filmati'; for (const [k, f] of V) tasto(`<span>${esc(f.t)}<small>${esc(f.sotto)}</small></span>`, 'win', async () => { const m = Audio.current; await filmatoStoria(k, 1); Audio.music(m); }, q); }
    for (const [h4, O, gia, chiede, fa] of [['Con altri occhi', aperti(), 'già rivissuto', 'Si gioca un ricordo. La partita resta ferma dov\'è.', 'Rivivi'], ['Racconti al falò', daSentire(), 'già ascoltato', 'Si gioca un racconto. La partita resta ferma dov\'è.', 'Ascolta']]) if (O.length && g.mode === 'world') { const q = el('div', 'full racconti occhi', `<h4>${h4}</h4>`, main); q.dataset.sez = fa === 'Rivivi' ? 'Ricordi' : 'Al falò'; for (const o of O) tasto(`<span>${esc(titolo(o))}<small>${esc(o.quando)}${fatta(o) ? ` · ${gia}` : ''}</small></span>`, 'win', async () => { if (await ui.choose(chiede, [fa, 'Non adesso'], { menu: 1 })) return; chiudiMenu(); setTimeout(() => g.world.run(C => rivivi(C, o.id)), 60); }, q); }
    el('div', 'card win full', `<div class="sp"><h3>Compagni incontrati</h3><div class="stelle">${Array.from({ length: Math.max(20, Object.keys(S.roster).length) }, (_, i) => { const id = Object.keys(S.roster)[i]; return `<div class="${id ? '' : 'no'}">${id ? esc(CHARS[id].full) : '· · ·'}</div>`; }).join('')}</div></div>`, main).dataset.sez = 'Compagni';
    el('div', 'card win full', `<div class="sp"><h3>Mappa delle scelte</h3>${conto() ? `<p>${conto()}</p>` : ''}${mappaScelte(esc)}</div>`, main).dataset.sez = 'Scelte';
    el('div', 'card win full', `<div class="sp"><h3>Ultime battute</h3>${ui.log.slice(-40).map(([n, t]) => n === '»' ? `<p><i>Hai scelto: ${esc(t)}</i></p>` : `<p>${n ? `<b style="color:var(--oro)">${esc(n)}</b> ` : ''}${n ? esc(t) : `<i>${esc(t)}</i>`}</p>`).join('') || '<p>Ancora niente.</p>'}</div>`, main).dataset.sez = 'Battute'; indice(main, main.querySelector('.schede'));
  }
  // Le cose facoltative pronte adesso (src/daffare.js): toccandone una le luci mostrano la strada, o si apre la scheda giusta
  // Prima quello che riguarda il posto in cui si è e le persone; il resto aspetta e, quando è tanto, sta piegato. Ogni tipo si può togliere dall'elenco
  function adesso(dentro = main) {
    const tutte = cose(), W = g.world, N = nascosti(); if (!tutte.length && !N.length) return; const s = el('div', 'card win full adesso', '<div class="sp"><h3>Che cosa c\'è adesso</h3></div>', dentro).firstElementChild; s.parentElement.dataset.sez = 'Adesso';
    const A = tutte.filter(q => q.ora), Q = tutte.filter(q => !q.ora), piega = Q.length > 2 && tutte.length > 5 || Q.length > 0 && N.length > 0, rifai = () => { const t = el('div'); adesso(t); const n = t.firstElementChild, d = n?.querySelector('details'); if (d) d.open = true; s.parentElement.replaceWith(...(n ? [n] : [])); };
    const righe = (L, su, togli) => { let prima = ''; for (const q of L) { if (q.g !== prima) el('h4', '', prima = q.g, su); const r = togli ? el('div', 'rg', '', su) : su, v = q.map && [q.map, q.id], va = v && g.mode === 'world' && meta(W, v);
      if (q.intanto) tasto(`<span>${esc(q.t)}</span><small>Guarda</small>`, '', () => { chiudiMenu(); setTimeout(() => guardaI(W, INTANTO.find(z => z.id === q.intanto)), 420); }, r); else if (q.chi) tasto(`<span>${esc(q.t)}</span><small>Apri</small>`, '', () => apriTecniche(q.chi), r); else if (va) tasto(`<span>${esc(q.t)}</span><small>Strada</small>`, '', () => { chiudiMenu(); setTimeout(() => strada(W, v), 80); }, r); else el('p', '', esc(q.t), r);
      if (togli) tasto('✕', 'no', () => { basta(q.k); rifai(); }, r).setAttribute('aria-label', 'Non mostrare più: ' + q.t); } };
    righe(A, s, piega); if (Q.length) { const d = piega ? el('details', 'calma', `<summary><b>Quando vuoi</b><small>${Q.length === 1 ? 'una cosa' : Q.length + ' cose'}</small></summary>`, s) : s; if (piega) el('p', 'nota', 'Non c\'è fretta: queste cose ti aspettano. Con ✕ togli dall\'elenco quello che non ti interessa.', d); righe(Q, d, piega); }
    if (N.length) tasto(`<span>Nascoste da te: ${N.length}</span><small>Rimetti</small>`, '', () => { rimetti(); rifai(); }, s);
  }
  // I favori chiesti per strada: che cosa manca, quelli fatti, quelli rimasti indietro. Se in giro c'è qualcuno che chiede una mano si dice solo dove
  // Più di due già chiusi stanno piegati: qui serve prima quello che c'è da fare
  const chiusi = (L, t) => L.length > 2 ? `<details class="lezione"><summary>${t}: ${L.length}</summary>${L.join('')}</details>` : L.join('');
  function incarichi() {
    const E = elenco(); if (!Object.values(E).some(L => L.length)) return; const riga = (q, cl, s) => `<div class="incarico ${cl}"><small>${s} · ${esc(q.dove)}</small><b>${esc(q.t)}</b><p>${esc(testo(q))}</p></div>`;
    el('div', 'card win full', `<div class="sp"><h3>Incarichi</h3>${E.nuovi.map(q => `<p class="voce"><i>Dicono che a ${esc(q.dove)} qualcuno cerchi una mano.</i></p>`).join('')}${E.corso.map(q => riga(q, 'on', 'In corso')).join('')}${chiusi(E.fatti.map(q => riga(q, 'ok', 'Concluso')), 'Conclusi')}${chiusi(E.persi.map(q => riga(q, 'no', 'Non più possibile')), 'Non più possibili')}</div>`, main).dataset.sez = 'Incarichi';
  }
  function gente() {
    const L = GRUPPI.flatMap(g => persone().filter(p => p.gruppo === g)); el('p', 'full nota', 'Dagli appunti di Aren. Le schede si allungano quando si scopre qualcosa.', main); lette(L);
    for (const g of GRUPPI) { const Q = L.filter(p => p.gruppo === g); if (!Q.length) continue; const c = el('div', 'full', `<h4>${g}</h4>`, main), r = el('div', 'facce', '', c); for (const p of Q) tasto(`${ritratto(p)}<span>${esc(p.nome || '. . .')}</span>${nuova(p) ? '<sup>nuovo</sup>' : ''}`, 'win', () => apri(L, L.indexOf(p), scheda), r); }
    pigri(main);
  }
  // Il tema di un compagno: suona finché si resta sulla sua scheda, poi torna la musica di prima
  function ascolta(id, dove) {
    const t = temaDi(id), prima = Audio.current, su = () => Audio.current === t, b = tasto('', 'btn tema', () => { Audio.music(su() ? prima : t); dice(); if (!su()) return; const q = setInterval(() => { if (b.isConnected && su()) return; clearInterval(q); if (su()) Audio.music(prima); }, 200); }, dove), dice = () => { b.textContent = su() ? 'Ferma la musica' : 'Ascolta il suo tema'; }; dice();
  }
  function scheda(p) { const prima = S.letto?.[p.k] || 0; leggi(p); const c = el('div', 'win full scheda', `${ritratto(p, 'grande')}<div class="sp"><small>${esc(p.ruolo)}</small><h3>${esc(p.nome || '. . .')}</h3>${righe(p, prima)}</div>`, main), i = c.querySelector('img'); if (i) i.src = portraitURL(p.look); if (S.roster[p.id] && temaDi(p.id)) ascolta(p.id, c.querySelector('.sp')); }
  function luoghi() {
    const L = CAPITOLI_MONDO.flatMap(g => mondo().filter(p => p.gruppo === g)); el('p', 'full nota', 'Quello che Aren ha imparato finora. Un luogo compare dopo averlo visto.', main); lette(L);
    for (const g of CAPITOLI_MONDO) { const Q = L.filter(p => p.gruppo === g); if (!Q.length) continue; const c = el('div', 'full', `<h4>${g}</h4>`, main), r = el('div', 'voci', '', c); for (const p of Q) tasto(`<span>${esc(p.nome)}</span>${nuova(p) ? '<sup>nuovo</sup>' : ''}`, 'win', () => apri(L, L.indexOf(p), v => { const prima = S.letto?.[v.k] || 0; leggi(v); el('div', 'win full scheda', `<div class="sp"><small>${esc(v.gruppo)}</small><h3>${esc(v.nome)}</h3>${righe(v, prima)}</div>`, main); }), r); }
  }
  // Il bestiario: chi si è già battuto ha la figura e le note, gli altri sono solo un posto vuoto
  const figura = (v, cl = '') => v.e.spr ? `<canvas class="bestia ${cl}" data-c="${v.e.spr}"></canvas>` : ritratto({ id: v.id, look: v.e.look }, cl);
  const disegna = box => box.querySelectorAll('canvas[data-c]').forEach(c => { const s = sprite(c.dataset.c + ':idle'); if (!s) return; c.width = s.width; c.height = s.height; c.getContext('2d').drawImage(s, 0, 0); });
  function bestiario() {
    const L = bestie(), piene = L.filter(v => !v.manca).length; el('p', 'full nota', `Chi ci ha sbarrato la strada, secondo Aren. Voci aperte: <b>${L.length} di ${BESTIE.length}</b>, complete ${piene}. Incontrandoli più volte le note si allungano.`, main); lette(L);
    for (const g of capitoli()) { const c = el('div', 'full', `<h4>Capitolo ${g.n}</h4>`, main), r = el('div', 'facce', '', c); for (const v of g.voci) if (v.q) tasto(`${figura(v)}<span>${esc(v.e.name)}</span>${nuova(v) ? '<sup>nuovo</sup>' : ''}`, 'win', () => apri(L, L.findIndex(q => q.id === v.id), bestia), r); else el('div', 'ignota', '<i class="senza">?</i><span>· · ·</span>', r); }
    if (presi()) el('div', 'card win full', `<div class="sp"><h3>Pescati</h3><p>Prese diverse: <b>${presi()} di ${PESCI.length}</b></p>${Object.entries(LUOGHI).filter(([k]) => presi(k)).map(([k, L]) => `<h4>${esc(L.nome)}</h4>${PESCI.filter(q => q.luogo === k).map(q => S.pesci[q.id] ? `<div class="incarico ok"><small>Misura migliore: ${S.pesci[q.id]} cm</small><b>${esc(q.n)}</b><p>${esc(q.d)}</p></div>` : '<div class="incarico no"><b>· · ·</b><p>Da pescare.</p></div>').join('')}`).join('')}</div>`, main);
    disegna(main); pigri(main);
  }
  function bestia(v) {
    const prima = S.letto?.[v.k] || 0, e = v.e; leggi(v); const riga = (t, x) => `<div><small>${t}</small><span>${x}</span></div>`, tutto = !v.manca;
    const c = el('div', 'win full scheda', `${figura(v, 'grande')}<div class="sp"><small>Capitolo ${v.cap}${e.boss ? ' · Capo' : ''}</small><h3>${esc(e.name)}</h3>${righe(v, prima)}</div>`, main), i = c.querySelector('img'); if (i) i.src = portraitURL(e.look); disegna(c);
    el('div', 'win full dati', `${riga('Punto debole', e.weak ? `<b style="color:${ELEM[e.weak][1]}">${ELEM[e.weak][0]}</b>` : 'Nessuno')}${riga('Battuti', v.q)}${tutto ? `${riga('Che cosa sa fare', [...new Set(e.sk.map(([k]) => k))].map(k => `<span class="mo">${esc(SKILLS[k].name)}<small>${effetti(SKILLS[k]).join(' · ')}</small></span>`).join(''))}${e.nota ? riga('Abitudini', esc(e.nota)) : ''}${e.drop ? riga('Può lasciare', esc(ITEMS[e.drop[0]].name)) : ''}` : riga('Il resto', `Da scoprire: ne ${v.manca === 1 ? 'manca ancora uno' : `mancano ancora ${v.manca}`}.`)}`, main);
  }
  function pagine() {
    const L = PAGINE.filter(p => trovata(p.id)), M = mancanti(), F = S.flags, cap = F.cap5 ? 5 : F.cap4 ? 4 : F.cap3 ? 3 : F.cap2 ? 2 : 1;
    el('div', 'full nota', `<p>Fogli che la gente ha perso, nascosto o lasciato lì apposta. Trovati: <b>${L.length} di ${PAGINE.length}</b>.</p>${M.length ? `<p>Fra i posti che conosci manca ancora qualcosa a: ${M.map(([n, q]) => esc(n) + (q > 1 ? ` (${q})` : '')).join(' · ')}.</p>` : ''}`, main);
    if (letti().length) { const r = el('div', 'voci', '', el('div', 'full', `<h4>Libri: ${letti().length} di ${LIBRI.length}</h4>`, main)); for (const b of LIBRI) if (letto(b.id)) tasto(`<span>${esc(b.t)}<small>${esc(b.di)}</small></span>`, 'win libro', () => sfoglia(b), r).style.setProperty('--ink', b.c); else el('div', 'vuoto', '· · ·', r); }
    const Z = avuti(); if (Z.length) { const r = el('div', 'schizzi', '', el('div', 'full', `<h4>Schizzi: ${quanteS()} ${quanteS() === 1 ? 'scatola trovata' : 'scatole trovate'} di ${SCHIZZI.length}</h4>`, main)); for (const q of Z) tasto(`<img src="quadri/z_${q.id}.webp" alt=""><span>${ne(q.id) > 1 ? esc(q.t) : 'Da riconoscere'}</span>`, 'win' + (ne(q.id) > 1 ? ' ok' : ''), () => guardaS(q), r); }
    const po = lettereD(); if (po.length) { const r = el('div', 'voci', '', el('div', 'full', `<h4>Lettere senza mittente: ${po.length} di ${LETTERE.length}</h4>`, main)); po.forEach((q, i) => tasto(`<span>${esc(q.a)}<small>${q.chi ? 'La mano di ' + esc(q.chi) : 'Mano sconosciuta'}</small></span>`, 'win', () => apri(po, i, z => el('div', 'carta full', `<h3>${esc(z.a)}</h3>${z.txt.split('\n').map(t => `<p>${esc(t)}</p>`).join('')}<p>N. ${z.n}${z.chi ? ' · ' + esc(z.chi) : ''}</p>`, main)), r)); }
    for (let k = 1; k <= 5; k++) { const Q = PAGINE.filter(p => p.cap === k); if (k > cap && !Q.some(p => trovata(p.id))) continue; const c = el('div', 'full', `<h4>Capitolo ${k}</h4>`, main), r = el('div', 'voci', '', c); for (const p of Q) if (trovata(p.id)) tasto(`<span>${esc(p.t)}</span>`, 'win', () => apri(L, L.indexOf(p), q => el('div', 'carta full', foglio(q), main)), r); else el('div', 'vuoto', '· · ·', r); }
  }
  mostra();
}
