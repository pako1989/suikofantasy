// Il primo nome: dove e quando succedono le scene di story64.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene63.js';
import { palco } from './scene3.js';
import './looks64.js';
import './chars64.js';
import './maps64.js';
import * as R from './story64.js';
const { PALCHI64, NOMI64, OBIETTIVI64, COSE64, GENTE64, attoPn, vistoPn } = R;
Object.assign(STORY.names, NOMI64);
const qui = () => S.storia === 'nome';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'down', ...o });
Object.assign(PALCHI64, {
  cortile: pal({ map: 'fortePn', x: 17.6, y: 19, dir: 'up', cam: [17.6, 18], cast: [['lorisPn', 16.2, 17.6, 'right'], ['cosmoPn', 19.4, 17.4, 'left'], ['tesioPn', 20, 19.4, 'left'], ['ghinoPn', 15.2, 19.6, 'right']] }),
  branda: pal({ map: 'casermaPn', x: 9.6, y: 8.4, dir: 'right', cam: [10.4, 8.2], cast: [['lorisPn', 8, 9, 'right'], ['ghinoPn', 12.4, 8, 'left'], ['cosmoPn', 12, 6.4, 'left']] }),
  bosco: pal({ map: 'boscoPn', x: 12.4, y: 10.6, dir: 'right', cam: [13.8, 9.8], cast: [['lorisPn', 11, 9.4, 'right'], ['tesioPn', 15, 9.4, 'left'], ['mirettaPn', 16.4, 10.6, 'left']] }),
  cancello: pal({ map: 'forteAPn', x: 17.6, y: 19.4, dir: 'down', cam: [17.6, 20], cast: [['mirettaPn', 16.4, 18.2, 'down'], ['scarsiPn', 17.6, 21.6, 'up'], ['verdePn', 16.2, 22.8, 'up', { id: 'v1' }], ['verdePn', 19, 22.8, 'up', { id: 'v2' }], ['lorisPn', 20.4, 20, 'left'], ['cosmoPn', 14.8, 20.2, 'right'], ['tesioPn', 19, 18.2, 'down'], ['ghinoPn', 14.6, 18.4, 'right']] }),
  tavola: pal({ map: 'casermaPn', x: 10, y: 9.2, dir: 'right', cam: [12, 9.4], cast: [['ghinoPn', 14, 9, 'left'], ['mirettaPn', 12, 8.8, 'down']] }),
});
const DOVE = [['fortePn', 17.6, 19.4, 'up'], ['casermaPn', 10, 8.6, 'down'], ['guardiaPn', 9, 9.4, 'up']], MOSSA = ['Suonare la campana, e fare il primo appello?', 'È quasi mezzanotte. Suonare la campana?', 'Il cielo è chiaro. Prendere la lanterna e andare al cancello?'], LEVA = ['campana', 'campana', 'cancello'];
const scena = run => async C => {
  const n = attoPn(); C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (run !== R.apertura) S.flags.attoPn = n + 1; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoPn()]); S.obj = OBIETTIVI64[attoPn()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = [...R.passi, R.ultima].map(scena);
const mancano = n => Object.keys(COSE64[n]).filter(k => !vistoPn(k)).length;
const parte = async C => { const n = attoPn(), m = mancano(n); if (await C.choose(m ? `${MOSSA[n]} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : MOSSA[n], ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE64[attoPn()][k][1]); (S.flags.visPn ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE64[n][k]; await D(C, vistoPn(v) ? q.b : q.a || R.ragazza()); (S.flags.visPn ||= {})[v] = 1; };
const POSTI = [{ lorisPn: [16, 13.4, 'down'], cosmoPn: [24, 14.8, 'left'], tesioPn: [20.6, 13.4, 'down'] }, { cosmoPn: [16, 8, 'left'], ghinoPn: [14.6, 12.4, 'up'] }, { mirettaPn: [12.4, 6.4, 'down'], lorisPn: [6.4, 8, 'right'], tesioPn: [14, 9.4, 'left'] }];
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || m !== DOVE[attoPn()][0] ? [] : Object.keys(GENTE64[attoPn()]).map(k => { const [x, y, dir] = POSTI[attoPn()][k]; return { look: k, x, y, dir, talk: parla(attoPn(), k) }; });
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita && m === DOVE[attoPn()][0]) { const n = attoPn(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI64[n]; for (const k in COSE64[n]) P(k, n > 1 ? 'Leggi' : 'Guarda', guarda(k)); P(LEVA[n], n > 1 ? 'Vai al cancello' : 'Suona', parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.nome = async W => { addMember('holtPn', 6); addMember('lorisPn', 6); S.party = ['holtPn', 'lorisPn']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
