// Guado Secco: dove e quando succedono le scene di story40.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene39.js';
import { palco } from './scene3.js';
import './looks40.js';
import './chars40.js';
import '../coreo40.js';
import './maps40.js';
import * as R from './story40.js';
const { PALCHI40, NOMI40, OBIETTIVI40, COSE40, FERME40, notteMp, vistoMp } = R;
Object.assign(STORY.names, NOMI40);
const qui = () => S.storia === 'guado';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
// I due capitani stanno schiena contro schiena: Valmora guarda a sinistra, Kharsa a destra
const ARDI = ['ardiMp', 9.4, 9.4, 'left'], KREN = ['krenMp', 12.4, 9.4, 'right'], OSTE = ['palmiraMp', 11, 6.6, 'down'];
const DUE = [['corvoMp', 9.6, 9.6, 'right'], ['wandaMp', 11.6, 9.6, 'left']];
Object.assign(PALCHI40, {
  taverna: pal({ map: 'tavMp', x: 8.6, y: 6.6, dir: 'right', cam: [11, 8.6], cast: [OSTE, ARDI, KREN] }),
  trave: pal({ map: 'tavMp', env: 'internoN', x: 8.4, y: 6.6, dir: 'down', cam: [11, 8.6], cast: [OSTE, ARDI, KREN, ['zelMp', 13.6, 11.4, 'up']], prima: Z => { const z = Z.W.ents.find(e => e.look === 'zelMp'); if (z && (notteMp() !== 1 || S.flags.marceMp?.length !== 2)) z.hidden = true; } }),
  trave1: pal({ map: 'tavMp', env: 'internoN', x: 8.4, y: 6.6, dir: 'right', cam: [11, 8.6], cast: [['wandaMp', 9.8, 6.6, 'left'], ['palmiraMp', 12, 6.6, 'left'], ARDI, KREN, ['zelMp', 13.6, 11.4, 'up']] }),
  bivio: pal({ map: 'bivioMp', x: 11.4, y: 9, dir: 'right', cam: [12.6, 8.8], cast: [['fanteVMp', 14.6, 8.6, 'left'], ['fanteKMp', 15, 10, 'left']] }),
  tenda: pal({ map: 'tendaMp', x: 7.6, y: 8, dir: 'up', cam: [7.6, 7], cast: [] }),
  mulino: pal({ map: 'mulinoMp', x: 9.6, y: 8.4, dir: 'right', cam: [10.6, 7.8], cast: [['wandaMp', 11.6, 8, 'left'], ['zelMp', 13, 10.2, 'left']] }),
  mulinoDopo: pal({ map: 'mulinoMp', x: 9.2, y: 8.4, dir: 'right', cam: [10.6, 7.8], cast: [['wandaMp', 10.6, 10.2, 'right'], ['zelMp', 12.8, 8.8, 'left']] }),
  guado: pal({ map: 'guadoMp', x: 11, y: 11, dir: 'right', cam: [13, 9.4], cast: [['wandaMp', 10, 12, 'right'], ['ardiMp', 10.6, 6.6, 'right'], ['krenMp', 16.4, 6.6, 'left']] }),
});
const LIBERO = ['tavMp', 8, 6.8, 'down'];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { if (k === 'zelmannMp') S.party = ['corvoMp', 'wandaMp']; const r = await C.battle(k, o); healAll(); S.party = ['corvoMp']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...LIBERO); S.obj = OBIETTIVI40.giorno; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), avanza = n => () => { S.flags.notteMp = n + 1; };
// La terza notte va dritta fino in fondo: non si salva a metà
const NOTTI = [scena(R.notti[0], avanza(0)), scena(R.notti[1], avanza(1)), scena(async C => { addMember('wandaMp', 8); await R.notti[2](C); })];
const esci = async C => {
  const n = notteMp(); if (await C.choose(['Uscire? Stanotte marciano le pattuglie.', 'Uscire? Stanotte si va alla tenda delle carte.', 'Uscire? È l\'ultima notte.'][n], ['Sì', 'Non ancora']) !== 0) return; if (n !== 1) return NOTTI[n](C);
  await C.fade(1, 450); C.goto('tendaMp', 7.6, 9.4, 'up'); S.obj = OBIETTIVI40.tenda; C.save(); await C.fade(0, 500); await D(C, 'corvoMp n| Vuota. Il capitano dorme, la copista è uscita. Le cose, invece, restano sempre alzate.');
};
const mappa = async C => {
  const v = Object.keys(COSE40).filter(vistoMp).length; if (!v) return D(C, 'corvoMp n| Prima il resto. Di uno che scrive si capisce più da quello che ha intorno.');
  if (await C.choose(v < 3 ? 'C\'è ancora qualcosa da guardare. Aprire la mappa lo stesso?' : 'Aprire la mappa?', ['Sì', 'Non ancora']) === 0) return NOTTI[1](C);
};
const guarda = k => async C => { await D(C, COSE40[k][1]); (S.flags.vistiMp ||= {})[k] = 1; };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => qui() ? muto || m !== 'tavMp' ? [] : [{ look: 'palmiraMp', x: 16.6, y: 7, dir: 'down', talk: R.palmira }, { look: 'ardiMp', x: 9.4, y: 10.4, dir: 'left', talk: R.ardizzone }, { look: 'krenMp', x: 12.4, y: 10.4, dir: 'right', talk: R.krenn }, ...notteMp() === 2 ? [{ look: 'zelMp', x: 15.4, y: 13, dir: 'left', talk: R.zelmann }] : []] : una.npcs(m);
STORY.music = m => qui() ? m === 'tavMp' ? 'villaggio' : 'cella' : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto) {
    const P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; };
    if (m === 'tavMp') { S.obj = OBIETTIVI40.giorno; for (const [id, l] of Object.entries({ lavagna: 'Leggi', scala: 'Sali', camino: 'Guarda', gatto: 'Saluta' })) P(id, l, FERME40[id]); P('esci', 'Esci', esci); }
    if (m === 'tendaMp') { for (const k in COSE40) P(k, 'Guarda', guarda(k)); P('mappa', 'Apri', mappa); }
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.guado = async W => { addMember('corvoMp', 8); S.party = ['corvoMp']; healAll(); W.enter(...LIBERO, true); return W.run(apri); };
