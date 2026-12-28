// La banda dei fantasmi: dove e quando succedono le scene di story17.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll, gainXp } from '../state.js';
import { ui } from '../ui.js';
import { CHARS } from './chars.js';
import { STORY, D, F, turns } from './story.js';
import './scene16.js';
import { palco } from './scene3.js';
import './looks17.js';
import './chars17.js';
import '../coreo17.js';
import './maps17.js';
import * as R from './story17.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
const { PALCHI17, NOMI17, CASI } = R;
Object.assign(STORY.names, NOMI17);
const qui = () => S.storia === 'fantasmi', caso = k => S.flags.caso === k;

let muto = false; // durante una scena gli abitanti li sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const P = o => palco({ buio: 1, ...o, prima: C => { nascondi(C.W); o.prima?.(C); } });
const U = 'ufficioR', K = 'casaR', A = 'soffittaR', Z = 'cimiteroR', SED = { pose: 'sit' };
Object.assign(PALCHI17, {
  ufficio: P({ map: U, x: 8.6, y: 7, dir: 'right', cam: [9.4, 6.4], cast: [['nilde', 10.8, 7.4, 'left'], ['pellegrino', 12, 6.8, 'left']] }),
  piano: P({ map: K, x: 7.2, y: 8.2, dir: 'up', cam: [9, 7], cast: [['fulvioR', 9, 6.7, 'up'], ['nilde', 6.6, 7, 'left'], ['pellegrino', 10.8, 8.4, 'up'], ['musettaR', 11.8, 7.2, 'left']] }),
  soffitta: P({ map: A, x: 12.6, y: 7.4, dir: 'right', cam: [14, 6.6], cast: [['giannettoR', 16.8, 5.9, 'left'], ['nilde', 11.1, 6.3, 'right'], ['pellegrino', 11.2, 8.6, 'right'], ['bombardaR', 14, 9, 'up']] }),
  alma: P({ map: Z, x: 27.8, y: 10.2, dir: 'right', cam: [28.6, 9.6], cast: [['almaR', 29.9, 9.6, 'left'], ['pellegrino', 26.2, 9.8, 'right']] }),
  pietra: P({ map: Z, env: 'alba', x: 8.4, y: 7, dir: 'left', cam: [7, 6.6], cast: [['nilde', 5.6, 6.8, 'up', SED], ['pellegrino', 9.4, 6.4, 'left']] }),
  sfratto: P({ map: U, x: 8.4, y: 7.4, dir: 'right', cam: [9.6, 6.6], cast: [['nilde', 9.2, 6.4, 'right'], ['pellegrino', 7, 8.2, 'right'], ['stralciR', 12, 7.2, 'left']] }),
  cantina: P({ map: 'cantinaR', x: 8.2, y: 9.8, dir: 'right', cam: [10.4, 9.4], cast: [['nilde', 7.2, 8.4, 'right'], ['pellegrino', 6.9, 10.8, 'right']], prima: C => C.spawn('contoR', 11.6, 10, 'left', { cre: 'contoR', id: 'conto', solid: 0 }) }),
  congedo: P({ map: U, env: 'cella', x: 11.6, y: 7.6, dir: 'up', cam: [12, 6.4], cast: [['nilde', 12.4, 6.9, 'right'], ['pellegrino', 13.7, 5.8, 'left']] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const X = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(X); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const entra = async (C, ...a) => { await C.fade(1, 260); C.sfx('door'); C.goto(...a); C.save(); await C.fade(0, 300); };
const premia = n => { for (const u of gainXp(n, S.roster.ademaro.lv)) ui.toast(`${CHARS[u.id].name} sale al livello <b>${u.to}</b>`); };
// La scena di un caso: prima si ascolta il cliente, e chi non ha tutti gli indizi viene avvisato
const affronta = (k, visto, chi, run, dopo) => async C => {
  if (R.chiuso(k)) return D(C, `| Silenzio. Quello buono.`); if (!caso(k)) return; if (!F(visto)) return D(C, `| Prima è meglio parlare con ${chi}.`);
  const n = Object.keys(CASI[k].indizi).filter(i => !R.indizio(i)).length; if (await C.choose(n ? 'C\'è ancora qualcosa da guardare, qui intorno. Aspettare lo stesso la mezzanotte?' : 'Aspettare la mezzanotte?', ['Sì', 'Non ancora'])) return;
  return scena(async X => { await X.fade(1, 400); healAll(); await run(X); premia(90); healAll(); }, dopo)(C);
};

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const cliente = (visto, fai, dopo) => async C => { if (F(visto)) return dopo(C); C.scene(); await fai(C); C.save(); };
const GENTE = {
  casaR(N) { N('musettaR', 12.4, 8.2, 'left', cliente('musetta', R.musetta, C => R.chiuso('piano') ? turns('rMusF', `musettaR n| Che silenzio. Non riesco a dormire.`, `musettaR f| Ho comprato uno spartito. Se nessuno suona, suono io. Tanto i vicini sono abituati.`)(C) : turns('rMus', `musettaR n| La locandina era già appesa quando ho preso la casa. Porta sfortuna toglierla.`, `musettaR a| Plin plin plin! E poi ZITTO!`)(C))); },
  soffittaR(N) {
    N('bombardaR', 8, 8.6, 'right', cliente('bombarda', R.bombarda, C => R.chiuso('soffitta') ? turns('rBomF', `bombardaR n| Ho riaperto il baule. Una lettera al giorno. Rispondo a tutte.`, `bombardaR d| Il formaggio, d'ora in poi, si mangia a TAVOLA. È un ordine. ...Vale anche per me.`)(C) : turns('rBom', `bombardaR n| Il baule non si tocca. È roba di guerra. Roba vecchia. Roba mia.`, `bombardaR a| Ha anche piegato la COPERTA! Ma che razza di spettro è?`)(C)));
    if (R.favore('soffitta')) N('giannettoR', 10.6, 8.4, 'left', turns('rGia', `giannettoR f| Ho un letto. Con le lenzuola. Le ho usate da lenzuola!`, `giannettoR n| Quel signore col cappello ha gli occhiali storti. Glielo dice lei? Io mi vergogno.\npellegrino s| ...Il bambino mi vede?\nademaro n| I bambini vedono tutto, signore.`));
  },
  cimiteroR(N) { N('custodeR', 26.4, 20.8, 'right', cliente('custode', R.custode, turns('rCus', `custodeR n| I vivi fanno domande. I morti, al massimo, un'osservazione.`, `custodeR n| Quel signore col cappello... No, niente. Non sta a me.`))); },
};
const indizi = (act, st, L) => { for (const [p, l, k] of L) act(st.prop(p), l, async C => { C.scene(); await R.guarda[k](C); C.save(); }); };
const VESTE = {
  ufficioR(st, act) {
    if (muto) return;
    act(st.prop('bachecaR'), 'Leggi i casi', async C => {
      if (F('ercole')) return D(C, `| La bacheca è vuota. Il filo rosso va da un chiodo all'altro e finisce sulla scrivania.`); if (S.flags.caso) return D(C, `nilde n| Un caso alla volta! Adesso: ${CASI[S.flags.caso].t}.`);
      const L = R.aperti(), r = await C.choose('I casi aperti della ditta Requie', [...L.map(k => `${CASI[k].t}: ${CASI[k].paga} corone`), 'Nessuno, per ora']); if (!L[r]) return;
      await D(C, `| ${CASI[L[r]].chi}: «${CASI[L[r]].d}»`); C.scene(); await R.bacheca(C, L[r]); C.save();
    });
    act(st.prop('scrivaniaR'), 'Guarda', async C => { if (!F('ercole')) return D(C, `| Il registro della ditta. Calligrafia piccola, precisa. L'ultima riga è di stamattina.\nnilde n| Bravo Ademaro. Scrivi proprio bene.\nademaro s| Signorina, io...\npellegrino f| Grazie.`); if (await C.choose('C\'è una luce accesa, in ufficio. Avvicinarsi alla scrivania?', ['Sì', 'Non ancora'])) return; return scena(R.finale)(C); });
    act(st.prop('teR'), 'Guarda', turns('rTe', `| Tre tazze. Due vuote. La terza è piena, fredda, con il cucchiaino dritto.\npellegrino n| Dopo, dopo. Prima finisco la colonna.`, `nilde n| Ne preparo sempre una in più. Non so. Abitudine.`));
    act(st.prop('sediaR'), 'Guarda', turns('rSed', `nilde a| Non ti ci sedere! ...Scusa. È che quella non si usa.\npellegrino n| Molto gentile.`));
  },
  casaR(st, act) { if (muto) return; indizi(act, st, [['locandinaR', 'Leggi', 'locandina'], ['spartitoR', 'Guarda', 'spartito']]); act(st.prop('pianoR'), 'Aspetta', affronta('piano', 'musetta', 'la signora Musetta', R.pianista, [K, 9, 9.6, 'down'])); },
  soffittaR(st, act) { if (muto) return; if (!R.chiuso('soffitta')) indizi(act, st, [['bricioleR', 'Guarda', 'briciole'], ['copertaR', 'Tocca', 'coperta']]); act(st.prop('bauleR'), 'Guarda dietro', affronta('soffitta', 'bombarda', 'il colonnello', R.soffitta, [A, 10.5, 9.6, 'down'])); },
  cimiteroR(st, act) {
    if (muto) return; indizi(act, st, [['registroR', 'Leggi', 'registro'], ['fioriR', 'Guarda', 'fiori']]); act(st.prop('almaR'), 'Ascolta', affronta('nome', 'custode', 'il custode', R.alma, [Z, 17.5, 21, 'down']));
    act(st.prop('ercoleR'), 'Leggi', C => D(C, F('ercole') ? `| «Fondatore e contabile. I conti, un'altra volta.» I garofani sono freschi.` : `| Una lapide piccola, con dei garofani secchi. Il nome è coperto dalle foglie.\npellegrino n| Andiamo, ragazzo. Qui fa freddo. Io non lo sento, ma lo vedo dal suo fiato.`));
  },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => !qui() ? una.exit?.(m, to) : to === Z && !caso('nome') && !R.chiuso('nome') ? C => D(C, `| Il cancello del cimitero è chiuso. Senza un incarico non si entra: è una questione di educazione.`) : null;
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
STORY.shop = async (act, C) => {
  if (!qui()) return una.shop(act, C); if (act === U) return entra(C, U, 8, 9.6, 'up');
  const k = { casaR: 'piano', soffittaR: 'soffitta' }[act]; if (!k) return; if (!caso(k) && !R.chiuso(k)) return D(C, `| ${act === K ? 'Casa Musetta. Dietro la porta, qualcuno suona. Si ferma.' : 'Casa Bombarda. «NON BUSSARE. SPARO.»'} Meglio tornarci con un incarico: i casi sono sulla bacheca dell'ufficio.`);
  return act === K ? entra(C, K, 9, 10.6, 'up') : entra(C, A, 10, 10.6, 'up');
};
Object.assign(CARTELLI, { viaR: [`| «Ditta Requie, al centro. Casa Musetta, a est. Casa Bombarda, a ovest. Cimitero, a nord: senza fretta.»`] });
Object.assign(OSSERVA, {
  viaR: { panca: [`| Una panchina. Su un lato è consumata, come se qualcuno ci si sedesse tutte le sere. Ademaro la saluta.`], manifesto: [`| «PERCEPIAMO!» C'è il ritratto di Nilde che indica un punto. Il punto è fuori dal manifesto.`] },
  ufficioR: { libreria: [`| Fatture, fatture, un album di famiglia, fatture.`], stufa: [`| La stufa è spenta. Il carbone è alla voce «sogni».`] },
  casaR: { libreria: [`| Romanzi d'amore, tutti senza l'ultimo capitolo. Non è colpa del fantasma: li ha comprati così.`] },
  soffittaR: { cassa: [`| Medaglie, bottoni, una scarpa. Il colonnello non butta via niente.`], stendardoB: [`| Lo stendardo di un reggimento che non c'è più.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.fantasmi = async W => { for (const k of ['ademaro', 'nilde', 'pellegrino']) addMember(k, 3); healAll(); W.enter(U, 8.6, 8, 'up', true); return W.run(scena(R.inizio, [U, 8, 8, 'up'])); };
