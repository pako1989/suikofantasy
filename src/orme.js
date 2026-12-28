// Le orme: tante piste che si incrociano nella neve, e una sola da seguire, leggendo com'è fatta. La usa «Dove finiscono i passi» (story42.js).
// q: { titolo, dice, sa: [com'è fatta l'orma giusta], w, h, luce, piste: [{ t, via: [[x, y], ...], o, dice }], vento: ['x,y'] }
//   piste[0] è quella giusta: comincia dove si parte e finisce dove si arriva. `via` sono gli angoli, in linea retta fra l'uno e l'altro.
//   t: 'lupo' | 'cane' | 'volpe' | 'bimba' | 'stivale'; o: { fondo, vecchio, striscia, tacco }: più pesante, mezza coperta, zampa che striscia, tacco consumato
//   vento: caselle dove la neve ha coperto tutto. dice: che cosa si capisce mettendoci il piede
// → { voto: 2 senza mai sbagliare, 1 se si arriva, 0 se finisce la luce, passi, errori }. Non c'è sconfitta: lo racconta la storia. Nelle prove decide auto.orme(q).
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const K = 40, c = v => v * K + K / 2;
// Gli angoli diventano caselle, una per passo
export const caselle = via => via.slice(1).reduce((L, [x, y]) => { let [i, j] = L[L.length - 1]; while (i !== x || j !== y) { i += Math.sign(x - i); j += Math.sign(y - j); L.push([i, j]); } return L; }, [via[0]]);
export const soluzione = q => caselle(q.piste[0].via);
// Un'orma sola, con la punta verso l'alto
const orma = (t, o, i) => {
  const D = { lupo: '<ellipse cy="2.6" rx="3.5" ry="2.8"/><ellipse cx="-3.3" cy="-1.6" rx="1.4" ry="2"/><ellipse cx="3.3" cy="-1.6" rx="1.4" ry="2"/><ellipse cx="-1.3" cy="-4.2" rx="1.3" ry="2"/><ellipse cx="1.3" cy="-4.2" rx="1.3" ry="2"/>', volpe: '<ellipse cy="1.4" rx="1.6" ry="1.3"/><circle cx="-1.5" cy="-.8" r=".8"/><circle cx="1.5" cy="-.8" r=".8"/><circle cy="-2" r=".9"/>', bimba: '<path d="M-1.8 4.6Q-2.4 1-2-2T0-5 2-2 1.8 4.6Q0 5.8-1.8 4.6Z"/>' };
  if (t === 'cane') return `<g transform="scale(.74)">${D.lupo}</g>`;
  if (t === 'stivale') return `<g transform="scale(1.22)"><path d="M-2.6 1Q-3.6-3-2.6-6T0-8.2 2.6-6 2.6 1Z"/>${o.tacco ? '<path d="M-2.4 3H0L-2 7.4Z"/>' : '<path d="M-2.4 3H2.4V7H-2.4Z"/>'}</g>`;
  return D[t] + (o.striscia && i % 4 === 1 ? '<path d="M-1 6h2l-.4 6h-1.2z" opacity=".75"/>' : '');
};
const LARGO = { lupo: 1.4, cane: 5.4, volpe: .5, bimba: 3, stivale: 4.4 }, OGNI = { lupo: 13, cane: 11, volpe: 9, bimba: 10, stivale: 17 };
const disegno = q => q.piste.map((p, n) => {
  const o = p.o || {}, L = caselle(p.via).map(([x, y]) => [c(x), c(y)]), lato = (n % 3 - 1) * (n ? 8 : 0) || (n ? 9 : -5); let s = '', i = 0, resto = 4;
  for (let k = 1; k < L.length; k++) { const [x, y] = L[k - 1], dx = L[k][0] - x, dy = L[k][1] - y, d = Math.hypot(dx, dy), u = dx / d, v = dy / d, g = Math.atan2(u, -v) * 180 / Math.PI; for (let r = resto; r < d; r += OGNI[p.t], i++) { const f = lato + (i % 2 ? 1 : -1) * LARGO[p.t]; s += `<g transform="translate(${(x + u * r - v * f).toFixed(1)} ${(y + v * r + u * f).toFixed(1)}) rotate(${g.toFixed(0)})${o.fondo ? ' scale(1.16)' : ''}">${orma(p.t, o, i)}</g>`; } resto = 5; }
  return `<g class="pista ${o.fondo ? 'fondo' : ''} ${o.vecchio ? 'vecchio' : ''}">${s}</g>`;
}).join('');
export function orme(q) {
  const via = soluzione(q), giusta = new Set(via.map(String)), fine = String(via[via.length - 1]);
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...q.sa, ...q.piste.map(p => p.dice || '')].join('\n')); const voto = auto.orme ? auto.orme(q) : 2; return Promise.resolve({ voto, passi: via.length - 1, errori: voto === 2 ? 0 : 3 }); }
  return new Promise(res => {
    let [x, y] = via[0], luce = q.luce, errori = 0, passi = 0, chiusa = false, dice = 'Tocca una casella accanto a te'; const viste = new Set([String([x, y])]), okP = Input.onOk, menuP = Input.onMenu, vento = new Set(q.vento || []);
    const d = el('div', '#orme win', `<div class="testo"><b>${q.titolo}</b><p>${q.dice}</p><ul>${q.sa.map(s => `<li>${s}</li>`).join('')}</ul><div class="luce" role="img"><i></i></div><div class="esito" aria-live="polite"></div></div><div class="neve" style="--w:${q.w};--h:${q.h}"><svg viewBox="0 0 ${q.w * K} ${q.h * K}" aria-hidden="true">${disegno(q)}${[...vento].map(k => { const [a, b] = k.split(','); return `<rect class="vento" x="${a * K + 1}" y="${b * K + 1}" width="${K - 2}" height="${K - 2}" rx="13"/>`; }).join('')}</svg><div class="caselle"></div></div>`, ui.root), $ = s => d.querySelector(s);
    const V = $('.caselle'); for (let j = 0; j < q.h; j++) for (let i = 0; i < q.w; i++) { const b = el('button', '', '', V); b.dataset.k = i + ',' + j; b.setAttribute('aria-label', `Colonna ${i + 1}, riga ${j + 1}`); b.onclick = () => va(i, j); }
    const disegna = () => { for (const b of V.children) { const [i, j] = b.dataset.k.split(',').map(Number); b.className = (i === x && j === y ? 'qui ' : '') + (Math.abs(i - x) + Math.abs(j - y) === 1 ? 'si ' : '') + (viste.has(b.dataset.k) ? 'vista ' + (giusta.has(b.dataset.k) ? '' : 'male') : ''); } $('.luce i').style.width = luce / q.luce * 100 + '%'; $('.luce').setAttribute('aria-label', `Luce: ${luce} passi`); $('.luce').classList.toggle('poca', luce <= 4); $('.esito').textContent = dice; };
    const chiude = async voto => { chiusa = true; d.classList.add('fatto'); await new Promise(r => setTimeout(r, voto ? 900 : 1500)); Input.onOk = okP; Input.onMenu = menuP; removeEventListener('keydown', tasti); d.remove(); res({ voto, passi, errori }); };
    const va = (i, j) => {
      if (chiusa || i < 0 || j < 0 || i >= q.w || j >= q.h || Math.abs(i - x) + Math.abs(j - y) !== 1) return; const k = i + ',' + j, nuova = !viste.has(k); x = i; y = j; luce--; passi++; viste.add(k); Audio.sfx('passo');
      if (giusta.has(k)) dice = vento.has(k) ? 'Qui il vento ha coperto tutto. Guarda più in là.' : ''; else { if (nuova) { errori++; Audio.sfx('no'); } const p = q.piste.slice(1).find(p => caselle(p.via).some(s => String(s) === k)); dice = vento.has(k) ? 'Neve portata dal vento. Sotto non c\'è niente.' : p ? p.dice : 'Neve pulita. Di qui non è passato nessuno.'; }
      if (k === fine) { dice = 'Eccola.'; Audio.sfx('ok'); disegna(); return chiude(errori ? 1 : 2); } if (luce <= 0) { dice = 'Non si vede più niente.'; disegna(); return chiude(0); } disegna();
    };
    const DIR = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }, tasti = e => { const v = DIR[e.key]; if (v) { e.preventDefault(); va(x + v[0], y + v[1]); } }; addEventListener('keydown', tasti); const esce = () => { if (chiusa) return; chiusa = true; Input.onOk = okP; Input.onMenu = menuP; removeEventListener('keydown', tasti); d.remove(); res(null); }; Input.onOk = () => {}; Input.onMenu = () => { if (q.smetti) esce(); }; smetti($('.testo'), q, esce); disegna();
  });
}
