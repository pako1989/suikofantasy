// Il mondo dopo, capitolo 1: dove e quando succedono le scene di story19.js. ATTENZIONE: contiene la fine del gioco.
import { inPiu } from './cuore2.js';
import { S, addMember, healAll } from '../state.js';
import { T } from '../util.js';
import { STORY, D, F, set, turns } from './story.js';
import './scene18.js';
import { palco } from './scene3.js';
import './looks19.js';
import './chars19.js';
import './maps19.js';
import * as R from './story19.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
import { REGOLE } from '../abiti.js';
const { PALCHI19, NOMI19, V } = R;
Object.assign(STORY.names, NOMI19);
const qui = () => S.storia === 'dopo1', X = 'ponteX', L = 'locandaX', K = 'ponteDX', O = 'moloX', B = 'barcaX', SED = { pose: 'sit' };

// Un anno dopo hanno altri vestiti; nel mondo di Dora sono rimasti quelli di sempre
const ANNO = { aren: 'arenA1', nives: 'nivesA1', brando: 'brandoA1', ione: 'ioneA1' };
REGOLE.push(k => qui() && S.map !== K && ANNO[k]);

let muto = false; // durante una scena gli abitanti li sceglie il palco
// Il cast può dipendere dal mondo: allora è una funzione
const P = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast })(C);
const LATTA = () => V() ? [['latta', 16.4, 5.6, 'left'], ['teo', 17.7, 6, 'left', { id: 'teo' }]] : [['latta', 20, 5.6, 'left', { pose: 'spento' }], ['teo', 18.4, 6, 'right', { id: 'teo' }]];
Object.assign(PALCHI19, {
  ponte: P({ map: X, x: 25.6, y: 17, dir: 'down', cam: [25.8, 16.4], cast: () => [...(V() ? [['ione', 27.2, 17.8, 'left']] : []), ['brando', 19.6, 18.4, 'right']], prima: C => { for (const e of C.W.ents) if (e.fol) e.hidden = true; } }),
  riva: P({ map: X, x: 20.8, y: 22, dir: 'right', cam: [23.4, 20.6], env: 'tramonto', cast: [['doraX', 23.3, 21.4, 'left', { pose: 'cast' }]], prima: C => C.prop('tinozzaX', 24.3, 21.9) }),
  cena: P({ map: L, x: 10, y: 9.6, dir: 'right', cam: [11.4, 7], env: 'internoN', cast: () => [['doraX', 13.8, 7.4, 'left', SED], ...(V() ? [['fosco', 11, 5.6, 'down'], ['ione', 8.2, 7.2, 'right', SED]] : []), ...LATTA()] }),
  sogno: P({ map: K, x: 24.6, y: 19, dir: 'up', cam: [25.8, 17.4], cast: [['arenX', 27, 17, 'left', SED]] }),
  tana: P({ map: K, x: 24.8, y: 18.6, dir: 'right', cam: [25.8, 17.4], env: 'brinaS', cast: [['arenX', 27.4, 18.4, 'left']] }),
  sveglia: P({ map: L, x: 13, y: 9.8, dir: 'right', cam: [14, 8.4], cast: () => [['doraX', 15.6, 9.6, 'left', SED], ...(V() ? [['ione', 17, 10.4, 'left']] : [])] }),
  nives: P({ map: B, x: 7, y: 7.2, dir: 'up', cam: [8, 5.8], cast: [['nives', 9.4, 4.8, 'down'], ['doraX', 10.4, 6.2, 'left', SED]] }),
  stecca: P({ map: B, x: 8, y: 6.6, dir: 'right', cam: [8.8, 5.6], cast: [['nives', 9.4, 5.2, 'down'], ['doraX', 10.4, 6.4, 'left', SED]] }),
  pesata: P({ map: O, x: 17.6, y: 13, dir: 'left', cam: [15.6, 11.8], cast: [['nives', 18.8, 11.4, 'left'], ['doraX', 19.4, 12.8, 'left'], ['pesatriceX', 13, 11.6, 'right']], prima: C => C.prop('tavolinoX', 13.2, 12.8) }),
  bilancia: P({ map: O, x: 16, y: 12.8, dir: 'left', cam: [15, 11.8], cast: [['doraX', 17.4, 11.6, 'left'], ['pesatriceX', 12.9, 11.6, 'right']], prima: C => C.prop('tavolinoX', 13.2, 12.8) }),
  ritorno: P({ map: L, x: 10, y: 9.6, dir: 'right', cam: [11.4, 7], env: 'internoN', cast: () => [['doraX', 13.8, 7.4, 'left', SED], ['contadino', 11.6, 5.7, 'down'], ['bimba', 9.6, 5.7, 'down'], ...(V() ? [['ione', 14.6, 9.4, 'left'], ['fosco', 5, 6.2, 'right']] : []), ...LATTA()] }),
  dueponti: P({ map: X, x: 16.4, y: 19.6, dir: 'right', cam: [20, 19.6], env: 'grigio', cast: [['arenX2', 28.4, 22.4, 'left', SED]], prima: C => { for (const e of C.W.ents) if (e.fol) e.hidden = true; } }),
});
// Quando si guida Dora, il gruppo aspetta: si torna indietro con lo stesso comando
const comeDora = si => { if (si && !S.flags.attesa) { S.flags.attesa = [...S.party]; S.party = ['aren']; S.flags.sembra = 'doraX'; } else if (!si && S.flags.attesa) { S.party = S.flags.attesa; delete S.flags.attesa; delete S.flags.sembra; } };

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Y = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Y); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const notte = scena(async C => { await R.riva(C); healAll(); await R.cena(C); comeDora(1); await R.sogno(C); }, [K, 24.6, 19, 'down']);
const alba = async C => { if (R.trovati() < 3) return R.tana(C); await scena(Y => R.tana(Y, () => comeDora(0)), [L, 11, 10, 'down'])(C); };

// ---------------------------------------------------------------- Il nascondino
const cerca = k => async C => {
  if (R.trovato(k)) return D(C, `doraX n| Qui ho già guardato.`); C.scene(); (S.flags.nasc ||= {})[k] = 1; C.sfx('ok'); await R.PRESI[k](C); C.save();
  await C.fade(1, 260); C.remove(k); C.env(R.luceSogno()); C.W.ents = C.W.ents.filter(e => !e.festa || e.festa > R.trovati()); if (R.trovati() > 1) C.music('ninna'); await C.fade(0, 700); await D(C, R.DOPO[k]);
  C.obj(R.trovati() < 3 ? `Nascondino: ne mancano ${3 - R.trovati()}` : 'Torna alla tana, sul ponte');
};
const VUOTI = { pozzoX: `doraX n| Nel pozzo no. Non si può, nel pozzo: è una regola.`, cassaX: `doraX n| Una cassa di mele. Una, due, tre... quattro mele.`, cespoX: `doraX n| Un riccio. Ciao, riccio. Tu non giocavi.` };
const freddo = (p, t) => async C => {
  const d = Object.entries(R.NASCOSTI).filter(([k]) => !R.trovato(k)).map(([, id]) => C.W.stage.prop(id)).filter(Boolean).map(q => Math.hypot(q.x - p.x, q.y - p.y) / T);
  await D(C, t + (d.length ? `\narenX f| ${R.acqua(Math.min(...d))}` : ''));
};

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const GENTE = {
  ponteX(N) {
    const dopo = F('mattina');
    N('donna', 19.2, 14, 'down', C => R.mancata('minuto') ? turns('xSara', `donna n| Un minuto al giorno. In un anno fanno sei ore. Io in sei ore ci facevo le tende.`, `donna n| Se lo trovi, è mio.`)(C) : R.manca.minuto(C));
    N('contadino', 41, 16.8, 'left', C => R.mancata('parola') ? turns('xUgo', `contadino n| Mio cugino dice che si chiama «parapioggia». Mio cugino non è mai stato affidabile.`, `contadino a| Il coso. Il COSO. Dai.`)(C) : R.manca.parola(C));
    N('bimba', 12.2, 20.6, 'right', turns('xLina', dopo ? `bimba s| Quella Dora corre più forte di me. Con una scarpa sola!` : `bimba n| Ho perso una scarpa. La destra. Io perdo solo le destre, le sinistre sono brave.`, `bimba f| Giochiamo a nascondino? Conta tu. Pico conta sempre fino a sette.`));
    N('bimbo', 10.4, 21, 'right', turns('xPico', `bimbo n| Dopo il sette c'è l'otto, lo so. Ma non mi piace.`));
    N('mercante', 7.8, 14.4, 'down', turns('xAda', V() ? `mercante n| La guerra è finita da un anno e nessuno sa chi l'ha vinta. Per gli affari è una meraviglia: compra tutti.` : `mercante n| Le candele vanno benissimo. Da quando non ci sono più le pietre, la gente ha scoperto che di notte è buio.`, `mercante n| Un tale voleva vendermi mezza porta. La sua. Diceva che l'altra metà non era ancora arrivata.`));
    N('fabbro', 9, 27.4, 'down', turns('xMina', `fabbro n| La casa nuova? Non l'ho fatta io. Non l'ha fatta nessuno. E i cardini sono fatti *bene*, che è la cosa che mi secca.`));
    if (V() && !F('sera')) N('ione', 21, 20, 'right', turns('xIone', `ione n| Aren, il fiume va più piano da quella parte. Come se dovesse posare qualcosa.`, ...inPiu(), `ione f| Mi sono fatta male al gomito. Guarda! È blu! È bellissimo.`));
  },
  locandaX(N) {
    if (V()) { N('fosco', 7.6, 6.2, 'down', turns('xFosco', F('mattina') ? `fosco n| Alla locanda penso io, signore. La signorina Dora ha chiesto il pane tagliato a papera. Ho fatto del mio meglio. È venuto un cigno.` : `fosco n| Apparecchio per ventuno da un anno. Stamattina la mano è andata da sola a prendere un altro piatto.`)); N('latta', 16.4, 5.8, 'left', turns('xLatta', `latta n| HAI GIÀ CENATO?\naren n| È mattina, Latta.\nlatta n| QUINDI NO.`)); N('teo', 17.8, 6.2, 'left', turns('xTeo', `teo n| Latta ha contato i barattoli del sale. Undici. Poi ha contato il sale. Zero. Poi si è messo a contare le persone, e non mi vuole dire perché.`)); if (F('mattina')) N('ione', 14.4, 9.8, 'left', turns('xIoneL', `ione n| Quella canzone. Stanotte me ne sono ricordata un altro pezzo. Finisce con una nota tenuta, e poi basta.`)); }
    else { N('latta', 20, 5.6, 'left', turns('xLattaS', `| Latta è seduto vicino alla finestra, dove batte il sole. Ha un tovagliolo pulito e un disegno di Lina sulle ginocchia.\naren n| Ciao, Latta. Sì. Ho cenato.`), { pose: 'spento' }); N('teo', 18.4, 6.4, 'right', turns('xTeoS', `teo n| Gli ho raccontato del sale. Secondo me ha riso.`, `teo t| Ogni tanto apro il pannello e pulisco. Non serve a niente. Però è pulito.`)); N('minatore', 7.6, 6.2, 'down', turns('xBerto', F('mattina') ? `minatore n| Alla cucina ci penso io! ...Che faccia è, quella? So fare le uova. Un uovo.` : `minatore n| Una minestra senza sale è come una miniera senza buco. Ci si va, ma non si capisce perché.`)); }
  },
  ponteDX(N) {
    const n = R.trovati(), f = (q, ...a) => { if (n < q) N(...a, { festa: q }); };
    N('arenX', 27, 17.4, 'left', alba, SED);
    f(1, 'contadino', 20.4, 17.6, 'right', turns('xdUgo', `contadino f| Quarantatré anni di ponte dritto! Balli, Dora?\ndoraX n| Dopo. Sto cercando.`)); f(1, 'fabbro', 31.6, 20.4, 'up', turns('xdMina', `fabbro f| Dritto come una riga. L'ho fatto io.`)); f(2, 'donna', 12, 15.4, 'right', turns('xdSara', `donna n| Io non ho visto niente. ...Però fossi in te guarderei verso la locanda, o fra il fieno, dall'altra parte. O dove si vende. Io non ho detto niente.`)); f(2, 'bimba', 15.8, 20.4, 'left', turns('xdLina', `bimba f| Hai due scarpe nuove! Io ne ho una e mezza.`)); f(3, 'bimbo', 37, 17, 'left', turns('xdPico', `bimbo n| Ho contato fino a otto. Poi mi sono girato e la piazza era più piccola.`));
  },
  moloX(N) { if (F('nives1')) N('doraX', 25.6, 12.6, 'left', turns('xDoraM', `doraX n| La dottoressa dice che sull'altro letto non posso saltare. Quindi su questo sì.`, `doraX c| Uno, due, tre... No, niente. Mi alleno.`)); },
  barcaX(N) {
    if (F('steccata')) {
      N('nives', 9.4, 5, 'down', turns('xNivesS', `nives n| Tre settimane di stecca. Niente salti, niente alberi, niente letti.\ndoraX n| E le sedie?\nnives n| Le sedie si trattano.`, `nives n| Quella campanella non smette. Andate a vedere, io vi raggiungo.`));
      N('doraX', 10.4, 6.4, 'left', turns('xDoraS', `doraX f| Guarda! È legato come lo lego io!\naren n| È un bel nodo.\ndoraX n| È *l'unico* che so.`), SED); return;
    }
    if (F('nives1')) N('nives', 9.4, 5, 'down', C => F('cucchiai') ? scena(R.stecca, [B, 7, 7.6, 'up'])(C) : turns('xNives', `nives n| Dritte. Lunghe un avambraccio. Sul molo c'è di tutto, il problema è trovarci qualcosa.`, `nives n| Se torni con un ombr... con un coso per la pioggia, ti ci stecco il collo.`)(C)); },
};
const VESTE = {
  ponteX(st, act) {
    if (muto) return; const via = id => { const p = st.prop(id); if (p) { p.act = null; st.props = st.props.filter(q => q !== p); } };
    for (const [k, id, l] of [['sale', 'scarpaX', 'Raccogli'], ['minuto', 'locandinaX', 'Leggi'], ['parola', 'cestinoX', 'Guarda']]) if (R.arrivata(k)) { if (k !== 'minuto') via(id); else act(st.prop(id), 'Leggi', turns('xLoc', `| «Gran Festa del Ponte Dritto. Quarantatreesima edizione. Si balla.»`)); } else act(st.prop(id), l, async C => { C.scene(); const tutto = await R.trova[k](C); via(id); if (tutto) { C.save(); await scena(async Y => { await D(Y, `| Si è fatto tardi. Il sole tocca il ponte. Da sotto viene un rumore di corda tirata.`); await Y.fade(1, 600); }, [X, 18, 20, 'right'])(C); C.obj('C\'è qualcosa nella rete di Ugo, sotto il ponte'); } else C.save(); });
    const r = st.addProp('reteX', 22.2, 20.4, { id: 'reteX' }); act(r, 'Guarda', F('mattina') ? turns('xRete', `| La rete di Ugo. Da ieri sera ci ha legato un campanello.`) : F('sera') ? notte : turns('xRete0', `| La rete di Ugo, per le trote. Oggi c'è dentro un sasso. Il sasso ha l'aria di averlo fatto apposta.`));
  },
  locandaX(st, act) { if (muto) return; act(st.prop('barattoliX'), 'Guarda', C => R.mancata('sale') ? turns('xBar', `| Undici barattoli vuoti. L'etichetta dice SALE. È una bugia, adesso.`)(C) : R.manca.sale(C)); },
  casaX(st, act) { act(st.prop('disegnoX'), 'Guarda', R.casa.disegno); act(st.prop('stipiteX'), 'Guarda', R.casa.muro); },
  ponteDX(st, act) { if (muto) return; for (const [k, id] of Object.entries(R.NASCOSTI)) act(st.prop(id), 'Cerca', cerca(k)); for (const [id, t] of Object.entries(VUOTI)) { const p = st.prop(id); act(p, 'Cerca', freddo(p, t)); } },
  ansaX(st, act) { const p = st.prop('bilanciaX'); if (p && F('chiusa')) p.k = 'bilanciaX1'; act(p, 'Guarda', async C => { await R.chiusa(C); if (F('chiusa') && p.k !== 'bilanciaX1') { p.k = 'bilanciaX1'; C.save(); } }); },
  moloX(st, act) { if (F('cucchiai')) { const p = st.prop('cucchiaiX'); st.props = st.props.filter(q => q !== p); } else if (!muto) act(st.prop('cucchiaiX'), 'Guarda', async C => { if (!F('nives1')) return D(C, `| Due cucchiai di legno, legati con una benda. C'è di tutto, su questo molo.`); C.scene(); await R.cucchiai(C); const p = st.prop('cucchiaiX'); st.props = st.props.filter(q => q !== p); C.save(); }); },
  barcaX(st, act) { if (!muto) act(st.prop('quadernoX'), 'Leggi', C => F('nives1') ? R.mancata('pagina') ? D(C, `| «E quindi», comincia la pagina due.`) : R.manca.pagina(C) : null); },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const Q = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, ...o) => Q.push({ look, x, y, dir, talk: tk, ...Object.assign({}, ...o) })); return Q; };
STORY.music = m => qui() ? m === K && R.trovati() > 1 ? 'ninna' : null : una.music?.(m);
STORY.env = m => !qui() ? una.env?.(m) : m === K ? R.luceSogno() : m === X && F('sera') && !F('mattina') ? 'tramonto' : null;
STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => !qui() ? una.exit?.(m, to) : m === X && to === 'ansaX' && !F('mattina') ? C => D(C, `| La strada dell'Ansa, verso valle. Prima è meglio capire che cosa succede qui.`) : m === 'ansaX' && to === O && !F('chiusa') ? C => D(C, `| La passerella è alzata. Dipende dalla grande bilancia, qui accanto.`) : m === B && F('steccata') ? scena(R.pesata) : m === O && to === 'ansaX' && F('nives1') ? C => D(C, `brando n| Dora è ancora sulla barca. Prima il braccio, poi la strada.`) : null;
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
const primaVolta = STORY.enter; // le mappe nuove possono avere una scena al primo ingresso
primaVolta.barcaX = () => qui() && !F('nives1') ? scena(R.nives, [B, 7, 7.6, 'up']) : null;
primaVolta.ansaX = () => qui() && !F('ansaVista') ? async C => { set('ansaVista'); await D(C, `doraX n| Quanto manca?\naren n| Siamo partiti da un quarto d'ora.\ndoraX n| Quanto manca adesso?\nbrando n| Mi piaceva di più quando contava.`); } : null;
primaVolta.moloX = () => qui() && !F('moloVisto') ? async C => { set('moloVisto'); await D(C, `| Il fiume, qui, gira su sé stesso e si ferma a pensare. E mentre pensa, posa. Bauli, gabbie, una giostra senza cavalli, mezza porta.\nbrando s| È un mercato.\naren n| È un ufficio oggetti smarriti. Solo che non li ha persi nessuno.\n| In fondo al molo c'è una barca in secco con una croce rossa sulla porta.`); C.obj('Bussa alla barca con la croce rossa'); } : null;
STORY.shop = async (act, C) => {
  if (!qui()) return una.shop(act, C); if (act === 'casa23') return R.casa23(C);
  return D(C, { bottegaX: `| La bottega di Ada. «Torno subito.» Ada è lì davanti, e dice che è vero.`, fucinaX: `| La fucina è calda. Mina ha appeso un cartello: «Cardini, chiodi, ponti (storti)».` }[act] || `| Non c'è nessuno.`);
};
Object.assign(CARTELLI, { [X]: [`| «Benvenuti a Ponteluce. Il ponte regge.» Qualcuno ha aggiunto: «Non chiedete come».`, `| «A nord: miniera, chiusa. A sud: l'Ansa. Portarsi pazienza.»`], [K]: [`| «Ponteluce. Il ponte più dritto della Marca.»`, `| «Festa! Stasera! Si balla fino alla fine.»`], ansaX: [`| «Ansa, un'ora a piedi. Pesare i carri prima di passare.»`] });
Object.assign(OSSERVA, { [L]: { libreria: [`| Libri di cucina. Uno è aperto alla voce «papera, biscotti a forma di». Non c'è nessuna figura.`], stufa: [`| La stufa va a legna. Ci mette il doppio, e viene meglio.`] }, [O]: { mucchioX: [`| Un baule, un tamburo, una gabbia, un remo. Il baule ha un'etichetta con un indirizzo. La via non esiste.`], cestinoX: [`| Un altro cestino da merenda. Questo è per sei.`] }, casaX: { libreria: [`| Favole. In tutte, l'ultima pagina è stata letta così tante volte che non si legge più.`] }, [B]: { libreria: [`| Boccette in ordine di antipatia. In fondo c'è lo sciroppo per la tosse, da solo, contro il muro.`] } });
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
STORY.dopo1 = async W => { for (const k of ['aren', 'brando']) addMember(k, 20); addMember('nives', 20); S.party = ['aren', 'brando']; for (const [k, a] of [['aren', 'frac'], ['brando', 'corazzaV'], ['nives', 'frac']]) Object.assign(S.roster[k], { wl: 7, arm: a }); S.flags.nivesX = S.roster.nives; delete S.roster.nives; healAll(); W.enter(X, 24.6, 18, 'right', true); return W.run(scena(R.inizio, [X, 21, 18.4, 'left'])); };
