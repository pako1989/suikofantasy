// Pareggio: dove e quando succedono le scene di story46.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene45.js';
import { palco } from './scene3.js';
import './looks46.js';
import './chars46.js';
import '../coreo46.js';
import './maps46.js';
import * as R from './story46.js';
const { PALCHI46, NOMI46, OBIETTIVI46, COSE46, GENTE46, giornoOt, vistoOt } = R;
Object.assign(STORY.names, NOMI46);
const qui = () => S.storia === 'esame';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
// L'aula: Ottavia davanti alla valle, gli altri intorno. Chi parla sta entro tre caselle e mezzo dal centro
const AULA = { map: 'aulaOt', x: 10, y: 10, dir: 'right', cam: [11, 9.4] }, TEA = ['teaOt', 13.6, 8.8, 'left'], PROSP = ['prospOt', 8, 10.4, 'right'], COLON = ['colonOt', 12.2, 10.2, 'left'], MALV = ['malvOt', 11.4, 11.8, 'up'];
const LINEA = [['elioOt', 13.6, 12.4, 'left'], ['truppaOt', 15, 11.6, 'left', { id: 'tr1' }], ['truppaOt', 15.2, 13.2, 'left', { id: 'tr2' }]];
Object.assign(PALCHI46, {
  aula: pal({ ...AULA, cast: [TEA, PROSP, COLON, MALV] }), aula2: pal({ ...AULA, cast: [TEA, PROSP, COLON, MALV] }), tavolo: pal({ ...AULA, y: 9.8, dir: 'up', cast: [TEA, PROSP, COLON, MALV] }),
  aula3: pal({ ...AULA, env: 'mattina', cast: [TEA, PROSP, MALV, ['elioOt', 14.4, 11.4, 'left']] }),
  corridoio: pal({ map: 'aulaOt', env: 'internoN', x: 15.4, y: 10.2, dir: 'right', cam: [16.6, 9.6], cast: [['prospOt', 14.2, 10.9, 'right'], ['attendOt', 18, 9.8, 'left'], ['attendOt', 18.4, 11.2, 'left', { id: 'at2' }]] }),
  notte: pal({ ...AULA, env: 'internoN', cast: [TEA, PROSP, COLON, MALV] }), notte2: pal({ ...AULA, env: 'internoN', cast: [TEA, PROSP, COLON, MALV] }),
  guado: pal({ map: 'guadoOt', x: 11, y: 12, dir: 'right', cam: [12.6, 11.4], cast: [['prospOt', 9.8, 13.2, 'right'], ['colonOt', 10, 10.8, 'right'], ['trincaOt', 14.6, 12, 'left'], ['mercOt', 16, 13, 'left', { id: 'me1' }], ['mercOt', 15.8, 11, 'left', { id: 'me2' }]] }),
  riva: pal({ map: 'guadoOt', env: 'mattina', x: 11.4, y: 12.4, dir: 'right', cam: [12.6, 11.6], cast: [['prospOt', 10, 13.4, 'right'], ['colonOt', 10.2, 11, 'right'], ['trincaOt', 13, 10.6, 'left'], ...LINEA] }),
});
const LIBERO = ['aulaOt', 11, 12.6, 'up'];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { addMember('prospOt', 9); S.party = ['ottaviaOt', 'prospOt']; healAll(); const r = await C.battle(k, o); healAll(); S.party = ['ottaviaOt']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...LIBERO); S.obj = OBIETTIVI46[giornoOt()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), SERE = [scena(R.sere[0], () => { S.flags.giornoOt = 1; }), scena(R.sere[1], () => { S.flags.giornoOt = 2; }), scena(R.sere[2])]; // il terzo giorno va dritto fino in fondo: non si salva a metà
const comincia = async C => { const n = giornoOt(), v = Object.keys(COSE46[n]).filter(vistoOt).length, q = ['Mostrare la prima manovra?', 'Far cominciare l\'esame?', 'Il colonnello è già seduto al tavolo. Andare da lui?'][n]; if (await C.choose(v < 3 ? `${q} ${['Non hai ancora guardato niente.', 'C\'è ancora parecchio da guardare.', 'C\'è ancora qualcosa da guardare.'][v]}` : q, ['Sì', 'Non ancora']) === 0) return SERE[n](C); };
const guarda = k => async C => { await D(C, COSE46[giornoOt()][k][1]); (S.flags.vistiOt ||= {})[k] = 1; };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = [{ teaOt: ['aulaOt', 14.6, 9.4, 'left'], prospOt: ['aulaOt', 7, 11, 'right'], malvOt: ['aulaOt', 17, 10.6, 'left'] }, { teaOt: ['aulaOt', 14.6, 9.4, 'left'], prospOt: ['aulaOt', 7, 11, 'right'], malvOt: ['corteOt', 9.6, 12.4, 'right'] }, { teaOt: ['aulaOt', 17.4, 9, 'up'], prospOt: ['aulaOt', 6.4, 6.4, 'right'] }];
STORY.npcs = m => !qui() ? una.npcs(m) : muto ? [] : Object.entries(GENTE46[giornoOt()]).filter(([k]) => POSTI[giornoOt()][k][0] === m).map(([look, talk]) => { const [, x, y, dir] = POSTI[giornoOt()][look]; return { look, x, y, dir, talk }; });
STORY.music = m => qui() ? giornoOt() === 2 ? 'cella' : m === 'corteOt' ? 'villaggio' : 'consiglio' : una.music?.(m); STORY.env = m => qui() ? giornoOt() === 2 ? { aulaOt: 'internoN', corteOt: 'notte' }[m] || null : null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto) {
    const n = giornoOt(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI46[n]; for (const k in COSE46[n]) if (k !== 'lumi') P(k, 'Guarda', guarda(k));
    if (n === 2) P('finestra', 'Guarda', guarda('lumi')); P('plastico', n === 1 ? 'Comincia' : 'Muovi', comincia);
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.esame = async W => { addMember('ottaviaOt', 9); S.party = ['ottaviaOt']; healAll(); W.enter(...LIBERO, true); return W.run(apri); };
