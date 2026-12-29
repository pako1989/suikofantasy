// Le schermate dei salvataggi e delle storie: Carica partita e Altre storie nel titolo, Salva nel menu di gioco. Qui niente trama.
import { S, peek, save, elimina, copia, alSicuro, capitolo, chiave, VERSION, POSTI, DEL_GIOCO, CAPITOLI, MAX_PROFILI, profili, profiloAttivo, usaProfilo, nuovoProfilo, rinominaProfilo, eliminaProfilo, nelProfilo } from './state.js';
import { STORIE, storia, finita, finiVisti, riuscita, primaDi } from './data/storie.js';
import { tappe, riparti } from './tappe.js';
import { ILLUSTRAZIONI } from './data/illustrazioni.js';
import { CHARS } from './data/chars.js';
import { MAPS } from './data/maps.js';
import { LOOKS } from './data/looks.js';
import { miniatura, portraitURL } from './art/portraits.js';
import { ui, el, esc } from './ui.js';
import { Audio } from './audio.js';
const PRINCIPALE = 'Il Centesimo Rintocco', TUTTI = [...DEL_GIOCO, ...POSTI, ...CAPITOLI];
const nomePosto = p => ({ auto: 'Automatico', 1: 'Ultimo riposo', prima: 'Partita precedente' })[p] || (p[0] === 'p' ? 'Posto ' + p.slice(1) : 'Inizio del capitolo ' + p.slice(1));
const nomeStoria = id => id ? storia(id)?.nome || id : PRINCIPALE;
const tasto = (t, f, p, cls = '') => { const b = el('button', 'btn ' + cls, t, p); b.onclick = () => { Audio.sfx('ok'); f(); }; return b; };
const chiedi = (q, L) => ui.choose(q, L, { menu: 1 });
const ore = s => `${Math.floor((+s || 0) / 3600)} h ${String(Math.floor((+s || 0) / 60) % 60).padStart(2, '0')} min`;
const quando = w => { if (!w) return ''; const d = new Date(w), g = n => { const x = new Date(); x.setDate(x.getDate() - n); return x.toDateString() === d.toDateString(); }, h = d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }); return (g(0) ? 'oggi' : g(1) ? 'ieri' : d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })) + ' alle ' + h; };
const dove = d => [capitolo(d) ? 'Capitolo ' + capitolo(d) : '', d.flags?.finita ? 'Storia finita' : MAPS[d.map]?.name].filter(Boolean).join(' · ');
// I salvataggi di una storia, come [posto, partita]
const presenti = (id, posti = TUTTI) => posti.map(p => [p, peek(chiave(p, id))]).filter(q => q[1]);
const recente = L => L.reduce((a, b) => !a || (b[1].when || 0) > (a[1].when || 0) ? b : a, null);
// Da dove riprende «Continua»: il salvataggio più recente di una storia, o di tutte. Le storie già finite non contano
export const ultimo = id => { const q = recente(presenti(id, ['auto', '1', ...POSTI, 'prima']).filter(q => !q[1].flags?.finita)); return q && { k: chiave(q[0], id), d: q[1], storia: id }; };
export const ultimoDiTutti = () => [undefined, ...STORIE.map(s => s.id)].map(ultimo).filter(Boolean).reduce((a, b) => !a || (b.d.when || 0) > (a.d.when || 0) ? b : a, null);
export const riassunto = u => `${u.storia ? esc(nomeStoria(u.storia)) + ' · ' : ''}${esc(dove(u.d))} · ${ore(u.d.time)}`;
export const cisono = () => [undefined, ...STORIE.map(s => s.id)].some(id => presenti(id).length);
const libero = id => POSTI.find(p => !peek(chiave(p, id)));

function carta(main, titolo, d) {
  const c = el('div', 'win salva' + (d ? '' : ' vuoto'), `<header><h3>${titolo}</h3>${d ? `<small>${quando(d.when)}</small>` : ''}</header>`, main); if (!d) { el('p', '', 'Libero', c); return c; }
  const G = (d.party || []).filter(k => CHARS[k] && LOOKS[k]), lv = Math.max(0, ...G.map(k => +d.roster[k]?.lv || 0));
  el('div', 'dove', `<div class="volti">${G.map(k => `<img alt="${esc(CHARS[k].name)}" src="${miniatura(k)}">`).join('')}</div><p><b>${esc(dove(d))}</b><span>Livello ${lv} · ${ore(d.time)}</span></p>`, c); if (d.obj) el('p', 'ob', esc(d.obj), c); return c;
}
// Le azioni meno usate stanno dietro «Altro», così sulla scheda resta un solo gesto importante
async function altro(id, p, d, rifai) {
  const k = chiave(p, id), l = libero(id), A = []; if (l) A.push([`Copia nel ${nomePosto(l).toLowerCase()}`, () => { ui.toast(copia(d, chiave(l, id)) ? 'Partita copiata.' : NO); rifai(); }]);
  if (self === top) A.push(['Esporta in un file', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' })); a.download = `suikofantasy-${id || 'salvataggio'}-${p}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }]);
  A.push(['Elimina', async () => { if (await chiedi(`Eliminare «${nomePosto(p)}» (${dove(d)}, ${ore(d.time)})? Non si può recuperare.`, ['Tieni', 'Elimina']) === 1) { elimina(k); rifai(); } }]);
  const n = await chiedi(`${nomePosto(p)}: ${dove(d)}`, [...A.map(q => q[0]), 'Indietro']); A[n]?.[1]();
}
const NO = 'Questo browser non permette di salvare. Usa Altro, Esporta.';
// Un file importato va in un posto libero della sua storia; se sono tutti pieni si sceglie quale sostituire
function importa(poi) {
  const f = document.createElement('input'); f.type = 'file'; f.accept = '.json,application/json'; f.onchange = async () => {
    let d; try { d = JSON.parse(await f.files[0].text()); if (!d.v || d.v > VERSION || !d.roster || !MAPS[d.map] || !Array.isArray(d.party) || (d.storia && !storia(d.storia))) throw 0; } catch { return ui.toast('Questo file non è un salvataggio valido.'); }
    let p = libero(d.storia); if (!p) { const n = await chiedi('I posti sono tutti pieni. Quale sostituire?', [...POSTI.map(q => `${nomePosto(q)}: ${dove(peek(chiave(q, d.storia)))}`), 'Nessuno']); p = POSTI[n]; if (!p) return; }
    ui.toast(copia(d, chiave(p, d.storia)) ? `Salvataggio importato nel ${nomePosto(p).toLowerCase()}.` : NO); poi(d.storia);
  }; f.click();
}
function elenco(main, titolo, L, id, vai, rifai, cls) { if (!L.length) return; el('h4', 'full', titolo, main); for (const [p, d] of L) { const r = el('div', 'row', '', carta(main, nomePosto(p), d)); tasto('Carica', () => vai(chiave(p, id)), r, cls); tasto('Altro', () => altro(id, p, d, rifai), r); } }

// Titolo, «Carica partita»: una linguetta per ogni storia già cominciata
export function carica(main, vai, id = ultimoDiTutti()?.storia) {
  const mostra = q => { const y = q === id ? main.scrollTop : 0; id = q; main.innerHTML = '';
    const C = [undefined, ...STORIE.map(s => s.id)].filter(s => !s || presenti(s).length); if (C.length > 1) { const r = el('div', 'full schede', '', main); for (const s of C) { const b = el('button', s === id ? 'on' : '', esc(nomeStoria(s)), r); b.onclick = () => { Audio.sfx('ok'); mostra(s); }; } }
    const rifai = () => mostra(id); if (!presenti(id).length) el('p', 'full nota', 'Nessun salvataggio, per ora.', main);
    elenco(main, 'I tuoi posti', presenti(id, POSTI), id, vai, rifai, 'pri'); elenco(main, 'Salvati dal gioco', presenti(id, DEL_GIOCO), id, vai, rifai, 'pri'); elenco(main, 'Inizio dei capitoli', presenti(id, CAPITOLI), id, vai, rifai, 'pri');
    tasto('Importa da file', () => importa(mostra), el('div', 'full row', '', main)); main.scrollTop = y; }; mostra(id);
}
// Titolo, «Profilo»: chi vuole ricominciare senza toccare le partite di prima ne apre uno nuovo. entra(): il profilo è cambiato, si torna al titolo
export function sceltaProfilo(main, entra) {
  const rifai = () => { const y = main.scrollTop; main.innerHTML = ''; sceltaProfilo(main, entra); main.scrollTop = y; }, in_ = profiloAttivo().id;
  const usa = id => { if (!usaProfilo(id)) return ui.toast(NO); entra(); ui.toast(`Ora giochi con «${profiloAttivo().n}».`); };
  el('p', 'full nota', 'Ogni profilo ha le sue partite, i suoi finali e le sue storie aperte. Per ricominciare da capo, creane uno nuovo: gli altri restano come sono, e ci torni quando vuoi. Le opzioni valgono per tutti.', main);
  for (const q of profili()) {
    const { u, n } = nelProfilo(q.id, () => ({ u: ultimoDiTutti(), n: STORIE.filter(s => finita(s.id)).length })), qui = q.id === in_;
    const c = el('div', 'win salva profilo' + (qui ? ' qui' : ''), `<header><h3>${esc(q.n)}</h3><small>${qui ? '✓ In uso' : u ? quando(u.d.when) : ''}</small></header><p>${u ? riassunto(u) : cisonoIn(q.id) ? 'Nessuna partita in corso' : 'Ancora vuoto'}</p>${n ? `<p>Altre storie finite: ${n}</p>` : ''}`, main), r = el('div', 'row', '', c);
    if (!qui) tasto('Usa', () => usa(q.id), r, 'pri');
    tasto('Rinomina', () => { const h = c.querySelector('h3'); r.innerHTML = ''; h.innerHTML = ''; const i = el('input', '', '', h); i.type = 'text'; i.maxLength = 20; i.value = q.n; i.setAttribute('aria-label', 'Nome del profilo'); const fatto = () => { if (rinominaProfilo(q.id, i.value)) rifai(); else i.focus(); }; i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') fatto(); if (e.key === 'Escape') rifai(); }; tasto('Annulla', rifai, r); tasto('Conferma', fatto, r, 'pri'); i.focus(); i.select(); }, r);
    if (!qui) tasto('Elimina', async () => { if (await chiedi(`Eliminare «${q.n}»${u ? ` (${dove(u.d)}, ${ore(u.d.time)})` : ''}? Spariscono tutte le sue partite e i suoi finali, e non si possono recuperare.`, ['Tieni', 'Elimina']) === 1) { eliminaProfilo(q.id); rifai(); } }, r);
  }
  if (profili().length < MAX_PROFILI) tasto('Nuovo profilo', () => { const id = nuovoProfilo(); if (id) usa(id); else ui.toast(NO); }, el('div', 'full row', '', main), 'pri');
}
const cisonoIn = id => nelProfilo(id, cisono);
// Menu di gioco, «Salva»: i posti della storia in corso
export function salva(main, g, vai) {
  const id = S.storia, rifai = () => { const y = main.scrollTop; main.innerHTML = ''; salva(main, g, vai); main.scrollTop = y; };
  const carico = async k => { if (await chiedi('Caricare questa partita? Quella di adesso resta fra i salvataggi, alla voce «Partita precedente».', ['Resta qui', 'Carica']) === 1) vai(k); };
  el('p', 'full nota', 'Il gioco salva da solo a ogni cambio di zona e quando riposi a un cristallo. Qui conservi i momenti a cui vuoi tornare.', main);
  for (const p of POSTI) { const d = peek(chiave(p, id)), c = carta(main, nomePosto(p), d), r = el('div', 'row', '', c); tasto(d ? 'Sovrascrivi' : 'Salva qui', async () => { if (d && await chiedi(`Sostituire il ${nomePosto(p).toLowerCase()} (${dove(d)}, ${ore(d.time)}) con la partita di adesso?`, ['Annulla', 'Sostituisci']) !== 1) return; g.keep(); const ok = save(p, 'auto'); Audio.sfx('save'); ui.toast(ok ? `Partita salvata nel ${nomePosto(p).toLowerCase()}.` : NO); rifai(); }, r, p === libero(id) ? 'pri' : ''); if (d) { tasto('Carica', () => carico(chiave(p, id)), r); tasto('Altro', () => altro(id, p, d, rifai), r); } }
  elenco(main, 'Salvati dal gioco', presenti(id, DEL_GIOCO), id, carico, rifai); elenco(main, 'Inizio dei capitoli', presenti(id, CAPITOLI), id, carico, rifai);
  const r = el('div', 'full row', '', main); tasto('Importa da file', () => importa(rifai), r); if (self === top) tasto('Esporta la partita di adesso', () => { g.keep(); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `suikofantasy-${id || 'salvataggio'}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }, r);
}
// Prima di ricominciare una storia: se la partita in corso non è in nessun posto, propone di conservarla
export async function ricomincia(id) {
  const d = peek(chiave('auto', id)); if (!d || d.flags?.finita) return true; const l = libero(id), sicura = alSicuro(d, id, POSTI), q = `Cominciare da capo? La partita in corso è ferma qui: ${dove(d)}, ${ore(d.time)}.`;
  if (sicura || !l) return await chiedi(q + (sicura ? ' È già al sicuro in uno dei tuoi posti.' : ' La ritrovi in «Carica partita», alla voce «Partita precedente».'), ['Annulla', 'Comincia da capo']) === 1;
  const n = await chiedi(q, [`Conservala nel ${nomePosto(l).toLowerCase()} e comincia`, 'Comincia senza conservarla', 'Annulla']); if (n === 0 && !copia(d, chiave(l, id))) ui.toast(NO); return n < 2;
}
// I finali già visti di una storia, o la sua impresa
export function fini(s, c) {
  if (s.fini) { const F = finiVisti(s.id), k = F.filter(Boolean).length; return el('p', 'fini', `<b>Finali visti: ${k || 'almeno 1'} su ${F.length}</b>${F.map(t => t ? `<span>${esc(t)}</span>` : '<span class="no">Da scoprire</span>').join('')}`, c); }
  if (s.impresa) return el('p', 'fini', `<b>Impresa</b><span${riuscita(s.id) ? '' : ' class="no"'}>${riuscita(s.id) ? esc(s.impresa) : 'Si può finire ancora meglio'}</span>`, c);
}
// I pulsanti di una storia aperta: li usano «Altre storie» e l'atlante
export function tasti(s, c, o) {
  const u = ultimo(s.id), r = el('div', 'row', '', c); if (u) tasto('Continua', () => o.vai(u.k), r, 'pri');
  tasto(u || finita(s.id) ? 'Ricomincia' : 'Comincia', async () => { if (await ricomincia(s.id)) o.comincia(s.id); }, r, u ? '' : 'pri'); if (o.tappe && finita(s.id) && tappe(s.id).length) tasto('Riparti da…', () => o.tappe(s.id), r); if (presenti(s.id).length) tasto('Salvataggi', () => o.salvataggi(s.id), r);
}
// «Riparti da…»: i segnalibri dell'ultimo giro finito di una storia. Si vedono solo cose già lette: chi gioca le ha appena vissute
export function ripartenze(main, id, vai) {
  const L = tappe(id), s = storia(id); el('p', 'full nota', `«${esc(s.nome)}»: scegli da dove riprendere. Quello che era successo prima resta com'era, e da lì puoi cambiare strada. I tuoi salvataggi non si toccano.`, main); let n = '';
  // «Uscire? Sì» non dice niente a chi cerca la scelta che conta: si tace, se in quella scena ce n'erano altre
  const scelte = q => { const L = q.filter(([, r]) => !/^(Sì(,.{0,20})?|È ora|In scena!)$/.test(r)); return L.length ? L : q; };
  L.forEach((t, i) => { const q = t.q && scelte(t.q); if (t.n !== n) el('h4', 'full', esc(n = t.n), main);
    const c = el('div', 'win salva tappa', `<header><h3>${esc(t.q ? 'Prima di una scelta' : 'Dall\'inizio')}</h3><small>${esc(MAPS[t.m]?.name || '')}</small></header>${q ? q.slice(0, 4).map(([q, r]) => `<p>${esc(q)}<br><b>Avevi scelto: ${esc(r)}</b></p>`).join('') + (q.length > 4 ? `<p>${q.length > 5 ? `E altre ${q.length - 4} scelte.` : 'E un\'altra scelta.'}</p>` : '') : t.o ? `<p class="ob">${esc(t.o)}</p>` : ''}`, main);
    tasto('Riparti da qui', () => { const k = riparti(id, i); if (k) vai(k); else ui.toast(NO); }, el('div', 'row', '', c), t.q ? '' : 'pri'); });
}
// Titolo, «Altre storie». o: { vai(chiave), comincia(id), salvataggi(id) }
export function altreStorie(main, o) {
  el('p', 'full nota', 'Ognuna ha i suoi salvataggi e si gioca anche senza conoscere il gioco. Quelle che parlano della storia principale si aprono da sole dopo un finale.', main);
  // A che punto è una storia: 0 mai finita, 1 conclusa almeno una volta, 2 completa (tutti i finali, o l'impresa)
  const punto = s => !finita(s.id) ? 0 : (s.fini ? finiVisti(s.id).every(Boolean) : s.impresa ? riuscita(s.id) : true) ? 2 : 1, P = STORIE.map(punto), quante = n => P.filter(q => q >= n).length;
  if (quante(1)) el('p', 'full conto', `<b class="fin">✓ Concluse ${quante(1)} su ${STORIE.length}</b><b class="tot">★ Complete ${quante(2)}</b>`, main);
  const filtri = el('div', 'schede full', '', main), L = [], sorte = el('div', 'row full', '', main);
  for (const s of STORIE) {
    const si = s.aperta(), u = si && ultimo(s.id), pu = si ? punto(s) : 0, c = el('div', 'win salva storia' + (si ? ['', ' finita', ' completa'][pu] : ' chiusa'), `<div class="testa">${si ? `<figure><img alt="" loading="lazy" src="${ILLUSTRAZIONI['a_' + s.id] ? `quadri/c_${s.id}.webp` : portraitURL(s.eroe, 'n')}">${pu ? `<figcaption>${pu === 2 ? '★ Completa' : '✓ Conclusa'}</figcaption>` : ''}</figure>` : ''}<div><header><h3>${esc(s.nome)}</h3><small>${!si ? 'Chiusa' : u ? 'In corso' : pu ? '' : 'Nuova'}</small></header><p>${si ? esc(s.d) : s.chiusa || 'Racconta cose che il gioco vuole dirti per primo. Si apre da sola quando arrivi a un finale, uno qualsiasi.'}</p></div></div>`, main); L.push([c, u ? 'corso' : si && !pu ? 'nuova' : '', ['', 'manca', 'tutta'][pu]]); if (!si) continue; const pr = !u && !pu && primaDi(s); if (pr) el('p', 'prima', `Meglio dopo «${esc(pr.nome)}»`, c);
    if (finita(s.id)) fini(s, c); if (u) el('p', 'ob', `${esc(dove(u.d))} · ${ore(u.d.time)}${u.d.obj ? '<br>' + esc(u.d.obj) : ''}`, c); tasti(s, c, o);
  }
  // Chi non sa che cosa giocare: ne propone una fra quelle in vista, prima le mai finite, mai due volte la stessa di fila
  let detta = null; tasto('Scegli tu per me', () => {
    const V = L.map(([c], i) => [c, i]).filter(([c, i]) => !c.hidden && STORIE[i].aperta() && c !== detta), N = V.filter(([, i]) => !P[i] && !primaDi(STORIE[i])), Q = N.length ? N : V; if (!Q.length) return ui.toast('Qui non ce ne sono altre');
    detta?.classList.remove('scelta'); detta = Q[Math.floor(Math.random() * Q.length)][0]; detta.classList.add('scelta'); detta.scrollIntoView({ block: 'center' }); detta.querySelector('.row .btn')?.focus({ preventScroll: true });
  }, sorte);
  const mostra = k => { for (const [c, ...q] of L) c.hidden = !!k && !q.includes(k); main.scrollTop = 0; }, V = [['Tutte', ''], ...[['In corso', 'corso'], ['Da scoprire', 'nuova'], ['Da completare', 'manca'], ['Complete', 'tutta']].filter(([, k]) => L.some(q => q.includes(k)) && L.some(q => !q.includes(k)))];
  const T = V.map(([n, k]) => { const b = el('button', k ? '' : 'on', n, filtri); b.setAttribute('aria-pressed', !k); b.onclick = () => { Audio.sfx('ok'); T.forEach(q => { q.classList.toggle('on', q === b); q.setAttribute('aria-pressed', q === b); }); mostra(k); }; return b; });
}
