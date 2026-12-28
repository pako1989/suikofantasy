// Contatevi: dove e quando succedono le scene di story50.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene49.js';
import { palco } from './scene3.js';
import './looks50.js';
import './chars50.js';
import '../coreo50.js';
import './maps50.js';
import * as R from './story50.js';
const { PALCHI50, NOMI50, OBIETTIVI50, COSE50, GENTE50, TUTTI50, attoFl, vivo, vistoFl } = R;
Object.assign(STORY.names, NOMI50);
// Il prigioniero ha il nome che gli hanno dato, finché non si capisce quello vero
Object.defineProperty(STORY.names, 'sorenFl', { get: () => S.flags?.elekFl ? 'Elek' : 'Sòren', enumerable: true, configurable: true });
const qui = () => S.storia === 'fila', EROE = 'tulliaFl';
let muto = false; // durante una scena la gente la sceglie il palco
// Con chi si combatte: gli altri aspettano fuori squadra. Tutti allo stesso livello
const SCONTRO = { crestaFl: () => ['folcoFl', 'ornellaFl'], lagoFl: () => ['sorenFl', 'folcoFl'], varnSFl: () => ['sorenFl', 'ornellaFl', 'mirellaFl'], varnFl: () => ['folcoFl', 'ornellaFl', 'mirellaFl', 'sorenFl'] };
const squadra = (...L) => { const lv = Math.max(9, ...Object.values(S.roster).map(m => m.lv)); for (const k of L) { if (!S.roster[k]) addMember(k, lv); else if (S.roster[k].lv < lv) { S.roster[k].lv = lv; S.roster[k].xp = 0; } } S.party = [...L]; healAll(); };
// Chi è in scena: posti per nome, e chi non c'è più non compare
const pal = o => async C => { const cast = (o.gente || []).filter(([k]) => !TUTTI50.includes(k) || vivo(k) || o.anche?.includes(k)); return palco({ buio: 1, ...o, cast: [...cast, ...(o.cast || [])] })(C); };
// La fila, nell'ordine che si è scelto: due righe vicine, chi apre a destra
const inFila = (n, o) => async C => { const L = (S.flags.fileFl?.[n] || TUTTI50).filter(vivo).slice(1), [cx, cy] = o.cam; return palco({ buio: 1, ...o, x: cx + 2.2, y: cy, dir: 'right', cast: L.map((k, i) => [k, cx + 1.4 - i * .72, cy + (i % 2 ? 0 : 1.1), 'right']) })(C); };
const SED = { pose: 'sit' }, CASA = [['folcoFl', 8.4, 6.8, 'right'], ['ornellaFl', 7.7, 8.6, 'right'], ['nevioFl', 7.7, 10.6, 'right'], ['mirellaFl', 13.2, 10.2, 'left'], ['guidoFl', 12, 11, 'up', SED], ['cescoFl', 9.4, 10.8, 'up'], ['sorenFl', 13.2, 8.2, 'left']];
const DAVANTI = (cx, cy) => [['folcoFl', cx - 1.4, cy - .2, 'right'], ['ornellaFl', cx - 2.6, cy + .6, 'right'], ['nevioFl', cx - 3.2, cy - .9, 'right'], ['mirellaFl', cx - 1.7, cy + 1.7, 'right'], ['cescoFl', cx + .7, cy + 1.8, 'right'], ['sorenFl', cx - 3, cy + 1.9, 'right']];
const LEGGE = [['folcoFl', 12, 7.4, 'left'], ['ornellaFl', 7.4, 9.6, 'right'], ['nevioFl', 6.6, 7.8, 'right'], ['mirellaFl', 13.4, 10, 'left'], ['cescoFl', 10.6, 11, 'up'], ['sorenFl', 13.8, 8.2, 'left']];
Object.assign(PALCHI50, {
  inizio: pal({ map: 'casermaFl', x: 10.4, y: 8, dir: 'down', cam: [10.4, 8.8], gente: CASA }),
  cresta: inFila(0, { map: 'crestaFl', cam: [15, 8] }),
  dopoCresta: pal({ map: 'crestaFl', x: 14.6, y: 8, dir: 'right', cam: [15.4, 8.4], gente: [['folcoFl', 13.2, 8.8, 'right'], ['ornellaFl', 13.6, 7, 'right'], ['guidoFl', 12.4, 7.6, 'right'], ['sorenFl', 17, 8.2, 'right', SED]], cast: [['chiaraFl', 18.2, 8.2, 'left', { pose: 'spento', solid: 0 }]] }),
  ponte: inFila(0, { map: 'crestaFl', cam: [22, 8.6] }),
  mattino: pal({ map: 'grottaFl', x: 11, y: 10.2, dir: 'right', cam: [12, 10], env: 'mattina', gente: [['guidoFl', 14.6, 8.8, 'down', SED], ['folcoFl', 9.4, 9.6, 'right'], ['ornellaFl', 13.8, 10.8, 'up'], ['nevioFl', 9.6, 11.4, 'right'], ['mirellaFl', 15.4, 10, 'left'], ['cescoFl', 12.6, 12, 'up'], ['sorenFl', 15, 11.8, 'left']], prima: C => { C.W.stage.props = C.W.stage.props.filter(p => p.k !== 'tombaFl'); } }),
  lago: inFila(1, { map: 'lagoFl', cam: [15.6, 9] }),
  riva: inFila(1, { map: 'lagoFl', cam: [25, 9] }),
  verita: pal({ map: 'cantonieraFl', x: 10.2, y: 7, dir: 'right', cam: [10.4, 8.6], gente: LEGGE }),
  fuori: pal({ map: 'sogliaFl', x: 12.6, y: 9.6, dir: 'right', cam: [14, 9.6], gente: [['sorenFl', 12, 10.8, 'right'], ['folcoFl', 11, 9.2, 'right'], ['ornellaFl', 10.6, 11.6, 'right'], ['mirellaFl', 11.4, 8, 'right'], ['cescoFl', 12.6, 12, 'right'], ['nevioFl', 10.2, 10.2, 'right']], cast: [['varnFl', 15.8, 9.6, 'left'], ['cacciaFl', 17.2, 8.2, 'left', { id: 'u1' }], ['cacciaFl', 17.4, 11, 'left', { id: 'u2' }]] }),
  fuori2: pal({ map: 'sogliaFl', x: 12.4, y: 10.6, dir: 'right', cam: [14, 9.8], gente: [['folcoFl', 13.8, 9.4, 'right'], ['sorenFl', 14.8, 11, 'up'], ['ornellaFl', 10.8, 11.4, 'right'], ['mirellaFl', 11.4, 8.6, 'right'], ['cescoFl', 12.4, 12, 'right'], ['nevioFl', 10.6, 9.6, 'right']], cast: [['varnFl', 15.8, 9.4, 'left'], ['cacciaFl', 17.2, 8.2, 'left', { id: 'u1' }], ['cacciaFl', 17.4, 11, 'left', { id: 'u2' }]] }),
  canalone: async C => { const k = S.flags.persiFl?.[2]; return pal({ map: 'canaloneFl', x: 12.2, y: 8.4, dir: 'right', cam: [13, 8.4], gente: [[k, 14, 8.4, 'left'], ...DAVANTI(12.6, 8).filter(p => p[0] !== k)] })(C); },
  fondo: pal({ map: 'prato50Fl', x: 13, y: 9, dir: 'right', cam: [14.4, 9.2], gente: DAVANTI(13.4, 9), cast: [['varnFl', 17.4, 9, 'left']] }),
  valle: pal({ map: 'paeseFl', x: 13.4, y: 12, dir: 'right', cam: [14.2, 11.4], gente: DAVANTI(13.8, 12), cast: [['ostessaFl', 16.2, 11.8, 'left'], ['bandaFl', 17.4, 10, 'left', { id: 'b1' }]] }),
  piazza2: pal({ map: 'paeseFl', x: 14, y: 11, dir: 'down', cam: [14, 11.8], gente: [['folcoFl', 12.6, 11.4, 'down'], ['cescoFl', 15.4, 11.2, 'down'], ['sorenFl', 16.6, 12, 'left'], ['mirellaFl', 11.4, 12.2, 'right'], ['ornellaFl', 11, 10.8, 'right'], ['nevioFl', 17, 10.6, 'left']], cast: [['ostessaFl', 14, 13.4, 'up'], ['bandaFl', 12, 13.8, 'up', { id: 'b1' }]] }),
  piazza3: pal({ map: 'paeseFl', x: 13.4, y: 12, dir: 'right', cam: [14.2, 11.4], gente: DAVANTI(13.8, 12), cast: [['ostessaFl', 15.4, 11.8, 'left'], ['bandaFl', 17.4, 10, 'left', { id: 'b1' }]] }),
  scuola2: pal({ map: 'scuolaFl', x: 10.4, y: 11, dir: 'up', cam: [10.4, 7.8], gente: [['folcoFl', 7, 8.8, 'up', SED], ['cescoFl', 10.4, 5.6, 'down'], ['sorenFl', 13.6, 8.8, 'up', SED]], cast: [['cacciaFl', 14.6, 9.4, 'up', { ...SED, id: 'u1' }], ['ostessaFl', 8, 9.4, 'up', SED]] }),
  statua3: pal({ map: 'monumentoFl', x: 14, y: 11.4, dir: 'up', cam: [14, 10.6], gente: [['cescoFl', 15.6, 11.6, 'left']], cast: [['ostessaFl', 11.6, 12.2, 'up'], ['bandaFl', 17.2, 12.6, 'up']] }),
  cippo1: pal({ map: 'cippoFl', x: 11, y: 10, dir: 'up', cam: [13, 9.4], gente: [['folcoFl', 13, 9.4, 'up'], ['cescoFl', 14.2, 9.6, 'up'], ['sorenFl', 15.2, 10.6, 'up'], ['ornellaFl', 10, 11, 'up'], ['mirellaFl', 12, 11.4, 'up'], ['nevioFl', 9.8, 9, 'right']], cast: [['varnFl', 16.2, 9.4, 'left']] }),
  cippo1b: pal({ map: 'cippoNFl', x: 11.6, y: 10, dir: 'right', cam: [13, 10], gente: [['folcoFl', 10.6, 10.8, 'right'], ['ornellaFl', 10, 9.4, 'right'], ['mirellaFl', 11.8, 11.8, 'right'], ['cescoFl', 12.6, 11, 'right'], ['nevioFl', 9.6, 11.8, 'right'], ['sorenFl', 14.4, 11, 'left']], cast: [['varnFl', 14.6, 9.8, 'left'], ['cacciaFl', 16, 10.6, 'left', { id: 'u1' }], ['cacciaFl', 16.2, 9, 'left', { id: 'u2' }]] }),
});
const DOVE = [['casermaFl', 10.4, 8.6, 'down'], ['grottaFl', 11, 11, 'up'], ['cantonieraFl', 10.4, 11, 'up']];
const scena = run => async C => {
  const n = attoFl(); let tema = null; const Z = Object.assign(Object.create(C), { music: m => { tema = m; C.music(m); }, battle: async (k, o) => { squadra(EROE, ...SCONTRO[k]().filter(vivo).slice(0, 2)); const r = await C.battle(k, o); squadra(EROE); C.music(tema); return r; } });
  C.scene(); muto = true; let r; try { r = await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (r === 'resta') { C.end(); return; }
  if (n < 2 && run !== R.apertura) { S.flags.attoFl = n + 1; if (!n) await mattina(Z); }
  await C.fade(1, 450); squadra(EROE); C.goto(...DOVE[attoFl()]); S.obj = OBIETTIVI50[attoFl()]; C.save(); C.end(); await C.fade(0, 500);
};
// Guido se ne va nella notte fra la prima e la seconda
const mattina = async C => { muto = true; S.flags.attoFl = 0; try { await R.mattino(C); } finally { muto = false; } (S.flags.mortiFl ||= {}).guidoFl = 1; S.flags.attoFl = 1; };
const apri = scena(R.apertura), PASSI = R.passi.map(scena), svela = scena(C => R.svela(C)), svelaL = scena(C => R.svela(C, 1));
const SERVE = [['ponte', 'lume', 'legato', 'gamba', 'piccolo'], ['ghiaccio', 'mani', 'passi', 'chiude'], ['canalone']], DOMANDE = ['Mettere tutti in fila?', 'Mettere tutti in fila per il lago?', 'Pensare alla fila per il canalone?'];
const parte = async C => { const n = attoFl(), m = SERVE[n].filter(k => !S.flags.saFl?.[k]).length; if (await C.choose(m ? `${DOMANDE[n]} ${m > 1 ? 'Qualcuno ha ancora qualcosa da dirti.' : 'Una persona ha ancora qualcosa da dirti.'}` : DOMANDE[n], ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { const t = COSE50[attoFl()][k][1]; await D(C, typeof t === 'function' ? t() : t); (S.flags.indFl ||= {})[k] = 1; if (k === 'lettera' && await C.choose('C\'è scritto: da leggere giù.', ['Lasciarla chiusa', 'Aprirla lo stesso']) === 1) return svelaL(C); };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = [
  { folcoFl: [15.6, 8.4, 'right'], ornellaFl: [8.6, 6.6, 'down'], nevioFl: [5.4, 8.4, 'down'], mirellaFl: [13.8, 11.4, 'left'], guidoFl: [12, 11.6, 'right', SED], cescoFl: [6, 11, 'right'], sorenFl: [17.6, 11.4, 'left'] },
  { folcoFl: [17, 11, 'left'], ornellaFl: [14.4, 8.8, 'left'], nevioFl: [7.4, 9.6, 'left'], mirellaFl: [5.8, 10.2, 'up'], cescoFl: [9.6, 11.6, 'right'], sorenFl: [15.4, 12.8, 'left'] },
  { folcoFl: [13, 12.2, 'left', SED], ornellaFl: [13, 9.6, 'left'], nevioFl: [7, 9.4, 'right'], mirellaFl: [16, 6.4, 'right'], cescoFl: [4.4, 10.8, 'up'], sorenFl: [12, 4.6, 'up'] },
];
const folco = async C => { if (await R.folco2(C) === 'verita') return svela(C); };
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || m !== DOVE[attoFl()][0] ? [] : Object.entries(GENTE50[attoFl()]).filter(([k]) => vivo(k)).map(([look, talk]) => { const [x, y, dir, o] = POSTI[attoFl()][look]; return { look, x, y, dir, ...o, talk: talk || folco }; });
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita && m === DOVE[attoFl()][0]) { const n = attoFl(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI50[n]; for (const k in COSE50[n]) P(k, 'Guarda', guarda(k)); P('fila50', 'In fila', parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.fila = async W => { squadra(EROE); W.enter(...DOVE[0], true); return W.run(apri); };
