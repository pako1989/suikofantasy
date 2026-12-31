// A orecchio: dove e quando succedono le scene di story60.js, e che cosa si sente in ogni posto. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene59.js';
import { palco } from './scene3.js';
import { ascolto } from '../orecchi.js';
import './looks60.js';
import './chars60.js';
import './maps60.js';
import * as R from './story60.js';
const { PALCHI60, NOMI60, OBIETTIVI60, COSE60, GENTE60, attoAo, vistoAo } = R;
Object.assign(STORY.names, NOMI60);
const qui = () => S.storia === 'orecchio';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o }), SED = { pose: 'sit' }, siede = Z => { Z.W.hero.pose = 'sit'; }, A = 'adeleAo';
Object.assign(PALCHI60, {
  risveglio: pal({ map: 'casaAo', x: 4.2, y: 6.6, dir: 'right', cam: [6.2, 6.6], prima: siede, cast: [[A, 7.4, 6.4, 'left']] }),
  letto: pal({ map: 'casaNAo', x: 4.2, y: 6.6, dir: 'right', cam: [6.4, 6.6], prima: siede, cast: [[A, 6.6, 6.2, 'left']] }),
  porta: pal({ map: 'casaNAo', x: 9, y: 11, dir: 'down', cam: [9, 9.8] }),
  mattina: pal({ map: 'casaAo', x: 6.6, y: 10.6, dir: 'right', cam: [9, 9.4], cast: [[A, 11.6, 10.4, 'left']] }),
  visita: pal({ map: 'corteAo', x: 6.4, y: 10.2, dir: 'right', cam: [7.8, 9.6], cast: [['anselmoAo', 9.6, 11, 'left'], [A, 5, 12, 'right']] }),
  cancello: pal({ map: 'corteNAo', x: 9.6, y: 10.4, dir: 'right', cam: [10.4, 9.8], prima: Z => { Z.prop('tazzaAo', 10.4, 8.8); } }),
  cena: pal({ map: 'casaNAo', x: 7, y: 9, dir: 'right', cam: [9, 8.4], cast: [[A, 11, 9, 'left']] }),
  fontana: pal({ map: 'piazzaNAo', x: 17, y: 12, dir: 'right', cam: [18.4, 11.2], cast: [[A, 21.4, 12.6, 'right']] }),
  mezzo: pal({ map: 'ponteAo', x: 27.4, y: 10.6, dir: 'right', cam: [28.6, 10.2], cast: [[A, 24.2, 10.8, 'right']] }),
  elia: pal({ map: 'ponteAo', x: 34.2, y: 12.4, dir: 'up', cam: [34, 11.8], cast: [[A, 32, 12.6, 'right']] }),
  attesa: pal({ map: 'casaFAo', x: 9, y: 11, dir: 'down', cam: [9, 9.8], cast: [[A, 9, 12.4, 'up', { nofoot: 1, solid: 0 }]] }),
  luce: pal({ map: 'paeseLAo', x: 6.4, y: 10.4, dir: 'right', cam: [7.4, 9.8], cast: [[A, 28, 11, 'left']] }),
  dopo: pal({ map: 'casaFAo', x: 7, y: 9, dir: 'right', cam: [9, 8.4], cast: [[A, 11, 9, 'left']] }),
  dopoPonte: pal({ map: 'paeseLAo', x: 34.4, y: 10, dir: 'left', cam: [32.4, 10], cast: [[A, 30, 10.4, 'right']] }),
  vecchia: pal({ map: 'ponteluce', x: 36, y: 25, soli: 1, env: 'giorno', cam: [38, 22.4], cast: [['celeste', 38.9, 23.2, 'left', SED]] }),
});
// Che cosa si sente, mappa per mappa. «libero» tace durante le scene
const CASA = [{ x: 14.4, y: 3.8, ogni: 1, r: 1.8, sfx: 'passo' }, { x: 9, y: 4.6, ogni: 1.3, r: 2.4 }], ACQUA = [5, 8, 12, 15].map(y => ({ x: 28, y, ogni: 2.6, r: 2.6, col: 'blu' })), FONTANA = { x: 18.4, y: 10.6, ogni: .8, r: 2.7, col: 'blu' }, bussa = (x, y) => ({ x, y, ogni: 6, dopo: 1.5, r: 5, ms: 1900, sfx: 'knock', libero: 1 }), VOCE = id => ({ id, ogni: 1.7, r: 1.8, libero: 1 });
const POLLI = [{ x: 4.6, y: 11.8, ogni: 2.3, r: 1.7 }, { x: 4, y: 14.8, ogni: 3.1, r: 1.7 }, { x: 6.4, y: 13.4, ogni: 1.9, r: 2.2 }];
const SUONI = {
  casaAo: [...CASA, VOCE(A)], casaNAo: [CASA[0], bussa(9, 12)], casaFAo: [...CASA, VOCE(A)],
  corteAo: [...POLLI, VOCE(A), VOCE('gualtieroAo'), { x: 11, y: 10, ogni: 2.8, r: 1.8 }], corteNAo: [{ x: 7, y: 5.6, ogni: 3.4, r: 2 }, bussa(11, 10)],
  piazzaAo: [FONTANA, POLLI[0], { x: 23.4, y: 12, ogni: 1.5, r: 1.9 }, { x: 11, y: 9, ogni: 2.8, r: 1.8 }, ...['nevioAo', 'anselmoAo', 'gualtieroAo'].map(VOCE), ...ACQUA], piazzaNAo: [{ ...FONTANA, ogni: 1.4, r: 2 }, bussa(17.4, 11.2), ...ACQUA],
  ponteAo: [{ ...FONTANA, ogni: 1.4, r: 2 }, bussa(28, 9), ...ACQUA],
};
const DOVE = [['casaAo', 5, 8.4, 'right'], ['casaNAo', 5, 7.4, 'right'], ['corteAo', 6.4, 10, 'down'], ['corteNAo', 6.4, 10, 'right'], ['piazzaAo', 13, 10.6, 'right'], ['piazzaNAo', 6.4, 10, 'right'], ['ponteAo', 20.4, 12, 'right'], ['casaFAo', 6, 10.6, 'up']];
const MOSSA = [['letto60', 'Letto', 'Tornare a letto?'], ['porta60', 'Apri'], ['casa60', 'Rientra', 'Rientrare in casa?'], ['cancello60', 'Tocca'], ['cancello60', 'Rientra', 'Tornare a casa?'], ['fontana', 'Tocca'], ['chiodo60', 'Tocca'], ['porta60', 'Siediti', 'Sedersi vicino alla porta e aspettare?']];
const scena = run => async C => {
  const n = attoAo(); C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (run !== R.apertura) S.flags.attoAo = n + 1; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoAo()]); S.obj = OBIETTIVI60[attoAo()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = [...R.passi, R.ultima].map(scena);
const mancano = n => Object.keys(COSE60[n] || {}).filter(k => !vistoAo(k)).length;
const parte = async C => { const n = attoAo(), m = mancano(n), q = MOSSA[n][2]; if (!q || await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da ascoltare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE60[attoAo()][k][1]); (S.flags.visAo ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE60[n][k][vistoAo(v) ? 'b' : 'a']; await D(C, q); (S.flags.visAo ||= {})[v] = 1; };
const POSTI = [{ adeleAo: [13.6, 8.6, 'left'] }, {}, { adeleAo: [9, 13.4, 'left'], gualtieroAo: [4, 9.8, 'right'] }, {}, { nevioAo: [23.4, 10.6, 'left'], anselmoAo: [15.4, 12.4, 'right'], gualtieroAo: [21.6, 13, 'right'] }, {}, {}, { adeleAo: [12.4, 9.6, 'left'] }];
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || m !== DOVE[attoAo()][0] ? [] : Object.keys(GENTE60[attoAo()]).map(k => { const [x, y, dir] = POSTI[attoAo()][k]; return { look: k, x, y, dir, talk: parla(attoAo(), k) }; });
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui()) ascolto(W, qui, id => SUONI[id] || []);
  if (qui() && !muto && !S.flags.finita && m === DOVE[attoAo()][0]) { const n = attoAo(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI60[n]; for (const k in COSE60[n]) P(k, 'Ascolta', guarda(k)); P(MOSSA[n][0], MOSSA[n][1], parte); if (n === 3) P('cancello61', 'Tocca', parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.orecchio = async W => { addMember('celesteAo', 5); S.party = ['celesteAo']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
