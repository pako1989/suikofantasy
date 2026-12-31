// Cose spaiate, capitolo 3: dove e quando succedono le scene di story54.js, dal Mercato delle Nuvole a Treluci. ATTENZIONE: viene dopo «Il mondo dopo».
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, turns } from './story.js';
import './scene53.js';
import { palco } from './scene3.js';
import './looks54.js';
import './chars54.js';
import '../coreo54.js';
import './maps54.js';
import * as R from './story54.js';
const { PALCHI54, NOMI54, COSE54, atto, visto, quante, tutto, meta } = R;
Object.assign(STORY.names, NOMI54);
const qui = () => S.storia === 'spai3', LV = 26, N = 'naveNs', ME = 'mercatoNs', PI = 'piniNs', OS = 'osteriaNs', TR = 'treNs', CA = 'cantinaNs';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C);
const SED = { pose: 'sit' }, spenti = Z => { for (const k of ['lume1', 'lume2', 'lume3']) Z.swap(k, 'lumeD0'); }, barca = Z => { Z.prop('barcaNs', 24, 14.2); Z.prop('tavolo', 20.2, 18.4); };
const CIURMA = [['bice', 20.8, 16.8, 'left'], ['tarcisio', 21.8, 18.6, 'left'], ['nanni', 23, 16.8, 'left'], ['livia', 17.8, 15.4, 'right'], ['marfa', 17.4, 17.4, 'right']];
Object.assign(PALCHI54, {
  nave: pal({ map: N, x: 7, y: 10.4, dir: 'right', cam: [9, 9.6], cast: [['vera', 10, 10.8, 'left']] }),
  nube: pal({ map: N, env: 'relittoD', x: 7, y: 10.4, dir: 'right', cam: [9, 9.6], cast: [['vera', 10, 10.8, 'left']] }),
  dogana: pal({ map: N, x: 8, y: 10.6, dir: 'right', cam: [9.8, 9.8], cast: [['vera', 7, 12, 'right'], ['greta', 10.8, 9.6, 'left'], ['sassi', 11.6, 11.4, 'left'], ['dogK', 12.6, 8.4, 'left'], ['dogV', 12.8, 12.6, 'left']] }),
  mercato: pal({ map: ME, x: 13.6, y: 14.4, dir: 'right', cam: [14.8, 13.6], cast: [['vera', 12.4, 15, 'right'], ['zefira', 17, 13.8, 'left']] }),
  pini: pal({ map: PI, x: 13, y: 13.4, dir: 'up', cam: [14, 11.6], cast: [['vera', 15.4, 13.2, 'left']] }),
  osteria: pal({ map: OS, x: 12, y: 12.4, dir: 'right', cam: [12.4, 10.6], cast: [['carmela', 13.8, 11.8, 'left'], ['vera', 10, 12, 'right']] }),
  arrivo: pal({ map: TR, x: 15.4, y: 17.6, dir: 'right', cam: [17, 16.6], cast: [['vera', 14.6, 18.8, 'right'], ['marfa', 18, 17.4, 'left']] }),
  panca: pal({ map: TR, x: 22, y: 20.7, dir: 'down', cam: [22.6, 19.2], cast: [['marfa', 23.4, 20.8, 'down', SED]], prima: Z => { Z.W.hero.pose = 'sit'; } }),
  leva: pal({ map: N, env: 'brinaS', x: 6.2, y: 11.8, dir: 'left', cam: [6.6, 10.8], cast: [['vera', 7.8, 10.8, 'left']], prima: Z => { if (F('assiNs')) Z.swap('leva', 'levaNs'); } }),
  notte: pal({ map: TR, env: 'treluciD', x: 19.8, y: 15.4, dir: 'up', cam: [20.8, 14], cast: [['vera', 18.6, 16.4, 'up'], ['livia', 22, 15.8, 'up'], ['marfa', 23, 14.8, 'left']] }),
  tavola0: pal({ map: TR, env: 'treluciD', x: 21, y: 25, soli: 1, cam: [20, 16.6], cast: [...CIURMA, ['vera', 18.4, 18.9, 'right']], prima: Z => { barca(Z); Z.prop('cappelloNs', 19.2, 16.6); } }),
  ancora0: pal({ map: OS, x: 11, y: 7, soli: 1, cam: [12.6, 10.4], cast: [['scapNs', 12, 13.2, 'up', { id: 'dragan' }], ['bice', 14, 11.4, 'left'], ['carmela', 9.4, 11.8, 'right'], ['gegio', 8.4, 10.6, 'right'], ['tarcisio', 14.6, 7.6, 'down'], ['nanni', 17.6, 8, 'left'], ['livia', 9.6, 7.4, 'down']] }),
  tavola: pal({ map: TR, env: 'treluciD', x: 19.1, y: 16.5, dir: 'right', cam: [20, 16.4], cast: [...CIURMA, ['gegio', 21.8, 15.6, 'left'], ['vera', 18.4, 18.9, 'right']], prima: barca }),
  alba: pal({ map: TR, env: 'mattina', x: 21, y: 25, soli: 1, cam: [21.4, 15], cast: () => [['vera', 21.6, 14.8, 'right'], ...(S.flags.finaleNs ? [['dragan', 19.6, 17.2, 'right', SED], ['bice', 20.9, 17.4, 'left', SED], ['gegio', 18.9, 18.5, 'right', SED], ['tarcisio', 22, 18.5, 'left', SED]] : [])], prima: Z => { for (const [x, y] of [[20.6, 13.8], [22.4, 13.6], [23.2, 14.6]]) Z.prop('agoterraNs', x, y, { nofoot: 1 }); } }),
});
const casa = () => [[ME, 13, 14.8, 'right'], [PI, 14, 14, 'up'], [OS, 12.6, 12.4, 'up'], [TR, 19.4, 18, 'up']][atto()];
// Durante l'ultimo scontro combatte anche Livia; poi si torna in due
const scena = (run, dopo = casa) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { if (k === 'rosaNs') { addMember('livia', LV); S.roster.livia.wl = 7; S.party = ['dragan', 'vera', 'livia']; } healAll(); const r = await C.battle(k, o); healAll(); S.party = ['dragan', 'vera']; delete S.roster.livia; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  await C.fade(1, 400); C.goto(...dopo()); S.obj = meta(); C.save(); C.end(); await C.fade(0, 500);
};
const AVANTI = [scena(R.versoPini), scena(R.versoAncora), scena(R.nube)], inizio = scena(R.inizio), notte = scena(R.notte, () => [TR, 19.8, 15.4, 'up']), scelta = scena(R.scelta);
// Dopo lo scontro è notte: restano da riaccendere i tre lumi, e solo quelli
const buio = () => F('rosaFattaNs'), accendi = k => async C => { if (await R.lume(k)(C)) return scelta(C); S.obj = meta(); C.save(); C.W.sync(); };
const guarda = k => async C => {
  await D(C, COSE54[k].t); (S.flags.visNs ||= {})[k] = 1; const a = atto(); if (a < 3 && quante(a) === 3) return AVANTI[a](C); S.obj = meta(); C.save(); C.W.sync();
};
const marfa = async C => tutto() ? (await C.choose('Fra un\'ora è buio. La panca, la nave, la cantina: hai già guardato tutto.', ['Aspettare la notte', 'Non ancora']) ? undefined : notte(C)) : turns('marfaNs', ...R.marfaN)(C);
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const G = (look, x, y, dir, talk, segno, o) => ({ look, x, y, dir, talk, segno, ...o });
STORY.npcs = m => !qui() ? una.npcs(m) : muto || F('finita') ? [] : ({
  [ME]: () => [G('zefira', 17.2, 13.8, 'left', turns('zefNs', ...R.zefiraN))],
  [OS]: () => [G('carmela', 13.8, 11.4, 'left', turns('carNs', ...R.carmelaN))],
  [CA]: () => buio() ? [G('bambinaNs', 9.6, 7, 'left', turns('bam2Ns', `bambinaNs n| Quattro fischi. Li ho contati io. Gli altri dicono cinque, ma uno era Pietro che ha il raffreddore.`))] : [],
  [TR]: () => buio() ? [G('marfa', 23, 14.8, 'left', turns('marfa2Ns', ...R.nottiN.marfa)), G('livia', 16.6, 15.4, 'right', turns('livia2Ns', ...R.nottiN.livia))] : [G('marfa', 20.4, 16.4, 'down', marfa, tutto()), G('livia', 16.6, 15.4, 'right', turns('livNs', ...R.liviaN)), G('bambinaNs', 26.2, 20.4, 'left', turns('bamNs', `bambinaNs n| Il drago non mangia nessuno. Sono a pagina quaranta e ci spero ancora.`, `bambinaNs n| Lei è quello dell'occhio? La maestra dice che esistono diciotto versioni. Io voglio la diciannove.`))],
})[m]?.() || [];
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? (m === TR && buio() && !F('finita') ? 'treluciD' : null) : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !F('finita')) {
    const P = (id, l, run, segno) => { const p = W.stage.prop(id); if (p) { p.act = { l, run }; p.segno = segno; } };
    if (m === TR && buio()) { for (const k of R.LUMI54) { const si = S.flags.lumiNs?.[k]; W.stage.swap(k, si ? 'lumeD1' : 'lumeD0'); P(k, si ? 'Guarda' : 'Accendi', si ? C => D(C, '| La fiamma è bassa, e tiene.') : accendi(k), !si); } }
    else if ([ME, PI, OS, TR, CA].includes(m)) for (const k in COSE54) { if (COSE54[k].a !== atto()) continue; const id = k === 'lapide' ? 'lume2' : k; P(id, COSE54[k].l, visto(k) ? C => D(C, `| ${R.GIA[k]}`) : guarda(k), !visto(k)); }
    if (m === TR && !buio()) {
      P('pancaNs', 'Siediti', S.flags.pancaNs ? C => D(C, `| ${F('fermoNs') ? 'La panca è ancora tiepida. Ci si potrebbe fare l\'abitudine.' : 'La panca aspetta. Lei sì che ci sa stare.'}`) : scena(R.panca, () => [TR, 21, 21, 'up']), !S.flags.pancaNs);
      P('naveNsP', 'Sali', S.flags.levaNs ? C => D(C, `| La Malanotte dorme sulla neve. ${F('assiNs') ? 'A poppa c\'è una leva sola, storta, senza niente sopra.' : 'A poppa ci sono tre assi, sei chiodi e un martello.'}`) : scena(R.leva, () => [TR, 8, 20.4, 'right']), !S.flags.levaNs);
    }
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
STORY.spai3 = async W => { S.roster = {}; for (const [k, arm] of [['dragan', 'corazzaV'], ['vera', 'frac']]) { addMember(k, LV); Object.assign(S.roster[k], { wl: 7, arm }); } S.party = ['dragan', 'vera']; S.eroe = 'dragan'; healAll(); W.enter(N, 9, 10.6, 'left', true); return W.run(inizio); };
