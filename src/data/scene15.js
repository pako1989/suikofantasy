// Il torneo delle lame spuntate: dove e quando succedono le scene di story15.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll, gainXp } from '../state.js';
import { ui } from '../ui.js';
import { CHARS } from './chars.js';
import { STORY, D, F, set, turns, talk } from './story.js';
import './scene14.js';
import { palco } from './scene3.js';
import './looks15.js';
import './chars15.js';
import '../coreo15.js';
import './maps15.js';
import * as R from './story15.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
const { PALCHI15, NOMI15 } = R;
Object.assign(STORY.names, NOMI15);
const qui = () => S.storia === 'torneo';

let muto = false; // durante una scena gli abitanti li sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const P = o => palco({ buio: 1, ...o, prima: C => { nascondi(C.W); o.prima?.(C); } });
const S1 = { pose: 'sit' }, PZ = 'piazzaJ', AR = 'arenaJ';
const DUE = [['osvaldo', 13.3, 15.4, 'right'], ['dodo', 13.7, 17.1, 'right']], FOLLA = [['bimbo', 14.2, 19.4, 'up'], ['donna', 16.2, 19.8, 'up'], ['contadino', 18.2, 19.4, 'up']];
Object.assign(PALCHI15, {
  banco: P({ map: PZ, x: 25.6, y: 14.6, dir: 'right', cam: [26, 13.6], cast: [['banditoreJ', 27.6, 12.2, 'down'], ['galeazzoJ', 23.2, 12.6, 'right'], ['tagliolaJ', 24, 16.4, 'up'], ['guardiaJ', 28.6, 16.2, 'left']] }),
  arena1: P({ map: AR, x: 14.2, y: 13.8, dir: 'right', cam: [16, 14], cast: [...DUE, ['tagliolaJ', 18, 13.4, 'left'], ['tagliolaJ', 18.8, 15, 'left', { id: 't2' }], ['tagliolaJ', 18, 16.6, 'left', { id: 't3' }], ['banditoreJ', 16, 11, 'down'], ...FOLLA] }),
  arena2: P({ map: AR, x: 14.2, y: 13.8, dir: 'right', cam: [16, 14], cast: [...DUE, ['gesuaJ', 18, 13.6, 'left', { look: 'mutaJ' }], ['mutaJ', 18.8, 15.2, 'left', { id: 'm2' }], ['mutaJ', 18.2, 16.8, 'left', { id: 'm3' }], ['banditoreJ', 16, 11, 'down'], ...FOLLA] }),
  arena3: P({ map: AR, x: 14.2, y: 13.8, dir: 'right', cam: [16, 14.6], cast: [...DUE, ['corteJ', 18, 13.4, 'left'], ['corteJ', 18.8, 15, 'left', { id: 'c2' }], ['corteJ', 18, 16.6, 'left', { id: 'c3' }], ['banditoreJ', 15.4, 11, 'down'], ['galeazzoJ', 17.6, 11, 'down'], ...FOLLA] }),
  arena4: P({ map: AR, x: 14.6, y: 14.4, dir: 'right', cam: [16, 13.8], cast: [['alaricoJ', 17.6, 14.4, 'left'], ['osvaldo', 13.6, 16.6, 'right'], ['dodo', 13.9, 18.2, 'right'], ['banditoreJ', 14, 11.2, 'down'], ['ippolitaJ', 16, 10.8, 'down'], ['galeazzoJ', 18.2, 11.2, 'down'], ['guardiaJ', 19, 12.6, 'left'], ['gesuaJ', 18.8, 17.6, 'left'], ...FOLLA] }),
  premio: P({ map: AR, x: 15.4, y: 13.6, dir: 'up', cam: [16, 13.4], cast: [['ippolitaJ', 16, 11, 'down'], ['osvaldo', 13.6, 14, 'up'], ['dodo', 13.4, 15.8, 'up'], ['alaricoJ', 17.6, 12.4, 'left'], ['nardoJ', 18.4, 14.6, 'left'], ['banditoreJ', 13.8, 11.4, 'down'], ['gesuaJ', 18.8, 16.4, 'left'], ['bimbo', 15.6, 17.4, 'up']] }),
  fuoco: P({ map: PZ, env: 'festa', x: 32, y: 29.6, dir: 'right', cam: [33.4, 28.8], cast: [['osvaldo', 35.4, 29.4, 'left', S1], ['dodo', 34.9, 27.7, 'down', S1]] }),
  armeria: P({ map: 'armeriaJ', x: 9, y: 7.4, cam: [10.4, 6.4], cast: [['osvaldo', 7.2, 8, 'up'], ['dodo', 11.6, 7.8, 'up']] }),
  padre: P({ map: 'sottoJ', x: 27.4, y: 15.6, dir: 'right', cam: [29, 15], cast: [['nardoJ', 31.4, 15.8, 'left'], ['dodo', 26.4, 17, 'right'], ['osvaldo', 26, 14.4, 'right']] }),
  offerta: P({ map: PZ, env: 'festa', x: 35, y: 14, dir: 'down', cam: [35, 14.6], cast: [['osvaldo', 33.2, 13.8, 'down'], ['dodo', 36.8, 13.8, 'down'], ['galeazzoJ', 35, 16.6, 'up'], ['guardiaJ', 33.4, 17.2, 'up'], ['guardiaJ', 36.6, 17.2, 'up', { id: 'g2' }]] }),
  vigilia: P({ map: PZ, env: 'festa', x: 16, y: 29.4, dir: 'right', cam: [17.4, 28.4], cast: [['alaricoJ', 19.4, 29, 'left', S1], ['osvaldo', 16, 27.4, 'right'], ['dodo', 19, 27.2, 'down']] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const entra = async (C, ...a) => { await C.fade(1, 260); C.sfx('door'); C.goto(...a); C.save(); await C.fade(0, 300); };
const premia = n => { for (const u of gainXp(n, S.roster.bruna.lv)) ui.toast(`${CHARS[u.id].name} sale al livello <b>${u.to}</b>`); };
const TENDA = [PZ, 30, 29.6, 'down'], FUORI = [PZ, 22.5, 9.4, 'down'];
// Le giornate: a che punto si può dormire, e che cosa si trova al risveglio
const NOTTI = [['sera1', 'giorno2', 'Secondo giorno', 'Entrate nell\'arena per i quarti di finale'], ['offertaJ', 'giorno3', 'Terzo giorno', 'Entrate nell\'arena per la semifinale'], ['vigiliaJ', 'giorno4', 'Quarto giorno', 'Entrate nell\'arena per la finale']];
const notte = () => NOTTI.find(([a, b]) => F(a) && !F(b)), buio = () => !!notte();
const incontro = () => F('giorno4') ? R.finale : F('giorno3') && !F('vigiliaJ') ? R.semifinale : F('giorno2') && !F('quarti') ? R.quarti : F('squadra') && !F('sera1') ? R.primo : null;

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const fatto = (k, prima, dopo) => async C => { if (R.tifa(k) || F('no_' + k)) return dopo(C); C.scene(); await prima(C); if (!R.tifa(k)) set('no_' + k); C.save(); };
const GENTE = {
  piazzaJ(N) {
    if (F('iscritta') && !S.roster.osvaldo) N('osvaldo', 15.4, 16.8, 'down', async C => { C.scene(); await R.osvaldo(C); C.remove('osvaldo'); C.W.followers(); C.save(); }, S1);
    if (F('iscritta') && !S.roster.dodo) N('dodo', 12.6, 13.6, 'down', async C => { C.scene(); await R.dodo(C); C.remove('dodo'); C.W.followers(); C.save(); });
    N('banditoreJ', 27.6, 12.2, 'down', F('sera1') ? fatto('nome', R.nome, turns('jBan2', `banditoreJ n| Ho provato il vostro nome allo specchio. Lo specchio si è commosso.`, `banditoreJ n| Uova crude, miele e niente sussurri. Un banditore non sussurra nemmeno alla moglie. Infatti.`)) : turns('jBan', `banditoreJ n| Per ritirarsi, duecento corone. Per morire, gratis. Ma con le lame spuntate non succede mai.`, `banditoreJ n| L'arena è quella col cancello. Non si può sbagliare. L'anno scorso uno ha sbagliato.`), { still: 1 });
    if (F('sera1')) N('bimbo', 20.4, 19.4, 'down', fatto('spada', R.spada, turns('jBim', `bimbo n| Ho sfidato tutta la mia classe. Ho perso con dodici persone diverse!\nbruna n| E sei contento?\nbimbo r| Me la chiedono tutti in prestito!`, `bimbo n| La maestra dice che non si tifa a scuola. Poi però ha chiesto a che ora è l'incontro.`)));
    if (F('sera1') && !F('quarti')) N('mutaJ', 8.6, 26.4, 'right', fatto('minestra', R.minestra, talk(`| La maschera non dice niente. Però sposta la scodella vuota un po' più vicino a voi.`)));
    if (F('quarti')) N('gesuaJ', 8.6, 26.4, 'right', turns('jGes', `gesuaJ n| Pinuccia dorme e Amabile corregge i manifesti. Con la penna rossa.`, `gesuaJ n| «Eliminazzione.» Con due zeta. E poi si chiedono perché serve una scuola.`));
    N('mercante', 6, 17.8, 'down', turns('jMer', `mercante n| Scommesse! Il numero trentadue, trenta a uno! Se vincono vi regalo la bancarella! Tanto non è mia.`, `mercante n| Una signora ha puntato due monete su di voi. Le ho chiesto se era sicura. Mi ha detto: «No. È per questo che è una scommessa.»`));
    N('donna', 19.4, 24.4, 'right', turns('jDon', `donna n| Io vengo per il pane fritto. Quelli che si picchiano sono in omaggio.`, `donna n| Alarico Valdimonte ha vinto sei volte. Bello, bravo, educato. Che noia mortale.`)); N('contadino', 38, 20.4, 'left', turns('jCon', `contadino n| Mio cugino combatte. È il terzo Tagliola. È quello onesto. In famiglia ne parliamo poco.`, `contadino n| Le Lame di Corte non perdono da sei anni. E chi ci combatte contro, di solito, l'anno dopo non torna.`));
    N('tagliolaJ', 11.4, 24.6, 'down', F('sera1') ? turns('jTag2', `tagliolaJ n| Tre volte squalificati, una volta sconfitti. È un miglioramento.`, `tagliolaJ n| Il dente era di legno. Me l'ero fatto da solo. Ci tenevo.`) : turns('jTag', `tagliolaJ g| Numero trentadue? Vi conviene cadere presto. A cadere tardi ci si fa male.`, `tagliolaJ n| Noi non bariamo. Interpretiamo.`));
    N('guardiaJ', 32.4, 11.6, 'down', F('quarti') ? talk(`| La guardia dell'armeria dorme in piedi. Accanto a lei, una scodella vuota e tre petali di camomilla.\nosvaldo n| Le nonne.\nbruna n| Le nonne.`) : turns('jGua', `guardiaJ n| L'armeria è chiusa. Ordine del Conte. Le lame si toccano solo in gara.`, `guardiaJ n| Ho detto chiusa. E smettete di picchiettare sul muro.`));
  },
};
const VESTE = {
  piazzaJ(st, act) {
    if (muto) return; act(st.prop('tendaL'), 'Riposa', async C => { const n = notte(); if (!n) return D(C, `| ${F('sera1') ? 'È giorno pieno. C\'è qualcosa da fare, prima.' : 'Una tenda col numero trentadue. Dentro c\'è lo spazio per due persone e mezzo.'}`); if (await C.choose('Riposare fino a domani?', ['Sì', 'Non ancora'])) return; return scena(async Z => { healAll(); set(n[1]); await Z.fade(1, 500); await Z.card(n[2], '', 1700); Z.obj(n[3]); }, TENDA)(C); });
  },
  armeriaJ(st, act) { if (!muto) act(st.prop('botolaJ'), 'Scendi', async C => F('padreJ') ? D(C, `| Di sotto si sentono le guardie. Meglio non farsi trovare due volte.`) : entra(C, 'sottoJ', 5.4, 6.4, 'down')); },
  sottoJ(st, act) { if (muto) return; act(st.prop('suJ'), 'Sali', async C => entra(C, 'armeriaJ', 13, 8.6, 'down')); act(st.prop('molaJ'), 'Ascolta', scena(async Z => { await R.padre(Z); premia(80); await R.offerta(Z); }, [PZ, 35, 12.6, 'down'])); },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => !qui() ? una.music?.(m) : m === PZ && buio() ? 'ninna' : null; STORY.env = m => !qui() ? una.env?.(m) : m !== PZ ? null : buio() ? 'festa' : F('quarti') && !F('offertaJ') ? 'tramonto' : null; STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
STORY.shop = async (act, C) => {
  if (!qui()) return una.shop(act, C);
  if (act === AR) { const r = incontro(); if (!r) return D(C, F('sera1') ? `| Il cancello è chiuso. ${buio() ? 'Il prossimo incontro è domani.' : 'C\'è ancora qualcosa da capire, prima.'}` : `| Il cancello dell'arena. Prima servono due compagni.`); return scena(async Z => { await r(Z); if (!S.flags.finita) premia(r === R.quarti ? 150 : 40); }, r === R.quarti ? FUORI : TENDA)(C); }
  if (act === 'armeriaJ') { if (!F('quarti')) return D(C, `| Chiusa. La guardia scuote la testa ancora prima che tocchiate la porta.`); if (F('offertaJ')) return D(C, `| Hanno messo un lucchetto nuovo. È grande come la testa della guardia.`); return F('botolaJ') ? entra(C, 'armeriaJ', 9, 10.4, 'up') : scena(R.armeria, ['armeriaJ', 11.6, 8.6, 'right'])(C); }
};
Object.assign(CARTELLI, { piazzaJ: [`| «Gran Torneo di Montelama. Regola uno: le lame sono spuntate. Regola due: anche le offese.»`] });
Object.assign(OSSERVA, {
  piazzaJ: { manifesto: [`| «Alarico Valdimonte, sei volte campione.» Qualcuno gli ha disegnato i baffi. Gli stanno bene.`], bancarella: [`| Pane fritto, pane fritto con zucchero, zucchero fritto.`, `| «Quote di oggi.» In fondo alla lavagna, piccolissimo: «32».`] },
  armeriaJ: { martelli: [`| Martelli in ordine di grandezza. Ne manca uno. Lo spazio vuoto è lucido: manca da anni.`, `| Mazze da allenamento. Imbottite, tranne una. Chi la sceglie lo scopre tardi.`], libreria: [`| «Regolamento, edizione completa.» La pagina sulle lame affilate è stata tagliata. Con una lama affilata.`], incudine: [`| Un'incudine fredda. Il lavoro vero, qui, lo fanno altrove.`] },
  sottoJ: { pagliericcio: [`| Un pagliericcio, una coperta, e sul muro dei segni. Sei file, molto lunghe.`], fornace: [`| La fornace è bassa. Accanto, su un chiodo, un nastro da bambina.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.torneo = async W => { addMember('bruna', 3); healAll(); W.enter(PZ, 25.6, 15, 'right', true); return W.run(scena(R.iscrizione, [PZ, 25.4, 16, 'left'])); };
