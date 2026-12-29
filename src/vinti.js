// Gli scontri già vinti nelle storie a parte: a storia finita, rigiocandola, si può scegliere se rifarli o andare avanti. Si ricordano nel profilo: { scontro: [esperienza, corone, livello dei nemici] }.
// Chi va avanti prende la stessa esperienza e le stesse corone, così gli scontri dopo non diventano più duri. Restano sempre da giocare quelli il cui esito cambia la storia, e i duelli. Prova: test/vinti.cjs.
import { S, store, gainXp } from './state.js';
import { FIGHTS } from './data/chars.js';
import { finita } from './data/storie.js';
import { ui, auto } from './ui.js';
const K = id => 'suikofantasy.' + id + '.vinti', leggi = id => { try { return JSON.parse(store.get(K(id))) || {}; } catch { return {}; } };
const storia = () => S.storia && !/^(giro|occhi)$/.test(S.storia) ? S.storia : '';
export function segnaVinto(id, xp, g, lv) { const s = storia(); if (!s) return; const v = leggi(s), t = JSON.stringify([xp, g, lv]); if (JSON.stringify(v[id]) === t) return; v[id] = [xp, g, lv]; store.set(K(s), JSON.stringify(v)); }
// Un esito che conta: si può anche perdere (noretry), o vale quanto si è piaciuti al pubblico
export const conta = (id, o = {}) => !!o.noretry || FIGHTS[id]?.meta?.k === 'applauso';
export async function giaVinto(id, o) {
  const s = storia(), v = s && !conta(id, o) && finita(s) && leggi(s)[id]; if (!v || auto.on && !auto.vinti) return false;
  ui.scopri(); if (await ui.choose('Questo scontro l\'hai già vinto.', ['Combatti', 'Vai avanti'], { menu: 1, calma: 1 }) !== 1) return false;
  const su = gainXp(v[0], v[2]); S.gold += v[1]; ui.toast(`Esperienza <b>+${v[0]}</b> · Corone <b>+${v[1]}</b>${su.length ? ' · Livello più alto' : ''}`); return true;
}
