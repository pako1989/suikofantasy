// Cose spaiate, capitolo 2: dove e quando succedono le scene di story53.js, nelle due metà del paese. ATTENZIONE: viene dopo «Il mondo dopo».
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import './scene52.js';
import { palco } from './scene3.js';
import './looks53.js';
import './chars53.js';
import '../coreo53.js';
import { di } from './maps53.js';
import * as R from './story53.js';
const { PALCHI53, NOMI53, MEZZE, STRISCE53, PANE53, atto, trovato, trovati, fattaDl, dato, dati, meta } = R;
Object.assign(STORY.names, NOMI53);
const qui = () => S.storia === 'spai2', LV = 26, Q = 'quaDl', A = 'daDl', PQ = 'postaQuaDl', PA = 'postaDaDl';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C);
const SED = { pose: 'sit' }, SPORT = { map: PQ, x: 8.6, y: 8.4, dir: 'up', cam: [9, 7.4] };
Object.assign(PALCHI53, {
  locanda: pal({ map: 'locandaDl', x: 9.4, y: 8, dir: 'right', cam: [11, 7.6] }),
  arrivo: pal({ map: Q, env: 'mattina', x: 15, y: 15.4, dir: 'right', cam: [16.6, 14.4], cast: [['selene', 13.4, 14.2, 'right'], ['gemmaDl', 17.4, 14, 'left'], ['ginevraDl', 19, 15.2, 'left'], ['liviaDl', 16.6, 17, 'up']] }),
  sportello: pal({ ...SPORT, cast: [['gemmaDl', 10, 4.6, 'down'], ['ginevraDl', 11.2, 8.2, 'up'], ['selene', 6.8, 8.2, 'up']] }),
  sportello2: pal({ ...SPORT, cast: [['gemmaDl', 10, 4.6, 'down'], ['liviaDl', 11.2, 8.2, 'up'], ['selene', 6.8, 8.2, 'up']] }),
  piazza: pal({ map: Q, env: 'giorno', x: 21.4, y: 15.6, dir: 'right', cam: [22.6, 13.6], cast: [['selene', 20, 16.6, 'right'], ['voceCs', 25.6, 13, 'down', SED]], prima: Z => { const e = Z.W.get('voceCs'); if (e) e.z = 62; } }),
  muro: pal({ ...SPORT, x: 9.4, cam: [10, 7.6], cast: [['gemmaDl', 7, 8.6, 'right'], ['selene', 8, 9.8, 'up']] }),
  forno: pal({ map: 'fornoDl', x: 6.4, y: 6.8, dir: 'right', cam: [7.4, 6.8], cast: [['agneseDl', 8.2, 7.2, 'left']] }),
  irmaDl: pal({ map: A, env: 'giorno', x: 19.2, y: 10.6, dir: 'right', cam: [19, 10.4], cast: [['irmaDl', 21.2, 10, 'left'], ['agneseDl', 18.6, 12, 'up']] }),
  ninoDl: pal({ map: A, env: 'giorno', x: 17.6, y: 13.6, dir: 'right', cam: [18.8, 13.2], cast: [['ninoDl', 19.8, 13.4, 'left'], ['agneseDl', 16.6, 12.4, 'right']] }),
  otmarDl: pal({ map: PA, x: 6.8, y: 8.4, dir: 'up', cam: [6.6, 7.2], cast: [['otmarDl', 6, 4.8, 'down'], ['agneseDl', 8.6, 8, 'up']] }),
  muroDi: pal({ map: PA, x: 3.4, y: 6.8, dir: 'up', cam: [5.4, 7], cast: [['agneseDl', 5.2, 8.6, 'left']] }),
  pane: pal({ ...SPORT, x: 13.4, y: 6.8, dir: 'down', cam: [12, 7.4], cast: [['selene', 11, 8.4, 'right'], ['gemmaDl', 9.4, 9.2, 'right']], prima: Z => { Z.W.hero.pose = 'sit'; } }),
  mezzo: pal({ map: 'mezzoDl', x: 5.6, y: 7.4, dir: 'right', cam: [8.4, 7.2], cast: [['selene', 4, 8.2, 'right'], ['macchinaDl', 8.8, 5.8, 'down', { still: 1 }]] }),
  mezzo2: pal({ map: 'mezzoDl', x: 7, y: 8.4, dir: 'right', cam: [8.4, 7.4], cast: [['selene', 5.2, 8.2, 'right'], ['tobiaDl', 10.6, 8.4, 'left'], ['macchinaDl', 8.8, 5.6, 'down', { still: 1 }], ['voceCs', 3, 6.2, 'right']] }),
  casaDi: pal({ map: 'fornoDl', env: 'internoN', x: 8.4, y: 8.4, dir: 'right', cam: [9.6, 7.6], cast: [['agneseDl', 10.4, 9, 'left'], ['tobiaDl', 6.6, 7.4, 'right']] }),
  due: pal({ map: 'dueDl', env: 'giorno', x: 9.4, y: 9, dir: 'right', cam: [10.8, 7.8], cast: [['gemmaDl', 9.2, 5, 'right'], ['otmarDl', 12.4, 5.2, 'left'], ['tobiaDl', 12, 9, 'left'], ['agneseDl', 13.6, 9.4, 'left'], ['selene', 7.6, 8.6, 'right'], ['ginevraDl', 7.4, 10.6, 'up'], ['ninoDl', 8.9, 10.8, 'up']] }),
  notte: pal({ map: Q, env: 'notte', x: 20, y: 15.6, dir: 'right', cam: [20.8, 15], cast: [['selene', 21.8, 15.6, 'left']] }),
});
// Chi si guida: di qua Brando e Selene, di là Tobia. Chi non si guida resta in S.flags.altri
const cambia = () => { const q = S.flags.altri; S.flags.altri = { roster: S.roster, party: S.party, eroe: S.eroe }; Object.assign(S, q); healAll(); };
const guida = k => { if (S.eroe !== k) cambia(); };
const casa = () => atto() === 1 ? [A, di(16), 11.6, 'down'] : F('prontoDl') ? [PQ, 8, 8.6, 'up'] : [Q, 17, 15.4, 'down'];
const scena = run => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { if (k === 'censoraDl') { S.roster.tobiaDl ||= S.flags.altri.roster.tobiaDl; S.party = ['brando', 'selene', 'tobiaDl']; } healAll(); const r = await C.battle(k, o); healAll(); S.party = ['brando', 'selene']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  await C.fade(1, 400); C.goto(...casa()); S.obj = meta(); C.save(); C.end(); await C.fade(0, 500);
};
const inizio = scena(R.inizio), LEGGI = { capra: scena(R.capra), madre: scena(R.madre) };
// attoDl: 0 di qua, 1 di là, 2 di nuovo di qua, davanti al muro. Fra una scena e l'altra si torna sempre a camminare
const mattina = k => scena(async C => { await R[k](C); await R.forbici(C); }), centodue = scena(async C => { await R.muro(C); guida('tobiaDl'); await R.diLa(C); }), ultima = scena(async C => { await R.rispondere(C); guida('brando'); await R.grata(C); }), dentro = scena(R.finale);
const raccogli = k => async C => {
  await D(C, STRISCE53[k][1]); (S.flags.trovDl ||= {})[k] = 1; if (trovati() === 5) { set('prontoDl'); await D(C, R.dopoCinque); } S.obj = meta(); C.save(); C.W.sync();
};
const gemma = async C => {
  if (trovati() < 5) return turns('gemmaDl', ...R.gemmaN)(C); if (atto() === 2) return D(C, `gemmaDl n| Dodici anni accanto a quella grata. Credevo che fosse il vento.`);
  if (F('forbDl')) return await C.choose('Gemma apre il registro a pagina centodue.', ['Leggere', 'Non ancora']) === 0 ? centodue(C) : undefined;
  const L = ['capra', 'madre'].filter(k => !fattaDl(k)), N = { capra: 'La capra, con Ginevra', madre: '«Domenica no», con Livia' };
  const r = await C.choose('Quale conversazione rimettere insieme?', [...L.map(k => N[k]), 'Non ancora']); if (r < L.length) return (L.length === 1 ? mattina(L[r]) : LEGGI[L[r]])(C);
};
const consegna = k => async C => {
  if (dato(k)) return D(C, { irmaDl: `irmaDl f| Dorme. Si è messa le calze. Le stanno piccole.`, ninoDl: `ninoDl n| Al capitolo dieci si scopre chi è stato. Lei l'ha già mangiato.`, otmarDl: `otmarDl n| Ore undici. Tutto regolare. ...Credo.` }[k]);
  C.scene(); muto = true; const h = C.W.hero, da = [C.W.map, h.x / 24 - .5, h.y / 24 - 20 / 24, h.dir]; try { await PALCHI53[k](C); await C.fade(0, 500); await R.pane[k](C); } finally { muto = false; } (S.flags.panDl ||= {})[k] = 1; await C.fade(1, 400); C.goto(...da); S.obj = meta(); C.save(); C.end(); await C.fade(0, 500);
};
const sportello = async C => { if (dati() < 3) return D(C, `| La grata. Di là si sente una sedia che si lamenta.\ntobiaDl n| (Prima le consegne. ${3 - dati() === 1 ? 'Ne manca una.' : `Ne mancano ${3 - dati()}.`})`); if (await C.choose('Di là c\'è un uomo grande. Andare alla grata?', ['Sì', 'Non ancora']) === 0) return ultima(C); };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const N = (look, x, y, dir, talk, segno) => ({ look, x, y, dir, talk, segno });
STORY.npcs = m => !qui() ? una.npcs(m) : muto || F('finita') ? [] : ({
  [Q]: () => [N('ginevraDl', 12, 11.6, 'down', turns('ginevraDl', ...R.ginevraN)), ...(fattaDl('madre') ? [] : [N('liviaDl', 24.4, 16.8, 'left', turns('liviaDl', ...R.liviaN))])],
  [PQ]: () => [N('gemmaDl', 10, 4.8, 'down', gemma, trovati() === 5 && atto() === 0)],
  [A]: () => [N('irmaDl', di(8), 9.6, 'down', consegna('irmaDl'), !dato('irmaDl')), N('ninoDl', di(10), 13.6, 'left', consegna('ninoDl'), !dato('ninoDl')), N('agneseDl', di(17.4), 12.4, 'left', turns('agneseDl', ...R.agneseN))],
  [PA]: () => [N('otmarDl', 6, 4.8, 'down', consegna('otmarDl'), !dato('otmarDl'))],
})[m]?.() || [];
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !F('finita')) {
    const P = (id, l, run, segno) => { const p = W.stage.prop(id); if (p) { p.act = { l, run }; p.segno = segno; } };
    if (m === Q) { for (const k in STRISCE53) P(k, trovato(k) ? 'Guarda' : 'Cerca', trovato(k) ? C => D(C, `| ${STRISCE53[k][0]}. Qui le strisce le hai già prese.`) : raccogli(k)); P('cancelloDl', 'Guarda', C => D(C, `| Il cancello è aperto. Ci è cresciuto dentro il rampicante. Sulla soglia l'erba è intatta.\n${fattaDl('madre') ? '| No. Adesso c\'è un\'impronta.' : 'brando n| Nessuno lo guarda. Fanno tutti finta che sia un muro anche quello.'}`)); }
    if (m === PQ) { if (atto() === 2) P('grataDl', 'Entra', async C => { if (await C.choose('Dietro la grata si sente un rumore di lame.', ['Entrare', 'Non ancora']) === 0) return dentro(C); }, 1); else P('grataDl', 'Guarda', C => D(C, `| Una grata, dentro il muro. Di là è buio. Se si sta zitti, ogni tanto si sente un *tic*, come di lame che si toccano.\nselene n| ...\nbrando n| Che c'è?\nselene n| Niente. Un rumore che conosco.`)); P('registroDl', 'Leggi', C => D(C, `| Nel margine, accanto alla data, ogni mattina la stessa mano ha scritto: «Ore sei. Buongiorno. Oggi no». «Ore sei. Buongiorno. Sì, tanto». Sembrano risposte a qualcosa.`)); }
    if (m === A) { P('calzeDl', 'Guarda', C => D(C, dato('irmaDl') ? `| La maniglia è vuota. Sul legno è rimasto il segno, più chiaro, di due calze.` : `| Due calze rosse, sulla maniglia. Dondolano.`)); P('cancelloDl', 'Guarda', C => D(C, `| Il cancello. Di qua il rampicante è più alto: ci batte il sole.\ntobiaDl n| (Due anni che ci passo davanti con il pane.)`)); P('recintoDl', 'Guarda', C => D(C, `| Ginevra la capra. Ha finito l'indice e guarda il titolo.`)); }
    if (m === PA) { P('grataDl', dati() < 3 ? 'Ascolta' : 'Rispondi', sportello, dati() === 3); P('registroDl', 'Guarda', C => D(C, `| Le pagine di Otmar hanno più finestre che muri. Chi ha tagliato ha seguito la riga con grande rispetto.`)); }
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
const squadra = (L, e) => { S.roster = {}; S.party = []; for (const [k, arm] of L) { addMember(k, LV); Object.assign(S.roster[k], { wl: 7, arm }); } S.party = L.map(q => q[0]); S.eroe = e; };
STORY.spai2 = async W => { squadra([['tobiaDl', 'frac']], 'tobiaDl'); S.flags.altri = { roster: S.roster, party: S.party, eroe: S.eroe }; squadra([['brando', 'corazzaV'], ['selene', 'frac']], 'brando'); healAll(); W.enter(Q, 17, 15.4, 'down', true); return W.run(inizio); };
