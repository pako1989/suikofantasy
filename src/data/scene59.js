// Le seconde scelte: dove e quando succedono le scene di story59.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene58.js';
import { palco } from './scene3.js';
import { REGOLE } from '../abiti.js';
import './looks59.js';
import './chars59.js';
import '../coreo59.js';
import './maps59.js';
import * as R from './story59.js';
const { PALCHI59, NOMI59, OBIETTIVI59, CHIEDE59, COSE59, GENTE59, attoSz, vistoSz, quartoSz } = R;
Object.assign(STORY.names, NOMI59);
const qui = () => S.storia === 'scelte', LV = 9;
let muto = false; // durante una scena la gente la sceglie il palco
// I costumi: chi li porta, e quando. In cripta due se li sono tolti; se le armature sono diventate una catena non li porta più nessuno
const CON = { argiaSz: 'argiaESz', gaudenzioSz: 'gaudenzioESz', tolomeoSz: 'tolomeoESz', settimioSz: 'settimioESz', eustachioSz: 'eustachioESz' };
REGOLE.push(k => {
  if (!qui() || !CON[k] || !S.flags?.vestSz || S.flags.finSz) return; const f = S.flags, giu = S.map === 'criptaSz';
  if (k === 'eustachioSz') return f.vaSz && attoSz() >= 4 && !f.fusoSz ? CON[k] : undefined; if (f.fusoSz && attoSz() >= 4) return; if (giu && (k === 'tolomeoSz' || k === 'settimioSz')) return;
  if (k === 'tolomeoSz' && f.veroSz) return 'tolomeoVSz'; return CON[k];
});
const pal = o => palco({ buio: 1, ...o }), Q = () => quartoSz();
const noi = (a, b, c) => [['gaudenzioSz', ...a], ['tolomeoSz', ...b], ['settimioSz', ...c]];
const FUORI = { map: 'fuoriSz', x: 12.4, y: 9.4, dir: 'down', cam: [14, 10.4] }, conQ = (...L) => C => { C.spawn(Q(), ...L); };
Object.assign(PALCHI59, {
  lavatoio: pal({ map: 'lavatoioSz', x: 11.4, y: 9.6, dir: 'right', cam: [12, 8.8], cast: [['eustachioSz', 17.4, 10.4, 'left']] }),
  balcone: pal({ map: 'balconeSz', x: 11.4, y: 9, dir: 'down', cam: [11.8, 8.4], cast: [...noi([9, 8.6, 'down'], [14, 8.8, 'down'], [16.4, 8.4, 'down']), ['eustachioSz', 12.6, 6.8, 'down']] }),
  porta1: pal({ map: 'portaSz', x: 12.4, y: 11, dir: 'right', cam: [14, 10.2], cast: [...noi([10.6, 12.4, 'right'], [11, 9.6, 'right'], [9.2, 10.8, 'right']), ['fanteSz', 16.4, 10.6, 'left'], ['balestraSz', 18, 9.2, 'left'], ['fanteSz', 17.8, 12, 'left', { id: 'fante2' }]] }),
  porta2: pal({ map: 'portaSz', x: 13.4, y: 11, dir: 'down', cam: [13.4, 10.4], cast: [...noi([11, 10.4, 'right'], [15.8, 10.4, 'left'], [15, 12.6, 'up']), ['eustachioSz', 11.4, 12.8, 'up']] }),
  consiglio: pal({ map: 'piazzaSz', x: 19.4, y: 13, dir: 'left', cam: [17.6, 12.4], cast: [...noi([15.4, 13.8, 'right'], [16.8, 11.8, 'right'], [20.6, 11.8, 'left']), ['eustachioSz', 17.4, 14.8, 'up']] }),
  mulino: pal({ map: 'mulinoSz', x: 12.6, y: 10, dir: 'right', cam: [13.6, 10], cast: [...noi([9.4, 11.2, 'right'], [11, 12.6, 'right'], [10.6, 9.4, 'right']), ['balestraSz', 17.6, 10.4, 'left'], ['fanteSz', 18.6, 12.2, 'left']] }),
  mulino2: pal({ map: 'mulinoSz', x: 13.4, y: 11, dir: 'right', cam: [13.4, 10.4], cast: noi([11, 10.2, 'right'], [15.6, 12, 'left'], [11.6, 12.6, 'right']) }),
  bomba1: pal({ map: 'campoSz', x: 15.4, y: 13.6, dir: 'right', cam: [16.4, 12.8], cast: [...noi([16.4, 15.4, 'right'], [13.4, 12.4, 'right'], [13.6, 14.8, 'right']), ['brugoSz', 18.4, 12.2, 'left']] }),
  bomba2: pal({ map: 'campoSz', x: 14.8, y: 13, dir: 'right', cam: [16, 12.8], cast: [...noi([15, 15.2, 'right'], [12.6, 12.2, 'right'], [12.6, 14.6, 'right']), ['brugoSz', 17.6, 12.4, 'right']] }),
  corvara: pal({ map: 'campoSz', x: 12.6, y: 12.6, dir: 'right', cam: [13.6, 11.8], cast: [...noi([9.8, 13.4, 'right'], [10.4, 11.4, 'right'], [11.4, 14.8, 'right']), ['corvaraSz', 15, 12.2, 'left'], ['fanteSz', 17.4, 10.8, 'left'], ['balestraSz', 17.6, 13.4, 'left']] }),
  cripta1: pal({ map: 'criptaSz', x: 11.4, y: 9.4, dir: 'right', cam: [12, 8.6], cast: [...noi([8.8, 8.6, 'right'], [9.4, 11, 'right'], [14.2, 7.8, 'left']), ['eustachioSz', 14.2, 11, 'left']] }),
  piazzaV: pal({ map: 'piazzaVSz', x: 13.4, y: 12, dir: 'down', cam: [13.4, 12.4], cast: [['gaudenzioSz', 11, 11.4, 'down'], ['tolomeoSz', 15.8, 11.4, 'down'], ['cesarinaSz', 11.4, 14.6, 'up'], ['menicoSz', 13.4, 15.2, 'up'], ['sabinaSz', 16.4, 14.4, 'left'], ['eustachioSz', 18.4, 12.2, 'left']], prima: C => { if (!S.flags.vaSz) C.spawn('settimioSz', 8.8, 12.8, 'right'); } }),
  sotto: pal({ ...FUORI, x: 6, y: 15.6, cam: [14, 11], cast: [['corvaraSz', 14, 11.4, 'up'], ['fanteSz', 11.4, 15, 'up'], ['balestraSz', 16.4, 15, 'up'], ['fanteSz', 14, 15.6, 'up', { id: 'fante2' }]], soli: 1 }),
  mura1: pal({ map: 'bastioneSz', x: 12.6, y: 9, dir: 'down', cam: [12.8, 8.4], cast: [['cesarinaSz', 10, 8.6, 'down'], ['menicoSz', 14.4, 9.2, 'down'], ['gaudenzioSz', 8, 7.4, 'down'], ['tolomeoSz', 16.6, 7.6, 'down']], prima: conQ(18.4, 8.8, 'down') }),
  fuori1: pal({ ...FUORI, cast: [['gaudenzioSz', 10, 9.6, 'down'], ['tolomeoSz', 15.4, 8.6, 'down'], ['corvaraSz', 14, 12.4, 'up'], ['fanteSz', 11.6, 15, 'up'], ['balestraSz', 16.4, 15, 'up']], prima: conQ(17.4, 9.8, 'down') }),
  fuori2: pal({ ...FUORI, x: 12.8, y: 10, cast: [['gaudenzioSz', 10.4, 11, 'down'], ['tolomeoSz', 17.6, 10.4, 'down'], ['corvaraSz', 14.2, 12, 'up', { pose: 'sit' }], ['fanteSz', 12, 15.2, 'up'], ['balestraSz', 16.4, 15.2, 'up']], prima: conQ(16, 8.8, 'down') }),
  fineN: pal({ map: 'guardNSz', x: 9, y: 8.6, dir: 'right', cam: [10.4, 8.6], cast: [['tolomeoSz', 11.4, 8, 'left'], ['cesarinaSz', 13, 11, 'left']] }),
  fineN2: pal({ map: 'balconeFSz', x: 13, y: 8.4, dir: 'right', cam: [13.4, 8.4] }),
  fineS: pal({ map: 'guardSSz', x: 9.4, y: 8, dir: 'left', cam: [10.4, 8], cast: [['eustachioSz', 12.4, 8.6, 'left']] }),
  fineF: pal({ map: 'piazzaFSz', x: 12.4, y: 11, dir: 'right', cam: [14, 11.4], cast: [['cesarinaSz', 17.2, 11, 'left'], ['tolomeoSz', 11, 13, 'up'], ['menicoSz', 15.2, 13.4, 'up'], ['gaudenzioSz', 9.6, 10.6, 'right']] }),
});
const DOVE = [['guardSz', 10.4, 9.4, 'up'], ['piazzaSz', 14, 12.6, 'up'], ['campoSz', 14, 12.4, 'up'], ['criptaSz', 11, 9.4, 'up'], ['portaGSz', 14, 11.4, 'down']], ESCI = ['balcone59', 'gora59', 'bomba59', 'scala59', 'sportello59'], TASTI = ['Esci', 'Scendi', 'La bombarda', 'Sali', 'Apri'];
const squadra = L => { const lv = Math.max(LV, ...Object.values(S.roster).map(m => m.lv)); for (const k of L) { if (!S.roster[k]) addMember(k, lv); else if (S.roster[k].lv < lv) { S.roster[k].lv = lv; S.roster[k].xp = 0; } } S.party = [...L]; healAll(); };
const sola = () => { S.party = ['argiaSz']; };
const scena = run => async C => {
  let tema = null; const n = attoSz(), Z = Object.assign(Object.create(C), { music: m => { tema = m; C.music(m); }, battle: async (k, o) => { squadra(['argiaSz', 'gaudenzioSz', 'tolomeoSz', quartoSz()]); delete S.flags.fama; const r = await C.battle(k, o); if (S.flags.fama !== undefined) S.flags.famaSz = Math.round(20 + S.flags.fama * .55); sola(); C.music(tema); return r; } });
  C.scene(); muto = true; try { if (run === R.passi[4]) S.flags.attoSz = 4; await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (run === R.apertura) { S.flags.vestSz = 1; S.flags.famaSz = 40; } else S.flags.attoSz = n + 1; await C.fade(1, 450); C.goto(...DOVE[attoSz()]); S.obj = OBIETTIVI59[attoSz()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = R.passi.map(scena);
const mancano = n => Object.keys(COSE59[n]).filter(k => !vistoSz(k)).length;
const parte = async C => { const n = attoSz(), m = mancano(n); if (await C.choose(m ? `${CHIEDE59[n]} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : CHIEDE59[n], ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { const t = COSE59[attoSz()][k][1]; await D(C, typeof t === 'function' ? t() : t); (S.flags.visSz ||= {})[k] = 1; C.W.sync(); };
// Fra uno scontro e l'altro la fama si raffredda. Farsi vedere conta: parlare con la gente fa salire un po' la fama, una volta a persona
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE59[n][k][vistoSz(v) ? 'b' : 'a']; await D(C, typeof q === 'function' ? q() : q); if (!vistoSz(v)) S.flags.famaSz = Math.min(100, (S.flags.famaSz ?? 40) + 1); (S.flags.visSz ||= {})[v] = 1; };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = [
  { gaudenzioSz: [5.4, 8.4, 'right'], tolomeoSz: [15.6, 8.4, 'left'], settimioSz: [15, 11, 'left'], eustachioSz: [6.4, 11, 'right'] },
  { brando: [11, 9.4, 'down'], menicoSz: [17, 11.8, 'left'], sabinaSz: [9.4, 14.8, 'right'], settimioSz: [21.4, 11.8, 'left'] },
  { fanteSz: [20.4, 11, 'left'], gaudenzioSz: [12.8, 14.4, 'up'], tolomeoSz: [7, 11, 'right'], settimioSz: [9.4, 14.4, 'up'] },
  { gaudenzioSz: [6.2, 8.8, 'left'], tolomeoSz: [8.4, 11, 'right', { pose: 'sit' }], settimioSz: [15.8, 7.4, 'left'], eustachioSz: [14, 11, 'left'] },
  { gaudenzioSz: [10.6, 9, 'down'], tolomeoSz: [20.6, 10.6, 'left'], quarto: [17, 12.8, 'left'], menicoSz: [11.4, 13.4, 'up'] },
];
const tutti = n => [...Object.keys(GENTE59[n]).map(k => [k === 'quarto' ? quartoSz() : k, POSTI[n][k], parla(n, k)]), ...(n === 4 ? [['sabinaSz', [6.4, 12.4, 'right'], guarda('ditali')]] : [])];
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || m !== DOVE[attoSz()][0] ? [] : tutti(attoSz()).map(([look, [x, y, dir, o], talk]) => ({ look, x, y, dir, talk, ...o }));
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita && m === DOVE[attoSz()][0]) { const n = attoSz(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI59[n]; for (const k in COSE59[n]) P(k, 'Guarda', guarda(k)); P(ESCI[n], TASTI[n], parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.scelte = async W => { addMember('argiaSz', LV); sola(); healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
