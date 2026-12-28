// Mentono tutti: dove e quando succedono le scene di story41.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene40.js';
import { palco } from './scene3.js';
import './looks41.js';
import './chars41.js';
import '../coreo41.js';
import './maps41.js';
import * as R from './story41.js';
const { PALCHI41, NOMI41, OBIETTIVI41, COSE41, GENTE41, giornoSl, vistoSl } = R;
Object.assign(STORY.names, NOMI41);
const qui = () => S.storia === 'bugie';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
const PIAZZA = [['cesiraSl', 15.6, 16.4, 'right'], ['ginoSl', 20.4, 15.8, 'left'], ['nunzSl', 20.8, 17.4, 'left'], ['amilSl', 16.4, 18, 'right']];
const TAVOLA = [['filoSl', 11, 8.8, 'left'], ['cesiraSl', 5.6, 10.2, 'right'], ['nunzSl', 7.4, 11, 'up'], ['amilSl', 9.2, 11, 'up'], ['ginoSl', 11.2, 10.4, 'left']];
const FILA = [['cesiraSl', 15.4, 15.6, 'right'], ['nunzSl', 15, 17, 'right'], ['ginoSl', 16.4, 18.4, 'up'], ['amilSl', 18.2, 18.6, 'up']];
Object.assign(PALCHI41, {
  piazza: pal({ map: 'pietraSl', x: 18, y: 16.6, dir: 'right', cam: [18.2, 16.4], cast: PIAZZA }),
  cucina: pal({ map: 'cucinaSl', env: 'internoN', x: 5.6, y: 8.6, dir: 'right', cam: [8.4, 9], cast: TAVOLA }),
  notte: pal({ map: 'cucinaSl', env: 'internoN', x: 6.4, y: 10.4, dir: 'up', cam: [8.4, 9], cast: [['filoSl', 11, 8.8, 'left']] }),
  sentiero: pal({ map: 'rifugioSl', x: 11.4, y: 10.4, dir: 'right', cam: [13, 10], cast: [['cercaSl', 14.2, 9.8, 'left'], ['cercaSl', 15.2, 11, 'left', { id: 'c2' }]] }),
  gradino: pal({ map: 'rifugioSl', x: 11.8, y: 9.4, dir: 'right', cam: [13, 9], cast: [['nandoSl', 14, 9, 'left']] }),
  interroga: pal({ map: 'pietraSl', env: 'grigio', x: 18, y: 16.4, dir: 'right', cam: [18.2, 16.6], cast: [...FILA, ['orlacSl', 20.6, 16.2, 'left']] }),
  scende: pal({ map: 'pietraSl', env: 'grigio', x: 18, y: 16.4, dir: 'right', cam: [18.2, 16.6], cast: [...FILA, ['orlacSl', 20.6, 16.2, 'left'], ['nandoSl', 19.4, 18, 'up']] }),
  dopo: pal({ map: 'pietraSl', env: 'mattina', x: 18, y: 16.4, dir: 'right', cam: [18.2, 16.6], cast: [...FILA, ['orlacSl', 21, 15.6, 'left'], ['nandoSl', 19.8, 17.4, 'left']] }),
  casa: pal({ map: 'pietraSl', env: 'mattina', x: 18, y: 16.4, dir: 'right', cam: [18.2, 16.6], cast: [...FILA, ['nandoSl', 19.8, 17.4, 'left']] }),
  giovedi: pal({ map: 'cucinaSl', env: 'internoN', x: 4.6, y: 6.4, dir: 'right', cam: [8.4, 9], cast: TAVOLA }),
  tavola: pal({ map: 'cucinaSl', env: 'internoN', x: 4.6, y: 6.4, dir: 'right', cam: [8.4, 9], cast: [...TAVOLA, ['nandoSl', 8.4, 6.4, 'right']] }),
  giovedi2: pal({ map: 'cucinaSl', env: 'internoN', x: 4.6, y: 6.4, dir: 'right', cam: [8.4, 9], cast: TAVOLA, prima: Z => { Z.W.hero.hidden = true; } }),
  addio: pal({ map: 'pietraSl', env: 'alba', x: 19.8, y: 17.6, dir: 'left', cam: [18.2, 16.6], cast: [['filoSl', 16.4, 16.4, 'right'], ['nandoSl', 18.2, 16.6, 'left']] }),
  posta: pal({ map: 'cucinaSl', env: 'interno', x: 4.6, y: 6.4, dir: 'right', cam: [8.4, 9], cast: TAVOLA, prima: Z => { Z.W.hero.hidden = true; } }),
});
const LIBERO = ['pietraSl', 18, 17, 'down'];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { if (k === 'orlacSl') { addMember('nandoSl', 9); S.party = ['seleneSl', 'nandoSl']; healAll(); } const r = await C.battle(k, o); healAll(); S.party = ['seleneSl']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...LIBERO); S.obj = OBIETTIVI41[giornoSl()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), SERE = [0, 1].map(n => scena(R.sere[n], () => { S.flags.giornoSl = n + 1; })), ultimo = scena(R.sere[2]); // il terzo giorno va dritto fino in fondo: non si salva a metà
const quante = () => Object.keys(COSE41[giornoSl()]).filter(vistoSl).length;
const avanti = (q, run) => async C => { const n = quante(); if (await C.choose(n < 3 ? `${q} ${['Non hai ancora guardato niente.', 'C\'è ancora parecchio da guardare.', 'C\'è ancora qualcosa da guardare.'][n]}` : q, ['Sì', 'Non ancora']) === 0) return run(C); };
const bussa = C => giornoSl() === 2 ? D(C, `| La porta è accostata. Dentro, Filomena canta piano una canzone da soldati. Quella di Nando, col tamburo.\nseleneSl n| Non adesso.`) : avanti('Si fa sera. Bussare da Filomena?', SERE[giornoSl()])(C);
const guarda = k => async C => { await D(C, COSE41[giornoSl()][k][1]); (S.flags.vistiSl ||= {})[k] = 1; };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = { cesiraSl: [12.6, 13, 'down'], ginoSl: [17, 13.4, 'down'], amilSl: [11, 22.4, 'right'], nunzSl: [23.8, 22, 'left'] };
STORY.npcs = m => qui() ? muto || m !== 'pietraSl' ? [] : [...Object.entries(POSTI).map(([k, [x, y, dir]]) => ({ look: k, x, y, dir, talk: GENTE41[k] })), ...giornoSl() === 2 ? [{ look: 'orlacSl', x: 21, y: 17, dir: 'left', talk: avanti('«Allora, inquisitrice. Cominciamo?»', ultimo) }] : []] : una.npcs(m);
STORY.music = m => qui() ? m === 'pietraSl' ? giornoSl() === 2 ? 'cella' : 'villaggio' : 'ninna' : una.music?.(m); STORY.env = m => qui() ? m === 'pietraSl' && giornoSl() === 2 ? 'grigio' : null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && m === 'pietraSl') {
    const P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI41[giornoSl()];
    for (const k in COSE41[giornoSl()]) P(k === 'fumo' ? 'sentiero' : k, 'Guarda', guarda(k)); P('filomena', 'Bussa', bussa);
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.bugie = async W => { addMember('seleneSl', 8); S.party = ['seleneSl']; healAll(); W.enter(...LIBERO, true); return W.run(apri); };
