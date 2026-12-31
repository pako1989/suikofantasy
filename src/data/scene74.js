// Ferro dolce: dove e quando succedono le scene di story74.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene73.js';
import { palco } from './scene3.js';
import './looks74.js';
import './chars74.js';
import './maps74.js';
import * as R from './story74.js';
const { PALCHI74, NOMI74, OBIETTIVI74, COSE74, GENTE74, attoFd, vistoFd, genteFd } = R;
Object.assign(STORY.names, NOMI74);
const qui = () => S.storia === 'ferro', TUTTI = ['minaFd', 'tobiaFd', 'nilloFd'], SED = { pose: 'sit' }; let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'right', ...o }), FOLLA = [['gualtieroFd', 8.8, 8.6, 'right'], ['adaFd', 9.2, 10.2, 'right'], ['ugoFd', 14.4, 10, 'left'], ['celesteFd', 14.2, 8.4, 'left'], ['nilloFd', 9.2, 6.6, 'right']];
Object.assign(PALCHI74, {
  inizio: pal({ map: 'fucina74Fd', x: 11.6, y: 8.6, cam: [11.6, 7], cast: [['nilloFd', 9.4, 6.4, 'right'], ['gualtieroFd', 13.8, 8.4, 'left']] }),
  banco: pal({ map: 'fucina74Fd', x: 11.6, y: 8.6, cam: [11.6, 7], cast: [['adaFd', 13.6, 8.6, 'left'], ['nilloFd', 9.4, 6.4, 'right']] }),
  tobia: pal({ map: 'fucina74Fd', x: 11.6, y: 9, dir: 'left', cam: [11.4, 8], cast: [['tobiaFd', 9.6, 9.4, 'right'], ['ugoFd', 13.8, 10.4, 'left'], ['nilloFd', 9, 6.6, 'right']] }),
  slitta: pal({ map: 'valicoFd', x: 18.4, y: 13.4, cam: [19, 12], cast: [['quinziaFd', 21, 13.4, 'left'], ['nilloFd', 16.6, 12.8, 'right'], ['tobiaFd', 17, 14.6, 'right'], ['ugoFd', 21.6, 15, 'left']] }),
  stufa: pal({ map: 'piazza74Fd', x: 20, y: 20.2, dir: 'up', cam: [21.6, 18.8], cast: [['quinziaFd', 23.8, 18.8, 'left'], ['garzoneFd', 19, 18, 'right'], ['nilloFd', 21.4, 20.6, 'up'], ['tobiaFd', 18.9, 21.2, 'up'], ['adaFd', 24.2, 20.8, 'left']] }),
  stufaRotta: pal({ map: 'piazzaR74Fd', x: 19.4, y: 19.8, dir: 'right', cam: [20.6, 20], cast: [['quinziaFd', 21.8, 19.8, 'left'], ['nilloFd', 17.8, 20.8, 'right'], ['garzoneFd', 23.6, 20.6, 'left'], ['tobiaFd', 18.4, 18.4, 'right']] }),
  giorni: pal({ map: 'fucina74Fd', x: 11.6, y: 8.6, dir: 'up', cam: [11.6, 7.4], cast: [['nilloFd', 9.4, 6.4, 'right'], ['adaFd', 14.4, 8.4, 'left', SED], ['ugoFd', 13.6, 10.4, 'left'], ['gualtieroFd', 9, 10.2, 'right', SED]] }),
  sera: pal({ map: 'sera74Fd', x: 11.6, y: 8.8, cam: [12.4, 7.6], cast: [['tobiaFd', 14, 9, 'left', SED]] }),
  gelo: pal({ map: 'sera74Fd', x: 11.6, y: 8.8, dir: 'up', cam: [11.6, 7.6], cast: [...FOLLA, ['tobiaFd', 12.8, 11.2, 'up'], ['quinziaFd', 10.8, 11.2, 'up']] }),
  spento: pal({ map: 'buio74Fd', x: 10.4, y: 5.6, dir: 'up', cam: [11.6, 7.4], cast: [...FOLLA, ['tobiaFd', 12.8, 11.2, 'up'], ['quinziaFd', 10.8, 11.2, 'up']] }),
  scelta: pal({ map: 'buio74Fd', x: 11.6, y: 8.6, dir: 'down', cam: [11.6, 7.8], cast: [...FOLLA, ['tobiaFd', 12.8, 11.2, 'up'], ['quinziaFd', 10.8, 11.2, 'up']] }),
  cena: pal({ map: 'cenaFd', x: 6, y: 6.6, cam: [8, 6], cast: [['tobiaFd', 10, 6.6, 'left', SED]] }),
  nuovo: pal({ map: 'buio74Fd', x: 10.4, y: 5.6, dir: 'up', cam: [11.6, 7.4], cast: [...FOLLA, ['tobiaFd', 12.8, 11.2, 'up'], ['quinziaFd', 10.8, 11.2, 'up']] }),
  mattina: pal({ map: 'mattina74Fd', x: 20.4, y: 20.6, cam: [21.8, 20], cast: [['tobiaFd', 22.2, 20.6, 'left'], ['quinziaFd', 24.4, 19.4, 'left'], ['nilloFd', 18.6, 20.2, 'right'], ['gualtieroFd', 19.6, 18.6, 'down']] }),
  coda: pal({ map: 'coda74Fd', x: 11.6, y: 9.6, cam: [11.6, 7.4], soli: 1, cast: [['fabbro', 9.6, 8.4, 'right'], ['goran', 13.6, 8.2, 'left']] }),
});
const DOVE = [['fucina74Fd', 11.6, 10.6, 'up'], ['piazza74Fd', 12, 17, 'right'], ['sera74Fd', 11.6, 11.4, 'up'], ['buio74Fd', 11.6, 9.4, 'up']];
const CHE = [['banco', 'Mettiti al banco', 'Mettersi al lavoro sulla cerniera di Ada?'], ['stufa74', 'Guarda la dimostrazione', 'Far cominciare la dimostrazione?'], ['sedia', 'Siediti', 'Sedersi vicino a Tobia?'], ['incudine74', 'Decidi', 'Sono passati quasi dieci minuti. Decidere da dove prendere il fuoco?']];
const scena = (run, passo = 1) => async C => {
  C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (passo) S.flags.attoFd = attoFd() + 1; S.party = ['minaFd']; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoFd()]); S.obj = OBIETTIVI74[attoFd()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura, 0), PASSI = R.giorni74.map(r => scena(r));
const mancano = n => Object.keys(COSE74[n]).filter(k => !vistoFd(k)).length;
const parte = async C => { const n = attoFd(), m = mancano(n), q = CHE[n][2]; if (await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE74[attoFd()][k][1]); (S.flags.visFd ||= {})[k] = 1; };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE74[n][k], t = vistoFd(v) ? q.b : q.a; await D(C, typeof t === 'function' ? t() : t); (S.flags.visFd ||= {})[v] = 1; };
const POSTI = [
  { nilloFd: [9.4, 6.4, 'right'], adaFd: [15.4, 9.6, 'left'], ugoFd: [7.4, 11.4, 'right'] },
  { gualtieroFd: [24.8, 14.2, 'down'], celesteFd: [12.4, 20.4, 'right'], quinziaFd: [24, 18.6, 'left'], tobiaFd: [10, 14.6, 'down'] },
  { nilloFd: [9.4, 6.4, 'right'], adaFd: [7, 11.4, 'right'] },
  { gualtieroFd: [7.4, 9.8, 'right'], adaFd: [7.8, 12, 'right'], ugoFd: [16.4, 12.2, 'left'], celesteFd: [16, 7.6, 'left'], tobiaFd: [18.6, 8.4, 'left'], quinziaFd: [19.6, 11, 'left'] },
];
// Chi c'è e dice una riga sola
const ACC = { 1: [['garzoneFd', 19.4, 18.2, 'right', 'garzoneFd n| Il manuale? L\'avevo. Faceva freddo, stamattina.']], 2: [['tobiaFd', 13.6, 8.6, 'left', `tobiaFd n| Finisci pure. Non ho fretta.\n| La slitta parte domattina. Un po' di fretta ce l'ha.`]], 3: [['nilloFd', 9.6, 6.6, 'right', 'nilloFd n| Sette minuti. Li sto contando io, così tu puoi pensare.']] };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit }, libero = m => qui() && !muto && !S.flags.finita && m === DOVE[attoFd()][0];
STORY.npcs = m => {
  if (!qui()) return una.npcs(m); if (!libero(m)) return []; const n = attoFd();
  return [...genteFd(n).map(k => { const [x, y, dir, o] = POSTI[n][k]; return { look: k, id: k, x, y, dir, ...o, talk: parla(n, k) }; }), ...(ACC[n] || []).map(([k, x, y, dir, t]) => ({ look: k, id: k, x, y, dir, talk: C => D(C, t) }))];
};
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (libero(m)) { const n = attoFd(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI74[n]; for (const k in COSE74[n]) P(k, 'Guarda', guarda(k)); P(CHE[n][0], CHE[n][1], parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.ferro = async W => { for (const k of TUTTI) addMember(k, 8); S.party = ['minaFd']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
