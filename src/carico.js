// Il carico della carovana: chi sale sul guscio, chi resta al pozzo, e quanta acqua rimarrà all'arrivo. La usa «La carovana» (story29.js).
// q: { titolo, posti, otri, max, base, gente: [{ id, nome, img, posti, acqua, porta, su, dice }], arrivo, dopo } → gli id di chi parte, oppure null se si torna indietro.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
// Otri alla partenza: qualcuno ne porta di suoi
const pieni = (q, su) => Math.min(q.max, q.otri + q.gente.filter(p => su.includes(p.id)).reduce((a, p) => a + (p.porta || 0), 0));
// Quanti otri restano all'arrivo con queste persone a bordo (sotto zero: si arriva assetati)
export const resta = (q, su) => pieni(q, su) - q.base - q.gente.filter(p => su.includes(p.id)).reduce((a, p) => a + p.acqua, 0);
export const occupati = (q, su) => q.gente.filter(p => su.includes(p.id)).reduce((a, p) => a + p.posti, 0);
export function carico(q) {
  if (auto.on) { auto.log?.('', [q.titolo, ...q.gente.map(p => `${p.nome}: ${p.dice}`)].join('\n')); return Promise.resolve(auto.carico ? auto.carico(q) : q.gente.filter(p => p.su).map(p => p.id)); }
  return new Promise(res => {
    let su = q.gente.filter(p => p.su).map(p => p.id), fine = false; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#carico win', `<b>${esc(q.titolo)}</b><div class="guscio" role="img"><svg viewBox="0 0 220 150" aria-hidden="true"><path class="pz" d="M24 48l-15-17M24 102l-15 17M178 40l15-17M178 110l15 17"/><circle class="ts" cx="207" cy="75" r="12"/><ellipse class="gu" cx="106" cy="75" rx="92" ry="60"/><path class="li" d="M60 32l18 22-14 42-24 8M78 54h58l16-24M64 96l20 26M136 54l14 42-18 28M84 122l-20-26M150 96h42"/></svg><div class="posti"></div></div><div class="otri"></div><p class="previ" aria-live="polite"></p><div class="gente"></div><div class="row"><button class="btn via">Non ancora</button><button class="btn k parti">Si parte</button></div>`, ui.root);
    const $ = s => d.querySelector(s), chiudi = r => { if (fine) return; fine = true; Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(r); };
    const disegna = () => {
      const n = resta(q, su), occ = occupati(q, su), P = q.gente.filter(p => su.includes(p.id)).flatMap(p => Array.from({ length: p.posti }, () => p)), tot = pieni(q, su), usa = tot - n;
      $('.posti').innerHTML = Array.from({ length: q.posti }, (_, i) => `<i class="${P[i] ? 'pieno' : ''}">${P[i] ? `<img alt="${esc(P[i].nome)}" src="${P[i].img}">` : ''}</i>`).join('');
      $('.otri').innerHTML = Array.from({ length: q.max }, (_, i) => `<i class="${i < Math.max(0, n) ? 'si' : i < tot ? 'usa' : ''}"></i>`).join(''); $('.otri').setAttribute('aria-label', `${tot} otri su ${q.max}`);
      $('.previ').innerHTML = `Otri: <b>${tot}</b>. Fino ${esc(q.arrivo)} se ne bevono <b>${usa}</b>. ${n < 0 ? `<em>Ne mancano ${-n}: si arriva assetati.</em>` : `Ne ${n === 1 ? 'resta <b>1</b>' : `restano <b>${n}</b>`}.`} ${esc(q.dopo || '')}`; $('.previ').classList.toggle('male', n < 0);
      $('.gente').innerHTML = ''; for (const p of q.gente) { const a = su.includes(p.id), ci = a || occ + p.posti <= q.posti, b = el('button', 'pa' + (a ? ' on' : ''), `<img alt="" src="${p.img}"><span><b>${esc(p.nome)}</b> <small>${p.posti === 1 ? '1 posto' : p.posti + ' posti'}, ${p.acqua ? p.acqua === 1 ? '1 otre' : p.acqua + ' otri' : 'niente acqua'} a tratto</small><br>${esc(p.dice)}</span><em>${a ? 'Sale' : ci ? 'Resta' : 'Non c\'è posto'}</em>`, $('.gente')); b.setAttribute('aria-pressed', a); b.dataset.id = p.id; b.disabled = !ci; b.onclick = () => { su = a ? su.filter(k => k !== p.id) : [...su, p.id]; Audio.sfx(a ? 'passo' : 'ok'); disegna(); }; }
    };
    $('.via').onclick = () => chiudi(null); $('.parti').onclick = () => { Audio.sfx('passo'); chiudi(su); }; Input.onOk = () => $('.parti').click(); Input.onMenu = () => chiudi(null); disegna();
  });
}
