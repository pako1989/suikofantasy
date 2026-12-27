// La testimone non ricorda niente: dove e quando succedono le scene di story28.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, set, talk } from './story.js';
import './scene27.js';
import { palco } from './scene3.js';
import './looks28.js';
import './chars28.js';
import '../coreo28.js';
import { LUOGHI28 } from './maps28.js';
import * as R from './story28.js';
import { ui } from '../ui.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
import { regge } from '../mani.js';
const { PALCHI28, NOMI28, VOCI28, VEDUTE, COSE28, POSTI28, STATI, ora, dove } = R;
Object.assign(STORY.names, NOMI28);
const qui = () => S.storia === 'testimone', V = 'rivaTe', M = 'moloTe', T = 'torreTe', NOTTE = ['tramonto', 'festa', 'festa', 'notte', 'mattina', 'mattina'];
const QUADRANTE = ['orologio9Te', 'orologio11Te', 'orologio1Te', 'orologio3Te', 'orologioTe', 'orologioTe'], mano = () => S.flags.manoTe, sprite = k => ({ capra: 'capraFTe', velo: 'veloTe', prosciutto: 'prosciuttoTe', batacchio: 'batacchioTe', torta: 'tortaTe', carriola: ora() < 2 && (muto || !F('q1carriola')) ? 'carriolaVTe' : 'carriolaTe' })[k];

let muto = false; // durante una scena gli abitanti li sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: C => { for (const e of C.W.ents) if (e.fol) e.hidden = true; o.prima?.(C); } });
const cre = (k, x, y, dir, id) => C => C.spawn('irideTe', x, y, dir, { cre: k, id, solid: 0 }), insieme = (...L) => C => L.forEach(f => f(C)), porta = (x, y) => C => C.prop('portaTe', x, y), sera = o => pal({ map: V, env: 'notte', ...o });
Object.assign(PALCHI28, {
  fontana: pal({ map: V, env: 'mattina', x: 23, y: 22.4, dir: 'down', cam: [23, 21.6], cast: [['martaTe', 20.4, 22.6, 'right']] }),
  tre: sera({ x: 23, y: 22.6, dir: 'left', cam: [22, 21.6], cast: [['cosimoTe', 20.8, 22.4, 'right'], ['violaTe', 25.4, 23, 'left']] }),
  campane: pal({ map: T, env: 'notte', x: 6, y: 7.4, dir: 'right', cam: [8, 6.6], cast: [['violaTe', 8, 6.4, 'up'], ['cosimoTe', 10.4, 7, 'left']], prima: C => C.prop('prosciuttoTe', 9.4, 5.6, { nofoot: 1 }) }),
  nanna: pal({ map: T, env: 'notte', x: 10.6, y: 7.6, dir: 'left', cam: [8.4, 7.4], cast: [['violaTe', 7, 8.4, 'down', { pose: 'sit' }], ['cosimoTe', 8.2, 7.4, 'left']] }),
  usciereC: sera({ env: 'alba', x: 22, y: 22.8, dir: 'right', cam: [24, 21.8], cast: [['cosimoTe', 21, 22.4, 'right']], prima: insieme(porta(27.6, 22), cre('usciereTe', 26, 23.2, 'left', 'usciere')) }),
  una: sera({ env: 'festa', x: 13, y: 20.6, dir: 'left', cam: [12, 20], cast: [['cosimoTe', 11, 20.8, 'right'], ['violaTe', 15.2, 20.2, 'left'], ['irideTe', 8.6, 21.6, 'down'], ['basilioTe', 6.6, 21, 'right'], ['gemmaTe', 9.8, 22.6, 'up']] }),
  candeline: sera({ env: 'festa', x: 14.6, y: 11.8, dir: 'right', cam: [16.6, 11.2], cast: [['violaTe', 16.6, 11.6, 'up'], ['cosimoTe', 18.8, 11.4, 'left']] }),
  cavallo: sera({ x: 9, y: 12.8, dir: 'up', cam: [8, 11.4], cast: [['violaTe', 7.4, 11.4, 'right'], ['cosimoTe', 10.6, 12, 'left']], prima: insieme(cre('capraTe', 8.4, 11.2, 'right', 'capraV'), cre('ocaTe', 5.4, 11.6, 'right', 'oca1'), cre('ocaTe', 5, 12.6, 'right', 'oca2')) }),
  usciereB: sera({ env: 'festa', x: 26, y: 20.6, dir: 'right', cam: [27.6, 19.6], cast: [['cosimoTe', 24.4, 20.2, 'right'], ['violaTe', 24.8, 22.6, 'right']], prima: insieme(porta(31.6, 19.4), cre('usciereTe', 29.2, 20.6, 'left', 'usciere')) }),
  undici: sera({ env: 'festa', x: 21, y: 22.8, dir: 'right', cam: [23, 21.8], cast: [['violaTe', 23, 21, 'down', { pose: 'sit' }], ['cosimoTe', 25.2, 22.8, 'left']] }),
  predica: sera({ env: 'festa', x: 19.8, y: 26.6, dir: 'right', cam: [22.6, 26], cast: [['saverioTe', 22, 27.2, 'right'], ['cosimoTe', 23.9, 27.2, 'left']], prima: insieme(cre('minutoTe', 18.8, 28.4, 'right', 'min1'), cre('minutoTe', 26.4, 26.4, 'left', 'min2')) }),
  fineUndici: sera({ env: 'festa', x: 21.4, y: 23, dir: 'up', cam: [22.6, 21.8], cast: [['cosimoTe', 22.9, 23, 'up'], ['violaTe', 23.6, 21, 'left', { pose: 'sit' }]] }),
  nove: pal({ map: V, env: 'tramonto', x: 12, y: 20.6, dir: 'left', cam: [10.4, 19.6], cast: [['violaTe', 9.8, 20.6, 'right'], ['irideTe', 7.6, 20.4, 'up'], ['basilioTe', 5.4, 20.4, 'right'], ['martaTe', 11, 16, 'down'], ['saverioTe', 8.6, 16, 'down']] }),
  molo: pal({ map: M, env: 'notte', x: 11, y: 11.4, dir: 'down', cam: [13, 10.8], cast: [['cosimoTe', 12.9, 10.8, 'left']], prima: insieme(porta(16.6, 9.6), cre('usciereVTe', 15.6, 11, 'left', 'usciere')) }),
  fontana2: pal({ map: V, env: 'mattina', x: 23, y: 22.4, dir: 'down', cam: [23, 21.6], cast: [['martaTe', 20.4, 22.6, 'right']] }),
  sveglia: pal({ map: T, env: 'mattina', x: 9.4, y: 8, dir: 'left', cam: [8.4, 7.4], cast: [['violaTe', 7, 8.4, 'right'], ['martaTe', 11, 8.4, 'left']], prima: C => C.prop('prosciuttoTe', 9.4, 5.6, { nofoot: 1 }) }),
  usciereF: pal({ map: V, env: 'mattina', x: 22.6, y: 22.8, dir: 'right', cam: [23.8, 21.8], cast: [['violaTe', 21.3, 23.7, 'right'], ['martaTe', 21, 22, 'right']], prima: insieme(porta(28.6, 22), cre('usciereTe', 26, 23.2, 'left', 'usciere')) }),
  nozze: pal({ map: V, env: 'mattina', x: 21.2, y: 23.4, dir: 'right', cam: [23, 24.6], cast: [['violaTe', 22.8, 23, 'down'], ['martaTe', 24.8, 23.2, 'left'], ['saverioTe', 23.9, 27.2, 'up'], ['placidoTe', 22, 27.2, 'right'], ['irideTe', 19.8, 25.4, 'right'], ['basilioTe', 18.6, 26.4, 'right'], ['gemmaTe', 26.8, 26, 'left']], prima: cre('usciereTe', 28.4, 23, 'left', 'usciere2') }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; regge(null); try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } mostra(); C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const mostra = () => regge(mano() ? COSE28[mano()].prendi : null);

// ---------------------------------------------------------------- Le ore: si gira l'orologio e si torna indietro
const SQUADRA = [['daliaTe'], ['daliaTe', 'violaTe', 'cosimoTe'], ['daliaTe', 'violaTe', 'cosimoTe'], ['daliaTe', 'violaTe', 'cosimoTe']];
const INIZI = [R.nove, R.undici, R.una28, R.tre], FINI = [null, R.fineUndici, R.fineUna, R.fineTre];
const LV = () => S.roster.daliaTe.lv, entra = h => { S.flags.oraTe = h; S.flags.doveTe = { ...STATI[h] }; delete S.flags.manoTe; delete S.flags.provaTe; for (const k of SQUADRA[h]) { if (!S.roster[k]) addMember(k, LV()); S.roster[k].lv = Math.max(S.roster[k].lv, LV()); } S.party = [...SQUADRA[h]]; healAll(); };
const AL = [V, 23, 23, 'up'];
const orologio = async C => {
  const h = ora(); if (h === 5) return D(C, `| L'orologio grande segna le cinque e venti. Cammina. In avanti, come gli altri.`);
  if (h === 4) { if (R.viste() < 6) return D(C, `daliaTe n| Fermo alle cinque in punto. Prima finisco il giro: ${R.viste()} cose guardate, su sei.`); return scena(async Z => { await R.indietro1(Z); entra(3); await R.tre(Z); }, AL)(C); }
  const L = R.storte(), n = L.length;
  if (n) { const p = S.flags.provaTe = (S.flags.provaTe || 0) + 1, k = L[0], q = POSTI28[STATI[h + 1][k]]; return D(C, `| L'orologio trema, e non gira. ${n === 1 ? 'Una cosa non è' : `${['', '', 'Due', 'Tre', 'Quattro', 'Cinque', 'Sei'][n]} cose non sono`} come Dalia ${n === 1 ? 'l\'ha vista' : 'le ha viste'} dopo.${p > 1 ? `\ndaliaTe n| Allora. ${COSE28[k].N} era ${q}. *Sicuro*.` : `\ndaliaTe n| Pensa, Dalia. A${ORE28_(h + 1)} com'era?`}`); }
  if (h === 0) { if (await C.choose('È tutto pronto. Manca una persona, e arriva dal lago. Andare al molo?', ['Vai al molo', 'Non ancora'])) return; return scena(async Z => { entra0(); await R.remo(Z); if (!S.roster.martaTe) addMember('martaTe', LV()); await R.mattina2(Z); }, AL)(C); }
  if (await C.choose(`Ogni cosa è dove Dalia l'ha vista. Far scoccare ${R.ORE28[h + 1].replace(' del mattino', '')}? Poi si torna ancora più indietro.`, ['Fai scoccare l\'ora', 'Non ancora'])) return;
  return scena(async Z => { await Z.fade(1, 500); await FINI[h](Z); entra(h - 1); await INIZI[h - 1](Z); }, AL)(C);
};
const ORE28_ = h => { const t = R.ORE28[h].replace(' del mattino', ''); return t.startsWith('l\'') ? 'l' + t : 'l' + t; };
const entra0 = () => { if (!S.roster.cosimoTe) addMember('cosimoTe', LV()); S.party = ['daliaTe', 'cosimoTe']; healAll(); };

// ---------------------------------------------------------------- Le cose da spostare
const QUANDO = [Object.fromEntries(R.daMuovere(0).map(k => [k, R.prepara28(k)])), { torta: R.tortaTavola, carriola: R.predica, velo: R.veloStatua }, { capra: R.cavallo, torta: R.candeline, prosciutto: R.prosciuttoTavola, carriola: R.sposoFieno }, { prosciutto: R.campane, capra: R.capraArco, batacchio: R.batacchio }];
const LUNGHE = new Set([R.predica, R.cavallo, R.candeline, R.campane]);
const togli = (st, p) => { st.foot(p, 0); st.props = st.props.filter(q => q !== p); };
const cose = W => { const st = W.stage; for (const p of st.props.filter(q => /^cosa_/.test(q.o.id || ''))) togli(st, p); for (const k in COSE28) { if (mano() === k || !dove(k)) continue; const [, , , x, y] = LUOGHI28[dove(k)]; const p = st.addProp(sprite(k), x, y, { id: 'cosa_' + k }); p.act = muto ? null : ora() > 3 ? { l: 'Guarda', run: guarda(k) } : { l: COSE28[k].l, run: prendi(k) }; } };
const guarda = k => async C => { const prima = R.viste(); R.segna(k); await D(C, COSE28[k].d); if (ora() !== 4) return; const n = R.viste(); if (n === prima) return; C.save(); if (n === 6) { await R.tutte(C); C.save(); } else if (!C.fast()) ui.toast(`Guardate: <b>${n} su 6</b>`); };
const prendi = k => async C => { if (mano()) return D(C, `daliaTe n| Ho due mani e ${COSE28[mano()].n}. Prima ${mano() === 'capra' ? 'la lascio' : 'poso'} da qualche parte.`); R.segna(k); S.flags.manoTe = k; C.sfx(k === 'capra' ? 'passo' : 'ok'); cose(C.W); mostra(); };
const posa = q => async C => {
  const k = mano(), c = Object.keys(COSE28).find(z => z !== k && dove(z) === q); if (!k) return D(C, c ? `| Qui, adesso, c'è ${COSE28[c].n}.` : `| Qui, adesso, non c'è niente. Un posto libero.`);
  if (c) return D(C, `daliaTe n| Qui c'è già ${COSE28[c].n}. Una cosa per volta.`);
  const h = ora(); S.flags.doveTe[k] = q; delete S.flags.manoTe; C.sfx('knock'); const f = STATI[h + 1][k] === q && STATI[h][k] !== q && !F(`q${h}${k}`) && QUANDO[h][k];
  if (f) { set(`q${h}${k}`); if (LUNGHE.has(f)) { const w = C.W.hero, X = [C.W.map, w.x / 24 - .5, w.y / 24 - .8, 'down']; return scena(f, X)(C); } await f(C); }
  cose(C.W); mostra(); C.save(); if (!R.storte().length) { C.sfx('bell'); C.obj(h ? 'Ogni cosa è al suo posto: torna all\'orologio della piazza' : 'È tutto pronto: vai all\'orologio della piazza'); }
};
const torre = async C => { if (ora() === 5) return scena(async Z => { await R.sveglia(Z); })(C); if (ora() === 4) return D(C, `| Il portone del campanile è chiuso da dentro. Dietro, qualcuno russa. Con molta serenità.`); return D(C, ora() === 0 ? `| Il campanile. La chiave ce l'ha don Placido, e la tiene al collo.` : `| Il portone è aperto. Centoquaranta gradini. Alle tre passate, forse.`); };

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi. Dove sta ognuno, ora per ora
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const parla = k => C => VOCI28[k]()(C);
const STA = [
  { martaTe: [12, 15.6, 'down'], irideTe: [7.6, 20.6, 'up'], basilioTe: [10.4, 13.6, 'left'], placidoTe: [20, 25.6, 'down'], gemmaTe: [4.6, 21, 'right'], saverioTe: [30.6, 16.4, 'down'], violaTe: [11, 20.6, 'up'] },
  { martaTe: [12.6, 20.8, 'right'], irideTe: [9.4, 20.8, 'down'], basilioTe: [6.6, 20.8, 'right'], placidoTe: [27.6, 24.6, 'left'], gemmaTe: [15.6, 21.6, 'left'], saverioTe: [28, 17, 'left'], violaTe: [21.4, 23, 'right'], cosimoTe: [19.6, 22, 'right'] },
  { martaTe: [12.6, 20.8, 'down'], irideTe: [8, 20.8, 'down'], basilioTe: [5.4, 21, 'right'], placidoTe: [27.6, 24.6, 'left'], gemmaTe: [10.4, 22.6, 'up'], violaTe: [18.6, 21, 'down'], cosimoTe: [16, 22.4, 'up'] },
  { martaTe: [9, 22.4, 'right'], irideTe: [5.4, 21.4, 'right'], basilioTe: [14.6, 21, 'left'], placidoTe: [19.4, 26, 'down'], gemmaTe: [12, 22.8, 'left'], violaTe: [28, 18, 'left'], cosimoTe: [10.4, 22.4, 'left'] },
  { martaTe: [19, 21, 'down'], irideTe: [8, 20.8, 'down'], basilioTe: [14.6, 21, 'left'], placidoTe: [19.4, 26, 'down'], gemmaTe: [5.4, 21, 'right'] },
];
const GENTE = { [V](N) { for (const [k, [x, y, d]] of Object.entries(STA[Math.min(4, ora())])) { if (k === 'saverioTe' && ora() === 1 && F('q1carriola')) continue; N(k, x, y, d, ora() === 5 && k === 'martaTe' ? talk(`martaTe f| Il campanile? Vengo anch'io. Mi fanno male i piedi, ma vengo.`) : parla(k)); } } };
const VESTE = {
  [V](st, act, W) { st.swap('orologioTe', QUADRANTE[ora()]); cose(W); mostra(); for (const q in LUOGHI28) act(st.prop('posto' + q), ora() > 3 ? 'Guarda' : mano() ? 'Posa qui' : 'Guarda', ora() > 3 ? C => { const k = Object.keys(COSE28).find(z => dove(z) === q); return k ? guarda(k)(C) : D(C, POSTO_[q]); } : posa(q)); act(st.prop('orologioTe'), 'L\'orologio', orologio); act(st.prop('torreTe'), 'Il portone', torre); },
  [M](st, act) { if (ora() === 0 || ora() === 5) st.props = st.props.filter(p => p.k !== 'barcaTe'); act(st.prop('targaTe'), 'Leggi', C => D(C, VEDUTE.targaTe())); act(st.prop('bittaTe'), 'Guarda', C => D(C, VEDUTE.barcaTe())); },
};
const POSTO_ = { T: `| La tavolata. Tovaglie, bicchieri, una scarpa da signora. Nel vaso dei fiori c'è una forchetta, molto dritta.`, F: `| La fontana.`, S: `| L'ammiraglio.`, C: `| La corda.`, A: `| L'arco.`, O: `| I ciliegi del sindaco. I rami bassi sono nudi. Per terra ci sono noccioli, piume, e lo zoccolo di qualcosa.`, P: `| Il pozzo.`, L: `| La stalla.` };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => !qui() ? una.music?.(m) : m === V ? ['villaggio', 'valzer', 'valzer', 'memoria', 'ninna', 'ninna'][ora()] : null; STORY.env = m => !qui() ? una.env?.(m) : m === V || m === M ? NOTTE[ora()] : null; STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => { if (!qui()) return una.exit?.(m, to); if (m === V && mano()) return C => D(C, `daliaTe n| Al molo con ${COSE28[mano()].n}? No. Prima ${mano() === 'capra' ? 'la lascio' : 'poso'} da qualche parte.`); return null; };
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); if (!muto) VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); else if (m === V && S.flags.doveTe) { W.stage.swap('orologioTe', QUADRANTE[ora()]); cose(W); } una.dress(m, W); };
Object.assign(CARTELLI, { rivaTe: [`| «Calamora. Abitanti 312, capre 1.»`] });
Object.assign(OSSERVA, { moloTe: { lampione: [`| Il lampione del molo. Marta lo fa accendere tutte le sere, anche se il traghetto della notte non c'è più.`] } });
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.testimone = async W => { addMember('daliaTe', 8); healAll(); S.flags.oraTe = 4; S.flags.doveTe = { ...STATI[4] }; W.enter(V, 23, 24, 'down', true); return W.run(scena(R.mattina, AL)); };
