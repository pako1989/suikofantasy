// I finali da leggere con calma: la schermata che resta aperta a storia finita, le pagine da rileggere dal titolo e gli indizi per i finali che mancano.
// I testi sono in data/epiloghi.js. Un finale non ancora visto non mostra né titolo né racconto: solo il suo indizio. Prova: test/finali.cjs.
import { EPILOGHI, INDIZI, PRINCIPALI } from './data/epiloghi.js';
import { FINALI, visti } from './data/finali.js';
import { STORIE, storia, finita, finiVisti, riuscita } from './data/storie.js';
import { ILLUSTRAZIONI } from './data/illustrazioni.js';
import { tappe } from './tappe.js';
import { fine, cScena, leggiScena } from './scena.js';
import { ui, el, esc } from './ui.js';
import { Audio } from './audio.js';
import { portraitURL } from './art/portraits.js';
const NOME = 'Il Centesimo Rintocco', par = t => t.split(/\n\s*\n/).map(p => `<p>${esc(p).replace(/\*([^*]+)\*/g, '<em>$1</em>')}</p>`).join('');
// Le voci di una storia finita: { n, t: titolo, si: già vista }. id 'gioco': la storia principale
export function voci(id) {
  if (id === 'gioco') { const f = visti().f || {}; return PRINCIPALI.map(n => ({ n, t: FINALI[n], si: !!f[n] })); }
  const s = storia(id); if (s.fini) { const F = finiVisti(id); return s.fini.map((t, n) => ({ n, t, si: !!F[n] })); }
  const L = [{ n: 0, t: 'Il finale', si: finita(id) }]; if (s.impresa) L.push({ n: 1, t: s.impresa, si: riuscita(id) }); return L;
}
export const racconto = (id, n) => { const e = id === 'gioco' ? EPILOGHI[n] : EPILOGHI[id]; return [e.c, id === 'gioco' ? e.f[0] : e.f ? e.f[n] : n ? e.imp : ''].filter(Boolean).join('\n\n'); };
export const indizio = (id, n) => id === 'gioco' ? INDIZI[n][0] : INDIZI[id][storia(id).fini ? n : 0];
const nome = id => id === 'gioco' ? NOME : storia(id).nome;
// I pulsanti dei finali: quelli visti si rileggono, gli altri danno un indizio
export function tastiFinali(id, c, o = {}) {
  const V = voci(id), k = V.filter(v => v.si).length, s = id !== 'gioco' && storia(id), quanti = !s || s.fini, p = el('div', 'fini', quanti ? `<b>Finali visti: ${k || 'almeno 1'} su ${V.length}</b>` : s.impresa ? '<b>Il finale e l\'impresa</b>' : '<b>Il finale</b>', c);
  for (const v of V) { const b = el('button', v.si ? '' : 'no', v.si ? esc(v.t) : quanti ? 'Da scoprire' : 'Si può finire ancora meglio', p); b.dataset.n = v.n; b.setAttribute('aria-label', v.si ? `Rileggi il finale «${v.t}»` : 'Un indizio per un finale che non hai visto'); b.onclick = () => { Audio.sfx('ok'); apriFinale(id, v.n, o); }; }
  if (quanti && !k) el('small', '', 'L\'hai finita prima che il gioco ricordasse quale finale avevi visto: rivedendolo comparirà qui.', p); return p;
}
// Le battute registrate, come in «Rileggi»
const battute = L => L.map(r => r.length === 3 ? `<p class="crt"><b>${esc(r[1])}</b>${r[2] ? esc(r[2]) : ''}</p>` : r[0] === '»' ? `<p class="sc">Hai scelto: ${esc(r[1])}</p>` : `<p${r[0] ? '' : ' class="nr"'}>${r[0] ? `<b>${esc(r[0])}</b>` : ''}${esc(r[1])}</p>`).join('');
// La storia principale: chi c'era e com'è andata quella partita (data/ricordo.js)
function viaggio(r, m) {
  if (!r) return; const s = el('section', 'viag', `<h3>${esc(r.t)}</h3><p>${esc(r.d)}</p>${r.n ? `<p class="esito">${esc(r.n)}</p>` : ''}`, m);
  for (const [k, n, t] of r.L) el('div', k ? 'cp' : 'cp vuoto', `${k ? `<img alt="" src="${portraitURL(k)}">` : '<i></i>'}<p>${n ? `<b>${esc(n)}</b>` : ''}${esc(t)}</p>`, s);
}
// Una pagina a tutto schermo. o: { fine: righe da mostrare a storia appena finita, tappe(id) }
function pagina(id, n, o, poi) {
  const v = voci(id).find(q => q.n === n), si = o.fine || v.si, d = el('div', '#epilogo' + (o.fine ? ' fine' : ''), '<article><main tabindex="-1"></main><footer></footer></article>', ui.root), m = d.querySelector('main'), f = d.querySelector('footer'); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', `${nome(id)}: ${si ? v.t : 'un indizio'}`);
  const img = ILLUSTRAZIONI['a_' + id] ? `quadri/c_${id}.webp` : ''; el('header', '', `${img ? `<img alt="" src="${img}">` : ''}<div><small>${esc(nome(id))}</small><h2>${si ? esc(v.t) : 'Un finale da scoprire'}</h2></div>`, m);
  for (const t of o.fine || []) el('p', 'esito', esc(t), m);
  const via = () => { removeEventListener('keydown', tasti, true); d.remove(); poi(); }, tasti = e => { if (!d.isConnected) return removeEventListener('keydown', tasti, true); if (/^Arrow(Up|Down)$/.test(e.code)) { m.scrollTop += e.code === 'ArrowUp' ? -70 : 70; e.preventDefault(); } else if (e.code === 'Escape' && !o.fine) { e.preventDefault(); Audio.sfx('no'); via(); } e.stopPropagation(); }; addEventListener('keydown', tasti, true);
  if (si) {
    el('section', '', `<h3>Com'è andata a finire</h3>${par(racconto(id, n))}`, m);
    if (id === 'gioco') viaggio(visti().viaggi?.[n], m);
    if (cScena(id, n)) { const b = el('button', 'btn', 'Rileggi l\'ultima scena', m); b.setAttribute('aria-expanded', 'false'); b.onclick = async () => { Audio.sfx('ok'); const q = m.querySelector('.scn'); if (q) { q.remove(); b.textContent = 'Rileggi l\'ultima scena'; b.setAttribute('aria-expanded', 'false'); return; } b.disabled = true; const L = await leggiScena(id, n); b.disabled = false; if (!L) return ui.toast('Questa scena non si riesce più a leggere.'); const s = el('section', 'scn', battute(L)); b.after(s); b.textContent = 'Chiudi l\'ultima scena'; b.setAttribute('aria-expanded', 'true'); b.scrollIntoView({ block: 'start' }); }; }
    else if (!o.fine) el('p', 'nota', 'Le battute dell\'ultima scena non ci sono: il gioco le conserva dalla versione 0.156. Se rigiochi questo finale le trovi qui.', m);
  } else el('section', '', `<h3>Un indizio</h3>${par(indizio(id, n))}`, m);
  // A storia appena finita, gli indizi per gli altri finali: solo se si aprono
  const manca = o.fine ? [...new Set(voci(id).filter(q => !q.si).map(q => indizio(id, q.n)))] : []; if (manca.length) el('details', '', `<summary>${manca.length > 1 ? 'Qualche indizio sui finali' : 'Un indizio sul finale'} che non hai visto</summary>${manca.map(par).join('')}`, m);
  if (!si && o.tappe && id !== 'gioco' && tappe(id).length) { const b = el('button', 'btn pri', 'Riparti da…', f); b.onclick = () => { Audio.sfx('ok'); via(); o.tappe(id); }; }
  const b = el('button', 'btn chiudi' + (o.fine ? ' pri' : ''), o.fine ? 'Torna al titolo' : 'Chiudi', f); b.onclick = () => { Audio.sfx(o.fine ? 'ok' : 'no'); via(); };
  // Chi stava ancora toccando per andare avanti non deve chiuderla per sbaglio
  if (o.fine) { for (const q of d.querySelectorAll('button')) q.disabled = true; setTimeout(() => { for (const q of d.querySelectorAll('button')) q.disabled = false; }, 900); } m.focus({ preventScroll: true }); return d;
}
export const apriFinale = (id, n, o = {}) => { document.getElementById('epilogo')?.remove(); return pagina(id, n, { tappe: o.tappe }, () => {}); };
// A storia finita: resta finché non la si chiude. I cartelli di chiusura che passano da soli si ritrovano qui
export function schermataFine() {
  const { id, n } = fine.ora, k = id === 'gioco' ? n : storia(id).fini ? n : +!!n, L = []; for (let i = ui.scena.length - 1; i >= 0 && ui.scena[i].length === 3; i--) L.unshift(ui.scena[i]);
  const t = voci(id).find(v => v.n === k).t, R = id === 'gioco' ? L.filter(r => /^(Altre storie|Il mondo dopo)$/.test(r[1]) || /^Finali visti/.test(r[2])).map(r => /^Finali/.test(r[2]) ? r[2] : `${r[1]}: ${r[2][0].toLowerCase()}${r[2].slice(1)}`) : L.map(r => (r[1] === nome(id) || r[1] === t || /^(Il mondo dopo|Cose spaiate|Grazie|Il centesimo rintocco|Uno\.|Di quello)/.test(r[1]) ? r[2] : `${r[1]}. ${r[2]}`).replace(t, '').replace(/^(Finale|Fine( del capitolo \w+)?)\s*[:.]?\s*/, '').replace(/^[.\s]+/, '')).filter(r => /\d/.test(r) || /asciutti/.test(r));
  return new Promise(r => pagina(id, k, { fine: R }, r));
}
// Titolo, «Finali»: quelli della storia principale e di ogni storia finita
export const haFinali = () => Object.keys(visti().f || {}).length > 0 || STORIE.some(s => finita(s.id));
export function paginaFinali(main, o) {
  el('p', 'full nota', 'Tocca un finale per rileggere com\'è andata. Per quelli che mancano c\'è un indizio, senza dirti che cosa succede.', main);
  for (const id of [...(Object.keys(visti().f || {}).length ? ['gioco'] : []), ...STORIE.filter(s => finita(s.id)).map(s => s.id)]) { const c = el('div', 'win salva finale', `<header><h3>${esc(nome(id))}</h3></header>`, main); c.dataset.id = id; tastiFinali(id, c, o); }
}
