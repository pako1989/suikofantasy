// Le bugie: delle frasi, e capire quali reggono. Lo usa «Mentono tutti» (story41.js).
// q: { titolo, dice, sa: [riscontri], voci: [{ id, n, t }] o [{ id, n, t: [frasi fra cui scegliere] }], segna?, quante?, no(sel) }
//   con segna ('Mente', 'Vera') si toccano le frasi e se ne segnano `quante`: sel è la lista degli id. Senza, ogni persona ha più frasi e se ne sceglie una: sel è { id: numero }
//   no(sel): la frase che spiega perché non torna, o null se torna
// → { voto: 2 al primo colpo, 1 dopo, 0 se in tre volte non torna, sel }. Non c'è sconfitta: lo racconta la storia. Nelle prove decide auto.bugie(q).
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const VOLTE = 3, gruppi = (L, n) => n === 0 ? [[]] : L.length < n ? [] : [...gruppi(L.slice(1), n - 1).map(r => [L[0], ...r]), ...gruppi(L.slice(1), n)];
export const tutte = q => q.segna ? gruppi(q.voci.map(v => v.id), q.quante) : q.voci.reduce((A, v) => A.flatMap(a => v.t.map((_, i) => ({ ...a, [v.id]: i }))), [{}]);
export const soluzioni = q => tutte(q).filter(s => !q.no(s));
export function bugie(q) {
  if (auto.on) {
    auto.log?.('', [q.titolo, q.dice, ...q.sa, ...q.voci.flatMap(v => [v.n, v.t])].flat().join('\n')); const sel = auto.bugie ? auto.bugie(q) : soluzioni(q)[0]; return Promise.resolve({ voto: q.no(sel) ? 0 : 2, sel });
  }
  return new Promise(res => {
    let volte = 0, fine = false, sel = q.segna ? [] : Object.fromEntries(q.voci.map(v => [v.id, 0])), dice = ''; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#bugie win', `<b>${q.titolo}</b><p>${q.dice}</p>${q.sa.length ? `<ul>${q.sa.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}<div class="voci"></div><div class="esito" aria-live="polite"></div><button class="btn k giu">Metti a verbale</button>`, ui.root), $ = s => d.querySelector(s);
    const disegna = () => {
      $('.voci').innerHTML = q.voci.map(v => { const su = q.segna && sel.includes(v.id); return `<button class="voce ${su ? 'su' : ''}" data-id="${v.id}" ${q.segna ? `aria-pressed="${su}"` : ''}><span><i>${v.n}</i>${q.segna ? `<em>${su ? q.segna : ''}</em>` : `<em>${sel[v.id] + 1} di ${v.t.length}</em>`}</span>${q.segna ? v.t : v.t[sel[v.id]]}</button>`; }).join('');
      for (const b of d.querySelectorAll('.voce')) b.onclick = () => tocca(b.dataset.id);
      $('.esito').textContent = dice || (q.segna ? `Segnate: ${sel.length} su ${q.quante}` : 'Tocca una frase per cambiarla'); $('.giu').disabled = q.segna ? sel.length !== q.quante : false;
    };
    const tocca = k => { if (fine) return; dice = ''; if (!q.segna) sel[k] = (sel[k] + 1) % q.voci.find(v => v.id === k).t.length; else if (sel.includes(k)) sel = sel.filter(j => j !== k); else sel = [...sel, k].slice(-q.quante); Audio.sfx('passo'); disegna(); d.querySelector(`[data-id=${k}]`).focus({ preventScroll: true }); };
    const chiude = async voto => { fine = true; d.classList.add('fatto'); await new Promise(r => setTimeout(r, voto ? 700 : 1500)); Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ voto, sel }); };
    $('.giu').onclick = () => { if (fine || $('.giu').disabled) return; const no = q.no(sel); volte++; if (!no) { dice = 'Torna.'; Audio.sfx('ok'); disegna(); return chiude(volte === 1 ? 2 : 1); } Audio.sfx('no'); dice = volte < VOLTE ? `${no} (${volte} su ${VOLTE})` : no; disegna(); if (volte >= VOLTE) chiude(0); };
    const esce = () => { if (fine) return; fine = true; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(null); }; smetti(d, q, esce); if (q.smetti) $('.giu').textContent = 'Sono questi'; Input.onOk = () => $('.giu').click(); Input.onMenu = () => { if (q.smetti) esce(); }; disegna();
  });
}
