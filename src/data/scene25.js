// Posta d'inverno: dove e quando succedono le scene di story25.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, talk, turns } from './story.js';
import './scene24.js';
import { palco } from './scene3.js';
import './looks25.js';
import './chars25.js';
import '../coreo25.js';
import './maps25.js';
import * as R from './story25.js';
import { CARTELLI } from './cartelli.js';
const { PALCHI25, NOMI25, TAPPE, COSE25, DOPO } = R;
Object.assign(STORY.names, NOMI25);
const qui = () => S.storia === 'posta', U = 'postaPo', C0 = 'cornoPo', SED = { pose: 'sit' };

let muto = false; // durante una scena gli abitanti li sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const smilza = (x, y, d) => F('smilzaCon') ? [['smilzaPo', x, y, d]] : [];
const mula = (x, y, d = 'right') => C => C.spawn('mulaPo', x, y, d, { cre: 'mulaPo', id: 'duchessa', solid: 0 });
const P = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { nascondi(Z.W); o.prima?.(Z); } })(C);
// Una tappa: Lidia, Fermino e chi c'è. gente: chi abita lì
const tappa = (map, x, y, gente = [], o = {}) => P({ map, x, y, dir: 'up', cam: [x, y - 2], cast: () => [['ferminoPo', x - 1.5, y + .5, 'up'], ...smilza(x + 1.5, y + .7, 'up'), ...gente], ...o });
Object.assign(PALCHI25, {
  ufficio: P({ map: U, x: 10.4, y: 6.4, dir: 'up', cam: [9.6, 6.2], cast: [['delfoPo', 6.6, 4.2, 'down']] }),
  ufficioFine: P({ map: U, x: 10.4, y: 6.4, dir: 'left', cam: [9.4, 6.4], cast: [['delfoPo', 6.6, 4.2, 'down']] }),
  strada: P({ map: 'stradaPo', x: 17.6, y: 8.4, dir: 'right', cam: [16, 7.4], cast: () => [['ferminoPo', 19.2, 8, 'right'], ...smilza(12.4, 8.6, 'right')], prima: mula(15, 8.2) }),
  notte: C => { const k = TAPPE[R.giro().qui].casa ? R.giro().qui : 'baitaPo', b = STANZE[k]; return P({ map: k, x: b[0], y: b[1], dir: 'left', cam: [b[0] - .6, b[1] - 1.4], env: 'internoN', cast: () => [['ferminoPo', b[0] - 2, b[1], 'right'], ...smilza(b[0] + 2, b[1] + .8, 'left')] })(C); },
  bivacco: P({ map: 'stradaPo', x: 17.4, y: 8.6, dir: 'left', cam: [16, 7.4], env: 'notte', prima: C => { C.prop('bracere', 15.6, 8.2); mula(18.6, 6.8, 'left')(C); }, cast: () => [['ferminoPo', 13.8, 8.6, 'right'], ...smilza(15.8, 10, 'up')] }),
  mulinoPo: tappa('mulinoPo', 8, 8, [['rosalbaPo', 8.6, 5.8, 'down']]),
  segheriaPo: tappa('segheriaPo', 10, 9.4, [['pinoPo', 7.4, 7, 'right'], ['tilioPo', 13, 7, 'left']]),
  baitaPo: tappa('baitaPo', 6.4, 8), rifugioPo: tappa('rifugioPo', 9.4, 9.6, [['clotildePo', 8.2, 7.4, 'down']]),
  osservaPo: tappa('osservaPo', 8.4, 8, [['ofeliaPo', 9.4, 5.6, 'down']]), eremoPo: tappa('eremoPo', 7, 8.4, [['amerigoPo', 7.6, 6.2, 'down']]),
  boscoPo: tappa('boscoPo', 13.4, 9.6), golaPo: tappa('golaPo', 12, 10), pontePo: tappa('pontePo', 12.6, 13.4, [['smilzaPo', 13.9, 10.8, 'down', SED]], { cast: () => [['ferminoPo', 11, 13.9, 'up'], ['smilzaPo', 13.9, 10.8, 'down', SED]] }),
  passo: tappa('passoPo', 14.4, 12, [], { prima: mula(17.4, 13.4, 'left') }),
  galleria: P({ map: 'galleriaPo', x: 20, y: 9.4, dir: 'right', cam: [21, 8], cast: () => [['ferminoPo', 18.2, 9.6, 'right'], ...smilza(17.4, 8.4, 'right')], prima: mula(14.6, 9.6) }),
  dopoGalleria: P({ map: 'galleriaPo', x: 20.8, y: 9.4, dir: 'left', cam: [20.6, 8], cast: () => [['ferminoPo', 19, 9.4, 'right'], ...smilza(17.4, 8.2, 'right')], prima: mula(14.6, 9.6) }),
  corno: P({ map: C0, x: 17, y: 14.4, dir: 'up', cam: [17, 13.2], cast: () => [['saturninaPo', 18.4, 13.2, 'left'], ['ferminoPo', 15.2, 14.6, 'up'], ...smilza(19.8, 15, 'up'), ['cornoPo1', 13.6, 13, 'right'], ['cornoPo2', 20.6, 12.8, 'left'], ['cornoPo3', 14.8, 12.6, 'down'], ['cornoPo4', 21.4, 14.2, 'left'], ['cornoPo1', 12.6, 14.4, 'right', { id: 'co5' }]], prima: mula(17.4, 16.6, 'left') }),
});
// Dove si dorme e dove si rientra: posto di Lidia di notte, posto dell'arrivo
const STANZE = { postaPo: [9, 8], mulinoPo: [9, 7.4], segheriaPo: [9, 8.6], baitaPo: [8, 7.4], rifugioPo: [16.4, 9.6], osservaPo: [12.4, 8.6], eremoPo: [6, 7.4] };
const ARRIVO = { postaPo: [8, 9], mulinoPo: [8, 9], segheriaPo: [10, 9.6], baitaPo: [6, 8.4], rifugioPo: [9.6, 10.4], osservaPo: [8, 9], eremoPo: [7, 9], pontePo: [13, 14], boscoPo: [13, 11], golaPo: [12, 12], passoPo: [14, 13] };

// Esegue una scena, poi rimette il gruppo nella tappa a cui è arrivato
const scena = (run, torna = 1) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); if (tema) C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita || !torna) return;
  const k = R.giro().qui; C.scene(); await C.fade(1, 450); if (F('ultimaPo')) C.goto(C0, 17, 15.4, 'up'); else if (F('colpoGiuPo')) C.goto('galleriaPo', 20.8, 10, 'right'); else C.goto(k, ...ARRIVO[k], 'up'); C.obj(R.metaPo()); C.save(); C.end(); await C.fade(0, 500);
};
// Dalla carta alla tappa. Una giornata può finire in un posto diverso da quello scelto
const viaggia = async C => {
  const k = await R.carta(C), g = R.giro(); if (!k) { C.goto(g.qui, ...ARRIVO[g.qui], 'up'); return; }
  return scena(async Z => { const a = await R.strada(Z, k); g.qui = a; await R.arrivo(Z, a); })(C);
};
const riposa = async C => { if (await R.letto(C)) return scena(async Z => { const g = R.giro(), a = await R.dorme(Z); if (a !== g.qui || F('buferaPo')) { g.qui = a; await R.arrivo(Z, a); } })(C); };

// ---------------------------------------------------------------- Le tappe: abitanti e oggetti
const chi = (k, look) => async C => { const p = DOPO[look]?.(); if (p) return p(C); if (TAPPE[k].lettera && !S.flags['data_' + k]) return scena(R.consegna(k))(C); };
const GENTE = {
  postaPo(N) { N('delfoPo', 6.6, 4.2, 'down', chi('postaPo', 'delfoPo')); },
  mulinoPo(N) { N('rosalbaPo', 9.6, 6.8, 'down', chi('mulinoPo', 'rosalbaPo')); },
  segheriaPo(N) { N('pinoPo', 6.8, 7.4, 'right', chi('segheriaPo', 'pinoPo')); N('tilioPo', 13.4, 7.4, 'left', chi('segheriaPo', 'tilioPo')); },
  rifugioPo(N) { N('clotildePo', 8.4, 7.4, 'down', chi('rifugioPo', 'clotildePo')); },
  osservaPo(N) { N('ofeliaPo', 9.6, 6.6, 'down', chi('osservaPo', 'ofeliaPo')); },
  eremoPo(N) { N('amerigoPo', 8, 6.8, 'down', chi('eremoPo', 'amerigoPo')); },
  cornoPo(N) {
    if (!F('ultimaPo')) return;
    N('saturninaPo', 20, 13.4, 'left', turns('poSat', `saturninaPo n| D'inverno ci raccontiamo sempre le stesse storie. A febbraio le abbiamo finite. A marzo le raccontiamo al contrario.`, `saturninaPo n| La campana è lì. Tirate piano, che la corda è di quell'epoca.`));
    N('cornoPo1', 12.6, 13.4, 'right', turns('poCo1', `| Una donna con la pala. Guarda la borsa della posta, e non chiede niente.\nlidiaPo n| Ce n'è una anche per lei. È per tutti.\n| Si toglie i guanti. Con i guanti, dice, non si ricevono lettere.`));
    N('cornoPo3', 22.6, 14, 'left', turns('poCo3', `| Un uomo tocca la giacca di Fermino, poi quella di Lidia. Vuole essere sicuro.\nferminoPo n| Siamo veri.\n| L'uomo dice che è quello che direbbe un fantasma.`));
  },
  pontePo(N) { if (R.giro().visti.pontePo && !S.roster.smilzaPo) N('smilzaPo', 14.4, 13, 'left', turns('poSmi', `smilzaPo n| Il ponte adesso ha tutte le assi. Mi rovinate il mercato.`, `smilzaPo n| Se vedete mia madre, a Cornovento, dite che... No. Niente. Dite che il ponte regge.`)); },
};
const VESTE = (m, st, act) => {
  if (muto) return; if (m === C0) { if (F('ultimaPo')) act(st.prop('campanaPo'), 'Suona', scena(R.perTutti)); return; }
  if (m === 'galleriaPo') { for (const [k, p] of [['murettoPo', st.prop('murettoPo')], ['franaPo', st.prop('franaPo')], ['cappottoPo', st.props.find(q => q.k === 'cassa')]]) act(p, 'Guarda', C => D(C, R.GALLERIA[k])); act(st.addProp('lanterna', 23, 9.6, { id: 'lampadaPo', nofoot: 1 }), 'Raccogli', scena(R.lettera)); return; }
  for (const k in COSE25) { const p = st.prop(k); if (p) act(p, 'Guarda', C => D(C, typeof COSE25[k] === 'function' ? COSE25[k]() : COSE25[k])); }
  if (m === 'segheriaPo' && F('data_segheriaPo')) st.props = st.props.filter(p => p.k !== 'tramezzoPo' || p.o.id === 'tramezzoPo');
  act(st.prop('dormiPo'), 'Dormi', riposa); act(st.prop('nidoPo'), 'Guarda', R.nido); if (m === U) act(st.prop('bancoPo'), 'Riposa', riposa);
};
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => !qui() ? una.env?.(m) : R.giro().luce <= 2 && ['pontePo', 'boscoPo', 'golaPo'].includes(m) ? 'tramonto' : null; STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => !qui() ? una.exit?.(m, to) : to === 'valle' ? viaggia : null;
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE(m, W.stage, (p, l, run) => { if (p) p.act = { l, run }; }); una.dress(m, W); };
Object.assign(CARTELLI, { pontePo: [`| «Ponte vecchio. Portata massima: una mula, contenta.» Sotto, a coltello: «Le assi le ho io. S.»`] });
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.posta = async W => { addMember('lidiaPo', 8); healAll(); W.enter(U, 8, 9, 'up', true); return W.run(scena(R.inizio)); };
