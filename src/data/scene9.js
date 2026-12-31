// Il primo rintocco: dove e quando succedono le scene di story9.js. ATTENZIONE: racconta il finale del gioco.
import { S, addMember, healAll } from '../state.js';
import { T } from '../util.js';
import { STORY, D, F, set, turns, talk } from './story.js';
import './scene8.js';
import { palco } from './scene3.js';
import './looks9.js';
import './chars9.js';
import * as R from './story9.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
import { alleSpalle } from '../ronda.js';
import './maps9.js';
const { PALCHI9, NOMI9 } = R;
Object.assign(STORY.names, NOMI9);
const qui = () => S.storia === 'primo', an = () => S.flags.anno || 0;

let muto = false; // durante una scena gli abitanti li sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const P = o => palco({ buio: 1, ...o, prima: C => { nascondi(C.W); o.prima?.(C); } });
const S1 = { pose: 'sit' }, U = 'ponteU', CASA = 'casaU', LOC = 'locandaU', TOR = 'torreU', TEL = 'telaioU';
const togli = re => C => { C.W.stage.props = C.W.stage.props.filter(p => !re.test(p.k)); };
const lanterne = C => { for (const [x, y] of [[12, 24], [16, 24], [24.4, 17.2], [27.4, 17.2], [30.4, 17.2], [36, 15], [40, 15]]) C.prop('corda', x, y); for (const [x, y] of [[20, 19], [34, 19.6]]) C.prop('lanterna', x, y); };
const battaglia = C => { for (const [x, y] of [[21, 17], [21, 19.4], [32.6, 17], [32.6, 19.4]]) C.prop('barricata', x, y); C.fire(35.5, 28.6); C.fire(43, 23); };
Object.assign(PALCHI9, {
  arrivo: P({ map: U, x: 5, y: 18.4, dir: 'right', cam: [7, 17] }),
  ingaggio: P({ map: LOC, x: 8, y: 7, dir: 'up', cam: [7.4, 6], cast: [['oste', 6, 5.8, 'down'], ['celeste', 9.8, 6.4, 'left'], ['nivesU', 9.4, 8.6, 'up'], ['brandoU', 3, 7.2, 'right']] }),
  soglia: P({ map: TOR, x: 14, y: 57, cam: [14, 55], cast: [['nivesU', 15.6, 57.6, 'up'], ['brandoU', 12.4, 57.6, 'up']], prima: C => { C.prop('piedistallo1', 14, 54); } }),
  trappola: P({ map: TOR, x: 14, y: 49.4, cam: [14, 47.6], cast: [['brandoU', 14, 48.4, 'up'], ['nivesU', 14.8, 50.2, 'up']] }),
  incontro: P({ map: TEL, x: 16.5, y: 15, cam: [16.5, 11.4], cast: [['ioneT', 12, 11.4, 'right', { solid: 0 }], ['nivesU', 18, 15.6, 'up'], ['brandoU', 15, 15.8, 'up']] }),
  uscita: P({ map: TEL, x: 14.4, y: 13.4, dir: 'right', cam: [16, 11.6], cast: [['ioneT', 17.4, 12.4, 'left', { solid: 0 }], ['nivesU', 13.4, 14.8, 'right'], ['brandoU', 12.2, 13.4, 'right']] }),
  nome: P({ map: U, x: 12.6, y: 10.6, dir: 'right', cam: [14, 9.4], cast: [['ioneT', 14, 11, 'up'], ['nivesU', 16, 10.8, 'left'], ['brandoU', 11.2, 11.6, 'right'], ['oste', 15.6, 9.2, 'down']] }),
  anno1: P({ map: U, x: 12.8, y: 15, dir: 'right', cam: [14, 14], cast: [['ioneT', 14.6, 15, 'down']] }),
  pane: P({ map: LOC, x: 6.4, y: 8.8, dir: 'up', cam: [6, 7], cast: [['ioneT', 5.6, 6, 'down', { solid: 0 }], ['nivesU', 7.6, 8, 'left'], ['brandoU', 1.8, 8.4, 'right']] }),
  anno2: P({ map: U, x: 14.8, y: 11, dir: 'left', cam: [14.4, 10], cast: [['ioneT', 13.2, 11, 'right'], ['nivesU', 12, 12, 'right'], ['brandoU', 16.8, 12, 'left'], ['contadino', 15.4, 13.4, 'up']] }),
  mulino: P({ map: U, x: 41.4, y: 17.4, dir: 'right', cam: [43, 16.4], cast: [['ioneT', 40.2, 18.2, 'right'], ['nivesU', 41.2, 18.8, 'right'], ['brandoU', 42.4, 18.4, 'right']], prima: C => { C.spawn('cervo', 45.4, 17.6, 'left', { cre: 'cervo', id: 'vecchio', solid: 0 }); for (const [i, x, y] of [[1, 46.8, 16.6], [2, 47, 18.8]]) C.spawn('lupoB', x, y, 'left', { cre: 'lupoB', id: 'lup' + i, solid: 0 }); } }),
  mulino2: P({ map: U, x: 41.4, y: 17.4, dir: 'right', cam: [43, 16.4], cast: [['ioneT', 43.6, 17.6, 'right'], ['nivesU', 41.2, 18.8, 'right'], ['brandoU', 42.4, 18.6, 'right'], ['contadino', 40.4, 16.8, 'right']], prima: C => { C.spawn('cervo', 45.6, 17.6, 'left', { cre: 'cervo', id: 'vecchio', solid: 0 }); } }),
  sciarpa: P({ map: LOC, env: 'internoN', x: 10.6, y: 6, dir: 'left', cam: [9, 6.4], cast: [['ioneT', 9.2, 6, 'right'], ['nivesU', 11.6, 9, 'up'], ['brandoU', 13.8, 9, 'left']] }),
  anno3: P({ map: U, x: 36.6, y: 11.6, dir: 'up', cam: [37.4, 10], cast: [['celeste', 37.8, 10, 'down'], ['ioneT', 38.6, 11.6, 'up'], ['nivesU', 35.9, 13, 'right'], ['brandoU', 40.2, 11.8, 'left']] }),
  casa: P({ map: CASA, x: 6.6, y: 9.6, dir: 'right', cam: [8, 7], cast: [['ioneT', 8, 11, 'up', { solid: 0 }]], prima: togli(/tavolaA|sgabello|lettino|libreria|vaso|cassa|stipite/) }),
  ballo: P({ map: U, x: 25.6, y: 18.4, dir: 'right', cam: [27, 16.8], cast: [['ioneT', 27.2, 18.4, 'left'], ['mercante', 30.4, 17.6, 'left'], ['fabbro', 31.6, 17.6, 'left'], ['donna', 21.6, 18.8, 'right'], ['minatore', 20.4, 18.8, 'right'], ['nivesU', 23.6, 17.6, 'right'], ['brandoU', 22.6, 19.4, 'right']], prima: lanterne }),
  anno6: P({ map: CASA, env: 'internoN', x: 12.2, y: 8.4, dir: 'up', cam: [12, 6.6], cast: [['ioneP', 13.4, 6.8, 'left']], prima: togli(/stipite/) }),
  nivesNotte: P({ map: U, x: 14, y: 11.4, cam: [14.4, 9.8], cast: [['nivesP', 12.8, 10.2, 'right'], ['brandoP', 15.6, 10.6, 'left']] }),
  nascita: P({ map: CASA, env: 'casaM', x: 12.6, y: 6.6, dir: 'up', cam: [12, 5.8], cast: [['ioneP', 13.4, 5.4, 'down', S1], ['nivesP', 11.2, 8.4, 'up'], ['brandoP', 8.6, 10.6, 'up']], prima: togli(/stipite/) }),
  anno7: P({ map: 'vettaU', x: 12.6, y: 7.4, cam: [12, 7.4] }),
  passi: P({ map: CASA, x: 8, y: 10.8, cam: [8, 7.6], cast: [['ioneP', 6, 8.8, 'right'], ['nivesP', 10.4, 8.2, 'left'], ['brandoP', 11.8, 9.6, 'left'], ['ilariaN', 9.1, 9.2, 'down', S1]], prima: togli(/stipite|sgabello/) }),
  passi0: P({ map: CASA, x: 8, y: 11.4, cam: [8, 7.6], cast: [['ioneP', 6, 8.8, 'right'], ['nivesP', 10.4, 8.2, 'left'], ['brandoP', 11.8, 9.6, 'left'], ['ilariaN', 9.6, 9.4, 'left']], prima: togli(/stipite|sgabello/) }),
  anno10: P({ map: U, x: 36.8, y: 11, dir: 'right', cam: [37, 10.4], cast: [['ilariaB', 38.2, 11, 'left']] }),
  ghiaccio: P({ map: U, x: 21.6, y: 22.6, dir: 'right', cam: [24, 21.8], cast: [['ilariaB', 26, 22.6, 'left', { solid: 0 }]] }),
  ghiaccio2: P({ map: CASA, env: 'internoN', x: 7, y: 5.6, dir: 'left', cam: [6.6, 6], cast: [['ioneP', 5.6, 5.8, 'right'], ['ilariaB', 3.6, 5.4, 'down', S1]] }),
  estate12: P({ map: CASA, x: 8.8, y: 9.4, dir: 'left', cam: [8.6, 7], cast: [['ilariaB', 7.6, 9.4, 'left'], ['ioneP', 6, 5.8, 'down']] }),
  segreto: P({ map: U, soli: 1, x: 37.4, y: 14, cam: [37.4, 9.6], cast: [['ioneP', 37, 10, 'down', S1], ['ilariaB', 38, 10, 'down', S1]], prima: C => { C.prop('lanterna', 39.2, 9.8); } }),
  guerra: P({ map: U, x: 27, y: 18.4, dir: 'down', cam: [27, 17], cast: [['capR', 23.6, 18.4, 'right'], ['fanteR', 21.8, 17.8, 'right'], ['fanteR', 21.6, 19.2, 'right', { id: 'f2' }], ['capV', 30.4, 18.4, 'left'], ['fanteV', 32.2, 17.8, 'left'], ['fanteV', 32.4, 19.2, 'left', { id: 'f4' }], ['ioneP', 28.2, 18, 'left'], ['nivesP', 25.8, 17.6, 'right'], ['brandoP', 25.2, 19.3, 'right']] }),
  alba: P({ map: U, x: 27, y: 18.4, dir: 'right', cam: [27, 17], cast: [['ioneP', 28.2, 18, 'left'], ['nivesP', 25.6, 17.6, 'right'], ['brandoP', 25.4, 19.5, 'right']], prima: battaglia }),
  ponte1: P({ map: U, x: 27, y: 18.4, dir: 'right', cam: [27, 17], cast: [['ioneP', 26, 17.6, 'right'], ['nivesP', 25, 18.8, 'left'], ['brandoP', 28.4, 19.5, 'left'], ['fanteR', 22.4, 18.4, 'right'], ['fanteV', 31.4, 18.4, 'left']], prima: battaglia }),
  ponte2: P({ map: U, x: 28, y: 18.4, dir: 'right', cam: [28.4, 17], cast: [['ioneP', 26.4, 17.6, 'right'], ['nivesP', 25.6, 19, 'right'], ['brandoP', 27, 19.6, 'right'], ['fanteV', 30.4, 18.4, 'left', { id: 'recluta' }]], prima: battaglia }),
  capitani: P({ map: U, x: 27, y: 19, dir: 'up', cam: [27, 17], cast: [['ioneP', 28.2, 18.8, 'up'], ['nivesP', 25.6, 19.2, 'up'], ['brandoP', 29.6, 19.2, 'up'], ['capR', 24.6, 17.6, 'right'], ['capV', 29.6, 17.4, 'left']], prima: battaglia }),
  capitani2: P({ map: U, x: 27, y: 19, dir: 'up', cam: [27, 17], cast: [['ioneP', 28.2, 18.8, 'up'], ['nivesP', 25.4, 18.4, 'right'], ['brandoP', 29.8, 18.8, 'left'], ['capR', 26, 17.4, 'down', S1], ['capV', 29.2, 17.4, 'down', S1]], prima: battaglia }),
  sera: P({ map: CASA, x: 9.8, y: 9.6, dir: 'left', cam: [8.6, 6.8], cast: [['ioneP', 7, 5.6, 'down'], ['ilariaB', 8.4, 9.6, 'right']] }),
  gradino: P({ map: U, x: 36.6, y: 10.8, dir: 'right', cam: [37.4, 9.6], cast: [['ioneP', 37.8, 10, 'down', { ...S1, a: .62 }], ['ilariaB', 39.4, 10.2, 'left']] }),
  chiusa: P({ map: TOR, x: 14, y: 57.4, cam: [14, 55.6] }),
  vetta: P({ map: 'vettaU', x: 12, y: 13, cam: [12, 10], cast: [['arenG', 12, 9, 'down', { a: .8, solid: 0 }]] }),
  vetta2: P({ map: 'vettaU', x: 12, y: 10.6, cam: [12, 9.6], cast: [['arenG', 13.6, 9.6, 'left', { pose: 'sit', a: .45, solid: 0 }]] }),
  epilogo: P({ map: 'neveI', x: 15, y: 54, dir: 'down', cam: [15, 52.6] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const poi = f => async (...a) => { const r = await f(...a); nascondi(C.W); return r; };
  const Q = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; }, join: poi(C.join) });
  C.scene(); muto = true; try { await run(Q); } finally { muto = false; C.post('wave', 0); C.post('sepia', 0); }
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const fila = (...L) => async C => { for (const f of L) await f(C); };

// ---------------------------------------------------------------- La torre
const RONDE = [['c1', [[7, 20.4], [21, 20.4]], 'torreU1'], ['c2', [[21, 28], [16, 28.4], [7, 28]], 'torreU2']];
function guardie(W) {
  for (const [k, giro, scontro] of RONDE) {
    if (S.foes?.['torreU_' + k] === 1) continue;
    const e = W.add({ look: 'vuoto', id: k, x: giro[0][0], y: giro[0][1], dir: 'right', solid: 0 }); Object.assign(e, { ronda: giro, tappa: 1, passo: 30, still: 1, quando: alleSpalle, verb: 'Taglia il filo' });
    e.talk = async C => { e.fuori = 1; (S.foes ||= {})['torreU_' + k] = 1; await D(C, `| Dietro la schiena del custode c'è un filo teso, che si perde nel soffitto. Nives ha le forbici.\nnivesU n| Zac.\n| Il mantello resta in piedi un momento, educato. Poi si piega da solo.`); C.remove(k); C.save(); };
    e.scoperto = async w => {
      const C = w.C; C.scene(); e.face(w.hero.x - e.x, w.hero.y - e.y); await C.emote(k, '!'); await D(C, R.VISTO); const r = await C.choose('Il custode allunga una mano. Non sembra arrabbiato. Sembra che stia riordinando.', ['Ancora un minuto', 'Combattere']);
      if (!r) { await R.suona(C); C.goto(TOR, 14, 32.6, 'up'); await C.fade(0, 400); w.grace = w.t + 2.5; return; }
      await C.battle(scontro); C.music('scala'); (S.foes ||= {})['torreU_' + k] = 1; C.remove(k); w.grace = w.t + 2.5; C.save();
    };
  }
}
const suCorda = i => async C => { await R.corda(C, i); veste(C.W); C.save(); };
const allaPorta = async C => { if (await R.porta(C)) return scena(fila(R.incontro, R.nome, R.anno1), [U, 12.2, 15.4, 'down'])(C); };
function veste(W) {
  const st = W.stage, act = (p, l, run) => { if (p) p.act = run && { l, run }; }, sola = F('scalata');
  for (const [i, x] of [[0, 9], [1, 14], [2, 19]]) act(st.prop('corda' + (i + 1)) || st.addProp(['filoR', 'filoO', 'filoO'][i], x, i === 1 ? 37 : 37.8, { nofoot: 1, id: 'corda' + (i + 1) }), 'Tocca la corda', F('corde1') || muto ? null : suCorda(i));
  if (!F('corde1')) { if (!st.prop('sbarra')) st.addProp('portaB', 14, 34.4, { id: 'sbarra' }); } else if (st.prop('sbarra')) st.swap('sbarra', 'portaBA');
  if (muto) return;
  if (!sola) { act(st.prop('lap1') || st.addProp('lapide', 11.4, 42.4, { id: 'lap1' }), 'Leggi', talk(R.LAPIDE_CORDE)); act(st.prop('lap2') || st.addProp('lapide', 3, 38.4, { id: 'lap2' }), 'Leggi', talk(R.LAPIDE_PORTA)); }
  const p = st.prop('grande') || st.addProp(sola ? 'portaBA' : 'portaB', 14, 5.4, { id: 'grande' }); if (!sola) act(p, 'Parla con la porta', allaPorta);
}

// ---------------------------------------------------------------- Abitanti di Ponteluce, anno per anno
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
// Tre chiacchiere, poi la storia va avanti
const giro = (campo, testi, poi) => k => async C => { const L = S.flags[campo] ||= {}; await D(C, testi[k]); L[k] = 1; const n = Object.keys(L).length; if (n < 3) { C.obj(`${campo === 'chiesto' ? 'Accompagna Ione a fare domande' : 'Prima dell\'alba, parla con chi trovi in paese'}: ${n} su 3`); return C.save(); } return poi(C); };
const domanda = giro('chiesto', R.DOMANDE, scena(fila(R.pane, R.anno2), [U, 15, 11.4, 'down']));
const ultime = giro('salutati', R.PRIMA_ALBA, C => scena(R.alba, [U, 28.4, 18.4, 'right'])(C));
const POSTI = { mercante: [11.5, 20.9], fabbro: [8.4, 27.6], contadino: [40.6, 27], donna: [19.6, 14.8], minatore: [34, 19.8], celeste: [17, 19.4], oste: [16, 9.4] };
const metti = (N, L, f) => { for (const k of L) N(k, ...POSTI[k], 'down', f(k)); };
const GENTE = {
  ponteU(N) {
    const a = an(); if (S.flags.guerra === 1 && F('salvaU')) {
      N('nivesP', 19.6, 17.8, 'right', turns('u13niv', `nivesP n| Quarantuno feriti. Zero morti, qui. Lo dico piano, che porta male.\narenP n| Vai a dormire.\nnivesP n| Dopo.`)); N('brandoP', 23, 19.6, 'up', turns('u13bra', `brandoP n| Ho fermato due eserciti con un tavolo della locanda. Gualtiero dice che me lo mette in conto.`));
      N('capR', 15, 20.4, 'right', turns('u13cr', `capR n| Porto l'acqua. L'ha detto la dottoressa. Non si discute con la dottoressa.`)); N('capV', 16.8, 20.4, 'left', turns('u13cv', `capV n| Lui porta un secchio. Io due.\ncapR a| Io li porto più *pieni*!`));
      return N('minatore', 34, 19.8, 'left', turns('u13min', `minatore n| Sua figlia è stata bravissima, giù in miniera. Ha contato tutti al buio, due volte. È già a casa, ha messo su la minestra.`));
    }
    if (S.flags.guerra === 1) return metti(N, Object.keys(R.PRIMA_ALBA), ultime);
    if (F('scalata') || a === 6) return;
    if (estate()) return metti(N, ['mercante', 'contadino', 'donna', 'oste', 'celeste'], k => turns('u12' + k, { mercante: `mercante n| Passano soldati, giù a valle. Comprano tutto e pagano poco. Rossi la mattina, verdi il pomeriggio.`, contadino: `contadino n| Le mie pecore non si mettono più in fila davanti alla torre. Da quest'estate stanno in cerchio.`, donna: `donna n| Il mio ha detto una parola nuova. «Dopo». La dice per tutto.`, oste: `oste f| Il tavolo d'angolo ve lo tengo sempre. Tre sedie. Quella di sua figlia ha due cuscini.`, celeste: `celeste n| Sua moglie è passata di qui stamattina. L'ho sentita appena. Una volta faceva più rumore.\narenP n| Ha le scarpe nuove.\nceleste c| Sarà quello.` }[k]));
    if (!a) {
      metti(N, ['mercante', 'contadino', 'donna', 'minatore'], k => turns('u0' + k, ...{ mercante: [`mercante n| Campanelle da pecora, due corone. Campane da torre, niente. Portano sfortuna o, peggio, restano.`, `mercante n| Bella chiave. La vende? No? Peccato. Si vede che ci tiene.`], contadino: [`contadino n| Il vento viene dalla torre. Da quando mi ricordo. E non c'è neanche una finestra aperta.`, `contadino n| Le mie pecore, là vicino, si mettono in fila. Da sole. Avanti e indietro.`], donna: [`donna n| Attento alla torre. Mio cugino ci è entrato per un cappello. È uscito senza cappello e senza il motivo.`, `donna f| A primavera nasce il mio. Mi piacerebbe che ci fosse un orologio, per dire: è nato alle.`], minatore: [`minatore n| Sotto la miniera, certe notti, si sente battere. Avanti e indietro. Noi diciamo che è acqua.`, `minatore n| L'acqua non va indietro. Però noi diciamo che è acqua.`] }[k])); return;
    }
    if (a === 1) return metti(N, Object.keys(R.DOMANDE), k => S.flags.chiesto?.[k] ? turns('u1' + k, { mercante: `mercante n| Riportamela, quella ragazza. Mi ha fatto pensare, e a me pensare costa.`, fabbro: `fabbro n| Ha parlato col ferro per dieci minuti. Il ferro è venuto meglio.`, contadino: `contadino n| Ha chiesto alle pecore se erano d'accordo.`, donna: `donna f| Dorme. Il bambino, dico. Non fiatate.`, minatore: `minatore n| Verso sera. Sì. È proprio verso sera.` }[k]) : domanda(k));
    if (a === 2) return metti(N, ['mercante', 'oste', 'celeste'], k => turns('u2' + k, { mercante: `mercante n| Lana rossa ne avevo una balla. L'ha presa tutta lei. Mi ha pagata in cucchiai contati bene.`, oste: `oste n| Il pane di ieri lo uso per tenere ferma la porta. Per carità, non ditele nulla.`, celeste: `celeste n| I lupi? Non sono cattivi. Hanno solo il collo scoperto anche loro.` }[k]));
    if (a === 10) return metti(N, ['mercante', 'fabbro', 'donna', 'celeste'], k => turns('u10' + k, { mercante: `mercante f| Una bambina? No. Nessuna bambina. Specialmente non dietro il pozzo.`, fabbro: `fabbro n| È passata di corsa. Ha detto che se la cerchi devo dire che è diventata un cavallo.`, donna: `donna r| Il mio è grande, ormai. A quest'età si nascondono e basta. A quella dopo non li trovi più.`, celeste: `celeste n| Io non l'ho vista. È il vantaggio di essere cieca: non dico mai bugie.` }[k]));
  },
};
const cercata = k => async C => { const L = S.flags.cercato ||= {}; C.scene(); await D(C, R.NASCOSTA[k]); L[k] = 1; const n = Object.keys(L).length; if (n < 3) { C.obj(`Nascondino: cerca Ilaria in paese. Nascondigli controllati: ${n} su 3`); vestePaese(C.W); return C.save(); } return scena(fila(R.ghiaccio, R.estate12), [U, 36.8, 11.4, 'down'])(C); };
const estate = () => an() === 12 && !S.flags.guerra;
function vestePaese(W) {
  if (an() !== 10 || S.flags.guerra || muto) return; for (const [k, re, x, y] of [['pozzo', 'pozzo', 14, 18.6], ['fieno', 'fieno', 43, 30.4], ['cassa', 'cassa', 9.6, 13]]) { const p = W.stage.props.find(q => q.k === re && Math.hypot(q.x / T - .5 - x, q.y / T - .8 - y) < 1.6); if (p) p.act = S.flags.cercato?.[k] ? null : { l: 'Cerca qui dietro', run: cercata(k) }; }
}
GENTE.casaU = N => {
  if (!estate()) return;
  N('ioneP', 10.6, 9, 'left', turns('u12ione', `ioneP n| Vai alla torre?\narenP n| Solo un momento.\nioneP f| Quanto dura, oggi, un momento?`, `ioneP n| Copriti.\narenP n| È estate.\nioneP f| Allora copri me.`)); N('ilariaB', 6, 8.6, 'down', turns('u12ila', `ilariaB n| Sto insegnando alla tazza a stare ferma. È più brava di te.`, `ilariaB f| Se vai lassù, salutami la campana. Da qui non mi sente.`));
};
const VESTE = {
  torreU(st, act, W) { veste(W); if (!muto && F('trappola') && !F('scalata')) guardie(W); },
  ponteU(st, act, W) { vestePaese(W); if (S.flags.guerra === 1 && !muto) battaglia(W.C); },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? (m === U ? S.flags.guerra === 1 ? 'consiglio' : an() === 6 || an() === 2 ? 'brina' : null : m === TOR && F('scalata') ? 'memoria' : null) : una.music?.(m);
STORY.env = m => qui() ? (m === U ? S.flags.luce || (S.flags.verde ? 'giorno' : 'neve') : null) : una.env?.(m);
STORY.noFoes = m => qui() ? muto || !(an() === 2) : una.noFoes(m);
STORY.exit = (m, to) => { if (!qui()) return una.exit?.(m, to); if (m === TOR && F('scalata')) return async C => { await D(C, `| Da fuori battono alla porta. Due voci. Basterebbe aprire.\narenP c| Dopo. Quando ho finito.`); C.place('arenP', 14, 58, 'up'); }; return null; };
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); R.nomi(); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
const entra = async (C, ...dove) => { await C.fade(1, 260); C.sfx('door'); C.goto(...dove); C.save(); return C.fade(0, 300); };
STORY.shop = async (act, C) => {
  if (!qui()) return una.shop(act, C); const a = an();
  if (act === 'locandaU') {
    if (!a && !F('ingaggio')) return scena(R.ingaggio, [U, 14, 10, 'down'])(C);
    if (a === 6) return F('chiamata') ? D(C, `nivesP d| Di là! La casa è DI LÀ!`) : scena(async Q => { await R.nivesNotte(Q); S.party = ['arenP', 'nivesP', 'brandoP']; Q.obj('Riporta Nives a casa. Di corsa'); }, [U, 14, 10.4, 'down'])(C);
    return entra(C, LOC, 8, 9.4, 'up');
  }
  if (act === 'torreU') {
    if (!a && !F('ingaggio')) return D(C, `| Una porta bianca, senza serratura. Da qui la campana si sente mormorare meglio.\narenG n| Prima la locanda. Non si sale su una torre senza sapere di chi è.`);
    if (!a) return F('campanella') ? entra(C, TOR, 14, 58, 'up') : scena(R.soglia, [TOR, 14, 56.4, 'up'])(C);
    if (estate()) return await C.choose('La campana ha preso un suono nuovo, da qualche giorno. Salire a sentire?', ['Sì, solo un momento', 'Non ancora']) === 0 ? scena(fila(R.segreto, R.guerra), [U, 27, 20.2, 'down'])(C) : undefined;
    return D(C, a === 6 ? `arenP d| Non adesso!` : a === 10 ? `arenP n| La campana può aspettare. Ilaria dice che ho finito di contare già da un pezzo.` : S.flags.guerra === 1 ? `| La campana, stanotte, mormora quasi dritta. Aren appoggia una mano alla porta e la toglie subito.` : `ioneT n| No.\n| Non lo dice forte. Aren lascia andare la maniglia.`);
  }
  if (act === 'casaU') {
    if (S.flags.guerra === 1 && F('salvaU')) return scena(fila(R.sera, R.chiusa), [TOR, 14, 57, 'up'])(C);
    if (a === 6) return F('chiamata') ? scena(fila(R.nascita, R.anno7, R.anno10), [U, 36.8, 11.4, 'down'])(C) : D(C, `ioneP n| Aren? Hai già finito?\narenP s| No! Vado! Sto andando!`);
    return a < 3 ? D(C, `| Una casa vuota, con tre finestre. Sulla porta un foglio: «Chiedere a Celeste. Con calma.»`) : entra(C, CASA, 8, 10.6, 'up');
  }
};
const eco = (i, y) => ({ x: 4, y, w: 20, h: 2, if: () => F('scalata') && !F('eco' + i), run: async C => { set('eco' + i); await D(C, R.ECHI9[i]()); } });
const passo = (i, y) => ({ x: 0, y, w: 30, h: 2, if: () => qui() && !F('passoU' + i), run: async C => { set('passoU' + i); await D(C, R.PASSI9[i]); } });
STORY.zones.torreU = [{ x: 12, y: 47.6, w: 5, h: 2, if: () => !F('trappola'), run: scena(R.trappola, [TOR, 14, 44, 'up']) }, eco(0, 53), eco(1, 48), eco(2, 40), eco(3, 24), eco(4, 13),
  { x: 11, y: 3, w: 7, h: 3, if: () => F('scalata'), run: scena(fila(R.vetta, R.epilogo), ['neveI', 15, 53, 'up']) }];
STORY.zones.ponteU = [{ x: 40.6, y: 15, w: 8, h: 5, if: () => an() === 2, run: scena(fila(R.mulino, R.anno3, R.anno6), [U, 37.6, 10.4, 'down']) }];
STORY.zones.neveI = [...(STORY.zones.neveI || []).map(z => ({ ...z, if: () => !qui() && z.if() })), passo(0, 47), passo(1, 40), { x: 0, y: 29, w: 30, h: 3, if: qui, run: C => { C.scene(); return R.fine(C); } }];
Object.assign(CARTELLI, { ponteU: [`| «Ponteluce. Un ponte, una torre, undici cucchiai.» L'ultima riga è stata aggiunta dopo, con una calligrafia nuova.`, `| «Miniera. Chi scende saluti. Chi sale pure.»`] });
Object.assign(OSSERVA, {
  locandaU: { bancone: [`| Gualtiero segna i conti sul legno. Accanto al nome «Brando» il legno è finito.`], libreria: [`| Un libro di cucina aperto alla pagina del pane. Una riga è sottolineata: «Lasciare riposare».`] },
  casaU: { camino: [`| Fuma dalla parte sbagliata. Dopo un po' ci si affeziona.`], tavolaA: [`| Apparecchiata per tre. Accanto c'è una tazza sbeccata: è per chi arriva ultimo. Ha sempre lo stesso proprietario.`], lettino: [`| Sotto il cuscino, un sasso, una piuma e metà di un biscotto. Un tesoro in piena regola.`], stipite: [`| Le tacche sullo stipite. Accanto, molto più in basso, undici segni di matita: i passi del secondo giorno.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.primo = async W => { S.flags.verde = false; addMember('arenG', 2); healAll(); W.enter(U, 5, 18.4, 'right', true); return W.run(scena(R.arrivo, [U, 7, 18.4, 'right'])); };
