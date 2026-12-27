// Due fratelli, due bandiere: dove e quando succedono le scene di story30.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, set } from './story.js';
import './scene29.js';
import { palco } from './scene3.js';
import './looks30.js';
import './chars30.js';
import '../coreo30.js';
import { leggiOpere } from './maps30.js';
import * as R from './story30.js';
import { OSSERVA } from './osserva.js';
const { PALCHI30, NOMI30, VOCI30, OPERE, opere, quante, scelta } = R;
Object.assign(STORY.names, NOMI30); leggiOpere(opere);
const qui = () => S.storia === 'fratelli', A = 'campoFb', G = 'guadoFb', P = 'macinaFb', I = 'galleriaFb', N0 = 'notteFb';

// ---------------------------------------------------------------- I due gruppi: quello che non si guida resta in S.flags.altri
const cap = () => S.flags.capFb || 1;
const passa = () => { const q = S.flags.altri, lv = Math.max(...Object.values(S.roster).map(m => m.lv)); S.flags.altri = { roster: S.roster, party: S.party, eroe: S.eroe }; S.roster = q.roster; S.party = q.party; S.eroe = q.eroe; for (const k in S.roster) if (S.roster[k].lv < lv) { S.roster[k].lv = lv; S.roster[k].xp = 0; } healAll(); };
const guida = k => { if (S.eroe !== k) passa(); };
const insieme = () => { const q = S.flags.altri; if (q) { guida('martinoFb'); S.roster = { ...S.roster, ...S.flags.altri.roster }; delete S.flags.altri; } S.party = ['martinoFb', 'nelloFb', 'lauroFb', 'sibillaFb']; healAll(); };

let muto = false; // durante una scena gli abitanti li sceglie il palco
const pal = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C);
Object.assign(PALCHI30, {
  corda: pal({ map: 'cordaFb', x: 11.4, y: 12.6, dir: 'up', cam: [13, 11], cast: [['ansaldoFb', 13.6, 12, 'up'], ['nellinoFb', 10.2, 14, 'up'], ['martinGFb', 12.4, 13.2, 'up']], prima: Z => { Z.W.hero.hidden = true; } }),
  cordaVuota: pal({ map: 'cordaFb', x: 11.4, y: 12.6, dir: 'up', cam: [13, 12], cast: [['nellinoFb', 11.4, 13.6, 'right'], ['martinGFb', 13.6, 13.4, 'left']], prima: Z => { Z.W.hero.hidden = true; } }),
  ordine: pal({ map: A, x: 16, y: 15.6, dir: 'right', cam: [17.4, 14.4], cast: [['redaFb', 19, 15.4, 'left'], ['inesFb', 14.4, 16.6, 'right'], ['lauroFb', 13.6, 15.2, 'right'], ['regioFb', 21, 17, 'left']] }),
  picchetti: pal({ map: G, x: 5.6, y: 17.6, dir: 'right', cam: [6.6, 16.6], cast: [['inesFb', 7.4, 16.6, 'left'], ['lauroFb', 4.4, 18.8, 'right']] }),
  campana: pal({ map: G, x: 18, y: 11.4, dir: 'up', cam: [18.6, 11.4], cast: [['inesFb', 16, 12.4, 'right'], ['lauroFb', 15, 11.2, 'right'], ['tullioFb', 20.4, 10.8, 'left'], ['delmaFb', 21, 12.4, 'left']] }),
  assemblea: pal({ map: P, x: 17.6, y: 17.2, dir: 'right', cam: [19.6, 16], cast: [['zelindaFb', 21.4, 15.2, 'left'], ['brascoFb', 16.2, 15.6, 'right'], ['sibillaFb', 19.4, 18.4, 'up'], ['vallivoFb', 23.2, 16.8, 'left']] }),
  agguato: pal({ map: P, x: 28.4, y: 18.4, dir: 'left', cam: [27, 17.4], cast: [['zelindaFb', 26, 17.4, 'right'], ['brascoFb', 30.2, 18.6, 'left'], ['sibillaFb', 27.4, 20.4, 'up']] }),
  passo: pal({ map: P, env: 'alba', x: 15.4, y: 18, dir: 'right', cam: [16.6, 17], cast: () => [['redaFb', 18, 17, 'left'], ['inesFb', 14, 19.6, 'right'], ...(scelta('lauro') ? [['lauroFb', 13.4, 17.6, 'right']] : [])] }),
  dopoPasso: pal({ map: P, env: 'grigio', x: 17, y: 18, dir: 'right', cam: [18.4, 17], cast: [['brascoFb', 19.6, 18, 'left', { pose: 'sit' }], ['lauroFb', 21, 17, 'left'], ['inesFb', 15.4, 19, 'right']] }),
  galleria: pal({ map: I, x: 11, y: 9.4, dir: 'right', cam: [12, 9], cast: [['inesFb', 13, 9.2, 'left'], ['lauroFb', 9.4, 10, 'right']] }),
  rapporto: pal({ map: I, x: 18, y: 9.4, dir: 'right', cam: [18, 9], cast: [['inesFb', 16.4, 8.6, 'right'], ['lauroFb', 15.6, 10.2, 'right']] }),
  vigilia: pal({ map: G, env: 'tramonto', x: 18.6, y: 18.6, dir: 'right', cam: [19.6, 18.6], cast: [['zelindaFb', 21.4, 18.4, 'left'], ['brascoFb', 17.4, 20.6, 'right'], ['sibillaFb', 21, 20.6, 'left']] }),
  zattera: pal({ map: 'zatteraFb', x: 13, y: 9.4, dir: 'left', cam: [11, 8.2], cast: [['martinoFb', 9, 9.4, 'right'], ['redaFb', 9, 7.4, 'right'], ['inesFb', 7.6, 8.4, 'right'], ['zelindaFb', 13.2, 7.4, 'left'], ['sibillaFb', 14.6, 8.4, 'left']] }),
  zatteraDue: pal({ map: 'zatteraFb', x: 12.2, y: 9.6, dir: 'left', cam: [11, 8.6], cast: [['martinoFb', 9.8, 9.6, 'right'], ['redaFb', 7, 7, 'left'], ['inesFb', 8, 6.6, 'left'], ['zelindaFb', 15.4, 7.4, 'right'], ['sibillaFb', 14.6, 6.4, 'up']] }),
  sparo: pal({ map: 'zatteraFb', x: 13, y: 9.6, dir: 'left', cam: [11.6, 8.4], cast: () => [['martinoFb', 9, 9.4, 'right'], ['redaFb', 8, 7.4, 'right'], ['inesFb', 7.2, 8.6, 'right'], ['zelindaFb', 14, 7.4, 'left'], ['sibillaFb', 15.2, 8.8, 'left'], ['brascoFb', 15.6, 10.6, 'left'], ...(scelta('lauro') ? [['lauroFb', 12, 11, 'up']] : [])] }),
  dopoReda: pal({ map: G, env: 'grigio', x: 21, y: 10, dir: 'left', cam: [19.6, 9.6], cast: [['redaFb', 18.4, 10.2, 'right'], ['brascoFb', 22.6, 11, 'left'], ['sibillaFb', 22.4, 9, 'left']] }),
  polvere: pal({ map: 'polvereFb', x: 9.4, y: 9.4, dir: 'up', cam: [10, 8.6], cast: [['brascoFb', 11.4, 9, 'left'], ['sibillaFb', 7.6, 10.4, 'right']] }),
  notte: pal({ map: N0, x: 10, y: 9.6, dir: 'right', cam: [13, 9], cast: [['inesFb', 8.4, 8.8, 'right'], ['lauroFb', 7.6, 10.6, 'right'], ['nelloFb', 25.4, 9.6, 'left'], ['brascoFb', 27.4, 9, 'left'], ['sibillaFb', 26.8, 10.8, 'left']] }),
  piena: pal({ map: N0, x: 12.4, y: 10, dir: 'right', cam: [18, 9], cast: [['lauroFb', 10.6, 10.6, 'right'], ['inesFb', 9.6, 9, 'right'], ['nelloFb', 24.4, 10, 'left'], ['sibillaFb', 26, 10.6, 'left'], ['brascoFb', 27.4, 9.4, 'left']] }),
  nomi: pal({ map: 'sponda2Fb', x: 8, y: 12.6, dir: 'right', cam: [14, 12], cast: [['lauroFb', 12.8, 12.4, 'up'], ['sibillaFb', 16, 12.4, 'up'], ['inesFb', 10, 13.8, 'right'], ['nelloFb', 19, 13, 'left'], ['brascoFb', 21, 13.6, 'left']] }),
  corda2: pal({ map: 'sponda2Fb', x: 14.4, y: 15.4, dir: 'up', cam: [14.4, 13.4], cast: [['nelloFb', 14.4, 12.4, 'down']], prima: Z => { Z.W.hero.hidden = true; } }),
  finDue: pal({ map: G, env: 'grigio', x: 1, y: 17, dir: 'right', cam: [19.6, 10.4], cast: [['nelloFb', 19, 10.8, 'right'], ['inesFb', 21, 10.8, 'left'], ['sibillaFb', 16.6, 12.2, 'right']], prima: Z => { Z.W.hero.hidden = true; } }),
  finMeta: pal({ map: 'ponteFb', x: 14.4, y: 9.8, dir: 'right', cam: [17.2, 9.4], cast: [['nelloFb', 20.4, 9.8, 'left'], ['inesFb', 12, 9.2, 'right'], ['brascoFb', 22.8, 9.4, 'left']] }),
  finTraghetto: pal({ map: 'rivaFineFb', x: 15, y: 10.6, dir: 'right', cam: [17, 11.4], cast: () => [['nelloFb', 17, 10.4, 'left'], ['sibillaFb', 19.4, 13.6, 'up'], ['inesFb', 21.4, 13.6, 'up'], ['delmaFb', 10, 13.6, 'right'], ['pulceFb', 11.4, 14.6, 'right'], ['brascoFb', 24, 13.2, 'left'], ...(F('tullioVia') ? [] : [['tullioFb', 9, 15.4, 'right']]), ...(F('zelindaVia') ? [] : [['zelindaFb', 23, 15, 'left']])] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione], anche da calcolare alla fine
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  const q = typeof dopo === 'function' ? dopo() : dopo; if (q) { await C.fade(1, 450); C.goto(...q); } C.save(); C.end(); if (q) await C.fade(0, 500);
};
const capitolo = (n, k) => { S.flags.capFb = n; if (k) guida(k); };

// ---------------------------------------------------------------- Il filo dei capitoli
const allaCampana = scena(async C => { await R.campana(C); capitolo(2, 'nelloFb'); await R.assemblea(C); }, [P, 20, 18, 'up']);
const alPasso = scena(async C => { await R.agguato(C); capitolo(3, 'martinoFb'); await R.passo(C); healAll(); }, [I, 11, 9.6, 'right']);
const guardaVetro = i => scena(async C => { await R.vetrino(i)(C); if (scelta('rapporto') !== undefined) { capitolo(4, 'nelloFb'); await R.vigilia(C); } }, () => scelta('rapporto') === undefined ? null : [G, 19.4, 19.4, 'up']);
const allaZattera = scena(async C => {
  await C.fade(1, 600); const r = await R.zattera(C); if (r !== 'ricordo') { await R.sparo(C); return dopoSparo(C); }
  // Il ricordo si gioca: Nello a quattordici anni, tre volte la corda
  await C.fade(1, 900); set('ricordoFb', 1); S.flags.sembra = 'nellinoFb'; S.party = ['nelloFb']; C.obj('Tieni la corda');
}, () => F('ricordoFb') ? ['cordaFb', 12, 16.4, 'up'] : NOTTE());
const NOTTE = () => [N0, S.eroe === 'nelloFb' ? 26 : 10, 10, S.eroe === 'nelloFb' ? 'left' : 'right'];
const dopoSparo = async C => { capitolo(5, 'martinoFb'); S.flags.giroFb = 0; await R.notte(C); };
const corda = C => scena(async Z => {
  const n = S.flags.presaFb || 0; await D(Z, R.RICORDO[n]); S.flags.presaFb = n + 1; if (n < 2) return Z.obj('Tieni la corda');
  await Z.fade(1, 1400); delete S.flags.ricordoFb; delete S.flags.sembra; S.party = ['nelloFb', 'brascoFb', 'sibillaFb']; await R.dopoRicordo(Z); await R.sparo(Z); await dopoSparo(Z);
}, () => F('ricordoFb') ? null : NOTTE())(C);
// Letto il numero si passa all'altra riva: la mappa si rimette in ordine alla fine della scena
let voltato = 0;
const leggi = scena(async C => { voltato = 0; if (await R.indice(C) !== 'cambia') return; set('lettoFb'); voltato = 1; await C.fade(1, 450); passa(); C.obj('Gira la ruota'); }, () => voltato ? NOTTE() : null);
const gira = scena(async C => {
  const r = await R.ruota(C); if (!r) return; if (r === 'resta') return C.obj(R.obiettivoGiro());
  await C.fade(1, 600); C.obj(''); insieme(); await R.piena(C); await R.finali(C);
}, null);

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const parla = k => C => VOCI30[k]()(C);
const alPassoPronti = async C => opere().length < quante() ? VOCI30.zelinda()(C) : await C.choose('Il passo è pronto. Chiami gli altri?', ['Sì, scendiamo al sentiero', 'Un momento']) ? null : alPasso(C);
const GENTE = N => m => {
  const c = cap();
  if (m === A && c === 1) { N('redaFb', 20, 13.4, 'down', parla('reda')); N('regioFb', 27, 17.6, 'left', parla('fiore')); }
  if (m === G && c === 1) { N('delmaFb', 11, 14.4, 'down', parla('delma')); N('tullioFb', 22, 14.4, 'left', parla('tullio')); N('pulceFb', 14.6, 20, 'up', parla('pulce')); }
  if (m === P) { N('zelindaFb', 21.6, 15, 'down', alPassoPronti); N('vallivoFb', 31.4, 11.6, 'left', parla('vasco')); }
  if (m === G && c === 4) N('zelindaFb', 22, 8.6, 'left', parla('zelinda'));
  if (m === N0) { const io = S.eroe === 'martinoFb'; N(io ? 'nelloFb' : 'martinoFb', io ? 25.6 : 11, 10, io ? 'left' : 'right', null); }
};
const NOTE = {
  [A]: { digaFb: `| Quaranta metri di pietra. Da vicino si sente un ronzio, come un alveare.\nlauroFb n| È l'acqua che spinge.\ninesFb f| È la pietra che risponde.`, registroFb: `| Il registro della piena. Duecentododici righe, una scrittura sola. In tutto il libro c'è una nota cancellata, alla riga centoquarantuno.\nlauroFb n| Un errore?\nmartinoFb c| Sì. Un errore.`, gruFb: `inesFb n| Può sollevare un carro con dentro i buoi. L'abbiamo provato. I buoi non erano d'accordo.` },
  [G]: { pozzoFb: () => cap() === 1 ? `| Il pozzo di Guado. Dentro, l'acqua è salita di tre spanne da ieri.` : `| Sul bordo del pozzo qualcuno ha lasciato un secchio pulito, girato in giù. Come se dovesse tornare domani.` },
  [P]: { mulinoFb: `brascoFb n| Se appoggi l'orecchio, si sente dove passava l'acqua.\n| Nello appoggia l'orecchio. Non si sente niente.\nbrascoFb n| Ecco. Quello.` },
  rivaFineFb: {},
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o }))(m); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? m === G && cap() === 4 ? 'tramonto' : null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => !qui() ? una.exit?.(m, to) : to === G && !F('picchettiFb') ? async C => { set('picchettiFb'); return scena(R.picchetti, [G, 5, 18, 'right'])(C); } : null;
STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W); const act = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; };
  if (m === G && cap() > 1 && scelta('campana') !== 1) W.stage.swap('campanaFb', 'campanaVFb');
  if (!muto) {
    for (const [id, t] of Object.entries(NOTE[m] || {})) act(id, 'Guarda', C => D(C, typeof t === 'function' ? t() : t));
    if (m === G && cap() === 1) act('campanaFb', 'La campana del traghetto', allaCampana); if (m === G && cap() === 4) act('campanaFb', 'Scendi alla zattera', allaZattera);
    if (m === P) for (const k of Object.keys(OPERE)) act(k === 'guado' ? 'guadoFb' : k + 'Fb', OPERE[k].l, R.opera(k));
    if (m === I) for (const i of [0, 1, 2]) act('vet' + i, 'Controlla il vetrino', guardaVetro(i));
    if (m === 'cordaFb') act('paloFb', 'Tieni la corda', corda);
    if (m === N0) { const io = S.eroe === 'martinoFb'; act(io ? 'astaS' : 'astaD', 'Leggi l\'indice', leggi); act(io ? 'ruotaS' : 'ruotaD', 'Gira la ruota', gira); }
  }
  una.dress(m, W);
};
Object.assign(OSSERVA, { [A]: { barile: [`| Chiodi, divisi per lunghezza. Qualcuno ha contato anche quelli storti.`] }, [G]: { barile: [`| Vuoto. C'è scritto «MELE» e, sotto, «erano buone».`] } });
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.fratelli = async W => {
  const squadra = (...L) => { S.roster = {}; S.party = []; for (const k of L) addMember(k, 8); healAll(); return { roster: S.roster, party: S.party, eroe: L[0] }; };
  const B = squadra('nelloFb', 'brascoFb', 'sibillaFb'); squadra('martinoFb', 'inesFb', 'lauroFb'); S.eroe = 'martinoFb'; S.flags.altri = B; S.flags.capFb = 1;
  W.enter(A, 16, 16, 'down', true); return W.run(scena(async C => { await R.prologo(C); await R.ordine(C); }, [A, 16, 17, 'down']));
};
