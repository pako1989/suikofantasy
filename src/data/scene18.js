// Ladri di ricordi: dove e quando succedono le scene di story18.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll, gainXp } from '../state.js';
import { ui } from '../ui.js';
import { CHARS } from './chars.js';
import { STORY, D, F, set, turns } from './story.js';
import './scene17.js';
import { palco } from './scene3.js';
import './looks18.js';
import './chars18.js';
import '../coreo18.js';
import './maps18.js';
import * as R from './story18.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
const { PALCHI18, NOMI18, SOGNI } = R;
Object.assign(STORY.names, NOMI18);
const qui = () => S.storia === 'ricordi', B = 'bottegaW', lavoro = () => S.flags.lavoro, SUL = { pose: 'sit', z: 14 };

let muto = false; // durante una scena gli abitanti li sceglie il palco
// Quinto esiste solo nei sogni: fuori la squadra è di due
const squadra = (C, sogno) => { S.party = sogno && S.roster.quinto ? ['tilla', 'osmano', 'quinto'] : ['tilla', 'osmano']; C.W.followers(); };
const P = o => palco({ buio: 1, ...o, prima: C => { for (const e of C.W.ents) if (e.fol) e.hidden = true; o.prima?.(C); } });
const aperta = C => { const p = C.W.stage.prop('portaW'); if (p) p.k = 'portaW1'; };
Object.assign(PALCHI18, {
  bottega: P({ map: B, x: 8, y: 9.4, dir: 'right', cam: [9.6, 7.6], cast: [['osmano', 12, 8.4, 'left'], ['alviseW', 10.4, 9.8, 'left']] }),
  pane: P({ map: 'sognoAW', x: 14, y: 18.4, dir: 'right', cam: [15, 16.6], cast: [['osmano', 12.6, 19, 'right'], ['quinto', 17.6, 17.6, 'left']] }),
  scuola: P({ map: 'sognoBW', x: 14.6, y: 20.4, dir: 'up', cam: [15.6, 18.2], cast: [['osmano', 17, 20.6, 'left'], ['quinto', 13, 19, 'right']] }),
  filo: P({ map: 'sognoCW', x: 19.6, y: 26.4, dir: 'right', cam: [20.6, 24.6], cast: [['osmano', 21.8, 26.8, 'left'], ['quinto', 20.6, 25, 'down']] }),
  camera: P({ map: 'sognoDW', x: 14, y: 34, dir: 'up', cam: [14, 31.6], cast: [['osmano', 15.6, 34.8, 'up'], ['quinto', 13, 32, 'down']] }),
  paneF: P({ map: 'sognoAW', x: 22, y: 7.4, dir: 'up', cam: [22, 5.6], cast: [['osmano', 20, 7.8, 'up'], ['quinto', 24, 7.8, 'left']], prima: aperta }),
  scuolaF: P({ map: 'sognoBW', x: 11, y: 7.2, dir: 'up', cam: [11.6, 5.6], cast: [['osmano', 9.2, 7.6, 'up'], ['quinto', 13, 7.6, 'left']], prima: aperta }),
  filoF: P({ map: 'sognoCW', x: 20.8, y: 6.6, dir: 'right', cam: [20.8, 5], cast: [['osmano', 19, 7, 'right'], ['quinto', 22.6, 7.2, 'up'], ['bereniceW', 23.2, 5.8, 'left']], prima: aperta }),
  fondo: P({ map: 'sognoDW', env: 'sogno', x: 14, y: 8, dir: 'up', cam: [14, 6.2], cast: [['osmano', 12.4, 8.4, 'up'], ['quinto', 15.6, 7.8, 'up'], ['leteW', 14, 5.8, 'down']], prima: aperta }),
  stanza: P({ map: 'stanzaW', x: 7, y: 9.4, dir: 'up', cam: [7.4, 7.4], cast: [['quinto', 8.8, 9, 'left'], ['osmano', 5.2, 9.8, 'up']] }),
  sveglio: P({ map: B, env: 'alba', x: 7.4, y: 8.6, dir: 'right', cam: [9.2, 7], cast: [['osmano', 12, 8.4, 'left'], ['alviseW', 9.4, 8.2, 'down']] }),
  sveglioS: P({ map: B, env: 'alba', x: 7.4, y: 8.6, dir: 'right', cam: [9.2, 7], cast: [['osmano', 12, 8.4, 'left'], ['severaW', 9.4, 8.2, 'down']] }),
  sveglioB: P({ map: B, env: 'alba', x: 7.4, y: 8.6, dir: 'right', cam: [9.2, 7], cast: [['osmano', 12, 8.4, 'left'], ['bereniceW', 9.4, 8.2, 'down'], ['ninoW', 10.8, 9, 'left']] }),
  lete: P({ map: B, x: 7, y: 9, dir: 'right', cam: [9, 7.4], cast: [['osmano', 12.4, 8.6, 'left'], ['leteW', 9.8, 8.4, 'left']] }),
  notte: P({ map: 'viaW', x: 20, y: 14.4, dir: 'right', cam: [21, 12.8], cast: [['osmano', 18.6, 15, 'right'], ['quinto', 22.6, 13.4, 'left', { a: .45 }]], prima: C => { for (const x of [16, 19, 24.6, 27]) C.prop('stellaW', x, 11.4, { nofoot: 1 }); } }),
  archivio: P({ map: 'archivioW', x: 12, y: 12.4, dir: 'up', cam: [12, 9.6], cast: [['osmano', 10.4, 13, 'up'], ['leteW', 12, 8.4, 'down']] }),
  mattina: P({ map: 'viaW', env: 'alba', x: 29, y: 15.4, dir: 'right', cam: [30.4, 15], cast: [['osmano', 28, 16.4, 'right'], ['leteW', 31, 16.7, 'left', { solid: 0 }]] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo, sogno) => async C => {
  let tema = null; const X = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); await C.fade(0, 300); return r; } });
  C.scene(); muto = true; try { await run(X); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); squadra(C, sogno); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const entra = async (C, ...a) => { await C.fade(1, 260); C.sfx('door'); C.goto(...a); C.save(); await C.fade(0, 300); };
const premia = n => { for (const u of gainXp(n, S.roster.tilla.lv)) ui.toast(`${CHARS[u.id].name} sale al livello <b>${u.to}</b>`); };
const INIZIO = { pane: ['sognoAW', 15, 18.4, 'up'], scuola: ['sognoBW', 15.5, 19.4, 'up'], filo: ['sognoCW', 20.5, 25.6, 'up'], camera: ['sognoDW', 14, 33.6, 'up'] }, CASA = [B, 9, 9.6, 'up'];
const torna = async C => { C.scene(); await C.fade(1, 600); squadra(C, false); C.goto(...(lavoro() === 'camera' ? ['viaW', 37, 12.4, 'down'] : CASA)); C.save(); await C.fade(0, 600); };

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const arriva = k => async C => { C.scene(); await R.cliente[k](C); C.save(); };
const GENTE = {
  bottegaW(N) {
    if (lavoro() === 'pane') N('alviseW', 6.4, 8, 'right', turns('wAlv', `alviseW n| Ho portato del pane. Non c'è bisogno di essere gentili.`, `alviseW t| Due tazze. Tutte le domeniche. Ne lavo due.`));
    if (R.reso('pane') && !R.reso('scuola')) N('severaW', 6.4, 8, 'right', lavoro() === 'scuola' ? turns('wSev', `severaW n| Procedete. Sono pronta. Ho i pugni chiusi, ma è la mia posizione di riposo.`, `severaW n| Che cosa significa «si provano»? Si provano a fare che cosa?`) : arriva('scuola'));
    if (R.reso('scuola') && !R.reso('filo')) { N('ninoW', 6, 8.6, 'right', lavoro() === 'filo' ? turns('wNin', `ninoW n| Da piccolo mi portava sulle spalle, sul muretto. Non ho mai avuto paura.`, `ninoW t| Ride ancora. Solo che prima rideva *di* qualcosa.`) : arriva('filo')); N('bereniceW', 7.4, 7.6, 'right', lavoro() === 'filo' ? turns('wBer', `bereniceW f| Che cuscino magnifico. Sembra di stare in alto.`, `bereniceW n| Nero o nero? Li ho in tutti e due i colori.`) : arriva('filo')); }
  },
  viaW(N) {
    N('lampW', 25.4, 14, 'down', F('sera') ? turns('wLamS', `lampW t| Ho acceso i lampioni e non mi ricordo perché. Non è una battuta.`, `lampW n| Che bella luce, quei lumini. Viene voglia di... di... buonanotte.`) : R.reso('filo') ? turns('wLam2', `lampW n| La signora degli ombrelli stamattina ha salutato il muretto.`) : turns('wLam', `lampW n| La Casa Lete? Ci sono andato una volta. Dicono. Io non me lo ricordo, quindi avrà funzionato.`, `lampW n| Accendo quaranta lampioni. Uno lo accendo sempre due volte. Non so che cos'ha di speciale.`, `lampW f| Osmano canta e io sbadiglio a tre isolati.`));
    if (R.reso('pane') && !F('sera')) N('alviseW', 6.8, 13, 'down', async C => { if (!F('wPane')) { set('wPane'); await D(C, R.reso('pane') === 2 ? `alviseW f| Assaggiate! È troppo salato! È *giusto*!` : `alviseW n| Oggi l'ho salato. Mi tremava la mano, ma l'ho salato.`); C.give('pozione', R.reso('pane') === 2 ? 3 : 2); return C.save(); } return turns('wAlvF', `alviseW n| La domenica apparecchio ancora per due. Adesso so perché. È diverso.`)(C); });
    if (R.reso('scuola') && !F('sera')) N('severaW', 33, 14.4, 'left', R.reso('scuola') === 2 ? turns('wSevF', `severaW n| Lalla vende uova. Ha detto: «Ci hai messo un po'.» Poi mi ha dato sei uova.`, `severaW n| Oggi in aula ho detto «non lo so». Il cancelliere ha dovuto sedersi.`) : turns('wSevG', `severaW n| Quattrocentododici sentenze. Sono alla settanta. Una l'ho già corretta.`));
  },
};
const TOCCA = { pane: [['tazzeW', 'Guarda', 'tazze'], ['saccoW', 'Leggi', 'sacco'], ['scarpeW', 'Leggi', 'scarpe'], ['discoW', 'Ascolta', 'disco']], scuola: [['bancoW', 'Guarda', 'banco'], ['fogliettoW', 'Leggi', 'foglietto'], ['registroW', 'Leggi', 'registro'], ['cattedraW', 'Apri il cassetto', 'cartolina']], filo: [['ombrelloW', 'Guarda', 'ombrello'], ['manifestoW', 'Leggi', 'manifesto'], ['fazzolettoW', 'Guarda', 'fazzoletto'], ['sogliaW', 'Guarda', 'soglia']], camera: [['disegnoW', 'Guarda', 'disegno'], ['bicchiereW', 'Guarda', 'bicchiere'], ['castelloW', 'Ascolta', 'coperta'], ['lumeW', 'Guarda', 'lume']] };
const veste = k => (st, act) => {
  if (muto) return; for (const [id, l, t] of TOCCA[k]) act(st.prop(id), l, async C => { C.scene(); await R.guarda[k][t](C); C.save(); });
  const via = async C => { C.scene(); await R.cacciati(C); return torna(C); };
  act(st.prop('svegliaW'), 'Tocca', async C => { await R.sveglia(C); if (R.sonno() <= 0) return via(C); });
  act(st.prop('portaW'), 'Apri', async C => {
    C.scene(); const ok = await R.apri(C, k); if (R.sonno() <= 0) return via(C); C.save(); if (!ok) return; const n = 4 - R.quante(k);
    if (await C.choose(n ? `La serratura ha ceduto. In questo sogno ${n === 1 ? 'c\'è ancora una traccia' : `ci sono ancora ${n} tracce`} da trovare. Entrare lo stesso?` : 'La serratura ha ceduto. Entrare?', ['Sì', 'Non ancora'])) return;
    return scena(async X => { await X.fade(1, 400); healAll(); await (k === 'camera' ? R.finale : R.ricordo[k])(X); if (S.flags.finita) return; premia(100); healAll(); }, CASA)(C);
  });
  act(st.prop('cuscinoW'), 'Cuscino', async C => {
    const r = await C.choose(`Un cuscino, l'unica cosa vera qui dentro. Sonno: ${R.sonno()} su ${R.SONNO}`, ['Riposare: Osmano canta', 'Svegliarsi', 'Restare']);
    if (r === 0) { healAll(); R.dormi(); C.sfx('heal'); await D(C, `osmano c| *Ninna nanna, ninna oh...*\n| Da qualche parte, fuori, qualcuno si gira dall'altra parte e russa contento.`); return C.save(); } if (r === 1) return torna(C);
  });
};
const VESTE = {
  bottegaW(st, act) {
    if (muto) return;
    act(st.prop('lettoW'), 'Letto di prova', async C => {
      const k = lavoro(); if (F('sera')) return D(C, `osmano n| Dopo. Prima la Casa Lete.`); if (!k || !['pane', 'scuola', 'filo'].includes(k)) return D(C, R.reso('pane') ? `osmano n| C'è una persona che aspetta. Prima si ascolta, poi si canta.` : `| Il letto di prova. Il più comodo di Lungosonno.`);
      if (await C.choose(`${SOGNI[k].t}. Entrare nel sogno?`, ['Sì', 'Non ancora'])) return; healAll(); R.dormi();
      if (!F('entr_' + k)) return scena(async X => { await X.fade(1, 700); await R.entrata(X, k); set('entr_' + k); C.obj(`Trova le tracce, poi apri la porta del sogno`); }, INIZIO[k], true)(C);
      C.scene(); await C.fade(1, 700); squadra(C, true); C.goto(...INIZIO[k]); C.save(); await C.fade(0, 700);
    });
    act(st.prop('pilaW'), 'Guarda', turns('wPil', `| Molle, lana, crine, piuma. Osmano li conosce per nome.\nosmano n| Quello in fondo è Gertrude. Non è in vendita.`, `osmano n| Il segreto di un buon materasso è che non te ne accorgi. Come un buon padre.\ntilla n| O un buon ladro.`));
  },
  sognoAW: veste('pane'), sognoBW: veste('scuola'), sognoCW: veste('filo'), sognoDW: veste('camera'),
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
STORY.shop = async (act, C) => {
  if (!qui()) return una.shop(act, C); if (act === B) return entra(C, B, 9, 10.6, 'up'); if (act !== 'archivioW') return;
  if (!F('sera')) return D(C, `| Casa Lete. Tende bianche, targa bianca, campanello che non suona. «Si riceve chi soffre. Si congeda chi non ricorda.»\ntilla n| Non ancora.`);
  if (F('entr_camera')) { if (await C.choose('Il corridoio aspetta, dietro le tende bianche. Rientrare?', ['Sì', 'Non ancora'])) return; C.scene(); healAll(); R.dormi(); await C.fade(1, 600); squadra(C, true); C.goto(...INIZIO.camera); C.save(); return C.fade(0, 600); }
  if (await C.choose('Dietro le tende bianche c\'è luce. Entrare?', ['Sì', 'Non ancora'])) return; return scena(async X => { await X.fade(1, 500); healAll(); await R.archivio(X); set('entr_camera'); }, INIZIO.camera, true)(C);
};
Object.assign(CARTELLI, { viaW: [`| «Forno, a ovest. Materassi, qui. Ombrelli, più avanti. Casa Lete, in fondo a est: non ci si può sbagliare, anche volendo.»`] });
Object.assign(OSSERVA, {
  viaW: { panca: [`| Una panchina che guarda la Casa Lete. Ci si siede chi ci sta pensando.`], pilaW: [`| «OFFERTA. Chi dorme non piglia pesci, ma dorme.»`], ombrelloW: [`| Un ombrello rosso dimenticato fuori. Berenice lo sposta tutte le mattine. Non lo butta.`] },
  bottegaW: { libreria: [`| «Mille e una ninna nanna.» Ne ha cantate novecento. Le altre fanno svegliare.`], scrivania: [`| Il registro delle vendite. Materassi: quattro. Provati: duecentosei.`] },
  sognoAW: { fornace: [`| Il forno è acceso. Dentro, una pagnotta grande come una carrozza lievita piano.`] },
  sognoBW: { matitaW: [`| Una matita alta come un lampione. In cima c'è il segno dei denti.`], libreria: [`| Tutti i libri hanno lo stesso titolo: «Quello che dovevi studiare».`] },
  sognoDW: { lettoW: [`| Un lettino. Le lenzuola sono tirate su da qualcuno che le sapeva tirare su bene.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.ricordi = async W => { for (const k of ['tilla', 'osmano']) addMember(k, 3); healAll(); W.enter(B, 9, 9, 'up', true); return W.run(scena(R.inizio, CASA)); };
