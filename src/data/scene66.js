// Fermi così: dove e quando succedono le scene di story66.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene65.js';
import { palco } from './scene3.js';
import './looks66.js';
import './chars66.js';
import './maps66.js';
import * as R from './story66.js';
const { PALCHI66, NOMI66, OBIETTIVI66, COSE66, GENTE66, attoPs, vistoPs } = R;
Object.assign(STORY.names, NOMI66);
const qui = () => S.storia === 'posa';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'down', ...o });
// Le nove persone in posa, da sinistra a destra: Elmo è quello in mezzo
const FILA = [['tazioPs', 6.6], ['normaPs', 8], ['mafaldaGPs', 9.5], ['attilioGPs', 11], ['elmoPs', 12.5], ['ildaGPs', 13.9], ['palmiraGPs', 15.3], ['livioPs', 16.8], ['amosPs', 18.2]];
const TAVOLATA = [['mafaldaPs', 7.4], ['attilioPs', 9], ['palmiraPs', 10.6], ['ildaPs', 14.2], ['livioPs', 15.8], ['normaPs', 17.4], ['amosPs', 6], ['tazioPs', 18.8]];
Object.assign(PALCHI66, {
  studio: pal({ map: 'studioPs', x: 11, y: 8, dir: 'left', cam: [9.6, 7.6], cast: [['adalgisaPs', 7.8, 8.4, 'right']] }),
  studioG: pal({ map: 'studioPs', x: 11, y: 8, dir: 'left', cam: [9.6, 7.6], cast: [['adalgisaPs', 7.8, 8.4, 'right']] }),
  studioN: pal({ map: 'studioNPs', x: 12, y: 7.4, dir: 'up', cam: [11.6, 7] }),
  palmira: pal({ map: 'studioNPs', x: 12, y: 8, dir: 'left', cam: [10.6, 7.6], cast: [['palmiraPs', 9, 8.6, 'right']] }),
  porte: pal({ map: 'paese2Ps', x: 17, y: 14, soli: 1, cam: [14, 16.4], cast: [['adalgisaPs', 12, 17, 'up'], ['mafaldaPs', 14.6, 19, 'up'], ['attilioPs', 16, 18.6, 'up'], ['palmiraPs', 17.4, 19, 'up'], ['ildaPs', 18.8, 18.6, 'up']] }),
  scalinoS: pal({ map: 'cortilePs', x: 12.6, y: 10.6, dir: 'right', cam: [13.6, 9.6], cast: [['mafaldaPs', 15.6, 10.2, 'left']] }),
  notte: pal({ map: 'rifugioNPs', x: 6, y: 9, soli: 1, cam: [7.4, 7.8], cast: [['adalgisaPs', 6.4, 9, 'up'], ['elmoPs', 4.8, 7.2, 'down', { pose: 'sit' }], ['palmiraGPs', 7.6, 7.4, 'left'], ['attilioGPs', 10.8, 9.6, 'left'], ['mafaldaGPs', 12.6, 10.4, 'left'], ['ildaGPs', 9, 6.6, 'down']] }),
  posa: pal({ map: 'cortilePs', x: 14, y: 13.6, dir: 'up', cam: [12.4, 11.2], cast: [['adalgisaCPs', 12.4, 10, 'down', { id: 'adalgisaPs' }], ...TAVOLATA.map(([k, x]) => [k, x, 10.2, 'down'])], prima: C => { C.W.stage.addProp('macchinaPs', 12.4, 13.8, { nofoot: 1 }); } }),
});
const DOVE = [['paesePs', 17, 11, 'down'], ['partenzaLPs', 12, 13, 'up'], ['paesePs', 17, 11, 'down'], ['rifugioLPs', 10, 11, 'up'], ['paese2Ps', 17, 11, 'down'], ['posaLPs', 12.4, 13.2, 'up']];
const CHE = [['studio', 'Entra', 'Entrare nello studio, e accendere la lampada?'], ['macchina', 'Esci', 'Tornare dalla parte della macchina?']];
const scena = run => async C => {
  const n = attoPs(); C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (run !== R.apertura) S.flags.attoPs = n + 1; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoPs()]); S.obj = OBIETTIVI66[attoPs()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = [...R.passi, R.ultima].map(scena), dentro = n => n % 2 === 1;
const mancano = n => dentro(n) ? Object.keys(GENTE66[n]).filter(k => !vistoPs('t' + n + k)).length : Object.keys(COSE66[n]).filter(k => !vistoPs(k)).length;
const parte = async C => {
  const n = attoPs(), m = mancano(n), q = CHE[n % 2][2]; if (dentro(n) && m) return D(C, `neddaPs n| (${m > 1 ? `Devo ancora ascoltare ${m} persone` : 'Manca ancora qualcuno'}. Altrimenti il registro resta a metà.)`);
  if (await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C);
};
const guarda = k => async C => { await D(C, COSE66[attoPs()][k][1]); (S.flags.visPs ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE66[n][k]; await D(C, typeof q === 'string' ? q : vistoPs(v) ? q.b : q.a); (S.flags.visPs ||= {})[v] = 1; };
// Chi è fermo nelle lastre: [aspetto, x, y, verso, posa]. Chi non ha voce in GENTE66 sta lì e basta
const POSTI = [{ attilioPs: [9, 13.4, 'right'], mafaldaPs: [20.4, 16.6, 'left'] }, { m1: ['attilioGPs', 16.6, 9.4, 'up'], m2: ['mafaldaGPs', 11.4, 10.8, 'right'], m3: ['ildaGPs', 17.6, 11.4, 'right'], m4: ['elmoPs', 8.4, 10.6, 'left'] }, { palmiraPs: [9, 13.6, 'right'], mafaldaPs: [22.4, 14.6, 'left'] }, { m1: ['attilioGPs', 3, 11.6, 'right', 'sit'], m2: ['mafaldaGPs', 13.4, 10, 'up'], m3: ['palmiraGPs', 7.2, 8, 'left'], m4: ['elmoPs', 4.8, 7.8, 'down', 'sit'] }, { ildaPs: [20, 14.4, 'left'], attilioPs: [9, 13.4, 'right'] }, Object.fromEntries([['m1', 3], ['m2', 2], ['m3', 6], ['m4', 4], ['m5', 5]].map(([k, i]) => [k, [FILA[i][0], FILA[i][1], 10, 'down']]))];
const MUTI = { 1: [['livioPs', 13.4, 8.4, 'left'], ['palmiraGPs', 9.6, 12.4, 'right'], ['normaPs', 19.4, 10.4, 'left'], ['amosPs', 18.8, 12.8, 'left'], ['tazioPs', 6.8, 12.6, 'right']], 3: [['ildaGPs', 9, 6.4, 'down', 'sitc'], ['livioPs', 16.6, 7.6, 'left', 'sit'], ['normaPs', 15.6, 11, 'up'], ['amosPs', 13, 12.4, 'left', 'sit'], ['tazioPs', 16.6, 10, 'left']], 5: FILA.filter((_, i) => [0, 1, 7, 8].includes(i)).map(([k, x]) => [k, x, 10, 'down']) };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const n = attoPs(); if (muto || S.flags.finita || m !== DOVE[n][0]) return []; return [...Object.keys(GENTE66[n]).map(k => { const q = POSTI[n][k], [look, x, y, dir, pose] = dentro(n) ? q : [k, ...q]; return { look, id: k, x, y, dir, ...(pose && { pose }), talk: parla(n, k) }; }), ...(MUTI[n] || []).map(([look, x, y, dir, pose]) => ({ look, x, y, dir, ...(pose && { pose }) }))]; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita && m === DOVE[attoPs()][0]) { const n = attoPs(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI66[n]; for (const k in COSE66[n] || {}) P(k === 'retro' ? 'vetrina' : k, 'Guarda', guarda(k)); P(CHE[n % 2][0], CHE[n % 2][1], parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.posa = async W => { addMember('neddaPs', 5); S.party = ['neddaPs']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
