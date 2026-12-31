// La bacheca della Rocca, a schermo: l'elenco dei fili, e i biglietti di quello scelto. I testi stanno in data/bacheca.js. Nelle prove auto.bacheca(filo, righe) dice quale riga aggiungere.
import { ui, el, auto, esc } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { STORY } from './data/story.js';
import { CHARS } from './data/chars.js';
import { FILI, nuoviB, aperti, pagina, leggi, daScrivere, scrivi } from './data/bacheca.js';
import { COMMISSIONI, GIRI, chieste, inGiro, tornati, liberi, adatti, vista, manda, accogli, racconto, fatta } from './data/commissioni.js';
import { S, give } from './state.js';
import { ITEMS } from './data/chars.js';
import { miniatura } from './art/portraits.js';
import { usciti, nuoviG, segnaG, pezzi } from './data/gazzetta.js';
import { EDICOLE, escono, nuoviE, segnaE } from './data/gazzetta2.js';
const nome = k => k === 'teo' ? 'Teo' : k === 'latta' ? 'Latta' : STORY.names[k] || CHARS[k]?.name || '';
const foglio = ([k, t], i) => `<p class="f${k === 'aren' ? ' mio' : ''}" style="--g:${[-1.2, .9, -.5, 1.3, .4][i % 5]}deg">${esc(t)}<i>${k ? esc(nome(k)) : 'senza firma'}</i></p>`;
const pagina_ = (testata, motto, n) => `<article class="gaz" tabindex="0"><header><b>${esc(testata)}</b><small>${esc(n.t)} · ${esc(motto)}</small></header>${pezzi(n).map(([t, x]) => `<section><h4>${esc(t)}</h4><p>${esc(x)}</p></section>`).join('')}<footer>${esc(n.nota)}</footer></article>`;
// L'edicola di una città: se è uscito qualcosa di nuovo si apre da solo l'ultimo numero, altrimenti si scelgono gli arretrati
export function edicola(m) {
  const E = EDICOLE[m], L = escono(m).toReversed(); if (auto.on) { for (const n of nuoviE(m)) { segnaE(n); auto.log?.('', pezzi(n).flat().join('\n')); } return Promise.resolve(); }
  return new Promise(res => {
    const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#bacheca win', '', ui.root), chiudi = () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(); }, b = (t, k, f, dove = d) => { const x = el('button', 'btn ' + k, t, dove); x.onclick = () => { Audio.sfx('ok'); f(); }; return x; }; Input.onOk = () => {};
    const apri = n => { segnaE(n); d.innerHTML = pagina_(E.t, E.m, n); if (L.length > 1) b('Altri numeri', '', elenco); b('Chiudi', 'k', chiudi); Input.onMenu = L.length > 1 ? elenco : chiudi; };
    const elenco = () => { const N = nuoviE(m); d.innerHTML = `<h3>${esc(E.t)}</h3>`; const g = el('div', 'fili', '', d); for (const n of L) b(`<span>${esc(n.t)}</span>${N.includes(n) ? '<em>nuovo</em>' : ''}`, 'filo', () => apri(n), g); b('Chiudi', 'k', chiudi); Input.onMenu = chiudi; };
    nuoviE(m).includes(L[0]) ? apri(L[0]) : elenco();
  });
}
export function bacheca() {
  if (auto.on) { for (const n of nuoviG()) { segnaG(n); auto.log?.('', pezzi(n).flat().join('\n')); } for (const f of nuoviB()) { leggi(f); auto.log?.('', pagina(f).map(q => `${nome(q[0])}: ${q[1]}`).join('\n')); const L = daScrivere(f); if (L) scrivi(f, auto.bacheca?.(f, L) ?? 0); } if (auto.commissioni) { if (tornati()) accogli(give); const q = !inGiro() && chieste().find(q => liberi(q).length > 1); if (q) manda(q, ...liberi(q).slice(0, 2)); } for (const q of chieste()) vista(q); return Promise.resolve(); }
  return new Promise(res => {
    const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#bacheca win', '', ui.root), chiudi = () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(); }, b = (t, k, f, dove) => { const x = el('button', 'btn ' + k, t, dove); x.onclick = () => { Audio.sfx('ok'); f(); }; return x; };
    const elenco = () => {
      const N = nuoviB(), L = FILI.filter(f => N.includes(f) || aperti().includes(f)); d.innerHTML = `<h3>La bacheca</h3>${L.length || usciti().length || chieste().length || inGiro() ? '' : '<p class="v">Un\'asse, sei puntine, nessun biglietto. Per ora.</p>'}`; const g = el('div', 'fili', '', d), G = usciti(), nuovi = nuoviG();
      const v = inGiro(), C = chieste(), fatte = COMMISSIONI.filter(fatta), mai = C.filter(q => !S.flags.comm?.lette?.includes(q.id)).length;
      if (v || C.length || fatte.length) b(`<span>Commissioni</span>${v && !v.manca ? '<em>sono tornati</em>' : v ? `<small>${v.chi.map(nome).join(' e ')} in giro</small>` : mai ? '<em>chiedono una mano</em>' : C.length ? `<small>${C.length === 1 ? 'una da fare' : C.length + ' da fare'}</small>` : '<small>tutte fatte</small>'}`, 'filo comm', commissioni, g);
      for (const n of G.toReversed()) b(`<span>Gazzetta di Altariva</span>${nuovi.includes(n) ? '<em>nuova</em>' : `<small>${esc(n.t === 'Numero' ? 'senza numero' : n.t.toLowerCase())}</small>`}`, 'filo', () => giornale(n), g);
      for (const f of L) b(`<span>${esc(f.t)}</span>${N.includes(f) ? '<em>nuovo</em>' : daScrivere(f) ? '<small>si può rispondere</small>' : ''}`, 'filo', () => filo(f), g); b('Chiudi', 'k', chiudi, d); Input.onMenu = chiudi; Input.onOk = () => {};
    };
    // Le commissioni: chi è fuori, che cosa si chiede, i racconti di chi è tornato
    const commissioni = () => {
      if (tornati()) return ritorno(); const v = inGiro(), C = chieste(), fatte = COMMISSIONI.filter(fatta).toReversed(); d.innerHTML = `<h3>Commissioni</h3><p class="v">${v ? `${v.chi.map(nome).join(' e ')} sono fuori: «${esc(v.q.t)}». ${v.manca === 1 ? 'Ancora uno scontro vinto' : `Ancora ${v.manca} scontri vinti`} senza di loro, e tornano.` : C.length ? 'Due di quelli che non combattono possono dare una mano.' : 'Per adesso nessuno chiede niente.'}</p>`; const g = el('div', 'fili', '', d);
      for (const q of C) if (q !== v?.q) b(`<span>${esc(q.t)}</span>${S.flags.comm?.lette?.includes(q.id) ? '' : '<em>nuova</em>'}`, 'filo', () => scelta(q), g);
      for (const q of fatte) b(`<span>${esc(q.t)}</span><small>${fatta(q).map(nome).join(' e ')}</small>`, 'filo', () => foglietti(q), g); C.forEach(vista); b('Indietro', 'k', elenco, d); Input.onMenu = elenco;
    };
    const foglietti = (q, dono) => { d.innerHTML = `<h3>${esc(q.t)}</h3><div class="sughero" tabindex="0">${racconto(q).map(foglio).join('')}</div>${dono ? `<p class="v">Hanno portato: ${dono.map(([k, n]) => `<b>${esc(ITEMS[k].name)}</b>${n > 1 ? ' ×' + n : ''}`).join(', ')}.<br>Adesso si conoscono un po' meglio.</p>` : ''}`; b('Indietro', 'k', commissioni, d); Input.onMenu = commissioni; };
    const ritorno = () => { const { q } = tornati(), dono = accogli(give); Audio.sfx('chest'); foglietti(q, dono); };
    const scelta = q => {
      vista(q); const fuori = inGiro(), L = liberi(q), due = new Set(); d.innerHTML = `<h3>${esc(q.t)}</h3><div class="sughero basso">${foglio(q.txt, 0)}</div><p class="v">${fuori ? `Aspettate che tornino ${fuori.chi.map(nome).join(' e ')}: si manda fuori una coppia alla volta.` : L.length > 1 ? `Chi va? Scegline due. Tornano dopo ${GIRI} scontri vinti, se non li porti con te.` : 'Chi sarebbe adatto sta combattendo con te. Serve qualcuno che resti fuori squadra.'}</p>`;
      const r = el('div', 'chi', '', d); for (const k of adatti(q)) { const x = el('button', '', `<img alt="" src="${miniatura(k)}"><span>${esc(CHARS[k].name)}</span>${L.includes(k) ? '' : '<small>con te</small>'}`, r); x.disabled = !!fuori || L.length < 2 || !L.includes(k); x.setAttribute('aria-pressed', false); x.onclick = () => { Audio.sfx('ok'); if (due.has(k)) due.delete(k); else { if (due.size > 1) due.delete([...due][0]); due.add(k); } for (const [i, y] of [...r.children].entries()) y.setAttribute('aria-pressed', due.has(adatti(q)[i])); va.disabled = due.size !== 2; }; }
      const va = b('Partono', 'pri', () => { if (manda(q, ...due)) commissioni(); }, d); va.disabled = true; if (fuori || L.length < 2) va.remove(); b('Indietro', 'k', commissioni, d); Input.onMenu = commissioni;
    };
    // Il giornale: una pagina sola, con la macchia di chi l'ha portata
    const giornale = n => {
      segnaG(n); d.innerHTML = pagina_('Gazzetta di Altariva', 'Due corone. Una, se ha già avvolto qualcosa', n); b('Indietro', 'k', elenco, d); Input.onMenu = elenco;
    };
    const filo = f => {
      leggi(f); d.innerHTML = `<h3>${esc(f.t)}</h3><div class="sughero">${pagina(f).map(foglio).join('')}</div>`; const q = d.querySelector('.sughero'), L = daScrivere(f); q.scrollTop = q.scrollHeight;
      if (L) { el('p', 'v', 'Aggiungi una riga', d); L.forEach((t, i) => b(esc(t), 'riga', () => { scrivi(f, i); filo(f); }, d)); } b('Indietro', 'k', elenco, d); Input.onMenu = elenco;
    };
    elenco();
  });
}
