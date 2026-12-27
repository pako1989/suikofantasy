// La regina ha tre battute: dove e quando succedono le scene di story26.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F } from './story.js';
import './scene25.js';
import { palco } from './scene3.js';
import './looks26.js';
import './chars26.js';
import '../coreo26.js';
import './maps26.js';
import * as R from './story26.js';
const { PALCHI26, NOMI26, COSE26, PARLA } = R;
Object.assign(STORY.names, NOMI26);
const qui = () => S.storia === 'recita', Q = 'quinteSp', TRE = ['attoUnoSp', 'attoDueSp', 'attoTreSp'];

const SED = { pose: 'sit' };
let muto = false; // durante una scena le persone le sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const P = o => C => { S.flags.inScena = o.scena ? 1 : 0; return palco({ buio: 1, ...o, prima: Z => { nascondi(Z.W); o.prima?.(Z); } })(C); };
// La sala: chi guarda, sempre allo stesso posto
const GENTE = [['pubSp1', 5, 15.2, 'up'], ['pubSp2', 6, 15.2, 'up'], ['ludovicaSp', 9, 15.2, 'up'], ['pubSp3', 15.4, 15.2, 'up'], ['pubSp4', 19.4, 15.2, 'up'], ['pubSp2', 16.2, 17.4, 'up', { id: 'pb5' }], ['pubSp1', 8.6, 17.4, 'up', { id: 'pb6' }]];
const PALCO = [['ducaSp', 23.4, 9.4, 'left', { id: 'ducaPalco' }], ['ursinoSp', 25, 9.4, 'left', { id: 'ursinoSp' }]], CELSO = ['celsoSp', 12.4, 11.6, 'up'];
const inScena = (map, cast, o = {}) => P({ map, scena: 1, x: 13, y: 8.4, dir: 'down', cam: [12.8, 8.6], cast: [...GENTE, ...PALCO, CELSO, ...cast], ...o });
Object.assign(PALCHI26, {
  cortile: P({ map: 'corteSp', x: 9.4, y: 12.4, dir: 'up', cam: [11.4, 10], cast: [['taddeoSp', 12.4, 12, 'up'], ['lapoSp', 14.8, 12.6, 'left'], ['fiammettaSp', 7.6, 14.6, 'right'], ['celsoSp', 16.6, 12, 'left']] }),
  quinte: P({ map: Q, x: 12.4, y: 9, dir: 'down', cam: [12.4, 9], cast: [['taddeoSp', 10.4, 8.6, 'right'], ['lapoSp', 14.6, 8.4, 'left'], ['fiammettaSp', 9, 10.4, 'right'], ['celsoSp', 15.4, 10.6, 'left']] }),
  atto1: inScena(TRE[0], [['taddeoSp', 10.6, 8, 'right'], ['lapoSp', 15.6, 8.8, 'left']]),
  atto2: inScena(TRE[1], [], { cast: [...GENTE, ['ducaSp', 23.4, 9.4, 'left'], PALCO[1], CELSO, ['taddeoSp', 11, 8, 'right'], ['lapoSp', 16.4, 9.4, 'left']] }),
  atto3: inScena(TRE[2], [], { x: 11, dir: 'right' }),
  fineTerzo: inScena(TRE[2], [['ducaSp', 14.6, 8, 'left'], ['lapoSp', 7, 9.6, 'right'], ['taddeoSp', 7.6, 7.4, 'right'], ['berengariaSp', 19, 7.4, 'left']], { x: 11, dir: 'right', cast: [...GENTE, PALCO[1], CELSO, ['ducaSp', 14.6, 8, 'left'], ['lapoSp', 7, 9.6, 'right'], ['taddeoSp', 7.6, 7.4, 'right'], ['berengariaSp', 19, 7.4, 'left']] }),
  intervallo1: P({ map: Q, x: 12.4, y: 9, dir: 'left', cam: [12.4, 9], cast: [['taddeoSp', 10.2, 8.8, 'right'], ['lapoSp', 14.8, 8.6, 'left'], ['fiammettaSp', 9.4, 10.6, 'right'], ['celsoSp', 16, 10.4, 'left']] }),
  intervallo2: P({ map: Q, x: 12.4, y: 9.4, dir: 'down', cam: [12.4, 9.4], cast: [['taddeoSp', 10.2, 9, 'right'], ['lapoSp', 13.4, 11.4, 'up', { pose: 'sit' }], ['fiammettaSp', 11.6, 11.4, 'right'], ['celsoSp', 15.6, 9.6, 'left']] }),
  sotto: P({ map: 'sottoSp', x: 15, y: 9.4, dir: 'right', cam: [18.4, 8.6], cast: [['taddeoSp', 13.4, 8.6, 'right'], ['lapoSp', 13.6, 10.4, 'right'], ['guardiaSp', 20, 8, 'left'], ['guardiaSp', 20.4, 10.4, 'left', { id: 'gs2' }], ['berengariaSp', 23, 7.4, 'left']] }),
  liberata: P({ map: 'sottoSp', x: 17.6, y: 9.6, dir: 'right', cam: [18.4, 9], cast: [['taddeoSp', 15.8, 8.8, 'right'], ['lapoSp', 16, 10.8, 'right'], ['fiammettaSp', 18.6, 11.4, 'up'], ['berengariaSp', 20, 9, 'left']] }),
  ultimo: P({ map: Q, x: 12, y: 9.4, dir: 'right', cam: [12.6, 9.2], cast: [['berengariaSp', 13.8, 9.2, 'left'], ['taddeoSp', 10, 8.6, 'right'], ['lapoSp', 10.2, 10.8, 'right'], ['fiammettaSp', 15.4, 10.8, 'left'], ['celsoSp', 16.4, 8.8, 'left']] }),
  saluti: inScena(TRE[2], [], { x: 11.4, dir: 'right', cast: [...GENTE, PALCO[1], CELSO, ['ducaSp', 13.6, 8.2, 'left'], ['taddeoSp', 8, 8, 'right'], ['lapoSp', 7.4, 9.6, 'right'], ['berengariaSp', 16.6, 7.8, 'left'], ['fiammettaSp', 9.6, 7, 'right']] }),
  mattino: P({ map: 'corteSp', x: 12, y: 11, dir: 'left', cam: [11.4, 10], env: 'mattina', cast: [['ducaSp', 14.2, 11.6, 'left'], ['taddeoSp', 10, 12.4, 'right'], ['lapoSp', 8.6, 13.6, 'right'], ['berengariaSp', 13, 13.4, 'up'], ['fiammettaSp', 7.4, 15, 'right'], ['celsoSp', 16, 13.4, 'left'], ['ursinoSp', 15.4, 9, 'left'], ['arrigoSp', 17, 10.4, 'left']] }),
});

// Esegue una scena, poi rimette il gruppo dietro le quinte
const scena = run => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); if (tema) C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; S.flags.inScena = 0; } if (S.flags.finaleSp !== undefined) return;
  C.scene(); await C.fade(1, 450); C.goto(Q, 13, 10.4, 'up'); C.obj(R.metaSp()); C.save(); C.end(); await C.fade(0, 500);
};
// Celso dà il segnale: da lì si va in scena, con o senza minuti avanzati
const celso = async C => {
  await D(C, R.minuti() ? `celsoSp n| Q-quando v-vuoi. ${R.minuti() === 1 ? 'C\'è a-ancora un m-minuto' : `Ci sono a-ancora ${R.minuti()} m-minuti`}.` : `celsoSp d| È o-ora.`);
  if (await C.choose(['Il primo atto sta per cominciare.', 'Il secondo atto sta per cominciare.', 'Il terzo atto sta per cominciare. Dopo, non si torna indietro.'][R.atto()], ['In scena!', 'Non ancora'])) return; return scena([R.primo, R.secondo, R.terzo][R.atto()])(C);
};
const DOVE = {
  quinteSp(N) { N('celsoSp', 16, 12.4, 'left', celso, { segno: 1 }); N('fiammettaSp', 11.4, 13.4, 'up', PARLA.fiammettaSp); N('taddeoSp', 7.4, 8.4, 'right', PARLA.taddeoSp, { id: 'taddeoQ' }); N('lapoSp', 19.4, 7.4, 'left', PARLA.lapoSp, { id: 'lapoQ', ...(R.atto() === 2 ? SED : {}) }); if (R.atto() === 1) N('ludovicaSp', 20, 9.4, 'left', PARLA.ludovicaSp); if (F('liberaSp')) N('berengariaSp', 14.4, 6.6, 'down', PARLA.berengariaSp); },
  corridoioSp(N) { N('arrigoSp', 7.4, 6.4, 'right', async C => F('in_paggio') ? PARLA.arrigoSp(C) : R.cerca('paggio')(C)); },
};
const VESTE = (m, st, act) => {
  if (muto) return; for (const k in COSE26) { const p = st.prop(k); if (p) act(p, 'Guarda', C => D(C, typeof COSE26[k] === 'function' ? COSE26[k]() : COSE26[k])); }
  for (const k in R.MACCHINE) act(st.prop(k + 'Sp'), F('pr_' + k) ? 'Guarda' : 'Prepara', R.prepara(k)); for (const k of ['locandina', 'copione', 'baule', 'ritratto']) act(st.prop(k + 'Sp'), 'Guarda', R.cerca(k));
};
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) DOVE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m);
// Sotto il palco si scende solo dal secondo intervallo
STORY.exit = (m, to) => !qui() ? una.exit?.(m, to) : m === Q && to === 'sottoSp' && !F('liberaSp') ? async C => { C.goto(Q, 24, 10, 'left'); await D(C, `| La scala che va sotto il palco è chiusa con un lucchetto. Nuovo. Ginepra ha le chiavi di tutto. Di questo, no.`); } : null;
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); if (m === Q && !muto) nascondi(W); VESTE(m, W.stage, (p, l, run) => { if (p) p.act = { l, run }; }); una.dress(m, W); };
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.recita = async W => { addMember('ginepraSp', 8); healAll(); W.enter('corteSp', 9.4, 12.4, 'up', true); return W.run(scena(R.inizio)); };
