// Bandiera gialla: dove e quando succedono le scene di story69.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene68.js';
import { palco } from './scene3.js';
import './looks69.js';
import './chars69.js';
import './maps69.js';
import * as R from './story69.js';
const { PALCHI69, NOMI69, OBIETTIVI69, COSE69, GENTE69, attoQr, vistoQr, vivoQr, genteQr } = R;
Object.assign(STORY.names, NOMI69);
const qui = () => S.storia === 'bandiera', TUTTI = ['eleonoraQr', 'gusmanoQr', 'nibbiaQr', 'zeffirinoQr'], SED = { pose: 'sit' }; let muto = false; // durante una scena la gente la sceglie il palco
// Un palco senza chi non c'è più
const pal = o => async C => palco({ buio: 1, dir: 'right', ...o, cast: (o.cast || []).filter(c => vivoQr(c[0])) })(C), metti = (...L) => C => { for (const [k, x, y] of L) C.W.stage.addProp(k, x, y, {}); };
const MOLO = [['breraQr', 36.2, 10, 'left'], ['remoQr', 38.4, 8.4, 'left', { id: 'g1' }], ['torciaQr', 38.8, 11.6, 'left', { id: 'g2' }], ['morganteQr', 40, 10, 'left']], PRUA = { x: 23.4, y: 10, cam: [24, 9.4] };
Object.assign(PALCHI69, {
  arrivo: pal({ map: 'ponteQr', ...PRUA, cast: [['ombrettaQr', 24.8, 9, 'right'], ['leopoldaQr', 22, 8.2, 'right', SED], ...MOLO] }),
  consulto: pal({ map: 'ponteQr', x: 16.6, y: 10.4, cam: [15.4, 9.6], dir: 'left', cast: [['ombrettaQr', 13.4, 11.4, 'right'], ['zeffirinoQr', 16.2, 12.2, 'left']] }),
  corsia: pal({ map: 'sottoQr', x: 12, y: 8, dir: 'left', cam: [9.8, 7.4], cast: [['leopoldaQr', 4.4, 6.2, 'right', SED], ['ombrettaQr', 8.6, 6.4, 'right', SED], ['eligioQr', 9.6, 11.4, 'up', SED]] }),
  torce: pal({ map: 'ponteNQr', x: 20, y: 10.6, cam: [22, 9.6], cast: [['nibbiaQr', 22.4, 8.6, 'right'], ['gusmanoQr', 18.6, 8.8, 'right'], ['morganteQr', 24.8, 10.8, 'left']] }),
  rivolta: pal({ map: 'ponteAQr', x: 16.6, y: 10.4, dir: 'left', cam: [15.4, 9.8], cast: [['sestilioQr', 13.4, 10.8, 'right'], ['marinaioQr', 11.8, 12.2, 'right', { id: 'm1' }], ['marinaioQr', 11.6, 10, 'right', { id: 'm2' }], ['zeffirinoQr', 16.4, 12.6, 'left']] }),
  rivoltaG: pal({ map: 'ponteAQr', x: 15.8, y: 10.6, dir: 'left', cam: [15, 9.4], cast: [['sestilioQr', 13.6, 10.4, 'right', SED], ['marinaioQr', 11.8, 9, 'right', { id: 'm1', ...SED }], ['marinaioQr', 12.4, 12.4, 'right', { id: 'm2', ...SED }]] }),
  sacchi: pal({ map: 'stivaQr', x: 11, y: 8.8, dir: 'left', cam: [9.8, 7.8], cast: [['zeffirinoQr', 8, 8.8, 'right'], ['gusmanoQr', 11.2, 6.8, 'left']] }),
  megafono: pal({ map: 'ponteAQr', ...PRUA, cast: [['sestilioQr', 24.6, 11.4, 'left'], ...MOLO] }),
  fame: pal({ map: 'ponteNQr', x: 20.6, y: 10, cam: [21.6, 9.4], cast: [['morganteQr', 23.8, 10.4, 'left'], ['torciaQr', 24.6, 8.4, 'left', { id: 'g1' }], ['torciaQr', 24.4, 12, 'left', { id: 'g2' }], ['gusmanoQr', 19, 11.8, 'right']] }),
  fameG: pal({ map: 'ponteNQr', x: 20.4, y: 10.4, cam: [20.8, 9.6], cast: [['morganteQr', 22.4, 10.2, 'left', SED], ['gusmanoQr', 18.4, 11.6, 'right']] }),
  alba: pal({ map: 'ponteAQr', ...PRUA, cast: [['ombrettaQr', 21.6, 9, 'right'], ['sestilioQr', 24.6, 11.4, 'left'], ['nibbiaQr', 21.8, 11.8, 'right'], ...MOLO], prima: metti(['carrettoQr', 38, 13]) }),
  molo: pal({ map: 'moloQr', x: 15.4, y: 11, cam: [14.6, 11.4], cast: [['eligioQr', 13.8, 14.2, 'left'], ['gusmanoQr', 10, 12.6, 'right'], ['remoQr', 18.4, 12.4, 'right', { id: 'g1' }]] }),
  corsiaTerra: pal({ map: 'corsiaTQr', x: 15.2, y: 7.4, cam: [14.6, 7.2], cast: [['breraQr', 12.8, 7.2, 'right'], ['remoQr', 18.4, 6.4, 'left', { id: 'g1', ...SED }]] }),
  inMare: pal({ map: 'ponteAQr', ...PRUA, cast: [['zeffirinoQr', 21.6, 11.6, 'right'], ['gusmanoQr', 24.8, 11, 'right'], ['ombrettaQr', 21.6, 8.6, 'right'], ['sestilioQr', 19.8, 10, 'right'], ...MOLO], prima: metti(['sacchiQr', 23, 7.4]) }),
  partenza: pal({ map: 'ponteAQr', x: 9.8, y: 10.6, dir: 'left', cam: [9.4, 9.6], cast: [['nibbiaQr', 7, 10.8, 'right']] }),
  solaMolo: pal({ map: 'moloCQr', x: 11.4, y: 11, cam: [13, 10.6], cast: [['breraQr', 15.4, 11, 'left'], ['remoQr', 18, 10, 'left', { id: 'g1' }], ['bimbaQr', 18.4, 12, 'left', { id: 'g2' }], ['morganteQr', 19.6, 11, 'left']], prima: metti(['sediaQr', 10, 11.6], ['pentolaQr', 11.8, 12.2]) }),
  nottiMolo: pal({ map: 'moloNQr', x: 12.4, y: 12.2, cam: [13.6, 11.4], cast: [['breraQr', 16.4, 12.2, 'left', SED]], prima: C => { metti(['pentolaQr', 10, 12.6])(C); C.W.hero.pose = 'sit'; } }),
  aperto: pal({ map: 'moloGQr', x: 14, y: 11.4, dir: 'left', cam: [13.6, 11.4], cast: [['breraQr', 16.6, 10.4, 'left'], ['eligioQr', 13.6, 14.4, 'left'], ['zeffirinoQr', 16.4, 12.6, 'left'], ['leopoldaQr', 18.4, 11.4, 'left'], ['ombrettaQr', 10.4, 11, 'right'], ['bimbaQr', 19.4, 13, 'left']] }),
});
const DOVE = [['ponteQr', 16, 10.4, 'down'], ['sottoQr', 14, 7.4, 'left'], ['stivaQr', 17.4, 9, 'up'], ['ponteNQr', 17, 10.6, 'right']];
const CHE = [['botola', 'Scendi', 'Scendere, e preparare la prima notte?'], ['lume', 'Accendi', 'Accendere la lampada, e preparare la seconda notte?'], ['sacco', 'Guarda dentro', 'Fermarsi qui, e cercare di capire?'], ['corda', 'Fai la guardia', 'Restare di guardia per l\'ultima notte?']];
const scena = run => async C => {
  const n = attoQr(); C.scene(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (run !== R.apertura) S.flags.attoQr = n + 1; S.party = ['eleonoraQr']; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoQr()]); S.obj = OBIETTIVI69[attoQr()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = R.passi.map(scena);
const mancano = n => Object.keys(COSE69[n]).filter(k => !vistoQr(k)).length;
const parte = async C => { const n = attoQr(), m = mancano(n), q = CHE[n][2]; if (await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE69[attoQr()][k][1]); (S.flags.visQr ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE69[n][k], t = vistoQr(v) ? q.b : q.a; await D(C, typeof t === 'function' ? t() : t); (S.flags.visQr ||= {})[v] = 1; };
const POSTI = [{ ombrettaQr: [7.6, 9, 'left'], leopoldaQr: [22.8, 9, 'right', SED], eligioQr: [18, 12.4, 'up', SED], gusmanoQr: [13.8, 12.6, 'up'] }, { sestilioQr: [19.4, 9.6, 'left'], leopoldaQr: [4.4, 6.4, 'right', SED], zeffirinoQr: [19.6, 6.6, 'left'] }, { sestilioQr: [23.4, 7.4, 'left'], nibbiaQr: [16.4, 7.4, 'up'], gusmanoQr: [11.6, 9.8, 'right'] }, { zeffirinoQr: [20, 9, 'down', SED], sestilioQr: [21.4, 11.8, 'up'], leopoldaQr: [5.6, 11, 'right', SED], eligioQr: [17.4, 12.8, 'up', SED] }];
// Chi deve essere lì perché una cosa si possa guardare: nibbia e zeffirino parlano, e non stanno sempre in giro
const COMPARSE = [[['nibbiaQr', 19.8, 8.4, 'left']], [['nibbiaQr', 20.4, 10.6, 'right']], [], [['nibbiaQr', 10.8, 11, 'left']]];
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit }, libero = m => qui() && !muto && !S.flags.finita && m === DOVE[attoQr()][0];
STORY.npcs = m => { if (!qui()) return una.npcs(m); if (!libero(m)) return []; const n = attoQr(); return [...genteQr(n).map(k => { const [x, y, dir, o] = POSTI[n][k]; return { look: k, id: k, x, y, dir, ...o, talk: parla(n, k) }; }), ...COMPARSE[n].map(([k, x, y, dir]) => ({ look: k, id: k, x, y, dir, talk: async C => D(C, `nibbiaQr n| ${SALUTI[n]}`) }))]; };
const SALUTI = ['Da lassù si vede tutto il porto. Ci guardano come si guarda un cane che non si conosce.', 'Generale lo butto a mare io, dopo. Con un sasso, come i capitani.', '', 'Se le serve la lancia, è pronta. L\'ho asciugata col mio maglione.'];
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (libero(m)) { const n = attoQr(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI69[n]; for (const k in COSE69[n]) P(k, 'Guarda', guarda(k)); P(CHE[n][0], CHE[n][1], parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.bandiera = async W => { for (const k of TUTTI) addMember(k, 8); S.party = ['eleonoraQr']; S.flags.salQr = { ...R.PRIMA }; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
