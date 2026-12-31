// Il Gioco dell'Oca del Conte: dove e quando succedono le scene di story68.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene67.js';
import { palco } from './scene3.js';
import './looks68.js';
import './chars68.js';
import './maps68.js';
import * as R from './story68.js';
const { PALCHI68, NOMI68, OBIETTIVI68, COSE68, GENTE68, attoOc, vistoOc } = R;
Object.assign(STORY.names, NOMI68);
const qui = () => S.storia === 'oca', OCA = { cre: 'ocaNOc', solid: 0 };
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'right', ...o }), metti = (...L) => C => { for (const [k, x, y] of L) C.W.stage.addProp(k, x, y, {}); };
Object.assign(PALCHI68, {
  villa: pal({ map: 'villaOc', x: 13, y: 9, cam: [14.6, 8.4], cast: [['conteOc', 16.4, 9, 'left']] }),
  uno: pal({ map: 'villaOc', x: 4.6, y: 13.8, dir: 'right', cam: [6.4, 12.8], cast: [['pancraziaOc', 7.4, 13.8, 'left', OCA], ['conteOc', 9, 11.6, 'left']] }),
  arrivo: pal({ map: 'stazioneOc', x: 8, y: 11, cam: [9, 9.8], cast: [['pancraziaOc', 10.4, 11.4, 'left', OCA]] }),
  binario: pal({ map: 'stazioneTOc', x: 15, y: 11.4, cam: [16.6, 11.6], cast: [['pancraziaOc', 13.4, 12.2, 'right', OCA], ['leandraOc', 18.6, 11, 'down']] }),
  locanda: pal({ map: 'locandaOc', x: 8, y: 14.6, cam: [9.4, 12.6], cast: [['pancraziaOc', 6.4, 15.4, 'right', OCA], ['abelardoOc', 11.6, 14.8, 'left']] }),
  scala: pal({ map: 'locandaOc', x: 24.4, y: 16.4, dir: 'left', cam: [23.6, 14.8], cast: [['pancraziaOc', 22.6, 16.6, 'right', OCA], ['abelardoOc', 21, 15.6, 'right']] }),
  pozzo: pal({ map: 'mareOc', x: 14.6, y: 11.6, dir: 'up', cam: [15.6, 9.8] }),
  oche: pal({ map: 'mareOc', x: 15, y: 11.4, cam: [16.4, 10], cast: [['tibaldoOc', 19.2, 11.8, 'left'], ['pancraziaOc', 17, 12.4, 'left', OCA], ...[[13, 13.2], [18.6, 13.4], [20.4, 13]].map(([x, y], i) => ['pancraziaOc', x, y, i ? 'left' : 'right', { ...OCA, id: 'oca' + i }])] }),
  sedie: pal({ map: 'sedieOc', x: 16.4, y: 13.6, dir: 'right', cam: [17.6, 12], cast: [['tibaldoOc', 18.8, 13.4, 'left'], ['pancraziaOc', 14.8, 14.4, 'right', OCA]] }),
  cartellino: pal({ map: 'sedieOc', x: 20, y: 14.6, cam: [20.4, 13.2], cast: [['tibaldoOc', 23, 14.8, 'left'], ['pancraziaOc', 18.4, 15.4, 'right', OCA]] }),
  ingresso: pal({ map: 'scaleOc', x: 8, y: 6.6, dir: 'up', cam: [8, 6.4], cast: [['tibaldoOc', 10, 8, 'left'], ['pancraziaOc', 6, 8.2, 'right', OCA]] }),
  tavola: pal({ map: 'cucinaOc', x: 6.6, y: 8.2, cam: [8.8, 7.4], cast: [['ernestaOc', 11.4, 8.2, 'left']] }),
  dado: pal({ map: 'salaOc', x: 11.4, y: 10.8, cam: [13.4, 9.6], cast: [['tibaldoOc', 9.6, 11.8, 'right'], ['pancraziaOc', 11.8, 12.6, 'right', OCA], ['dadoOc', 16.2, 11, 'left', { cre: 'dadoCOc', solid: 0 }]] }),
  dadoG: pal({ map: 'salaOc', x: 12, y: 11.4, cam: [13.6, 9.8], cast: [['tibaldoOc', 10.2, 12, 'right'], ['pancraziaOc', 12.4, 13, 'right', OCA], ['dadoOc', 16.2, 11, 'left', { cre: 'dadoCOc', solid: 0 }]] }),
  ultimaCasella: pal({ map: 'sala63Oc', x: 11.2, y: 9.6, cam: [12.4, 8.6], cast: [['conteOc', 13.6, 8.6, 'left', { pose: 'sit' }], ['tibaldoOc', 9.4, 10.4, 'right'], ['pancraziaOc', 11.4, 11.4, 'right', OCA]] }),
  casaVera: pal({ map: 'cucinaVOc', x: 6.6, y: 8.2, cam: [8.8, 7.4], cast: [['ernestaVOc', 11.4, 8.2, 'left']] }),
  casaVeraC: pal({ map: 'cucinaVOc', x: 14.8, y: 6, dir: 'left', soli: 1, cam: [9.4, 7.4], cast: [['ernestaVOc', 6.4, 7.4, 'right'], ['conteOc', 11.6, 8.4, 'left']] }),
  paeseNotte: pal({ map: 'paeseOc', x: 12, y: 15.4, soli: 1, cam: [16.4, 13.6], cast: [['leandraVOc', 18, 14.6, 'right'], ['tibaldoOc', 14.6, 15.2, 'right']] }),
  treno: pal({ map: 'stazioneTOc', x: 13, y: 12, cam: [16.4, 11.4], cast: [['tibaldoOc', 18.2, 11.4, 'left'], ['leandraOc', 16, 11.4, 'right']] }),
  trenoGiu: pal({ map: 'stazioneFOc', x: 13, y: 11, cam: [15, 10] }),
  fratelli: pal({ map: 'locandaOc', x: 21, y: 16.6, cam: [23, 14.8], cast: [['ildebrandoOc', 24.6, 16, 'left'], ['abelardoOc', 22.8, 15.8, 'right']] }),
  invito: pal({ map: 'sala63Oc', x: 11.4, y: 9, cam: [12.6, 8.2], cast: [['conteOc', 13.6, 8.6, 'left', { pose: 'sit' }]] }),
});
const DOVE = [['villaOc', 14, 9.6, 'down'], ['stazioneOc', 9, 11.4, 'right'], ['locandaOc', 9, 14.8, 'right'], ['mareOc', 14.6, 12, 'right'], ['sedieOc', 16.4, 14, 'up'], ['cucinaOc', 13.6, 6.6, 'left']];
const CHE = [['uno', 'Comincia', 'Mettersi sulla casella uno?'], ['treno', 'Aspetta', 'Aspettare il treno, insieme a Leandra?'], ['scala', 'Sali', 'Prendere la scala? O scendere, a seconda.'], ['secchio', 'Pensa', 'Dire a Pancrazia che cosa c\'è scritto nella regola?'], ['cartellino', 'Leggi', 'Leggere il cartellino della sedia impagliata?'], ['piatti', 'Siediti', 'Sedersi a tavola?']];
const scena = run => async C => {
  const n = attoOc(); C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (run !== R.apertura) S.flags.attoOc = n + 1; S.party = ['zelindaOc']; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoOc()]); S.obj = OBIETTIVI68[attoOc()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = R.passi.map(scena);
const mancano = n => Object.keys(COSE68[n]).filter(k => !vistoOc(k)).length, segna = k => { (S.flags.visOc ||= {})[k] = 1; };
const parte = async C => {
  const n = attoOc(), m = mancano(n), q = CHE[n][2]; if (n === 3 && !vistoOc('regolamento')) return D(C, 'zelindaOc n| (Dal secchio non si esce. Ma se c\'è una regola, da qualche parte sarà scritta.)');
  if (await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C);
};
const guarda = k => async C => { const prima = !vistoOc(k); await D(C, COSE68[attoOc()][k][1]); segna(k); if (!prima || CHE[attoOc()][0] !== k) return; C.W.stage.prop(k).act = { l: CHE[attoOc()][1], run: parte }; if (k === 'secchio' && !vistoOc('regolamento')) return; if (await C.choose(CHE[attoOc()][2], ['Sì', 'Non ancora']) === 0) return PASSI[attoOc()](C); };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE68[n][k]; await D(C, vistoOc(v) ? q.b : q.a); segna(v); if (k === 'settimiaOc') C.remove(k); };
const POSTI = [{ conteOc: [17, 8.6, 'left'], pancraziaOc: [6.6, 13.6, 'left'] }, { leandraOc: [16, 10.4, 'down'], pancraziaOc: [10.6, 12.4, 'left'] }, { abelardoOc: [20.4, 14.4, 'right'], pancraziaOc: [6.6, 15.8, 'right'] }, { tibaldoOc: [20, 11.6, 'left'] }, { settimiaOc: [23, 9.7, 'left', 'sit'], pancraziaOc: [14.4, 14.6, 'right'], tibaldoOc: [18.6, 14.8, 'left'] }, { ernestaOc: [5.6, 6.4, 'up'] }];
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit }, libero = m => qui() && !muto && !S.flags.finita && m === DOVE[attoOc()][0];
STORY.npcs = m => { if (!qui()) return una.npcs(m); if (!libero(m)) return []; const n = attoOc(); return Object.keys(POSTI[n]).filter(k => k !== 'settimiaOc' || !vistoOc('t4settimiaOc')).map(k => { const [x, y, dir, pose] = POSTI[n][k]; return { look: k, id: k, x, y, dir, ...(pose && { pose }), ...(k === 'pancraziaOc' && { cre: 'ocaNOc' }), talk: parla(n, k) }; }); };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (libero(m)) { const n = attoOc(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI68[n]; if (n === 1 && !W.stage.prop('treno')) W.stage.addProp('panchinaOc', 19.6, 11.6, { id: 'treno' }); for (const k in COSE68[n]) P(k, 'Guarda', guarda(k)); const [id, l] = CHE[n]; if (!COSE68[n][id] || vistoOc(id)) P(id, l, parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.oca = async W => { for (const k of ['zelindaOc', 'pancraziaOc', 'tibaldoOc']) addMember(k, 8); S.party = ['zelindaOc']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
