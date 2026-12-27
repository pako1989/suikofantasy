// Le voci lungo la strada: un compagno dice una frase mentre si cammina, senza fermare niente (testi in src/data/memorie.js). Ognuna si sente una volta sola (S.voci), e fra una e l'altra passa almeno un minuto.
import { S } from './state.js';
import { ui, el, auto, esc } from './ui.js';
import { CHARS } from './data/chars.js';
import { STORY } from './data/story.js';
import { vocePronta } from './data/memorie.js';

const PAUSA = 60; let r = null, da = 0, ultima = -PAUSA, dove = '';
const via = () => { r?.remove(); r = null; };
export function voci(W, dt) {
  if (r && (W.lock || W.map !== dove || (da -= dt) < 0)) via();
  if (W.lock || S.storia || W.map !== dove) { if (W.map !== dove) { dove = W.map; W.tVoce = 2.2; } if (W.lock) W.tVoce = Math.max(W.tVoce || 0, 1.6); return; }
  if (r || (W.tVoce = (W.tVoce ?? 2.2) - dt) > 0 || W.t - ultima < PAUSA && W.t > ultima || auto.muto) return; W.tVoce = 3; const v = vocePronta(W.map); if (v) dilla(W, v);
}
export function dilla(W, v) {
  via(); (S.voci ||= []).push(v.id); ultima = W.t; dove = W.map; da = 2.6 + v.t.length * .062; const n = STORY.names[v.chi] || CHARS[v.chi].name; ui.log.push([n, v.t]); auto.log?.(n, v.t);
  const e = W.ents.find(q => q.fol && q.id === v.chi); if (e) W.emote(e, '…', 1300); r = el('div', '#voce win', `<b>${esc(n)}</b>${esc(v.t)}`, ui.hud);
}
