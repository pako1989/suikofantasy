// Spade di legno: dove e quando succedono le scene di story57.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene56.js';
import { palco } from './scene3.js';
import './looks57.js';
import './chars57.js';
import '../coreo57.js';
import './maps57.js';
import * as R from './story57.js';
const { PALCHI57, NOMI57, OBIETTIVI57, CHIEDE57, COSE57, GENTE57, attoVq, vistoVq } = R;
Object.assign(STORY.names, NOMI57);
const qui = () => S.storia === 'legno', LV = 9;
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o }), SED = { pose: 'sit' };
const TRE = (x, y, d = 'right') => [['ottoneVq', x, y - 1.3, d], ['pervincaVq', x - .8, y + 1.3, d]];
const SESSANTA = [['fanteVq', 21, 9, 'left', { id: 'f1' }], ['scudoVq', 21.4, 11.2, 'left', { id: 'f2' }], ['fanteVq', 23, 10, 'left', { id: 'f3' }], ['bendaVq', 23.4, 11.6, 'left', { id: 'f4' }]];
const PONTE = { map: 'ponteVq', x: 14.4, y: 10, dir: 'right', cam: [17, 9.6] };
Object.assign(PALCHI57, {
  inizio: pal({ map: 'bottegaVq', x: 9, y: 9.4, dir: 'up', cam: [10.4, 8.8], cast: [['pervincaVq', 12.4, 9.6, 'left'], ['ottoneVq', 7.4, 11, 'right'], ['tonioVq', 13, 11.4, 'left']] }),
  schiere: pal({ map: 'pratoVq', x: 12.4, y: 11, dir: 'right', cam: [15, 10.4], cast: [...TRE(11, 11), ['tonioVq', 10.4, 13.4, 'right'], ['evaristoVq', 15, 9, 'down'], ['gualdoVq', 17.6, 11, 'left'], ['valdVq', 19, 9.8, 'left'], ['tiroVq', 19, 12.4, 'left']] }),
  sangue: pal({ map: 'prato2Vq', x: 14, y: 12, dir: 'right', cam: [15, 11], cast: [['ottoneVq', 12.4, 10.4, 'right'], ['pervincaVq', 12, 12.8, 'right'], ['tonioVq', 15.8, 11.6, 'left'], ['valdVq', 17.6, 11, 'left'], ['gualdoVq', 17.2, 13.2, 'left'], ['evaristoVq', 18.6, 8.4, 'down']] }),
  buio: pal({ map: 'notteVq', x: 14, y: 11, dir: 'right', cam: [14.6, 10.4], cast: [['pervincaVq', 15.6, 10.8, 'left'], ['ottoneVq', 12.4, 12, 'right']] }),
  aperta: pal({ map: 'notteVq', x: 13.6, y: 11, dir: 'right', cam: [15, 10], cast: [['ottoneVq', 12, 10, 'right'], ['pervincaVq', 12.6, 12.6, 'right'], ['gualdoVq', 18, 11.6, 'left']], prima: C => { C.prop('cassaVq', 15.8, 9.8); if (!S.flags.dettoVq) C.remove('gualdoVq'); } }),
  bosco1: pal({ map: 'bosco1Vq', x: 11, y: 10.4, dir: 'right', cam: [13, 9.8], cast: [['ottoneVq', 9.4, 11.4, 'right'], ['pervincaVq', 13, 10, 'right'], ['pastoraDb', 15.4, 9.4, 'left', { cre: 'capraTe', id: 'k1', solid: 0 }], ['pastoraDb', 16.4, 11, 'left', { cre: 'capraTe', id: 'k2', solid: 0 }], ['pastoraDb', 14.8, 12.2, 'left', { cre: 'capraTe', id: 'k3', solid: 0 }]] }),
  bosco2: pal({ map: 'bosco2Vq', x: 12.4, y: 10.8, dir: 'right', cam: [13.6, 9.6], cast: [['pervincaVq', 15.4, 10.4, 'left'], ['ottoneVq', 10.8, 11, 'right']] }),
  bosco3: pal({ map: 'bosco3Vq', x: 12.4, y: 11, dir: 'up', cam: [13.6, 9.8], cast: [['ottoneVq', 15.6, 11.2, 'left'], ['pervincaVq', 10.4, 10.4, 'right']] }),
  radura: pal({ map: 'raduraVq', x: 11.6, y: 12, dir: 'right', cam: [14, 11], cast: [['ottoneVq', 9.8, 11.2, 'right'], ['pervincaVq', 10.6, 13.8, 'right']], prima: C => { if (S.flags.dettoVq) { C.spawn('gualdoVq', 13.6, 13, 'right', { compagno: 1 }); C.spawn('fanteVq', 16.4, 12, 'left'); C.spawn('scudoVq', 17.6, 10.8, 'left'); } else C.spawn('gualdoVq', 15.8, 11.8, 'left', { compagno: 1, pose: 'sit' }); } }),
  seduto: pal({ map: 'raduraVq', x: 12.8, y: 12, dir: 'right', cam: [14, 11], cast: [['ottoneVq', 10.4, 11, 'right'], ['pervincaVq', 11, 13.8, 'right'], ['gualdoVq', 15, 12, 'left', SED]] }),
  segheria: pal({ map: 'segheriaVq', x: 10, y: 10, dir: 'up', cam: [10.4, 8.4], cast: [['evaristoVq', 13, 8.2, 'left'], ['gualdoVq', 12.6, 11, 'up'], ['ottoneVq', 7, 9, 'right'], ['pervincaVq', 7.6, 11.4, 'right']] }),
  fiume: pal({ map: 'fiumeVq', x: 6.6, y: 11.6, dir: 'right', cam: [6.4, 10.4], cast: [['gualdoVq', 7.6, 9.4, 'down'], ['ottoneVq', 4.2, 10.4, 'right'], ['pervincaVq', 5, 13, 'right'], ['valdVq', 3, 12.4, 'right']] }),
  mattinaP: pal({ ...PONTE, cast: [['ottoneVq', 12.4, 9, 'right'], ['pervincaVq', 11.4, 11.2, 'right'], ['gualdoVq', 13.4, 11.4, 'right'], ['grifaVq', 19, 10, 'left'], ...SESSANTA] }),
  seduti: pal({ ...PONTE, x: 14, cast: [['ottoneVq', 12.2, 9.2, 'right'], ['gualdoVq', 13, 11.4, 'right'], ['pervincaVq', 11, 11, 'right'], ['tonioVq', 15.4, 10.6, 'right'], ['fanteVq', 17, 10, 'left'], ['scudoVq', 18.6, 11.4, 'left', SED], ['bendaVq', 21.4, 11.2, 'left', SED], ['grifaVq', 19.6, 9, 'left']] }),
  fineP: pal({ ...PONTE, x: 15, cam: [16.6, 9.8], cast: [['ottoneVq', 12.6, 9, 'right'], ['gualdoVq', 13.2, 11.2, 'right'], ['tonioVq', 15.6, 10.8, 'right'], ['pervincaVq', 11.4, 11, 'right'], ['grifaVq', 17.4, 9.6, 'left'], ['fanteVq', 19.4, 10.8, 'left', { ...SED, id: 'f1' }], ['bendaVq', 20.8, 9.6, 'left', { ...SED, id: 'f2' }]] }),
  fineF: pal({ ...PONTE, x: 13.4, y: 10.4, dir: 'right', cam: [15, 9.8], cast: [['ottoneVq', 15, 10.2, 'down', { pose: 'sitc' }], ['pervincaVq', 16.6, 11, 'left'], ['gualdoVq', 12, 11.4, 'right'], ['grifaVq', 19, 9.4, 'left']], prima: C => { C.prop('flagVq', 15, 9.4); } }),
  sette1: pal({ map: 'prato7Vq', x: 12.6, y: 11.4, dir: 'right', cam: [15, 10.8], cast: [['gualdoVq', 11.2, 12.8, 'right'], ['ottoneVq', 10.8, 10.4, 'right'], ['grifaVq', 15, 9, 'down'], ['bimbaVq', 14.6, 12.4, 'left'], ['pervincaVq', 17.4, 11, 'left'], ['fanteVq', 18.8, 12.6, 'left', { id: 'f1' }], ['scudoVq', 19.2, 10, 'left', { id: 'f2' }]] }),
  sette2: pal({ map: 'bottegaVq', x: 9, y: 9.4, dir: 'right', cam: [10.4, 8.8], cast: [['tonioVq', 11.8, 9.4, 'left']] }),
  sette3: pal({ map: 'ponte7Vq', x: 6.4, y: 11.4, dir: 'right', cam: [9, 9.8], cast: [['fanteVq', 13, 9.6, 'left']], prima: C => { C.prop('fieno', 4.4, 11.4); C.prop('mucchioVq', 7.4, 13); } }),
});
const DOVE = [['bottegaVq', 10.4, 11, 'up'], ['campoVq', 13, 13, 'up'], ['campoMVq', 12.6, 13, 'up'], ['campoNVq', 12, 10.4, 'right']];
const TUTTI = ['bertaVq', 'ottoneVq', 'pervincaVq', 'gualdoVq'], CHI = { pratoVq: 3, cassaVq: 3, cassaTVq: 3, gualdoVq: 3 };
const squadra = n => { const lv = Math.max(LV, ...Object.values(S.roster).map(m => m.lv)), L = TUTTI.slice(0, n); for (const k of L) { if (!S.roster[k]) addMember(k, lv); else if (S.roster[k].lv < lv) { S.roster[k].lv = lv; S.roster[k].xp = 0; } } S.party = [...L]; healAll(); };
const sola = () => { S.party = ['bertaVq']; };
const scena = run => async C => {
  let tema = null; const n = attoVq(), Z = Object.assign(Object.create(C), { music: m => { tema = m; C.music(m); }, battle: async (k, o) => { squadra(CHI[k] || 4); const r = await C.battle(k, o); sola(); C.music(tema); return r; } });
  C.scene(); muto = true; let r; try { r = await run(Z); } finally { muto = false; } if (S.flags.finita) return; if (r === 'resta') { C.end(); return; }
  if (run !== R.apertura) S.flags.attoVq = n + 1; await C.fade(1, 450); C.goto(...DOVE[attoVq()]); S.obj = OBIETTIVI57[attoVq()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = R.passi.map(scena);
const parte = async C => { const n = attoVq(), m = Object.keys(COSE57[n]).filter(k => !vistoVq(k)).length; if (await C.choose(m ? `${CHIEDE57[n]} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare.` : CHIEDE57[n], ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { const t = COSE57[attoVq()][k][1]; await D(C, typeof t === 'function' ? t() : t); (S.flags.visVq ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k, t = GENTE57[n][k][vistoVq(v) ? 'b' : 'a']; await D(C, typeof t === 'function' ? t() : t); (S.flags.visVq ||= {})[v] = 1; };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = [
  { ottoneVq: [6, 9, 'right'], pervincaVq: [14.6, 9.6, 'left'], evaristoVq: [16.8, 7.4, 'down'], tonioVq: [5, 11.6, 'right'] },
  { ottoneVq: [15.8, 12.4, 'left'], pervincaVq: [18.8, 11.4, 'left'], tonioVq: [8, 12.4, 'right'], evaristoVq: [19.4, 9.4, 'down'] },
  { ottoneVq: [15.6, 10.4, 'left'], pervincaVq: [20.4, 12.6, 'left'], gualdoVq: [8, 10.6, 'right'] },
  { ottoneVq: [10.8, 9, 'left'], pervincaVq: [6.8, 11.4, 'right'], gualdoVq: [16.4, 10, 'left'], evaristoVq: [9.6, 13.2, 'right'], tonioVq: [18.4, 14.2, 'left'] },
];
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || m !== DOVE[attoVq()][0] ? [] : Object.keys(GENTE57[attoVq()]).map(look => { const n = attoVq(), [x, y, dir, o] = POSTI[n][look]; return { look, x, y, dir, ...o, talk: parla(n, look) }; });
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita && m === DOVE[attoVq()][0]) {
    const n = attoVq(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI57[n]; for (const k in COSE57[n]) P(k, 'Guarda', guarda(k));
    P('esce57', 'Esci', parte); P('fuoco57', 'I turni', parte); P('sentiero57', 'Nel bosco', parte); if (n === 3) P('ferro', 'Decidi', async C => { if (!vistoVq('ferro')) await guarda('ferro')(C); return PASSI[3](C); });
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.legno = async W => { addMember('bertaVq', LV); sola(); healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
