// Buonasera a tutti e tre: dove e quando succedono le scene di story65.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene64.js';
import { palco } from './scene3.js';
import './looks65.js';
import './chars65.js';
import './maps65.js';
import * as R from './story65.js';
const { GENTE65, PALCHI65, NOMI65, COSE65, FACCE, ORE, NOMEF, attoCn, vistoCn, faccia, ore, obiettivo } = R;
Object.assign(STORY.names, NOMI65);
const qui = () => S.storia === 'maschere', SE = 'lucillaCn';
let muto = false; // durante una scena la gente la sceglie il palco
// Chi si guida è sempre Lucilla: «sembra» dice con quale faccia. Nelle scene in cui è sé stessa, nessuna
const pal = (o, vera) => { const f = palco({ buio: 1, dir: 'up', ...o }); return async C => { await C.fade(1, 300); if (vera) delete S.flags.sembra; else S.flags.sembra = faccia(); return f(C); }; };
const TEATRO = [['eufemiaCn', 17, 9.8, 'left'], ['cardoneCn', 18.4, 9.8, 'left'], ['serafinoCn', 19.8, 9.8, 'left']];
Object.assign(PALCHI65, {
  arrivo: pal({ map: 'piazza2Cn', x: 17, y: 20, cam: [17, 17.4] }, 1),
  burattini: pal({ map: 'piazzaNCn', x: 11.4, y: 21, dir: 'down', cam: [11.4, 19.4] }, 1),
  fuori: pal({ map: 'piazza2Cn', x: 9, y: 16, dir: 'down', cam: [9.6, 14.8] }, 1),
  eufemiaCn: pal({ map: 'salottoCn', x: 9.4, y: 9.6, dir: 'right', cam: [10.8, 8.4], cast: [['eufemiaCn', 12.4, 9, 'left']] }),
  cardoneCn: pal({ map: 'magazzinoCn', x: 9.6, y: 9.8, dir: 'right', cam: [11, 8.8], cast: [['cardoneCn', 12.6, 9.2, 'left'], ['pippoCn', 14.4, 10.6, 'left']] }),
  serafinoCn: pal({ map: 'teatroGCn', x: 10, y: 10.4, dir: 'right', cam: [11.8, 9], cast: [['serafinoCn', 13, 10, 'left'], ['brunettoCn', 15, 8.8, 'left']] }),
  vicolo: pal({ map: 'vicoloCn', x: 12.4, y: 11.4, dir: 'down', cam: [12.4, 11] }),
  bene0: pal({ map: 'piazzaNCn', x: 9, y: 15.6, dir: 'left', cam: [7.8, 14.6], cast: [['eufemiaCn', 6.6, 14.8, 'right']] }),
  bene1: pal({ map: 'piazzaNCn', x: 23.6, y: 20.4, dir: 'left', cam: [22.6, 18.8], cast: [['pippoCn', 21.4, 19.6, 'right']] }),
  bene2: pal({ map: 'teatroGCn', x: 13.4, y: 10, dir: 'left', cam: [12.2, 9], cast: [['brunettoCn', 10.8, 9.4, 'right']] }),
  cena: pal({ map: 'cenaCn', x: 12.6, y: 12.6, soli: 1, cam: [12.6, 9.2], cast: [['serafinoCn', 12.4, 6.4, 'down'], ['eufemiaCn', 10.2, 6.4, 'down'], ['cardoneCn', 14.8, 6.4, 'down'], ['brunettoCn', 16.6, 8.6, 'left'], ['pippoCn', 8.4, 9.4, 'right']] }, 1),
  scontro: pal({ map: 'teatroNCn', x: 10.6, y: 9.4, dir: 'right', cam: [12.4, 8.6], cast: [['zampaCn', 14.2, 8.8, 'left'], ['sgherroCn', 16, 7.8, 'left', { id: 'sg1' }], ['sgherroCn', 16, 10, 'left', { id: 'sg2' }]] }, 1),
  corda: pal({ map: 'teatroNCn', x: 12.4, y: 14.8, dir: 'up', cam: [14.4, 12], cast: TEATRO, prima: C => { C.W.stage.addProp('funeCn', 15.8, 10.2, { nofoot: 1 }); } }, 1),
  piazza: pal({ map: 'piazza2Cn', x: 14.6, y: 12, dir: 'up', cam: [14.6, 10.8] }, 1),
});
const MAPPE = ['piazzaCn', 'piazzaCn', 'piazzaCn'], INIZIO = [17, 15, 'down'], TEMPO = () => ore() > 1 ? null : 'tramonto';
const dove = () => S.flags.dovCn || INIZIO;
const scena = (run, giorno) => async C => {
  const n = attoCn(); S.flags.dovCn = [C.W.hero.x / 24, C.W.hero.y / 24]; C.scene(); muto = true; let r; try { r = await run(C); } finally { muto = false; } if (S.flags.finita) return; if (r === false) return C.end();
  if (giorno) { S.flags.attoCn = run === R.apertura ? 0 : n + 1; S.flags.oreCn = ORE; }
  healAll(); await C.fade(1, 400); S.flags.sembra = faccia(); S.party = [SE]; C.goto(MAPPE[attoCn()], ...(giorno ? INIZIO : POSTO[run.chi] || POSTO.burattini)); if (TEMPO()) C.env(TEMPO()); S.obj = obiettivo(); C.save(); C.end(); await C.fade(0, 450);
};
const POSTO = { eufemiaCn: [8.4, 12.8, 'down'], cardoneCn: [27, 12.8, 'down'], serafinoCn: [17, 9, 'down'], burattini: [11.4, 20.6, 'down'] };
const apri = scena(R.apertura, 1), SERE = [...R.sere, R.ultima].map(f => scena(f, 1)), cambia = scena(R.cambio);
const NC = { eufemiaCn: 'la contessa Eufemia', cardoneCn: 'Cardone', serafinoCn: 'Serafino Lauri' };
const gia = (chi, f) => F('dettoCn')?.[chi + ':' + f], F = k => S.flags[k];
const bussa = chi => { const run = C => R.colloquio(C, chi); run.chi = chi; const vai = scena(run); return async C => {
  if (!ore()) return D(C, `| È tardi. Dietro la porta stanno già cenando. Si può solo andare all'orologio, e aspettare la sera.`);
  if (gia(chi, faccia())) return D(C, `| ${NOMEF[faccia()][0].toUpperCase() + NOMEF[faccia()].slice(1)} qui c'è già stata, e ha sentito quello che c'era da sentire. Ci vuole un'altra faccia.`);
  if (await C.choose(`Andare a trovare ${NC[chi]} come ${NOMEF[faccia()]}? (Un'ora.)`, ['Sì', 'Non ancora']) === 0) return vai(C);
}; };
const cambiati = async C => ore() ? cambia(C) : D(C, `| Non c'è più tempo per cambiarsi. Fra poco è sera.`);
const orologio = async C => { const o = ore(); if (await C.choose(o ? `${o > 1 ? `Restano ${o} ore` : 'Resta un\'ora'}. Aspettare la sera?` : 'È sera. Andare?', ['Sì', 'Non ancora']) === 0) return SERE[attoCn()](C); };
const guarda = k => async C => { await D(C, COSE65[attoCn()][k][1]); (S.flags.visCn ||= {})[k] = 1; C.W.sync(); };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit }, libero = m => qui() && !muto && !S.flags.finita && m === 'piazzaCn';
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE65[n][k]; await D(C, vistoCn(v) ? q.b : faccia() === q.k ? q.f : q.n); (S.flags.visCn ||= {})[v] = 1; }, POSTI = { vieriCn: [14.6, 10.8, 'right'], pippoCn: [25.6, 18.8, 'left'], brunettoCn: [19.4, 11.6, 'left'] };
STORY.npcs = m => !qui() ? una.npcs(m) : !libero(m) ? [] : Object.keys(GENTE65[attoCn()]).map(k => { const [x, y, dir] = POSTI[k]; return { look: k, x, y, dir, talk: parla(attoCn(), k) }; });
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? libero(m) ? TEMPO() : null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (libero(m)) { const P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = obiettivo(); for (const k in COSE65[attoCn()]) P(k, k === 'lettera' ? 'Rileggi' : 'Guarda', guarda(k)); for (const k in NC) P(k, 'Bussa', bussa(k)); P('burattini', 'Cambiati', cambiati); P('orologio', 'Aspetta', orologio); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.maschere = async W => { for (const k of [SE, ...FACCE]) addMember(k, 6); S.party = [SE]; healAll(); W.enter('piazza2Cn', 17, 20, 'up', true); return W.run(apri); };
