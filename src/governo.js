// Avvicinarsi a una bestia che ha paura, leggendo come sta. Lo usano «Prima mangiano le bestie» e «A primavera» (bis.js), con figura, gesti e frasi sue.
// governo({ titolo, dice, eta: 1-3, d: passi, p: paura 0-3, v: voglia 0-2, mosse, secchi }) → 'mano' (si lascia toccare), 'corda' (la si tira a sé), 'libero' (la si scioglie)
//   Con `figura`, `conta` e `legge` diventa anche un ferro nel fuoco: «Ferro dolce» (story74.js)
//   La paura si legge dalle orecchie e dalle ali, la voglia dalla coda: a parole non si dicono mai. Se finisce il tempo restano solo le altre due strade.
//   Nelle prove decide auto.governo; se manca, si fa la strada migliore.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const GESTI = { passo: 'Un passo', fermo: 'Aspetta', secchio: 'Il secchio', spalle: 'Voltati' };
// Che cosa succede: s è { d, p, v, mosse, secchi }. La risposta ha anche `come`: che cosa si vede
export function gesto(s, g) {
  const n = { ...s, mosse: s.mosse - 1 };
  if (g === 'passo') { if (s.p >= 2) return { ...n, d: Math.min(4, s.d + 1), p: 3, come: 'scatta' }; return { ...n, d: s.d - 1, p: s.p + 1, come: s.d === 1 ? 'tocca' : 'resta' }; }
  if (g === 'fermo') return { ...n, p: Math.max(0, s.p - 1), v: s.p ? s.v : Math.max(0, s.v - 1), come: s.p ? 'calma' : 'noia' };
  if (g === 'secchio') return { ...n, secchi: s.secchi - 1, p: Math.max(0, s.p - 1), v: Math.min(2, s.v + 1), come: 'annusa' };
  if (s.p >= 2) return { ...n, p: s.p - 1, come: 'calma' }; if (s.v) return { ...n, d: s.d - 1, v: s.v - 1, come: s.d === 1 ? 'tocca' : 'viene' }; return { ...n, v: 1, come: 'guarda' };
}
export const presa = s => s.d <= 0 && s.p <= 1;
const mossa = (s, g) => { const n = gesto(s, g); return n.d <= 0 && n.p > 1 ? { ...n, d: 1, p: 3, come: 'scatta' } : n; }, puo = (s, g) => g !== 'secchio' || s.secchi > 0;
// La strada più corta, o null
export function soluzione(q) {
  const L = [[q, []]], visti = new Set(); while (L.length) { const [s, f] = L.shift(); if (presa(s)) return f; if (!s.mosse) continue; for (const g of Object.keys(GESTI)) if (puo(s, g)) { const n = mossa(s, g), k = [n.d, n.p, n.v, n.mosse, n.secchi].join(); if (!visti.has(k)) { visti.add(k); L.push([n, [...f, g]]); } } } return null;
}
const FRASI = {
  scatta: 'Un balzo indietro. Troppo presto.', tocca: 'È caldo. Sotto la mano fa un rumore da pentola.', resta: 'Resta dov\'è. Ti misura.', calma: 'Respira. Respiri anche tu.', noia: 'Si guarda una zampa. Si sta annoiando.',
  annusa: 'Il muso va dentro il secchio. Un occhio resta fuori.', viene: 'Non lo vedi, ma senti la paglia: è venuto lui.', guarda: 'Non lo vedi, ma ha smesso di masticare. Ti sta guardando.',
};
// La bestia: tre età, le orecchie dicono la paura, la coda la voglia
export function figura({ eta, p, v }) {
  const c = '#c8643c', s = '#8e3f2c', b = '#f0c58a', o = '#3a1c1a', or = [-28, -4, 34, 58][p], k = [.8, 1, 1.18][eta - 1], ali = [14, 26, 38][eta - 1] * (p === 3 ? 1.7 : 1), coda = [`M150 150C190 160 214 158 226 162`, `M150 150C194 156 214 130 210 108`, `M150 150C200 152 226 112 200 78`][v];
  const occhio = p >= 2 ? '<ellipse rx="2.200" ry="8"/>' : `<ellipse rx="${v ? 7 : 5}" ry="8"/><circle cx="-2" cy="-3" r="2" fill="#fff"/>`;
  return `<svg viewBox="0 0 260 200" role="img" aria-label="Orecchie ${['dritte', 'a metà', 'indietro', 'schiacciate, ali aperte'][p]}, coda ${['ferma a terra', 'che si muove', 'alta'][v]}"><g transform="translate(130 176) scale(${k}) translate(-130 -176)" stroke="${o}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
    <path class="coda v${v}" d="${coda}" fill="none" stroke="${o}" stroke-width="17"/><path class="coda v${v}" d="${coda}" fill="none" stroke="${c}" stroke-width="11"/>
    <path d="M128 118C${128 + ali} ${92 - ali} ${150 + ali} ${96 - ali * .6} ${160 + ali} ${116 - ali * .3}Q${146 + ali * .4} 116 138 134Z" fill="${s}"/>
    <path d="M78 176C70 130 96 108 128 112 164 116 176 148 164 176Z" fill="${c}"/><path d="M84 174C80 144 94 128 112 130 128 134 128 156 122 174Z" fill="${b}" stroke="none"/>
    <path d="M88 176v-20M116 176v-18M150 176v-18" fill="none"/><path d="M136 108l7-11 5 13M150 115l9-9 2 14" fill="${s}"/>
    <g transform="translate(92 ${p >= 2 ? 92 : 82})"><g transform="rotate(${or} 22 -14)"><path d="M14 -14C18 -42 34 -50 40 -52 42 -34 38 -18 30 -8Z" fill="${s}"/></g><path d="M-44 14C-46 -4 -26 -10 -14 -20 4 -34 34 -26 36 0 38 24 14 34 -10 32 -30 32 -42 28 -44 14Z" fill="${c}"/><path d="M-43 16C-30 24 -12 22 0 14" fill="none"/><g transform="rotate(${or * .8} -4 -20)"><path d="M-10 -20C-12 -44 0 -54 6 -58 12 -42 10 -28 4 -18Z" fill="${c}"/></g><circle cx="-36" cy="6" r="1.800" fill="${o}"/><g transform="translate(-6 -2)" fill="${o}" stroke="none"><ellipse rx="10" ry="11" fill="#ffd25e"/>${occhio}</g></g></g></svg>`;
}
export function governo(q) {
  const { titolo, dice, eta = 1 } = q, DICE = { ...FRASI, ...q.frasi }, GESTI_ = { ...GESTI, ...q.gesti }, disegno = q.figura || figura; if (auto.on) { auto.log?.('', [titolo, dice, ...Object.values(DICE)].join('\n')); return Promise.resolve(auto.governo ? auto.governo(q) : 'mano'); }
  return new Promise(res => {
    let s = { d: q.d, p: q.p, v: q.v, mosse: q.mosse, secchi: q.secchi || 0 }, fine = false; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#governo win' + (q.fuori ? ' fuori' : '') + (q.scena ? ' ' + q.scena : ''), `<b>${titolo}</b><p>${dice}</p><div class="stalla"><div class="bestia"></div><div class="mano" aria-hidden="true"></div></div><p class="voce" aria-live="polite"></p><div class="stato"></div><div class="gesti"></div><div class="altre"></div>`, ui.root), $ = x => d.querySelector(x);
    const esci = r => { if (fine) return; fine = true; d.classList.add('fatto'); Audio.sfx(r === 'mano' ? 'heal' : r === 'corda' ? 'slash' : 'wind'); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(r); }, r === 'mano' ? 1300 : 500); };
    const B = Object.entries(GESTI_).map(([g, n]) => { const b = el('button', 'btn', n, $('.gesti')); b.onclick = () => { if (fine) return; s = mossa(s, g); Audio.sfx(s.come === 'scatta' ? 'no' : 'passo'); disegna(DICE[s.come]); if (presa(s)) esci('mano'); }; return [g, b]; });
    for (const [n, r] of [[q.altre?.[0] || 'Tira la corda', 'corda'], [q.altre?.[1] || 'Togli la corda', 'libero']]) { const b = el('button', 'btn', n, $('.altre')); b.onclick = () => { Audio.sfx('ok'); esci(r); }; }
    const disegna = t => {
      const D = Math.max(0, s.d); $('.bestia').innerHTML = disegno({ eta, p: s.p, v: s.v }); $('.bestia').className = `bestia ${s.come || ''}`; $('.stalla').style.setProperty('--d', D); $('.voce').textContent = t;
      $('.stato').textContent = presa(s) ? '' : s.mosse ? `${D === 1 ? q.conta?.[0] || 'Un passo' : `${D} ${q.conta?.[1] || 'passi'}`} · ${s.mosse === 1 ? 'resta un momento' : `restano ${s.mosse} momenti`} ${q.tempo?.[0] || 'di luce'}` : q.tempo?.[1] || 'Si è fatto buio. Ora o la corda, o niente corda.';
      for (const [g, b] of B) { b.disabled = !s.mosse || !puo(s, g); if (g === 'secchio') b.textContent = `${GESTI_.secchio}${s.secchi ? '' : q.gesti ? ' (finita)' : ' (vuoto)'}`; }
    };
    Input.onOk = () => {}; Input.onMenu = () => {}; disegna(q.legge || 'Guarda le orecchie. Guarda la coda.');
  });
}
