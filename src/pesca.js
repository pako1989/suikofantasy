// La pesca: attesa, tirata al momento giusto, poi il braccio di ferro. Un solo pulsante, oppure Invio.
import { S } from './state.js';
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const ERRORI = 3;
// Il segno va avanti e indietro; k è fra 0 e 1
export const segno = (t, vel) => .5 + .5 * Math.sin(t * vel - 1.57);
export const buono = (k, z) => k >= z.da && k <= z.da + z.w;
export function pesca(q, nome, C) {
  if (auto.on) return Promise.resolve(auto.pesca?.(q) || 'preso');
  const facile = (S.diff ?? 1) === 0 ? 1.3 : (S.diff === 2 ? .88 : 1), g = C.W.g;
  return new Promise(res => {
    const d = el('div', '#pesca win', `<b>${nome}</b><div class="acqua"><i class="gal"></i></div><div class="tira"><i class="verde"></i><i class="ago"></i></div><p aria-live="polite"></p><div class="row"><button class="btn via">Smetti</button><button class="btn pri giu">Tira!</button></div>`, ui.root), $ = s => d.querySelector(s), gal = $('.gal'), barra = $('.tira'), p = $('p');
    let fase = 'attesa', t0 = performance.now(), fine = false, presa = 0, errori = 0, bloc = 0, zona, su = 900 + Math.random() * 2600, finte = Math.random() < .5 ? su * .55 : 0;
    const dico = t => { p.innerHTML = t; }, nuovaZona = () => { const w = Math.min(.5, q.zona * facile); zona = { w, da: .08 + Math.random() * (.84 - w) }; $('.verde').style.cssText = `left:${zona.da * 100}%;width:${w * 100}%`; };
    const chiudi = r => { if (fine) return; fine = true; Input.onOk = g.okFn; Input.onMenu = g.menuFn; d.remove(); res(r); };
    const stato = () => dico(`Strattoni <b>${'●'.repeat(presa)}${'○'.repeat(q.tiri - presa)}</b> · Filo <b>${'▮'.repeat(ERRORI - errori)}${'▯'.repeat(errori)}</b>`);
    const tira = () => {
      const ora = performance.now(); if (fine || ora < bloc) return;
      if (fase === 'attesa') { if (ora - t0 < 350) return; Audio.sfx('no'); return chiudi('presto'); }
      if (fase === 'giu') { fase = 'lotta'; d.dataset.fase = fase; t0 = ora; bloc = ora + 300; Audio.sfx('slash'); nuovaZona(); return stato(); }
      const ok = buono(segno((ora - t0) / 1000, q.vel), zona); bloc = ora + 260; d.classList.remove('si', 'no'); void d.offsetWidth; d.classList.add(ok ? 'si' : 'no');
      if (ok) { Audio.sfx('ok'); if (++presa >= q.tiri) return chiudi('preso'); nuovaZona(); } else { Audio.sfx('no'); if (++errori >= ERRORI) return chiudi('scappato'); } stato();
    };
    const giro = () => {
      if (fine) return; if (!d.isConnected) return chiudi('smetti'); const ora = performance.now(), e = ora - t0;
      if (fase === 'attesa') { const f = finte && Math.abs(e - finte) < 130; gal.style.transform = `translate(-50%,${Math.sin(ora / 330) * 2 + (f ? 6 : 0)}px)`; if (e > su) { fase = 'giu'; d.dataset.fase = fase; t0 = ora; gal.style.transform = 'translate(-50%,24px)'; Audio.sfx('passo'); dico('<b>Adesso!</b>'); } }
      else if (fase === 'giu') { if (e > 1100 * facile) return chiudi('tardi'); }
      else $('.ago').style.left = segno(e / 1000, q.vel) * 100 + '%';
      requestAnimationFrame(giro);
    };
    // pointerdown e non click: conta l'istante in cui si tocca
    d.dataset.fase = fase; dico('Aspetta che il galleggiante vada giù.'); $('.giu').onpointerdown = e => { e.preventDefault(); tira(); }; $('.giu').onkeydown = e => { if (['Enter', 'Space'].includes(e.code)) e.stopPropagation(), e.preventDefault(), e.repeat || tira(); }; $('.via').onclick = () => { Audio.sfx('ok'); chiudi('smetti'); }; Input.onOk = tira; Input.onMenu = () => chiudi('smetti'); requestAnimationFrame(giro);
  });
}
