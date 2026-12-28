// I turni di guardia: chi sta dove, stanotte. Lo usano «Non aprite a nessuno» e «La carovana» (bis.js).
// guardia({ titolo, dice, posti: [{ id, n, d }], gente: [{ id, n, d }], noi: [id dei posti dove può stare la squadra], due: 2 }) → { turni: { posto: [id, ...] }, noi: posto }
//   Si tocca una persona e poi un posto; toccando chi è già di guardia lo si rimanda in branda. Senza `noi` la squadra non sceglie. Nelle prove decide auto.guardia, o `giusto`.
import { ui, el, auto, esc } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { portraitURL } from './art/portraits.js';
export function guardia(q) {
  const { titolo, dice, posti, gente, noi, due = 2 } = q;
  if (auto.on) { auto.log?.('', [titolo, dice, ...posti.map(p => `${p.n}. ${p.d}`), ...gente.map(g => `${g.n}. ${g.d}`)].join('\n')); return Promise.resolve(auto.guardia ? auto.guardia(q) : { turni: q.giusto || {}, noi: noi[0] }); }
  return new Promise(res => {
    const T = Object.fromEntries(posti.map(p => [p.id, []])); let su = null, dove = null, fine = false; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#guardia win', `<b>${titolo}</b><p>${dice}</p><div class="posti"></div><div class="gente"></div><p class="voce" aria-live="polite"></p>${noi.length ? '<div class="noi"><span>La squadra va</span></div>' : ''}<button class="btn k parti">Tutti ai posti</button>`, ui.root), $ = s => d.querySelector(s);
    const di = id => gente.find(g => g.id === id), sta = id => posti.find(p => T[p.id].includes(id));
    const P = posti.map(p => { const b = el('button', 'posto', '', $('.posti')); b.dataset.id = p.id; b.onclick = () => { if (fine) return; if (!su) { $('.voce').textContent = p.d; return; } if (T[p.id].length >= due) { Audio.sfx('no'); $('.voce').textContent = `${p.n}: non c'è posto per un altro.`; return; } T[p.id].push(su); su = null; Audio.sfx('passo'); disegna(p.d); }; return b; });
    const G = gente.map(g => { const b = el('button', 'uno', `<img alt="" src="${portraitURL(g.id)}"><b>${esc(g.n)}</b><small></small>`, $('.gente')); b.dataset.id = g.id; b.onclick = () => { if (fine) return; const s = sta(g.id); if (s) T[s.id] = T[s.id].filter(k => k !== g.id); su = su === g.id && !s ? null : g.id; Audio.sfx('ok'); disegna(g.d); }; return b; });
    const N = noi.map(id => { const b = el('button', 'btn', esc(posti.find(p => p.id === id)?.n || q.altro?.[id] || id), $('.noi')); b.dataset.id = id; b.onclick = () => { if (fine) return; dove = id; Audio.sfx('ok'); disegna(); }; return b; });
    const disegna = t => {
      if (t) $('.voce').textContent = t; P.forEach((b, i) => { const p = posti[i], L = T[p.id]; b.innerHTML = `<b>${p.n}</b>${Array.from({ length: due }, (_, k) => L[k] ? `<span><img alt="" src="${portraitURL(L[k])}">${esc(di(L[k]).n)}</span>` : '<span class="vuoto">vuoto</span>').join('')}`; b.classList.toggle('puo', !!su && L.length < due); });
      G.forEach((b, i) => { const g = gente[i], s = sta(g.id); b.classList.toggle('su', su === g.id); b.classList.toggle('via', !!s); b.setAttribute('aria-pressed', su === g.id); b.querySelector('small').textContent = s ? s.n : q.fuori || 'in branda'; });
      N.forEach(b => { b.classList.toggle('on', b.dataset.id === dove); b.setAttribute('aria-pressed', b.dataset.id === dove); }); $('.parti').disabled = noi.length && !dove || !!su || !gente.some(g => sta(g.id)) || gente.some(g => !sta(g.id)) && posti.some(p => T[p.id].length < due);
    };
    const esci = () => { if (fine || $('.parti').disabled) return; fine = true; Audio.sfx('bell'); d.classList.add('fatto'); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ turni: T, noi: dove }); }, 500); };
    $('.parti').onclick = esci; Input.onOk = esci; Input.onMenu = () => {}; disegna('Tocca una persona, poi un posto.');
  });
}
