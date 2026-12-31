// Braccia in alto: dove e quando succedono le scene di story67.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene66.js';
import { palco } from './scene3.js';
import './looks67.js';
import './chars67.js';
import './maps67.js';
import * as R from './story67.js';
const { PALCHI67, NOMI67, OBIETTIVI67, COSE67, GENTE67, attoGg, vistoGg } = R;
Object.assign(STORY.names, NOMI67);
const qui = () => S.storia === 'giganti', TUTTI = ['egleGg', 'brigidaGg', 'corinnaGg'];
const FERRO = { cre: 'costanteCGg', solid: 0 }; let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'right', ...o }), metti = (...L) => C => { for (const [k, x, y] of L) C.W.stage.addProp(k, x, y, {}); };
Object.assign(PALCHI67, {
  fonderia: pal({ map: 'officinaGg', x: 11.4, y: 10.8, dir: 'right', cam: [14.6, 9.6], cast: [['costanteGg', 14.4, 9, 'right', FERRO], ['brigidaGg', 17.6, 10.4, 'left'], ['teobaldoGg', 17, 12.4, 'left'], ['piladeGg', 12, 12.8, 'right']] }),
  palio1: pal({ map: 'piazzaVGg', x: 15.4, y: 15, cam: [17.8, 13.6], cast: [['brigidaGg', 16, 16.8, 'right'], ['costanteGg', 15.6, 12.8, 'right', FERRO], ['olivaGg', 19.6, 16, 'left']], prima: metti(['baronessaFerGg', 20.8, 12.8]) }),
  notte: pal({ map: 'officinaNGg', x: 11.4, y: 11.2, cam: [13.6, 9.4], prima: metti(['costanteSuGg', 14.4, 9.6]) }),
  palio2: pal({ map: 'piazzaVGg', x: 15.4, y: 15, cam: [17.8, 13.6], cast: [['brigidaGg', 16, 16.8, 'right'], ['costanteGg', 15.6, 12.8, 'right', FERRO], ['corinnaGg', 19.6, 15.8, 'left']], prima: metti(['fulmineFerGg', 20.8, 12.8], ['transennaGg', 18, 18.4]) }),
  lastra: pal({ map: 'officinaGg', x: 12.4, y: 11.8, cam: [14.4, 9.8], cast: [['costanteGg', 14.4, 9.4, 'down', FERRO], ['brigidaGg', 16.8, 11.6, 'left'], ['corinnaGg', 11.2, 10.4, 'right']] }),
  orme: pal({ map: 'sottoGg', x: 10.4, y: 10.8, dir: 'left', cam: [9.6, 9], cast: [['brigidaGg', 11.8, 11.8, 'left'], ['corinnaGg', 12.4, 10, 'left']], prima: metti(['costanteSuGg', 7, 9.4]) }),
  finale: pal({ map: 'piazzaSGg', x: 15.4, y: 15.2, cam: [17.8, 13.6], cast: [['brigidaGg', 15, 17, 'right'], ['corinnaGg', 17.2, 16.6, 'right'], ['costanteGg', 15.6, 12.8, 'right', FERRO], ['teobaldoGg', 19.8, 16, 'left']], prima: metti(['primoFerGg', 20.8, 12.6]) }),
  valvola: pal({ map: 'piazzaSGg', x: 16, y: 14.4, cam: [17.6, 13.2], cast: [['brigidaGg', 13.8, 15.8, 'right'], ['corinnaGg', 15.6, 16.6, 'right'], ['teobaldoGg', 20.8, 15.8, 'left']], prima: metti(['primoFerGg', 18, 13.4]) }),
  quattro: pal({ map: 'sottoFGg', x: 16.4, y: 11.4, dir: 'up', cam: [17.4, 9.4], cast: [['brigidaGg', 18.4, 11.4, 'left'], ['teobaldoGg', 19.8, 12, 'left'], ['corinnaGg', 14.8, 12, 'right'], ['olivaGg', 21, 11.2, 'left']] }),
  restano: pal({ map: 'sottoFGg', x: 10, y: 11.4, dir: 'left', cam: [10.4, 9.2], cast: [['olivaGg', 12.4, 11.4, 'left'], ['teobaldoGg', 11.6, 12.2, 'left'], ['brigidaGg', 9, 12.2, 'up']] }),
  colonne: pal({ map: 'sottoCGg', x: 9.4, y: 11.6, cam: [11, 9.2], cast: [['costanteGg', 10.6, 9.2, 'right', FERRO], ['brigidaGg', 11.6, 11.8, 'left'], ['teobaldoGg', 13.2, 12.2, 'left']] }),
  partenza: pal({ map: 'pratoGg', x: 15, y: 12.4, dir: 'up', cam: [15.6, 10.8], cast: [['brigidaGg', 18.4, 12.6, 'up']], prima: metti(['costanteSuGg', 16.6, 11]) }),
  palio3: pal({ map: 'piazzaVGg', x: 14.8, y: 15, cam: [17.4, 13.4], cast: [['costanteGg', 18, 12.8, 'left', FERRO], ['corinnaGg', 20.4, 15.4, 'left'], ['piladeGg', 16, 16, 'up'], ['brigidaGg', 13.4, 14.4, 'right']] }),
});
const DOVE = [['officinaGg', 15, 11, 'down'], ['piazzaGg', 18, 12, 'down'], ['sottoGg', 13, 11, 'up'], ['piazzaSGg', 18, 14, 'up']];
const CHE = [['forno', 'Accendi', 'Accendere il forno, e cominciare il Palio?'], ['fonderia', 'Vai', 'Prendere Costante, e andare al campo? Tocca a Fulmine.'], ['quarta', 'Guarda', 'Guardare l\'ultimo paio di orme?'], ['fonderia', 'Vai', 'Chiamare Costante per la finale?']];
const scena = run => async C => {
  const n = attoGg(); C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (run !== R.apertura) S.flags.attoGg = n + 1; S.party = ['egleGg']; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoGg()]); S.obj = OBIETTIVI67[attoGg()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = R.passi.map(scena);
const mancano = n => Object.keys(COSE67[n]).filter(k => !vistoGg(k)).length;
const parte = async C => { const n = attoGg(), m = mancano(n), q = CHE[n][2]; if (await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE67[attoGg()][k][1]); (S.flags.visGg ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE67[n][k]; await D(C, vistoGg(v) ? q.b : q.a); (S.flags.visGg ||= {})[v] = 1; };
const POSTI = [{ brigidaGg: [19, 9.6, 'left'], piladeGg: [20.4, 6.8, 'up'] }, { corinnaGg: [25, 15, 'left'], olivaGg: [10.4, 12.4, 'right'], piladeGg: [8, 14.6, 'left'] }, { corinnaGg: [19.4, 10.4, 'right'], brigidaGg: [11.4, 6.6, 'up'] }, { teobaldoGg: [15.6, 13.6, 'right'], piladeGg: [21, 17.4, 'left'], olivaGg: [10.4, 15, 'right'] }];
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit }, libero = m => qui() && !muto && !S.flags.finita && m === DOVE[attoGg()][0];
STORY.npcs = m => { if (!qui()) return una.npcs(m); if (!libero(m)) return []; const n = attoGg(), L = Object.keys(POSTI[n]).map(k => { const [x, y, dir] = POSTI[n][k]; return { look: k, id: k, x, y, dir, talk: GENTE67[n][k] ? parla(n, k) : guarda('pozzo') }; }); if (!n) L.push({ look: 'costanteGg', id: 'costanteGg', cre: 'costanteCGg', x: 14.4, y: 8.8, dir: 'right', talk: async C => D(C, `| Costante sta in piedi. Lo fa molto bene. Due sbuffi corti: *buongiorno*.`) }); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (libero(m)) { const n = attoGg(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI67[n]; for (const k in COSE67[n]) P(k, 'Guarda', guarda(k)); P(CHE[n][0], CHE[n][1], parte); if (n === 2) for (const [k, x] of [['costanteSuGg', 7], ['baronessaSuGg', 14], ['fulmineSuGg', 21]]) if (!W.stage.props.some(p => p.k === k)) W.stage.addProp(k, x, 9.4, {}); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.giganti = async W => { for (const k of [...TUTTI, 'costanteGg']) addMember(k, 8); S.party = ['egleGg']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
