// I fili fra le storie: le cose divise compaiono nelle mappe, e quando si trovano tutte e due le metà si legge che cos'erano. Testi in src/data/fili.js.
// Si ricordano sul dispositivo (visti().fili: { id: [prima, seconda] }), non nella partita: valgono in qualunque ordine e anche ricominciando.
import { S, addMember } from './state.js';
import { STORY, D } from './data/story.js';
import { T } from './util.js';
import { FILI, APPAIATO } from './data/fili.js';
import { visti, scrivi } from './data/finali.js';
import { storia } from './data/storie.js';
import { ui, auto } from './ui.js';
import './art/propsFi.js';
export const trovati = id => visti().fili?.[id] || [0, 0], teso = id => trovati(id).every(Boolean), tesi = () => FILI.filter(f => teso(f.id)).length;
export const capiDi = s => FILI.flatMap(f => f.capi.map((c, i) => ({ f, c, i }))).filter(q => q.c.s === s);
const segna = (id, i) => { const v = visti(), q = [...(v.fili?.[id] || [0, 0])]; q[i] = 1; v.fili = { ...v.fili, [id]: q }; scrivi(v); };
const righe = t => t.split('\n').map(r => '| ' + r).join('\n');
export async function guarda(C, f, i) {
  const c = f.capi[i], prima = trovati(f.id); C.scene(); await D(C, righe(c.t)); if (prima[0] && prima[1]) return D(C, righe(APPAIATO));
  if (prima[i]) return D(C, righe(`Il cartellino: «${c.c}»`));
  segna(f.id, i); if (!prima[1 - i]) { await D(C, `@sfx ok\n| C'è legato uno spago azzurro, con un cartellino: «Ufficio Cose Spaiate. ${c.c}»`); ui.toast('Un filo comincia qui: <b>guarda l\'atlante</b>'); return; }
  await D(C, `@sfx ok\n| Sul cartellino c'è scritto: «Ufficio Cose Spaiate». Ma l'altra metà l'hai già trovata tu.\n@wait 500\n${righe(f.teso)}\n@sfx save`); ui.toast(`Filo teso: <b>${f.nome}</b> · ${tesi()} di ${FILI.length}`);
}
// --- Tornare in un luogo di una storia finita, a piedi e senza nessuno, per cercare: una partita di passaggio, che non si salva
// Si comincia a una decina di passi dalla cosa da cercare, in un punto da cui ci si arriva
const lontano = W => { const h = W.hero, V = new Set(), Q = [[Math.round(h.x / 8), Math.round(h.y / 8), 0]]; let u = Q[0]; V.add(u[0] + ',' + u[1]); while (Q.length && u[2] < 33) { u = Q.shift(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = u[0] + a, y = u[1] + b, k = x + ',' + y; if (!V.has(k) && W.free(x * 8, y * 8, h)) { V.add(k); Q.push([x, y, u[2] + 1]); } } } h.x = u[0] * 8; h.y = u[1] * 8; S.x = h.x / T; S.y = h.y / T; W.snap(); };
export const inGiro = () => S.storia === 'giro';
export async function passeggia(g, s) {
  const q = capiDi(s)[0]; for (const k in S) delete S[k];
  Object.assign(S, { v: 1, storia: 'giro', eroe: storia(s).eroe, diff: 1, map: q.c.m, flags: { giro: s }, party: [], roster: {}, items: {}, gold: 0, time: 0, chests: {}, met: {}, bond: {}, chat: {}, obj: '' }); addMember(S.eroe, 8); S.party = [S.eroe];
  g.world.enter(q.c.m, q.c.x, q.c.y + 1, 'down', true); lontano(g.world); ui.showHud(true); await g.fade(0, 700); await g.world.run(async C => { C.scene(); await D(C, '| Non c\'è più nessuno. È rimasto il posto, come quando si torna dopo tanto tempo.\n| Da qualche parte, in giro, c\'è una cosa con uno spago azzurro.'); C.obj('Cerca la cosa con lo spago azzurro. Dal menu si torna al titolo'); });
}
export const congeda = async W => { W.lock++; const n = auto.on ? 1 : await ui.choose('È solo una passeggiata: la tua partita non cambia.', ['Resta ancora', 'Torna al titolo'], { menu: 1 }); W.lock--; if (n === 1) W.g.theEnd(); };
// Va chiamata dopo gli agganci di tutte le storie
export function lega() {
  const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
  STORY.dress = (m, W) => { if (!inGiro()) una.dress(m, W); else STORY.zones[m] = []; const s = inGiro() ? S.flags.giro : S.storia; if (!s) return; for (const { f, c, i } of capiDi(s)) if (c.m === m) W.stage.addProp(c.o, c.x, c.y, { id: 'filo_' + f.id, nofoot: 1, solid: 0 }).act = { l: 'Guarda', run: async C => { await guarda(C, f, i); if (inGiro()) await congeda(C.W); } }; };
  STORY.npcs = m => inGiro() ? [] : una.npcs(m); STORY.music = m => inGiro() ? undefined : una.music?.(m); STORY.env = m => inGiro() ? undefined : una.env?.(m); STORY.noFoes = m => inGiro() || una.noFoes?.(m);
  STORY.exit = (m, to) => inGiro() ? C => congeda(C.W) : una.exit?.(m, to);
}
