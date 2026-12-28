// Una mezza conversazione: si sa che cosa ha detto uno solo dei due. Le parole dell'altro sono strisce di carta da rimettere al loro posto. La usa «Cose spaiate», capitolo 2 (data/story53.js).
// q: { titolo, dice, qui: 'chi parla nelle righe che ci sono', la: 'chi parla in quelle che mancano', fisse: ['righe che ci sono, in ordine'], prima: 1 se comincia chi manca,
//   sente: { posto: '...una parola sentita' }, strisce: { id: { t, va: posto giusto } }, spia: ['per ogni posto, che cosa fa capire la risposta giusta'] }. Una striscia senza `va` è di un'altra conversazione.
//   Dopo la riga fissa n c'è il posto n. Chi sbaglia non perde: le strisce giuste restano, e un posto sbagliato dice perché.
// → { v: 0-2, prove }: 2 alla prima lettura, 1 alla seconda, 0 dopo. Nelle prove decide auto.mezza(q), che restituisce quante letture sbagliate si fanno prima.
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const voto = errori => Math.max(0, 2 - errori);
export const giusta = q => q.spia.map((_, i) => Object.keys(q.strisce).find(k => q.strisce[k].va === i));
export const storte = (q, fila) => fila.flatMap((k, i) => q.strisce[k]?.va === i ? [] : [i]);
export const intera = q => q.fisse.flatMap((t, i) => [[q.qui, t], ...(q.spia[i] ? [[q.la, q.strisce[giusta(q)[i]].t]] : [])]);
const bello = t => t.replace(/\*(.+?)\*/g, '<em>$1</em>');
export function mezza(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...q.fisse, ...Object.values(q.strisce).map(s => s.t), ...q.spia].join('\n')); const n = auto.mezza ? auto.mezza(q) : 0; return Promise.resolve({ v: voto(n), prove: n + 1 }); }
  return new Promise(res => {
    const N = q.spia.length, fila = Array(N).fill(null), fermi = new Set(), male = new Map(), ordine = Object.keys(q.strisce).sort((a, b) => q.strisce[a].t.localeCompare(q.strisce[b].t)); let errori = 0, qua = 0, fine = 0, dice = q.dice; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#mezza win', `<b class="tit">${q.titolo}</b><div class="foglio"></div><div class="banco"><p class="dice" aria-live="polite"></p><div class="strisce"></div><button class="btn k ok"></button></div>`, ui.root), $ = s => d.querySelector(s);
    const libero = () => { const i = fila.indexOf(null); qua = i < 0 ? -1 : i; }, chiudi = () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ v: voto(errori), prove: errori + (fine ? 1 : 0) }); };
    const disegna = () => {
      $('.dice').innerHTML = bello(dice); $('.foglio').replaceChildren(...q.fisse.flatMap((t, i) => {
        const a = el('p', 'riga', `<small>${q.qui}</small>${bello(t)}`); if (i >= N) return [a];
        const k = fila[i], b = el('button', 'riga posto' + (k ? ' piena' : '') + (i === qua ? ' ora' : '') + (fermi.has(i) ? ' si' : '') + (male.has(i) ? ' no' : ''), `<small>${q.la}</small>${k ? bello(q.strisce[k].t) : q.sente?.[i] ? `<i>${q.sente[i]}</i>` : '<i>manca</i>'}`); b.dataset.i = i; b.disabled = fermi.has(i) || !!fine;
        b.onclick = () => { if (fila[i]) fila[i] = null; qua = i; if (male.has(i)) dice = male.get(i); Audio.sfx('passo'); disegna(); }; return [a, b];
      }));
      $('.strisce').replaceChildren(...ordine.filter(k => !fila.includes(k)).map(k => { const b = el('button', 'striscia', bello(q.strisce[k].t)); b.dataset.k = k; b.disabled = !!fine; b.onclick = () => { if (qua < 0 || fila[qua]) libero(); if (qua < 0) return; fila[qua] = k; male.delete(qua); Audio.sfx('ok'); libero(); disegna(); }; return b; }));
      const ok = $('.ok'); ok.textContent = fine ? 'Continua' : 'Rileggi tutto insieme'; ok.disabled = !fine && fila.includes(null); $('.ora')?.scrollIntoView?.({ block: 'nearest' });
    };
    $('.ok').onclick = () => {
      if (fine) return chiudi(); if (fila.includes(null)) return; const S = storte(q, fila); fila.forEach((_, i) => { if (!S.includes(i)) fermi.add(i); });
      if (!S.length) { fine = 1; dice = q.fatto || 'Adesso si legge tutta.'; Audio.sfx('bell'); d.classList.add('fatto'); } else { errori++; Audio.sfx('no'); for (const i of S) { male.set(i, q.spia[i]); fila[i] = null; } dice = `${S.length === 1 ? 'Una riga non torna' : S.length + ' righe non tornano'}. ${q.spia[S[0]]}`; libero(); } disegna();
    };
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; smetti($('.banco'), q, () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(null); }); disegna();
  });
}
