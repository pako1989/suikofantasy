// Cinque chiavi: dove e quando succedono le scene di story58.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { ui, el } from '../ui.js';
import { STORY, D } from './story.js';
import './scene57.js';
import { palco } from './scene3.js';
import './looks58.js';
import './chars58.js';
import '../coreo58.js';
import './maps58.js';
import * as R from './story58.js';
const { PALCHI58, NOMI58, OBIETTIVI58, CHIEDE58, COSE58, GENTE58, QUATTRO, attoKc, vistoKc, trKc } = R;
Object.assign(STORY.names, NOMI58);
const qui = () => S.storia === 'cinque', LV = 9;
let muto = false, mondo = null; // muto: durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o });
const FONDO = { map: 'quintaKc', x: 10.4, y: 8.6, dir: 'up', cam: [10.4, 7.8], cast: [['medardoKc', 13, 7.6, 'up'], ['bartoloKc', 7.4, 8, 'up'], ['laviniaKc', 8.4, 10.6, 'up'], ['placidaKc', 12.6, 10.6, 'up']] };
const SALA = { map: 'dormeKc', cam: [13.4, 9] }, DENTRO = { map: 'dentroKc', x: 9.4, y: 8, dir: 'right', cam: [10.4, 8], cast: [['sestoKc', 12, 6.9, 'left'], ['bartoloKc', 7.4, 7.2, 'right'], ['medardoKc', 6.8, 9.6, 'right'], ['laviniaKc', 9, 10.6, 'up'], ['placidaKc', 11.6, 10.4, 'up']] };
Object.assign(PALCHI58, {
  casa: pal({ map: 'fondaKc', x: 9.6, y: 10, dir: 'left', cam: [8, 8.6], cast: [['laviniaKc', 8.6, 7, 'left'], ['medardoKc', 10.8, 8, 'left'], ['bartoloKc', 3.6, 8.2, 'right'], ['placidaKc', 6, 10.4, 'up']] }),
  ladra: pal({ map: 'fondaKc', x: 13.8, y: 6.6, dir: 'right', cam: [14.4, 5.8], cast: [['zaira', 16, 5.4, 'left']] }),
  gabbia: pal({ map: 'caminoKc', x: 10.6, y: 8.8, dir: 'right', cam: [11, 8.4], cast: [['bartoloKc', 12.4, 8, 'left'], ['laviniaKc', 9, 9.8, 'right'], ['medardoKc', 8.6, 8, 'right'], ['placidaKc', 12, 10, 'left']] }),
  lampade1: pal({ map: 'lampadeKc', x: 10, y: 8.4, dir: 'up', cam: [10.4, 7.8], cast: [['bartoloKc', 12.4, 7.4, 'up'], ['medardoKc', 7.8, 7.6, 'up'], ['laviniaKc', 8.4, 10, 'up'], ['placidaKc', 12.2, 10.2, 'up']] }),
  lampade2: pal({ map: 'lampadeKc', x: 8.2, y: 8.8, dir: 'left', cam: [8, 8.4], cast: [['bartoloKc', 6.4, 9, 'left'], ['medardoKc', 9.6, 7.2, 'left'], ['laviniaKc', 7.6, 11, 'up'], ['placidaKc', 10.6, 10.4, 'left']] }),
  letti: pal({ ...SALA, x: 12.6, y: 9, dir: 'right', cast: [['bartoloKc', 14.8, 8.4, 'left'], ['placidaKc', 14.4, 10.6, 'left'], ['laviniaKc', 11, 10.4, 'right'], ['medardoKc', 10.8, 8, 'right']] }),
  uomini: pal({ ...SALA, x: 9.6, y: 9.6, dir: 'right', cam: [12, 8.6], cast: [['uomoKc', 14.2, 7.4, 'left'], ['scafaKc', 15.6, 8.8, 'left']] }),
  letti2: pal({ ...SALA, x: 12.6, y: 9, dir: 'right', cast: [['bartoloKc', 15, 8.4, 'left'], ['placidaKc', 14.4, 10.6, 'left'], ['laviniaKc', 11, 10.6, 'right'], ['medardoKc', 10.8, 8, 'right'], ['uomoKc', 16.4, 6.8, 'left', { pose: 'sit' }]] }),
  pompe1: pal({ map: 'pompeKc', x: 11, y: 8.2, dir: 'up', cam: [11.4, 7.8], cast: [['bartoloKc', 13.8, 7.6, 'left'], ['laviniaKc', 13, 10, 'up'], ['placidaKc', 8.8, 10.2, 'up'], ['medardoKc', 10.8, 11, 'up']] }),
  pompe2: pal({ map: 'pompeKc', x: 19.2, y: 9.8, dir: 'right', cam: [18.4, 9.2], cast: [['bartoloKc', 17.2, 8.4, 'right'], ['laviniaKc', 16, 10.4, 'right'], ['placidaKc', 18, 11.4, 'up'], ['medardoKc', 15, 8.6, 'right']] }),
  accusa: pal({ map: 'pompeKc', x: 12.4, y: 10, dir: 'down', cam: [12.4, 9.6], cast: [['bartoloKc', 9.4, 11.4, 'right'], ['laviniaKc', 10.2, 9.2, 'right'], ['medardoKc', 14.8, 9.2, 'left'], ['placidaKc', 15.6, 11.4, 'left']] }),
  porta1: pal(FONDO), porta2: pal(FONDO),
  dentro: pal(DENTRO), offerta: pal({ ...DENTRO, cam: [9.4, 8.4], cast: [...DENTRO.cast, ['ravelliKc', 5, 7.8, 'right'], ['uomoKc', 3.4, 9, 'right']], prima: C => { if (!S.flags.liberaKc && S.flags.accKc !== trKc()) C.place(trKc(), 5.4, 9.8, 'right'); } }),
  camino: pal({ map: 'caminoKc', x: 9.6, y: 8.8, dir: 'right', cam: [9.6, 8.4], prima: C => { const L = [...QUATTRO.filter(k => k !== trKc()), trKc()]; C.spawn('sestoKc', 12, 8.4, 'left'); L.forEach((k, i) => C.spawn(k, 7.8 - i * 1.5, i % 2 ? 9.6 : 8.2, 'right')); } }),
  piazza: pal({ map: 'piazzaKc', x: 14, y: 12.6, dir: 'down', cam: [14, 12.6], cast: [['sestoKc', 16.2, 13, 'left'], ['feliceKc', 11.8, 15, 'up'], ['laviniaKc', 10.8, 12.4, 'right'], ['maestraKc', 17.8, 15, 'up'], ['placidaKc', 14.4, 15.4, 'up'], ['bartoloKc', 19, 12.6, 'left'], ['medardoKc', 9, 14, 'right']], prima: C => { const k = trKc(); if (k !== 'bartoloKc') { C.place(k, 18, 13.4, 'left'); C.pose(k, 'sit'); } if (k === 'placidaKc') C.place('laviniaKc', 14.4, 15.4, 'up'); } }),
  ganci: pal({ map: 'ganciMKc', x: 9.8, y: 5.4, dir: 'up', cam: [10.4, 6.4], cast: [['sestoKc', 12.2, 6, 'up']] }),
  firma: pal({ ...FONDO, map: 'quintaAKc', x: 9.4, y: 8.4, dir: 'down', cast: [['ravelliKc', 11, 9.4, 'left'], ['sestoKc', 11.6, 6.6, 'up'], ['bartoloKc', 6.8, 8, 'right'], ['laviniaKc', 7.4, 10.6, 'right'], ['medardoKc', 13.6, 8, 'left'], ['placidaKc', 13.4, 10.8, 'left']] }),
  riva: pal({ map: 'rivaKc', x: 11.4, y: 11, dir: 'right', cam: [12.6, 10.4] }),
});
const DOVE = [['fondaKc', 10.4, 9.6, 'up'], ['lampadeKc', 10.4, 9.4, 'up'], ['dormeKc', 13.4, 9.4, 'up'], ['pompeKc', 12, 9.4, 'up'], ['dentroKc', 9.4, 8.6, 'right']], ESCI = ['giu0', 'giu1', 'giu2', 'tavolo58', 'cassa58'];
const squadra = L => { const lv = Math.max(LV, ...Object.values(S.roster).map(m => m.lv)); for (const k of L) { if (!S.roster[k]) addMember(k, lv); else if (S.roster[k].lv < lv) { S.roster[k].lv = lv; S.roster[k].xp = 0; } } S.party = [...L]; healAll(); };
const sola = () => { S.party = ['zelmiraKc']; };
// Chi resta indietro lo sceglie chi gioca; all'ultimo scontro manca chi è dall'altra parte, o ha le mani legate
const fuori = id => /^ravelli/.test(id) && !S.flags.liberaKc ? trKc() : S.flags.dietroKc;
const scena = run => async C => {
  let tema = null; const n = attoKc(), Z = Object.assign(Object.create(C), { music: m => { tema = m; C.music(m); }, battle: async (k, o) => { squadra(['zelmiraKc', ...QUATTRO.filter(q => q !== fuori(k))]); const r = await C.battle(k, o); sola(); C.music(tema); return r; } });
  C.scene(); muto = true; tasto(); let r; try { r = await run(Z); } finally { muto = false; tasto(); } if (S.flags.finita) return; if (r === 'resta') { C.end(); return; }
  if (run !== R.apertura) S.flags.attoKc = n + 1; await C.fade(1, 450); C.goto(...DOVE[attoKc()]); S.obj = OBIETTIVI58[attoKc()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), PASSI = R.passi.map(scena);
const mancano = n => Object.keys(COSE58[n]).filter(k => !vistoKc(k)).length;
const parte = async C => { const n = attoKc(); if (n === 3) return PASSI[3](C); const m = mancano(n); if (await C.choose(m ? `${CHIEDE58[n]} ${m > 1 ? 'Ci sono ancora cose' : 'C\'è ancora una cosa'} da guardare${n < 4 ? ', e qui non si torna' : ''}.` : CHIEDE58[n], ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => { const t = COSE58[attoKc()][k][1]; await D(C, typeof t === 'function' ? t() : t); (S.flags.visKc ||= {})[k] = 1; C.W.sync(); };
const parla = (n, k) => async C => { const v = 't' + n + k; const q = GENTE58[n][k]; await D(C, (typeof q === 'function' ? q() : q)[vistoKc(v) ? 'b' : 'a']); (S.flags.visKc ||= {})[v] = 1; };
// Il taccuino si apre quando si cammina: pulsante accanto ad Azione, o tasto T
const apriT = () => { if (mondo && !mondo.lock) mondo.run(() => R.apriTaccuino()); };
const tasto = () => { const on = qui() && !muto && !S.flags.finita && mondo?.map === DOVE[attoKc()][0]; let b = document.getElementById('taccuinoKc'); if (!b) { if (!on) return; b = el('button', '#taccuinoKc win', 'Taccuino', ui.hud); b.onclick = apriT; addEventListener('keydown', e => { if (e.key === 't' && !e.repeat && !b.classList.contains('hide') && !ui.hud.classList.contains('hide')) apriT(); }); } b.classList.toggle('hide', !on); };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = [
  { bartoloKc: [3.8, 7.6, 'right'], laviniaKc: [8.8, 6.4, 'left'], medardoKc: [13.8, 8.6, 'left'], placidaKc: [4.4, 10.8, 'up'] },
  { bartoloKc: [7.4, 9, 'left'], laviniaKc: [13.6, 9.6, 'left'], medardoKc: [15.4, 6, 'left'], placidaKc: [10, 6, 'up'] },
  { bartoloKc: [7, 7.8, 'right'], laviniaKc: [11, 7.6, 'down'], medardoKc: [16.4, 8.4, 'left'], placidaKc: [20.8, 8, 'left'] },
  { bartoloKc: [4.6, 8, 'right'], laviniaKc: [14.8, 8.6, 'left'], medardoKc: [17.4, 11.4, 'left'], placidaKc: [7.8, 11.6, 'right'] },
  { sestoKc: [11.8, 7.8, 'left'], bartoloKc: [7, 5, 'up'], laviniaKc: [7.6, 11, 'right'], medardoKc: [4.6, 8.4, 'right'], placidaKc: [14.6, 10.6, 'left'] },
];
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || m !== DOVE[attoKc()][0] ? [] : Object.keys(GENTE58[attoKc()]).map(look => { const n = attoKc(), [x, y, dir] = POSTI[n][look]; return { look, x, y, dir, talk: parla(n, look) }; });
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  mondo = W; if (qui() && !muto && !S.flags.finita && m === DOVE[attoKc()][0]) { const n = attoKc(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI58[n]; for (const k in COSE58[n]) P(k, 'Guarda', guarda(k)); P(ESCI[n], n === 3 ? 'Decidi' : n === 4 ? 'La cassa' : 'Scendi', parte); }
  una.dress(m, W); tasto();
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.cinque = async W => { addMember('zelmiraKc', LV); sola(); healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
