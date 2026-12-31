// E se fossi rimasto?: dove e quando succedono le scene di story51.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene50.js';
import { palco } from './scene3.js';
import './looks51.js';
import './chars51.js';
import '../coreo51.js';
import './maps51.js';
import * as R from './story51.js';
const { PALCHI51, NOMI51, NOTTE51, SALE51, OBIETTIVI51, CHIEDE51, COSE51, DARIO51, giornoEs, vistoEs, saEs } = R;
Object.assign(STORY.names, NOMI51);
const qui = () => S.storia === 'ese1', LV = 10;
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
const SED = { pose: 'sit' }, siede = Z => { Z.W.hero.pose = 'sit'; }, via = Z => { Z.W.hero.hidden = true; };
const CENA = { map: 'ufficioEs', env: 'internoN', x: 4.6, y: 7.4, dir: 'right', cam: [6.5, 6.4], cast: [['ilariaEs', 8.4, 7.4, 'left', SED]], prima: siede };
const ACQUA = { map: 'cascataEs', x: 13.4, y: 13.4, dir: 'right', cam: [14.6, 11.8] };
Object.assign(PALCHI51, {
  ponte: pal({ map: 'ponteEs', x: 31.4, y: 18.4, dir: 'left', cam: [30.6, 17.8], cast: [['ilariaEs', 28.6, 18.4, 'right'], ['nivesEs', 32.8, 16.8, 'left'], ['brandoEs', 32.6, 20, 'left'], ['ioneEs', 33.4, 18.4, 'left']] }),
  ordini: pal({ map: 'ufficioEs', x: 5, y: 7.2, dir: 'up', cam: [6.5, 5.6], cast: [['ilariaEs', 6.5, 3.2, 'down'], ['darioEs', 9.4, 8.6, 'left']] }),
  sciacalli: pal({ map: 'cenereEs', x: 14.6, y: 12.4, dir: 'right', cam: [16.2, 11.4], cast: [['darioEs', 13.6, 14, 'right'], ['sciacalloEs', 18.4, 12.4, 'left']] }),
  incontro: pal({ map: 'boscoEs', x: 14.6, y: 11, dir: 'right', cam: [16.2, 10.2] }),
  dopo1: pal({ map: 'cenereEs', x: 11.6, y: 17, dir: 'right', cam: [12.4, 15.4], cast: [['darioEs', 13.6, 17, 'left']] }),
  cena1: pal(CENA), cena2: pal(CENA), cenaU: pal({ ...CENA, env: 'internoN' }),
  dopo2: pal({ map: 'boscoEs', x: 15, y: 11, dir: 'right', cam: [16.2, 10.2], cast: [['brandoEs', 17.6, 11, 'left', SED]] }),
  notte: pal({ map: 'ufficioEs', env: 'internoN', x: 6.5, y: 5.6, dir: 'up', cam: [6.5, 5.8] }),
  commissario: pal({ ...ACQUA, x: 13, y: 13.6, dir: 'right', cam: [14.8, 12.4], cast: [['drusiEs', 15.8, 13.6, 'left'], ['darioEs', 11.2, 14.6, 'right'], ['ilariaEs', 14.4, 11.4, 'up'], ['guardiaEs', 17.4, 12.6, 'left', { id: 'g1' }], ['guardiaEs', 17.4, 14.9, 'left', { id: 'g2' }]] }),
  dopo3: pal({ ...ACQUA, cast: [['ilariaEs', 15.6, 13.4, 'left']] }),
  sale: pal({ ...ACQUA, x: 13.8, y: 12.4, dir: 'up' }),
  guardia: pal({ ...ACQUA, env: 'neveT', x: 13, y: 13.4, dir: 'right', cam: [14, 11.8], cast: [['ilariaEs', 15.4, 13.4, 'left', SED]], prima: Z => { siede(Z); Z.prop('falo', 14.2, 14.6); } }),
  dentro: pal({ map: 'santuarioEs', x: 12.4, y: 13.6, dir: 'right', cam: [13, 13], cast: [['nivesEs', 13.8, 12.4, 'left'], ['brandoEs', 16, 14.2, 'left'], ['linaEs', 11.4, 15.2, 'up'], ['ioneEs', 10.8, 12.8, 'right']] }),
  fuoriEs: pal({ ...ACQUA, env: 'neveT', x: 13.6, y: 13.4, dir: 'down', cast: [['ilariaEs', 15.2, 13.4, 'down', SED]] }),
  sessantadue: pal({ map: 'forteNEs', env: 'neveT', x: 24, y: 24, dir: 'up', cam: [17.8, 17.2], cast: [['ilariaEs', 18.4, 18.6, 'left'], ['holtEs', 20.2, 17.4, 'left']], prima: via }),
});
const DOVE = [['cenereEs', 16, 17.6, 'up'], ['boscoEs', 13.4, 18.6, 'up'], ['cascataEs', 11, 17, 'up']], CHI = { sciacalliEs: ['darioEs'], brandoEs: [], commEs: ['ilariaEs'], commDueEs: ['ilariaEs'], commTreEs: ['ilariaEs'] };
const notte = () => S.flags.notteEs === 1, dove = () => notte() ? ['ufficioEs', 9.4, 8.4, 'up'] : DOVE[giornoEs()], obj = () => notte() ? SALE51 : OBIETTIVI51[giornoEs()]; // la notte del secondo giorno si gira da soli per il comando
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const L = CHI[k], lv = Math.max(LV, S.roster.arenEs.lv); for (const q of L) { if (!S.roster[q]) addMember(q, lv); else S.roster[q].lv = Math.max(lv, S.roster[q].lv); } S.party = ['arenEs', ...L]; healAll(); const r = await C.battle(k, o); healAll(); S.party = ['arenEs']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...dove()); S.obj = obj(); C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), SERE = [scena(R.sere[0], () => { S.flags.giornoEs = 1; }), scena(R.sere[1])], frugare = scena(R.cassetto, () => { S.flags.notteEs = 2; S.flags.giornoEs = 2; }), ultimo = scena(R.sere[2]); // il terzo giorno va dritto fino in fondo: non si salva a metà
const torna = async C => { const n = giornoEs(), m = Object.keys(COSE51[n]).filter(k => !vistoEs(k)).length; if (m) { await D(C, [`| Manca ancora ${m > 1 ? 'qualcosa' : 'una cosa'} da guardare. ${['La capitana chiede sempre tutto.', 'Il bosco non ha finito di parlare.', 'Il commissario chiederà di tutto.'][n]}`][0]); return; } if (await C.choose(saEs(n) < 2 ? `${CHIEDE51[n]} Dario ha ancora qualcosa da raccontare.` : CHIEDE51[n], ['Sì', 'Non ancora']) === 0) return [...SERE, ultimo][n](C); };
const guarda = k => async C => { await D(C, COSE51[giornoEs()][k].t); (S.flags.vistiEs ||= {})[k] = 1; C.W.sync(); };
const dario = async C => { const n = giornoEs(), i = saEs(n), L = DARIO51[n]; await D(C, i < 2 ? L[i][1] : [`darioEs n| Io ho detto tutto, esploratore. Mi sento leggero.`, `darioEs n| Se torna l'orso, io salgo su quest'albero. L'ho già scelto.`, `darioEs c| Buongiorno. Buongiorno. Mi esercito a non diventare rosso.`][n]); if (i < 2) (S.flags.saEs ||= [0, 0, 0])[n] = i + 1; };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTO = [[14, 15.6, 'right'], [11.4, 16, 'right'], [9.6, 14, 'right']];
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita || notte() || m !== DOVE[giornoEs()][0] ? [] : [{ look: 'darioEs', x: POSTO[giornoEs()][0], y: POSTO[giornoEs()][1], dir: POSTO[giornoEs()][2], talk: dario }];
STORY.music = m => qui() ? notte() ? 'memoria' : null : una.music?.(m); STORY.env = m => qui() ? notte() && m === 'ufficioEs' ? 'internoN' : null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && notte() && m === 'ufficioEs') {
    S.obj = SALE51; for (const k in NOTTE51) { const p = W.stage.prop(k); if (p) p.act = { l: 'Cerca', run: C => D(C, NOTTE51[k]) }; }
    const p = W.stage.prop('cassettoEs'); if (p) p.act = { l: 'Cerca', run: frugare };
  } else if (qui() && !muto && m === DOVE[giornoEs()][0]) {
    const n = giornoEs(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI51[n];
    for (const k in COSE51[n]) P(k, 'Guarda', guarda(k)); P('rientro51', n < 2 ? 'Torna al forte' : 'Posa il sale', torna);
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.ese1 = async W => { addMember('arenEs', LV); S.party = ['arenEs']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
