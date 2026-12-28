// Scusi il ritardo: dove e quando succedono le scene di story49.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene48.js';
import { palco } from './scene3.js';
import './looks49.js';
import './chars49.js';
import '../coreo49.js';
import './maps49.js';
import * as R from './story49.js';
const { PALCHI49, NOMI49, OBIETTIVI49, COSE49, GENTE49, giornoSk, vistoSk } = R;
Object.assign(STORY.names, NOMI49);
const qui = () => S.storia === 'scuse';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
const CORTILE = { map: 'cortileSk', x: 13, y: 14, dir: 'right', cam: [14, 13.6] }, SED = { pose: 'sit' };
const CENA = { map: 'cucinaSk', env: 'internoN', x: 7.4, y: 10, dir: 'up', cam: [9, 8.6] }, siede = Z => { Z.W.hero.pose = 'sit'; };
Object.assign(PALCHI49, {
  arrivo: pal({ ...CORTILE, x: 14, y: 14.4, dir: 'up', cast: [['junSk', 12.2, 13, 'right']] }),
  sfida1: pal({ ...CORTILE, cast: [['junSk', 11.2, 12.4, 'right'], ['tamoSk', 16, 14, 'left'], ['nipoteSk', 17.6, 12.6, 'left', { id: 'nip1' }], ['nipoteSk', 17.6, 15.4, 'left', { id: 'nip2' }], ['kikuSk', 14.4, 16, 'up']] }),
  sfida2: pal({ ...CORTILE, cast: [['junSk', 11.2, 12.4, 'right'], ['umeSk', 16, 14, 'left'], ['kikuSk', 14.4, 16, 'up']] }),
  cena1: pal({ ...CENA, cast: [['junSk', 6.7, 8.4, 'right', SED], ['tamoSk', 11.3, 8.4, 'left', SED], ['nipoteSk', 10.6, 10.4, 'up', { ...SED, id: 'nip1' }], ['kikuSk', 9, 10.6, 'up', SED]], prima: siede }),
  cena2: pal({ ...CENA, cast: [['junSk', 6.7, 8.4, 'right', SED], ['umeSk', 11.3, 8.4, 'left', SED], ['tamoSk', 11.9, 10.2, 'left', SED], ['kikuSk', 10.4, 10.4, 'up', SED]], prima: siede }),
  verita: pal({ map: 'salaSk', env: 'internoN', x: 10, y: 9, dir: 'down', cam: [10, 9.4], cast: [['kikuSk', 10, 11.4, 'up'], ['tamoSk', 12.2, 11.8, 'up'], ['umeSk', 7.8, 11.6, 'up'], ['junSk', 10, 5.6, 'down']] }),
  scelta: pal({ map: 'cortileSk', env: 'notte', x: 13.2, y: 16.8, dir: 'down', cam: [14, 16], cast: [['junSk', 14.8, 16.8, 'down', SED], ['kikuSk', 16.4, 15.6, 'left']], prima: siede }),
  mattino: pal({ ...CORTILE, env: 'mattina', x: 14, y: 14.6, dir: 'down', cast: [['junSk', 12.4, 14.2, 'right'], ['umeSk', 16, 14, 'left'], ['kikuSk', 14, 16.6, 'up'], ['tamoSk', 17, 16, 'left']] }),
  lezione: pal({ ...CORTILE, env: 'mattina', x: 14, y: 12.4, dir: 'down', cast: [['tamoSk', 11, 15, 'up'], ['nipoteSk', 12.6, 15.4, 'up'], ['kikuSk', 14, 15.2, 'up'], ['umeSk', 15.6, 15.4, 'up'], ['junSk', 17.2, 14.6, 'up']] }),
  lista: pal({ map: 'cucinaSk', env: 'internoN', x: 11.6, y: 9.8, dir: 'left', cam: [9.4, 8.6], cast: [['junSk', 9, 9.8, 'up', SED]] }),
});
const DOVE = [['cortileSk', 14, 16.8, 'up'], ['cucinaSk', 9, 10.4, 'up'], ['salaSk', 10, 12, 'up']];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const due = k === 'daimyoSk'; if (due) addMember('junSk', 9); S.party = due ? ['sayaSk', 'junSk'] : ['sayaSk']; healAll(); const r = await C.battle(k, o); healAll(); S.party = ['sayaSk']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...DOVE[giornoSk()]); S.obj = OBIETTIVI49[giornoSk()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), SERE = [0, 1].map(n => scena(R.sere[n], () => { S.flags.giornoSk = n + 1; })), ultimo = scena(R.sere[2]); // il terzo giorno va dritto fino in fondo: non si salva a metà
const pronta = ['Mettersi in guardia e provare la forma?', 'Provare la forma in cucina?', 'Fare la forma intera?'];
const chiede = run => async C => { const n = Object.keys(COSE49[giornoSk()]).filter(vistoSk).length, q = pronta[giornoSk()]; if (await C.choose(n < 3 ? `${q} ${['Non hai ancora visto nessun gesto.', 'Mancano due gesti da vedere.', 'Manca un gesto da vedere.'][n]}` : q, ['Sì', 'Non ancora']) === 0) return run(C); };
const guarda = k => async C => { await D(C, COSE49[giornoSk()][k][1]); (S.flags.vistiSk ||= {})[k] = 1; C.W.sync(); };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = [{ junSk: [10.8, 12.4, 'left'], kikuSk: [16.4, 17, 'up'] }, { junSk: [11.8, 7, 'left'], kikuSk: [4.6, 9.6, 'right'] }, { junSk: [14, 6.4, 'right'], kikuSk: [7, 13.2, 'up'] }];
STORY.npcs = m => !qui() ? una.npcs(m) : muto || m !== DOVE[giornoSk()][0] ? [] : Object.entries(GENTE49[giornoSk()]).map(([look, talk]) => { const [x, y, dir] = POSTI[giornoSk()][look]; return { look, x, y, dir, talk }; });
STORY.music = m => qui() ? ({ cortileSk: 'brina', salaSk: 'memoria' })[m] || 'ninna' : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && m === DOVE[giornoSk()][0]) {
    const n = giornoSk(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI49[n];
    for (const k in COSE49[n]) P(k, 'Guarda', guarda(k)); P('forma49', 'In guardia', chiede([...SERE, ultimo][n]));
    if (!n) P('cancello49', 'Guarda', C => D(C, `| Il cancello in cima alle scale. Un cardine ha ceduto.\n| Sul palo di destra ci sono delle tacche, una sopra l'altra. L'ultima arriva alla spalla di Saya.`));
    if (n === 1) P('fuoco49', 'Guarda', C => D(C, `| Il bollitore fischia piano. Il maestro lo toglie dal fuoco un attimo prima. Sempre un attimo prima.`));
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.scuse = async W => { addMember('sayaSk', 9); S.party = ['sayaSk']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
