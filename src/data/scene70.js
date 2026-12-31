// Non correre: dove e quando succedono le scene di story70.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene69.js';
import { palco } from './scene3.js';
import './looks70.js';
import './chars70.js';
import { CACCE } from './maps70.js';
import * as R from './story70.js';
import { caccia, smetti, vera } from '../caccia.js';
const { PALCHI70, NOMI70, OBIETTIVI70, COSE70, GENTE70, attoNc, vistoNc, genteNc, prese } = R;
Object.assign(STORY.names, NOMI70);
const qui = () => S.storia === 'correre', TUTTI = ['ildeNc', 'carmineNc', 'delmoNc', 'aldinaNc'], SED = { pose: 'sit' }; let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'right', ...o }), metti = (...L) => C => { for (const [k, x, y] of L) C.W.stage.addProp(k, x, y, {}); };
const FILA = [['ginestraNc', 12, 12.4, 'right', SED], ['nascostoNc', 14, 12.8, 'right', { id: 'f1', ...SED }], ['nascostoNc', 16, 13, 'right', { id: 'f2', ...SED }], ['levaNc', 18, 12.8, 'right', { id: 'f3', ...SED }], ['levaNc', 20, 12.4, 'right', { id: 'f4', ...SED }]];
const QUATTRO = [['carmineNc', 14.4, 16.4, 'up'], ['delmoNc', 19.4, 16.4, 'up'], ['aldinaNc', 12, 15.6, 'up']];
Object.assign(PALCHI70, {
  arrivo: pal({ map: 'strada70Nc', x: 15.6, y: 9.8, dir: 'left', cam: [14.4, 9.2], cast: [['vetturinoNc', 13, 9.4, 'right']] }),
  locanda: pal({ map: 'locandaNc', x: 12, y: 8, cam: [13.4, 7.6], cast: [['osvaldaNc', 14.6, 7.6, 'left'], ['delmoNc', 15.6, 9, 'left']] }),
  camera: pal({ map: 'cameraNc', x: 7.4, y: 6.6, dir: 'up', cam: [7.4, 6] }),
  preso1: pal({ map: 'borgoNNc', x: 20, y: 18.4, cam: [21.6, 17.4], cast: [['mugghioFNc', 24, 18.4, 'left']] }),
  fienile: pal({ map: 'fienileNc', x: 12, y: 8, dir: 'up', cam: [12, 7.4], cast: [['rovoNc', 14.6, 6.8, 'left'], ['nascostoNc', 8, 6.6, 'right', { id: 'h1', ...SED }], ['nascostoNc', 16.6, 9, 'left', { id: 'h2', ...SED }], ['nascostoNc', 7.6, 9, 'right', { id: 'h3', ...SED }]] }),
  ponticello: pal({ map: 'selvaNNc', x: 7, y: 28.8, cam: [8.4, 28] }),
  preso2: pal({ map: 'selvaNNc', x: 20.6, y: 18.4, cam: [22.4, 17.6], cast: [['mugghioNc', 24.6, 18.4, 'left']] }),
  carbonaia: pal({ map: 'carbonaiaNc', x: 14.6, y: 8, dir: 'left', cam: [12, 7.6], cast: [['delmoNc', 11.4, 7.4, 'right'], ['carmineNc', 9.4, 8.8, 'right'], ['osvaldaNc', 12.4, 9.4, 'right'], ['aldinaNc', 6.6, 7.2, 'right', SED], ['rovoNc', 6.4, 9.4, 'right', SED], ['nascostoNc', 16.6, 9.8, 'left', { id: 'h1', ...SED }], ['nascostoNc', 3.6, 8.4, 'right', { id: 'h2', ...SED }]] }),
  chiodo: pal({ map: 'carbonaiaNc', x: 17, y: 7.6, dir: 'right', cam: [16.4, 7], cast: [['delmoNc', 14.6, 7.8, 'right'], ['carmineNc', 13.2, 9.2, 'right'], ['aldinaNc', 11.4, 7.6, 'right']] }),
  lupi: pal({ map: 'carbonaiaNc', x: 11.4, y: 7.8, cam: [12.6, 7.6], cast: [['carmineNc', 13.4, 8.6, 'right'], ['aldinaNc', 9.6, 9, 'right'], ['delmoNc', 11, 9.6, 'right']], prima: metti(['pagliaNc', 5, 9.6]) }),
  soglia: pal({ map: 'selvaNNc', x: 41, y: 8.6, dir: 'left', cam: [40, 8.6], cast: [['delmoNc', 43, 9.6, 'left'], ['aldinaNc', 39.2, 7.4, 'left'], ['carmineNc', 45, 8.8, 'left']] }),
  cancello: pal({ map: 'lagoNNc', x: 7, y: 30, cam: [8.4, 29.6], cast: [['isottaNc', 9.6, 29.4, 'left'], ['carmineNc', 5, 31.2, 'right'], ['delmoNc', 5.4, 28.8, 'right'], ['aldinaNc', 7.2, 31.8, 'right'], ['levaNc', 11.4, 28.4, 'right', { id: 'l1' }], ['levaNc', 11.6, 30.8, 'right', { id: 'l2' }]] }),
  preso3: pal({ map: 'lagoNNc', x: 26, y: 20.8, cam: [27.6, 19.8], cast: [['mugghioNc', 30, 20.8, 'left']] }),
  radura: pal({ map: 'raduraNc', x: 16, y: 15.4, dir: 'up', cam: [16, 13.4], cast: [...FILA, ...QUATTRO] }),
  fucili: pal({ map: 'raduraNc', x: 14, y: 15.6, dir: 'left', cam: [12.4, 14.4], cast: [...FILA, ['isottaNc', 9.4, 15, 'right'], ['levaNc', 8, 13.4, 'right', { id: 'l1' }], ['levaNc', 8.2, 16.8, 'right', { id: 'l2' }], ['carmineNc', 12.4, 16.8, 'left']] }),
  arriva: pal({ map: 'raduraNc', x: 17, y: 15.4, cam: [20.4, 13.8], cast: [...FILA, ['carmineNc', 18.6, 16.6, 'right'], ['delmoNc', 15.4, 16.8, 'right'], ['aldinaNc', 13.4, 16, 'right'], ['levaNc', 11, 14.8, 'right'], ['mugghioNc', 23.6, 15, 'left']] }),
  fermo: pal({ map: 'raduraNc', x: 17.4, y: 15.4, cam: [20, 14.2], cast: [...FILA, ['carmineNc', 16, 17.6, 'right'], ['delmoNc', 18.8, 17.2, 'right'], ['aldinaNc', 14.8, 15.6, 'right'], ['isottaNc', 12.4, 16.6, 'right', SED], ['mugghioNc', 22.8, 15.4, 'left']] }),
  ghiaccio: pal({ map: 'raduraNc', x: 35, y: 13, dir: 'left', cam: [33.6, 12.6], cast: [['mugghioNc', 31, 13, 'right']] }),
  rompe: pal({ map: 'raduraNc', x: 17.4, y: 15.4, cam: [19.8, 14.4], cast: [...FILA, ['delmoNc', 19.2, 16.4, 'right'], ['osvaldaNc', 15.4, 17, 'right'], ['isottaNc', 14.4, 15, 'right'], ['mugghioNc', 22.8, 15.4, 'left']], prima: metti(['cornoNc', 20.6, 14.6]) }),
  nord: pal({ map: 'raduraNc', x: 17.4, y: 15.4, dir: 'left', cam: [18.8, 14.4], cast: [...FILA, ['aldinaNc', 14.8, 15.6, 'right'], ['delmoNc', 18.8, 17.2, 'up'], ['isottaNc', 13.2, 17.4, 'right'], ['mugghioNc', 22.8, 15.4, 'left']] }),
  cammino: pal({ map: 'nordNc', x: 25, y: 11.6, cam: [23, 11], cast: [['mugghioNc', 20, 11.6, 'right']] }),
  mattina: pal({ map: 'locandaNc', x: 11.4, y: 8, cam: [13, 7.8], cast: [['isottaNc', 14.4, 8, 'left'], ['osvaldaNc', 7.4, 6.8, 'right'], ['delmoNc', 17, 8.4, 'left'], ['aldinaNc', 19.4, 9, 'left', SED], ['rovoNc', 9, 8.8, 'right', SED]] }),
});
const DOVE = [['locandaNc', 12, 8, 'down'], ['borgoNNc', 21, 26, 'up'], ['borgoNc', 21, 24.6, 'up'], ['selvaNNc', 6, 29, 'right'], ['borgoANc', 21, 23.4, 'up'], ['lagoNNc', 6, 31, 'up']];
const CHE = { 0: ['scala', 'Sali', 'Salire in camera, e spegnere il lume?'], 2: ['ponticello', 'Scendi', 'Aspettare la notte, e scendere al ponticello?'], 4: ['cancello', 'Esci', 'Chiamare gli altri, e uscire nel bosco?'] }, METE = { 1: ['fienile', 'Entra'], 3: ['carbonaia', 'Bussa'], 5: ['lago', 'Vai alla riva'] };
const scena = (run, passo = 1) => async C => {
  C.scene(); smetti(); muto = true; try { await run(C); } finally { muto = false; } if (S.flags.finita) return;
  if (passo) S.flags.attoNc = attoNc() + 1; S.party = ['ildeNc']; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoNc()]); S.obj = OBIETTIVI70[attoNc()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura, 0), PASSI = R.passi70.map(r => scena(r)), presa = scena(async C => { const n = attoNc(); S.flags.presaNc = prese() + 1; await R.presa70[n](C); }, 0);
const mancano = n => Object.keys(COSE70[n / 2]).filter(k => !vistoNc(k)).length;
const parte = async C => { const n = attoNc(), m = mancano(n), q = CHE[n][2]; if (await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE70[attoNc() / 2][k][1]); (S.flags.visNc ||= {})[k] = 1; };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE70[n][k], t = vistoNc(v) ? q.b : q.a; await D(C, typeof t === 'function' ? t() : t); (S.flags.visNc ||= {})[v] = 1; };
const POSTI = { 0: { osvaldaNc: [6, 7, 'down'], delmoNc: [17, 8.6, 'left', SED], ginestraNc: [9.6, 11.6, 'up'], aldinaNc: [21.6, 9.4, 'left', SED] }, 2: { osvaldaNc: [24.4, 16.6, 'up'], carmineNc: [30.4, 18.4, 'left'], ginestraNc: [35.4, 18.4, 'down'], aldinaNc: [15, 18.6, 'right'] }, 4: { rovoNc: [18, 9.6, 'left'], isottaNc: [22.6, 22, 'left'], osvaldaNc: [25.4, 18.4, 'left'], delmoNc: [14.6, 18.2, 'right'] } };
// Chi parla guardando una cosa deve stare lì accanto
const COMPARSE = { 4: [['aldinaNc', 27, 16.4, 'left', () => `aldinaNc n| Guarda bene l'agnello, il corno e le mie tacche. Poi, stanotte, cammina.`]] };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit }, libero = m => qui() && !muto && !S.flags.finita && m === DOVE[attoNc()][0];
STORY.npcs = m => {
  if (!qui()) return una.npcs(m); if (!libero(m)) return []; const n = attoNc(), Q = CACCE[m]; if (Q) { const [look, x, y] = Q.bestia; return [{ look, id: 'bestiaNc', x, y, dir: 'down' }]; }
  return [...genteNc(n).map(k => { const [x, y, dir, o] = POSTI[n][k]; return { look: k, id: k, x, y, dir, ...o, talk: parla(n, k) }; }), ...(COMPARSE[n] || []).map(([k, x, y, dir, t]) => ({ look: k, id: k, x, y, dir, talk: async C => D(C, t()) }))];
};
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (libero(m)) {
    const n = attoNc(), Q = CACCE[m], P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI70[n];
    if (Q) { P(...METE[n], PASSI[n]); const da = prese(); caccia(W, { bestia: 'bestiaNc', giro: Q.giro, nascondigli: Array.from({ length: Q.nasc }, (_, i) => 'n' + (i + 1)), presa, sente: () => Math.max(.62, 1 - da * .1) }); }
    else { for (const k in COSE70[n / 2]) P(k, 'Guarda', guarda(k)); P(CHE[n][0], CHE[n][1], parte); }
  } else if (vera() && qui()) smetti();
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.correre = async W => { for (const k of TUTTI) addMember(k, 8); S.party = ['ildeNc']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
