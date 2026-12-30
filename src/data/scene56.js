// Cose spaiate, capitolo 5: dove e quando succedono le scene di story56.js, nella locanda di Brando. ATTENZIONE: chiude «Cose spaiate».
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, turns } from './story.js';
import './scene55.js';
import { palco } from './scene3.js';
import './looks56.js';
import './chars56.js';
import '../coreo56.js';
import './maps56.js';
import * as R from './story56.js';
const { PALCHI56, NOMI56, COSE56, atto, visto, quante, meta } = R;
Object.assign(STORY.names, NOMI56);
const qui = () => S.storia === 'spai5', V = () => S.flags.mondo === 'venti', LV = 28, LO = 'locPa', DI = 'discaLt', SED = { pose: 'sit' }, NOTTE = 'internoN';
let muto = false; // durante una scena la gente la sceglie il palco
const QUADRI = ['quadroPa1', 'quadroPa2', 'quadroPa3', 'quadroPa4', 'quadroPa5'];
// Come sta la locanda: tavoli sparsi la mattina, poi una tavola sola; il pannello segue le sere raccontate
const veste = (W, tavola = atto() ? 'tavolonaPa' : null) => {
  if (W.map !== LO) return; const st = W.stage, C = (k, x, y, o) => { if (!st.prop(o?.id || k)) st.addProp(k, x, y, { id: k, ...o }); };
  st.swap('quadro', QUADRI[S.flags.lucPa || 0]);
  if (tavola) { C(tavola, 11.5, 9.6, { id: 'tavolo' }); C('tavoloX', 17, 9.6, { id: 'storto' }); if (tavola === 'tavolonaPa') C('cestaPa', 5, 12.6, { id: 'cesta' }); }
  else { C('tavolo', 6, 9, { id: 't1' }); C('sgabello', 4.4, 9.2, { id: 's1' }); C('tavolo', 12, 9.8, { id: 't2' }); C('sgabello', 13.8, 10, { id: 's2' }); C('tavoloX', 18.4, 9.6, { id: 'storto' }); }
};
const pal = (o, tavola) => C => palco({ map: LO, buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; veste(Z.W, tavola === undefined ? undefined : tavola); o.prima?.(Z); } })(C);
// Latta: in piedi nel mondo «venti», spento sulla sua sedia nell'altro
const lat = (x, y, d) => V() ? [['latta', x, y, d]] : [['latta', 25, 5.2, 'down', { pose: 'spento' }]], capo = (x, y, d, q) => [V() ? 'lattaUf' : 'teoUf', x, y, d, q], ione = (...a) => V() ? [['ione', ...a]] : [];
const braccio = Z => { if (!V()) Z.prop('braccioUf', 23.2, 5); };
const TAVOLATA = () => [['genoLt', 7.4, 8, 'down'], ['doraX', 9, 8, 'down'], ['vecUf', 10.6, 8, 'down'], capo(12.2, 8, 'down'), ['vera', 13.8, 8, 'down'], ['dragan', 15.6, 8, 'down'], ['bice', 17.2, 8, 'down'], ['doraUf', 18.8, 8, 'down'], ['brando', 8, 11.4, 'up'], ...lat(9.7, 11.4, 'up'), ['aren', 13.4, 11.4, 'up'], ['nives', 15, 11.4, 'up'], ...ione(16.6, 11.4, 'up'), ['zaira', 19.8, 9.4, 'left'], ['sinPa', 19.6, 11, 'left']];
Object.assign(PALCHI56, {
  mattina: pal({ x: 17.4, y: 11.2, dir: 'left', cam: [14.6, 9], cast: () => [['brando', 15.2, 11.2, 'right'], ['zaira', 20.4, 11.4, 'left', SED], ['doraX', 13, 6, 'down', { a: 0 }], ...lat(23.8, 5.8, 'down')] }, null),
  primo: pal({ x: 13.4, y: 7.6, dir: 'right', cam: [15.4, 8], cast: () => [['zaira', 15.2, 7, 'right'], ['brando', 17.4, 7, 'left'], ['vera', 18.8, 6, 'left'], ['doraX', 14.2, 6, 'down'], ...lat(23.8, 5.8, 'down')] }, null),
  primoB: pal({ x: 11.4, y: 11.6, dir: 'left', cam: [10, 10.8], cast: () => [['doraX', 8.6, 12.2, 'left'], ['brando', 7.6, 10.6, 'down'], ['zaira', 10, 13, 'left'], ['vera', 12.8, 10.6, 'left'], ...lat(23.8, 5.8, 'down')], prima: Z => Z.prop('cestaPa', 6, 12.8) }, null),
  secondo: pal({ x: 15.2, y: 7.8, dir: 'right', cam: [16.8, 7.2], cast: () => [['dragan', 16.6, 6.2, 'down'], ['vera', 18.4, 6.4, 'left'], ['bice', 14.6, 6, 'right'], ['zaira', 19.4, 7.9, 'up'], ['brando', 20.8, 7.4, 'left'], ['doraX', 13.2, 7.4, 'right'], ...lat(23.8, 5.8, 'left')] }),
  terzo: pal({ x: 14.4, y: 12.2, dir: 'left', cam: [13.6, 11.4], env: NOTTE, cast: () => [['genoLt', 12.4, 12.2, 'right'], ['vera', 10.8, 11.4, 'right'], ['brando', 9.4, 12.4, 'right'], ['zaira', 16.4, 11.4, 'left'], ...(V() ? [['latta', 16.2, 13, 'left']] : lat())] }),
  assedio: pal({ x: 12.6, y: 12.2, dir: 'down', cam: [13, 11.6], env: NOTTE, cast: () => [['brando', 11, 12.8, 'down'], ['zaira', 14.4, 12.8, 'down'], ['vera', 15.8, 11.8, 'down'], ['doraX', 9.6, 11.8, 'down'], ['genoLt', 17.4, 12.4, 'down'], ...(V() ? [['latta', 8.2, 12.2, 'down']] : lat())] }),
  sparso: pal({ x: 14, y: 12.6, dir: 'left', cam: [12.6, 11.8], env: NOTTE, cast: () => [['doraX', 10, 12.8, 'right'], ['brando', 8.8, 11.6, 'right'], ['zaira', 15.6, 11.8, 'left'], ['dragan', 17, 12.8, 'left'], ['bice', 18.4, 11.8, 'left'], ...lat(7.2, 12.6, 'right')], prima: Z => Z.prop('spartiPa', 12, 12.8) }),
  otto: pal({ x: 14.6, y: 7.2, dir: 'right', cam: [16.4, 6.8], env: NOTTE, cast: () => [['doraX', 15.8, 6.2, 'right'], ['vera', 13.4, 6, 'right'], ['brando', 12.4, 7.6, 'right'], ['zaira', 20.4, 6.6, 'left'], ['genoLt', 20.6, 8, 'left'], ...lat(18.8, 7.9, 'up')] }, 'cenaPa'),
  cena: pal({ x: 11.5, y: 11.4, dir: 'up', cam: [12, 9.6], env: NOTTE, cast: TAVOLATA, prima: braccio }, 'cenaPa'),
  finestra: pal({ x: 23.6, y: 6.4, dir: 'right', cam: [23.4, 5.8], env: NOTTE, cast: () => V() ? [['latta', 25.2, 6.2, 'left']] : lat(), prima: Z => { braccio(Z); if (!V()) Z.W.hero.pose = 'sit'; } }, 'cenaPa'),
  forte: pal({ x: 11.5, y: 11.4, dir: 'up', cam: [12, 9.6], env: NOTTE, cast: TAVOLATA, prima: Z => { braccio(Z); Z.W.hero.z = 7; } }, 'cenaPa'),
  chiede: C => (V() ? PALCHI56.cena : PALCHI56.finestraB)(C),
  finestraB: pal({ x: 24.2, y: 6.8, dir: 'up', cam: [23.4, 5.8], env: NOTTE, cast: () => [...lat(), ['teoUf', 21.6, 6.2, 'right'], ['genoLt', 20.2, 7.2, 'right']], prima: braccio }, 'cenaPa'),
  chiedeB: C => (V() ? PALCHI56.cena : PALCHI56.finestraB)(C),
  prima: pal({ map: DI, env: 'notte', x: 17, y: 13, soli: 1, cam: [14, 11], cast: [['latta', 13, 11.8, 'down'], ['teo', 14.8, 11.8, 'left']], prima: Z => Z.pose('latta', 'spento') }),
  saluti: pal({ x: 14.4, y: 7.6, dir: 'right', cam: [16.6, 6.6], env: NOTTE, cast: () => [['doraX', 15.4, 6.6, 'right'], ['doraUf', 17.2, 5.4, 'left'], ['vecUf', 16.4, 7.8, 'left'], capo(18.8, 6.4, 'left'), ['vera', 13, 6.2, 'right'], ['brando', 20.4, 7.4, 'left'], ...(V() ? [['latta', 12.4, 7.8, 'right']] : lat())], prima: Z => { if (S.flags.finalePa === 2) Z.W.stage.addProp('guantiPa', 17, 9.3, { id: 'guanti', nofoot: 1, solid: 0 }); } }, 'tavolonaPa'),
  fine: pal({ x: 23.2, y: 6.6, dir: 'right', cam: [23.2, 6], env: NOTTE, cast: () => V() ? [['latta', 25, 6.4, 'left']] : lat(), prima: Z => { if (!V()) Z.W.hero.pose = 'sit'; Z.W.stage.props = Z.W.stage.props.filter(p => !['porta', 'quadro'].includes(p.o.id)); } }, 'tavolonaPa'),
});
const casa = () => [LO, 14.6, 12, 'up'], SQ = ['teoPa', 'brando', 'zaira', 'vera'];
// Negli scontri si è in quattro; fuori si torna da soli
const scena = run => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { for (const q of SQ) if (!S.roster[q]) { addMember(q, LV); Object.assign(S.roster[q], { wl: 7, arm: 'frac' }); } S.party = [...SQ]; healAll(); const r = await C.battle(k, o); healAll(); S.party = ['teoPa']; for (const q of SQ) if (q !== 'teoPa') delete S.roster[q]; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  await C.fade(1, 400); C.goto(...casa()); S.obj = meta(); C.save(); C.end(); await C.fade(0, 500);
};
const inizio = scena(R.inizio), uno = scena(R.uno), due = scena(R.due), tre = scena(R.tre), otto = scena(R.otto), cena = scena(R.cena);
const guarda = k => async C => { const t = COSE56[k].t; await D(C, typeof t === 'function' ? t() : t); (S.flags.visPa ||= {})[k] = 1; S.obj = meta(); C.save(); C.W.sync(); };
const se = (f, k, run) => async C => await f(C) === k ? run(C) : undefined, zVia = se(R.zairaVia, 'uno', uno), dVia = se(R.capitano, 'due', due), gVia = se(R.genoSi, 'tre', tre), oVia = se(R.bussaSi, 'otto', otto), cVia = se(R.siediSi, 'cena', cena);
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const G = (look, x, y, dir, talk, segno, o) => ({ look, x, y, dir, talk, segno, ...o }), T = (id, f) => turns(id + atto(), ...f());
STORY.npcs = m => {
  if (!qui()) return una.npcs(m); if (muto || F('finita') || m !== LO) return []; const a = atto();
  const L = [G('brando', 7, 6.6, 'down', T('brPa', R.brandoN)), G('vera', 15.6, 6.2, 'right', T('vePa', R.veraN)), G('doraX', 2.8, 6.4, 'right', T('doPa', R.doraN)), a ? G('zaira', 22, 8.4, 'left', turns('zaPa', 'zaira n| Non sto guardando la finestra. La sto *controllando*, tesoro.')) : G('zaira', 21, 11, 'left', zVia, quante(0) >= 3)];
  if (V()) L.push(G('latta', 23.8, 5.8, 'down', T('laPa', R.lattaN))); else L.push(G('latta', 25, 5.2, 'down', C => D(C, `| ${R.GIA.finestra()}`), 0, { pose: 'spento' }));
  if (a === 1) L.push(G('dragan', 10.4, 7.6, 'down', dVia, quante(1) >= 2)); if (a) L.push(G('bice', 12.2, 7.6, 'down', turns('biPa', ...R.biceN)), G('nives', 8.4, 12, 'left', turns('niPa', ...R.nivesN)));
  if (a === 4) L.push(G('doraUf', 17.6, 6.2, 'down', turns('duPa', ...R.doraUfN)), G('vecUf', 19.4, 11.2, 'left', turns('vuPa', ...R.vecUfN), 0, SED), G(...capo(21.6, 6.2, 'down').slice(0, 4), turns('cuPa', ...R.capoN())));
  if (a >= 2) L.push(G('genoLt', 12.6, 12.4, 'right', a === 2 ? gVia : turns('gePa', 'genoLt n| Il piatto te lo tengo in caldo. È la mia specialità.'), a === 2), G('dragan', 14, 7.6, 'down', turns('drPa', 'dragan n| Il remo? Non c\'entro. Non *ancora*.')), G('sinPa', 19.4, 6.6, 'left', turns('siPa', ...R.sinN))); return L;
};
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? atto() >= 2 ? NOTTE : null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && m === LO && !muto && !F('finita')) {
    veste(W); for (const k in COSE56) { const p = W.stage.prop(k), a = COSE56[k].a; if (!p || a > atto()) continue; p.act = { l: COSE56[k].l, run: visto(k) || a < atto() ? C => D(C, `| ${R.GIA[k]()}`) : guarda(k) }; p.segno = !visto(k) && a === atto(); }
    const usa = (id, l, run) => { const p = W.stage.prop(id); if (p) { p.act = { l, run }; p.segno = true; } };
    if (atto() === 3) usa('porta', 'Aspetta', oVia); if (atto() === 4) usa('tavolo', 'Siediti', cVia);
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
STORY.spai5 = async W => { S.roster = {}; addMember('teoPa', LV); Object.assign(S.roster.teoPa, { wl: 7, arm: 'frac' }); S.party = ['teoPa']; S.eroe = 'teoPa'; healAll(); W.enter(LO, 14.6, 12, 'up', true); return W.run(inizio); };
