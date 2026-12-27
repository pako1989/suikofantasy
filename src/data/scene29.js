// La carovana: dove e quando succedono le scene di story29.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, set } from './story.js';
import './scene28.js';
import { palco } from './scene3.js';
import './looks29.js';
import './chars29.js';
import '../coreo29.js';
import { PUNTE, NUMERI } from './maps29.js';
import * as R from './story29.js';
import { carico } from '../carico.js';
import { OSSERVA } from './osserva.js';
const { PALCHI29, NOMI29, VOCI29, VEDUTE29, LOOK29, su, tappa } = R;
Object.assign(STORY.names, NOMI29);
const qui = () => S.storia === 'carovana', U = 'ultimaCv', B = 'boaCv', Q = 'relittoCv', ACQUA = ['ultimaACv', 'boaACv', 'relittoACv'];

let muto = false; // durante una scena gli abitanti li sceglie il palco
const pal = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C);
const cre = (k, x, y, dir = 'left', id = 'zia') => C => C.spawn('osteCv', x, y, dir, { cre: k, id, solid: 0 }), insieme = (...L) => C => L.forEach(f => f(C));
const zia = (x, y, dir) => cre('ziaCv', x, y, dir), nuota = (x, y, dir) => cre('ziaNCv', x, y, dir), due = (x, y, d = 'up') => [['sirioCv', x - 1.6, y + .5, d], ['teseoCv', x + 1.6, y + .5, d]];
// Chi è già sul guscio, nei posti indicati
const aBordo = () => [...new Set([...su(), ...Object.keys(R.salvi())])], folla = (posti, chi = aBordo()) => chi.slice(0, posti.length).map((k, i) => [LOOK29[k], ...posti[i]]);
const GUSCIO = [[6.4, 8.4, 'right'], [13.4, 8.6, 'left'], [7.4, 9.6, 'right'], [12.4, 9.8, 'left'], [5.4, 7.2, 'right'], [14.6, 7.4, 'left'], [10, 5.9, 'down'], [12.9, 6.2, 'left'], [9, 10.2, 'up'], [10.8, 10.2, 'up'], [15.4, 8.6, 'left']];
const strada = (x, y, o = {}) => pal({ map: 'stradaCv', env: 'desertoCv', x, y, dir: 'right', cam: [x + 1, y - 1], cast: () => [['sirioCv', x - 1.7, y + .4, 'right'], ['teseoCv', x + 1.8, y + .5, 'left'], ...folla([[x - 3.2, y + 1.4, 'right'], [x + 3.4, y + 1.2, 'left'], [x - .2, y + 2, 'up']], su())], prima: zia(x - .4, y - 2.8), ...o });
Object.assign(PALCHI29, {
  inizio: pal({ map: U, x: 22, y: 18.6, dir: 'right', cam: [23, 18], cast: [['teseoCv', 20.2, 18.8, 'right']], prima: zia(26.4, 16.4) }),
  strada1: strada(16, 15.4),
  boaArr: pal({ map: B, x: 18, y: 16.6, dir: 'up', cam: [19, 14.8], cast: () => [...due(18, 16.6), ['campanCv', 21, 14.4, 'left'], ...folla([[13.8, 16.4, 'right'], [14.4, 17.6, 'right'], [15, 18.6, 'up']], su())], prima: zia(11.4, 17.2, 'right') }),
  falo: strada(16, 16.2, { env: 'desertoNCv', dir: 'up', cam: [16, 13] , cast: () => [['sirioCv', 13.8, 13.8, 'right'], ['teseoCv', 18.4, 13.8, 'left'], ...folla([[11.6, 15.2, 'right', { pose: 'sit' }], [20.4, 15.4, 'left', { pose: 'sit' }], [12.6, 17, 'up', { pose: 'sit' }]], su())], prima: zia(16.4, 9.6) }),
  relittoArr: pal({ map: Q, x: 20, y: 17.6, dir: 'right', cam: [22, 16.2], cast: () => [...due(20, 17.6, 'right'), ['nerinaCv', 24.4, 16.6, 'left'], ['predoneCv', 25.8, 17.8, 'left'], ...folla([[14.8, 17.2, 'right'], [15.4, 18.4, 'right'], [14.2, 19.4, 'right']], su())], prima: zia(11.6, 18, 'right') }),
  fondo: pal({ map: 'fondoCv', x: 18.6, y: 15, dir: 'up', cam: [19.4, 13.4], cast: () => [...due(18.6, 15), ...folla([[14.6, 16, 'right'], [22.6, 16.4, 'left'], [15.4, 17.4, 'up']], su())], prima: zia(12, 14.4, 'right') }),
  fondoAcqua: pal({ map: 'fondoCv', x: 17.4, y: 18, dir: 'up', cam: [19, 14.6], cast: () => [...due(17.4, 18), ...folla([[13.6, 19, 'up'], [21.2, 19, 'up'], [15, 20, 'up']], su())], prima: nuota(21, 12.6) }),
  guscio: pal({ map: 'guscioCv', x: 10, y: 8.2, dir: 'down', cam: [10, 7.6], cast: () => [...due(10, 7.4, 'down'), ...folla(GUSCIO)] }),
  nascita: pal({ map: 'guscioCv', x: 10, y: 8.2, dir: 'down', cam: [10, 7.6], cast: () => [...due(10, 7.4, 'down'), ...folla(GUSCIO)] }),
  nascita2: pal({ map: 'guscioCv', env: 'alba', x: 9.4, y: 8.2, dir: 'right', cam: [10, 7.6], cast: () => [['zobeiCv', 11, 8.2, 'left', { pose: 'sit' }], ['nonnaCv', 12.4, 8.8, 'left'], ['campanCv', 12.2, 7, 'left'], ['sirioCv', 7.6, 8.8, 'right'], ['teseoCv', 8, 7, 'right'], ...folla([[6.4, 8, 'right'], [14.2, 8, 'left'], [9, 10.2, 'up'], [10.8, 10.2, 'up'], [5.6, 9, 'right'], [14.4, 9.4, 'left'], [6.6, 6.8, 'right'], [13.6, 6.6, 'left']], aBordo().filter(k => !['zobe', 'nonna', 'campan'].includes(k)))] }),
  ...Object.fromEntries(ACQUA.map((m, i) => ['approdo' + i, pal({ map: m, x: 20, y: 16.6, dir: 'up', cam: [20, 15.4], cast: () => due(20, 16.6), prima: nuota(20, 23.6) })])),
  faro: pal({ map: 'faroCv', x: 15, y: 13.6, dir: 'up', cam: [15, 12.4], cast: due(15, 13.6), prima: nuota(15, 22.4) }),
  faroDopo: pal({ map: 'faroCv', x: 15, y: 13, dir: 'down', cam: [15, 12], cast: due(15, 14.4, 'up'), prima: nuota(15, 22.4) }),
  madre: pal({ map: 'lampadaCv', x: 9, y: 9.6, dir: 'up', cam: [9, 7.6], cast: [['diomiCv', 11.2, 7.8, 'left'], ['sirioCv', 7, 10.2, 'up'], ['teseoCv', 5.6, 9.6, 'right']] }),
  arsura: pal({ map: 'lampadaCv', x: 8.2, y: 8, dir: 'up', cam: [9, 7.6], cast: [['diomiCv', 10, 8.4, 'left'], ['sirioCv', 6.6, 9.4, 'up'], ['teseoCv', 11.8, 9.4, 'up']] }),
  scelta: pal({ map: 'lampadaCv', x: 8.4, y: 7.8, dir: 'right', cam: [9, 7.4], cast: [['diomiCv', 10, 7.8, 'left'], ['sirioCv', 6.6, 9.4, 'right'], ['teseoCv', 11.8, 9.4, 'left']] }),
  finMezza: pal({ map: 'ultimaACv', env: 'mattina', x: 19.4, y: 17.6, dir: 'right', cam: [20.4, 16.6], cast: [['diomiCv', 21, 17.6, 'left'], ['osteCv', 17.2, 16.2, 'down'], ['beniaCv', 23.4, 18, 'left'], ['liaCv', 22.6, 16, 'down'], ['nonnaCv', 16.6, 18, 'right'], ['fulgeCv', 18.4, 19, 'up']], prima: nuota(20.6, 24.4) }),
  finTutto: pal({ map: 'guscioCv', env: 'mattina', x: 9.2, y: 8, dir: 'right', cam: [10, 7.6], cast: [['diomiCv', 12.4, 9.4, 'left'], ['sirioCv', 11, 8, 'left'], ['teseoCv', 7, 8.6, 'right'], ['nerinaCv', 6, 7.4, 'right'], ['predoneCv', 5.2, 8.6, 'right'], ['beniaCv', 13.6, 7.2, 'left'], ['zobeiCv', 14.4, 8.8, 'left', { pose: 'sit' }], ['liaCv', 8.6, 10, 'up'], ['fulgeCv', 10.6, 6.2, 'down']] }),
  finSera: pal({ map: 'faroCv', env: 'tramonto', x: 14.2, y: 13.4, dir: 'right', cam: [15, 12.4], cast: [['diomiCv', 16, 13.4, 'left'], ['sirioCv', 12, 14, 'right'], ['teseoCv', 18, 14.4, 'left'], ['liaCv', 17.4, 15.8, 'up'], ['beniaCv', 10.6, 15.4, 'right'], ['campanCv', 13, 16.2, 'up'], ['ildaCv', 19.6, 15.6, 'left']], prima: nuota(15, 22.6) }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione], anche da calcolare alla fine
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  const q = typeof dopo === 'function' ? dopo() : dopo; if (q) { await C.fade(1, 450); C.goto(...q); } C.save(); C.end(); if (q) await C.fade(0, 500);
};

// ---------------------------------------------------------------- Il carico, e la strada fino al pozzo dopo
const ARRIVI = { 1: [B, 17, 17, 'up'], 2: [Q, 20, 18, 'up'] };
const zioCarico = async C => {
  if (!F('primoCarico')) { set('primoCarico'); await R.primoCarico(C); }
  const q = R.schedaCarico(), L = await carico(q); if (!L) return D(C, `ambraCv n| Un momento. Rifaccio i conti.`);
  const restano = q.gente.map(p => p.id).filter(k => !L.includes(k)), t = tappa();
  return scena(async Z => {
    if (restano.length) await R.chiResta(Z, restano); R.parti(L); await Z.fade(1, 700);
    if (t === 0) { await R.primaTappa(Z); await Z.fade(1, 600); healAll(); await R.arrivoBoa(Z); }
    else if (t === 1) { healAll(); await R.falo(Z); await Z.fade(1, 700); await R.arrivoRelitto(Z); healAll(); }
    else { healAll(); await R.fondo(Z); await Z.fade(1, 700); healAll(); await R.sulGuscio(Z); await verso(Z); }
  }, () => ARRIVI[tappa()] || AL())(C);
};

// ---------------------------------------------------------------- La marea: si sceglie un posto, si riprendono tutti, si riparte
const AL = () => F('lampadaLibera') ? ['lampadaCv', 9, 9.4, 'up'] : [ACQUA[R.posto()], 20, 17.6, 'up'];
const verso = async C => { const t = await R.scegliPosto(C), L = R.sbarca(t); await C.fade(1, 600); await R.approdo(C, t, L); healAll(); if (!R.mancano().length) await chiudiPosto(C); else conta(C); };
const conta = C => { const n = R.mancano().length; C.obj(`Porta tutti sul dosso: ${n === 1 ? 'manca una persona' : `mancano ${n} persone`}`); };
const chiudiPosto = async C => {
  const t = R.posto(); S.flags.fattiCv = [...R.fatti(), t]; S.flags.puntaCv = {}; S.flags.acquaCv = 0; await C.fade(1, 700); await R.finito(C, t); if (R.fatti().length < 3) { healAll(); return verso(C); }
  await C.fade(1, 600); await R.nascita(C); await C.fade(1, 700); healAll(); await R.faro(C); await C.fade(1, 900); if (!S.roster.diomiCv) { addMember('diomiCv', S.roster.ambraCv.lv); S.roster.diomiCv.lv = S.roster.ambraCv.lv; } S.party = ['ambraCv', 'sirioCv', 'teseoCv', 'diomiCv']; healAll(); await R.madre(C);
};
const salva = k => scena(async C => { await D(C, R.SALVI[k]()); await C.fade(1, 500); C.sfx('passo'); const L = R.prendi29(k); C.goto(...AL()); await C.fade(0, 400); await R.zuppi(C, L); if (!R.mancano().length) { C.sfx('ok'); return chiudiPosto(C); } conta(C); }, AL);
const DOVE = { N: 'su in cima', E: 'quella a destra', W: 'quella a sinistra', NE: 'in alto a destra', NW: 'in alto a sinistra' };
const bacchetta = async C => { const m = ACQUA[R.posto()], k = R.mancano()[0], n = S.flags.puntaCv[k], p = Object.keys(PUNTE).find(q => NUMERI[m][q] === n), q = n - S.flags.acquaCv; return D(C, `| La bacchetta di Sirio gira, ci pensa, e punta.\nsirioCv n| La più stretta è ${DOVE[p]}. Lì c'è ${R.NOMIP29[k]}. ${q === 1 ? 'È la *prossima* ad andare sotto.' : `Regge ancora ${q - 1 === 1 ? 'un viaggio' : q - 1 + ' viaggi'}.`}`); };

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const parla = k => C => VOCI29[k]()(C), ABITA = { [U]: { oste: [25, 14, 'down'], nonna: [16.8, 14.4, 'right'] }, [B]: { campan: [21.4, 14.4, 'down'], pastore: [10.4, 21.6, 'up'] }, [Q]: { nerina: [24.4, 16.6, 'left'], predone: [28, 15.6, 'left'] } };
// Chi chiede un passaggio in quel posto, e chi è sceso un momento dal guscio
const CHIEDE = { lia: [23.4, 20.6, 'up'], benia: [12.6, 21.6, 'right'], fulge: [29.4, 14.4, 'left'], zobe: [16, 13.6, 'right'], ilda: [15, 16, 'left'] }, SCESI = { [B]: [[14.6, 17.6, 'right'], [15.2, 19, 'right'], [13, 19.4, 'up']], [Q]: [[15.6, 18.6, 'right'], [16.4, 20, 'up'], [14.4, 20.2, 'up']] }, ZIA = { [U]: [27.6, 19, 'left'], [B]: [11.4, 17.4, 'right'], [Q]: [11.6, 18.4, 'right'] };
const pecore = N => [[8.6, 22.4, 'right'], [12, 22.6, 'left'], [9.4, 23.6, 'up'], [11.6, 20, 'down']].forEach(([x, y, d], i) => N('pastoreCv', x, y, d, null, { cre: 'pecora', id: 'pecora' + i, solid: 0 }));
const GENTE = N => m => {
  if (ZIA[m]) { N('osteCv', ...ZIA[m], zioCarico, { cre: 'ziaCv', id: 'zia', name: 'Zia', big: 1 }); for (const [k, p] of Object.entries(ABITA[m])) N(LOOK29[k], ...p, parla(k)); if (m === B) pecore(N); for (const k of R.qui()) N(LOOK29[k], ...CHIEDE[k], parla(k)); su().forEach((k, i) => SCESI[m] && N(LOOK29[k], ...SCESI[m][i], parla(k))); }
  if (NUMERI[m] && !F('lampadaLibera')) { N('osteCv', 20, 23, 'left', null, { cre: 'ziaNCv', id: 'zia', solid: 0 }); for (const k of R.mancano()) { const [x, y] = PUNTE[Object.keys(PUNTE).find(q => NUMERI[m][q] === S.flags.puntaCv[k])]; N(LOOK29[k], x, y + .4, 'down', salva(k)); } }
};
const guarda = k => C => D(C, typeof VEDUTE29[k] === 'function' ? VEDUTE29[k]() : VEDUTE29[k]);
const VESTE = {
  [U]: { pozzoCv: 'pozzo', barcaCv: 'barca', targhettaCv: 'targhetta', faloCv: 'falo' }, [B]: { boaCv: 'boa', pozzoCv: 'pozzo', ossaCv: 'ossa', faloCv: 'falo' }, [Q]: { relittoCv: 'relitto', ancoraCv: 'ancora', fossiliCv: 'fossili', faloCv: 'falo' },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o }))(m); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (!muto) { const act = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; for (const [id, k] of Object.entries(VESTE[m] || {})) act(id, 'Guarda', guarda(k)); if (NUMERI[m]) act('otriCv', 'Chiedi a Sirio', bacchetta); if (m === 'lampadaCv') { act('letterineCv', 'Leggi le lettere', C => D(C, R.lettere29)); act('lampadaCv', 'La lampada', async C => { if (await C.choose('Il vetro è caldo. Avvicinarsi?', ['Avvicinati', 'Non ancora'])) return; return scena(R.arsura)(C); }); } }
  una.dress(m, W);
};
Object.assign(OSSERVA, { [U]: { tendaCv: [`| Una tenda a righe. Le righe servono a trovarla quando il vento la porta via.`] }, [Q]: { barile: [`| Un barile vuoto. Un altro barile vuoto. Nerina li conserva per le discussioni in famiglia.`] } });
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.carovana = async W => { addMember('ambraCv', 8); addMember('teseoCv', 8); healAll(); S.flags.otriCv = 9; W.enter(U, 22, 19, 'down', true); return W.run(scena(async C => { await R.inizio(C); addMember('sirioCv', 8); S.party = ['ambraCv', 'sirioCv', 'teseoCv']; healAll(); }, [U, 22, 19, 'down'])); };
