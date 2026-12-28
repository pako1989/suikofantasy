// La carta da disegnare: tessere di sentiero da posare e girare, fino a unire la partenza all'arrivo. Dove passa la strada, si passa davvero. La usa «Carta bianca» (story34.js).
// carta({ titolo, dice, w, h, da, a, tessere: { dritto, curva, trivio }, posti: [{ id, x, y, n, d }], muri: [[x, y, segno]], fisse: { 'x,y': [tipo, giri] } }) → { strada: [id toccati], celle: { 'x,y': [tipo, giri] } }
// da e a: colonna della partenza (riga in basso) e dell'arrivo (riga in alto). Le fisse sono già a inchiostro. Non si perde: si può girare e cancellare finché si vuole. Nelle prove decide auto.carta(id dei posti), che dice dove passare.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
// Lati aperti di una tessera: 1 su, 2 destra, 4 giù, 8 sinistra
export const LATI = { dritto: 5, curva: 3, trivio: 7 }, GIRI = { dritto: 2, curva: 4, trivio: 4 };
const VERSI = [[1, 0, -1, 4], [2, 1, 0, 8], [4, 0, 1, 1], [8, -1, 0, 2]], K = (x, y) => x + ',' + y;
export const lati = ([k, r]) => { let m = LATI[k]; for (let i = 0; i < r % 4; i++) m = (m << 1 | m >> 3) & 15; return m; };
// Le caselle raggiunte dalla partenza, e se si arriva in cima
export function segui({ h, da, a }, celle) {
  const viste = new Set(), Q = [], s = K(da, h - 1); if (celle[s] && lati(celle[s]) & 4) { viste.add(s); Q.push(s); }
  while (Q.length) { const c = Q.pop(), [x, y] = c.split(',').map(Number), m = lati(celle[c]); for (const [l, dx, dy, op] of VERSI) { const n = K(x + dx, y + dy); if (m & l && celle[n] && !viste.has(n) && lati(celle[n]) & op) { viste.add(n); Q.push(n); } } }
  const f = K(a, 0); return { viste, arriva: viste.has(f) && !!(lati(celle[f]) & 1) };
}
export const toccati = (q, celle) => { const { viste } = segui(q, celle); return q.posti.filter(p => viste.has(K(p.x, p.y))).map(p => p.id); };
const conta = (q, celle) => { const n = { ...q.tessere }; for (const c in celle) if (!q.fisse?.[c]) n[celle[c][0]]--; return n; };
// Una strada che passa da tutti i posti voluti, con le tessere che ci sono; null se non esiste
export function soluzione(q, vuole = []) {
  const { w, h, da, a, posti, muri = [], fisse = {} } = q, no = new Set(muri.map(m => K(m[0], m[1]))), dove = vuole.map(id => posti.find(p => p.id === id)).filter(Boolean).map(p => K(p.x, p.y)); let giri = 0;
  const tessera = (m, n) => { for (const k of ['dritto', 'curva', 'trivio']) if (n[k] > 0) for (let r = 0; r < GIRI[k]; r++) if ((lati([k, r]) & m) === m) return [k, r]; return null; };
  const passo = (x, y, entra, celle, n) => {
    if (++giri > 400000) return null; const c = K(x, y), prova = (esce, poi) => { const m = entra | esce; if (fisse[c]) { if ((lati(fisse[c]) & m) !== m) return null; return poi({ ...celle, [c]: fisse[c] }, n); } const t = tessera(m, n); return t && poi({ ...celle, [c]: t }, { ...n, [t[0]]: n[t[0]] - 1 }); };
    if (x === a && y === 0) { const r = prova(1, q2 => dove.every(d => q2[d]) ? q2 : null); if (r) return r; }
    for (const [l, dx, dy, op] of VERSI) { const X = x + dx, Y = y + dy, d = K(X, Y); if (l === entra || X < 0 || Y < 0 || X >= w || Y >= h || no.has(d) || celle[d]) continue; const r = prova(l, (q2, n2) => passo(X, Y, op, q2, n2)); if (r) return r; } return null;
  };
  return passo(da, h - 1, 4, {}, q.tessere);
}
const VIE = { dritto: 'M50 -4C46 25 55 70 50 104', curva: 'M50 -4C50 40 62 50 104 50', trivio: 'M50 -4C46 25 55 70 50 104M50 50C70 47 85 54 104 50' };
const SEGNI = { nube: 'M22 66Q8 64 12 50T32 42Q38 26 54 32T72 44Q92 44 88 58T70 66Z M46 72L38 88M62 72L54 88', monte: 'M14 78L40 26L56 56L66 40L88 78M34 40L40 50L46 40', acqua: 'M14 36Q26 26 38 36T62 36T86 36M14 54Q26 44 38 54T62 54T86 54M14 72Q26 62 38 72T62 72T86 72', bosco: 'M30 70V56M30 56L16 56L30 30L44 56ZM68 76V62M68 62L54 62L68 36L82 62Z' };
const via = ([k, r], cls = '') => `<svg viewBox="0 0 100 100" class="${cls}" aria-hidden="true"><g transform="rotate(${r * 90} 50 50)"><path class="bordo" d="${VIE[k]}"/><path class="passi" d="${VIE[k]}"/></g></svg>`;
export function carta(q) {
  const { titolo, dice, w, h, da, a, posti, muri = [], fisse = {} } = q;
  if (auto.on) { auto.log?.('', [titolo, dice, ...posti.map(p => `${p.n}. ${p.d}`)].join('\n')); const v = auto.carta ? auto.carta(posti.map(p => p.id)) : [], c = soluzione(q, v) || soluzione(q); if (!c) throw new Error('carta senza strada: ' + titolo); return Promise.resolve({ strada: toccati(q, c), celle: c }); }
  return new Promise(res => {
    let celle = { ...fisse }, mano = 'dritto', fine = false; const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#carta win', `<b>${titolo}</b><p>${dice}</p><div class="foglio" style="--w:${w};--h:${h}"></div><div class="nota" aria-live="polite"></div><div class="mano"></div><button class="btn k via">Questa è la strada</button>`, ui.root), $ = s => d.querySelector(s), nota = t => { $('.nota').textContent = t; };
    const B = {}; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = K(x, y), b = B[c] = el('button', 'cas', '', $('.foglio')); b.dataset.c = c; b.onclick = () => tocca(x, y); }
    const M = ['dritto', 'curva', 'trivio', 'gomma'].map(k => { const b = el('button', 'tes', `${k === 'gomma' ? '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="gom" d="M22 62L56 24L82 46L48 82H34Z M40 42L66 64"/></svg>' : via([k, 0])}<span></span>`, $('.mano')); b.dataset.k = k; b.onclick = () => { mano = k; Audio.sfx('ok'); disegna(); }; return b; });
    const tocca = (x, y) => {
      if (fine) return; const c = K(x, y), p = posti.find(p => p.x === x && p.y === y), n = conta(q, celle); if (p) nota(`${p.n}. ${p.d}`);
      if (muri.some(m => m[0] === x && m[1] === y)) { Audio.sfx('no'); return nota('Di qui non si passa.'); } if (fisse[c]) { Audio.sfx('no'); return nota('Questo pezzo è già a inchiostro.'); }
      if (mano === 'gomma') { if (!celle[c]) return Audio.sfx('no'); celle = { ...celle }; delete celle[c]; Audio.sfx('passo'); } else if (celle[c]) { const [k, r] = celle[c]; celle = { ...celle, [c]: [k, (r + 1) % GIRI[k]] }; Audio.sfx('passo'); }
      else { if (n[mano] < 1) { Audio.sfx('no'); return nota('Di questi pezzi non ce ne sono più. Con la gomma se ne riprende uno.'); } let r = 0; for (let i = 0, m = -1; i < GIRI[mano]; i++) { const v = segui(q, { ...celle, [c]: [mano, i] }).viste.size; if (v > m) { m = v; r = i; } } celle = { ...celle, [c]: [mano, r] }; Audio.sfx('ok'); } disegna();
    };
    const disegna = () => {
      const { viste, arriva } = segui(q, celle), n = conta(q, celle);
      for (const c in B) { const [x, y] = c.split(',').map(Number), p = posti.find(p => p.x === x && p.y === y), m = muri.find(m => m[0] === x && m[1] === y), b = B[c]; b.className = 'cas' + (viste.has(c) ? ' viva' : '') + (fisse[c] ? ' fissa' : '') + (m ? ' muro' : ''); b.innerHTML = (m ? `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="segno" d="${SEGNI[m[2]] || SEGNI.monte}"/></svg>` : '') + (celle[c] ? via(celle[c]) : '') + (p ? `<i class="posto${viste.has(c) ? ' si' : ''}">${p.n}</i>` : '') + (x === a && !y ? '<i class="capo su">arrivo</i>' : x === da && y === h - 1 ? '<i class="capo">partenza</i>' : ''); b.setAttribute('aria-label', [p?.n, m ? 'non si passa' : celle[c] ? celle[c][0] : 'vuota', viste.has(c) ? 'sulla strada' : ''].filter(Boolean).join(', ')); }
      M.forEach(b => { const k = b.dataset.k; b.classList.toggle('su', k === mano); b.classList.toggle('no', k !== 'gomma' && n[k] < 1); b.setAttribute('aria-pressed', k === mano); b.querySelector('span').textContent = k === 'gomma' ? 'gomma' : '×' + n[k]; }); $('.via').disabled = !arriva;
    };
    $('.via').onclick = () => { if (fine || !segui(q, celle).arriva) return; fine = true; Audio.sfx('bell'); d.classList.add('fatto'); const { viste } = segui(q, celle), c = Object.fromEntries(Object.entries(celle).filter(([k]) => viste.has(k))); removeEventListener('keydown', tasti, true); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ strada: toccati(q, c), celle: c }); }, 800); };
    // Con la tastiera: frecce per muoversi sul foglio, 1-4 per scegliere il pezzo
    const tasti = e => { const i = '1234'.indexOf(e.key); if (e.key && i >= 0) { M[i].click(); return; } const v = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (!v) return; const [x, y] = (document.activeElement?.dataset?.c || K(da, h)).split(',').map(Number), b = B[K(x + v[0], y + v[1])]; if (b) { b.focus(); e.preventDefault(); e.stopPropagation(); } }; addEventListener('keydown', tasti, true);
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; nota('Si posa un pezzo toccando il foglio. Toccandolo ancora, gira.'); disegna();
  });
}
