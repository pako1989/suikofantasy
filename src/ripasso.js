// «Dove eravamo rimasti»: quando si riapre la storia principale dopo mezza giornata o più, prima di riprendere.
import { S, opts, capitolo } from './state.js';
import { ui, el, esc, auto } from './ui.js';
import { Audio } from './audio.js';
import { finQui } from './data/finqui.js';
import { CHARS } from './data/chars.js';
import { miniatura } from './art/portraits.js';
import { MAPS } from './data/maps.js';
export const ATTESA = 12 * 3600e3;
const tempo = ms => { const g = Math.round(ms / 864e5); return g < 1 ? 'Qualche ora fa' : g === 1 ? 'Un giorno fa' : g < 14 ? `${g} giorni fa` : g < 60 ? `${Math.round(g / 7)} settimane fa` : `${Math.round(g / 30)} mesi fa`; };
// Si chiama dopo aver letto la partita e prima di entrare nella mappa. `quando` è l'ora del salvataggio
export function ripasso(quando, ora = Date.now()) {
  const L = finQui(); if (auto.on && !auto.ripasso || opts.ripasso === 0 || S.storia || S.flags.finita || !quando || ora - quando < ATTESA || L.length < 2) return Promise.resolve(false);
  return new Promise(res => {
    const c = capitolo(S), d = el('div', '#ripasso', `<div class="win" role="dialog" aria-label="Dove eravamo rimasti"><small>${tempo(ora - quando)}${c ? ` · Capitolo ${c}` : ''}${MAPS[S.map]?.name ? ` · ${esc(MAPS[S.map].name)}` : ''}</small><h2>Dove eravamo rimasti</h2><div class="corpo">${L.map(t => `<p>${esc(t)}</p>`).join('')}${S.obj ? `<p class="ob"><b>Adesso</b>${esc(S.obj)}</p>` : ''}</div><div class="volti">${S.party.filter(k => CHARS[k]).map(k => `<img alt="${esc(CHARS[k].name)}" src="${miniatura(k)}">`).join('')}</div></div>`, ui.root), b = el('button', 'btn pri', 'Riprendi', d.firstChild);
    const via = () => { removeEventListener('keydown', k, true); d.remove(); Audio.sfx('ok'); res(true); }, k = e => { if (['Enter', 'Space', 'KeyZ', 'Escape'].includes(e.code) && !e.repeat) { e.preventDefault(); e.stopPropagation(); via(); } }; addEventListener('keydown', k, true); b.onclick = via;
  });
}
