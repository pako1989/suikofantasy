// Chi dorme in una stanza dove si cammina di nascosto: dorme, poi si muove, e in quel momento bisogna stare fermi. Lo usa «Cose spaiate», capitolo 1 (scene52.js).
// sorveglia(W, { chi, max, rumori: () => n, scricchiola: () => {}, sveglia: async C => {} }) dura finché non si chiama smetti() o si cambia mappa. Il tempo si ferma durante le scene. Chi si muove quando non deve fa uno scricchiolio.
import { ui, el, auto } from './ui.js';
import { Audio } from './audio.js';
let s = null;
const FASI = [['Dorme', 4.6], ['Sospira...', 1], ['Si muove: ferma!', 1.8]], LASCIA = 9; // quanto dura ogni momento, in secondi; di quanti punti ci si può spostare prima di fare rumore
let r = null; const scrivi = (t, su) => { if (!t || auto.on) { r?.remove(); r = null; return; } r ||= el('div', '#sonno win', '', ui.root); r.textContent = t; r.classList.toggle('su', !!su); };
const mostra = () => scrivi(`${FASI[s.f][0]} · scricchiolii ${s.q.rumori()} su ${s.q.max}`, s.f === 2);
const vai = (f, t) => { s.f = f; s.t = t ?? FASI[f][1] * (f ? 1 : .8 + Math.random() * .5); s.da = null; mostra(); };
export const smetti = () => { if (s) { s.W.ogni = null; s = null; } scrivi(null); };
export const fase = () => s?.f;
export function sorveglia(W, q) {
  smetti(); if (q.rumori() >= q.max) return; s = { W, q, map: W.map }; vai(0);
  W.ogni = dt => {
    if (!s) return; if (W.map !== s.map) return smetti(); const h = W.hero, e = W.get(q.chi); s.t -= dt;
    if (s.f === 2) { s.da ||= [h.x, h.y]; if (Math.hypot(h.x - s.da[0], h.y - s.da[1]) > LASCIA) { q.scricchiola(); Audio.sfx('hit'); W.shakeV = .12; if (e) W.emote(e, '?', 900); if (q.rumori() >= q.max) { const f = q.sveglia; smetti(); W.run(f); return; } vai(0, 5.5); return; } }
    if (s.t <= 0) { vai((s.f + 1) % 3); if (s.f && e) W.emote(e, s.f === 1 ? '…' : '!', s.f === 1 ? 900 : 1600); if (s.f === 2) Audio.sfx('passo'); }
  };
}
