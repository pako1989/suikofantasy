// «Intanto»: in città, ogni tanto, un avviso dice che da un'altra parte sta succedendo qualcosa fra i compagni. Toccandolo si va a vedere, e poi si torna dove si era (testi in src/data/intanto.js).
// L'avviso non ferma niente e se ne va da solo; la scena resta nel Diario, in «Che cosa c'è adesso», finché si è lì.
import { S } from './state.js';
import { ui, el, auto, esc } from './ui.js';
import { D } from './data/story.js';
import { palco, regia } from './data/scene3.js';
import { pronteI } from './data/intanto.js';
import { T } from './util.js';

const DURA = 14, PAUSA = 90; let r = null, da = 0, dove = '', dopo = 0;
const via = () => { r?.remove(); r = null; };
export async function guardaI(W, q) {
  if (W.lock || S.storia) return; via(); dopo = W.t + PAUSA; const h = W.hero, [x, y, d] = [(h.x - T / 2) / T, (h.y - 20) / T, h.dir];
  const cx = q.cam[0], cy = Math.max(...q.chi.map(c => c[2]));
  await W.run(regia([{ id: q.id, run: async C => {
    await palco({ map: q.map, x: cx, y: cy, soli: 1, cam: q.cam, cast: q.chi })(C); (S.flags.intanto ||= {})[q.id] = 1;
    await D(C, typeof q.txt === 'function' ? q.txt() : q.txt);
  } }])(q.id, q.map, x, y, d));
}
export function intanto(W, dt) {
  if (r && (W.lock || W.map !== dove || (da -= dt) < 0)) via();
  if (W.map !== dove) { dove = W.map; W.tIntanto = 7; } if (W.lock || S.storia || r || auto.muto || auto.on || S.flags.basta?.intanto) return;
  if ((W.tIntanto = (W.tIntanto ?? 7) - dt) > 0 || W.t < dopo && dopo - W.t <= PAUSA || document.querySelector('#voce')) return; W.tIntanto = 5;
  const q = pronteI(W.map)[0]; if (!q || (W.visti_ ||= {})[q.id]) return; W.visti_[q.id] = 1; da = DURA; W.tVoce = DURA + 2; dopo = W.t + PAUSA;
  r = el('button', '#intanto win', `<b>Intanto, ${esc(q.t)}</b><span>Tocca per vedere</span>`, ui.hud); r.onclick = e => { e.stopPropagation(); guardaI(W, q); };
}
