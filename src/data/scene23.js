// Il mondo dopo, capitolo 4: dove e quando succedono le scene di story23.js, e il pulsante per abbassarsi. ATTENZIONE: contiene la fine del gioco.
import { S, addMember, healAll } from '../state.js';
import { T } from '../util.js';
import { STORY, D, F } from './story.js';
import './scene22.js';
import { palco } from './scene3.js';
import './looks23.js';
import './chars23.js';
import { COPPIA } from './maps23.js';
import { MAPS } from './maps.js';
import '../coreo23.js';
import * as R from './story23.js';
import { REGOLE } from '../abiti.js';
import { ui, el } from '../ui.js';
import { Audio } from '../audio.js';
import { FOOT } from '../art/props.js';
import { BLOCK } from '../art/terrain.js';
import { menuOpen } from '../menu.js';
const { PALCHI23, NOMI23, V } = R;
Object.assign(STORY.names, NOMI23);
const qui = () => S.storia === 'dopo4', A = 'lettoUd', DO = 'dormitorioTn';
{ const prima = Object.getOwnPropertyDescriptor(STORY.names, 'arenX2').get; Object.defineProperty(STORY.names, 'arenX2', { get: () => qui() ? 'L\'altro Aren' : prima(), enumerable: true }); }
Object.defineProperty(STORY.names, 'primoTn', { get: () => S.flags.primoVisto && S.flags.sceltaTn !== 2 && !F('nomeTn') ? 'Il bambino' : 'Primo', enumerable: true, configurable: true });
const ANNO = { aren: 'arenA1', nives: 'nivesA1', brando: 'brandoA1', ione: 'ioneA1' };
REGOLE.push(k => qui() && ANNO[k]);

let muto = false, mondo = null; // durante una scena gli abitanti li sceglie il palco
const P = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast })(C);
Object.assign(PALCHI23, {
  porta: P({ map: A, x: 31.6, y: 11, dir: 'right', cam: [33, 9.8], env: 'notte', soli: 1, prima: C => C.swap('portinaUd', 'portinaTn1'), cast: [['aren', 34, 9.6, 'up', { id: 'aren' }], ['arenX2', 31, 10.6, 'right'], ['arenZ', 32.2, 12.2, 'right'], ['doraX', 33, 8.8, 'right'], ['giudiceX', 36.6, 9.6, 'left']] }),
  scala: P({ map: 'cantinaTn', x: 4.6, y: 10, dir: 'right', cam: [5.8, 8.8], cast: [['doraX', 6.6, 9, 'right']] }),
  tenda: P({ map: DO, x: 14.2, y: 10, dir: 'up', cam: [15, 8], cast: [['doraX', 17.2, 9, 'up']] }),
  tendaDopo: P({ map: DO, x: 14.2, y: 10.6, dir: 'up', cam: [14.6, 8], cast: [['doraX', 17.2, 9.6, 'left']], prima: C => { C.place('giudiceX', 15, 7.6, 'up'); C.spawn('buiettoTn', 11.6, 9.4, 'right', { id: 'buietto', cre: 'buiettoTn', solid: 0 }); } }),
  sopra: P({ map: A, x: 32, y: 12, dir: 'right', cam: [32.6, 9.8], env: 'notte', soli: 1, prima: C => C.swap('portinaUd', 'portinaTn1'), cast: () => [['aren', 32, 11.6, 'up', { id: 'aren' }], ['arenX2', 36, 8.8, 'left'], ['arenZ', 33.2, 12.2, 'up'], ['doraX', 30.8, 10.4, 'right'], ['giudiceX', 32.8, 9.6, 'right'], ['primoTn', 33.8, 9, 'down'], ['barcaiolaX', 36.8, 11, 'left'], ['registroX', 30, 9.2, 'right'], V() ? ['ione', 29.4, 11.2, 'right'] : ['teo', 29.4, 11.2, 'right', { id: 'teo' }]] }),
  fuori: () => { const q = S.flags.altri; if (q) { S.party = q.party; delete S.flags.altri; } delete S.flags.sembra; delete S.flags.giuTn; healAll(); },
});

// ---------------------------------------------------------------- Abbassarsi e alzarsi: si passa alla stanza gemella, nello stesso punto
// Le caselle occupate della gemella si calcolano senza disegnarla (stesse regole di Stage.foot)
const grate = {};
export const occupate = k => grate[k] ||= (() => { const b = MAPS[k].build(), G = b.rows.map((r, y) => [...r].map((c, x) => BLOCK.has(c) || b.wood.has(x + ',' + y) ? 1 : 0)); for (const [p, x, y, o] of [...b.props, ...(MAPS[k].chests || []).map(c => ['forziere0', c[1], c[2]]), ...(MAPS[k].save ? [['salvataggio', ...MAPS[k].save]] : [])]) { const f = o?.nofoot ? [0, 0] : FOOT[p] || [1, 1]; if (!f[0]) continue; const x0 = Math.round(x + .5 - f[0] / 2), by = Math.round(y + 1); for (let j = by - f[1]; j < by; j++) for (let i = x0; i < x0 + f[0]; i++) if (G[j]?.[i] !== undefined) G[j][i] = 1; } return G; })();
export const siPuo = W => { const G = occupate(COPPIA[W.map]), h = W.hero; return [[-6, -4], [6, -4], [-6, 2], [6, 2]].every(([a, b]) => G[Math.floor((h.y + b) / T)]?.[Math.floor((h.x + a) / T)] === 0); };
const NO = { mareTn: 'Qui sotto è tutta acqua. Cerca un\'isola, o un cuscino', boscoTn: 'Qui il bosco è troppo fitto. Cerca il sentiero', castelloTn: 'Qui no: c\'è qualcuno che dorme', cantinaTn: 'Da in piedi qui c\'è un muro di mobili', ripostiglioTn: 'Da in piedi qui ci sono i cappotti, fitti fitti', dormitorioTn: 'Qui no: c\'è una coperta' };
let gira = false;
export async function china(W) {
  if (gira || !qui() || !COPPIA[W.map] || !F('saTn') || W.lock || menuOpen()) return false; const altra = COPPIA[W.map];
  if (!siPuo(W)) { Audio.sfx('no'); ui.toast(NO[altra]); return false; }
  gira = true; try { S.flags.giuTn = MAPS[altra].exits.length ? 0 : 1; Audio.sfx('time'); const h = W.hero, x = h.x / T - .5, y = (h.y - 20) / T, d = h.dir === 'side' ? h.flip ? 'left' : 'right' : h.dir; W.lock++; await W.g.fade(1, 140); W.lock--; W.enter(altra, x, y, d); await W.g.fade(0, 220); } finally { gira = false; } return true;
}
const tasto = () => { const on = qui() && F('saTn') && !!COPPIA[mondo?.map] && !muto; let b = document.getElementById('china'); if (!b) { if (!on) return; b = el('button', '#china win', '', ui.hud); b.onclick = () => china(mondo); addEventListener('keydown', e => { if (e.key === 'g' && !e.repeat && ui.hud && !ui.hud.classList.contains('hide')) china(mondo); }); } b.classList.toggle('hide', !on); if (on) { b.textContent = R.giu() ? 'Su' : 'Giù'; b.setAttribute('aria-label', R.giu() ? 'Alzati' : 'Abbassati'); } };
// Dora segue il gruppo senza combattere
const dora = W => { if (W.doraTn) return; W.doraTn = 1; const f = W.followers.bind(W); W.followers = () => { const v = W.ents.find(q => q.fol && q.id === 'doraX' && q.a > .5); f(); if (!qui() || muto || S.flags.sembra || !COPPIA[W.map]) return; const h = W.hero, e = W.add({ look: 'doraX', x: 0, y: 0, spd: 104, solid: 0, fol: S.party.length }); Object.assign(e, v ? { x: v.x, y: v.y, dir: v.dir, flip: v.flip } : { x: h.x, y: h.y, dir: h.dir, a: 0 }); }; W.followers(); };

// Esegue una scena con un palco suo, poi torna dove si gioca. Una scena può chiedere di andare altrove
const scena = (run, dopo) => async C => {
  let tema = null; const Y = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); if (tema) C.music(tema); return r; } });
  muto = true; let v; try { v = await run(Y); } finally { muto = false; tasto(); } if (S.flags.finita) return;
  if (v === 'neve') { S.flags.altri = { party: S.party }; S.party = ['aren']; S.flags.sembra = 'secondoTn'; C.goto('neveTn', 12.6, 11.6, 'up'); C.scene(); await R.neve(C); C.save(); return; }
  if (v === 'dopo') return scena(R.confessa)(C);
  if (dopo) { C.scene(); await C.fade(1, 450); C.goto(...dopo); C.obj(R.meta()); C.save(); C.end(); await C.fade(0, 500); }
};
// Una scena che succede sul posto: il gruppo resta dov'è
const sulPosto = run => async C => { let tema = null; await run(Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } })); C.music(MAPS[C.W.map].music); C.save(); };

// ---------------------------------------------------------------- Mappe: oggetti e inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, noFoes: STORY.noFoes, exit: STORY.exit };
const cose = (st, act) => { for (const k of Object.keys(R.INDIZI)) act(st.prop(k), 'Guarda', R.indizio(k)); act(st.prop('grataTn'), 'Parla con la voce', R.grata); act(st.prop('tesoroTn'), 'Guarda', sulPosto(R.tesoro)); act(st.prop('tendaTn'), 'La tenda', C => F('sannoTn') ? scena(R.tenda)(C) : R.tenda(C)); for (let i = 0; i < 13; i++) act(st.prop('dormeTn' + i), R.giu() ? 'Chi dorme?' : 'La coperta', R.dorme(i)); };
const VESTE = {
  boscoTn(st, act) { act(st.prop('ceppoTn'), 'La candela', C => D(C, `| Una candela alta un'unghia. Sul ceppo ci sono milleduecento gocce di cera, una sull'altra.`)); },
  neveTn(st, act) { act(st.prop('legnaTn'), 'Cerca', R.cerca('legnaia')); act(st.prop('barileTn'), 'Cerca', R.cerca('barile')); act(st.prop('pilaTn'), 'Cerca', R.pilone); act(st.prop('casaTn'), 'La porta di casa', scena(R.casa)); },
};
STORY.npcs = m => qui() ? [] : una.npcs(m);
STORY.noFoes = m => qui() ? muto || !COPPIA[m] : una.noFoes(m);
STORY.dress = (m, W) => { mondo = W; if (!qui()) { tasto(); return una.dress(m, W); } dora(W); const act = (p, l, run) => { if (p) p.act = { l, run }; }; if (!muto) { if (COPPIA[m]) cose(W.stage, act); VESTE[m]?.(W.stage, act); S.obj = COPPIA[m] && F('saTn') ? R.meta() : S.obj; } una.dress(m, W); tasto(); };
const entra = { mareTn: ['mareVisto', R.primaVolta], ripostiglioTn: ['cappottiVisti', R.cappotti], boscoTn: ['boscoVisto', R.bosco], dormitorioTn: ['salaVista', R.sala], castelloTn: ['sannoTn', R.dodicimila] };
for (const [m, [k, run]] of Object.entries(entra)) { const prima = STORY.enter[m]; STORY.enter[m] = () => qui() ? !muto && !F(k) && sulPosto(run) : prima?.(); }
STORY.exit = (da, a) => !qui() ? una.exit?.(da, a) : da === 'ripostiglioTn' && a === DO && !F('tesoroTn') ? async C => { await D(C, `voce n| Aspettate! Prima dovete vedere il tesoro. È dall'altra parte dei cappotti. L'ho *spolverato*.`); C.group(31.6, 15, 'left'); } : null;
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
STORY.dopo4 = async W => {
  ['aren', 'arenZ', 'giudiceX', 'barcaiolaX'].forEach(k => { addMember(k, 23); Object.assign(S.roster[k], { wl: 7, arm: 'frac' }); }); S.party = ['aren', 'arenZ', 'giudiceX', 'barcaiolaX']; healAll(); S.eroe = 'aren';
  W.enter('cantinaTn', 3.6, 9, 'right', true); return W.run(scena(R.inizio, ['cantinaTn', 3.6, 9, 'right']));
};
