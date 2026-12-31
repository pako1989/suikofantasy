// La bacheca della Rocca, a schermo: l'elenco dei fili, e i biglietti di quello scelto. I testi stanno in data/bacheca.js. Nelle prove auto.bacheca(filo, righe) dice quale riga aggiungere.
import { ui, el, auto, esc } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { STORY } from './data/story.js';
import { CHARS } from './data/chars.js';
import { FILI, nuoviB, aperti, pagina, leggi, daScrivere, scrivi } from './data/bacheca.js';
import { usciti, nuoviG, segnaG, pezzi } from './data/gazzetta.js';
const nome = k => k === 'teo' ? 'Teo' : k === 'latta' ? 'Latta' : STORY.names[k] || CHARS[k]?.name || '';
const foglio = ([k, t], i) => `<p class="f${k === 'aren' ? ' mio' : ''}" style="--g:${[-1.2, .9, -.5, 1.3, .4][i % 5]}deg">${esc(t)}<i>${k ? esc(nome(k)) : 'senza firma'}</i></p>`;
export function bacheca() {
  if (auto.on) { for (const n of nuoviG()) { segnaG(n); auto.log?.('', pezzi(n).flat().join('\n')); } for (const f of nuoviB()) { leggi(f); auto.log?.('', pagina(f).map(q => `${nome(q[0])}: ${q[1]}`).join('\n')); const L = daScrivere(f); if (L) scrivi(f, auto.bacheca?.(f, L) ?? 0); } return Promise.resolve(); }
  return new Promise(res => {
    const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#bacheca win', '', ui.root), chiudi = () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(); }, b = (t, k, f, dove) => { const x = el('button', 'btn ' + k, t, dove); x.onclick = () => { Audio.sfx('ok'); f(); }; return x; };
    const elenco = () => {
      const N = nuoviB(), L = FILI.filter(f => N.includes(f) || aperti().includes(f)); d.innerHTML = `<h3>La bacheca</h3>${L.length || usciti().length ? '' : '<p class="v">Un\'asse, sei puntine, nessun biglietto. Per ora.</p>'}`; const g = el('div', 'fili', '', d), G = usciti(), nuovi = nuoviG();
      for (const n of G.toReversed()) b(`<span>Gazzetta di Altariva</span>${nuovi.includes(n) ? '<em>nuova</em>' : `<small>${esc(n.t === 'Numero' ? 'senza numero' : n.t.toLowerCase())}</small>`}`, 'filo', () => giornale(n), g);
      for (const f of L) b(`<span>${esc(f.t)}</span>${N.includes(f) ? '<em>nuovo</em>' : daScrivere(f) ? '<small>si può rispondere</small>' : ''}`, 'filo', () => filo(f), g); b('Chiudi', 'k', chiudi, d); Input.onMenu = chiudi; Input.onOk = () => {};
    };
    // Il giornale: una pagina sola, con la macchia di chi l'ha portata
    const giornale = n => {
      segnaG(n); d.innerHTML = `<article class="gaz" tabindex="0"><header><b>Gazzetta di Altariva</b><small>${esc(n.t)} · Due corone. Una, se ha già avvolto qualcosa</small></header>${pezzi(n).map(([t, x]) => `<section><h4>${esc(t)}</h4><p>${esc(x)}</p></section>`).join('')}<footer>${esc(n.nota)}</footer></article>`; b('Indietro', 'k', elenco, d); Input.onMenu = elenco;
    };
    const filo = f => {
      leggi(f); d.innerHTML = `<h3>${esc(f.t)}</h3><div class="sughero">${pagina(f).map(foglio).join('')}</div>`; const q = d.querySelector('.sughero'), L = daScrivere(f); q.scrollTop = q.scrollHeight;
      if (L) { el('p', 'v', 'Aggiungi una riga', d); L.forEach((t, i) => b(esc(t), 'riga', () => { scrivi(f, i); filo(f); }, d)); } b('Indietro', 'k', elenco, d); Input.onMenu = elenco;
    };
    elenco();
  });
}
