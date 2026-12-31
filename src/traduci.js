// Tradurre una frase: traduci({ titolo, chi, orig, dice, pezzi: [[com'è, più dolce, più dura]] }) restituisce la versione scelta per ogni pezzo (0 com'è stato detto, 1 più dolce, 2 più dura).
// Non c'è una risposta giusta: quello che cambia è che cosa arriva dall'altra parte. tono(...scelte) riassume più frasi: 0 fedele (almeno metà dei pezzi), 1 addolcita, 2 indurita.
// Nelle prove decide auto.traduci. Lo usa «La traduttrice» (story62.js).
import { ui, el, auto } from './ui.js';
import { portraitURL } from './art/portraits.js';
import { Audio } from './audio.js';
import { Input } from './input.js';
const COME = ['Com\'è stato detto', 'Più dolce', 'Più dura'];
export const tono = (...L) => { const v = L.flat(), n = k => v.filter(x => x === k).length; return n(0) * 2 >= v.length ? 0 : n(2) >= n(1) ? 2 : 1; };
export function traduci(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.orig, q.dice, ...q.pezzi.flat()].join('\n')); return Promise.resolve(auto.traduci ? auto.traduci(q) : q.pezzi.map(() => 0)); }
  return new Promise(res => {
    const v = q.pezzi.map(() => -1), okP = Input.onOk, menuP = Input.onMenu; Audio.piano(1);
    const d = el('div', '#traduci win', `<b class="tit">${q.titolo}</b><div class="detta"><img src="${portraitURL(q.chi)}" alt=""><p lang="und">${q.orig}</p></div><p class="dice">${q.dice}</p><div class="pezzi">${q.pezzi.map((_, i) => `<button data-i="${i}" class="vuoto"><small>Tocca per tradurre</small><span>. . .</span></button>`).join('')}</div><button class="btn k dillo" disabled>Dillo</button>`, ui.root);
    const f = d.querySelector('.dillo');
    d.querySelectorAll('.pezzi button').forEach((b, i) => { b.onclick = () => { v[i] = (v[i] + 1) % 3; Audio.sfx('passo'); b.className = 'v' + v[i]; b.innerHTML = `<small>${COME[v[i]]}</small><span>${q.pezzi[i][v[i]]}</span>`; f.disabled = v.includes(-1); }; });
    f.onclick = () => { Audio.sfx('ok'); Audio.piano(0); Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(v); };
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {};
  });
}
