// I primi passi: come si cammina e a che cosa serve il pulsante Azione. Si dice una volta sola, solo a chi si ferma senza farlo, e sparisce appena lo si fa.
// opts.impara: 0 deve ancora camminare, 1 deve ancora usare Azione, 2 finito. Chi giocava già (opts.guida) non vede niente.
import { opts, saveOpts } from './state.js';
import { ui, el, auto } from './ui.js';

const FERMO = 1.2, STRADA = 36; let e = null, che = '', att = 0, fatta = 0, prima = null, vicino = null;
const via = () => { if (!e) return; e.remove(); e = null; che = ''; ui.pad.classList.remove('mostra'); ui.act.classList.remove('mostra'); };
const passato = n => { opts.impara = n; att = 0; saveOpts(); via(); };
const dito = () => matchMedia('(pointer:coarse)').matches;
function mostra(k) {
  if (che === k) return; via(); che = k; const d = dito();
  e = el('div', '#passi win ' + k, k === 'cammina' ? d ? 'Appoggia il dito e <b>trascina</b> per camminare' : '<b>Frecce</b> o <b>WASD</b> per camminare' : d ? 'Si è acceso: <b>toccalo</b>' : 'Con qualcosa davanti, premi <b>Invio</b>', ui.hud);
  if (d) (k === 'cammina' ? ui.pad : ui.act).classList.add('mostra');
}
export const spiega = () => !!e;
export function primiPassi(W, dt) {
  if (auto.on) return; if ((opts.impara ??= opts.guida ? 2 : 0) > 1) return via(); const h = W.hero;
  // Una scena che parte mentre si ha qualcosa davanti: Azione è stata usata
  if (W.lock || W.g.mode !== 'world') { if (vicino && opts.impara === 1) passato(2); prima = vicino = null; att = 0; return via(); }
  if (prima) fatta += Math.min(12, Math.hypot(h.x - prima[0], h.y - prima[1])); prima = [h.x, h.y]; vicino = W.tg;
  if (!opts.impara) { if (fatta > STRADA) passato(1); else if ((att += dt) > FERMO) mostra('cammina'); return; }
  if (!W.tg) { att = 0; via(); } else if ((att += dt) > .5) mostra('azione');
}
