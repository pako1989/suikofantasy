// Non aprite a nessuno: dove e quando succedono le scene di story36.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene35.js';
import { palco } from './scene3.js';
import './looks36.js';
import './chars36.js';
import '../coreo36.js';
import './maps36.js';
import * as R from './story36.js';
const { PALCHI36, NOMI36, VOCI36, COSE36, LAVORI, giornoMu, fatta, gelati, oggiFatto } = R;
Object.assign(STORY.names, NOMI36);
const qui = () => S.storia === 'muro';

let muto = false; // durante una scena la gente la sceglie il palco
const TRE = ['toscaMu', 'elkeMu', 'rutaMu'], QUATTRO = [...TRE, 'moseMu'];
const squadra = (...L) => { for (const k of L) addMember(k, S.roster.toscaMu?.lv || 8); S.party = L; };
// Chi è gelato non sale sul palco, salvo nei finali (o.tutti)
const pal = (o, L) => async C => { if (L) { squadra(...L); healAll(); } return palco({ ...o, buio: 1, cast: o.cast.filter(c => o.tutti || !gelati().includes(c[0])), prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C); };
const cosa = (Z, k, x, y) => Z.W.stage.addProp(k, x, y, { id: 's_' + k + x }), fuori = (Z, L, d = 'down') => L.forEach(([x, y], i) => Z.spawn('fuoriMu', x, y, d, { id: 'fu' + i }));
const FILA = [[10, 10], [11.6, 10], [13.2, 10], [14.8, 10], [16.4, 10], [18, 10], [22.4, 10], [24, 10], [25.6, 10], [27.2, 10], [28.8, 10], [30.4, 10]];
const SEI = [['bastianoMu', 17, 11.4, 'right'], ['svevaMu', 18.4, 10, 'down'], ['gerdaMu', 16.6, 13.2, 'right'], ['conteMu', 23.6, 12.8, 'left'], ['dodiciMu', 24.4, 11.2, 'left'], ['norbertoMu', 22.8, 14.4, 'left']];
Object.assign(PALCHI36, {
  arrivo: pal({ map: 'cortileMu', x: 20, y: 13.4, dir: 'up', cam: [20, 11.4], cast: [['elkeMu', 21.6, 14, 'up'], ['rutaMu', 18.4, 14.2, 'up'], ['svevaMu', 19, 9.8, 'down'], ['bastianoMu', 17.4, 10.6, 'right'], ['moseMu', 23, 9.8, 'left']] }, TRE),
  sera: pal({ map: 'cortileMu', env: 'neveT', x: 20.2, y: 11.4, dir: 'up', cam: [20.4, 11.4], cast: [['moseMu', 21.8, 9.8, 'left'], ['elkeMu', 21.4, 13, 'up'], ['rutaMu', 18.8, 13, 'up'], ...SEI] }, TRE),
  levante: pal({ map: 'torreMu', x: 11, y: 9.4, dir: 'up', cam: [11.4, 8.4], cast: [['elkeMu', 13, 9.8, 'up'], ['rutaMu', 9.2, 10, 'right']] }, TRE),
  levanteDopo: pal({ map: 'torreMu', env: 'alba', x: 11, y: 8.4, dir: 'up', cam: [11.6, 8], cast: [['elkeMu', 12.8, 7.8, 'up'], ['rutaMu', 9, 9.6, 'up']] }),
  ponente: pal({ map: 'torreMu', x: 12, y: 9.6, dir: 'left', cam: [11, 8.6], cast: [['elkeMu', 13.4, 8.4, 'left'], ['rutaMu', 13.2, 10.8, 'left']] }, TRE),
  breccia: pal({ map: 'cortileMu', env: 'neveT', x: 20, y: 12.2, dir: 'up', cam: [20.4, 10.6], cast: [['elkeMu', 21.6, 12.8, 'up'], ['rutaMu', 18.4, 13, 'up'], ['moseMu', 23, 10.6, 'left']] }, TRE),
  monta: pal({ map: 'cortileMu', env: 'neveT', x: 20, y: 11.8, dir: 'up', cam: [20.4, 10.4], cast: [['isoldeMu', 20, 8.8, 'down'], ['elkeMu', 21.6, 12.4, 'up'], ['rutaMu', 18.4, 12.6, 'up'], ['moseMu', 22.8, 10.4, 'left']] }),
  mose: pal({ map: 'stanzoneMu', x: 10.4, y: 10.2, dir: 'up', cam: [12, 8.4], cast: [['moseMu', 12.4, 9.8, 'left'], ['rutaMu', 14.8, 9.2, 'left'], ['elkeMu', 9, 11.4, 'right']] }),
  fila: pal({ map: 'fuoriMu', x: 20.2, y: 13.4, dir: 'up', cam: [20.6, 11.8], cast: [['isoldeMu', 19.4, 10, 'down'], ['ferroMu', 21, 10, 'down'], ['moseMu', 18, 12.8, 'up'], ['elkeMu', 21.8, 13.2, 'up'], ['rutaMu', 23.2, 12.6, 'left']], prima: Z => fuori(Z, FILA) }, QUATTRO),
  scelta: pal({ map: 'fuoriMu', x: 20.4, y: 12.6, dir: 'up', cam: [20.6, 11.4], cast: [['isoldeMu', 19.4, 10, 'down'], ['ferroMu', 21, 10, 'down'], ['moseMu', 18, 12.4, 'right'], ['elkeMu', 22.2, 13, 'up'], ['rutaMu', 23.2, 11.8, 'left']], prima: Z => fuori(Z, FILA) }),
  finCambio: pal({ map: 'stanzoneMu', x: 5, y: 12.4, dir: 'right', cam: [12.4, 8.2], cast: [['moseMu', 11.6, 9.8, 'right'], ['isoldeMu', 13, 9.8, 'left'], ['ferroMu', 15.4, 10.2, 'left']], prima: Z => { Z.W.hero.hidden = true; fuori(Z, [[8.6, 6], [16, 7]], 'right'); } }),
  finFila: pal({ map: 'fuoriMu', x: 19.4, y: 10.6, dir: 'down', cam: [20.4, 10.2], cast: [['elkeMu', 21, 10.6, 'down'], ['rutaMu', 17.8, 10.6, 'down'], ['bastianoMu', 22.6, 10.6, 'down'], ['dodiciMu', 16.2, 10.6, 'down'], ['conteMu', 24.2, 10.6, 'down'], ['gerdaMu', 14.6, 10.6, 'down'], ['isoldeMu', 20.2, 8.6, 'down']], tutti: 1 }),
  finVia: pal({ map: 'cortileMu', env: 'alba', x: 20, y: 17, dir: 'down', cam: [21.4, 16.6], cast: [['elkeMu', 21.6, 17.4, 'left'], ['rutaMu', 23.4, 18.6, 'left'], ['svevaMu', 18.4, 18, 'right']], tutti: 1 }),
  finPorta: pal({ map: 'finaleMu', env: 'internoN', x: 7, y: 8, dir: 'down', cam: [7, 7], cast: [] }),
  finAperta: pal({ map: 'fuoriMu', env: 'alba', x: 17.4, y: 11.4, dir: 'right', cam: [20, 10.6], cast: [['moseMu', 19.6, 11, 'right'], ['isoldeMu', 21, 11, 'left'], ['elkeMu', 18, 9.4, 'right'], ['norbertoMu', 22.6, 9.6, 'left'], ['dodiciMu', 17, 13, 'right'], ['gerdaMu', 23, 11.8, 'left'], ['rutaMu', 21.6, 13, 'up']], tutti: 1, prima: Z => { cosa(Z, 'stufaMu', 20, 8.8); fuori(Z, [[15.4, 11.4], [24.6, 12.6]], 'up'); } }),
  finTurno: pal({ map: 'fuoriMu', env: 'neveT', x: 19.6, y: 10.4, dir: 'down', cam: [20, 10.4], cast: [['svevaMu', 21.4, 10, 'left'], ['bastianoMu', 16, 10.8, 'down']], tutti: 1, prima: Z => { cosa(Z, 'stufaMu', 20, 8.8); fuori(Z, [[17.8, 10.8], [23.4, 10.8], [25, 10.8]]); } }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: () => [mappa, x, y, direzione]
const scena = (run, dopo, L) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (L) { squadra(...L); healAll(); } await C.fade(1, 450); C.goto(...dopo()); C.save(); C.end(); await C.fade(0, 500);
};
const notte = scena(R.notte, () => ['cortileMu', 20, 15, 'down'], TRE), mose = scena(R.confessione, () => ['stanzoneMu', 11, 11.6, 'down'], QUATTRO);

// ---------------------------------------------------------------- Mappe: persone, cose e inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const DOVE = { cortileMu: [['bastianoMu', 27, 12, 'left'], ['gerdaMu', 16.6, 18.4, 'down'], ['conteMu', 31, 11.4, 'up'], ['dodiciMu', 13, 12.4, 'right'], ['svevaMu', 22, 9.6, 'down']], stanzoneMu: [['norbertoMu', 8.6, 11.4, 'right']] }, FERMI = { bastianoMu: [14, 7], gerdaMu: [15.2, 7.4], conteMu: [9.6, 6.6], dodiciMu: [16.4, 7], norbertoMu: [9.4, 8], svevaMu: [10.6, 7] };
const cancello = async C => {
  if (giornoMu() === 2 && !S.flags.veroMu) return D(C, `| Il cancello è chiuso. La sbarra spaccata è per terra.\ntoscaMu n| Prima voglio sentire Mosè.`);
  if (!oggiFatto()) await D(C, `toscaMu n| C'è ancora luce. Oggi non ho riparato niente.`);
  if (await C.choose('Sta per fare buio. Chiudere il cancello e chiamare la guardia?', ['Sì, è ora', 'Non ancora']) === 0) return notte(C);
};
const lavoro = (k, prima) => async C => {
  if (fatta(k)) return D(C, R.fatto(k)); if (prima) await D(C, prima()); if (oggiFatto()) return D(C, `toscaMu n| Un lavoro al giorno. Poi le mani non chiudono più.`);
  if (await C.choose(LAVORI[k][0], ['Sì, oggi faccio questo', 'No']) !== 0) return; await C.fade(1, 500); (S.flags.opereMu ||= {})[k] = 1; S.flags.lavoroMu = giornoMu() + 1; vesti(C.W); C.sfx('smash'); await C.wait(300); await C.fade(0, 500);
  const t = LAVORI[k][1]; await D(C, typeof t === 'function' ? t() : t); C.save();
};
const T = k => C => D(C, COSE36[k]());
const COR = { cancello, bacheca: T('bacheca'), ponente: T('ponente'), levante: T('levante'), campana: lavoro('campana', () => `| La campana del forte. Tosca tira la corda. Non succede niente: manca il batacchio.`), lanterne: lavoro('lanterne', () => `| Le lanterne di levante sono qui, spente, in fila. Nessuno ha più voluto salire a rimetterle.`), parapetto: lavoro('parapetto', () => `| Assi, e un sacchetto di chiodi. Il parapetto di levante, o quello che ne resta.`) };
const NOTE = { cortileMu: COR, stanzoneMu: { brande: T('brande'), tavola: T('tavola'), stufa: lavoro('stufa', () => `| La stufa grande tira bene. Il caldo, però, se ne va tutto nel tubo, e il tubo passa dentro il muro di ponente.`) } };
const vesti = W => {
  if (W.map !== 'cortileMu') return; const st = W.stage;
  if (fatta('lanterne') && !st.prop('lucA')) for (const [i, x] of [[0, 26.4], [1, 31.4], [2, 35.4]]) st.addProp('lanternaAMu', x, 8.42, { id: 'luc' + 'ABC'[i] });
  if (fatta('parapetto') && !st.prop('assi')) st.addProp('parapettoMu', 35.6, 9.8, { id: 'assi' });
};
STORY.npcs = m => {
  if (!qui()) return una.npcs(m); const L = []; if (muto) return L; const N = (look, x, y, dir, run) => L.push({ look, x, y, dir, talk: run }), giu = gelati();
  for (const [k, x, y, d] of DOVE[m] || []) if (!giu.includes(k)) N(k, x, y, d, C => D(C, VOCI36[k]()));
  if (m === 'stanzoneMu') {
    for (const k of giu) N(k, ...FERMI[k], 'down', C => D(C, R.gelatoVoce(k)));
    N('moseMu', 12.4, 9.8, 'down', C => giornoMu() === 2 && !S.flags.veroMu ? mose(C) : D(C, VOCI36.moseMu())); N('rutaMu', 19.4, 8.8, 'left', C => D(C, VOCI36.rutaMu()));
  }
  if (m === 'cortileMu') N('elkeMu', 18, 11.6, 'down', C => D(C, VOCI36.elkeMu()));
  return L;
};
STORY.music = m => qui() ? m === 'cortileMu' && giornoMu() === 2 ? 'triste' : null : una.music?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.env = m => qui() ? { cortileMu: ['neve', 'grigio', 'neve'] }[m]?.[giornoMu()] || null : una.env?.(m);
STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  vesti(W); if (!muto) for (const [id, run] of Object.entries(NOTE[m] || {})) { const p = W.stage.prop(id); if (p) p.act = { l: id === 'cancello' ? 'Chiudi' : 'Guarda', run }; }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.muro = async W => { squadra(...TRE); healAll(); W.enter('cortileMu', 20, 15, 'up', true); S.obj = 'Fai un lavoro e parla con la gente, poi chiudi il cancello'; return W.run(scena(R.prologo, () => ['cortileMu', 20, 15, 'down'], TRE)); };
