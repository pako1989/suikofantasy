// Una casa tagliata a metà, e una cosa da nascondere perché la trovi qualcuno molto più tardi. La usa «Sotto la terza asse» (story47.js).
// q: { titolo, dice, posti: { id: [v, 'che cosa succede'] }, note: { id: ['che cosa si sa di quel posto'] }, no: { id: 'perché adesso non si può' } }
//   Gli id dei posti sono quelli di POSTI. v: 2 arriva, 1 arriva tardi o rovinata, 0 non arriva.
// → { k: il posto scelto, v, r }. Non c'è sconfitta: che cosa è arrivato lo racconta la storia. Nelle prove decide auto.nascondi(q), che restituisce il posto.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
// Nome, e dove sta nel disegno (percentuali)
export const POSTI = { trave: ['La trave del tetto', 50, 17], camino: ['Il camino', 27, 42], gradino: ['Il settimo gradino', 66, 45], architrave: ['L\'architrave', 79, 51], asse: ['La terza asse', 47, 69], cantina: ['La cantina', 50, 88], pozzo: ['Il pozzo', 7.6, 70], noce: ['Il noce', 92.4, 40] };
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, G = (x, y, w, h, f, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`;
// La casa in sezione: 320 per 240
const CASA = `<svg viewBox="0 0 320 240" aria-hidden="true">${G(0, 0, 320, 240, '#28304e')}${G(0, 168, 320, 72, '#3a2c28')}${G(0, 164, 320, 6, '#4e6a44')}
  ${P('M296 166V96h9v70z', '#5a4030')}${P('M270 92q0-34 30-36 26-2 26 30 0 32-30 30-26 0-26-24z', '#46683e')}
  ${G(12, 152, 24, 16, '#8a8490')}${P('M8 152h32v-4H8z', '#6a6470')}${P('M12 148v-22M36 148v-22M8 126l16-10 16 10', 'none', 'stroke="#6a4a34" stroke-width="3"')}${G(16, 168, 16, 46, '#1c1824')}
  ${G(66, 62, 190, 104, '#c8b088')}${G(74, 66, 174, 98, '#5a4438')}${G(74, 112, 116, 5, '#8a6242')}${G(82, 12, 16, 50, '#7a6c66')}${P('M54 66 161 12 268 66z', '#8a4438')}${P('M78 64 161 24 244 64z', '#3c2c2a')}${G(92, 44, 138, 7, '#a87848')}
  ${G(74, 120, 32, 44, '#8f8078')}${G(82, 136, 16, 28, '#1e1618')}${G(82, 62, 16, 58, '#7a6c66')}
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => G(158 + i * 9, 158 - i * 6, 11, 6 + i * 6, i === 6 ? '#d8a868' : '#a87848')).join('')}
  ${G(248, 128, 8, 38, '#4a3428')}${G(242, 120, 20, 8, '#d8d0c0')}${G(74, 164, 174, 6, '#a87848')}${G(136, 164, 20, 6, '#e0b878')}
  ${G(96, 180, 132, 46, '#241c22')}${G(104, 204, 18, 22, '#7a5236')}${G(126, 208, 16, 18, '#7a5236')}${P('M196 180v46M206 180v46M196 190h10M196 202h10M196 214h10', 'none', 'stroke="#8a6242" stroke-width="2"')}</svg>`;
export function nascondi(q) {
  const fatto = k => ({ k, v: q.posti[k][0], r: q.posti[k][1] });
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...Object.values(q.note).flat(), ...Object.values(q.no || {})].join('\n')); return Promise.resolve(fatto(auto.nascondi ? auto.nascondi(q) : Object.keys(q.posti).find(k => q.posti[k][0] === 2))); }
  return new Promise(res => {
    let sel = null, fine = false; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#nascondi win', `<div class="sin"><b>${q.titolo}</b><div class="casa">${CASA}</div></div><div class="des"><p>${q.dice}</p><div class="nota" aria-live="polite"></div><button class="btn k via">Nascondi qui</button></div>`, ui.root), $ = s => d.querySelector(s);
    for (const k in POSTI) { const b = el('button', 'pos' + (q.no?.[k] ? ' no' : ''), q.note[k]?.length ? `<i>${q.note[k].length}</i>` : '<i>?</i>', $('.casa')); b.dataset.k = k; b.style.left = POSTI[k][1] + '%'; b.style.top = POSTI[k][2] + '%'; b.setAttribute('aria-label', `${POSTI[k][0]}, ${q.note[k]?.length || 'nessuna'} ${q.note[k]?.length === 1 || !q.note[k]?.length ? 'cosa saputa' : 'cose sapute'}`); b.onclick = () => { if (fine) return; sel = k; Audio.sfx('passo'); disegna(); }; }
    const disegna = () => {
      for (const b of d.querySelectorAll('.pos')) { b.classList.toggle('su', b.dataset.k === sel); b.setAttribute('aria-pressed', b.dataset.k === sel); }
      $('.nota').innerHTML = !sel ? '<em>Tocca un posto per ricordare che cosa se ne sa.</em>' : `<b>${POSTI[sel][0]}</b><ul>${(q.note[sel] || []).map(t => `<li>${t}</li>`).join('') || '<li>Non se ne sa niente.</li>'}${q.no?.[sel] ? `<li class="no">${q.no[sel]}</li>` : ''}</ul>`; $('.nota').scrollTop = 0; $('.via').disabled = !sel || !!q.no?.[sel];
    };
    $('.via').onclick = async () => { if (fine || !sel || q.no?.[sel]) return; fine = true; Audio.sfx('knock'); d.classList.add('fatto'); await new Promise(r => setTimeout(r, 520)); Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(fatto(sel)); };
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; disegna();
  });
}
