// Mezza tacca: dove e quando succedono le scene di story72.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene71.js';
import { palco } from './scene3.js';
import './looks72.js';
import './chars72.js';
import './maps72.js';
import * as R from './story72.js';
const { PALCHI72, NOMI72, OBIETTIVI72, COSE72, GENTE72, attoMt, vistoMt, genteMt } = R;
Object.assign(STORY.names, NOMI72);
const qui = () => S.storia === 'tacca', TUTTI = ['orsoMt', 'agneseMt', 'nerioMt', 'gualtieraMt'], SED = { pose: 'sit' }; let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, dir: 'right', ...o });
Object.assign(PALCHI72, {
  inizio: pal({ map: 'paese72Mt', x: 11, y: 15.4, dir: 'up', cam: [11.6, 14.4], cast: [['bimbaMt', 13.4, 16, 'left']] }),
  cucina: pal({ map: 'cucinaMt', x: 6, y: 7.6, cam: [8, 6.6], cast: [['agneseMt', 10, 7.6, 'left', SED], ['bastianoMt', 8, 5.8, 'down', { pose: 'sitc' }]] }),
  fiume: pal({ map: 'fiumeMt', x: 14.6, y: 12, cam: [16, 11.4], cast: [['agneseMt', 17, 11.4, 'left'], ['nerioMt', 19.6, 12.8, 'left']] }),
  tenda: pal({ map: 'fienileMt', x: 17.6, y: 8.4, cam: [18.8, 7.6], cast: [['arrighiMt', 20.4, 7.6, 'left']] }),
  casaSera: pal({ map: 'cucinaMt', x: 8, y: 9.2, dir: 'up', cam: [8, 6.8], cast: [['agneseMt', 10, 7.6, 'left'], ['nerioMt', 6, 7.6, 'right']] }),
  yrsa: pal({ map: 'mulinoKMt', x: 18, y: 9.6, cam: [17, 8.6], cast: [['yrsaMt', 15.4, 9.2, 'right']] }),
  locanda: pal({ map: 'locandaMt', x: 8, y: 9.4, cam: [8, 6.8], dir: 'up', cast: [['bastianoMt', 5.8, 8, 'left', SED], ['fanteMt', 10.2, 7.7, 'left', SED], ['lanciereMt', 13.8, 8, 'left', SED], ['gradaMt', 11.8, 9.4, 'left'], ['gualtieraMt', 4.6, 6, 'down'], ['agneseMt', 7, 6.4, 'right']] }),
  locandaG: pal({ map: 'locandaMt', x: 8, y: 9, cam: [7.6, 6.8], dir: 'up', cast: [['fanteMt', 6.8, 5.8, 'left'], ['lanciereMt', 8.6, 5.8, 'left'], ['gualtieraMt', 4.6, 3.9, 'down'], ['agneseMt', 10, 8, 'left']] }),
  consiglio: pal({ map: 'consiglioMt', x: 19, y: 11.6, cam: [20, 10.8], cast: [['agneseMt', 21, 10.4, 'left'], ['canutoMt', 23, 11.8, 'left'], ['gualtieraMt', 22.8, 9.9, 'left'], ['bastianoMt', 17, 10.4, 'right']] }),
  alba: pal({ map: 'ponteAMt', x: 18.8, y: 11.2, cam: [20.4, 10.8], cast: [['agneseMt', 20, 10.2, 'left'], ['gualtieraMt', 21.8, 10, 'right'], ['gradaMt', 16.6, 11, 'right'], ['fanteMt', 14.4, 10, 'right', { id: 'v1' }], ['nerioMt', 17, 12.2, 'right'], ['vidarMt', 24.2, 11, 'left'], ['lanciereMt', 26, 10, 'left', { id: 'k1' }]] }),
  dopo: pal({ map: 'ponteAMt', x: 20.4, y: 11.8, cam: [20.4, 10.8], cast: [['agneseMt', 19, 10.2, 'right'], ['arrighiMt', 17.6, 11.6, 'right'], ['gradaMt', 15.8, 10.4, 'right'], ['yrsaMt', 23.2, 11.4, 'left'], ['vidarMt', 25, 10.2, 'left'], ['nerioMt', 18, 12.7, 'right'], ['canutoMt', 21.8, 10, 'down']] }),
  nonno: pal({ map: 'ponteAMt', x: 19, y: 12, cam: [20.4, 10.8], cast: [['bastianoMt', 20.4, 10.8, 'down'], ['agneseMt', 21.8, 12.2, 'left'], ['arrighiMt', 17.6, 10.8, 'right'], ['fanteMt', 15.8, 11.8, 'right'], ['yrsaMt', 23.4, 10.8, 'left'], ['lanciereMt', 25.2, 11.8, 'left']] }),
  rotto: pal({ map: 'ponteRMt', x: 15.4, y: 11.8, cam: [20, 10.8], cast: [['agneseMt', 14, 10.4, 'right'], ['arrighiMt', 17, 10.4, 'right'], ['yrsaMt', 24, 10.8, 'left'], ['nerioMt', 13, 12.2, 'right']] }),
  coda: pal({ map: 'codaMt', x: 14.6, y: 10, dir: 'left', cam: [5, 7], cast: [['anziano', 4, 8.6, 'right', SED], ['ragazzoMt', 6.4, 8.4, 'left']] }),
});
const DOVE = [['paese72Mt', 11, 17.4, 'up'], ['fienileMt', 14, 13, 'up'], ['mulinoKMt', 14, 13, 'up'], ['notte72Mt', 16, 18, 'right']];
const CHE = [['panca', 'Siediti', 'Sedersi davanti alla parete, e pensarci su?'], ['cesta', 'Consegna', 'Portare la cesta al tenente?'], ['cesta', 'Consegna', 'Portare la cesta alla capitana?'], ['panca', 'Vai sul ponte', 'Andare sul ponte, dove aspettano gli altri?']];
const scena = (run, passo = 1) => async C => {
  C.scene(); muto = true; let r; try { r = await run(C); } finally { muto = false; } if (S.flags.finita) return; if (r === 'resta') { C.end(); return; }
  if (passo) S.flags.attoMt = attoMt() + 1; S.party = ['orsoMt']; healAll(); await C.fade(1, 450); C.goto(...DOVE[attoMt()]); S.obj = OBIETTIVI72[attoMt()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura, 0), PASSI = R.giorni72.map(r => scena(r));
const mancano = n => Object.keys(COSE72[n]).filter(k => !vistoMt(k)).length;
const parte = async C => { const n = attoMt(), m = mancano(n), q = CHE[n][2]; if (await C.choose(m ? `${q} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : q, ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE72[attoMt()][k][1]); (S.flags.visMt ||= {})[k] = 1; };
const parla = (n, k) => async C => { const v = 't' + n + k, q = GENTE72[n][k], t = vistoMt(v) ? q.b : q.a; await D(C, typeof t === 'function' ? t() : t); (S.flags.visMt ||= {})[v] = 1; };
const POSTI = [
  { bastianoMt: [5.6, 15, 'right'], agneseMt: [13.4, 21.4, 'left'], nerioMt: [16.4, 15.4, 'down'], gualtieraMt: [24.2, 14.2, 'right'], canutoMt: [40, 11.4, 'down'] },
  { nerioMt: [10.4, 12.8, 'right'], gradaMt: [23, 9.4, 'left'], fanteMt: [5.4, 7.4, 'up'] },
  { yrsaMt: [10.4, 8.8, 'right', SED], vidarMt: [22.4, 11.4, 'left'], lanciereMt: [5.6, 7.6, 'up'], bastianoMt: [9.4, 13, 'right'] },
  { bastianoMt: [6.4, 15, 'right'], gualtieraMt: [22.4, 14.4, 'down'], canutoMt: [24.4, 20.8, 'right'], agneseMt: [13.4, 21.4, 'left'] },
];
// Chi sta accanto a una cosa, e dice una riga sola
const ACC = { 0: [['bimbaMt', 18.6, 19.6, 'left', `bimbaMt n| Mezza Tacca, ma se la tacca nuova è mezza, allora è *tua*?`]], 1: [['arrighiMt', 18.4, 7.4, 'down', `arrighiMt n| La cesta. Certo. La cesta va benissimo. Quando vuoi.`]] };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit }, libero = m => qui() && !muto && !S.flags.finita && m === DOVE[attoMt()][0];
STORY.npcs = m => {
  if (!qui()) return una.npcs(m); if (!libero(m)) return []; const n = attoMt();
  return [...genteMt(n).map(k => { const [x, y, dir, o] = POSTI[n][k]; return { look: k, id: k, x, y, dir, ...o, talk: parla(n, k) }; }), ...(ACC[n] || []).map(([k, x, y, dir, t]) => ({ look: k, id: k, x, y, dir, talk: C => D(C, t) }))];
};
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (libero(m)) { const n = attoMt(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI72[n]; for (const k in COSE72[n]) P(k, 'Guarda', guarda(k)); P(CHE[n][0], CHE[n][1], parte); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.tacca = async W => { for (const k of TUTTI) addMember(k, 8); S.party = ['orsoMt']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
