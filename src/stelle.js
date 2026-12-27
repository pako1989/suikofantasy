// Le costellazioni in un tratto solo: si passa da un punto all'altro lungo le linee, ogni linea una volta sola, senza staccare la mano.
// Si trascina il dito oppure si toccano i punti uno dopo l'altro. Non si perde: si torna indietro o si ricomincia. Restituisce quante volte si è ricominciato, oppure null se si smette.
// punti [[x, y], ...] in un riquadro 300×240; linee [[a, b], ...]; carta: 1 carboncino su carta, altrimenti luci nel fumo; spenta: il punto che si accende solo alla fine.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const NOTE = [523, 587, 659, 784, 880, 1047]; // una scala che sale: ogni punto toccato ha la sua nota
const chiave = (a, b) => Math.min(a, b) + '-' + Math.max(a, b);
// I punti da cui si può cominciare e finire: quelli con un numero dispari di linee (se non ce ne sono, uno qualunque). Più di due: il disegno non si può fare
export const capi = linee => { const n = {}; for (const l of linee) for (const p of l) n[p] = (n[p] || 0) + 1; return Object.keys(n).filter(p => n[p] % 2).map(Number); };
export function stelle({ titolo, punti, linee, carta, spenta = -1, fatto = 'Fatto.', aiuto }) {
  if (auto.on) { auto.log?.('', [titolo, fatto, aiuto || ''].join('\n')); return Promise.resolve(auto.stelle ? auto.stelle(titolo) : 0); }
  return new Promise(res => {
    const pc = ([x, y]) => `left:${(x / 3).toFixed(2)}%;top:${(y / 2.4).toFixed(2)}%`, riga = ([a, b], c) => `<path class="${c}" d="M${punti[a]}L${punti[b]}"/>`;
    const d = el('div', '#stelle win' + (carta ? ' carta' : ''), `<b>${titolo}</b><div class="cielo"><svg viewBox="0 0 300 240" aria-hidden="true"></svg>${punti.map((p, i) => `<button class="pt" style="${pc(p)}" aria-label="Punto ${i + 1}"><i></i></button>`).join('')}</div><p aria-live="polite"></p><div class="row"><button class="btn ind">Indietro</button><button class="btn capo">Da capo</button><button class="btn via">Smetti</button></div>`, ui.root);
    const q = s => d.querySelector(s), B = [...d.querySelectorAll('.pt')], p = q('p'), ok = new Set(linee.map(l => chiave(...l))); let via = [], rifatti = 0, fine = false, si = false, t, giu = false;
    const usate = () => new Set(via.slice(1).map((b, i) => chiave(via[i], b))), libere = a => { const u = usate(); return linee.filter(l => l.includes(a) && !u.has(chiave(...l))).length; };
    const dico = s => { p.textContent = s; }, okPrima = Input.onOk, menuPrima = Input.onMenu, chiudi = r => { if (fine) return; fine = true; clearTimeout(t); Input.onOk = okPrima; Input.onMenu = menuPrima; d.remove(); res(r); };
    const disegna = () => {
      const u = usate(), ora = via.at(-1); q('svg').innerHTML = linee.map(l => riga(l, u.has(chiave(...l)) ? 'su' : 'giu')).join('');
      B.forEach((b, i) => { b.className = 'pt' + (via.includes(i) ? ' su' : '') + (i === ora && !si ? ' ora' : '') + (i === spenta && !si ? ' spenta' : '') + (!via.length && rifatti > 1 && capi(linee).includes(i) ? ' qui' : ''); });
      q('.ind').disabled = q('.capo').disabled = si || !via.length; d.dataset.fase = si ? 'si' : via.length ? 'traccia' : 'inizio';
    };
    const avvio = () => dico(rifatti > 1 && aiuto ? aiuto : 'Un tratto solo. Da dove cominci?');
    // Da dove sono a un altro punto, se una linea ancora libera li unisce
    const passa = i => {
      if (fine || si || i === via.at(-1)) return; const a = via.at(-1);
      if (via.length) { const k = chiave(a, i); if (!ok.has(k)) return; if (usate().has(k)) { if (!giu) { Audio.sfx('no'); dico('Di lì sei già passato.'); } return; } }
      via.push(i); Audio.nota(NOTE[(via.length - 1) % NOTE.length]); dico('');
      if (via.length > linee.length) { si = true; Audio.sfx('chest'); dico(fatto); t = setTimeout(() => chiudi(rifatti), 1900); } else if (!libere(i)) { Audio.sfx('no'); dico('Di qui non si va più avanti. Torna indietro, o ricomincia.'); }
      disegna();
    };
    B.forEach((b, i) => { b.onclick = e => { if (!e.detail) passa(i); }; }); // tastiera: il dito e il mouse passano dal riquadro
    const c = q('.cielo'), vicino = e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 300, y = (e.clientY - r.top) / r.height * 240; let m = -1, k = 20; punti.forEach(([a, b], i) => { const l = Math.hypot(a - x, b - y); if (l < k) { k = l; m = i; } }); return m; };
    c.onpointerdown = e => { const i = vicino(e); if (i < 0) return; e.preventDefault(); c.setPointerCapture?.(e.pointerId); giu = false; passa(i); giu = true; }; c.onpointermove = e => { if (!giu) return; const i = vicino(e); if (i >= 0) passa(i); }; c.onpointerup = c.onpointercancel = () => { giu = false; };
    q('.ind').onclick = () => { via.pop(); if (via.length) dico(''); else avvio(); disegna(); };
    q('.capo').onclick = () => { if (via.length > 1) rifatti++; via = []; avvio(); disegna(); };
    q('.via').onclick = () => { if (!si) chiudi(null); }; Input.onOk = () => {}; Input.onMenu = () => { if (!si) chiudi(null); }; avvio(); disegna();
  });
}
