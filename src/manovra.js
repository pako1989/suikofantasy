// Una manovra sul plastico: tre soldatini da portare tutti all'uscita, una casella per volta, mentre le ronde girano sempre allo stesso modo. La usa «Pareggio» (story46.js).
// q: { titolo, dice, righe: ['.#.U'], noi: [[x, y]], ronde: [{ giro: [[x, y], ...], r }], max }
//   Righe: . libero, # ostacolo, U uscita. Ogni mossa sposta un pezzo, o nessuno; poi ogni ronda fa un passo del suo giro e guarda avanti per r caselle, finché non trova un ostacolo.
//   Chi resta in vista è perso. Chi arriva sull'uscita è salvo. Se ne può tornare indietro di una mossa, sempre.
// → { v: 2 tutti salvi, 1 almeno uno salvo, 0 nessuno; salvi, mosse }. Nelle prove decide auto.manovra(q), che restituisce le mosse: [pezzo, x, y] oppure null per aspettare.
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const cella = (q, x, y) => q.righe[y]?.[x] || '#', stesso = (a, b) => a[0] === b[0] && a[1] === b[1];
const via = (R, t) => { const n = R.giro.length, a = R.giro[t % n], b = R.giro[(t + 1) % n]; return n === 1 ? R.d : [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])]; };
// Le caselle in vista al tempo t: dove sta ogni ronda, e quelle davanti
export const vista = (q, t) => { const V = new Set(); for (const R of q.ronde) { let [x, y] = R.giro[t % R.giro.length]; const d = via(R, t); V.add(x + ',' + y); for (let i = 0; i < R.r; i++) { x += d[0]; y += d[1]; if (cella(q, x, y) === '#') break; V.add(x + ',' + y); } } return V; };
export const parti = q => ({ t: 0, noi: q.noi.map(p => [...p]), persi: [], salvi: [] });
const vivi = s => s.noi.map((p, i) => i).filter(i => !s.persi.includes(i) && !s.salvi.includes(i));
export const lecite = (q, s, i) => vivi(s).includes(i) ? [[1, 0], [-1, 0], [0, 1], [0, -1]].map(d => [s.noi[i][0] + d[0], s.noi[i][1] + d[1]]).filter(p => cella(q, ...p) !== '#' && !vivi(s).some(j => stesso(s.noi[j], p))) : [];
export function muovi(q, s, m) {
  const n = { t: s.t + 1, noi: s.noi.map(p => [...p]), persi: [...s.persi], salvi: [...s.salvi] }; if (m) { n.noi[m[0]] = [m[1], m[2]]; if (cella(q, m[1], m[2]) === 'U') n.salvi.push(m[0]); }
  const V = vista(q, n.t); for (const i of vivi(n)) if (V.has(n.noi[i].join())) n.persi.push(i); return n;
}
// La strada più corta che li salva tutti, cercata a ventaglio. `quanti` abbassa la pretesa
export function soluzione(q, da = parti(q), quanti = q.noi.length) {
  const P = q.ronde.reduce((a, R) => { const m = (a, b) => b ? m(b, a % b) : a; return a * R.giro.length / m(a, R.giro.length); }, 1), K = s => s.t % P + '|' + s.noi.map((p, i) => s.salvi.includes(i) ? 'S' : s.persi.includes(i) ? 'X' : p.join()).sort().join(' ');
  let L = [[da, null, null]]; const visti = new Set([K(da)]); while (L.length) {
    const N = []; for (const e of L) { const s = e[0]; if (s.salvi.length >= quanti) { const R = []; for (let x = e; x[1]; x = x[1]) R.unshift(x[2]); return R; } if (s.t >= q.max || s.noi.length - s.persi.length < quanti) continue; for (const m of [null, ...vivi(s).flatMap(i => lecite(q, s, i).map(p => [i, ...p]))]) { const n = muovi(q, s, m === null ? null : m); if (n.noi.length - n.persi.length < quanti) continue; const k = K(n); if (!visti.has(k)) { visti.add(k); N.push([n, e, m]); } } } L = N;
  } return null;
}
const esito = (q, s) => ({ v: s.salvi.length === q.noi.length ? 2 : s.salvi.length ? 1 : 0, salvi: s.salvi.length, mosse: s.t });
const VERSO = { '1,0': 0, '0,1': 90, '-1,0': 180, '0,-1': 270 };
export function manovra(q) {
  const N = q.noi.length;
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...q.nomi].join('\n')); let s = parti(q); for (const m of (auto.manovra ? auto.manovra(q) : soluzione(q)) || []) { if (s.t >= q.max) break; if (m && !lecite(q, s, m[0]).some(p => stesso(p, [m[1], m[2]]))) continue; s = muovi(q, s, m); } return Promise.resolve(esito(q, s)); }
  return new Promise(res => {
    const okP = Input.onOk, menuP = Input.onMenu, W = q.righe[0].length, H = q.righe.length; let S = [parti(q)], sel = 0, fine = false;
    const d = el('div', '#manovra win', `<div class="sin"><b>${q.titolo}</b><p>${q.dice}</p><small><i class="oc"></i> dove guarderanno dopo la tua mossa</small><div class="esito" aria-live="polite"></div></div><div class="des"><div class="campo" style="--w:${W};--h:${H}"></div><div class="giu"><button class="btn k asp">Aspetta</button><button class="btn k ind">Indietro</button><button class="btn k via">Firma</button></div></div>`, ui.root), $ = s => d.querySelector(s), ora = () => S[S.length - 1];
    const disegna = (m, nuovi = []) => {
      const s = ora(), V = vista(q, s.t + 1), L = vivi(s), F = $('.campo'); fine = !L.length || s.t >= q.max; if (!L.includes(sel)) sel = L[0] ?? -1; const P = fine ? [] : lecite(q, s, sel); F.innerHTML = '';
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const c = q.righe[y][x], i = L.find(j => stesso(s.noi[j], [x, y])), R = q.ronde.find(R => stesso(R.giro[s.t % R.giro.length], [x, y])), p = P.some(z => stesso(z, [x, y])), b = el('button', ['cs', c === '#' && 'mu', c === 'U' && 'us', !fine && V.has(x + ',' + y) && 'oc', p && 'si'].filter(Boolean).join(' '), '', F); b.dataset.c = x + ',' + y;
        if (i !== undefined) b.innerHTML = `<span class="pe${i === sel ? ' su' : ''}">${q.nomi[i][0]}</span>`; if (R) { const v = via(R, s.t); b.innerHTML += `<span class="ro"><i style="rotate:${VERSO[v.join()] ?? 0}deg"></i></span>`; } if (c === 'U' && s.salvi.length) b.innerHTML += `<em>${s.salvi.length}</em>`;
        b.setAttribute('aria-label', [`colonna ${x + 1}, riga ${y + 1}`, c === '#' ? 'roccia' : c === 'U' ? 'uscita' : '', i !== undefined ? q.nomi[i] : '', R ? 'ronda' : '', V.has(x + ',' + y) ? 'in vista' : '', p ? 'ci si può andare' : ''].filter(Boolean).join(', ')); b.disabled = fine || c === '#' || (i === undefined && !p); b.onclick = () => { if (fine) return; if (i !== undefined) { sel = i; Audio.sfx('passo'); return disegna(); } passo([sel, x, y]); };
      }
      const fuori = s.salvi.length, r = q.max - s.t; $('.esito').textContent = m || (nuovi.length ? `${nuovi.map(j => q.nomi[j]).join(' e ')}: ${nuovi.length > 1 ? 'visti' : 'visto'}. Si può tornare indietro.` : fine ? (fuori === N ? 'Fuori tutti.' : `Fuori ${fuori} su ${N}.`) : `${q.nomi[sel]}. Fuori ${fuori} su ${N}. ${r <= 12 ? `Restano ${r} mosse.` : ''}`);
      $('.asp').disabled = fine; $('.ind').disabled = S.length < 2; $('.via').disabled = !fine; d.classList.toggle('fatto', fine);
    };
    const passo = m => { const a = ora(), n = muovi(q, a, m); S.push(n); const X = n.persi.slice(a.persi.length); Audio.sfx(X.length ? 'ko' : n.salvi.length > a.salvi.length ? 'heal' : 'passo'); disegna('', X); };
    $('.asp').onclick = () => { if (!fine) passo(null); }; $('.ind').onclick = () => { if (S.length > 1) { S.pop(); Audio.sfx('time'); disegna(); } }; $('.via').onclick = () => { if (!fine) return; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(esito(q, ora())); };
    const esce = () => { if (!d.isConnected) return; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(null); }; smetti($('.giu'), q, esce); if (q.smetti) $('.via').textContent = 'Fatto'; Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => { if (q.smetti) esce(); }; disegna();
  });
}
