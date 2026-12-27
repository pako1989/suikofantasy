// Consegnare a mezzanotte: dove e quando succedono le scene di story21.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F } from './story.js';
import './scene19.js';
import { palco } from './scene3.js';
import './looks21.js';
import './chars21.js';
import '../coreo21.js';
import './maps21.js';
import * as R from './story21.js';
import { OSSERVA } from './osserva.js';
const { PALCHI21, NOMI21 } = R;
const qui = () => S.storia === 'giallo', A = 'atrioGi', Z = 'salaGi', K = 'cucinaGi', U = 'studioGi', E = 'serraGi', T = 'terrazzaGi', SED = { pose: 'sit' }, QUATTRO = ['ragazzaX', 'cuocoX', 'attriceX', 'orologiaiaX'];
Object.assign(STORY.names, NOMI21);

let muto = false; // durante una scena gli abitanti li sceglie il palco
const P = o => palco({ buio: 1, ...o }), MA = ['maestroGi', 11, 6.7, 'down', SED];
const macchine = (C, k, L) => L.forEach(([x, y], i) => C.spawn(k + i, x, y, 'left', { cre: k + 'Gi', id: k + i, solid: 0 }));
Object.assign(PALCHI21, {
  arrivo: P({ map: T, x: 13.4, y: 5.4, dir: 'up', cam: [14.8, 5.4], cast: [['maestroGi', 15.4, 3, 'down']] }),
  zuppa: P({ map: Z, x: 12, y: 9.8, dir: 'up', cam: [12.4, 7.4], cast: [['maestroGi', 12, 6, 'down'], ['cuocoX', 9, 8.8, 'right'], ['attriceX', 15.4, 6.2, 'left'], ['orologiaiaX', 15.6, 8.8, 'left']] }),
  scoperta: P({ map: U, x: 10, y: 9, dir: 'up', cam: [11.4, 7], cast: [MA, ['orologiaiaX', 12.8, 7.8, 'left'], ['attriceX', 13, 9.6, 'up'], ['cuocoX', 8.4, 7.8, 'right']] }),
  atrio: P({ map: A, x: 11, y: 9.4, dir: 'right', cam: [12.4, 8], cast: [['orologiaiaX', 9.4, 8.4, 'right'], ['cuocoX', 12.2, 7.8, 'right'], ['attriceX', 9.6, 10.6, 'right']], prima: C => macchine(C, 'valletto', [[15, 6.8], [16.4, 8.6], [15.2, 10.6]]) }),
  petto: P({ map: U, x: 10.4, y: 9.6, dir: 'up', cam: [11.4, 7.4], cast: [MA, ['orologiaiaX', 13, 9.2, 'up'], ['attriceX', 8, 8, 'right'], ['cuocoX', 12, 10.6, 'up']], prima: C => macchine(C, 'spazzino', [[13.6, 6.8], [8.4, 6.4], [14.6, 8.2]]) }),
  pietra: P({ map: E, x: 15, y: 9.4, dir: 'up', cam: [17, 7.6], cast: [['attriceX', 18.8, 8.2, 'up', SED], ['cuocoX', 17.2, 8.8, 'up'], ['orologiaiaX', 20.4, 8.6, 'up']] }),
  tavola: P({ map: Z, x: 12, y: 9.8, dir: 'up', cam: [12.2, 7.6], cast: [['cuocoX', 8.6, 8, 'right'], ['attriceX', 15.6, 7.8, 'left'], ['orologiaiaX', 14, 6, 'down']] }),
  pendola: P({ map: U, x: 9.6, y: 9.8, dir: 'up', cam: [11.2, 7], cast: [MA, ['cuocoX', 11.2, 10.2, 'up'], ['attriceX', 12.8, 9.6, 'up'], ['orologiaiaX', 8.2, 8.6, 'up']] }),
  chiave: P({ map: U, x: 9, y: 9.2, dir: 'right', cam: [11.2, 7.2], cast: [MA, ['cuocoX', 8.8, 7.2, 'right'], ['attriceX', 13, 9, 'left'], ['orologiaiaX', 13, 7.2, 'left']], prima: C => C.swap('pendolaGi', 'pendolaGi1') }),
  giovedi: P({ map: Z, x: 14.8, y: 9.6, dir: 'left', cam: [12.8, 7.4], cast: [['maestroGi', 12, 6, 'down'], ['cuocoX', 9.4, 9.6, 'up'], ['attriceX', 9.6, 6.2, 'down'], ['orologiaiaX', 14.4, 6.2, 'down']] }),
  limoni: P({ map: E, x: 14, y: 9.4, dir: 'up', env: 'alba', cam: [16.6, 7.4], cast: [['cuocoX', 15.8, 9.4, 'up'], ['attriceX', 17.4, 8.8, 'up'], ['orologiaiaX', 20.4, 8.4, 'left']], prima: C => C.prop('targaGi', 13.4, 7) }),
  volo: P({ map: T, x: 10.4, y: 11.8, dir: 'left', env: 'alba', cam: [10, 11.6] }),
  // Alla partenza c'è chi è stato accusato, vicino alla funivia, e gli altri due lontani
  partenza: C => { const k = S.flags.colpevole, [a, b] = QUATTRO.slice(1).filter(q => q !== k); return P({ map: T, x: 14.4, y: 13, dir: 'right', env: 'alba', cam: [20.4, 10.6], cast: [[k, 22.6, 11.4, 'right'], [a, 18.4, 9.6, 'right'], [b, 18.6, 12.2, 'right']] })(C); },
});

// Esegue una scena, poi rimette Vinca in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  // In casa Vinca gira da sola; negli scontri ci sono tutti e quattro
  const X = Object.assign(Object.create(C), { battle: async (k, o) => { const prima = S.party; S.party = [...QUATTRO]; try { return await C.battle(k, o); } finally { S.party = prima; } } });
  C.scene(); muto = true; try { await run(X); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); C.obj(S.obj); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
// Dopo ogni confessione si guarda se è ora di far avanzare la notte
const deponi = k => async C => {
  if (R.detto(k)) return D(C, R.dopoDeposto[k]); if (!await R.deponi(k)(C)) return C.end(); C.save();
  if (!F('petto') && R.confessati() === 3) return scena(R.petto, [U, 11, 10, 'up'])(C); C.obj(R.meta()); C.end();
};
const limone = async C => R.prova('pietra') ? D(C, `| «E. Q. Aveva ancora fame.» Il limone, accanto, fa fiori d'inverno, che non è la stagione. Forse nessuno gliel'ha detto.`) : scena(R.limone, [E, 15, 9.4, 'left'])(C);

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const GENTE = {
  cucinaGi(N) { if (!R.pronto()) N('cuocoX', 9, 5.4, 'down', deponi('samuele')); },
  terrazzaGi(N) { if (!F('petto')) N('attriceX', 19.8, 9.6, 'right', deponi('leonora')); },
  atrioGi(N) { if (F('petto') && !R.pronto()) N('attriceX', 6, 8, 'up', C => D(C, `attriceX n| Guardavo il ritratto. È somigliante, ma non è lui neanche quello. Non fischia.`)); },
  studioGi(N) { N('maestroGi', 11, 6.7, 'down', R.guarda.poltrona, SED); if (!R.pronto()) N('orologiaiaX', 15.4, 7.6, 'left', C => deponi(F('petto') ? 'zenobia2' : 'zenobia')(C)); },
  salaGi(N) { if (!R.pronto()) return; N('cuocoX', 7.4, 8.6, 'right', C => D(C, `cuocoX n| Ho apparecchiato. Per quattro. Non riesco a smettere.`)); N('attriceX', 17.4, 9.4, 'left', C => D(C, `attriceX n| Mi siedo di profilo. Se è una tragedia, il profilo aiuta.`)); N('orologiaiaX', 16.6, 5.6, 'left', C => D(C, `orologiaiaX n| Mezzanotte meno undici. Quando vuole.`)); },
};
const VESTE = {
  terrazzaGi(st, act) { act('cabinaGi', 'Guarda', R.guarda.cabina); act('alianteGi', 'Guarda', R.guarda.aliante); },
  atrioGi(st, act) { act('ritrattoGi', 'Guarda', R.guarda.ritratto); },
  cucinaGi(st, act) { act('ricetteGi', 'Leggi', R.guarda.ricette); act('dispensaGi', 'Guarda', R.guarda.dispensa); },
  studioGi(st, act) {
    act('pendolaGi', 'Guarda', R.guarda.pendola); act('scrivaniaGi', 'Guarda', R.guarda.scrivania); act('ingranaggiGi', 'Guarda', C => D(C, `| Il banco da lavoro. Ruote, molle, un braccio elegante con il polsino già cucito. ${F('petto') ? 'Adesso si capisce a che cosa serviva.' : 'Un pezzo di ricambio, forse. Per che cosa?'}`));
    const via = () => { const p = st.prop('ciuffoGi'); st.props = st.props.filter(q => q !== p); }; if (R.prova('ciuffo')) via(); else act('ciuffoGi', 'Raccogli', async C => { await R.guarda.ciuffo(C); via(); });
  },
  serraGi(st, act) { act('limoneGi', 'Guarda', limone); act('targaGi', 'Leggi', limone); },
  salaGi(st, act) {
    act('ficusGi', 'Guarda', R.guarda.ficus);
    act('tavolataGi', R.pronto() ? 'Riunisci tutti' : 'Guarda', async C => { if (!R.pronto()) return D(C, `| Quattro piatti, quattro bicchieri. ${F('petto') ? 'Tre usati.' : 'Il posto del Maestro è il più pulito.'}`); if (await C.choose('È quasi mezzanotte. Dire a tutti che cosa è successo?', ['Sì', 'Non ancora'])) return; C.save(); return scena(R.accusa)(C); });
  },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto && F('indagine')) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => !qui() ? una.exit?.(m, to) : to === E && !F('petto') ? C => D(C, `| La serra. La porta a vetri è chiusa a chiave, e i vetri sono appannati da dentro. Si vede solo un'ombra tonda, con dei punti gialli.`) : null;
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); if (!muto) VESTE[m]?.(W.stage, (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }); una.dress(m, W); };
Object.assign(OSSERVA, {
  [A]: { libreria: [`| Manuali di meccanica, e un romanzo rosa nascosto dietro il volume sulle molle. C'è una dedica: «A L., che non lo leggerà».`], cassetti: [`| Un cassetto è pieno di biglietti di teatro. Sono tutti dello stesso spettacolo, trentadue repliche.`] },
  [Z]: { libreria: [`| Ricettari. Alla voce «zucca» c'è un segnalibro. La voce «come chiedere a qualcuno se sta bene» non c'è.`], stufa: [`| Tiepida. Vicino ci sono tre sedie, girate in tre direzioni diverse.`] },
  [U]: { libreria: [`| Orologi, dal pavimento al soffitto. Fermi fanno più rumore di quando andavano.`], cassetti: [`| Un cassetto foderato di velluto, con un'impronta a forma di stella. È vuoto.`] },
  [K]: { stufa: [`| La zuppa sobbolle. Ce n'è per quattro, più una.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.giallo = async W => { for (const k of QUATTRO) addMember(k, 5); S.party = ['ragazzaX']; healAll(); W.enter(T, 13.4, 5.4, 'up', true); return W.run(scena(R.inizio, [A, 12, 11, 'up'])); };
