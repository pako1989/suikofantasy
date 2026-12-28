// A primavera: dove e quando succedono le scene di story48.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene47.js';
import { palco } from './scene3.js';
import './looks48.js';
import './chars48.js';
import '../coreo48.js';
import './maps48.js';
import * as R from './story48.js';
const { PALCHI48, NOMI48, OBIETTIVI48, COSE48, tappaDb, vistoDb } = R;
Object.assign(STORY.names, NOMI48);
const qui = () => S.storia === 'debito';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
const siedi = (...L) => Z => L.forEach(k => Z.pose(k, 'sit')), CASA = { map: 'casaDb', env: 'interno', x: 7, y: 9, dir: 'right', cam: [9.4, 8.6] };
Object.assign(PALCHI48, {
  pero: pal({ map: 'bivioDb', env: 'alba', x: 9.4, y: 11, dir: 'up', cam: [11.4, 10.6], cast: [['cavallaDb', 12.8, 11, 'left'], ['pastoraDb', 14.4, 11.8, 'left']] }),
  banco: pal({ map: 'bivioDb', env: 'giorno', x: 19.8, y: 13.6, dir: 'right', cam: [20.6, 13.4], cast: [['pastoraDb', 22, 13.6, 'left'], ['cavallaDb', 18, 14.4, 'right']], prima: siedi('oresteDb') }),
  capanna: pal({ map: 'capannaDb', env: 'internoN', x: 7.6, y: 8.2, dir: 'right', cam: [9, 8], cast: [['bereDb', 10.4, 8.2, 'left']] }),
  nebbia: pal({ map: 'colleDb', env: 'notte', x: 13, y: 10.6, dir: 'up', cam: [14, 10], cast: [['cavallaDb', 11.4, 11.6, 'right'], ['bereDb', 15.4, 11.4, 'up']] }),
  tavola: pal({ ...CASA, cast: [['egidiaDb', 11.8, 9, 'left']] }), tavola2: pal({ ...CASA, cast: [['egidiaDb', 11.8, 9, 'left']], prima: siedi('oresteDb', 'egidiaDb') }), tavola3: pal({ ...CASA, env: 'mattina', cast: [['egidiaDb', 11.8, 9, 'left']], prima: siedi('oresteDb') }),
  tomba: pal({ map: 'fioreDb', env: 'mattina', x: 6.8, y: 11, dir: 'right', cam: [9, 11], cast: [['egidiaDb', 8.6, 11, 'up'], ['bereDb', 11.2, 11.8, 'left'], ['cavallaDb', 13, 11.6, 'left']] }),
  tomba2: pal({ map: 'fioreDb', env: 'tramonto', x: 9.6, y: 11.2, dir: 'down', cam: [9.6, 11.2], cast: [['egidiaDb', 8, 11.4, 'right'], ['bereDb', 11.2, 11.6, 'left'], ['pastoraDb', 12.4, 12.4, 'left']], prima: siedi('oresteDb', 'egidiaDb', 'bereDb', 'pastoraDb') }),
  strada: pal({ map: 'sogliaDb', env: 'giorno', x: 11.6, y: 14, dir: 'right', cam: [12.4, 13.6], cast: [['cavallaDb', 13.6, 14.4, 'right']] }),
  notte: pal({ map: 'casaDb', env: 'internoN', x: 13.6, y: 6.4, dir: 'left', cam: [11.6, 9.4], cast: [['egidiaDb', 11.8, 9, 'right']], prima: siedi('egidiaDb') }),
  soglia: pal({ map: 'sogliaDb', env: 'alba', x: 11.8, y: 11.4, dir: 'up', cam: [13, 11.8], cast: [['egidiaDb', 13, 10.4, 'left'], ['cavallaDb', 16, 12, 'left']] }),
});
const DOVE = [['bivioDb', 12, 12.4, 'up'], ['capannaDb', 9, 7, 'down'], ['casaDb', 8, 11, 'up']], CHI = ['pastoraDb', 'bereDb', 'egidiaDb'], POSTI = [[22.4, 13.8, 'left'], [12.4, 9, 'left'], [12.4, 9.4, 'left']];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { addMember('cavallaDb', 9); S.party = ['oresteDb', 'cavallaDb']; healAll(); const r = await C.battle(k, o); healAll(); S.party = ['oresteDb']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...DOVE[tappaDb()]); S.obj = OBIETTIVI48[tappaDb()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), GIRI = R.giri.map((f, n) => scena(f, n < 2 ? () => { S.flags.tappaDb = n + 1; } : null)); // l'ultima tappa va dritta fino in fondo: non si salva a metà
const guarda = k => async C => { await D(C, COSE48[tappaDb()][k][1]); (S.flags.vistiDb ||= {})[k] = 1; C.W.sync(); };
const PARLA = ['Parlare del tempo con la pastora?', 'Sederti con Berengario?', 'Sederti a tavola con Egidia?'];
const colloquio = async C => { const i = tappaDb(), n = Object.keys(COSE48[i]).filter(vistoDb).length; if (await C.choose(n < 3 ? `${PARLA[i]} ${['Non hai ancora guardato niente.', 'C\'è ancora parecchio da guardare.', 'C\'è ancora qualcosa da guardare.'][n]}` : PARLA[i], ['Sì', 'Non ancora']) === 0) return GIRI[i](C); };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const i = tappaDb(); if (muto || S.flags.finita || m !== DOVE[i][0]) return []; const [x, y, dir] = POSTI[i], L = [{ look: CHI[i], x, y, dir, talk: colloquio }]; if (!i) L.push({ look: 'cavallaDb', x: 13.4, y: 11, dir: 'left', talk: guarda('zoccoli') }); return L; };
STORY.music = m => qui() ? ({ bivioDb: 'speranza', capannaDb: 'memoria' })[m] || 'ninna' : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita && m === DOVE[tappaDb()][0]) {
    const n = tappaDb(), P = (id, l, t) => { const p = W.stage.prop(id); if (p) p.act = { l, run: typeof t === 'string' ? C => D(C, t) : t }; }; S.obj = OBIETTIVI48[n];
    for (const k in COSE48[n]) if (k !== 'zoccoli') P(k, k === 'collina' ? 'Esci' : COSE48[n][k][0], guarda(k));
    if (!n) { P('tomba48', 'Guarda', `| La lapide. Non è più liscia.
      oresteDb n| Ti hanno portato un cavallo, Leandro. Vero. Mangia. Credevo che l'avresti voluto sapere.`); P('cartello48', 'Leggi', `| Quattro frecce. Qualcuno le ha rimesse dritte tutte e quattro. Dietro il palo c'è ancora inciso «*Torno subito*».
      | Sotto, con un'altra mano, fresco: «*Anch'io*». La mano è quella della pastora.`); }
    if (n) P('finestra48', 'Guarda', n === 1 ? `| Due occhi, grandi come scudi, guardano dentro. Quando Oreste si avvicina, è solo la luna. Due lune.
      oresteDb n| ...Buonasera.` : `| Primavera ha finito il basilico. Adesso valuta le tende.
      oresteDb n| Signora. Siamo ospiti.
      cavallaDb n| *Mastica guardandolo negli occhi.*`);
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.debito = async W => { addMember('oresteDb', 9); S.party = ['oresteDb']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
