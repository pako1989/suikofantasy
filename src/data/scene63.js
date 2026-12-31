// Un Vohl a tavola: dove e quando succedono le scene di story63.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene62.js';
import { palco } from './scene3.js';
import './looks63.js';
import './chars63.js';
import './maps63.js';
import * as R from './story63.js';
const { PALCHI63, NOMI63, OBIETTIVI63, COSE63, GENTE63, attoVt, vistoVt } = R;
Object.assign(STORY.names, NOMI63);
const qui = () => S.storia === 'tavola';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'down', ...o }), siede = Z => { Z.W.hero.pose = 'sit'; }, SED = { pose: 'sit' };
const cena = (map, q) => pal({ map, x: 14.1, y: 10.4, dir: 'left', cam: [11.5, 9.4], prima: siede, cast: [['padreVt', 8.9, 10.4, 'right', SED], ['selene', 10.2, 8.4, 'down', SED], ...(q ? [[q, 12.8, 8.4, 'down', SED]] : []), ['trudeVt', 15.2, 7, 'left']] });
Object.assign(PALCHI63, {
  arrivo: pal({ map: 'salaVt', x: 12, y: 14, dir: 'up', cam: [11.6, 11.4], cast: [['padreVt', 11.4, 12.2, 'down'], ['selene', 9, 13, 'right'], ['trudeVt', 14.4, 13.4, 'left']] }),
  cena1: cena('salaVt'), cena2: cena('salaVt', 'hankeVt'), cena3: cena('salaDVt', 'dornVt'),
  corridoio: pal({ map: 'cameraVt', x: 3.9, y: 6.4, dir: 'right', cam: [5.6, 6], prima: siede }),
  giardino: pal({ map: 'giardinoVt', x: 15.8, y: 11.6, dir: 'left', cam: [14, 10.4], cast: [['padreVt', 12.4, 11.6, 'right']] }),
  porta: pal({ map: 'giardinoVt', x: 14, y: 12.4, dir: 'up', cam: [14, 10], cast: [['padreVt', 14, 10, 'down'], ['selene', 11.6, 10.8, 'right']] }),
  scale: pal({ map: 'giardinoNVt', x: 14.8, y: 9.8, dir: 'down', cam: [14, 9.4], prima: siede, cast: [['padreVt', 12.6, 10, 'down']] }),
});
const DOVE = [['salaVt', 12, 13.4, 'up'], ['salaBVt', 12, 13.4, 'up'], ['salaCVt', 12, 13.4, 'up']], MOSSA = ['Sedersi a tavola?', 'Sono quasi le otto. Sedersi a tavola?', 'Alle otto arriva il commissario. Sedersi a tavola?'];
const scena = run => async C => {
  const n = attoVt(); C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (run !== R.apertura) S.flags.attoVt = n + 1; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoVt()]); S.obj = OBIETTIVI63[attoVt()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = [...R.passi, R.ultima].map(scena);
const mancano = n => Object.keys(COSE63[n]).filter(k => !vistoVt(k)).length;
const parte = async C => { const n = attoVt(), m = mancano(n); if (await C.choose(m ? `${MOSSA[n]} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : MOSSA[n], ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE63[attoVt()][k][1]); (S.flags.visVt ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE63[n][k][vistoVt(v) ? 'b' : 'a']; await D(C, typeof q === 'function' ? q() : q); (S.flags.visVt ||= {})[v] = 1; };
const POSTI = [{ trudeVt: [16, 6, 'left'], selene: [16.6, 11.6, 'left'] }, { trudeVt: [15.4, 6, 'left'], selene: [6, 11, 'right'], padreVt: [16.8, 5, 'up'] }, { trudeVt: [15.4, 6, 'left'], selene: [6, 11, 'right'], padreVt: [17.6, 5, 'up'] }];
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || m !== DOVE[attoVt()][0] ? [] : Object.keys(GENTE63[attoVt()]).map(k => { const [x, y, dir] = POSTI[attoVt()][k]; return { look: k, x, y, dir, talk: parla(attoVt(), k) }; });
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita && m === DOVE[attoVt()][0]) { const n = attoVt(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI63[n]; for (const k in COSE63[n]) P(k, 'Guarda', guarda(k)); P('tavola', 'Siediti', parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.tavola = async W => { addMember('kasimir', 6); S.party = ['kasimir']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
