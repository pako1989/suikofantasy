// Rotta Malanotte: dove e quando succedono le scene di story10.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { T } from '../util.js';
import { STORY, D, F, turns, talk } from './story.js';
import './scene9.js';
import { palco } from './scene3.js';
import './looks10.js';
import './chars10.js';
import '../coreo10.js';
import './maps10.js';
import * as R from './story10.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
const { PALCHI10, NOMI10 } = R;
Object.assign(STORY.names, NOMI10);
const qui = () => S.storia === 'rotta';

let muto = false; // durante una scena gli abitanti li sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const P = o => palco({ buio: 1, ...o, prima: C => { nascondi(C.W); o.prima?.(C); } });
const S1 = { pose: 'sit' }, N = 'naveD', TR = 'treluciD';
const navi = C => { C.prop('naveK', 10, 4.4); C.prop('naveV', 14.6, 18.8); };
Object.assign(PALCHI10, {
  osteria: P({ map: 'osteriaD', x: 11, y: 7.4, dir: 'down', cam: [11.4, 8.6], cast: [['mercante', 13, 9.6, 'left'], ['contadino', 9, 10.4, 'up'], ['bimbo', 11.4, 11, 'up', S1], ['bice', 3.6, 9, 'down'], ['nonna', 15.4, 10.4, 'left']] }),
  dogane: P({ map: 'osteriaD', x: 12, y: 8.4, dir: 'down', cam: [12, 9], cast: [['livia', 13.4, 8, 'down'], ['bice', 10.4, 8, 'down'], ['gegio', 8.8, 9.4, 'right'], ['tarcisio', 15.4, 9.4, 'left'], ['nanni', 17, 8, 'left']] }),
  salpa: P({ map: N, x: 6.8, y: 10.2, dir: 'right', cam: [9.6, 9.4], cast: [['gegio', 5.6, 10.6, 'up'], ['livia', 9.6, 10.6, 'left'], ['bice', 11, 9, 'left'], ['tarcisio', 14, 8.4, 'left'], ['nanni', 21, 8, 'up']] }),
  mercato: P({ map: 'mercatoD', x: 13, y: 14.6, dir: 'right', cam: [16.4, 13.4], cast: [['livia', 11.6, 14, 'right'], ['gegio', 10.6, 15.4, 'right'], ['bice', 11.8, 15.8, 'right']] }),
  zefira: P({ map: 'mercatoD', x: 35.2, y: 13.2, cam: [36.4, 10.8], cast: [['zefira', 36.4, 11.4, 'down', S1], ['bice', 34, 13.9, 'up'], ['livia', 38, 13.6, 'up'], ['gegio', 39.4, 12.8, 'left'], ['nonna', 33.4, 11.4, 'right', { id: 'madre' }], ['donna', 33, 13, 'right', S1], ['contadino', 40, 11.6, 'left', S1]] }),
  relitto: P({ map: 'relittoD', x: 9, y: 13, dir: 'right', cam: [11.6, 12], cast: [['bice', 8, 12, 'right'], ['gegio', 10.2, 14.2, 'right'], ['livia', 7.4, 14.2, 'right']] }),
  diarioV: P({ map: 'relittoD', x: 38, y: 9.2, dir: 'up', cam: [38.6, 8.6], cast: [['livia', 39.4, 8.8, 'left'], ['bice', 36.4, 9.4, 'right'], ['gegio', 40.6, 10, 'left']] }),
  notte: P({ map: N, env: 'vedovaD', x: 7, y: 10.4, dir: 'right', cam: [9.6, 9.6], cast: [['gegio', 5.6, 10.6, 'up'], ['bice', 9.6, 9, 'left'], ['livia', 10, 11.4, 'left'], ['tarcisio', 12.6, 8.4, 'left'], ['nanni', 13.4, 10.4, 'left']] }),
  faro: P({ map: 'faroD', x: 10, y: 32, dir: 'right', cam: [11.6, 30.6], cast: [['bice', 8.8, 31.2, 'right'], ['gegio', 9.4, 33.4, 'right'], ['livia', 7.6, 32.6, 'right']] }),
  ulisse: P({ map: 'lanternaD', x: 8, y: 9, cam: [8, 6.8], cast: [['ulisse', 10.4, 7.6, 'left'], ['bice', 6.6, 9, 'right'], ['livia', 11.4, 9.2, 'left'], ['gegio', 4.6, 8, 'right']] }),
  balena: P({ map: 'balenaD', x: 12.4, y: 14, dir: 'right', cam: [14.6, 12.8], cast: [['bice', 11, 13, 'right'], ['gegio', 13.8, 15.2, 'right'], ['livia', 10.8, 15, 'right']] }),
  sguardo: P({ map: 'balenaD', x: 39.4, y: 13.8, dir: 'right', cam: [41.4, 12.6], cast: [['bice', 38, 12.8, 'right'], ['gegio', 38.4, 15.4, 'right'], ['livia', 40, 15, 'right']] }),
  occhio: P({ map: N, env: 'occhioD', x: 11.4, y: 10.6, dir: 'right', cam: [13.4, 9.6], cast: [['bice', 13.6, 8.6, 'down', S1], ['livia', 14, 11.6, 'left', S1], ['gegio', 9.6, 11.6, 'right', S1], ['tarcisio', 12, 7.9, 'down'], ['nanni', 10, 9, 'right', S1]] }),
  treluci: P({ map: TR, x: 13.4, y: 18, dir: 'right', cam: [18, 15.6], cast: [['livia', 16, 17, 'right'], ['bice', 12.4, 16.8, 'right'], ['gegio', 14.6, 19, 'right'], ['tarcisio', 11.4, 18.6, 'right'], ['nanni', 10.6, 17.2, 'right'], ['marfa', 22.4, 14.6, 'left'], ['contadino', 24, 15, 'left'], ['donna', 25, 16, 'left'], ['anziano', 23.4, 16.2, 'left'], ['bimba', 19.8, 17.2, 'left'], ['bimbo', 22.6, 18, 'left'], ['nonna', 24.6, 18, 'left']] }),
  lumi: P({ map: TR, x: 19.4, y: 13.6, dir: 'right', cam: [20.6, 12], cast: [['marfa', 22, 13.6, 'left']] }),
  ritorno: P({ map: N, env: 'ritornoD', x: 14, y: 10.4, dir: 'right', cam: [14, 9.4], cast: [['gegio', 5.6, 10.6, 'up'], ['bice', 15.6, 8.4, 'left'], ['livia', 12.4, 11.4, 'right'], ['tarcisio', 17.6, 8, 'left'], ['nanni', 21, 8, 'up']], prima: navi }),
  conto: P({ map: N, env: 'ritornoD', x: 10, y: 10.2, dir: 'right', cam: [12, 9.6], cast: [['bice', 11.8, 9.4, 'left'], ['gegio', 9, 11.8, 'up'], ['livia', 12.4, 11.4, 'left'], ['tarcisio', 14.2, 9.2, 'left'], ['nanni', 13.8, 10.8, 'left']] }),
  fuoco: P({ map: N, env: 'ritornoD', x: 26.4, y: 9.8, dir: 'left', cam: [23.4, 9.4], cast: [['bice', 21.6, 8.6, 'right'], ['gegio', 19.4, 9.6, 'right'], ['livia', 20.4, 11.2, 'right'], ['tarcisio', 18.4, 8.4, 'right'], ['nanni', 18, 10.8, 'right']], prima: C => C.swap('fiocco', 'fioccoF') }),
  solo: P({ map: N, env: 'ritornoD', x: 11, y: 12.4, dir: 'down', cam: [9.6, 12], prima: C => { C.swap('fiocco', 'fioccoF'); C.prop('scialuppaD', 13, 15.8, { nofoot: 1 }); C.prop('scialuppaD', 7.6, 16.6, { nofoot: 1 }); } }),
  nozze: P({ map: 'osteriaD', x: 11, y: 7, soli: 1, cam: [12.4, 8.6], cast: [['gegio', 10.4, 7.4, 'right'], ['carmela', 11.8, 7.4, 'left'], ['bice', 14.4, 7.6, 'down'], ['tarcisio', 16.6, 7.8, 'left'], ['livia', 13.4, 10.6, 'up'], ['nanni', 19, 6.4, 'up', S1], ['nonna', 7.6, 9.6, 'right'], ['contadino', 8.6, 11.4, 'up'], ['bimbo', 15.6, 11.4, 'up'], ['mercante', 6.4, 11, 'right']] }),
  pini: P({ map: 'brina', x: 38, y: 9, dir: 'left', cam: [37.4, 7.4], prima: C => { C.prop('relitto', 37, 7.4); C.prop('cassa', 33.4, 8); C.prop('barile', 41, 9.4); Object.assign(C.W.hero, { rot: Math.PI, z: 74, blob: 0, solid: 0 }); } }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione], o una funzione che lo sceglie alla fine
const scena = (run, dopo) => async C => {
  let tema = null; const poi = f => async (...a) => { const r = await f(...a); nascondi(C.W); return r; };
  const Q = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; }, join: poi(async (id, lv) => { const e = C.W.get(id), x = e ? e.x / T - .5 : C.W.hero.x / T + .5, y = e ? e.y / T - .8 : C.W.hero.y / T - .4; C.remove(id); await C.join(id, lv); C.spawn(id, x, y, 'left', { solid: 0 }); }) });
  C.scene(); muto = true; try { await run(Q); } finally { muto = false; } if (S.flags.finita) return;
  const L = typeof dopo === 'function' ? dopo() : dopo; if (L) { await C.fade(1, 450); C.goto(...L); } C.save(); C.end(); if (L) await C.fade(0, 500);
};
const PONTE = [N, 10, 10.6, 'left'], ARRIVI = { mercato: ['mercatoD', 13, 14.8, 'right'], relitto: ['relittoD', 10, 13.4, 'right'], faro: ['faroD', 11, 31.6, 'right'], balena: ['balenaD', 13.4, 14, 'right'] };
const raduna = (id, run) => async C => { C.scene(); await run(C); if (S.roster[id]) C.W.ents = C.W.ents.filter(e => e.id !== id || e.fol); if (R.pronti()) C.obj('L\'equipaggio è pronto. Parla con Livia'); C.save(); };
const lavora = (id, q, si) => async C => { if (S.flags.lavoro === S.flags.sosta) return D(C, `| Non c'è più tempo. La Vedova non aspetta.`); if (await C.choose(q, [si, 'Non ora'])) return; C.scene(); S.flags.lavoro = S.flags.sosta; await R.LAVORI[id](C); C.save(); };

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const GENTE = {
  osteriaD(A) {
    if (!S.roster.bice) A('bice', 3.6, 9, 'down', raduna('bice', R.RADUNO.bice)); if (!S.roster.gegio) { A('gegio', 18.4, 9.8, 'right', raduna('gegio', R.RADUNO.gegio)); A('carmela', 20, 9.8, 'left', talk(`carmela n| Domenica. Dieci. Lo scriva sulla mano, anche lei.`)); } else A('carmela', 20, 9.8, 'left', turns('dCarm', `carmela n| Il vestito è pronto da marzo. Lui no.`, `carmela t| Capitano. Tre fischi e arriva. Me l'ha detto lui. Cioè, ha detto quattro.`));
    A('tarcisio', 14, 7.6, 'right', F('r_tarcisio') ? talk(`tarcisio n| Gli sto spiegando la stiva. Vuole sapere se ci sono topi.`) : raduna('', R.RADUNO.tarcisio)); A('nanni', 19.6, 6.2, 'up', F('r_nanni') ? talk(`nanni n| Ci vediamo a bordo.\n| Guardava la stufa.`) : raduna('', R.RADUNO.nanni), S1);
    A('livia', 12.6, 7.8, 'down', C => R.pronti() ? scena(R.dogane, PONTE)(C) : talk(`livia n| Le casse sono sul molo. Le ho contate. Poi le ho ricontate. Poi mi sono seduta sopra.`)(C));
    A('bimbo', 11.4, 11, 'up', turns('dBimbo', `bimbo n| Ma la benda la togli per dormire?\ndragan n| Mai. L'altro occhio sarebbe geloso.`, `bimbo n| Io da grande voglio fare il capitano. O l'aquila.`), S1); A('mercante', 14.6, 11.4, 'left', turns('dMerc', `mercante n| La gamba non la rivoglio, sia chiaro. Me l'ha vinta e se la tiene. L'avevo comprata su in montagna, in un sacco di roba vecchia.`, `mercante n| Due assi dello stesso seme, capitano. DUE. Ci ho pensato tutta la notte.`)); A('nonna', 5, 6.6, 'down', turns('dOste', `nonna n| Ha quattordici bicchieri da pagare. Uno me l'ha pagato con una storia. Era buona, gliene abbuono due.`, `nonna n| La Vedova si è presa mio cognato. L'ha riportato dopo un mese. Dice che è stato bene.`));
  },
  naveD(A) {
    if (F('contoD')) {
      A('bice', 12.4, 8.8, 'down', talk(`bice n| Sto rifacendo i conti.\n| Li ha già rifatti due volte. Il risultato non cambia. Lei nemmeno.`)); A('gegio', 13.4, 11.4, 'left', talk(`gegio d| Allora: leghiamo i barili sotto la chiglia, e il maiale...\nlivia n| Non abbiamo un maiale.\ngegio n| Al maiale ci penso dopo.`)); A('livia', 11.6, 11.8, 'right', talk(`livia n| Non dica niente. Si vede quando sta per dire qualcosa.\ndragan n| Da che cosa?\nlivia n| Respira prima.`)); A('tarcisio', 14.6, 9, 'left', talk(`tarcisio n| Il formaggio è già in salvo, sulla scialuppa. Così, per sicurezza. Noi restiamo.`)); A('nanni', 20.8, 8, 'up', talk(`nanni n| Questa regge. Le ho detto di reggere.`)); return;
    }
    if (F('calma')) {
      A('tarcisio', 15.4, 8, 'left', turns('dTar3', `tarcisio n| Sente che pace? Neanche il formaggio suda.\ndragan n| Come fa a saperlo?\ntarcisio n| Sono sceso a chiederglielo.`, `tarcisio n| È quasi pronta. Quando vuole, si sieda.`)); A('nanni', 20.8, 8, 'up', turns('dNan3', `nanni n| Le stufe tacciono tutte e due.\nlivia n| È un buon segno?\nnanni n| È la prima volta. Non lo so.`, `nanni n| Qui fuori sento perfino voi. Parlate meno di quanto pensassi.`)); return;
    }
    if (S.flags.sosta === 1) {
      A('tarcisio', 13.2, 8.2, 'down', turns('dTar1', `tarcisio n| Il formaggio dorme. L'ho messo lontano dalla polvere da sparo. Cioè, ho spostato la polvere.`, `tarcisio n| I cannoni hanno un nome, sa? Ida, Teresa, Pia, le tre Marie. Sparare è sempre un po' presentarle a qualcuno.`)); A('nanni', 20.8, 8, 'up', turns('dNan1', `nanni n| La destra canta. La sinistra brontola.\ndragan n| Come noi due.\nnanni n| Eh?`, `nanni n| Domani piove.\n| Davanti c'è una parete di fulmini alta sei miglia. È un uomo prudente.`));
    } else {
      A('tarcisio', 13.2, 8.2, 'down', turns('dTar2', `tarcisio n| Ho provato a cucinare con questo mare. La zuppa è sul soffitto. È venuta buona, però.`, S.flags.buttato === 'cannoni' ? `tarcisio t| Ida non ha mai fatto male a nessuno. Ha una mira orribile.` : `tarcisio n| Il formaggio non ha avuto paura. Io sì. Mi ha dato coraggio.`)); A('nanni', 20.8, 8, 'up', turns('dNan2', `nanni n| La sinistra ha preso acqua. Chi la capisce. Sta in cielo.`, `nanni n| Cantate bene, voi. Si sente dai piedi.`));
    }
  },
  mercatoD(A) {
    A('mercante', 18.4, 11.4, 'down', turns('mSc', `mercante n| Scarpe! Scarpe sinistre! Per la destra, passare il ponte, chiedere di mio marito.\nlivia n| Ma perché dividerle?\nmercante n| Così ci vediamo a pranzo.`, `mercante n| Se le trova uguali tutte e due, sono di un altro banco.`)); A('contadino', 24, 11.2, 'down', turns('mNu', `contadino n| Nuvole in bottiglia. Fresche di stamattina.\ngegio s| È vuota!\ncontadino n| È una nuvola piccola.`, `contadino n| La Vedova ha cambiato passo, sa? Da ieri gira come se cercasse qualcuno.`)); A('dama', 34, 9.6, 'down', turns('mDa', `dama n| Io compro solo cose cadute dal cielo. Qui è comodissimo.`, `dama n| Quell'ispettrice in rosso ha provato nove cappelli. L'ometto in blu le ha tenuto la borsa.`)); A('anziano', 25.4, 19, 'up', turns('mAn', `anziano n| Scacchi, capitano? Con me vincono tutti. Soffro di vertigini.`, `anziano n| Donna Zefira sta sul ponte in fondo. Se ascolta una storia e si gratta il naso, vuol dire che le è piaciuta.`)); A('bimbo', 20, 15, 'right', turns('mBi', `bimbo n| Io sono nato qui. Non ho mai toccato la terra. È vero che sta ferma?`, `bimbo n| E come fate a dormire, se non vi culla?`), { wander: 1.6 });
    if (!F('gara')) { A('zefira', 36.4, 11.4, 'down', scena(R.zefira, PONTE), S1); A('nonna', 33.4, 11.4, 'right', turns('mMa', `nonna n| Cipolle. Mia figlia racconta che le coltivo sulla luna. Le compro al porto.`, `nonna n| A me piacciono le storie corte. Lo dica a tutti e due.`)); }
  },
  treluciD(A) {
    if (!F('treluci')) return;
    A('marfa', 19.8, 13.6, 'right', async C => { if (await C.choose('Marfa sta per riempire i tre lumi. Dopo, sarà ora di ripartire.', ['Raggiungerla', 'Non ancora'])) return; return scena(R.lumi, [N, 24.6, 11, 'left'])(C); }); A('tarcisio', 27.6, 16.8, 'down', turns('tTar', `tarcisio t| Lo fanno con il latte di sei capre. SEI. Le ho conosciute. Mi hanno guardato in un modo...`, `tarcisio n| La crosta va nella zuppa. Lo sanno anche qui. Siamo un popolo solo, capitano.`)); A('nanni', 23.4, 17.8, 'right', turns('tNan', `nanni n| Bel falò. Parla chiaro.`, `nanni n| Dice che dopo una notte così ce n'è un'altra. Ma magari no.`), S1);
    A('bimba', 18, 16, 'up', turns('tBim', `bimba n| Marfa dice che le navi di notte non portano mai bene.\nbimba f| Domani le dico che si sbagliava.`, `bimba n| E il formaggio lo hai mangiato tutto?\ndragan n| Neanche un pezzo. Me lo stanno sorvegliando.`), { wander: 1.4 }); A('bimbo', 25.6, 19.4, 'left', turns('tBi2', `bimbo n| Io non ho avuto la febbre. Ho solo fatto finta, per non fare i compiti. Poi mi è venuta.`, `bimbo n| Livia ha detto che se guarisco mi interroga. Sto valutando.`)); A('donna', 14.4, 12.4, 'down', turns('tDon', `donna n| Mia madre non è voluta uscire, finché non ha visto che eravate fermi. Non è per voi. È per il rumore.`, `donna n| La scuola è l'unica casa dritta del paese. È l'unica nuova.`));
    A('contadino', 11.6, 19.6, 'left', async C => { if (F('falegname') || R.scafo() >= R.SCAFO) return D(C, `contadino n| Tiene. Se si rompe, si rompe da un'altra parte.`); C.scene(); await D(C, `contadino n| Faccio porte. Una nave non è una porta. Però ha dei buchi, e i buchi li so chiudere.\nbice n| Quanto le dobbiamo?\ncontadino n| Undici bambini. Siamo pari.`); S.flags.falegname = 1; R.scafoVa(C, 2); C.save(); }); A('anziano', 29, 13.4, 'left', turns('tAnz', `anziano n| Kharsa ci manda le tasse di Valmora. Valmora ci manda quelle di Kharsa. Noi le usiamo per accendere il fuoco.`, `anziano n| Una volta l'anno la forma la portiamo in piazza e aspettiamo un po'. Poi fa freddo, e la portiamo dentro.`));
  },
};
const VESTE = {
  naveD(st, act) {
    st.addProp(F('gambaT') ? 'timoneG' : 'timone', 5.6, 9.4, { id: 'timone' }); act(st.prop('botola'), 'Scendi nella stiva', C => { C.sfx('door'); C.goto('stivaD', 9.6, 6.2, 'down'); }); if (muto) return;
    if (F('contoD')) { act(st.prop('fiocco'), 'Il fiocco', scena(R.lampada)); act(st.prop('timone'), 'Il timone', talk(`| La gamba di legno tira a sinistra. Verso i lumi. Tira piano, ma non smette mai.`)); act(st.prop('scialuppe'), 'Le scialuppe', talk(`| Due scialuppe. Sei posti. Cinque persone che non ci vogliono salire.`)); act(st.prop('leva'), 'La leva', talk(`| Tre assi, sei chiodi. Li ha piantati lui, una notte di febbraio. Sotto, il pomello rosso è staccato dal resto. Non comanda più niente da dodici anni.`)); return; }
    if (F('calma')) { act(st.prop('cucina'), 'Siediti a mangiare', scena(R.occhio, [TR, 18.4, 18, 'up'])); act(st.prop('carta'), 'La carta', talk(`| Il centro della Vedova, sulla carta, è un cerchio vuoto. Livia ci ha appena scritto dentro, in piccolo: «Stelle».`)); return; }
    act(st.prop('carta'), 'Scegli la rotta', async C => { const k = await R.carta(C); if (k) return scena(R[k], ARRIVI[k])(C); });
    act(st.prop('scialuppe'), 'Ripara lo scafo con Bice', lavora('bice', `Scafo: ${R.scafo()} su ${R.SCAFO}. Prima della prossima tappa c'è tempo per un lavoro solo.`, 'Riparare lo scafo')); act(st.prop('stufe'), 'Sistema la stufa con Nanni', lavora('nanni', 'La stufa di sinistra tossisce. Se regge, la nave soffre meno. C\'è tempo per un lavoro solo.', 'Sistemare la stufa')); act(st.prop('cucina'), 'Cucina con Tarcisio', lavora('tarcisio', 'Tarcisio ha il coltello in mano e gli occhi lucidi. C\'è tempo per un lavoro solo.', 'Assaggiare il formaggio'));
  },
  stivaD(st, act) { act(st.prop('su'), 'Sali sul ponte', C => { C.sfx('door'); C.goto(N, 18.4, 8, 'down'); }); const n = R.casse(); for (let i = 0; i < n; i++) st.addProp('cassaM', 13 + (i % 4) * 1.15, 4.6 + (i / 4 | 0) * 1, { id: 'med' + i }); st.addProp('formaD', 20.6, 7.4, { id: 'forma' }); if (S.flags.buttato === 'amache') st.props.filter(p => p.k === 'amacaD').forEach(p => { st.foot(p, 0); st.props.splice(st.props.indexOf(p), 1); }); },
  relittoD(st, act) { if (!muto) act(st.prop('diarioV'), 'Leggi il diario', scena(R.diarioV, PONTE)); },
  balenaD(st, act) { for (const k of ['arp1', 'arp2', 'arp3']) { const p = st.prop(k); if (!p) continue; if (F(k)) { st.foot(p, 0); st.props.splice(st.props.indexOf(p), 1); } else if (!muto) act(p, 'Esamina l\'asta', C => R.arpioni() < 2 ? R.arpione(C, k) : scena(Q => R.arpione(Q, k), PONTE)(C)); } },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? (m === N && F('contoD') ? 'triste' : m === N && S.flags.sosta === 2 ? 'lume' : m === TR && F('treluci') ? 'villaggio' : null) : una.music?.(m);
STORY.env = m => qui() ? (m === N ? (F('contoD') ? 'ritornoD' : F('calma') ? 'occhioD' : S.flags.sosta === 2 ? 'vedovaD' : null) : null) : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
STORY.shop = async (act, C) => { if (!qui()) return una.shop(act, C); if (act === 'faroD') return scena(R.ulisse, PONTE)(C); };
Object.assign(CARTELLI, { treluciD: [`| «Treluci. Centosei abitanti.» Il nome del regno è stato scritto e cancellato molte volte, con due calligrafie. Sotto, in piccolo, una terza: «Fate voi».`] });
Object.assign(OSSERVA, {
  osteriaD: { formaD: [`| Tre stelline incise sulla crosta. Se ci si avvicina, Tarcisio ringhia.`], stufa: [`| Il tiraggio è sporco. Non che si veda. Lo dice Nanni.`] },
  naveD: { levaD: [`| Tre assi, sei chiodi, un pomello rosso. I chiodi sono piantati storti, da qualcuno che aveva fretta e un occhio solo da poco.`], maestra: [`| La vela maestra ha trentuno toppe. Il capitano sostiene che la vela originale sia la numero diciannove.`], timone: [`| Tira a sinistra. Ha sempre tirato a sinistra.`], timoneG: [`| Otto raggi, uno con il tacco. Tira a sinistra con più eleganza.`], fioccoD: [`| Il fiocco. Tela vecchia, cerata, asciutta. Bice ha scritto «cambiare» sul registro nove volte.`] },
  stivaD: { cassaM: [`| «Scuola di Treluci. Fragile.» La calligrafia è bellissima.`], formaD: [`| Tarcisio le ha messo una coperta. Ai piedi, se si può dire.`], amacaD: [`| L'amaca di Gegio. Sotto c'è scritto, col coltello: «Carmela», e poi quattro cuori. Erano tre, ha perso il conto.`, `| L'amaca di Bice. È l'unica rifatta.`, `| L'amaca di Tarcisio. È rinforzata con la catena dell'ancora.`, `| L'amaca di Nanni. Il più vicino possibile alle stufe.`] },
  mercatoD: { tronoD: [`| Velluto, borchie, una molla che punge a destra. Chi ci si siede ascolta meglio.`], bancarella: [`| Mappe di posti che non esistono. Il venditore giura che sono aggiornate.`, `| Pesci volanti, sotto sale. Il cartello dice: «Erano già qui».`] },
  relittoD: { timone: [`| Il timone è legato con una cima, dritto. Il nodo è bello. L'ha fatto qualcuno che non aveva fretta.`], scheletroD: [`| Le costole della nave. Il vento ci passa in mezzo e fa una nota sola.`] },
  faroD: { lapide: [`| «Argo. Buon cane. Abbaiava alle navi.» Davanti c'è una ciotola piena. L'acqua è di stamattina.`] },
  balenaD: { sfiatoD: [`| Un buco nel prato. Ne esce un'aria calda che sa di mare. Ogni tanto smette, ci pensa, e ricomincia.`], bacche: [`| More. Crescono su un'isola che ieri non c'era. Gegio ne ha già mangiate sette. Ha detto quattro.`] },
  treluciD: { lumeD1: [`| Un fanale grande, di quelli da porto. Qui un porto non c'è mai stato. Il vetro è pulitissimo.`], pozzo: [`| Il secchio ha due manici: uno rosso e uno blu. Li ha dipinti il paese, per non far torto a nessuno.`], tavolo: [`| Vino caldo, pane nero, una torta con scritto «Grazie», e un angolo già mancante a forma di Tarcisio.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.rotta = async W => { addMember('dragan', 3); healAll(); W.enter('osteriaD', 11, 7.4, 'down', true); return W.run(scena(R.osteria, ['osteriaD', 11, 7.4, 'down'])); };
