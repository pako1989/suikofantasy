// Chi cammina così: si risentono dei passi e si confrontano con quelli delle persone conosciute. Lo usa «A orecchio» (story60.js).
// q: { titolo, dice, p: i passi da riconoscere, gente: { id: { n, look, p, d: come cammina } }, chi: l'id giusto, no: { id: perché non è quella persona } }
//   Nei passi: l piede leggero, P piede pesante, s legno, k qualcosa che tintinna, . una pausa. Ogni passo si vede anche, come un segno su una riga: si gioca anche senza audio.
// → { v: 0-2, errori }: 2 al primo colpo, 1 con un errore, 0 con di più; si arriva sempre in fondo. Nelle prove decide auto.andatura(q), che restituisce quanti errori.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { portraitURL } from './art/portraits.js';
const MS = 135, SUONO = { l: 'passo', P: 'passoP', s: 'legno', k: 'borsa' };
// L'impronta di un passo: i segni in fila, senza contare quanto sono lunghe le pause. Due persone non possono avere la stessa
export const impronta = p => { const s = p.replace(/\./g, ''); for (let n = 1; n <= s.length; n++) if (s.length % n === 0 && s.slice(0, n).repeat(s.length / n) === s) return s.slice(0, n); return s; };
export const riconosce = (q, id) => impronta(q.gente[id].p) === impronta(q.p);
export const voto = errori => Math.max(0, 2 - errori);
export function andatura(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...Object.values(q.gente).map(g => g.d), ...Object.values(q.no)].join('\n')); const n = auto.andatura ? auto.andatura(q) : 0; return Promise.resolve({ v: voto(n), errori: n }); }
  return new Promise(res => {
    let sel = null, errori = 0, fine = false, timer = []; const okP = Input.onOk, menuP = Input.onMenu; Audio.piano(1);
    const riga = p => `<div class="riga" aria-hidden="true">${[...p].map((c, i) => c === '.' ? '' : `<i class="${c === 'P' ? 'gr' : c}" data-i="${i}" style="left:${(i + .5) / p.length * 100}%"></i>`).join('')}</div>`;
    const d = el('div', '#andatura win', `<b class="tit">${q.titolo}</b><p class="dice" aria-live="polite">${q.dice}</p><div class="ignoto">${riga(q.p)}<button class="btn risenti">Risenti i passi</button></div><div class="gente">${Object.entries(q.gente).map(([k, g]) => `<button data-k="${k}"><img src="${portraitURL(g.look)}" alt=""><span>${g.n}</span></button>`).join('')}</div><div class="suoi"><p>Tocca una persona per ricordarti come cammina.</p></div><button class="btn k fatto" disabled>Scegli una persona</button>`, ui.root);
    const $ = s => d.querySelector(s), basta = () => { timer.forEach(clearTimeout); timer = []; d.querySelectorAll('.su').forEach(e => e.classList.remove('su')); };
    const suona = (p, dove) => { basta(); [...p].forEach((c, i) => { if (c !== '.') timer.push(setTimeout(() => { Audio.sfx(SUONO[c]); dove.querySelector(`[data-i="${i}"]`)?.classList.add('su'); }, i * MS)); }); };
    const esci = () => { basta(); Audio.piano(0); Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ v: voto(errori), errori }); };
    $('.risenti').onclick = () => suona(q.p, $('.ignoto'));
    d.querySelectorAll('.gente button').forEach(b => { b.onclick = () => { if (fine) return; sel = b.dataset.k; d.querySelectorAll('.gente button').forEach(x => x.classList.toggle('sel', x === b)); const g = q.gente[sel]; $('.suoi').innerHTML = `${riga(g.p)}<p>${g.d}</p>`; suona(g.p, $('.suoi')); const f = $('.fatto'); f.disabled = false; f.textContent = `È ${g.n}`; }; });
    $('.fatto').onclick = () => {
      if (fine) return esci(); if (sel === q.chi || errori > 1) { fine = true; sel = q.chi; Audio.sfx('ok'); d.classList.add('fatta'); d.querySelectorAll('.gente button').forEach(x => x.classList.toggle('sel', x.dataset.k === sel)); $('.dice').textContent = q.gente[sel].d; $('.fatto').textContent = 'Continua'; return suona(q.p, $('.ignoto')); }
      errori++; Audio.sfx('no'); $('.dice').textContent = q.no[sel]; d.querySelector(`[data-k="${sel}"]`).disabled = true; sel = null; const f = $('.fatto'); f.disabled = true; f.textContent = 'Scegli una persona';
    };
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; timer.push(setTimeout(() => suona(q.p, $('.ignoto')), 500));
  });
}
