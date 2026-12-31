// Cose spaiate, capitolo 4: dove e quando succedono le scene di story55.js, dietro la porta azzurra. ATTENZIONE: viene dopo «Il mondo dopo».
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, turns } from './story.js';
import './scene54.js';
import { palco } from './scene3.js';
import './looks55.js';
import './chars55.js';
import '../coreo55.js';
import './maps55.js';
import * as R from './story55.js';
const { PALCHI55, NOMI55, COSE55, atto, visto, quante, meta } = R;
Object.defineProperties(STORY.names, Object.getOwnPropertyDescriptors(NOMI55)); // chi sta allo sportello cambia nome a metà storia
const qui = () => S.storia === 'spai4', V = () => S.flags.mondo === 'venti', LV = 27, SA = 'salaUf', RE = 'retroUf', DI = 'discaLt', SED = { pose: 'sit' };
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; veste(Z.W); o.prima?.(Z); } })(C);
// Che cosa cambia nelle stanze: un guanto in meno, un filo strappato al posto della lampada, e un braccio su una sedia
const spegni = W => { const p = W.stage.prop('lampada'); if (p) p.k = 'filoUf'; };
const veste = W => { if (W.map === SA && atto()) { const p = W.stage.prop('guanti'); if (p) p.k = 'guanto1Uf'; spegni(W); } if (W.map === RE && !V() && !W.stage.prop('braccio')) W.stage.addProp('braccioUf', 12, 6.4, { id: 'braccio' }); };
const capo = (x, y, d, q) => [V() ? 'lattaUf' : 'teoUf', x, y, d, q], sera = Z => { Z.pose('latta', 'spento'); }, ombrello = Z => { sera(Z); Z.W.stage.addProp('paloLt', 11, 11.6, { id: 'palo' }); };
Object.assign(PALCHI55, {
  entrata: pal({ map: SA, x: 5.8, y: 9, dir: 'right', cam: [7.4, 7.6], cast: [['doraUf', 9, 6.6, 'left']] }),
  sala: pal({ map: SA, x: 13.6, y: 7.8, dir: 'left', cam: [12, 7.6], cast: [['doraUf', 11.2, 6.4, 'down']] }),
  seraUno: pal({ map: DI, env: 'notte', x: 17, y: 13, dir: 'left', cam: [14.6, 11.2], cast: [['latta', 13, 11.8, 'down'], ['teo', 14.6, 11.8, 'left']], prima: sera }),
  seraDue: pal({ map: DI, env: 'pioggiaLt', x: 17, y: 13, dir: 'left', cam: [14.6, 11.2], cast: [['latta', 13, 11.8, 'down'], ['teo', 14.4, 11.8, 'left', SED]], prima: ombrello }),
  seraDueB: pal({ map: DI, env: 'pioggiaLt', x: 16.6, y: 13, dir: 'left', cam: [14.8, 11.4], cast: [['latta', 13, 11.8, 'down'], ['teo', 14.4, 11.8, 'left', SED], ['doraUf', 17.8, 12.2, 'left']], prima: ombrello }),
  fiume: pal({ map: 'fiumeUf', x: 20, y: 14, soli: 1, cam: [13, 8.4], cast: [['livioUf', 12.6, 11.4, 'up'], ['altroUf', 13.4, 6, 'down']] }),
  furto: pal({ map: SA, x: 11.6, y: 8.6, dir: 'right', cam: [12.6, 7.2], cast: [['doraUf', 9.8, 6.6, 'right'], ['voceCs', 14.8, 6, 'left']], prima: Z => Z.swap('guanti', 'guanto1Uf') }),
  dore: pal({ map: SA, x: 12.4, y: 9, dir: 'up', cam: [12.8, 7.2], cast: [['doraUf', 11, 6.8, 'right'], ['vecUf', 14.6, 6.2, 'left']], prima: Z => Z.swap('guanti', 'guanto1Uf') }),
  dopo: pal({ map: SA, x: 12.6, y: 9, dir: 'right', cam: [12.8, 7.6], cast: [['doraUf', 10.6, 6.8, 'right'], ['vecUf', 14.8, 7.6, 'left', SED]], prima: Z => { spegni(Z.W); Z.swap('guanti', 'guanto1Uf'); Z.prop('pilaUf', 9.4, 9.8); } }),
  zero: pal({ map: SA, x: 15.6, y: 11.2, dir: 'right', cam: [15.8, 9.8], cast: [['rossoUf', 17.8, 11.6, 'left', { a: .55, pose: 'sit' }], ['doraUf', 13.8, 10.2, 'right'], ['vecUf', 16.4, 8.9, 'down']], prima: Z => spegni(Z.W) }),
  retro0: pal({ map: RE, x: 8, y: 8.2, dir: 'up', cam: [8.4, 7], cast: () => [capo(6.2, 6.4, 'right'), ['doraUf', 10, 8, 'left']] }),
  retro: pal({ map: RE, x: 8, y: 8.2, dir: 'up', cam: [8.4, 7.4], cast: () => [capo(6.2, 6.4, 'right'), ['doraUf', 10, 8, 'left'], ['vecUf', 9, 10.2, 'up']] }),
  retroV: pal({ map: RE, x: 8, y: 8.2, dir: 'up', cam: [8.4, 7.4], cast: () => [capo(6.2, 6.4, 'right'), ['doraUf', 10.6, 7.2, 'right'], ['vecUf', 11.6, 8.4, 'left']] }),
  cena: pal({ map: SA, x: 8.4, y: 10, dir: 'right', cam: [11, 8.8], cast: () => [['doraUf', 10, 8.2, 'down'], capo(12.2, 8.2, 'down'), ['vecUf', 13.6, 10, 'left']], prima: Z => { spegni(Z.W); Z.prop('cenaUf', 11, 10); if (!V()) Z.prop('braccioUf', 14, 8.6); } }),
  racconto: pal({ map: RE, x: 8.4, y: 7.6, dir: 'down', cam: [8.4, 7.8], cast: () => [capo(6, 7.4, 'right'), ['doraUf', 10.8, 8, 'left'], ['vecUf', 9.4, 9.8, 'up', SED]], prima: Z => { Z.W.hero.pose = 'sit'; } }),
  porta: pal({ map: SA, x: 3.8, y: 8.8, dir: 'right', cam: [5.2, 7.6], cast: [['doraUf', 6, 8.8, 'left']] }),
  neve: pal({ map: 'treNs', env: 'brinaS', x: 19.4, y: 17, dir: 'down', cam: [20, 15.4] }),
});
const casa = () => [SA, 12, 9, 'up'];
// Negli scontri combatte anche chi lavora allo sportello; poi si torna da soli
const scena = (run, dopo = casa) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { addMember('doraUf', LV); S.roster.doraUf.wl = 7; S.party = ['vera', 'doraUf']; healAll(); const r = await C.battle(k, o); healAll(); S.party = ['vera']; delete S.roster.doraUf; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  await C.fade(1, 400); C.goto(...dopo()); S.obj = meta(); C.save(); C.end(); await C.fade(0, 500);
};
const inizio = scena(R.inizio), dieci = scena(R.dieci), zero = scena(R.zero), guanto = scena(R.guanto), retro = scena(R.retro);
const guarda = k => async C => { const t = COSE55[k].t; await D(C, typeof t === 'function' ? t() : t); (S.flags.visUf ||= {})[k] = 1; S.obj = meta(); C.save(); C.W.sync(); };
const sportello = async C => F('rivaUf') ? await R.fuochino(C) === 'guanto' ? guanto(C) : undefined : await R.prossimo(C) === 'dieci' ? dieci(C) : undefined, bussa = async C => await R.grata(C) === 'retro' ? retro(C) : undefined;
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const G = (look, x, y, dir, talk, segno, o) => ({ look, x, y, dir, talk, segno, ...o });
STORY.npcs = m => !qui() ? una.npcs(m) : muto || F('finita') || m !== SA ? [] : atto() === 0 ? [G('doraUf', 11.2, 6.4, 'down', sportello, quante(0) >= 3)]
  : [G('doraUf', 9, 7.4, 'right', turns('dorUf', ...R.doraN)), G('vecUf', 15, 8.2, 'left', turns('vecUfN', ...R.vecN)), ...(F('rossoVistoUf') ? [] : [G('rossoUf', 17.8, 11.6, 'left', zero, 1, { a: .55, pose: 'sit' })])];
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && m === SA) {
    veste(W); if (!muto && !F('finita')) {
      const P = (id, l, run, segno) => { const p = W.stage.prop(id); if (p) { p.act = { l, run }; p.segno = segno; } };
      for (const k in COSE55) if (COSE55[k].a <= atto()) P(k, COSE55[k].l, visto(k) || COSE55[k].a < atto() ? C => D(C, `| ${R.GIA[k]()}`) : guarda(k), !visto(k) && COSE55[k].a === atto());
      if (atto()) P('grata', 'Bussa', bussa, F('rossoVistoUf') && visto('non')); P('numeri', 'Guarda', C => D(C, '| La macchinetta dei numeri. Ne ha ancora fino al quaranta, e poi ricomincia.')); P('porta', 'Guarda', C => D(C, `| La porta azzurra, vista da dietro. C'è scritto «Tirare». Dall'altra parte c'era scritto «Spingere».`));
    }
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
STORY.spai4 = async W => { S.roster = {}; addMember('vera', LV); Object.assign(S.roster.vera, { wl: 7, arm: 'frac' }); S.party = ['vera']; S.eroe = 'vera'; healAll(); W.enter(SA, 5.8, 9, 'right', true); return W.run(inizio); };
