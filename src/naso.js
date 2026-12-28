// Chi è passato di qui, dall'odore. La usa l'incarico «Un giorno in più» (data/incarichi11.js).
// q: { titolo, dice, gente: { id: { n: 'nome', o: ['tre', 'odori', 'suoi'] } }, sente: ['odori rimasti'], strano: 'odore che non è di nessuno', quanti: quante persone, dove e tasto: le due scritte dello schermo, lavato: quanti odori ha portato via l'acqua, fatto }
//   Sono passate le persone i cui odori, messi insieme, fanno quelli rimasti: niente che manchi, niente di troppo (salvo quelli lavati). Chi sbaglia sa che cosa non torna.
// → { v: 0-2, errori }: 2 al primo colpo, 1 al secondo, 0 dopo. Nelle prove decide auto.naso(q), che restituisce quanti errori fare.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { portraitURL as ritratto } from './art/portraits.js';
export const COLORI = { cipolla: '#e8c26a', fumo: '#9aa0ac', rame: '#d8804a', cuoio: '#a8703c', grasso: '#6f7a4a', lana: '#e8dcc8', inchiostro: '#4a62b0', miele: '#f0a020' };
export const voto = errori => Math.max(0, 2 - errori);
export const confronta = (q, L) => { const su = new Set(L.flatMap(k => q.gente[k].o)); return { manca: q.sente.filter(o => !su.has(o)), troppo: [...su].filter(o => !q.sente.includes(o)) }; };
export const giusta = (q, L) => { const { manca, troppo } = confronta(q, L); return L.length === q.quanti && !manca.length && troppo.length === (q.lavato || 0); };
export function soluzioni(q) { const K = Object.keys(q.gente), out = [], va = (i, L) => { if (L.length === q.quanti) { if (giusta(q, L)) out.push(L); return; } for (let j = i; j < K.length; j++) va(j + 1, [...L, K[j]]); }; va(0, []); return out; }
const elenca = L => L.length > 1 ? L.slice(0, -1).join(', ') + ' e ' + L.at(-1) : L[0];
export function perche(q, L) {
  const { manca, troppo } = confronta(q, L), lav = q.lavato || 0;
  if (manca.length) return `«${elenca(manca)[0].toUpperCase() + elenca(manca).slice(1)}. ${manca.length > 1 ? 'Ci sono, qui, e loro non li hanno' : 'C\'è, qui, e loro non ce l\'hanno'}.»`;
  if (troppo.length > lav) return `«Se fossero loro sentirei ${elenca(troppo)}. ${lav ? 'L\'acqua ne porta via uno. Non tutti questi' : 'E non lo sento'}.»`;
  return '«L\'acqua ne ha portato via uno. Con loro non manca niente.»';
}
export function naso(q) {
  const testi = [q.titolo, q.dice, q.fatto, ...Object.values(q.gente).map(g => `${g.n}: ${g.o.join(', ')}`)];
  if (auto.on) { auto.log?.('', testi.join('\n')); const n = auto.naso ? auto.naso(q) : 0; return Promise.resolve({ v: voto(n), errori: n }); }
  return new Promise(res => {
    let sel = [], errori = 0, dice = q.dice, fine = 0; const okP = Input.onOk, menuP = Input.onMenu, odore = o => `<i class="od" style="--o:${COLORI[o] || '#f4f0e4'}">${o}</i>`;
    const d = el('div', '#naso win', `<div class="sin"><b>${q.titolo}</b><div class="terra"><small>${q.dove || 'Per terra'}</small>${q.sente.map(odore).join('')}${q.strano ? odore(q.strano) : ''}</div><p class="dice" aria-live="polite"></p><p class="conta"></p></div><div class="des"><div class="gente"></div><button class="btn ok"></button></div>`, ui.root), $ = s => d.querySelector(s);
    const chiudi = () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ v: voto(errori), errori }); };
    const disegna = () => {
      $('.dice').innerHTML = dice; $('.conta').textContent = fine ? '' : `${sel.length} su ${q.quanti}${q.lavato ? ' · manca un odore, lavato via' : ''}`;
      for (const b of d.querySelectorAll('.pers')) { const s = sel.includes(b.dataset.k); b.classList.toggle('si', s); b.setAttribute('aria-pressed', s); b.disabled = !!fine; }
      $('.ok').textContent = fine ? 'Continua' : q.tasto || 'Sono passati loro'; $('.ok').disabled = !fine && sel.length !== q.quanti;
    };
    for (const k in q.gente) { const g = q.gente[k], b = el('button', 'pers', `<img alt="" src="${ritratto(k, 'n')}"><span><b>${g.n}</b>${g.o.map(odore).join('')}</span>`, $('.gente')); b.dataset.k = k; b.onclick = () => { sel = sel.includes(k) ? sel.filter(x => x !== k) : sel.length < q.quanti ? [...sel, k] : [...sel.slice(1), k]; Audio.sfx('ok'); disegna(); }; }
    $('.ok').onclick = () => {
      if (fine) return chiudi(); if (sel.length !== q.quanti) return;
      if (giusta(q, sel)) { fine = 1; dice = q.fatto; Audio.sfx('bell'); d.classList.add('fatto'); }
      else { errori++; dice = perche(q, sel) + (errori > 2 ? ` Runa indica un posto vuoto. «Lì c'era ${q.gente[soluzioni(q)[0][0]].n}.»` : ''); Audio.sfx('no'); }
      disegna();
    };
    Input.onOk = () => { const b = document.activeElement; (d.contains(b) && b.matches('button') ? b : $('.ok')).click(); }; Input.onMenu = () => {}; disegna();
  });
}
