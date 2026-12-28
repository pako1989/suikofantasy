// Lo sportello: chi arriva non sa dire che cosa gli manca, sa dire com'era. Si fanno domande, si abbassano le schede che non vanno, ne resta una. La usa «Cose spaiate», capitolo 4 (data/story55.js).
// q: { titolo, chi: 'aspetto', dice, tratti: ['Di che cosa è', ...], schede: { id: { n: 'nome', t: ['un tratto', 'per colonna', ...] } }, domande: [{ t: 'domanda', r: 'risposta storta', si: [id che vanno d'accordo], no: 'perché le altre no' }], giusta: id, par: domande che bastano, fatto }
//   Le schede le abbassa chi gioca, a mente sua: il gioco non dice se ha sbagliato finché non se ne sceglie una. Allora dice quale risposta non torna.
// → { v: 0-2, errori, chieste }: 2 senza errori e con le domande che bastano, 0 dopo due errori. Nelle prove decide auto.sportello(q), che restituisce quanti errori fare.
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { portraitURL as ritratto } from './art/portraits.js';
export const voto = (q, errori, chieste) => !errori && chieste <= q.par ? 2 : errori < 2 ? 1 : 0;
export const restano = (q, L) => Object.keys(q.schede).filter(k => L.every(i => q.domande[i].si.includes(k)));
// I gruppi di domande più piccoli che lasciano una scheda sola
export function bastano(q) { const N = q.domande.length, out = []; for (let m = 1; m < 1 << N; m++) { const L = [...Array(N).keys()].filter(i => m >> i & 1); if (restano(q, L).length === 1) out.push(L); } const min = Math.min(...out.map(L => L.length)); return out.filter(L => L.length === min); }
// La risposta che smentisce una scheda: prima fra quelle già sentite
export const smentita = (q, k, chieste) => { const N = [...q.domande.keys()].filter(i => !q.domande[i].si.includes(k)); return N.find(i => chieste.includes(i)) ?? N[0]; };
const corsivo = t => t.replace(/\*(.+?)\*/g, '<i>$1</i>');
const giu = s => s[0].toLowerCase() + s.slice(1);
export function sportello(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, q.fatto, ...q.domande.flatMap(d => [d.t, d.r, d.no]), ...Object.values(q.schede).map(s => `${s.n}: ${s.t.join(', ')}`)].join('\n')); const n = auto.sportello ? auto.sportello(q) : 0; return Promise.resolve({ v: voto(q, n, q.par), errori: n, chieste: q.par }); }
  return new Promise(res => {
    let chieste = [], ultima = -1, abbassate = [], errori = 0, dice = q.dice, fine = 0; const okP = Input.onOk, menuP = Input.onMenu, su = () => Object.keys(q.schede).filter(k => !abbassate.includes(k));
    const d = el('div', '#sportello win', `<div class="sin"><b>${q.titolo}</b><div class="cliente"><img alt="" src="${ritratto(q.chi, 'n')}"><p class="dice" aria-live="polite"></p></div><div class="domande"></div></div><div class="des"><div class="schede"></div><div class="giu2"><button class="btn ok"></button></div></div>`, ui.root), $ = s => d.querySelector(s);
    const chiudi = () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ v: voto(q, errori, chieste.length), errori, chieste: chieste.length }); };
    const chiedi = i => { if (!chieste.includes(i)) chieste.push(i); ultima = i; dice = q.domande[i].r; };
    const disegna = () => {
      $('.dice').innerHTML = corsivo(dice); for (const b of d.querySelectorAll('.dom')) { const i = +b.dataset.i; b.classList.toggle('fatta', chieste.includes(i)); b.classList.toggle('ora', i === ultima); b.disabled = !!fine; }
      for (const b of d.querySelectorAll('.scheda')) { const s = abbassate.includes(b.dataset.k); b.classList.toggle('giu', s); b.setAttribute('aria-pressed', !s); b.disabled = !!fine; if (fine) b.classList.toggle('si', b.dataset.k === q.giusta); }
      const n = su().length; $('.ok').textContent = fine ? 'Continua' : n === 1 ? `È questa: ${giu(q.schede[su()[0]].n)}` : `Restano ${n} schede`; $('.ok').disabled = !fine && n !== 1;
    };
    for (const [i, D] of q.domande.entries()) { const b = el('button', 'dom', D.t, $('.domande')); b.dataset.i = i; b.onclick = () => { chiedi(i); Audio.sfx('ok'); disegna(); }; }
    for (const k in q.schede) { const s = q.schede[k], b = el('button', 'scheda', `<b>${s.n}</b>${s.t.map(t => `<i>${t}</i>`).join('')}`, $('.schede')); b.dataset.k = k; b.onclick = () => { if (abbassate.includes(k)) abbassate = abbassate.filter(x => x !== k); else if (su().length > 1) abbassate.push(k); else { Audio.sfx('no'); return; } Audio.sfx('ok'); disegna(); }; }
    $('.ok').onclick = () => {
      if (fine) return chiudi(); const L = su(); if (L.length !== 1) return;
      if (L[0] === q.giusta) { fine = 1; ultima = -1; dice = q.fatto; Audio.sfx('bell'); d.classList.add('fatto'); }
      else { errori++; Audio.sfx('no'); const i = smentita(q, L[0], chieste); chiedi(i); dice = `${q.domande[i].r} <em>${q.domande[i].no}</em>`; abbassate = errori > 1 ? Object.keys(q.schede).filter(k => !restano(q, chieste).includes(k)) : [L[0]]; }
      disegna();
    };
    smetti(d.querySelector('.giu2'), q, () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(null); }); Input.onOk = () => { const b = document.activeElement; (d.contains(b) && b.matches('button') ? b : $('.ok')).click(); }; Input.onMenu = () => {}; disegna();
  });
}
