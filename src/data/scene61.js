// La versione ufficiale: dove e quando succedono le scene di story61.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene57.js';
import { palco } from './scene3.js';
import './looks61.js';
import './chars61.js';
import '../coreo61.js';
import './maps61.js';
import * as R from './story61.js';
const { PALCHI61, NOMI61, OBIETTIVI61, CHIEDE61, COSE61, GENTE61, attoVu, vistoVu } = R;
Object.defineProperties(STORY.names, Object.getOwnPropertyDescriptors(NOMI61));
const qui = () => S.storia === 'cronaca', LV = 10, IO = 'erminiaVu';
let muto = false; // durante una scena la gente la sceglie il palco
// Chi guida è sempre Erminia; nelle scene del passato e del libro lei non c'è: la si toglie dal palco (`senza`)
const pal = o => { const f = palco({ buio: 1, ...o }); return async C => { await f(C); C.W.hero.hidden = !!o.senza; }; }, SED = { pose: 'sit' };
const ARCH = { map: 'archivioVu', x: 10.4, y: 10.6, dir: 'up', cam: [10.4, 8.6] }, NOTTE = { ...ARCH, map: 'archivioNVu' }, PIAZZA = { map: 'piazzaVu', x: 14.6, y: 12.4, dir: 'up', cam: [15.8, 10.8] };
const PASSATO = (map, x, y) => ({ map, x, y: y + 2, senza: 1, cam: [x, y] }), COLLE = { x: 12.4, y: 12, dir: 'right', cam: [14, 11] };
const NOI = (x, y) => [['dalmaVu', x, y, 'right'], ['armidaGVu', x - 1.6, y + 1.2, 'right'], ['micheVu', x - 1.2, y - 1.2, 'right']];
Object.assign(PALCHI61, {
  archivio: pal({ ...ARCH, cast: [['oddoneVu', 12.6, 10, 'left'], ['pieroVu', 7.6, 10.6, 'right']] }),
  scrivania: pal({ ...ARCH, map: 'archivioNVu' }),
  libro1: pal({ ...PASSATO('colleLVu', 14, 11), cast: [['ansoLVu', 12.6, 11, 'right'], ['micheLVu', 11.4, 9.8, 'right'], ['quaraVu', 11.2, 12.2, 'right'], ['ordaVu', 16, 10.6, 'left'], ['ordaVu', 17, 12, 'left', { id: 'o2' }], ['ululaVu', 18.2, 9.4, 'left', { id: 'o3' }]] }),
  vero1: pal({ ...PASSATO('colleVu', 14, 10.6), cast: NOI(13, 11) }),
  piazza2: pal({ ...PIAZZA, cast: [['pieroVu', 16.6, 12, 'down'], ['iolandaVu', 19, 11.4, 'left']] }),
  libro2: pal({ ...PASSATO('mulinoLVu', 13, 9), cast: [['ansoLVu', 11.4, 9.4, 'right'], ['micheLVu', 10.2, 10.8, 'right'], ['dalmaLVu', 15, 9, 'left'], ['ordaVu', 16.8, 10.4, 'left']] }),
  osteria: pal({ map: 'osteriaVu', x: 10.8, y: 11, dir: 'up', cam: [10.6, 8.8], cast: [['ansoVu', 8.4, 8.8, 'right', SED], ['bremaVu', 13.2, 8.8, 'left', SED], ['pieroVu', 7.4, 10.6, 'right'], ['armidaVu', 5, 6.8, 'down']] }),
  osteria2: pal({ map: 'osteriaVu', x: 12, y: 10.8, dir: 'up', cam: [11, 9.4], cast: [['bremaVu', 13.2, 8.8, 'down', SED]] }),
  vero2: pal({ ...PASSATO('mulinoVu', 14, 9.4), cast: [['dalmaVu', 13, 9.6, 'left'], ['armidaGVu', 14.4, 11.2, 'left'], ['micheVu', 15.4, 8, 'left'], ['iolaBVu', 14.2, 8.8, 'left'], ['cacciaVu', 10.6, 9.4, 'right'], ['torciaVu', 10, 11.2, 'right']] }),
  prato2: pal({ ...PASSATO('pratoVu', 14, 11), cast: [['dalmaVu', 13, 11.2, 'right', SED], ['iolaBVu', 14.6, 11.4, 'left', SED], ['armidaGVu', 11, 10, 'right', SED], ['bremaGVu', 16.6, 11.8, 'left', SED], ['micheVu', 11.4, 13, 'right', { pose: 'sitc' }]] }),
  collina3: pal({ map: 'collinaVu', ...COLLE, cast: [['pieroVu', 14.6, 11, 'left'], ['iolandaVu', 17, 12, 'left']] }),
  libro3: pal({ ...PASSATO('albaLVu', 14, 11), cast: [['ansoLVu', 11.8, 11, 'right'], ['quaraVu', 10.2, 12.2, 'right'], ['lupoVu', 16.4, 11, 'left']] }),
  tomba: pal({ map: 'collinaVu', x: 17.4, y: 11.4, dir: 'right', cam: [16, 10.8], cast: [['iolandaVu', 18.4, 9.8, 'right']] }),
  vero3: pal({ ...PASSATO('albaVu', 14.6, 10.8), cast: [['dalmaVu', 15.6, 11, 'right'], ['armidaGVu', 14, 9.8, 'right'], ['micheVu', 14, 12.4, 'right'], ['bremaGVu', 12, 11.6, 'right', SED], ['zappaVu', 10.6, 12.8, 'right', { ...SED, id: 'z1' }]] }),
  collinaT: pal({ map: 'collinaTVu', x: 14.4, y: 12, dir: 'left', cam: [13.6, 10.8], cast: [['oddoneVu', 12, 11, 'right', SED], ['iolandaVu', 16.4, 11.6, 'left']] }),
  patto: pal({ ...PASSATO('albaVu', 14, 11), cast: [['ansoGVu', 15.8, 11, 'left', SED], ['micheVu', 13.8, 11.4, 'right', SED], ['dalmaVu', 11.8, 12.4, 'right'], ['armidaGVu', 14.4, 9.6, 'right'], ['bremaGVu', 17, 12.6, 'left', SED]] }),
  festa: pal({ ...PIAZZA, x: 14, y: 12.6, cam: [16.4, 11.6], cast: [['pieroVu', 16.6, 12, 'down'], ['ansoVu', 17.8, 13.6, 'up'], ['bremaVu', 19.6, 12.6, 'left'], ['armidaVu', 15.2, 14.2, 'up'], ['iolandaVu', 19.4, 14.4, 'up'], ['oddoneVu', 13, 14.4, 'right']] }),
  ritorno: pal({ map: 'piazzaVu', x: 10.4, y: 16.6, senza: 1, cam: [15.6, 11.6], cast: [['iolandaVu', 17, 12.2, 'left'], ['dalmaOVu', 12, 14.4, 'right']] }),
  dopo2: pal({ ...ARCH, cast: [['bimbaVu', 12.6, 10.2, 'left']] }),
  firma: pal({ ...NOTTE, cast: [['ansoVu', 12.6, 10, 'left'], ['oddoneVu', 8, 10.4, 'right']] }),
  dieci: pal({ ...ARCH, cast: [['pieroGVu', 12.6, 10.2, 'left']] }),
});
const DOVE = [['archivioVu', 10.4, 11, 'up'], ['piazzaVu', 14.4, 14.4, 'up'], ['collinaVu', 14, 13, 'up'], ['collinaTVu', 14, 13, 'up'], ['archivioNVu', 10.4, 11, 'up']];
const LIBRO = ['ansoLVu', 'micheLVu', 'quaraVu'], VERI = ['dalmaVu', 'armidaGVu', 'micheVu'], SQUADRE = { libro1Vu: LIBRO, libro2Vu: LIBRO, libro3Vu: ['ansoLVu', 'quaraVu'], vero1Vu: VERI, vero2Vu: [...VERI, 'bremaGVu'], vero3Vu: [...VERI, 'bremaGVu'] };
const squadra = L => { const lv = Math.max(LV, ...Object.values(S.roster).map(m => m.lv)); for (const k of L) { if (!S.roster[k]) addMember(k, lv); else if (S.roster[k].lv < lv) { S.roster[k].lv = lv; S.roster[k].xp = 0; } } S.party = [...L]; healAll(); };
const sola = () => { S.party = [IO]; for (const k in S.roster) if (k !== IO) S.roster[k].pv = Math.max(1, S.roster[k].pv); };
const scena = run => async C => {
  let tema = null; const n = attoVu(), Z = Object.assign(Object.create(C), { music: m => { tema = m; C.music(m); }, battle: async (k, o) => { squadra(SQUADRE[k]); const r = await C.battle(k, o); sola(); C.music(tema); return r; } });
  C.scene(); muto = true; let r; try { r = await run(Z); } finally { muto = false; C.W.hero.hidden = false; } if (S.flags.finita) return; if (r === 'resta') { C.end(); return; }
  if (run !== R.apertura) S.flags.attoVu = n + 1; await C.fade(1, 450); C.goto(...DOVE[attoVu()]); C.W.hero.hidden = false; S.obj = OBIETTIVI61[attoVu()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = R.passi.map(scena);
const parte = async C => { const n = attoVu(); if (!CHIEDE61[n]) return PASSI[n](C); const m = Object.keys(COSE61[n]).filter(k => !vistoVu(k)).length; if (await C.choose(m ? `${CHIEDE61[n]} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : CHIEDE61[n], ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { await D(C, COSE61[attoVu()][k][1]); (S.flags.visVu ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k; if (n === 3 && k === 'oddoneVu') return PASSI[3](C); if (n === 1 && k === 'ansoVu' && !vistoVu(v)) await R.generale(C); else { const t = GENTE61[n][k][vistoVu(v) ? 'b' : 'a']; await D(C, typeof t === 'function' ? t() : t); } (S.flags.visVu ||= {})[v] = 1; };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = [
  { oddoneVu: [13.4, 9.6, 'left'], pieroVu: [7.4, 11.4, 'right'] },
  { iolandaVu: [10.6, 12.6, 'right'], ansoVu: [18.4, 13, 'left'], bremaVu: [20.4, 13, 'up'], armidaVu: [9.4, 9, 'down'] },
  { iolandaVu: [19, 13, 'up'], pieroVu: [10.4, 12, 'left'], bremaVu: [11.4, 8.6, 'down'] },
  { oddoneVu: [12, 11, 'right', SED], iolandaVu: [18.4, 12.4, 'left'], bremaVu: [8.6, 9.6, 'right'] },
  { oddoneVu: [12.8, 11.4, 'left'], iolandaVu: [16.8, 11.4, 'left'], pieroVu: [8, 7.4, 'down', { pose: 'sitc' }], armidaVu: [4.8, 10.4, 'right'], ansoVu: [18, 7.6, 'up'] },
];
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || m !== DOVE[attoVu()][0] ? [] : Object.keys(GENTE61[attoVu()]).map(look => { const n = attoVu(), [x, y, dir, o] = POSTI[n][look]; return { look, x, y, dir, ...o, talk: parla(n, look) }; });
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita && m === DOVE[attoVu()][0]) {
    const n = attoVu(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI61[n]; for (const k in COSE61[n]) P(k, 'Guarda', guarda(k));
    if (n === 0) P('scrivania61', 'Siediti', parte); if (n === 1) P('osteria61', 'Entra', parte); if (n === 2) P('tomba', 'Guarda', async C => { if (!vistoVu('tomba')) await guarda('tomba')(C); return parte(C); }); if (n === 4) P('leggio', 'Decidi', async C => { if (!vistoVu('leggio')) await guarda('leggio')(C); return PASSI[4](C); });
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.cronaca = async W => { addMember(IO, LV); sola(); healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
