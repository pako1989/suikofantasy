// I fornelli: da uno a tre ingredienti e una cottura. Si vede che sapore viene, non che sapore serve: quello lo dice, a modo suo, chi aspetta.
// Due piatti a testa. Voto: 2 se il sapore è giusto e c'è la sua cosa, 1 se ci si va vicino, 0 se no. Restituisce { voto, suo, cosa, modo }.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const SAPORI = { d: 'Dolce', s: 'Salato', a: 'Amaro', c: 'Aspro', f: 'Forte' };
export const COSE = {
  pane: ['Pane', { d: 1 }], polenta: ['Polenta', { d: 1, s: 1 }], latte: ['Latte', { d: 2 }], cipolla: ['Cipolla', { d: 1, f: 2 }], aceto: ['Aceto', { c: 2 }], formaggio: ['Formaggio', { s: 3 }], pepe: ['Pepe', { f: 2 }],
  crosta: ['Crosta bruciata', { a: 3 }], fungo: ['Funghi', { s: 1, a: 1 }], miele: ['Miele', { d: 3 }], castagna: ['Castagne', { d: 2, a: 1 }], erbe: ['Erbe amare', { a: 2 }], acciuga: ['Acciughe', { s: 3, f: 1 }], cotogna: ['Mela cotogna', { d: 1, c: 2 }],
};
export const MODI = { crudo: ['Così com\'è', () => 0, 'niente cambia'], lesso: ['Bollito', v => -1, 'tutto si addolcisce'], forno: ['Al forno', (v, k) => k === 'd' || k === 'a' ? 1 : 0, 'più dolce e più amaro'], padella: ['In padella', (v, k) => k === 's' || k === 'f' ? 1 : 0, 'più salato e più forte'] };
export const sapore = (L, m) => { const o = {}; for (const k in SAPORI) { const v = L.reduce((n, i) => n + (COSE[i][1][k] || 0), 0); o[k] = Math.max(0, Math.min(5, v + (L.length ? MODI[m][1](v, k) : 0))); } return o; };
const scarto = (o, voglio) => Object.keys(SAPORI).reduce((n, k) => n + Math.abs(o[k] - (voglio[k] || 0)), 0);
export const giudica = (L, m, q) => { const n = scarto(sapore(L, m), q.voglio), suo = L.includes(q.suo); return { voto: n <= 1 && suo ? 2 : n <= 3 ? 1 : 0, suo, n, cosa: L, modo: m }; };
// Il primo piatto giusto che si può fare con quello che c'è: serve alle prove
export const ricetta = q => { const C = q.ho, T = []; for (let i = 0; i < C.length; i++) { T.push([C[i]]); for (let j = i + 1; j < C.length; j++) { T.push([C[i], C[j]]); for (let k = j + 1; k < C.length; k++) T.push([C[i], C[j], C[k]]); } } const R = []; for (const L of T) for (const m in MODI) { const g = giudica(L, m, q); if (g.voto === 2) R.push([L, m, g.n]); } return R.sort((a, b) => a[2] - b[2]); };
// Che cosa dice chi ha assaggiato: il sapore più lontano da quello che voleva
const commento = (L, m, q) => { const o = sapore(L, m), K = Object.keys(SAPORI).sort((a, b) => Math.abs(o[b] - (q.voglio[b] || 0)) - Math.abs(o[a] - (q.voglio[a] || 0))), dice = K.slice(0, 2).map(k => [k, o[k] - (q.voglio[k] || 0)]).filter(z => z[1]).map(([k, n]) => `${n > 0 ? 'troppo' : 'poco'} ${SAPORI[k].toLowerCase()}`); return dice.length > 0 && giudica(L, m, q).n > 1 ? `Assaggia. È ${dice.join(', e ')}.` : 'Il sapore è giusto. Manca solo una cosa: la sua.'; };
export function cucina(q) {
  if (auto.on) { const r = auto.cucina ? auto.cucina(q) : ricetta(q)[0]; return Promise.resolve(giudica(r[0], r[1], q)); }
  return new Promise(res => {
    let L = [], modo = 'crudo', piatti = 2, migliore = null, fine = false, t;
    const d = el('div', '#fornelli win', `<b>${q.titolo}</b><p class="vuole">${q.dice}</p><div class="cose">${q.ho.map(k => `<button data-k="${k}">${COSE[k][0]}<small>${Object.entries(COSE[k][1]).map(([s, n]) => SAPORI[s].toLowerCase() + ' ' + n).join(', ')}</small></button>`).join('')}</div><div class="modi">${Object.entries(MODI).map(([k, v]) => `<button data-m="${k}">${v[0]}</button>`).join('')}</div><div class="gusti">${Object.entries(SAPORI).map(([k, n]) => `<span>${n}</span><i data-s="${k}">${'<u></u>'.repeat(5)}</i>`).join('')}</div><p class="esito" aria-live="polite"></p><button class="btn pri servi"></button>`, ui.root);
    const s = x => d.querySelector(x), dico = x => { s('.esito').textContent = x; }, okPrima = Input.onOk, menuPrima = Input.onMenu;
    const disegna = () => {
      for (const b of d.querySelectorAll('.cose button')) { const su = L.includes(b.dataset.k); b.classList.toggle('su', su); b.setAttribute('aria-pressed', su); } for (const b of d.querySelectorAll('.modi button')) { b.classList.toggle('su', b.dataset.m === modo); b.setAttribute('aria-pressed', b.dataset.m === modo); }
      const o = sapore(L, modo); for (const i of d.querySelectorAll('.gusti i')) { [...i.children].forEach((u, n) => u.classList.toggle('su', n < o[i.dataset.s])); i.setAttribute('aria-label', `${o[i.dataset.s]} su 5`); } s('.servi').disabled = !L.length || fine; s('.servi').textContent = piatti > 1 ? 'Servi' : 'Servi (ultimo piatto)';
    };
    const chiudi = () => { clearTimeout(t); Input.onOk = okPrima; Input.onMenu = menuPrima; d.remove(); res(migliore); };
    for (const b of d.querySelectorAll('.cose button')) b.onclick = () => { if (fine) return; const k = b.dataset.k; if (L.includes(k)) L = L.filter(z => z !== k); else if (L.length < 3) L.push(k); else { Audio.sfx('no'); return dico('Tre ingredienti bastano. Togline uno.'); } Audio.sfx('ok'); dico(''); disegna(); };
    for (const b of d.querySelectorAll('.modi button')) b.onclick = () => { if (fine) return; modo = b.dataset.m; Audio.sfx(modo === 'crudo' ? 'ok' : 'fire'); dico(`${MODI[modo][0]}: ${MODI[modo][2]}.`); disegna(); };
    s('.servi').onclick = () => {
      if (fine || !L.length) return; const g = giudica(L, modo, q); piatti--; if (!migliore || g.voto > migliore.voto) migliore = g;
      if (g.voto === 2 || !piatti) { fine = true; Audio.sfx(g.voto === 2 ? 'chest' : g.voto ? 'knock' : 'no'); dico(g.voto === 2 ? 'Il piatto torna vuoto. Pulito col pane.' : migliore.voto ? 'Mangia quasi tutto. Quasi.' : 'Posa la forchetta, piano, per non offendere.'); disegna(); t = setTimeout(chiudi, 1700); return; }
      Audio.sfx('knock'); dico(commento(L, modo, q)); disegna();
    };
    Input.onOk = Input.onMenu = () => {}; dico('Fino a tre ingredienti, e una cottura.'); disegna();
  });
}
