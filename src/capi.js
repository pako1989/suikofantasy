// I momenti dei capi negli scontri: l'ingresso, la guardia che si spezza, la caduta. Solo da vedere: nessuna regola cambia.
// Con «Animazioni» spente non compaiono; con gli effetti ridotti niente rallentatore e niente visuale che si avvicina.
import { el, esc } from './ui.js';
import { portraitURL } from './art/portraits.js';
import { SKILLS } from './data/chars.js';
import { Audio } from './audio.js';
import { Input } from './input.js';
export const ELEMC = { terra: [1, .7, .35], acqua: [.45, .75, 1], fuoco: [1, .45, .2], vento: [.45, 1, .65], tempo: [.75, .5, 1], luce: [1, .92, .6] };
const nome = u => u.name.replace(/ [A-F]$/, ''), forte = b => b.g.shakeK > .2, colore = u => ELEMC[(u.sk || []).map(q => SKILLS[q[0]]?.el).find(Boolean)] || [1, .72, .4];
// Il nome del capo a tutto schermo, prima delle istruzioni. Un tocco passa oltre
export async function entra(b) {
  const L = b.core.units.filter(u => u.boss && u.pv > 0); if (!L.length || !b.full(1) || b.f.tut) return; const u = L[0], v = u.v;
  b.foc = { x: u.x, y: u.y }; b.zoomT = 1.5; b.dimT = .4; await b.w(260); Audio.sfx('quake'); if (forte(b)) b.shake = Math.max(b.shake, .7); b.fx.rise(v.x, v.y, colore(u), 26, u.big ? 34 : 20, .9); b.fx.ring(v.x, v.y, colore(u), u.big ? 90 : 60, .8);
  b.root.classList.add('entra'); const e = el('div', '#capo', `<i></i><i></i>${v.cre ? '' : `<img alt="" src="${portraitURL(u.look, 'd')}">`}<h2>${L.map(q => esc(nome(q))).join(' e ')}</h2>`, b.root), ok = Input.onOk;
  await new Promise(r => { let fatto = 0; const go = () => { if (fatto++) return; Input.onOk = ok; r(); }; e.onclick = go; Input.onOk = go; b.w(1900).then(go); }); e.classList.add('via'); b.root.classList.remove('entra'); setTimeout(() => e.remove(), 260); b.zoomT = 0; b.dimT = 1; await b.w(240);
}
// Una crepa di luce sul capo rimasto senza guardia
export function spezza(b, u) {
  if (!u.boss || !b.full(1)) return; const [x, y] = b.g.r.toScreen(u.v.x, u.v.y, u.big ? 78 : 22), raggi = Array.from({ length: 7 }, (_, i) => { const a = i / 7 * 6.28 + Math.random() * .5, r = 60 + Math.random() * 60, p = (k, d) => `${(Math.cos(a + d) * r * k).toFixed(0)} ${(Math.sin(a + d) * r * k).toFixed(0)}`; return `<path d="M0 0L${p(.4, .16)}L${p(.65, -.12)}L${p(1, .05)}"/>`; }).join('');
  const e = el('div', 'crepa', `<svg viewBox="-130 -130 260 260">${raggi}</svg>`, b.root); e.style.left = x + 'px'; e.style.top = y + 'px'; setTimeout(() => e.remove(), 620); b.fx.ring(u.v.x, u.v.y - (u.big ? 40 : 12), [1, .9, .6], 80, .6); if (forte(b)) { b.slow = Math.max(b.slow || 0, .45); b.foc = { x: u.x, y: u.y }; b.zoomT = Math.max(b.zoomT || 0, 1.5); }
}
// La caduta: il campo si fa buio, il capo resta in luce ancora un momento e poi si spegne piano. `play` aspetta b.cade prima di andare avanti
export function cade(b, u) {
  if (!u.boss || !b.full(1)) return; const v = u.v, c = colore(u); v.lenta = 1; b.cade = (async () => {
    b.dimT = .08; b.foc = { x: u.x, y: u.y }; b.zoomT = forte(b) ? 1.9 : 1; if (forte(b)) { b.slow = Math.max(b.slow || 0, .7); b.shake = 1; }
    for (let i = 0; i < 5; i++) { await b.w(230); b.dimT = .08; b.zoomT ||= 1; const s = u.big ? 26 : 12; b.fx.burst(v.x + (Math.random() - .5) * s * 2, v.y - 8 - Math.random() * s, c, 14 + i * 5, 50 + i * 16, .7, 4, -20); if (i % 2 === 0) Audio.sfx('smash'); }
    b.g.flash(.5); Audio.sfx('bell'); b.fx.ring(v.x, v.y - 10, c, 150, 1); b.fx.rise(v.x, v.y, c, 34, u.big ? 40 : 22, 1.3); v.lenta = 0; await b.w(700); b.dimT = 1; b.zoomT = 0; await b.w(260); b.cade = null; })();
}
