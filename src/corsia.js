// La corsia: chi prende la medicina, chi sta a letto e chi resta in piedi, una notte per volta. La usa «Bandiera gialla» (story69.js).
// q: { titolo, dice, gente: [{ id: look, n: nome, v: 0 sta bene, 1 male, 2 molto male, 3 malissimo, forte: 1 se non può morire }], dosi, letti, guardia: quanti almeno in piedi, sa: 1 da quando il letto guarisce, regola: { dose, letto, piedi }: le righe che spiegano }
//   La medicina vuole anche il letto. In piedi ci sta solo chi è a 0 o a 1. notte() dice come si svegliano: 4 è chi non si sveglia.
// → { id: 'dose' | 'letto' | 'piedi' }. Nelle prove decide auto.corsia(q).
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { portraitURL as ritratto } from './art/portraits.js';
export const COME = ['Sta bene', 'Sta male', 'Sta molto male', 'Sta malissimo'];
export const dopo = (q, p, s) => { const v = p.v + (s === 'dose' ? -1 : s === 'letto' ? (q.sa ? -1 : 1) : 0); return Math.max(0, Math.min(p.forte ? 3 : 4, v)); };
export const notte = (q, L) => Object.fromEntries(q.gente.map(p => [p.id, dopo(q, p, L[p.id])]));
// Che cosa manca prima di spegnere la luce: '' se va bene
export function manca(q, L) {
  const n = s => q.gente.filter(p => L[p.id] === s).length, senza = q.gente.filter(p => !L[p.id]);
  if (q.gente.some(p => L[p.id] === 'piedi' && p.v > 1)) return 'Chi sta molto male non può stare in piedi.'; if (n('dose') > q.dosi) return 'Non ci sono abbastanza dosi.'; if (n('dose') + n('letto') > q.letti) return 'Non ci sono abbastanza cuccette.';
  if (senza.length) return senza.length > 1 ? `Restano ${senza.length} persone.` : `Resta ${senza[0].n}.`; if (n('piedi') < q.guardia) return `Alla nave servono almeno ${q.guardia} persone in piedi.`; return '';
}
// Una sistemazione che va sempre bene: le dosi ai più gravi, poi i letti, gli altri in piedi
export function daSola(q) { const L = {}, G = [...q.gente].sort((a, b) => b.v - a.v), letti = Math.min(q.letti, q.gente.length - q.guardia); G.forEach((p, i) => { L[p.id] = i < Math.min(q.dosi, letti) && p.v ? 'dose' : i < letti && p.v ? 'letto' : 'piedi'; }); return L; }
const VOCI = [['dose', 'Medicina'], ['letto', 'A letto'], ['piedi', 'In piedi']];
export function corsia(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...Object.values(q.regola)].join('\n')); return Promise.resolve(auto.corsia ? auto.corsia(q) : daSola(q)); }
  return new Promise(res => {
    const L = {}, okP = Input.onOk, menuP = Input.onMenu; for (const p of q.gente) if (p.v > 1) L[p.id] = 'letto';
    const d = el('div', '#corsia win', `<b class="tit">${q.titolo}</b><p class="dice">${q.dice}</p><div class="conti" aria-live="polite"></div><div class="gente">${q.gente.map(p => `<div class="uno v${p.v}" data-id="${p.id}"><img alt="" src="${ritratto(p.id, p.v > 1 ? 't' : 'n')}"><div class="chi"><b>${p.n}</b><small>${COME[p.v]}</small></div><div class="tre" role="group" aria-label="${p.n}">${VOCI.map(([k, t]) => `<button data-k="${k}">${t}</button>`).join('')}</div></div>`).join('')}</div><ul class="regole">${VOCI.map(([k, t]) => `<li><b>${t}.</b> ${q.regola[k]}</li>`).join('')}</ul><p class="manca" aria-live="polite"></p><button class="btn pri fatto">Spegni la luce</button>`, ui.root), $ = s => d.querySelector(s);
    const conto = (t, n, m, giu) => `<span class="${n > m || giu && n < m ? 'no' : ''}">${t} <b>${n}</b> ${giu ? `(almeno ${m})` : `di ${m}`}</span>`;
    const disegna = () => {
      const n = s => q.gente.filter(p => L[p.id] === s).length; $('.conti').innerHTML = conto('Dosi', n('dose'), q.dosi) + conto('Cuccette', n('dose') + n('letto'), q.letti) + conto('In piedi', n('piedi'), q.guardia, 1);
      for (const p of q.gente) for (const b of d.querySelectorAll(`[data-id="${p.id}"] button`)) { const k = b.dataset.k, su = L[p.id] === k; b.classList.toggle('su', su); b.setAttribute('aria-pressed', su); b.disabled = k === 'piedi' && p.v > 1 || k === 'dose' && !su && n('dose') >= q.dosi; }
      const m = manca(q, L); $('.manca').textContent = m; $('.fatto').disabled = !!m;
    };
    const fine = () => { if (manca(q, L)) return Audio.sfx('no'); Audio.sfx('door'); Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ ...L }); };
    d.querySelectorAll('.uno button').forEach(b => { b.onclick = () => { const id = b.closest('.uno').dataset.id, k = b.dataset.k; if (L[id] === k) delete L[id]; else L[id] = k; Audio.sfx('knock'); disegna(); }; }); $('.fatto').onclick = fine; Input.onOk = fine; Input.onMenu = () => {}; disegna();
  });
}
