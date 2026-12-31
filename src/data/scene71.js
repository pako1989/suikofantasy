// Sette giorni di polvere: dove e quando succedono le scene di story71.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene70.js';
import { palco } from './scene3.js';
import './looks71.js';
import './chars71.js';
import './maps71.js';
import * as R from './story71.js';
const { PALCHI71, NOMI71, OBIETTIVI71, COSE71, GENTE71, attoSg, vistoSg, genteSg } = R;
Object.assign(STORY.names, NOMI71);
const qui = () => S.storia === 'polvere', TUTTI = ['odiliaSg', 'morenoSg', 'amnerisSg', 'vespinaSg'], SED = { pose: 'sit' }; let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'right', ...o });
Object.assign(PALCHI71, {
  bottega: pal({ map: 'bottega71Sg', x: 9, y: 8, cam: [11, 7.6], cast: [['arduinoSg', 13, 8, 'left', SED]] }),
  partenza: pal({ map: 'borgo71Sg', x: 19, y: 20.4, cam: [21, 19.6], cast: [['orsolanSg', 22.6, 19.6, 'left'], ['zannoneSg', 25.4, 19.8, 'left'], ['zannettoSg', 24.4, 21.6, 'left'], ['vespinaSg', 17, 21.8, 'right']] }),
  campo1: pal({ map: 'notte71Sg', x: 22, y: 17.4, dir: 'left', cam: [20, 16.4], cast: [['zannoneSg', 18.6, 16.8, 'right'], ['zannettoSg', 16.4, 17.6, 'right'], ['amnerisSg', 24, 18.6, 'left'], ['vespinaSg', 24.4, 15.4, 'left']] }),
  arrivo2: pal({ map: 'piediSg', x: 20, y: 17.6, cam: [21, 16.8], cast: [['amnerisSg', 22.6, 17.2, 'left'], ['morenoSg', 17.8, 18.4, 'right']] }),
  sella: pal({ map: 'sella71Sg', x: 15, y: 13.2, cam: [17.6, 12.8], cast: [['morenoSg', 13.8, 15, 'right'], ['amnerisSg', 16, 15.6, 'right'], ['vespinaSg', 18.2, 12, 'right'], ['bandito71Sg', 19.8, 12.2, 'left', { id: 'b1' }], ['bandito71Sg', 19.6, 15.2, 'left', { id: 'b2' }], ['bandito71Sg', 21.4, 11.4, 'left', { id: 'b3' }], ['bandito71Sg', 21.8, 14.2, 'left', { id: 'b4' }]] }),
  sellaG: pal({ map: 'sella71Sg', x: 16.8, y: 13.4, cam: [18, 12.8], cast: [['vespinaSg', 19, 13, 'left', SED], ['amnerisSg', 21, 14.4, 'left'], ['morenoSg', 15, 14.8, 'right']] }),
  fuoco: pal({ map: 'fontaseccaSg', x: 17.6, y: 13.6, cam: [20, 12.8], cast: [['vespinaSg', 22.4, 13.2, 'left', SED], ['orsolanSg', 18.4, 10.6, 'right'], ['amnerisSg', 16.4, 11.4, 'right', SED], ['morenoSg', 23.2, 15.2, 'left', SED]] }),
  sei: pal({ map: 'alba71Sg', x: 17.6, y: 17.6, cam: [20, 17], cast: [['renierSg', 22.6, 17.6, 'left'], ['guardiaSg', 24.6, 16.2, 'left', { id: 'g1' }], ['guardiaSg', 24.8, 19, 'left', { id: 'g2' }], ['orsolanSg', 19.4, 15.8, 'right'], ['amnerisSg', 16.2, 19, 'right'], ['morenoSg', 18.6, 19.8, 'right'], ['vespinaSg', 15.6, 16.6, 'right']] }),
  seiG: pal({ map: 'alba71Sg', x: 18, y: 17.6, cam: [19.6, 17], cast: [['renierSg', 22.6, 18, 'left'], ['orsolanSg', 20, 15.8, 'right'], ['amnerisSg', 17, 19.4, 'right'], ['vespinaSg', 15.8, 17, 'right']] }),
  traguardo: pal({ map: 'traguardoSg', x: 24, y: 14.6, cam: [24.6, 14], cast: [['orsolanSg', 26.4, 14, 'left'], ['amnerisSg', 22, 15.6, 'right'], ['renierSg', 28.4, 14.6, 'left'], ['vespinaSg', 20.6, 14, 'right']] }),
  ultima: pal({ map: 'finita71Sg', x: 25, y: 14.4, dir: 'left', cam: [24, 14], cast: [['vespinaSg', 22.8, 14, 'right'], ['orsolanSg', 26.6, 15.8, 'left'], ['baioccoSg', 20.8, 15.4, 'right']] }),
  casa: pal({ map: 'bottega71Sg', x: 15, y: 8.4, dir: 'left', cam: [13.6, 7.6], cast: [['arduinoSg', 12, 7.8, 'right', SED]] }),
  patto: pal({ map: 'alba71Sg', x: 20, y: 15.4, cam: [20, 16], cast: [['amnerisSg', 22.4, 15.6, 'left'], ['zannoneSg', 17.4, 18, 'right'], ['zannettoSg', 19.2, 19, 'up'], ['vespinaSg', 16.6, 15.6, 'right'], ['morenoSg', 23, 18.2, 'left']] }),
  insieme: pal({ map: 'insiemeSg', x: 22, y: 12, cam: [23.4, 13.6], cast: [['amnerisSg', 22, 14.4, 'right'], ['morenoSg', 21.6, 16.6, 'right'], ['orsolanSg', 25.4, 11.4, 'left'], ['renierSg', 26.2, 15, 'left'], ['vespinaSg', 23.6, 17.2, 'right']] }),
});
const DOVE = [['borgo71Sg', 14, 18.6, 'down'], ['acquatortaSg', 11, 18.6, 'right'], ['piediSg', 13.4, 18, 'right'], ['fontaseccaSg', 26, 13.4, 'left']];
const CHE = [['carro', 'Parti', 'Salire a cassetta, e partire?'], ['carro', 'Parti', 'Attaccare i muli, e partire?'], ['carro', 'Parti', 'Cominciare la salita?'], ['fuoco', 'Siediti', 'Sedersi con gli altri, e parlare di domani?']];
const scena = (run, passo = 1) => async C => {
  C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (passo) S.flags.attoSg = attoSg() + 1; S.party = ['odiliaSg']; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoSg()]); S.obj = OBIETTIVI71[attoSg()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura, 0), PASSI = R.passi71.map(r => scena(r));
const mancano = n => Object.keys(COSE71[n]).filter(k => !vistoSg(k)).length;
const parte = async C => { const n = attoSg(), m = mancano(n), q = CHE[n][2]; if (await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE71[attoSg()][k][1]); (S.flags.visSg ||= {})[k] = 1; };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE71[n][k], t = vistoSg(v) ? q.b : q.a; await D(C, typeof t === 'function' ? t() : t); (S.flags.visSg ||= {})[v] = 1; };
const POSTI = [
  { arduinoSg: [9.6, 11.6, 'down', SED], baioccoSg: [18, 11.6, 'left'], amnerisSg: [29.6, 17.6, 'left'], vespinaSg: [8.4, 17.8, 'right'] },
  { amnerisSg: [27.4, 17, 'left'], morenoSg: [13.6, 18, 'left'], zannoneSg: [21.8, 18.2, 'left'], vespinaSg: [32, 20.4, 'left'] },
  { orsolanSg: [23.4, 14, 'down'], renierSg: [27, 19.4, 'up'], vespinaSg: [10.4, 11, 'right'], morenoSg: [17.6, 17.2, 'left'] },
  { vespinaSg: [12, 9.6, 'right', SED], amnerisSg: [24, 11.6, 'left'], zannoneSg: [15.8, 17.6, 'right'], renierSg: [31.6, 11.6, 'left'] },
];
// Chi sta accanto a chi parla, o a una cosa
const ACC = { 1: [['bimboSg', 28, 12.6, 'left', `bimboSg n| Una pagnotta a testa. Due se corri.`], ['zannettoSg', 24, 19, 'left', `zannettoSg n| Io non ho nessuna lima. Questa è di mio fratello.`]], 3: [['zannettoSg', 18, 19, 'left', `zannettoSg n| Ho rimesso a posto le tue ruote. Quelle che... Insomma, adesso sono a posto.`], ['morenoSg', 34.6, 18, 'left', `morenoSg n| Gina stanotte non dorme. Dice che domani è lunga.`]] };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit }, libero = m => qui() && !muto && !S.flags.finita && m === DOVE[attoSg()][0];
STORY.npcs = m => {
  if (!qui()) return una.npcs(m); if (!libero(m)) return []; const n = attoSg();
  return [...genteSg(n).map(k => { const [x, y, dir, o] = POSTI[n][k]; return { look: k, id: k, x, y, dir, ...o, talk: parla(n, k) }; }), ...(ACC[n] || []).map(([k, x, y, dir, t]) => ({ look: k, id: k, x, y, dir, talk: C => D(C, t) }))];
};
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (libero(m)) { const n = attoSg(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI71[n]; for (const k in COSE71[n]) P(k, 'Guarda', guarda(k)); P(CHE[n][0], CHE[n][1], parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.polvere = async W => { for (const k of TUTTI) addMember(k, 8); S.party = ['odiliaSg']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
