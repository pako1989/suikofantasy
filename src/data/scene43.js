// Una parola l'una: dove e quando succedono le scene di story43.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene42.js';
import { palco } from './scene3.js';
import './looks43.js';
import './chars43.js';
import '../coreo43.js';
import './maps43.js';
import * as R from './story43.js';
const { PALCHI43, NOMI43, OBIETTIVI43, COLLOQUI, BORSE, GENTE43, giornoGf, dettoGf, borsaGf } = R;
Object.assign(STORY.names, NOMI43);
const qui = () => S.storia === 'fabbro';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
Object.assign(PALCHI43, {
  arrivo: pal({ map: 'varco1Gf', x: 19, y: 14.6, dir: 'down', cam: [19.6, 13.6], cast: [] }),
  fucina: pal({ map: 'varco1Gf', env: 'neveT', x: 18.6, y: 12.2, dir: 'left', cam: [17.6, 12], cast: [['nelaGf', 15.6, 12.2, 'right']] }),
  lapidi: pal({ map: 'lapidiGf', env: 'neveT', x: 9.2, y: 14.2, dir: 'left', cam: [9, 12.6], cast: [['nelaGf', 6.8, 14.3, 'up']] }),
  diciannove: pal({ map: 'varco4Gf', x: 15.4, y: 22.8, dir: 'left', cam: [14.6, 21.6], cast: [['nelaGf', 12.8, 22.7, 'right'], ['ullaGf', 17.8, 23.4, 'left'], ['bollaGf', 17.8, 20.8, 'left']], prima: Z => { const b = Z.W.ents.find(e => e.look === 'bollaGf'); if (b) b.hidden = true; } }),
  soglia: pal({ map: 'varco4Gf', env: 'neveT', x: 15.6, y: 22.8, dir: 'left', cam: [14.4, 21.6], cast: [['nelaGf', 13, 22.6, 'right']] }),
  strada: pal({ map: 'varco4Gf', env: 'neveT', x: 15.6, y: 22.6, dir: 'left', cam: [14.4, 21.6], cast: [['nelaGf', 12.8, 23, 'right']] }),
  lapidi2: pal({ map: 'lapidiGf', env: 'mattina', x: 9, y: 14.2, dir: 'left', cam: [8.6, 12.6], cast: [['nelaGf', 6.6, 14.2, 'up']] }),
  tavola: pal({ map: 'festaGf', x: 15, y: 11.6, dir: 'down', cam: [15, 12.6], cast: [['nelaGf', 13.2, 11.6, 'down'], ['ullaGf', 17, 11.6, 'down'], ['bastGf', 12.6, 14.6, 'up'], ['gesuGf', 15, 14.8, 'up'], ['bollaGf', 17.4, 14.6, 'up']] }),
  soglia2: pal({ map: 'lapidiGf', env: 'neveT', x: 10, y: 14.2, dir: 'up', cam: [9.4, 12.6], cast: [], prima: Z => Z.pose('goranGf', 'sit') }),
});
const MAPPA = n => ['varco1Gf', 'varco2Gf', 'varco3Gf'][n], LIBERO = [19, 14.6, 'down'];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { addMember('nelaGf', 9); S.party = ['goranGf', 'nelaGf']; healAll(); const r = await C.battle(k, o); healAll(); S.party = ['goranGf']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(MAPPA(giornoGf()), ...LIBERO); S.obj = OBIETTIVI43[giornoGf()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), SERA = [0, 1].map(n => scena(R.passi[n], () => { S.flags.giornoGf = n + 1; delete S.flags.borsaGf; })), ultimo = scena(async C => { await R.colloquio('nelaC')(C); await R.passi[2](C); }); // l'ultima va dritta fino in fondo: non si salva a metà
const manca = () => Object.keys(COLLOQUI[giornoGf()]).filter(k => dettoGf(k) === undefined).length;
const chiudiGiorno = async C => { const n = manca(), r = borsaGf(); if (await C.choose(n ? `Finire la giornata? ${n === 1 ? 'C\'è ancora una persona che ti cerca' : `Ci sono ancora ${n} persone che ti cercano`}.` : `Finire la giornata? Nella borsa ${r === 1 ? 'resta una parola' : `restano ${r} parole`}, per stasera.`, ['Sì', 'Non ancora']) === 0) return SERA[giornoGf()](C); };
const monta = async C => { if (await C.choose('Montare la porta della diciannove?', ['Sì', 'Non ancora']) === 0) return ultimo(C); };
const POSTI = [{ nelaGf: [14, 14.8, 'right'], bastGf: [11.4, 13.4, 'up'], ullaGf: [12.6, 13.2, 'down'], gesuGf: [26, 15.4, 'right'] }, { nelaGf: [14, 11.8, 'right'], ullaGf: [9, 13, 'down'], bollaGf: [24.4, 16.8, 'left'], gesuGf: [28.4, 14, 'up'], bastGf: [6, 17.8, 'right'] }, { gesuGf: [26, 17.4, 'left'], ullaGf: [10.6, 13.2, 'down'], bastGf: [7.4, 15.4, 'right'] }];
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => !qui() ? una.npcs(m) : muto || m !== MAPPA(giornoGf()) ? [] : [...GENTE43(giornoGf()).map(([look, k, talk]) => { const [x, y, dir] = POSTI[giornoGf()][look]; return { look, x, y, dir, talk, ...(k && dettoGf(k) === undefined ? { segno: '!' } : {}) }; }), ...(giornoGf() === 2 ? [{ look: 'nelaGf', x: 12.4, y: 22.6, dir: 'right', talk: C => D(C, `nelaGf n| Io tengo il perno. Lei tiene la porta. È pronta. Cioè, sono pronta. Cioè, manca lei.`) }] : [])];
STORY.music = m => qui() ? ({ festaGf: 'speranza' })[m] || 'varco' : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && m === MAPPA(giornoGf())) {
    const P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI43[giornoGf()];
    if (giornoGf() < 2) P('incudine43', 'Chiudi', chiudiGiorno); else P('diciannove', 'Monta', monta);
    P('cardini43', 'Guarda', C => D(C, `| Centoquattro cardini in fila. L'ultimo, in fondo, è appeso girato verso il muro.`)); P('carro43', 'Guarda', C => D(C, `| Le porte. Quercia, tre assi, quattro dita di spessore. In un angolo di ognuna c'è un numero, piccolo. Su una c'è disegnato anche un topo. È un disegno vecchio, ricopiato.`));
    if (giornoGf() < 2) P('diciannove', 'Guarda', C => D(C, `| Lo stipite della diciannove. In basso, a un palmo da terra, c'è un buco quadrato, rifinito benissimo. Troppo piccolo per un gatto.`));
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.fabbro = async W => { addMember('goranGf', 9); S.party = ['goranGf']; healAll(); W.enter(MAPPA(0), ...LIBERO, true); return W.run(apri); };
