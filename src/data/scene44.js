// Manca qualcosa: dove e quando succedono le scene di story44.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene43.js';
import { palco } from './scene3.js';
import './looks44.js';
import './chars44.js';
import '../coreo44.js';
import './maps44.js';
import * as R from './story44.js';
const { PALCHI44, NOMI44, OBIETTIVI44, COSE44, GENTE44, giornoFs, vistoFs } = R;
Object.assign(STORY.names, NOMI44);
const qui = () => S.storia === 'zuppa';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } });
const TAVOLA = [['ubaldoFs', 7, 9.2, 'right'], ['cleliaFs', 13, 9.2, 'left'], ['pioFs', 11.4, 10.8, 'up'], ['quagliaFs', 8.6, 10.8, 'up']], CENA = { map: 'cucinaFs', env: 'internoN', x: 10, y: 7.4, dir: 'down', cam: [10, 8.8], cast: TAVOLA };
Object.assign(PALCHI44, {
  tavola: pal({ ...CENA, env: 'interno', cast: [['quagliaFs', 10, 11, 'up'], ['ubaldoFs', 7, 9.2, 'right'], ['cleliaFs', 13, 9.2, 'left'], ['pioFs', 12.4, 11, 'up']] }),
  fuochi: pal({ map: 'cucinaFs', env: 'internoN', x: 9, y: 6, dir: 'right', cam: [10, 7], cast: [['ubaldoFs', 11, 6.2, 'left'], ['pioFs', 12.6, 7.2, 'up']] }),
  fuochi2: pal({ map: 'cucinaFs', env: 'internoN', x: 9, y: 6, dir: 'right', cam: [10, 7], cast: [['cleliaFs', 11, 6.2, 'left'], ['pioFs', 12.6, 7.2, 'up']] }),
  fuochi3: pal({ map: 'cucinaFs', env: 'interno', x: 10, y: 6, dir: 'up', cam: [10, 7], cast: [['pioFs', 12, 6.4, 'left']], prima: Z => { const e = Z.W.ents.find(e => e.look === 'pioFs'); if (e) e.hidden = true; } }),
  assaggio: pal(CENA), assaggio2: pal(CENA), verita: pal({ ...CENA, env: 'interno' }), tavola2: pal({ ...CENA, env: 'interno' }),
  cortile: pal({ map: 'cortileFs', env: 'notte', x: 13, y: 12.4, dir: 'right', cam: [14, 12.4], cast: [['quagliaFs', 11.7, 13.1, 'right'], ['cuginoFs', 16, 11.8, 'left'], ['sguatteraFs', 16.6, 13.2, 'left']] }),
  porta: pal({ map: 'cucinaFs', env: 'internoN', x: 13.4, y: 11.4, dir: 'right', cam: [12.4, 9.6], cast: [] }),
  radice: pal({ map: 'cantinaFs', x: 10, y: 10.6, dir: 'right', cam: [11.6, 9.8], cast: [['quagliaFs', 9, 11.8, 'right']] }),
  partenza: pal({ map: 'cortileFs', env: 'mattina', x: 14, y: 13, dir: 'down', cam: [14, 12.4], cast: [['pioFs', 12.4, 13.4, 'right'], ['cleliaFs', 15.8, 12, 'left'], ['ubaldoFs', 12.4, 11.6, 'right']] }),
  finestra: pal({ map: 'cucinaFs', env: 'internoN', x: 10, y: 7.4, dir: 'down', cam: [13.4, 7], cast: [['cleliaFs', 13, 7.4, 'right'], ['ospiteFs', 15, 5, 'left']], prima: Z => { Z.W.hero.hidden = true; } }),
});
const DOVE = [['cucinaFs', 10, 11.6, 'up'], ['cortileFs', 14, 12, 'down'], ['cantinaFs', 9, 9, 'up']];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { addMember('quagliaFs', 9); S.party = ['foscoFs', 'quagliaFs']; healAll(); const r = await C.battle(k, o); healAll(); S.party = ['foscoFs']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...DOVE[giornoFs()]); S.obj = OBIETTIVI44[giornoFs()]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura), SERE = [0, 1].map(n => scena(R.sere[n], () => { S.flags.giornoFs = n + 1; })), ultimo = scena(R.sere[2]); // il terzo giorno va dritto fino in fondo: non si salva a metà
const chiede = (q, run) => async C => { const n = Object.keys(COSE44[giornoFs()]).filter(vistoFs).length; if (await C.choose(n < 3 ? `${q} ${['Non hai ancora guardato niente.', 'C\'è ancora parecchio da guardare.', 'C\'è ancora qualcosa da guardare.'][n]}` : q, ['Sì', 'Non ancora']) === 0) return run(C); };
const guarda = k => async C => { await D(C, COSE44[giornoFs()][k][1]); (S.flags.vistiFs ||= {})[k] = 1; C.W.sync(); };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = [{ quagliaFs: [8, 11.6, 'right'], ubaldoFs: [3.4, 8, 'right'], cleliaFs: [15.6, 7.4, 'left'], pioFs: [13, 11.4, 'left'] }, { quagliaFs: [11.6, 16.4, 'right'], ubaldoFs: [10.6, 12.6, 'down'], cleliaFs: [16.6, 16.8, 'left'], pioFs: [18.8, 13.4, 'right'] }, { quagliaFs: [7.4, 11.6, 'up'], pioFs: [13, 6.4, 'right'] }];
STORY.npcs = m => !qui() ? una.npcs(m) : muto || m !== DOVE[giornoFs()][0] ? [] : Object.entries(GENTE44[giornoFs()]).map(([look, talk]) => { const [x, y, dir] = POSTI[giornoFs()][look]; return { look, x, y, dir, talk }; });
STORY.music = m => qui() ? ({ cortileFs: 'villaggio', cantinaFs: 'memoria' })[m] || 'ninna' : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
const OGGETTO = { vaso: 'vaso44' };
STORY.dress = (m, W) => {
  if (qui() && !muto && m === DOVE[giornoFs()][0]) {
    const n = giornoFs(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI44[n];
    for (const k in COSE44[n]) P(OGGETTO[k] || k, 'Guarda', guarda(k));
    if (!n) { P('teresa', 'Cucina', chiede('Cucinare la zuppa di Ubaldo?', SERE[0])); P('ritratto', 'Guarda', C => D(C, `| Un ritratto. «*Gualberto Bondi, marito.*» Il pittore ha fatto quello che poteva. Gli occhi sembrano quelli di uno che ha appena sentito chiudere una dispensa.`)); P('finestra', 'Guarda', C => D(C, `| La finestra sopra l'acquaio. Non chiude bene.\n| Fosco ci appoggia due dita. È un'abitudine che non sa di avere.`)); }
    if (n === 1) P('casaF44', 'Entra', chiede('Rientrare e cucinare la zuppa di Clelia?', SERE[1]));
    if (n === 2) { P('scala44', 'Sali', chiede('Salire a cucinare la zuppa di Ersilia?', ultimo)); P('radice44', 'Guarda', C => D(C, `| Una vite vecchissima, che è entrata dal muro e non se n'è più andata. I grappoli sono neri. Nessuno, nemmeno Ubaldo, li ha mai assaggiati.\nfoscoFs n| Meno male.`)); }
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.zuppa = async W => { addMember('foscoFs', 9); S.party = ['foscoFs']; healAll(); W.enter(...DOVE[0], true); return W.run(apri); };
