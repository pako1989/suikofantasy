// L'atlante del mondo, dal titolo: una carta da trascinare e ingrandire, con un segno per ogni luogo delle storie.
// Un luogo mai visto è un punto di domanda. Di una storia mai giocata si vede il disegno a matita; quando finisce, il luogo si accende e racconta com'è adesso, secondo il finale.
// Posti e testi in src/data/mondo.js; la carta di fondo la disegna tools/mondo.cjs. Prova: test/atlante.cjs
import { ui, el, esc } from './ui.js';
import { Audio } from './audio.js';
import { opts, saveOpts, peek, chiave, POSTI, DEL_GIOCO, CAPITOLI } from './state.js';
import { storia, finita, finiVisti, riuscita, unFinale } from './data/storie.js';
import { visti } from './data/finali.js';
import { MONDO, DOVE, vale } from './data/diario.js';
import { LUOGHI, ADESSO } from './data/mondo.js';
import { ultimo, tasti } from './salvataggi.js';
import { tastiFinali, apriFinale } from './epilogo.js';
import { FILI } from './data/fili.js';
import { trovati, teso, tesi, capiDi } from './fili.js';
const W = 1600, H = 1200, VOCE = Object.fromEntries(MONDO.map(m => [m[0], m]));
// --- I disegni: case, torri e il resto, coi colori dati dallo stato del luogo (classi kmu, kt1, kt2, lu nello stile)
const P = (d, c = '') => `<path class="${c}" d="${d}"/>`, casa = (x, y, w, t = 'kt1') => P(`M${x - w / 2} ${y}v${-w * .55}h${w}v${w * .55}z`, 'kmu') + P(`M${x - w * .66} ${y - w * .52}L${x} ${y - w * 1.12}L${x + w * .66} ${y - w * .52}z`, t) + P(`M${x - 2.5} ${y - 1}v-6h5v6z`, 'lu');
const torre = (x, y, w, h, t = 'kt1') => P(`M${x - w / 2} ${y}v${-h}h${w}v${h}z`, 'kmu') + P(`M${x - w * .7} ${y - h}L${x} ${y - h - w * 1.1}L${x + w * .7} ${y - h}z`, t), albero = (x, y, h, t = 'v') => P(`M${x} ${y}v${-h * .4}`) + `<circle class="${t}" cx="${x}" cy="${y - h * .66}" r="${h * .34}"/>`, abete = (x, y, h) => P(`M${x - h * .36} ${y}L${x} ${y - h}L${x + h * .36} ${y}z`, 'v'), onda = y => P(`M8 ${y}q6-5 12 0t12 0 12 0 12 0`, 'ac');
const DISEGNI = {
  case: casa(16, 40, 19) + casa(50, 42, 21, 'kt2') + casa(33, 50, 23), casa: casa(32, 48, 32) + P('M42 22v-9h5v14', 'kmu'), castello: torre(12, 48, 13, 24) + torre(52, 48, 13, 22) + torre(25, 50, 14, 36, 'kt2') + torre(39, 50, 14, 29),
  forte: torre(14, 48, 15, 24) + torre(50, 48, 15, 24) + torre(32, 50, 22, 32), treno: P('M4 32h18v14H4zM24 32h17v14H24zM43 32h17v14H43z', 'kt2') + P('M8 35h9v6H8zM28 35h9v6h-9zM47 35h9v6h-9z', 'lu') + [9, 18, 29, 37, 48, 56].map(x => `<circle class="nero" cx="${x}" cy="49" r="3.2"/>`).join('') + P('M8 26q-6-6 0-11t0-9'),
  palo: P('M32 52V8M20 14h24M22 22h20') + P('M4 18q8 8 16-4M44 14q8 12 16 4') + casa(48, 52, 18), ciminiere: P('M12 50V18h8v32zM26 50V10h8v40z', 'kmu') + P('M8 50V34l12-7v7l12-7v7l12-7v23z', 'kt2') + casa(52, 50, 16) + P('M16 14q-5-5 1-9M30 6q-4-3 1-5'), rottami: P('M6 50l9-15 9 6 8-17 10 12 7-5 9 19z', 'kt2') + `<circle class="kmu" cx="25" cy="43" r="5"/>` + P('M36 38l9 5M44 27l5-9 5 3') + P('M36 50v-7h7v7z', 'lu'),
  passo: P('M2 50L18 18l14 26L46 14l16 36z', 'kmu') + P('M20 50q8-8 12-6t12 6', 'nero'), locanda: casa(28, 50, 34) + P('M50 50V24M50 26h11v10H50z', 'kt2'), cupola: P('M12 50V34h40v16z', 'kmu') + P('M14 34a18 16 0 0 1 36 0z', 'kt2') + P('M32 18V10M40 14l12-6 3 5-12 7z', 'kt1'), pero: albero(24, 52, 42) + P('M44 52V40h9v12z', 'kmu'),
  vetro: casa(24, 50, 26) + P('M46 50V22h8v28z', 'kmu') + P('M50 18q-6-5 0-9t0-7') + `<circle class="lu" cx="44" cy="46" r="4"/>`, isola: P('M6 46q26-12 52 0-26 12-52 0z', 'v') + torre(20, 45, 11, 18) + torre(44, 45, 11, 18) + torre(32, 46, 14, 27, 'kt2'), miniera: P('M6 50L26 16l8 8 6-5 18 31z', 'kt2') + P('M24 50V37q8-9 16 0v13z', 'nero') + P('M27 50v-8h3v8z', 'lu'), ponte: casa(11, 46, 18) + casa(53, 47, 18, 'kt2') + P('M14 47q18-22 36 0', 'arco') + onda(54),
  cascata: P('M8 50V18h48v32z', 'kt2') + P('M26 18h12v28H26z', 'ac') + P('M20 50q12-9 24 0z', 'ac') + P('M12 18v-6M52 18v-8'), lapidi: [[14, 50], [32, 52], [50, 50], [23, 38], [41, 38]].map(([x, y]) => P(`M${x - 5} ${y}v-9q5-7 10 0v9z`, 'kmu')).join('') + casa(32, 24, 17), faro: P('M30 15L0 5v22z', 'luce') + torre(32, 52, 14, 34) + P('M26 18h12v8H26z', 'lu') + casa(50, 53, 15, 'kt2'),
  macchia: '<ellipse class="kmu tratto" cx="32" cy="32" rx="30" ry="20"/>', nuovaIsola: P('M6 44q10-22 26-20 18 2 26 20-26 14-52 0z', 'v') + casa(26, 42, 16) + casa(42, 44, 14, 'kt2') + onda(56), porto: casa(18, 42, 21) + casa(42, 40, 17, 'kt2') + P('M28 50h30l-6 7H34zM42 50V33l12 13H42', 'kmu') + onda(58), nuvola: torre(24, 34, 11, 16, 'kt2') + torre(42, 34, 13, 21) + P('M10 46q-8-2-4-9 3-5 9-3 4-7 12-4 7-5 13 1 10-3 13 5 8 2 4 8-3 5-9 3z', 'kmu'),
  vigna: casa(46, 38, 24) + [0, 1, 2].map(i => P(`M${4 + i * 3} ${38 + i * 7}h${30 + i * 4}`) + [0, 1, 2, 3].map(j => `<circle class="v" cx="${8 + i * 3 + j * 9}" cy="${36 + i * 7}" r="3.2"/>`).join('')).join(''), tenda: P('M2 50L16 26l14 24z', 'kt2') + P('M34 50l14-24 14 24z', 'kt2') + P('M12 50L32 12l20 38z', 'kt1') + P('M32 12v38M32 12V5l8 3-8 3'), nave: P('M8 38h48l-9 13H18z', 'kt2') + P('M30 36V8q18 8 0 26zM26 34V14q-14 8 0 20z', 'kmu') + onda(56),
  pallone: P('M32 34c-22-14-14-32 0-32s22 18 0 32z', 'kt1') + P('M32 2c-8 8-8 22 0 32 8-10 8-24 0-32M27 34v7M37 34v7') + P('M26 41h12v9H26z', 'kt2'), stalla: P('M8 50V30L24 18l16 12v20z', 'kt1') + P('M17 50V36h14v14zM17 36l14 14M31 36L17 50', 'kmu') + P('M44 50V40M52 50V40M60 50V40M42 43h20M42 47h20'), tempio: P('M10 26q22 0 22-12 0 12 22 12l-4 6H14z', 'kt1') + P('M17 32h30v10H17z', 'kmu') + P('M28 42v-7h8v7z', 'lu') + P('M20 42h24v4h5v4h5v4H10v-4h5v-4h5z', 'kmu'), bosco: abete(14, 46, 26) + abete(50, 46, 27) + abete(25, 40, 25) + abete(39, 41, 26) + abete(32, 52, 32),
};
// Il segno che resta quando una storia finisce: piccolo, in un tondo accanto al luogo (24 x 24)
export const SEGNI = {
  pane: 'M4 17c-2-6 3-10 8-10s10 4 8 10zM8.5 9.5l1.500 4M12 9l1 4M15 10.500l2.500 2', neve: 'M12 3v18M4 7.500l16 9M20 7.500l-16 9', porta: 'M7 21V3h10v18M14 12v.5M4 21h16', fuoco: 'M12 3c1 5 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 4 4', stella: 'M12 3l2.7 6 6.3.7-4.7 4.3 1.3 6.500L12 17.2 6.4 20.500l1.3-6.500L3 9.7 9.3 9z', lettera: 'M3 6h18v12H3zM3 6l9 7 9-7', gesso: 'M4 5h16v11H4zM7 20l2-4M17 20l-2-4M8 12l3-3 2 2 3-3', sedia: 'M7 3v18M7 13h10v8M7 6h1', lupo: 'M4 4l4 4h8l4-4v9l-8 8-8-8zM9 12v.5M15 12v.5', tazza: 'M5 9h11v6a5 5 0 0 1-11 0zM16 10h3v4h-3M9 6V3M12 6V4', palo: 'M12 3v18M6 6h12M7 10h10', telefono: 'M5 8c4-5 10-5 14 0l-3 3-3-2h-2l-3 2zM7 20l2-8h6l2 8z', campana: 'M12 3v2M6 17c2-3 0-10 6-12 6 2 4 9 6 12zM11 20h2',
  chiave: 'M12 8a3.5 3.5 0 1 0-7 0 3.5 3.5 0 0 0 7 0M11 10l9 9M17 16l-2 2M20 19l-2 2', libro: 'M12 6C9 4 6 4 3 5v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zv13', pedina: 'M12 4a3 3 0 1 0 .1 0M9 20c0-5 2-5 2-10h2c0 5 2 5 2 10zM7 20h10', carro: 'M3 8h15v7H3zM18 10h3M7 15a2 2 0 1 0 .1 0M15 15a2 2 0 1 0 .1 0', casa: 'M4 12l8-8 8 8M6 11v9h12v-9M10 20v-5h4v5', mappa: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14', fiore: 'M12 10a2.5 2.5 0 1 0 .1 0M12 10c-3-6 3-6 0 0M14 13c6-3 6 3 0 0M10 13c-6 3-6-3 0 0M12 15v7', cavallo: 'M8 21c0-5-3-6-3-10 2-4 5-6 8-7l1 3 5 5-2 3-4-2c0 4 2 5 2 8z', secchio: 'M5 8h14l-2 12H7zM5 8c2-7 12-7 14 0', penna: 'M4 20l3-8L18 3c3 1 3 3 2 5l-9 9zM4 20l7-8',
  ponte: 'M3 18v-6h18v6M3 12c4-7 14-7 18 0M8 18c1-4 7-4 8 0', lanterna: 'M8 9h8v10H8zM9 9l1-3h4l1 3M12 6V3M12 12v4M7 19h10', barca: 'M3 15h18l-3 5H6zM12 15V3l7 9h-7', faro: 'M9 21l1-12h4l1 12zM10 9V5h4v4M3 5l4 2M21 5l-4 2', uccello: 'M3 9c4-1 6 1 9 5 1-4 4-7 9-7-2 2-2 4-4 6-2 4-6 6-10 5l3-3c-3 0-6-2-7-6', orologio: 'M12 4a8 8 0 1 0 .1 0M12 8v5l3 2', albero: 'M12 21v-7M12 3a6 6 0 1 0 .1 0M8 21h8', moneta: 'M12 4a8 8 0 1 0 .1 0M12 8l2.5 4-2.5 4-2.5-4z', lenzuolo: 'M3 5h18M5 5v12c2-2 4 2 6 0s5 2 8 0V5', oca: 'M7 5a2.5 2.5 0 0 1 5 0c0 4-2 5-1 7 3-2 7-1 10-2-1 6-5 8-9 8-5 0-7-4-5-8 1-2 0-3 0-5zM7 5L4 6M12 18v3', bandiera: 'M6 21V3M6 4c5-2 7 3 13 0v9c-6 3-8-2-13 0', sole: 'M12 8a4 4 0 1 0 .1 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', lancia: 'M4 20L17 7M15 4l6-1-1 6-3 1-3-3z', corona: 'M4 18h16l1-11-5 5-4-7-4 7-5-5z', pallone: 'M12 16C3 10 6 3 12 3s9 7 0 13zM10 16v3h4v-3', conchiglia: 'M12 20L3 11c1-9 17-9 18 0zM12 20V5M12 20L7 7M12 20l5-13', scopa: 'M18 3l-7 10M7 12l6 4-4 5-6-3z', spada: 'M20 3L9 14M6 12l6 6M8 16l-4 4M20 3l-1 5-8 8',
};
// --- Che cosa si sa di un luogo
const partite = () => ['auto', '1', ...POSTI, 'prima', ...DEL_GIOCO, ...CAPITOLI].filter((k, i, L) => L.indexOf(k) === i).map(k => peek(chiave(k))).filter(Boolean);
const leggi = (voce, L) => { const m = VOCE[voce], R = L.filter(d => vale(m[3], d)).map(d => m[4].map(r => typeof r === 'string' ? r : vale(r[0], d) ? r[1] : null).filter(Boolean)); return R.length ? R.reduce((a, b) => b.length > a.length ? b : a) : unFinale() ? m[4].filter(r => typeof r === 'string') : null; };
// Quale finale raccontare: l'ultimo visto; per chi ha finito prima che il gioco lo ricordasse, il primo fra quelli visti
export const qualeFinale = id => { const s = storia(id), F = finiVisti(id); if (!s.fini) return riuscita(id) && ADESSO[id][1] ? 1 : 0; const u = visti().ultimo?.[id]; return F[u] ? u : Math.max(0, F.findIndex(Boolean)); };
export function luoghi() {
  const L = partite(), qui = DOVE[ultimo()?.d.map];
  return Object.entries(LUOGHI).map(([id, [nome, x, y, disegno, S, voce]]) => {
    const storie = S.map(k => { const s = storia(k), si = !!s.aperta(); return { s, si, u: si && ultimo(k), fatta: si && finita(k) }; }), diario = voce ? leggi(voce, L) : null, noto = !!diario || storie.some(q => q.si), fatte = storie.filter(q => q.fatta), ultima = fatte[fatte.length - 1];
    const stato = !noto ? 'ignoto' : fatte.length ? 'acceso' : storie.some(q => q.u) ? 'corso' : diario ? 'visto' : 'matita';
    return { id, nome, x, y, disegno: id === 'macchia' && ultima && qualeFinale('carta') !== 1 ? 'nuovaIsola' : disegno, storie, diario, noto, stato, segno: ultima && ADESSO[ultima.s.id][qualeFinale(ultima.s.id)][0], qui: noto && !!voce && qui === voce, quando: Math.max(0, ...storie.map(q => q.u ? q.u.d.when || 0 : 0)) };
  });
}
const svg = (d, c, w, h) => `<svg class="${c}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${d}</svg>`;
// Titolo, «Atlante». o: { vai(chiave), comincia(id), salvataggi(id) }, come per «Altre storie»
export function mappamondo(main, o) {
  main.classList.add('atl'); const L = luoghi(), noti = L.filter(l => l.noto), accesi = L.filter(l => l.stato === 'acceso').length;
  const vista = el('div', 'atv', '', main), foglio = el('div', 'atf', '<img alt="" draggable="false" src="quadri/mondo.webp">', vista), B = {}; let z = 1, x = 0, y = 0, scelto = null, scheda = null, sotto = 0;
  // I fili fra le storie: teso fra due luoghi quando si sono trovate le due metà, un capo che pende quando se ne è trovata una
  const sede = s => L.find(l => l.storie.some(q => q.s.id === s)); foglio.insertAdjacentHTML('beforeend', svg(FILI.map(f => {
    const [a, b] = f.capi.map(c => sede(c.s)), t = trovati(f.id); if (t[0] && t[1]) { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, k = Math.min(60, Math.hypot(a.x - b.x, a.y - b.y) * .16); return `<g class="teso" data-f="${f.id}">${[0, 1].map(() => `<path d="M${a.x} ${a.y + 4}Q${mx} ${my + k} ${b.x} ${b.y + 4}"/>`).join('')}</g>`; }
    const l = t[0] ? a : t[1] ? b : null; return l ? `<g class="lento" data-f="${f.id}"><path d="M${l.x + 10} ${l.y + 6}q24 10 20 30t14 26q10 4 12-6"/><rect x="${l.x + 50}" y="${l.y + 52}" width="15" height="10" rx="2"/></g>` : '';
  }).join(''), 'fil', W, H));
  for (const l of L) {
    const b = B[l.id] = el('button', `lgo ${l.stato}`, l.noto ? svg(DISEGNI[l.disegno], 'dis', 64, 60) + (l.segno ? svg(P(SEGNI[l.segno]), 'sgn', 24, 24) : '') + (l.qui ? '<i class="qlg">Aren è qui</i>' : '') + `<b>${esc(l.nome)}</b>` : '?', foglio);
    b.style.left = l.x + 'px'; b.style.top = l.y + 'px'; b.setAttribute('aria-label', l.noto ? `${l.nome}, ${{ acceso: 'storia finita', corso: 'storia cominciata', visto: 'luogo già visto', matita: 'storia da giocare' }[l.stato]}` : 'Un posto che non conosci ancora'); b.onclick = () => { if (!mosso) apri(l); }; b.onfocus = () => { if (b.matches(':focus-visible')) porta(l.x, l.y); };
  }
  // --- Spostare e ingrandire
  const misura = () => [vista.clientWidth || 1, vista.clientHeight || 1], minimo = () => { const [w, h] = misura(); return Math.max(w / W, h / H); };
  const metti = () => { const [w, h] = misura(); z = Math.min(2.2, Math.max(minimo(), z)); x = Math.min(0, Math.max(w - W * z, x)); y = Math.min(0, Math.max(h - H * z - sotto, y)); foglio.style.transform = `translate(${x}px,${y}px) scale(${z})`; foglio.style.setProperty('--z', z); foglio.classList.toggle('lontano', z < .62); };
  const zoom = (k, cx, cy) => { const v = z; z = Math.min(2.2, Math.max(minimo(), z * k)); x = cx - (cx - x) * z / v; y = cy - (cy - y) * z / v; metti(); };
  // Porta un punto al centro della parte libera: in verticale la scheda copre il fondo, in orizzontale la destra
  const porta = (a, b) => { const [w, h] = misura(), r = scheda?.getBoundingClientRect(), largo = r && r.width < w * .7, W2 = largo ? w - r.width : w, H2 = r && !largo ? h - r.height - 8 : h; sotto = h - H2; foglio.classList.add('dolce'); clearTimeout(porta.t); porta.t = setTimeout(() => foglio.classList.remove('dolce'), 380); x = W2 / 2 - a * z; y = H2 / 2 - b * z; metti(); };
  const dita = new Map(); let mosso = false, da = null;
  const punto = e => { const r = vista.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  vista.addEventListener('pointerdown', e => { if (!dita.size) { mosso = false; da = punto(e); } dita.set(e.pointerId, punto(e)); foglio.classList.remove('dolce'); });
  vista.addEventListener('pointermove', e => {
    const v = dita.get(e.pointerId); if (!v) return; const n = punto(e); if (!mosso && dita.size < 2 && Math.hypot(n[0] - da[0], n[1] - da[1]) < 8) return; if (!mosso) { mosso = true; try { vista.setPointerCapture(e.pointerId); } catch { /* il dito è già andato via */ } }
    if (dita.size === 2) { const q = [...dita].find(d => d[0] !== e.pointerId)[1], a = Math.hypot(v[0] - q[0], v[1] - q[1]), b = Math.hypot(n[0] - q[0], n[1] - q[1]); x += (n[0] - v[0]) / 2; y += (n[1] - v[1]) / 2; zoom(b / Math.max(20, a), (n[0] + q[0]) / 2, (n[1] + q[1]) / 2); } else { x += n[0] - v[0]; y += n[1] - v[1]; metti(); }
    dita.set(e.pointerId, n);
  });
  const via = e => { dita.delete(e.pointerId); if (!dita.size) setTimeout(() => { mosso = false; }, 0); }; vista.addEventListener('pointerup', via); vista.addEventListener('pointercancel', via);
  vista.onscroll = () => { vista.scrollLeft = vista.scrollTop = 0; }; // il browser sposta da solo quello che prende il fuoco: qui lo fa la carta
  vista.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, ...punto(e)); }, { passive: false }); vista.onclick = e => { if (!mosso && !e.target.closest('.lgo')) chiudi(); };
  // --- In alto a destra i pulsanti, in alto a sinistra la legenda: lontano dal pollice
  const T = el('div', 'arnesi', '', main), arnese = (t, n, f) => { const b = el('button', 'btn', t, T); b.setAttribute('aria-label', n); b.onclick = () => { Audio.sfx('ok'); f(b); }; return b; }; arnese('+', 'Ingrandisci', () => { const [w, h] = misura(); zoom(1.35, w / 2, h / 2); }); arnese('−', 'Rimpicciolisci', () => { const [w, h] = misura(); zoom(1 / 1.35, w / 2, h / 2); });
  const filati = FILI.some(f => trovati(f.id).some(Boolean)); const G = el('div', 'leg', '', main), aperta = () => opts.legenda === undefined ? innerHeight > 520 : !!opts.legenda, legenda = () => { G.innerHTML = ''; const b = el('button', '', aperta() ? 'Nascondi' : 'Legenda', G); b.setAttribute('aria-expanded', aperta()); b.onclick = () => { opts.legenda = aperta() ? 0 : 1; saveOpts(); Audio.sfx('ok'); legenda(); }; if (aperta()) el('p', '', `<span><i class="a"></i>storia finita</span><span><i class="c"></i>cominciata</span><span><i class="m"></i>da giocare</span><span><i class="i">?</i>da scoprire</span><b>Luoghi scoperti ${noti.length} su ${L.length}<br>Luoghi accesi ${accesi}${filati ? `<br>Fili tesi ${tesi()} su ${FILI.length}` : ''}</b>`, G); }; legenda();
  // --- La scheda di un luogo
  function chiudi() { scheda?.remove(); scheda = null; if (sotto) { sotto = 0; metti(); } if (scelto) B[scelto.id].classList.remove('sel'); scelto = null; }
  function apri(l, n) {
    Audio.sfx('ok'); chiudi(); scelto = l; B[l.id].classList.add('sel'); scheda = el('div', 'win luo', `<header><h3>${l.noto ? esc(l.nome) : 'Non ancora scoperto'}</h3></header>`, main); const x = el('button', 'btn', '×', scheda.firstChild); x.setAttribute('aria-label', 'Chiudi la scheda'); x.onclick = () => { Audio.sfx('no'); chiudi(); };
    const corpo = el('div', 'luc', '', scheda), S = l.storie.filter(q => q.si), chiuse = l.storie.filter(q => !q.si);
    if (!l.noto) el('p', 'lud', chiuse.length && !LUOGHI[l.id][5] ? 'Qui è successo qualcosa, ma la storia è ancora chiusa. Si apre andando avanti con il resto.' : 'Un posto della storia principale. Quando ci arrivi, compare sulla carta.', corpo);
    if (l.diario) el('p', 'lud', l.diario.slice(0, 1).concat(l.diario.length > 1 ? l.diario.slice(-1) : []).map(t => `«${esc(t)}»`).join('<br>') + '<small>Dal Diario di Aren</small>', corpo);
    if (S.length) {
      let i = n ?? Math.max(0, S.findIndex(q => q.u), S.length > 1 ? S.findLastIndex(q => q.fatta) : 0); const linee = S.length > 1 ? el('div', 'schede', '', corpo) : null, dentro = el('div', 'una', '', corpo);
      const mostra = k => { i = k; if (linee) [...linee.children].forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-pressed', j === k); }); dentro.innerHTML = ''; una(dentro, S[k]); }; S.forEach((q, j) => { if (linee) el('button', '', (q.fatta ? '✓ ' : '') + esc(q.s.nome.replace('Il mondo dopo, c', 'C')), linee).onclick = () => { Audio.sfx('ok'); mostra(j); }; }); mostra(Math.min(i, S.length - 1));
    }
    if (l.noto && chiuse.length) el('p', 'nota', chiuse.length > 1 ? `Qui ci sono altre ${chiuse.length} storie, ancora chiuse.` : 'Qui c\'è un\'altra storia, ancora chiusa.', corpo);
    porta(l.x, l.y);
  }
  function una(c, { s, u, fatta }) {
    el('p', 'luch', `<b>${esc(s.nome)}</b> <span>${fatta ? 'finita' : u ? 'cominciata' : ''}</span>`, c); const t = el('p', 'lud', '', c), dice = n => { t.innerHTML = fatta ? esc(ADESSO[s.id][n][1]) : esc(s.d); };
    dice(fatta ? qualeFinale(s.id) : 0);
    // I finali già visti si toccano: il luogo racconta com'è dopo ognuno, e da qui il finale si rilegge per intero. Gli altri danno un indizio
    if (fatta) { let ora = qualeFinale(s.id); const f = tastiFinali(s.id, c, o), B = [...f.querySelectorAll('button:not(.no)')], noto = !s.fini || finiVisti(s.id).some(Boolean); if (B.length > 1) for (const b of B) { b.setAttribute('aria-label', b.textContent); b.classList.toggle('on', +b.dataset.n === ora); b.onclick = () => { Audio.sfx('ok'); ora = +b.dataset.n; for (const k of B) k.classList.toggle('on', k === b); if (ADESSO[s.id][ora]) dice(ora); }; } if (noto) { const z = el('button', 'btn rlg', 'Rileggi il finale', c); z.onclick = () => { Audio.sfx('ok'); apriFinale(s.id, ora, o); }; } }
    for (const { f, c: q, i } of capiDi(s.id)) {
      const t = trovati(f.id); if (teso(f.id)) { const r = el('div', 'filo', `<b>${esc(f.nome)}</b>`, c), z = el('button', 'btn', 'Leggi', r); z.setAttribute('aria-expanded', false); z.onclick = () => { Audio.sfx('ok'); const p = r.querySelector('p'); if (p) p.remove(); else el('p', '', esc(f.teso).replace(/\n/g, '<br>'), r); z.textContent = p ? 'Leggi' : 'Chiudi'; z.setAttribute('aria-expanded', !p); }; }
      else if (t[i]) el('div', 'filo', `Un filo comincia qui. «${esc(q.c)}»`, c);
      else if (fatta) { const r = el('div', 'filo', 'Qui è rimasta una cosa con uno spago azzurro.', c); if (o.passeggia) { const z = el('button', 'btn', 'Vai a cercarla', r); z.onclick = () => { Audio.sfx('ok'); o.passeggia(s.id); }; } }
    }
    tasti(s, c, o);
  }
  // Si comincia da dove si è giocato per ultimo, altrimenti da Ponteluce
  const primo = L.reduce((a, b) => b.quando > (a?.quando || 0) ? b : a, null) || L.find(l => l.qui) || L.find(l => l.id === 'ponteluce'), avvia = () => { z = Math.max(.82, minimo()); const [w, h] = misura(); x = w / 2 - primo.x * z; y = h / 2 - primo.y * z; metti(); }; avvia(); new ResizeObserver(() => vista.isConnected && metti()).observe(vista);
  return { apri: (id, n) => apri(L.find(l => l.id === id), n), zoom, dove: () => ({ z, x, y }) };
}
