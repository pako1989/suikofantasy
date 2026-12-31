// Una corsa di carri: prima si montano i pezzi adatti alla strada, poi si guida su tre corsie. Lo usa «Sette giorni di polvere» (story71.js).
// q: { titolo, dice, seme, n: colonne, mix: { terreno: quanto }, ho: pezzi che si possiedono, monta: quelli montati adesso, rivali: [{ n, id, monta (o rango: 0 = i pezzi migliori per quella strada), occhio 0-1, col }], scopa: velocità di chi chiude la corsa, ultimo: 1 se bisogna arrivare ultimi, col }
//   Terreni: '.' terra battuta, 'f' fango, 's' sassi, 'r' sabbia, 'g' guado, '^' salita (tutta la strada), 'b' buca. Dietro un altro carro si mangia polvere e si va più piano.
// → { posto: 1 = primo, monta, rotto: quante volte, t }. La strada nasce dal seme, sempre uguale. Nelle prove decide auto.corsa(q), che restituisce il posto; `prova(q, monta, occhio)` la fa correre da sola.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { Pix } from './art/pixel.js';
import { rng, clamp } from './util.js';
export const TERRENI = { '.': 'terra battuta', f: 'fango', s: 'sassi', r: 'sabbia', g: 'guado', '^': 'salita', b: 'buche' };
// Che cosa fa ogni pezzo. `v`: quanto si va veloci su ogni terreno
export const PEZZI = {
  strette: { k: 'ruote', n: 'Ruote strette', d: 'Volano sulla terra battuta. Nel fango e nella sabbia affondano.', v: { '.': 1.14, f: .42, s: .7, r: .46, g: .6 } },
  larghe: { k: 'ruote', n: 'Ruote larghe', d: 'Galleggiano su fango e sabbia. Sul resto fanno il loro dovere.', v: { '.': .98, f: .82, s: .62, r: .9, g: .62 } },
  ferrate: { k: 'ruote', n: 'Ruote ferrate', d: 'Cerchi di ferro: sassi e guadi non le fermano.', v: { '.': 1, f: .5, s: .94, r: .52, g: .88 } },
  rigate: { k: 'ruote', n: 'Ruote rigate', d: 'Larghe, coi denti di un pettine. Lente dappertutto, e lasciano la strada in ordine.', v: { '.': .8, f: .72, s: .56, r: .76, g: .56 } },
  leggero: { k: 'assale', n: 'Assale leggero', d: 'Si va più forte. Ogni buca conta doppio.', p: 1.06, danno: 2 },
  rinforzato: { k: 'assale', n: 'Assale rinforzato', d: 'Pesa, ma le buche quasi non le sente.', p: .99, danno: .5 },
  balestra: { k: 'assale', n: 'Assale a balestra', d: 'Cambia corsia in un attimo.', p: 1.01, danno: 1, svelto: 1 },
  cavalli: { k: 'tiro', n: 'Due cavalli', d: 'I più veloci in piano. In salita si lamentano.', p: 1.06, su: .6, sproni: 3 },
  muli: { k: 'tiro', n: 'Due muli', d: 'In salita vanno come in discesa. Si spronano di rado, e malvolentieri.', p: .98, su: .96, sproni: 2 },
};
export const KIT = ['ruote', 'assale', 'tiro'], BASE = 6.2;
// La strada: tre corsie a tratti. In ogni colonna almeno una corsia è senza buche
export function strada(q) {
  const r = rng(q.seme), ch = Object.entries(q.mix), tot = ch.reduce((s, [, v]) => s + v, 0), pesca = () => { let k = r() * tot; for (const [c, v] of ch) if ((k -= v) < 0) return c; return '.'; }, R = [[], [], []];
  for (const l of [0, 1, 2]) while (R[l].length < q.n) { let c = pesca(); if (c === '^' || c === 'b') c = '.'; for (let i = 5 + Math.floor(r() * 7); i--;) R[l].push(c); }
  if (q.mix['^']) for (let x = 14; x < q.n - 14; x += 22 + Math.floor(r() * 16)) if (r() < q.mix['^'] * 2.2) for (let i = 0; i < 12; i++) for (const l of [0, 1, 2]) if (x + i < q.n) R[l][x + i] = '^';
  for (let x = 12; x < q.n - 4; x += 4 + Math.floor(r() * 6)) if (r() < (q.mix.b || .1) * 3) { const l = Math.floor(r() * 3); if (R[l][x] !== '^') R[l][x] = 'b'; }
  return R.map(L => { L.length = q.n; for (let x = 0; x < 9; x++) L[x] = '.'; return L; });
}
export const quote = R => { const c = {}; for (const L of R) for (const t of L) c[t] = (c[t] || 0) + 1; const n = R[0].length * 3; return Object.fromEntries(Object.entries(c).map(([k, v]) => [k, v / n])); };
export const carro = (monta, l, o = {}) => ({ x: 0, y: l, l, v: 0, hp: 4, fermo: 0, spinta: 0, sproni: PEZZI[monta[2]].sproni, monta, rotto: 0, piano: 0, col: -1, ...o });
export const passo = (monta, t) => { const [R, A, T] = monta.map(k => PEZZI[k]); return (t === '^' ? T.su : R.v[t === 'b' ? '.' : t]) * A.p * T.p; };
export const sprona = c => { if (c.sproni > 0 && c.spinta <= 0 && !c.fermo) { c.sproni--; c.spinta = 2; return true; } return false; };
export const sposta = (c, d) => { const l = c.l + d; if (l < 0 || l > 2 || c.fermo > 0) return false; c.l = l; return true; };
// Un passo di tempo. `altri`: gli altri carri, per la polvere
export function va(R, c, dt, altri = []) {
  if (c.t) return; const n = R[0].length, s = PEZZI[c.monta[1]]; c.y += clamp(c.l - c.y, -1, 1) * Math.min(1, dt * (s.svelto ? 14 : 6)); if (c.fermo > 0) { c.fermo -= dt; c.v = 0; return 'fermo'; }
  const t = R[Math.round(c.y)][clamp(Math.floor(c.x), 0, n - 1)]; c.polvere = altri.some(o => o !== c && !o.t && Math.abs(o.y - c.y) < .5 && o.x - c.x > .3 && o.x - c.x < 2.6); if (c.spinta > 0) c.spinta -= dt;
  const m = BASE * passo(c.monta, t) * (c.spinta > 0 ? 1.4 : 1) * (c.piano ? .5 : 1) * (c.polvere ? .86 : 1); c.v += (m - c.v) * Math.min(1, dt * 4); c.x += c.v * dt; let ev = null;
  const k = Math.floor(c.x); if (k !== c.col) { c.col = k; if (R[Math.round(c.y)][k] === 'b') { c.hp -= s.danno; c.v *= .35; ev = 'buca'; if (c.hp <= 0) { c.hp = 4; c.fermo = 3; c.rotto++; ev = 'rotto'; } } }
  if (c.x >= n) { c.t = 1; ev = 'arrivo'; } return ev;
}
// Chi guida da solo: guarda più avanti se ha l'occhio buono
export function guida(R, c, altri = []) {
  const n = R[0].length, o = c.occhio ?? .6, L = 4 + Math.round(o * 9), x = Math.floor(c.x) + 1, costo = l => { let s = 0; for (let i = 0; i < L && x + i < n; i++) { const t = R[l][Math.max(0, x + i)]; s += 1 / passo(c.monta, t) + (t === 'b' ? 3.2 * PEZZI[c.monta[1]].danno * o : 0); } return s + Math.abs(l - c.l) * 1.1 + (altri.some(a => a !== c && !a.t && Math.round(a.y) === l && a.x > c.x && a.x - c.x < 2.4) ? .7 : 0); };
  if (Math.abs(c.y - c.l) > .2 || c.fermo > 0) return; const m = [0, 1, 2].filter(l => Math.abs(l - c.l) < 2).sort((a, b) => costo(a) - costo(b))[0]; if (m !== c.l && costo(m) < costo(c.l) - .25) sposta(c, m - c.l);
  if (c.sproni && c.x > n * (.25 + .25 * (PEZZI[c.monta[2]].sproni - c.sproni)) && passo(c.monta, R[c.l][clamp(x, 0, n - 1)]) > .8) sprona(c);
}
// I montaggi dal migliore al peggiore, per una strada
export const adatti = (R, ho = Object.keys(PEZZI).filter(p => p !== 'rigate')) => { const Q = Object.entries(quote(R)), costo = m => Q.reduce((s, [t, v]) => s + v / passo(m, t), 0) + (Q.find(([t]) => t === 'b')?.[1] || 0) * PEZZI[m[1]].danno; return montaggi(ho).sort((a, b) => costo(a) - costo(b)); };
const schiera = (q, monta, occhio, R, A = adatti(R)) => [carro(monta, 1, { io: 1, occhio }), ...q.rivali.map((r, i) => carro(r.monta || A[Math.min(A.length - 1, r.rango)], [0, 2, 1, 0, 2, 1, 0][i], { x: [.8, .8, -1.6, -2.4, -2.4, -4, -4.8][i], occhio: r.occhio, r }))];
export function prova(q, monta, occhio = .7, piano) {
  const R = strada(q), C = schiera(q, monta, occhio, R), fine = []; let t = 0; for (; t < 200 && !C[0].t; t += 1 / 30) { for (const c of C) if (!c.t) { guida(R, c, C); if (c.io) c.piano = piano?.(C, t) ? 1 : 0; if (va(R, c, 1 / 30, C) === 'arrivo') fine.push(c); } }
  return { posto: fine.indexOf(C[0]) + 1 || C.length, t, rotto: C[0].rotto };
}
// Tutte le combinazioni dei pezzi che si hanno
export const montaggi = ho => KIT.map(k => ho.filter(p => PEZZI[p].k === k)).reduce((L, P) => L.flatMap(a => P.map(p => [...a, p])), [[]]);

// ---------------------------------------------------------------- I disegni
const U = 22, H = 40, COL = { '.': ['#b08a5c', '#9a764c'], f: ['#6a4c36', '#54392a'], s: ['#9a9088', '#6e6660'], r: ['#e0c48a', '#cba86a'], g: ['#5a94b4', '#8ac0d4'], '^': ['#8e9a5a', '#74824a'] };
const immagine = p => { const c = document.createElement('canvas'); c.width = p.w; c.height = p.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(p.c), p.w, p.h), 0, 0); return c; };
const fatte = {}, disegnoCarro = (monta, col, t) => fatte[monta + col + t] ||= immagine((() => {
  const p = new Pix(62, 40), muli = monta[2] === 'muli', b = t ? 1 : 0, c = muli ? '#6a5a50' : '#8a4e30', d = muli ? '#4a3e38' : '#5a3020', r = monta[0] === 'larghe' ? 3 : 1.6, ferro = monta[0] === 'ferrate' ? '#c0c4cc' : '#4a3226';
  for (const x of [40, 52]) { p.cap(x - 3, 25, x - 3 + (b ? 3 : -2), 35, 1.4, d); p.cap(x + 4, 25, x + 4 + (b ? -3 : 3), 35, 1.4, d); p.ell(x, 21 + (x > 45 ? b : -b), 8, 5, c, { bulge: .8 }); p.cap(x + 6, 19, x + 9, 13, 2.6, c); p.ell(x + 10, 12, 3.6, 2.4, c); p.cap(x + 7, 11, x + 6, muli ? 5 : 8, 1.1, d); }
  p.rect(5, 17, 28, 8, '#7a5236', { bulge: .4 }); p.poly([[5, 17], [8, 5], [20, 2], [30, 5], [33, 17]], col, { bulge: .7, tex: .15 }); p.cap(33, 22, 44, 21, 1, '#4a3226'); for (const x of [11, 27]) { p.ell(x, 29, 7, 7, ferro); p.ell(x, 29, 7 - r, 7 - r, '#a87c50'); p.ell(x, 29, 2, 2, '#4a3226'); p.cap(x - (b ? 5 : 0), 29 - (b ? 0 : 5), x + (b ? 5 : 0), 29 + (b ? 0 : 5), .8, '#4a3226'); }
  p.outline(.28, .8); return p;
})());
function terreno(R) { // la strada intera, una volta sola
  const n = R[0].length, c = document.createElement('canvas'); c.width = n * U; c.height = H * 3; const x = c.getContext('2d'), r = rng(7);
  for (let l = 0; l < 3; l++) for (let i = 0; i < n; i++) { const t = R[l][i], [a, b] = COL[t === 'b' ? '.' : t], X = i * U, Y = l * H; x.fillStyle = a; x.fillRect(X, Y, U, H); x.fillStyle = b;
    for (let k = 0; k < 9; k++) { const u = X + Math.floor(r() * U), v = Y + Math.floor(r() * H); if (t === 's') { x.fillStyle = k % 2 ? b : '#c0b8ae'; x.fillRect(u, v, 5, 4); x.fillStyle = '#4e4844'; x.fillRect(u, v + 4, 5, 1); } else if (t === 'g') x.fillRect(X + Math.floor(r() * 12), v, 9, 1); else if (t === 'r') x.fillRect(X, v, U, 1); else if (t === 'f') { x.fillRect(u, v, 7, 3); x.fillStyle = '#8a6a4e'; x.fillRect(u, v - 1, 5, 1); x.fillStyle = b; } else if (t === '^') { x.fillRect(X + 8 + k % 3, Y + k * 5, 5, 2); } else x.fillRect(u, v, 3, 1); }
    if (t === '^' && i % 3 === 0) { x.strokeStyle = '#f0ecc0'; x.lineWidth = 3; x.beginPath(); x.moveTo(X + 6, Y + 28); x.lineTo(X + 14, Y + 20); x.lineTo(X + 22, Y + 28); x.stroke(); }
    if (t === 'b') { x.fillStyle = '#3a2820'; x.beginPath(); x.ellipse(X + 11, Y + 25, 10, 8, 0, 0, 7); x.fill(); x.fillStyle = '#1e1412'; x.beginPath(); x.ellipse(X + 11, Y + 26, 7, 5, 0, 0, 7); x.fill(); } }
  x.fillStyle = 'rgba(255,240,200,.16)'; for (let i = 0; i < n; i += 2) { x.fillRect(i * U, H - 1, U, 1); x.fillRect(i * U, H * 2 - 1, U, 1); } for (let k = 0; k < 12; k++) for (let j = 0; j < 3; j++) { x.fillStyle = (k + j) % 2 ? '#f4eee0' : '#2a2430'; x.fillRect((n - 1) * U + j * 7, k * 10, 7, 10); }
  return c;
}
// ---------------------------------------------------------------- Lo schermo
const GRUPPI = { ruote: 'Ruote', assale: 'Assale', tiro: 'Tiro' }, ORD = ['', 'primo', 'secondo', 'terzo', 'quarto', 'quinto', 'sesto', 'settimo', 'ottavo'];
export async function corsa(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice].join('\n')); const p = auto.corsa ? auto.corsa(q) : q.ultimo ? q.rivali.length + 1 : 1; return { posto: p, monta: q.monta, rotto: 0, t: 60 }; }
  const R = strada(q), okP = Input.onOk, menuP = Input.onMenu; Input.onMenu = () => {}; const d = el('div', '#corsa win', '', ui.root); let monta = [...q.monta], esito;
  try { do { monta = await officina(q, R, d, monta); esito = await guidata(q, R, d, monta); } while (!esito); } finally { Input.onOk = okP; Input.onMenu = menuP; d.remove(); }
  return esito;
}
function officina(q, R, d, monta) {
  return new Promise(res => {
    const Q = Object.entries(quote(R)).filter(([, v]) => v > .015).sort((a, b) => b[1] - a[1]);
    d.className = 'win officina'; d.innerHTML = `<b class="tit">${q.titolo}</b><p class="dice">${q.dice}</p><div class="fondo" role="img" aria-label="${Q.map(([t, v]) => `${TERRENI[t]} ${Math.round(v * 100)}%`).join(', ')}">${Q.map(([t, v]) => `<i style="flex:${v};background:${t === 'b' ? '#3a2820' : COL[t][0]}"></i>`).join('')}</div><p class="quote">${Q.map(([t, v]) => `<span><i style="background:${t === 'b' ? '#3a2820' : COL[t][0]}"></i>${TERRENI[t]} ${Math.max(1, Math.round(v * 100))}%</span>`).join('')}</p><div class="pezzi"></div><button class="parti">Alla partenza</button>`;
    const fai = () => { d.querySelector('.pezzi').innerHTML = KIT.map((k, i) => `<div class="gp"><p class="gr">${GRUPPI[k]}</p>${q.ho.filter(p => PEZZI[p].k === k).map(p => `<button data-p="${p}" data-i="${i}" class="${monta[i] === p ? 'su' : ''}" aria-pressed="${monta[i] === p}"><b>${PEZZI[p].n}</b><span>${PEZZI[p].d}</span></button>`).join('')}</div>`).join(''); d.querySelectorAll('.pezzi button').forEach(b => { b.onclick = () => { Audio.sfx('legno'); monta[+b.dataset.i] = b.dataset.p; const y = d.scrollTop; fai(); d.scrollTop = y; }; }); };
    fai(); const via = () => { Audio.sfx('ok'); Input.onOk = () => {}; res(monta); }; d.querySelector('.parti').onclick = via; Input.onOk = via;
  });
}
function guidata(q, R, d, monta) {
  return new Promise(res => {
    const C = schiera(q, monta, 1, R), io = C[0], n = R[0].length, fine = [], suolo = terreno(R); let t = -3, prima = 0, piano = false, finito = 0, conto = 4, scopa = q.scopa ? -7 : null;
    d.className = 'win gara'; d.innerHTML = `<div class="su"><b class="posto"></b><span class="cond"></span></div><canvas></canvas><div class="barra"><i class="io"></i>${q.rivali.map((_, i) => `<i class="r${i}"></i>`).join('')}${q.scopa ? '<i class="sc"></i>' : ''}</div><p class="dice" aria-live="polite">${q.ultimo ? 'Oggi si arriva ultimi. Ma davanti a chi chiude la corsa.' : 'Tocca sopra o sotto il carro per cambiare corsia.'}</p><div class="tasti"><button class="sali" aria-label="Corsia di sopra">▲</button><button class="scendi" aria-label="Corsia di sotto">▼</button><button class="sprona"></button><button class="frena">Piano</button></div>`;
    const $ = s => d.querySelector(s), cv = $('canvas'), x = cv.getContext('2d'); let W = 0; const misura = () => { const w = cv.clientWidth || 380; cv.width = W = Math.round(w / (cv.clientHeight || 260) * 150); cv.height = 150; x.imageSmoothingEnabled = false; }; misura(); addEventListener('resize', misura);
    const muovi = k => { if (t >= 0 && sposta(io, k)) Audio.sfx('knock'); }, dai = () => { if (t >= 0 && sprona(io)) Audio.sfx('fischio'); }, dice = s => { $('.dice').textContent = s; };
    $('.sali').onclick = () => muovi(-1); $('.scendi').onclick = () => muovi(1); $('.sprona').onclick = dai; $('.frena').onclick = () => { piano = !piano; $('.frena').classList.toggle('su', piano); $('.frena').textContent = piano ? 'Di nuovo svelti' : 'Piano'; }; Input.onOk = dai;
    cv.onpointerdown = e => { const b = cv.getBoundingClientRect(), y = (e.clientY - b.top) / b.height * 150 - 24; muovi(y < io.y * H + 20 ? -1 : 1); };
    const tasto = e => { if (e.repeat) return; if (e.key === 'ArrowUp' || e.key === 'w') muovi(-1); else if (e.key === 'ArrowDown' || e.key === 's') muovi(1); }; addEventListener('keydown', tasto);
    const chiudi = r => { removeEventListener('keydown', tasto); removeEventListener('resize', misura); Input.onOk = () => {}; res(r); };
    const messaggio = (s, b, r) => { finito = 1; dice(s); $('.tasti').innerHTML = `<button class="avanti">${b}</button>`; $('.avanti').onclick = () => chiudi(r); Input.onOk = () => chiudi(r); };
    const disegna = () => {
      const cx = clamp(io.x * U - Math.max(38, W * .17), -30, n * U - W + 60); x.fillStyle = '#7f9a5c'; x.fillRect(0, 0, W, 150); x.fillStyle = '#6a864c'; for (let i = 0; i < 14; i++) { const X = ((i * 53 - cx) % (W + 60) + W + 60) % (W + 60) - 30; x.fillRect(X, 6 + i * 7 % 12, 12, 3); x.fillRect(X + 9, 146 - i * 5 % 3, 10, 2); } x.drawImage(suolo, cx, 0, W, 120, 0, 24, W, 120);
      if (scopa !== null) { const X = scopa * U - cx; if (X > -20) { x.fillStyle = '#a8402c'; x.fillRect(X, 20, 3, 126); x.fillStyle = 'rgba(168,64,44,.25)'; x.fillRect(0, 24, Math.max(0, X), 120); } }
      for (const c of [...C].sort((a, b) => a.y - b.y)) { const X = c.x * U - cx - 34, Y = 24 + c.y * H + 1; if (X < -70 || X > W + 10) continue; const f = c.v > .5 && Math.floor(c.x * 2) % 2 ? 1 : 0; if (c.v > 1) { x.fillStyle = 'rgba(236,220,184,.4)'; for (let i = 0; i < 4; i++) x.fillRect(X - 6 - i * 8 - (c.x * 9 + i * 5) % 7, Y + 26 + (i * 7 + Math.floor(c.x * 3)) % 9, 7 - i, 5 - i); } if (c.io) { x.strokeStyle = '#ffe8a0'; x.lineWidth = 1.5; x.beginPath(); x.ellipse(X + 31, Y + 35, 32, 4.5, 0, 0, 7); x.stroke(); } x.drawImage(disegnoCarro(c.monta, c.io ? q.col || '#c8a03a' : c.r.col, f), X, Y - (c.fermo > 0 ? 0 : f)); if (c.fermo > 0) { x.fillStyle = '#fff'; x.fillText('✕', X + 14, Y + 4); } }
      const posto = 1 + C.filter(c => c !== io && (c.t || c.x > io.x)).length; $('.posto').textContent = `${posto}° su ${C.length}`; $('.cond').textContent = `Assale ${'●'.repeat(Math.max(0, Math.ceil(io.hp)))}${'○'.repeat(Math.max(0, 4 - Math.ceil(io.hp)))}`; if (!finito) { $('.sprona').textContent = `Sprona (${io.sproni})`; $('.sprona').disabled = !io.sproni; }
      const B = (s, v) => { const e = $(s); if (e) e.style.left = clamp(v / n, 0, 1) * 97 + '%'; }; B('.barra .io', io.x); q.rivali.forEach((r, i) => { const e = $('.barra .r' + i); e.style.background = r.col; B('.barra .r' + i, C[i + 1].x); }); if (scopa !== null) B('.barra .sc', scopa);
    };
    const giro = ora => {
      if (!d.isConnected) return; const dt = Math.min(.05, (ora - (prima || ora)) / 1000); prima = ora; if (!finito) { t += dt; if (t < 0) { const k = Math.ceil(-t); if (k !== conto) { conto = k; Audio.sfx('knock'); dice(`${k}...`); } } else { if (conto) { conto = 0; Audio.sfx('bell'); dice(q.ultimo ? 'Piano! Lasciali andare.' : 'Via!'); }
        io.piano = piano ? 1 : 0; if (scopa !== null) scopa += q.scopa * dt; for (const c of C) { if (c.t) continue; if (!c.io) guida(R, c, C); const ev = va(R, c, dt, C); if (c.io && (ev === 'buca' || ev === 'rotto')) { Audio.sfx(ev === 'buca' ? 'hit' : 'smash'); dice(ev === 'buca' ? 'Una buca! L\'assale scricchiola.' : 'L\'assale ha ceduto. Tre secondi per rimetterlo su.'); } if (ev === 'arrivo') fine.push(c); }
        if (scopa !== null && scopa > io.x && !io.t) { Audio.sfx('no'); messaggio('Chi chiude la corsa vi ha raggiunti: siete fuori. Si riprova.', 'Da capo', null); }
        else if (io.t) { const p = fine.indexOf(io) + 1; Audio.sfx(p < 4 ? 'level' : 'ok'); if (q.ultimo && p < C.length) messaggio(`Siete arrivati ${ORD[p] === 'primo' ? 'primi' : 'davanti a qualcuno'}. Oggi non andava bene.`, 'Da capo', null); else messaggio(q.ultimo ? 'Ultimi. Proprio come dovevate.' : `Traguardo: ${ORD[p]} posto.`, 'Continua', { posto: p, monta, rotto: io.rotto, t }); } } }
      disegna(); requestAnimationFrame(giro);
    }; requestAnimationFrame(giro);
  });
}
