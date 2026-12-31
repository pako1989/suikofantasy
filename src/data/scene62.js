// La traduttrice: dove e quando succedono le scene di story62.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene60.js';
import { palco } from './scene3.js';
import './looks62.js';
import './chars62.js';
import './maps62.js';
import * as R from './story62.js';
const { PALCHI62, NOMI62, OBIETTIVI62, COSE62, GENTE62, attoTr, vistoTr } = R;
Object.assign(STORY.names, NOMI62);
const qui = () => S.storia === 'traduttrice';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'down', ...o }), siede = Z => { Z.W.hero.pose = 'sit'; };
const TAV = [['belcastroTr', 9.2, 9.2, 'right', { pose: 'sit' }], ['ragnaTr', 14.8, 9.2, 'left', { pose: 'sit' }], ['timoTr', 15.4, 11.4, 'left'], ['ghitaTr', 8.4, 11.6, 'right'], ['ormTr', 17.4, 9.8, 'left']], tavolo = map => pal({ map, x: 12, y: 7, cam: [12, 8.6], cast: TAV }), DUE = [['timoTr', 15, 11, 'left'], ['ghitaTr', 9, 11.4, 'right'], ['ormTr', 17, 13, 'left']];
Object.assign(PALCHI62, {
  arrivo: pal({ map: 'doganaTr', x: 11, y: 11.8, dir: 'up', cam: [11.8, 9.8], cast: [['belcastroTr', 9.4, 10.8, 'right'], ['ragnaTr', 14.2, 11, 'left'], ['ormTr', 17, 9, 'left'], ['ghitaTr', 6.4, 12, 'right']] }),
  tavolo: tavolo('doganaTr'), tavolo2: tavolo('doganaBTr'), tavolo3: tavolo('doganaCTr'),
  stanza: pal({ map: 'stanzaTr', x: 5.2, y: 6.8, cam: [7, 6.4], prima: siede }),
  stalla: pal({ map: 'granaioTr', x: 6.4, y: 8.4, dir: 'right', cam: [7.6, 7.6], cast: [['timoTr', 10.2, 8, 'left', { pose: 'sit' }], ['mulaPo', 4, 9.6, 'right', { cre: 'mulaPo', id: 'mulaTr', solid: 0 }]] }),
  notte: pal({ map: 'cannoniTr', x: 12, y: 12, dir: 'up', cam: [14.6, 10.6], cast: [['timoTr', 17.6, 12, 'up'], ['ghitaTr', 10, 13.6, 'up'], ['ormTr', 19.6, 13.4, 'up']] }),
  scuola: pal({ map: 'scuolaTr', x: 12, y: 6.8, cam: [12, 9.4], cast: DUE }),
  cortile: pal({ map: 'cortileTr', x: 13.4, y: 10.4, cam: [14.4, 11], cast: [['ghitaTr', 11.6, 12.6, 'up'], ['ormTr', 17.4, 12.6, 'up'], ['timoTr', 16.6, 9.8, 'left']] }),
  primavera: pal({ map: 'scuolaTr', x: 10, y: 11, dir: 'right', cam: [12, 9.6], cast: [['timoTr', 14.4, 11, 'left']] }),
  prato: pal({ map: 'pratoTr', x: 11, y: 9.6, dir: 'right', cam: [13.4, 9.4], cast: [['ghitaTr', 14.4, 8, 'right'], ['ormTr', 17, 8.8, 'left'], ['timoTr', 13.6, 10.8, 'left']] }),
});
const DOVE = [['doganaTr', 10, 12, 'up'], ['doganaSTr', 10, 11.4, 'right'], ['doganaBTr', 16, 6.8, 'right'], ['cortileNTr', 8, 10.4, 'right'], ['doganaCTr', 16, 6.8, 'right']];
const MOSSA = [['tavolo', 'Siediti', 'Sedersi al tavolo?'], ['camera', 'Entra', 'Andare a dormire?'], ['tavolo', 'Siediti', 'Sedersi al tavolo?'], ['stalla', 'Entra'], ['tavolo', 'Siediti', 'Sedersi al tavolo? Oggi si firma.']];
const scena = run => async C => {
  const n = attoTr(); C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (run !== R.apertura) S.flags.attoTr = n + 1; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoTr()]); S.obj = OBIETTIVI62[attoTr()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = [...R.passi, R.ultima].map(scena), cosa = (n, k) => { const c = COSE62[n][k]; return typeof c === 'function' ? c() : c; };
const mancano = n => Object.keys(COSE62[n]).filter(k => !vistoTr(k)).length;
const parte = async C => { const n = attoTr(), m = mancano(n), q = MOSSA[n][2]; if (!q || await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, cosa(attoTr(), k)[1]); (S.flags.visTr ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE62[n][k][vistoTr(v) ? 'b' : 'a']; await D(C, typeof q === 'function' ? q() : q); (S.flags.visTr ||= {})[v] = 1; };
const POSTI = [{ celsoTr: [9.6, 5.4, 'down'], ghitaTr: [5, 10.4, 'right'], timoTr: [18.6, 9.6, 'left'] }, { celsoTr: [9.6, 5.4, 'down'], belcastroTr: [5.6, 7.4, 'right'], timoTr: [18.6, 9.6, 'left'] }, { ragnaTr: [19, 6.4, 'left'], celsoTr: [9.6, 5.4, 'down'], ghitaTr: [10, 13.4, 'right'] }, { ormTr: [16.4, 10.4, 'left'] }, { celsoTr: [9.6, 5.4, 'down'], ormTr: [17.4, 12, 'left'], timoTr: [18.6, 6.8, 'left'] }];
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || m !== DOVE[attoTr()][0] ? [] : Object.keys(GENTE62[attoTr()]).map(k => { const [x, y, dir] = POSTI[attoTr()][k]; return { look: k, x, y, dir, talk: parla(attoTr(), k) }; });
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita && m === DOVE[attoTr()][0]) { const n = attoTr(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI62[n]; for (const k in COSE62[n]) P(k, 'Guarda', guarda(k)); P(MOSSA[n][0], MOSSA[n][1], parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.traduttrice = async W => { addMember('vandaTr', 5); S.party = ['vandaTr']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
