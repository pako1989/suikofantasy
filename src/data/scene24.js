// Il mondo dopo, capitolo 5: dove e quando succedono le scene di story24.js, e la mappa che si riempie. ATTENZIONE: contiene la fine del seguito.
import { inPiu } from './cuore2.js';
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, turns } from './story.js';
import './scene23.js';
import { palco } from './scene3.js';
import './looks24.js';
import './chars24.js';
import { POSTI, CREPE } from './maps24.js';
import '../coreo24.js';
import * as R from './story24.js';
import { REGOLE } from '../abiti.js';
const { PALCHI24, NOMI24, V } = R;
Object.assign(STORY.names, NOMI24);
const qui = () => S.storia === 'dopo5', A = 'lettoUd', P0 = 'pianaAp', L = 'locandaUd', SED = { pose: 'sit' };
{ const prima = Object.getOwnPropertyDescriptor(STORY.names, 'arenX2').get; Object.defineProperty(STORY.names, 'arenX2', { get: () => qui() ? 'L\'altro Aren' : prima(), enumerable: true }); }
{ const prima = Object.getOwnPropertyDescriptor(STORY.names, 'primoTn').get; Object.defineProperty(STORY.names, 'primoTn', { get: () => qui() ? 'Primo' : prima(), enumerable: true }); }
const ANNO = { aren: 'arenA1', nives: 'nivesA1', brando: 'brandoA1', ione: 'ioneA1' };
REGOLE.push(k => qui() && ANNO[k]);

let muto = false, mondo = null, squadra = null; // durante una scena gli abitanti li sceglie il palco
const P = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast })(C);
const LATTA = (x, y, d) => V() ? [['latta', x, y, d], ['teo', x + 1.2, y + .6, d, { id: 'teo' }]] : [['teo', x, y, d, { id: 'teo' }]];
const TUTTI = { ponte: ['aren', 'brando', 'nives'], bosco: ['arenX2', 'barcaiolaX', 'pesatriceX'], campo: ['arenZ', 'brandoAp', 'nivesAp', 'giudiceX'], vuoto: ['aren', 'arenX2', 'arenZ'] };
const tavola = (C, y = 19.4) => { C.W.stage.props = C.W.stage.props.filter(p => !/fagottiAp/.test(p.k)); for (const x of [13.4, 18.4, 27, 32]) C.prop('tavolataAp', x, y); C.prop('tavolataAp', 22.6, y + 3.6); };
const popolo = () => [['gomitoloAp', 28.2, 17.8, 'down'], ['vegliaAp', 30.4, 17.6, 'down'], ['pescaAp', 16.4, 17.6, 'down'], ['fornaioAp', 14.2, 17.8, 'down'], ['maestraAp', 32.4, 17.9, 'down'], ['montAp', 12.2, 17.8, 'down']];
const crepa = (C, x, y) => C.prop('crepaAp', x, y);
Object.assign(PALCHI24, {
  porta: P({ map: A, x: 32, y: 12, dir: 'right', cam: [33, 10], env: 'notte', soli: 1, prima: C => C.swap('portinaUd', 'portinaTn1'), cast: () => [['aren', 32, 11.8, 'up', { id: 'aren' }], ['arenX2', 36.6, 11.4, 'left'], ['arenZ', 33, 12.4, 'up'], ['giudiceX', 31.2, 9.2, 'right'], ['primoTn', 32.6, 9.2, 'right'], ['brando', 30.3, 10.9, 'right'], ['nives', 31, 13.3, 'up'], ['maestraAp', 37.8, 10.2, 'right'], ['montAp', 38.6, 11.4, 'right'], ...LATTA(35.6, 13.4, 'up')] }),
  mattina: P({ map: P0, x: 23.4, y: 15.6, dir: 'down', cam: [24, 15.4], cast: () => [['registroX', 21, 14.6, 'right'], ['brando', 25.4, 14.6, 'left'], ['brandoAp', 26.8, 13.8, 'left'], ['doraX', 21.8, 16, 'right'], ['arenX2', 24.8, 16.8, 'up'], ['arenZ', 26.4, 16.2, 'left'], ['nives', 22.4, 13.8, 'down'], ['nivesAp', 27.8, 15.2, 'left'], ['primoTn', 20.4, 16, 'right'], ['giudiceX', 19.4, 15.2, 'right'], ['gomitoloAp', 27.4, 19, 'up'], ['vegliaAp', 16.4, 14.8, 'right'], ['pescaAp', 15.6, 16.6, 'right'], ['fornaioAp', 29.2, 18.4, 'left']] }),
  spifferi: P({ map: P0, x: 24, y: 16, dir: 'right', cam: [26, 15.4], env: 'grigio', prima: C => crepa(C, 28.4, 15), cast: [['arenX2', 23, 17.2, 'right'], ['arenZ', 25.2, 17.2, 'right'], ['nives', 22.8, 15, 'right'], ['primoTn', 26.6, 15.2, 'right'], ['giudiceX', 25.4, 13.8, 'right'], ['barcaiolaX', 28.6, 17.2, 'up'], ['pesatriceX', 30.4, 14.4, 'left']] }),
  cena: P({ map: P0, x: 23.2, y: 16.2, dir: 'down', cam: [23, 17.6], env: 'festa', prima: C => { tavola(C); crepa(C, 27.4, 22.8); }, cast: () => [['brando', 24.8, 16.4, 'down'], ['brandoAp', 26.3, 16.4, 'down'], ['arenZ', 24, 20.8, 'up'], ['arenX2', 22.6, 20.8, 'up'], ['nives', 20.4, 14.8, 'down'], ['registroX', 18.6, 17.4, 'down'], ['giudiceX', 19.8, 16.4, 'down'], ['doraX', 21, 20.8, 'up'], ['pesatriceX', 27, 20.8, 'up'], ['primoTn', 26.4, 22.6, 'down'], ['barcaiolaX', 18.8, 20.8, 'up'], ...(V() ? [['ione', 22.6, 14.4, 'down']] : []), ...LATTA(29.4, 20.8, 'up'), ...popolo()] }),
  fr_ponte: P({ map: P0, x: 11, y: 16.4, dir: 'left', cam: [10, 15.4], env: 'notte' }), fr_bosco: P({ map: P0, x: 38, y: 17, dir: 'right', cam: [39, 15.8], env: 'notte' }), fr_campo: P({ map: P0, x: 25.4, y: 23.4, dir: 'up', cam: [26, 21.8], env: 'notte' }),
  vuoto: P({ map: P0, x: 22.4, y: 21, dir: 'up', cam: [23, 18.2], env: 'sogno', prima: C => { C.W.stage.props = C.W.stage.props.filter(p => !/fagotti|pentola/.test(p.k)); C.prop('tavolataAp', 27.6, 18.4); C.spawn('vuotoAp', 21.6, 17, 'down', { id: 'sediona', cre: 'vuotoAp', solid: 0 }); }, cast: () => [['arenX2', 21, 21.4, 'up'], ['arenZ', 24, 21.4, 'up'], ['primoTn', 19.4, 20.6, 'up'], ['giudiceX', 18, 21.6, 'right'], ['brando', 26, 21.6, 'up'], ['nives', 27.2, 22, 'left'], ['brandoAp', 28.4, 21.4, 'left']] }),
  dopo: P({ map: P0, x: 22, y: 20.8, dir: 'up', cam: [23, 17.6], env: 'notte', prima: C => { C.W.stage.props = C.W.stage.props.filter(p => !/fagotti|pentola|falo/.test(p.k)); C.prop('bucoAp', 23, 17.8).o.id = 'bucoAp'; }, cast: () => [['arenX2', 23.4, 21.2, 'up'], ['arenZ', 20.4, 20.6, 'up'], ['primoTn', 19, 17.6, 'right'], ['giudiceX', 18.4, 19, 'right'], ['registroX', 27.6, 16, 'left'], ['pesatriceX', 28, 17.6, 'left'], ['brando', 25, 20.8, 'up'], ['brandoAp', 26.4, 20.4, 'up'], ['nives', 27.6, 19.8, 'left'], ['nivesAp', 28.8, 19, 'left'], ['barcaiolaX', 20.4, 14.4, 'down'], ['fornaioAp', 22.4, 14, 'down'], ['pescaAp', 24, 14, 'down'], ['montAp', 25.6, 14.2, 'down'], ['vegliaAp', 18.6, 14.8, 'right'], ...(V() ? [['ione', 19.6, 21.6, 'up']] : []), ...LATTA(17, 20.6, 'right')] }),
  primavera: P({ map: P0, x: 22.4, y: 17.4, dir: 'right', cam: [23.4, 16.2], env: 'festa', prima: C => { C.W.stage.props = C.W.stage.props.filter(p => !/fagotti|falo/.test(p.k)); if (S.flags.sceltaAp === 1) C.prop('portinaTn1', 27.4, 13.6); }, cast: () => [['montAp', 18, 15.6, 'right'], ['maestraAp', 19.4, 14.8, 'right'], ['pesatriceX', 21.4, 14, 'down'], ['doraX', 22.6, 14.2, 'left'], ['registroX', 24.2, 14, 'down'], ['primoTn', 27.8, 19.4, 'down', { pose: 'cast' }], ['giudiceX', 30, 18.2, 'left'], ['arenZ', 28.6, 16.6, 'left'], ['arenX2', 17.6, 18, 'right'], ...(V() ? [['ione', 26.4, 15.4, 'left'], ['lattaAp', 19.4, 19.6, 'up']] : [['nivesAp', 26.4, 16, 'left'], ['latta', 25, 16.4, 'down', { pose: 'spento' }]]), ...(V() ? LATTA(21, 19.6, 'up') : [['teo', 25.8, 17.6, 'left', { id: 'teo' }]])] }),
  locanda: P({ map: L, x: 11.4, y: 9.4, dir: 'up', cam: [11.6, 7.4], env: 'internoN', cast: () => [['arenX2', 9.8, 5.7, 'down'], ['arenZ', 15.4, 7.2, 'left', SED], ['brando', 6.8, 6.6, 'right'], ['brandoAp', 5, 6.8, 'right'], ['primoTn', 13.4, 5.7, 'down'], ['giudiceX', 17.4, 6, 'left'], ['doraX', 8.6, 7.2, 'right', SED], ['registroX', 18.6, 10.4, 'up'], ['pesatriceX', 17.2, 9.4, 'left'], ['barcaiolaX', 4, 10, 'right'], ['nives', 13, 9.8, 'up'], ['nivesAp', 14.6, 9.6, 'left'], ...(V() ? [['ione', 9.6, 9.8, 'up'], ['latta', 20.2, 5.8, 'left'], ['teo', 20.8, 7, 'left', { id: 'teo' }]] : [['latta', 20, 5.6, 'left', { pose: 'spento' }], ['teo', 20.6, 7.2, 'up', { id: 'teo' }]])] }),
  quarti: () => V() ? ['brando', 'nives', 'ione', 'brandoAp'] : ['brando', 'nives', 'brandoAp', 'giudiceX'],
  // Una squadra per ogni fronte; senza nome torna quella di prima
  squadra: (C, k) => { if (k) { S.party = k === 'vuoto' ? [...TUTTI.vuoto, S.flags.quartoAp] : k === 'ponte' && V() ? [...TUTTI.ponte, 'ione'] : [...TUTTI[k]]; S.eroe = S.party[0]; } else { S.party = ['aren']; S.eroe = 'aren'; } squadra = k; healAll(); },
  rifai: () => { veste(mondo.stage); for (const k of R.ORDINE) mondo.C.remove(k); mondo.sync(); },
});

// Esegue una scena con un palco suo, poi torna dove si gioca. Una scena può chiederne un'altra.
// Durante la scena il gruppo è il solo Aren, e gli altri li mette il palco: così va bene con qualsiasi gruppo scelto dal menu
const scena = (run, dopo) => async C => {
  let tema = null; const Y = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const sola = S.party; if (!squadra) S.party = gruppo; const r = await C.battle(k, o); S.party = sola; if (tema) C.music(tema); return r; } }), gruppo = S.party;
  muto = true; S.party = ['aren']; try { await run(Y); } finally { muto = false; S.party = gruppo; S.eroe = 'aren'; squadra = null; } if (S.flags.finita) return;
  C.scene(); await C.fade(1, 450); C.goto(P0, ...dopo); C.obj(R.metaP()); C.save(); C.end(); await C.fade(0, 500);
};
const poi = run => async C => { const v = await run(C); C.save(); if (v === 'spifferi') return scena(R.spifferi, [24, 16, 'down'])(C); if (v === 'cena') return scena(R.cena, [23, 15.4, 'down'])(C); };

// ---------------------------------------------------------------- La piana: chi c'è, e che cosa ci sorge
const CASE = ['caseAp0', 'caseAp1', 'caseAp2', 'caseAp3', 'caseAp4', 'caseAp5']; // una per popolo, nell'ordine di ORDINE
const veste = st => {
  for (const q of Object.keys(POSTI)) { const p = st.prop('lotto_' + q); if (!p) continue; const k = S.flags.lottiAp?.[q], n = k ? CASE[R.ORDINE.indexOf(k)] : 'lottoAp'; if (p.k !== n) st.swap('lotto_' + q, n); p.act = muto || F('notteAp') ? null : { l: k ? 'Guarda le case' : 'Disegna qui', run: poi(R.lotto(q)) }; }
};
const POSA = { fornaioAp: [27.6, 19.6, 'left'], pescaAp: [17.4, 19.2, 'right'], montAp: [26.2, 15, 'down'], vegliaAp: [17.6, 15.2, 'right'], maestraAp: [29, 17.2, 'left'], gomitoloAp: [19.4, 20.8, 'up'] };
const GENTE = N => {
  if (F('notteAp')) { N('primoTn', 20.6, 17.6, 'right', turns('apPrimoN', `primoTn n| Non torno giù. L'ho promesso. Però ho freddo ai piedi, e adesso so che è *lui*.`)); N('doraX', 19.4, 18.2, 'right', turns('apDoraN', `doraX d| Gli tengo la mano io. Voi andate.`)); return; }
  for (const k of R.ORDINE) { const q = R.dove(k), [x, y, d] = q ? [POSTI[q][0] + 2.6, POSTI[q][1] + 1.2, 'down'] : POSA[k]; N(k, x, y, d, R.parlaP(k)); }
  N('brando', 25.8, 19.6, 'up', poi(R.brandoG)); N('brandoAp', 23.4, 20.4, 'up', turns('apBrA', `brandoAp n| Il ragazzo mangia?
    aren n| Il terzo? Sì. Ieri due piatti.
    brandoAp t| Da noi, gli ultimi tempi, diceva sempre che aveva già cenato.`, `brandoAp n| Il tuo oste taglia le carote troppo grosse. Diglielo tu. A me non dà retta. Ha un brutto carattere.`));
  N('primoTn', 29.8, 13.6, 'left', turns('apPrimo' + (F('spifferiAp') ? 1 : 0), ...(F('spifferiAp') ? [`primoTn n| Aren? Se uno sa come si aggiusta una cosa, però non piace a nessuno... lo deve dire?
    aren n| Sì.
    primoTn n| Ah. ...No, niente. Era per sapere.`] : [`primoTn f| Ho visto una *mucca*. Nessuno mi aveva detto quanto sono grosse. Ho dovuto sedermi.`, `primoTn n| Il cielo non ha i bordi. Sei sicuro che tiene?`])));
  N('giudiceX', 31, 13.4, 'left', turns('apGiu', `giudiceX n| Mi ha chiesto di giocare a nascondino. Ho detto di sì. Poi ho chiesto se potevamo fare a carte.`, `giudiceX t| Dorme con la luce accesa. Io pure. Non ce lo siamo detti.`));
  N('registroX', 21.6, 13.8, 'right', turns('apReg', `registroX n| Se disegna, disegni grande. Ho milleduecento anni di indirizzi arretrati.`, `registroX n| Chi è contento e chi no, lo trova nel Quaderno. L'ho scritto io. Con le vocali.`)); N('pesatriceX', 28.6, 21.4, 'left', turns('apPes', `pesatriceX n| Hanno le case in tasca. Piegate in otto. Io a quella gente ho *perquisito l'anima*, e non ho mai guardato nelle tasche.`, `pesatriceX n| Chieda sempre prima di disegnare. Una casa nel posto sbagliato pesa il doppio.`));
  N('barcaiolaX', 9.4, 19.6, 'right', turns('apLor', `barcaiolaX r| Dodicimila passeggeri! E neanche uno col biglietto! Il più bel giorno della mia vita!`)); N('doraX', 20.6, 14.8, 'down', turns('apDora', `doraX n| Il Buio sta bene. Ha fatto amicizia con le pantofole di Brando.`, `doraX n| Se fai la scuola, falla dove si sente quando finisce.`));
  if (V()) N('ione', 24.6, 13.4, 'down', turns('apIone', `ione n| Continuano a guardarmi. Poi, quando mi giro, guardano le scarpe.
    aren n| Magari ti conoscono.
    ione n| E da dove?`, ...inPiu())); else N('teo', 24.6, 13.4, 'down', turns('apTeo', `teo n| Il suo Latta è rimasto fuori dalla porta, a fare luce. Il mio sta alla finestra. Sa che cosa penso? Che stanno guardando dalla stessa parte.`), { id: 'teo' });
};
const una = { npcs: STORY.npcs, dress: STORY.dress, noFoes: STORY.noFoes, env: STORY.env };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const Q = []; if (!muto && m === P0) GENTE((look, x, y, dir, talk, o) => { if (!S.party.includes(look)) Q.push({ look, x, y, dir, talk, ...o }); }); return Q; };
STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.env = m => qui() ? !muto && m === P0 && F('notteAp') ? 'notte' : null : una.env?.(m);
STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W); mondo = W; const st = W.stage;
  if (m === P0) { veste(st); if (!muto) { if (F('notteAp')) { for (const [k, [x, y]] of Object.entries(CREPE)) { const p = st.addProp('crepaAp', x, y, { id: 'crepa_' + k }); p.act = { l: S.flags['fr_' + k] ? 'La crepa' : R.FRONTI[k].nome, run: S.flags['fr_' + k] ? R.fronte(k) : scena(R.fronte(k), { ponte: [11, 16.6, 'right'], bosco: [38, 17.4, 'left'], campo: [25.6, 24, 'up'] }[k]) }; } const f = st.prop('faloAp'); if (f) f.act = { l: 'Il fuoco', run: F('frontiAp3') ? scena(R.vuoto) : C => D(C, `| Il fuoco si è abbassato. Tira aria da tre parti.`) }; } else { const p = st.prop('pentolaAp'); if (p) p.act = { l: 'Il pentolone', run: C => R.messi() === 6 && S.party.includes('brando') ? poi(R.brandoG)(C) : D(C, `| Minestra per dodicimila. Dentro si vede passare, ogni tanto, un remo: è il mestolo.`) }; } S.obj = R.metaP(); } }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
STORY.dopo5 = async W => {
  for (const k of ['aren', 'arenX2', 'arenZ', 'nives', 'brando', 'barcaiolaX', 'giudiceX', 'pesatriceX', 'brandoAp', 'nivesAp', ...(V() ? ['ione'] : [])]) { addMember(k, 24); Object.assign(S.roster[k], { wl: 7, arm: /^brando/.test(k) ? 'corazzaV' : 'frac' }); } S.party = ['aren', 'arenX2', 'arenZ', 'nives']; healAll(); S.eroe = 'aren';
  W.enter(P0, 23, 15.4, 'down', true); return W.run(scena(R.inizio, [23, 15.4, 'down']));
};
