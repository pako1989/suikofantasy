// «Chi è chi»: le persone già sentite parlare nella storia a parte in corso, con volto, nome e una riga. Si riempie da sola: ognuno entra in S.chi quando dice la prima battuta.
// S.chi = { id: nome mostrato l'ultima volta }: chi si presenta con un altro nome resta con quello finché il gioco non dice il vero. Testi in data/chi.js.
import { S } from './state.js';
import { el, esc } from './ui.js';
import { CHARS } from './data/chars.js';
import { STORY } from './data/story.js';
import { CHI, COMUNI } from './data/chi.js';
export const conChi = () => !!CHI[S.storia];
const nome = id => STORY.names[id] || CHARS[id]?.name || id;
// Chiamata a ogni battuta (say in world.js)
export function incontra(id, n) { if (!id || !conChi()) return; (S.chi ||= {})[id] = n || nome(id); }
const base = id => { const v = CHI[S.storia][id]; return v || v === null ? v : COMUNI[id] || (CHARS[id] ? [0, 0] : undefined); };
export const voce = base;
// Le persone già incontrate, nell'ordine; prima è chi va messo in cima (chi ha parlato per ultimo)
export function incontrati(prima = []) {
  if (!conChi()) return [];
  const visti = { ...Object.fromEntries((S.party || []).map(id => [id, nome(id)])), ...S.chi }, fuori = new Map(), stesso = id => { const v = base(id), k = typeof v === 'string' ? v : v?.[0]; return typeof k === 'string' && k[0] === '=' ? k.slice(1) : id; };
  for (const [id, n] of Object.entries(visti)) {
    let v = base(id); if (!v) continue; const chi = stesso(id);
    if (typeof v === 'string') v = base(chi); else if (chi !== id) v = v.slice(1);
    const c = CHARS[id] || CHARS[chi], [r, t, ...L] = v, ok = q => typeof q === 'function' ? q() : q.startsWith('n:') ? n === q.slice(2) : q in visti;
    fuori.set(chi, { id: chi, look: id, nome: n, ruolo: r || c?.role || '', righe: [t || c?.bio || '', ...L.filter(([q]) => ok(q)).map(q => q[1])].filter(Boolean) });
  }
  const P = prima.map(stesso), L = [...fuori.values()], g = v => { const i = P.indexOf(v.id); return i < 0 ? 99 : i; };
  return L.map((v, i) => [v, i]).sort((a, b) => g(a[0]) - g(b[0]) || a[1] - b[1]).map(q => q[0]);
}
// Le schede; img(look) dà l'attributo del ritratto: subito, o pigro dove l'elenco è lungo
export const schede = (L, img) => L.map(v => `<div class="chi"><img alt="" ${img(v.look)}><div><small>${esc(v.ruolo)}</small><h3>${esc(v.nome)}</h3>${v.righe.map(t => `<p>${esc(t)}</p>`).join('')}</div></div>`).join('') || '<p class="nr">Qui compare chi incontri, appena parla.</p>';
export function pagina(main, img, dopo) { el('p', 'full nota', 'Chi hai già incontrato in questa storia. L\'elenco si allunga mentre giochi.', main); el('div', 'full persone', schede(incontrati(), img), main); dopo?.(main); }
