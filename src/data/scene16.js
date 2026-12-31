// Il mostro di Nives: dove e quando succedono le scene di story16.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll, gainXp } from '../state.js';
import { ui } from '../ui.js';
import { CHARS } from './chars.js';
import { STORY, D, F, set, turns, talk } from './story.js';
import './scene15.js';
import { palco } from './scene3.js';
import './looks16.js';
import './chars16.js';
import '../coreo16.js';
import './maps16.js';
import * as R from './story16.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
const { PALCHI16, NOMI16 } = R;
Object.assign(STORY.names, NOMI16);
const qui = () => S.storia === 'mostro';

let muto = false; // durante una scena gli abitanti li sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const P = o => palco({ buio: 1, ...o, prima: C => { nascondi(C.W); o.prima?.(C); } });
const cervo = (x, y, dir = 'left', cre = 'cervoY') => C => C.spawn(cre, x, y, dir, { cre, id: 'bartolomeo', solid: 0 });
const V = 'valleY', G = 'scuolaY';
Object.assign(PALCHI16, {
  arrivo: P({ map: V, x: 20, y: 21.6, dir: 'up', cam: [20, 19.4], cast: [['ottoneY', 20.4, 19.2, 'down'], ['ivo', 17, 19.4, 'right'], ['zenoY', 23.2, 21.4, 'left', { pose: 'sit' }]] }),
  notte: P({ map: V, env: 'notte', x: 17, y: 13, dir: 'down', cam: [19.8, 15], cast: [['ivo', 17.4, 18.4, 'right'], ['cencia', 21.4, 12.6, 'down'], ['sildaY', 19, 12.2, 'down', { pose: 'sit' }]], prima: cervo(22.4, 17.6) }),
  lupai: P({ map: V, env: 'alba', x: 18.4, y: 19.6, dir: 'right', cam: [20, 18.6], cast: [['ivo', 17, 20.6, 'right'], ['cencia', 17.2, 18.8, 'right'], ['ottoneY', 20.4, 18.4, 'down'], ['roccoY', 22, 19.6, 'left'], ['lupaioY', 22.8, 21, 'left'], ['lupaioY', 22.9, 18.2, 'left', { id: 'l2' }]] }),
  tana: P({ map: 'tanaY', x: 9.4, y: 11, dir: 'right', cam: [11, 9.6], cast: [['cencia', 10.4, 9.6, 'right'], ['ivo', 8.2, 12, 'right']], prima: cervo(13.8, 10.4) }),
  cura: P({ map: 'tanaY', x: 11.6, y: 10.6, dir: 'right', cam: [12, 9.6], cast: [['cencia', 13.4, 12.1, 'up'], ['ivo', 9.8, 9.2, 'left']], prima: cervo(13.8, 10.6) }),
  piazza: P({ map: V, env: 'festa', x: 19.4, y: 19.8, dir: 'right', cam: [20, 18.4], cast: [['ivo', 17.4, 20.8, 'right'], ['cencia', 17.6, 19, 'right'], ['ottoneY', 21.4, 19.6, 'left'], ['roccoY', 23, 18.4, 'left'], ['lupaioY', 23.2, 20.4, 'left'], ['lupaioY', 23, 22, 'left', { id: 'l2' }], ['sildaY', 17.2, 16.8, 'right'], ['zenoY', 19.4, 22.4, 'up'], ['meoY', 17, 14.6, 'down']] }),
  fine: P({ map: V, env: 'mattina', x: 20, y: 24.6, dir: 'down', cam: [19.6, 25], cast: [['sergente', 19, 26.6, 'up'], ['ivo', 19.8, 22.2, 'down'], ['cencia', 18.2, 22.8, 'down'], ['ottoneY', 22, 24, 'left'], ['bettaY', 21.6, 22.6, 'down'], ['meoY', 22.8, 25, 'left'], ['sildaY', 18.6, 25.4, 'right']], prima: C => C.swap('fontanaY', 'fontanaR') }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (typeof dopo === 'function') dopo = dopo(); if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const entra = async (C, ...a) => { await C.fade(1, 260); C.sfx('door'); C.goto(...a); C.save(); await C.fade(0, 300); };
const premia = n => { for (const u of gainXp(n, S.roster.nivesG.lv)) ui.toast(`${CHARS[u.id].name} sale al livello <b>${u.to}</b>`); };
const pronta = () => R.note() >= R.SERVONO && R.nota('gengive');

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
// La prima volta dà l'appunto; poi restano le chiacchiere
const prima = (k, fai, dopo) => async C => { if (R.nota(k)) return dopo(C); C.scene(); await fai(C); C.save(); if (pronta() && !F('giornoY') && !F('dettoLav')) { set('dettoLav'); C.obj('Hai abbastanza appunti: rileggili alla lavagna della scuola'); } };
const S1 = { pose: 'sit' };
const GENTE = {
  valleY(N) {
    if (F('guariti')) {
      N('zenoY', 23.6, 22.4, 'left', turns('yZen2', `zenoY n| Adesso bevono tutti l'acqua del ruscello. Mi sento solo.`, `zenoY n| Il bicchiere dell'altra sera era acqua. Non dirlo a nessuno.`), S1);
      N('ottoneY', 13, 18.6, 'down', turns('yOtt2', `ottoneY t| Non mi parla nessuno. Hanno ragione. Meo mi parla, ma lui ha sei anni.\nnivesG n| Che cosa le dice?\nottoneY t| «Papà, l'acqua la porto io.»`));
      N('sildaY', 17.6, 13, 'down', turns('ySil2', `sildaY n| Mia madre dice che dorme lì perché il letto è più duro. Ieri ha sgridato Nunzio per il pane. Sta benissimo.`));
      N('nunzioY', 9.6, 20.6, 'right', turns('yNun2', `nunzioY f| Guardi. Ferme. Tutte e due.\n| Le mani di Nunzio sono bianche di farina, e non ballano più. Il pane, sulla tavola, è dritto.`));
      N('meoY', 19.4, 20.4, 'up', turns('yMeo2', `meoY n| La fontana rotta è più bella. Ci si può entrare.`));
      return N('sergente', 19.4, 27.6, 'up', async C => await C.choose('Il sergente ha portato il carro per riportarti al forte. Hai salutato tutti?', ['Sì, andiamo', 'Un momento']) === 0 ? scena(R.fine)(C) : undefined);
    }
    N('zenoY', 23.6, 22.4, 'left', prima('vino', R.zeno, turns('yZen', `zenoY n| Il vino è uva che ha avuto pazienza.`, `zenoY n| Sono caduto nella fontana, il giorno della banda. Ho tenuto la bocca chiusa. Mi ha salvato la vita, a quanto pare.`)), S1);
    if (!S.roster.cencia) N('cencia', 24.6, 26.6, 'down', prima('capre', R.capre, turns('yCen', `cencia n| La bianca ha mangiato la ricevuta. Era importante?\nnivesG t| ...Un po'.`, `cencia n| Undici capre. Se ne conti dodici, una è Zeno.`)));
    if (!S.roster.ivo) N('ivo', 16.4, 21.4, 'right', turns('yIvo', `ivo g| Il ventitreesimo aveva tre teste!\nnivesG n| E quale hai tagliato?\nivo s| ...Quella in mezzo?`, `ivo n| Il mantello serve a farsi vedere. Così il mostro viene da me e non dagli altri.\nnivesG n| È la prima cosa sensata che dici.`));
    if (!F('giornoY')) N('ottoneY', 13, 18.6, 'right', turns('yOtt', `ottoneY n| La vede, la fontana? Prima si andava al ruscello con i secchi. Mia moglie ci ha lasciato la schiena. Lei diceva sempre: un giorno, l'acqua in piazza.`, `ottoneY t| Mi scusi. Devo portare da bere a mio figlio.\nnivesG n| La fontana è di là.\nottoneY s| ...Sì. Certo.`));
    else if (!F('curato')) N('ottoneY', 13, 18.6, 'left', talk(`ottoneY t| Non salga lassù. Per favore. Non è... non è sicuro.`));
  },
  scuolaY(N) {
    if (F('guariti')) return N('bettaY', 3.4, 7.8, 'down', turns('yBet2', `bettaY n| Undici letti pieni, e adesso uno. Il mio. Ci sto comoda.\nnivesG n| Lei è guarita da tre giorni.\nbettaY f| Appunto. È la prima volta che mi riposo in un letto dove non devo far nascere nessuno.`, `bettaY n| Il polso?\nnivesG n| Indice e medio.\nbettaY f| Va'.`));
    N('bettaY', 3.4, 7.8, 'down', async C => F('bettaVista') ? turns('yBet', `bettaY n| Quando dici una cosa brutta a un malato, siediti. Dall'alto sembra una condanna.`, `bettaY n| Hai le mani fredde. Scaldale, prima. Non costa niente e lo fanno in pochi.`)(C) : prima('gengive', R.betta, talk(''))(C));
    N('meoY', 7, 7.8, 'down', prima('meo', R.meo, turns('yMeo', `meoY n| Io da grande faccio il mostro.`, `meoY n| Il mostro non mi fa paura. Una volta mi ha guardato dalla finestra. Aveva gli occhi come quando Papà è triste.`)));
    N('nunzioY', 14.6, 7.8, 'down', turns('yNun', `nunzioY t| Ho impastato con le mani che ballavano. È venuto un pane mosso.`, `nunzioY n| Il mostro l'ho visto. Mi è passato vicino e non mi ha fatto niente. Mi sono quasi offeso.`)); N('sildaY', 18, 7.8, 'down', turns('ySil', `sildaY t| Betta è mia madre. Fa finta di stare bene. Per favore, faccia finta di crederle, ma non le creda.`, `sildaY n| Prendo l'acqua per tutti, alla fontana. Tre volte al giorno. Almeno sono utile.\n@emote nivesG …`));
  },
};
const VESTE = {
  valleY(st) { if (F('guariti')) st.swap('fontanaY', 'fontanaR'); },
  scuolaY(st, act) {
    if (muto) return; act(st.prop('lavagnaY'), 'Scrivi', async C => {
      if (F('guariti')) return D(C, `| «ACQUA» è ancora lì, sottolineato due volte. Sotto qualcuno ha scritto: «7 × 8 = 56». Era Meo.`);
      if (F('curato')) return scena(R.diagnosi, () => F('guariti') ? [V, 20, 22, 'down'] : [G, 10.4, 6, 'up'])(C);
      if (F('giornoY')) return D(C, `| «7 × 8 =». Qualcuno ha risposto «dipende».`);
      if (!pronta()) return D(C, `| ${R.note() ? `Appunti: ${R.note()}. ${R.nota('gengive') ? 'Ne servono almeno tre.' : 'Manca la cosa più importante: visitare Betta.'}` : 'Una lavagna vuota. Prima bisogna avere qualcosa da scriverci.'}`);
      if (await C.choose('Fuori fa buio. Fermarsi qui per la notte?', ['Sì', 'Non ancora'])) return; return scena(async Z => { healAll(); await Z.fade(1, 400); await R.notte(Z); premia(60); healAll(); }, [V, 28.4, 17, 'up'])(C);
    });
  },
  boscoY(st, act) { if (!muto) act(st.prop('presaY'), 'Guarda il tubo', async C => R.nota('erba') ? D(C, `| L'acqua gocciola. Fa un rumore allegro. È questo il brutto.`) : (C.scene(), await R.presa(C), C.save())); },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => !qui() ? una.env?.(m) : m === V && F('guariti') ? 'mattina' : m === V && F('curato') ? 'tramonto' : null; STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => !qui() ? una.exit?.(m, to) : to === 'tanaY' ? (F('curato') ? C => D(C, `| Dorme. Per la prima volta da settimane. Meglio lasciarlo in pace.`) : scena(async Z => { await R.tana(Z); premia(90); healAll(); }, ['boscoY', 42.4, 7.6, 'left'])) : null;
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
STORY.shop = async (act, C) => { if (!qui()) return una.shop(act, C); if (act === G) return entra(C, G, 10, 11.6, 'up'); };
Object.assign(CARTELLI, { valleY: [`| «Fontana nuova, dono del Comune. Bevete!» Sotto, a carboncino: «No grazie. Z.»`], boscoY: [`| «Attenti al mostro.» Il disegno ha tre teste. Il disegno l'ha fatto Ivo.`] });
Object.assign(OSSERVA, {
  valleY: { fontana: [`| Piastrelle azzurre, una targa con un nome. L'acqua è limpida. Sul bordo c'è un'ammaccatura profonda, a forma di corno.`], carroG: [`| Il carro del forte. Il cavallo ti guarda come se sapesse che si doveva ripartire subito.`] },
  scuolaY: { libreria: [`| Abbecedari, un atlante, «Animali della montagna». La pagina del cervo è piena di ditate piccole.`], stufa: [`| La stufa è accesa. Qualcuno la carica prima dell'alba, e non dice chi è.`] },
  boscoY: { cespuglio: [`| Un cespuglio con le foglie grigie. Dalla parte del ruscello, invece, è verdissimo.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.mostro = async W => { addMember('nivesG', 3); healAll(); W.enter(V, 20, 22, 'up', true); return W.run(scena(R.arrivo, [V, 20, 22, 'up'])); };
