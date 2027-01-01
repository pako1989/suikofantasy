// «Dove eravamo rimasti»: quando si riapre la storia principale dopo mezza giornata o più, prima di riprendere.
import { S, opts, capitolo } from './state.js';
import { ui, el, esc, auto } from './ui.js';
import { Audio } from './audio.js';
import { diNuovo } from './data/aggiunte.js';
import { finQui } from './data/finqui.js';
import { CHARS } from './data/chars.js';
import { miniatura } from './art/portraits.js';
import { MAPS } from './data/maps.js';
export const ATTESA = 12 * 3600e3;
const tempo = ms => { const g = Math.round(ms / 864e5); return g < 1 ? 'Qualche ora fa' : g === 1 ? 'Un giorno fa' : g < 14 ? `${g} giorni fa` : g < 60 ? `${Math.round(g / 7)} settimane fa` : `${Math.round(g / 30)} mesi fa`; };
// Si chiama dopo aver letto la partita e prima di entrare nella mappa. `quando` è l'ora del salvataggio
export function ripasso(quando, ora = Date.now()) {
  const L = finQui(); if (auto.on && !auto.ripasso || opts.ripasso === 0 || S.storia || S.flags.finita || !quando || ora - quando < ATTESA || L.length < 2) return Promise.resolve(false);
  const c = capitolo(S); return foglio('Dove eravamo rimasti', `${tempo(ora - quando)}${c ? ` · Capitolo ${c}` : ''}${MAPS[S.map]?.name ? ` · ${esc(MAPS[S.map].name)}` : ''}`, `${L.map(t => `<p>${esc(t)}</p>`).join('')}${S.obj ? `<p class="ob"><b>Adesso</b>${esc(S.obj)}</p>` : ''}`, `<div class="volti">${S.party.filter(k => CHARS[k]).map(k => `<img alt="${esc(CHARS[k].name)}" src="${miniatura(k)}">`).join('')}</div>`);
}
// Una partita salvata con una versione vecchia: che cosa c'è di nuovo che le serve già adesso. `gv` è la versione del salvataggio
export function aggiunte(gv) {
  const L = auto.on && !auto.ripasso || S.storia || S.flags.finita ? [] : diNuovo(gv); if (!L.length) return Promise.resolve(false);
  return foglio('Da quando hai salvato', 'Il gioco è cambiato. La tua partita no: riprende da dov\'era.', L.map(v => `<p class="ob"><b>${esc(v.t)}</b>${esc(v.d)}</p>`).join('') + '<p>Il resto è nel titolo, alla voce «Novità».</p>');
}
function foglio(titolo, sopra, corpo, sotto = '') {
  return new Promise(res => {
    const d = el('div', '#ripasso', `<div class="win" role="dialog" aria-label="${titolo}"><small>${sopra}</small><h2>${titolo}</h2><div class="corpo">${corpo}</div>${sotto}</div>`, ui.root), b = el('button', 'btn pri', 'Riprendi', d.firstChild);
    const via = () => { removeEventListener('keydown', k, true); d.remove(); Audio.sfx('ok'); res(true); }, k = e => { if (['Enter', 'Space', 'KeyZ', 'Escape'].includes(e.code) && !e.repeat) { e.preventDefault(); e.stopPropagation(); via(); } }; addEventListener('keydown', k, true); b.onclick = via;
  });
}
