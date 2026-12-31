// La nicchia delle cose, a schermo: l'elenco, e l'oggetto scelto da guardare da vicino. I testi e i disegni stanno in data/cose.js. Con auto.on si guarda tutto da solo.
import { ui, el, auto, esc } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { STORY } from './data/story.js';
import { CHARS } from './data/chars.js';
import { COSE, posa, nomeC, vista, tocca, toccato, dice } from './data/cose.js';
import { S } from './state.js';
const nome = k => k === 'latta' ? 'Latta' : CHARS[k]?.name || STORY.names[k] || k, svg = d => `<svg viewBox="0 0 300 200" role="img" aria-hidden="true">${d}</svg>`;
export function cose() {
  const L = posa(); if (auto.on) { for (const q of L) { if (S.flags.cose[q.k]) continue; vista(q); q.p.forEach((x, i) => tocca(q, i)); const v = dice(q); auto.log?.('', [q.t, ...q.p.map(x => x[2]), v ? `${nome(v[0])}: ${v[1]}` : ''].join('\n')); } return Promise.resolve(); }
  return new Promise(res => {
    const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#cose win', '', ui.root), chiudi = () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(); }; let su = 0; Input.onOk = () => {};
    const b = (t, k, f, dove = d) => { const x = el('button', 'btn ' + k, t, dove); x.onclick = () => { Audio.sfx('ok'); f(); }; return x; };
    const elenco = () => {
      const vuoti = COSE.length - L.length; d.className = 'win'; d.innerHTML = `<h3>Le cose</h3><p class="v">${vuoti ? `Sulle assi c'è ancora posto.` : 'Non ci sta più niente. Servirebbe un\'altra asse.'}</p>`; const g = el('div', 'assi', '', d);
      for (const q of L) { const x = b(`${svg(q.d)}<span>${esc(nomeC(q))}</span>${S.flags.cose[q.k] ? '' : '<em>nuovo</em>'}`, 'cosa', () => apri(q), g); x.dataset.k = q.k; }
      for (let i = 0; i < Math.min(vuoti, 3); i++) el('div', 'cosa vuoto', '', g); b('Chiudi', 'k', chiudi); g.scrollTop = su; Input.onMenu = chiudi;
    };
    const apri = q => {
      su = d.querySelector('.assi')?.scrollTop ?? su; vista(q); const v = dice(q), i = L.indexOf(q); d.className = 'win una'; d.innerHTML = `<div class="pal">${svg(q.d)}</div><div class="txt" tabindex="0"><h3>${esc(nomeC(q))}</h3><p>${esc(q.t)}</p><p class="det" aria-live="polite"></p>${v ? `<p class="dice"><b>${esc(nome(v[0]))}</b> ${esc(v[1])}</p>` : ''}</div>`;
      const pal = d.querySelector('.pal'), det = d.querySelector('.det'), scrivi = () => { const n = q.p.filter((x, j) => toccato(q, j)).length; if (!det.dataset.j) det.innerHTML = `<i>${n === q.p.length ? 'Tocca un segno per riguardare.' : 'Tocca i segni, per guardare più da vicino.'}</i>`; }; scrivi();
      q.p.forEach(([x, y, t], j) => { const u = el('button', 'segnoC' + (toccato(q, j) ? ' fatto' : ''), '', pal); u.style.left = x / 3 + '%'; u.style.top = y / 2 + '%'; u.setAttribute('aria-label', `Particolare ${j + 1}`); u.onclick = () => { Audio.sfx('passo'); tocca(q, j); u.classList.add('fatto'); pal.querySelectorAll('.qui').forEach(z => z.classList.remove('qui')); u.classList.add('qui'); det.dataset.j = j; det.textContent = t; det.scrollIntoView({ block: 'nearest' }); }; });
      const r = el('div', 'riga', '', d); const p = b('‹', '', () => apri(L[(i - 1 + L.length) % L.length]), r), n = b('›', '', () => apri(L[(i + 1) % L.length]), r); p.setAttribute('aria-label', 'Oggetto precedente'); n.setAttribute('aria-label', 'Oggetto seguente'); if (L.length < 2) p.disabled = n.disabled = true; b('Alle assi', 'k', elenco, r); Input.onMenu = elenco;
    };
    elenco();
  });
}
