// Dove finiscono i passi: dove e quando succedono le scene di story42.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene41.js';
import { palco } from './scene3.js';
import './looks42.js';
import './chars42.js';
import '../coreo42.js';
import './maps42.js';
import * as R from './story42.js';
const { PALCHI42, NOMI42, OBIETTIVI42, COSE42, GENTE42, tappaRn, vistoRn } = R;
Object.assign(STORY.names, NOMI42);
const qui = () => S.storia === 'orme';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
const FILA = [['teclaRn', 16.4, 11.4, 'left'], ['meoRn', 17, 13, 'left'], ['oddoRn', 15.4, 13.2, 'left']];
Object.assign(PALCHI42, {
  risveglio: pal({ map: 'selvaRn', x: 10.6, y: 9.6, dir: 'left', cam: [11.4, 9.4], cast: [], prima: Z => Z.pose('runaRn', 'sit') }),
  radura: pal({ map: 'raduraRn', x: 12.6, y: 11.4, dir: 'left', cam: [13, 11], cast: [] }),
  incontro: pal({ map: 'raduraRn', x: 12, y: 11, dir: 'right', cam: [13.8, 11], cast: [['oddoRn', 15, 10.6, 'left'], ['teclaRn', 16.4, 12.2, 'left'], ['meoRn', 16.8, 10, 'left'], ['briciolaRn', 15.2, 13, 'left', { id: 'briciola' }]] }),
  casa: pal({ map: 'casaRn', x: 9.4, y: 6.6, dir: 'down', cam: [10, 8], cast: [['zitaRn', 11.8, 6.4, 'left']] }),
  tana: pal({ map: 'tanaRn', x: 11, y: 12.6, dir: 'up', cam: [14, 11], cast: [['grigioRn', 14.6, 10.6, 'right']] }),
  dentro: pal({ map: 'dentroRn', x: 6.4, y: 8, dir: 'right', cam: [8, 7.4], cast: [['isaRn', 8.4, 7.9, 'left', { pose: 'sit' }], ['grigioRn', 10.4, 9.4, 'left']], prima: Z => Z.pose('runaRn', 'sit') }),
  torce: pal({ map: 'tanaRn', x: 12.2, y: 11.3, dir: 'right', cam: [14, 11.6], cast: [['grigioRn', 14, 11, 'right'], ['isaRn', 13.2, 12.2, 'right'], ...FILA] }),
  fine: pal({ map: 'tanaRn', x: 12.2, y: 11.3, dir: 'right', cam: [14, 11.6], cast: [['grigioRn', 14, 11, 'right'], ['isaRn', 13.2, 12.2, 'right'], ...FILA] }),
  rocca: pal({ map: 'portaRn', x: 9.8, y: 10, dir: 'right', cam: [12, 9.6], cast: [['isaRn', 12, 9.8, 'down'], ['bimba', 13.4, 9.8, 'left'], ['grigioRn', 11, 11.4, 'right']], prima: Z => { if (R.versoRn() === 1) { Z.remove('bimba'); Z.spawn('oddoRn', 13.8, 11.6, 'left'); } } }),
  sotto: pal({ map: 'sottoRn', env: 'mattina', x: 14, y: 16, dir: 'right', cam: [16.6, 15.6], cast: [['isaRn', 18.4, 16.4, 'left'], ['teclaRn', 19.2, 15, 'left'], ['zitaRn', 15.4, 17.6, 'up'], ['meoRn', 19, 17.8, 'left'], ['oddoRn', 14.4, 14.2, 'right']] }),
  selva: pal({ map: 'selvaRn', env: 'neveT', x: 10.6, y: 9.6, dir: 'left', cam: [11.4, 9.4], cast: [['grigioRn', 12.2, 10.4, 'left']], prima: Z => Z.pose('runaRn', 'sit') }),
});
const LIBERO = [['selvaRn', 12.4, 12, 'up'], ['sottoRn', 17, 17, 'up'], ['notteRn', 13, 12, 'up']];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { if (k === 'orsoRn') { addMember('grigioRn', 9); S.party = ['runaRn', 'grigioRn']; healAll(); } const r = await C.battle(k, o); healAll(); S.party = ['runaRn']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...LIBERO[tappaRn()]); S.obj = OBIETTIVI42[tappaRn()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = [0, 1].map(n => scena(R.passi[n], () => { S.flags.tappaRn = n + 1; })), ultimo = scena(R.passi[2]); // l'ultima va dritta fino in fondo: non si salva a metà
const quante = () => Object.keys(COSE42[tappaRn()]).filter(vistoRn).length;
const parti = async C => { const n = quante(), q = ['Seguire la fila di zampe?', 'Seguire lo stivale?', 'Entrare nel bosco?'][tappaRn()]; if (await C.choose(n < 3 ? `${q} ${['Non hai ancora guardato niente: non sai com\'è fatta.', 'C\'è ancora parecchio da leggere.', 'C\'è ancora qualcosa da leggere.'][n]}` : q, ['Sì', 'Non ancora']) === 0) return (tappaRn() === 2 ? ultimo : PASSI[tappaRn()])(C); };
const guarda = k => async C => { await D(C, COSE42[tappaRn()][k][1]); (S.flags.vistiRn ||= {})[k] = 1; };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => qui() ? muto || m !== 'sottoRn' ? [] : [{ look: 'teclaRn', x: 20.6, y: 13, dir: 'down', talk: GENTE42.teclaRn }, { look: 'meoRn', x: 12, y: 15.6, dir: 'right', talk: GENTE42.meoRn }] : una.npcs(m);
STORY.music = m => qui() ? ({ selvaRn: 'triste', sottoRn: 'cella', notteRn: 'sogno' })[m] || 'ninna' : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && m === LIBERO[tappaRn()][0]) {
    const P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI42[tappaRn()];
    for (const k in COSE42[tappaRn()]) P(k, 'Guarda', guarda(k)); P('pistaRn', 'Segui', parti);
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.orme = async W => { addMember('runaRn', 8); S.party = ['runaRn']; healAll(); W.enter(...LIBERO[0], true); return W.run(apri); };
