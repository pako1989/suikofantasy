// Il mondo dopo, capitolo 2: dove e quando succedono le scene di story20.js. Due gruppi, due sponde, una corda. ATTENZIONE: contiene la fine del gioco.
import { inPiu } from './cuore2.js';
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import './scene19.js';
import { palco } from './scene3.js';
import './looks20.js';
import './chars20.js';
import './maps20.js';
import '../coreo20.js';
import * as R from './story20.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
import { REGOLE } from '../abiti.js';
const { PALCHI20, NOMI20, V, impara } = R;
Object.assign(STORY.names, NOMI20);
const qui = () => S.storia === 'dopo2', A = 'spondaH', L = 'locandaH', B = 'dirittaH', Z = 'mezzoH', U = 'anagrafeH', SED = { pose: 'sit' };
// Nel capitolo 1 l'altro Aren è una sorpresa e si chiama come lui; qui sono in scena insieme
Object.defineProperty(STORY.names, 'arenX2', { get: () => qui() ? 'L\'altro Aren' : 'Aren', enumerable: true });
const ANNO = { aren: 'arenA1', nives: 'nivesA1', brando: 'brandoA1', ione: 'ioneA1' };
REGOLE.push(k => qui() && ANNO[k]);

let muto = false; // durante una scena gli abitanti li sceglie il palco
const P = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast })(C);
Object.assign(PALCHI20, {
  nebbia: P({ map: A, x: 22.4, y: 21.6, dir: 'right', cam: [24.4, 21.8], env: 'grigio', cast: [['arenX2', 26, 22.6, 'left', SED]], prima: C => { const p = C.W.stage.prop('catenaH'); C.W.stage.props = C.W.stage.props.filter(q => q !== p); } }),
  tina: P({ map: A, x: 19, y: 25.4, dir: 'left', cam: [18, 23.8], cast: [['vecchiaX', 17.4, 24.6, 'right', SED]] }),
  tito: P({ map: B, x: 32.4, y: 22, dir: 'left', cam: [31.6, 20.8], cast: [['gemelloX', 30.6, 21.4, 'right', SED]] }),
  mezzo: P({ map: Z, x: 15.6, y: 13, dir: 'right', cam: [17, 11.2], cast: [['arenX2', 18.4, 13, 'left'], ['barcaiolaX', 19.8, 13.6, 'left']] }),
  ufficio: P({ map: U, x: 11, y: 11, dir: 'up', cam: [12.2, 8.4], cast: [['registroX', 12.5, 5.7, 'down'], ['arenX2', 13.6, 11, 'up'], ['barcaiolaX', 15, 11.6, 'up']] }),
  penna: P({ map: U, x: 10.6, y: 10, dir: 'right', cam: [12, 8.4], env: 'internoN', cast: [['registroX', 13, 9.4, 'left', { pose: 'sit' }], ['barcaiolaX', 14.8, 10.2, 'left'], ['arenX2', 14.4, 11.8, 'up']] }),
  cento: P({ map: A, x: 25.4, y: 23.6, dir: 'left', soli: 1, cam: [24.4, 21.8], env: 'alba', cast: [['doraX', 22.4, 23, 'right'], ['arenX2', 26.2, 23, 'left']], prima: C => { const p = C.W.stage.prop('catenaH'); C.W.stage.props = C.W.stage.props.filter(q => q !== p); } }),
  gemelli: P({ map: A, x: 21, y: 27.4, soli: 1, cam: [18.6, 23.8], env: 'alba', cast: [['vecchiaX', 17.4, 24.6, 'right', SED], ['gemelloX', 19.2, 24.8, 'left']] }),
  tavola: P({ map: L, x: 9.4, y: 9.8, dir: 'right', prima: C => { C.prop('tavolo', 8, 7.6); }, cam: [11.4, 7.2], env: 'internoN', cast: () => [['doraX', 13.8, 7.4, 'left', SED], ['soldatoX', 11.6, 5.6, 'down'], ['arenX2', V() ? 15.4 : 18.2, V() ? 9.4 : 6.6, V() ? 'left' : 'right'], ['registroX', 9.4, 5.6, 'down'], ['gemelloX', 13.6, 5.7, 'down'], ['barcaiolaX', 15.6, 6.6, 'left'], ...(V() ? [['ione', 13.8, 9.8, 'right'], ['latta', 18.4, 5.6, 'left']] : [['latta', 20, 5.6, 'left', { pose: 'spento' }], ['teo', 20.6, 7.2, 'up', { id: 'teo' }]])] }),
  ultima: P({ map: L, x: 9.8, y: 9, dir: 'right', soli: 1, cam: [11.4, 7.2], env: 'internoN', cast: [['aren', 9.6, 7.4, 'right', { id: 'arenF' }], ['registroX', 11.4, 5.7, 'down'], ['arenX2', 13.6, 7.4, 'left']] }),
});

// ---------------------------------------------------------------- I due gruppi: chi non si guida resta in S.flags.altri
const RIVA = { A: [A, 20.4, 25.6, 'right'], B: [B, 31.4, 25.8, 'left'] };
const scambia = () => { const q = S.flags.altri; S.flags.altri = { roster: S.roster, party: S.party, eroe: S.eroe }; S.roster = q.roster; S.party = q.party; S.eroe = q.eroe; S.flags.sponda = R.altra(); };
R.quandoParti(() => { if (R.sponda() === 'B') scambia(); const q = S.flags.altri; if (q) { S.roster = { ...S.roster, ...q.roster }; delete S.flags.altri; } S.party = ['aren', 'brando', 'nives']; healAll(); });
const passa = async C => {
  C.scene(); C.sfx('door'); await C.fade(1, 450); scambia(); C.goto(...RIVA[R.sponda()]); C.obj(R.meta()); await C.fade(0, 600);
  if (R.sponda() === 'B' && !F('primaB')) { set('primaB'); await R.primaVolta(C); } await R.arrivi(C); C.save();
};
const corda = async C => {
  if (!F('cordaVista')) { set('cordaVista'); await D(C, R.sponda() === 'A' ? `| Una carrucola, una cesta, una corda che sparisce nella nebbia. Con uno strattone si passa la mano a chi sta di là. Con la cesta si mandano le cose. Una alla volta.` : `| La carrucola di Loredana.`); }
  const T = R.tasca(), r = await C.choose(T.length ? 'La cesta è vuota, la corda è tesa.' : 'La corda è tesa. Nella cesta, per ora, non c\'è niente da mettere.', [...T.map(k => `Manda: ${R.COSE[k].n}`), 'Passa all\'altra sponda', 'Lascia stare']);
  if (r < T.length) { await R.manda(C, T[r]); C.save(); } else if (r === T.length) await passa(C);
};
// Dove si torna liberi dopo aver attraversato: sul ponte, poi dentro l'Anagrafe a notte finita
const LIBERO = { 1: [Z, 16.5, 13, 'up'], 2: [U, 11, 11, 'down'] };
// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. Se la scena non parte (niente da fare) resta tutto com'è
const scena = (run, dopo) => async C => {
  let tema = null, mossa = false; const Y = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); if (tema) C.music(tema); return r; }, goto: (...a) => { mossa = true; C.goto(...a); } });
  muto = true; try { await run(Y); } finally { muto = false; } if (S.flags.finita) return;
  if (LIBERO[S.flags.parteH]) dopo = LIBERO[S.flags.parteH];
  if (mossa && dopo) { C.scene(); await C.fade(1, 450); C.goto(...dopo); C.obj(S.obj); C.save(); C.end(); await C.fade(0, 500); }
};

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop, music: STORY.music };
const nome = (id, k, ...t) => async C => { if (S.met[id] || t.length < 2) impara(k); await turns(id, ...t)(C); };
const GENTE = {
  spondaH(N) {
    N('vecchiaX', 17.4, 24.6, 'right', scena(R.tina, [A, 19, 25.4, 'left']), SED);
    N('soldatoX', F('ennio') ? 20.4 : 21.6, F('ennio') ? 20.6 : 23.4, F('ennio') ? 'right' : 'left', scena(R.ennio, [A, 20.4, 22.6, 'right']));
    N('doraX', 15.8, 19.6, 'right', nome('hDora', 'dora', `doraX n| È lui, di là? Quello sul ponte?
      aren n| È lui.
      doraX n| Allora mi giro. Non vale, se lo vedo prima.
      | Si volta verso il pozzo, con le braccia conserte. Le spalle, però, stanno ascoltando.`, `aren n| Dora, come fai di cognome?
      doraX n| Dora.
      aren n| Quello è il nome.
      doraX n| Allora Dora e basta. Zio Aren diceva che il cognome si perde, e il nome no, perché ti chiamano.`, `doraX n| Se dice cento, vi avviso io.`));
    N('donna', 12, 15.6, 'right', nome('hSara', 'sara', `donna a| Due ponti! E la campana? A quale ponte la suono, la campana?
      brando n| A tutti e due.
      donna n| Allora mezzogiorno due volte. Il parroco mi ammazza.`, `donna n| Vendramin. Sara Vendramin. L'uomo col libro me l'ha chiesto stamattina. Gentile. Gli ho detto anche della campana, e che prima mi sputo sulle mani. L'ha scritto!`, `donna n| Ha una bella calligrafia. Peccato per le mani.`));
    N('contadino', 40.6, 17, 'left', turns('hUgo', `contadino n| ${V() ? 'Un ponte dritto. Non mi fido. Un ponte dritto non ti dà il tempo di cambiare idea.' : 'Un ponte dritto. Mio padre ne parlava. Diceva: diffida di chi non fa curve.'}`, `contadino n| Quella catena è fatta bene. Peccato che sia dalla parte sbagliata di tutto.`));
    N('bimba', 13.4, 21, 'right', turns('hLina', `bimba n| Quello di là è lo stesso Aren, però più spettinato. L'ho visto col cannocchiale di Pico. È un rotolo di carta, ma funziona.`)); N('bimbo', 11.8, 21.4, 'right', turns('hPico', `bimbo n| Due Aren. Uno. Due. Fin qui ci arrivo.`));
    N('fabbro', 9, 27.4, 'down', turns('hMina', `fabbro n| Quel lucchetto non l'ho fatto io, e non si apre a martellate. ...Me l'ha detto il martello.`));
    if (V()) N('ione', 24.4, 18, 'down', turns('hIone', `ione n| Di là c'è qualcuno che ripete sempre la stessa sera. Lo sente? È come una nota tenuta.
      aren n| Mi dai del lei di nuovo.
      ione s| È vero! Ogni tanto mi scappa. Chissà di chi è.`, ...inPiu()));
  },
  locandaH(N) {
    if (V()) { N('fosco', 7.6, 6.2, 'down', turns('hFosco', `fosco n| Ho saputo dell'olio, signore. Il signor Brando mi ha chiesto un minuto di silenzio. Gliene ho concessi due.`)); N('latta', 17.6, 5.8, 'left', turns('hLatta', `latta n| CI SONO DUE AREN.\naren n| Sì, Latta.\nlatta n| HANNO GIÀ CENATO TUTTI E DUE?`)); N('teo', 19.2, 6.2, 'left', turns('hTeo', `teo n| Latta dice che l'altro ha il passo uguale, ma più lento. Tre centesimi. Dice che è stanchezza.`)); }
    else { N('latta', 20, 5.6, 'left', turns('hLattaS', `| Latta è seduto alla finestra. Da ieri la sedia è girata verso il fiume. Teo giura di non averla toccata.`), { pose: 'spento' }); N('teo', 18.4, 6.4, 'right', turns('hTeoS', `teo n| Gli ho detto che ci sono due Aren. Secondo me voleva sapere se hanno già cenato.`)); N('minatore', 7.6, 6.2, 'down', turns('hBerto', `minatore n| Oggi in cucina ci sono io. Minestra di pane. Senza olio, a quanto pare.`)); }
  },
  dirittaH(N) {
    N('gemelloX', 30.6, 21.4, 'right', scena(R.tito, [B, 32.4, 22, 'left']), SED);
    N('contadino', 16.6, 18.6, 'right', turns('hbUgo', `contadino f| Quarantatré anni di ponte dritto! Balli?
      arenX2 n| Dopo, Ugo.
      contadino f| Quarantatré anni di ponte dritto! Balli?
      | Dietro gli occhi non c'è nessuno. È solo il segno che ha lasciato una sera felice. L'altro Aren gli risponde lo stesso, ogni volta.`, `contadino f| Quarantatré anni di ponte dritto! Balli?
      arenX2 f| Dopo, Ugo. Promesso.`), { a: .62 });
    N('donna', 14, 20.8, 'left', turns('hbSara', `donna f| Che bella serata. Domani è domenica?
      arenX2 t| Domani è domenica, Sara.
      barcaiolaX n| Lo è?
      arenX2 n| Per lei sì.`), { a: .62 });
    if (R.scambi() < 4) N('bimba', 22, 26.6, 'left', turns('hbLina', `bimba f| Ho una scarpa e mezza! Ho una scarpa e mezza! Ho una...
      | Il resto della frase non è rimasto.`), { a: .5 });
  },
  mezzoH(N) {
    if (S.flags.parteH !== 1) return;
    N('arenX2', 19.6, 13.4, 'left', turns('hzAren', `aren n| Che effetto fa, di qua?
      arenX2 n| C'è rumore. Di là, a quest'ora, non c'è più rumore.
      aren n| È Brando che respira.
      brando a| Ti ho sentito.`, `arenX2 n| Entra prima tu. Io le porte, da un po', le guardo due volte.`));
    N('barcaiolaX', 13, 13.6, 'right', turns('hzLoredana', `barcaiolaX n| È una vita che traghetto gente fra queste due rive. In mezzo non c'è mai stato nessun ufficio.
      nives n| E adesso?
      barcaiolaX n| Adesso c'è, e non ha nemmeno un posto per attraccare. Si vede che non aspettava nessuno.`, `barcaiolaX n| C'è scritto SPINGERE. Io di solito tiro. Fate voi.`));
  },
  anagrafeH(N) {
    if (S.flags.parteH !== 2) return; const r = S.flags.sceltaH;
    N('registroX', 15.4, 8.6, 'left', turns('hzRegistro', [`| Il Registro dorme seduto per terra, con la testa contro uno scaffale. Ogni tanto muove le dita, come se scrivesse.`,
      `registroX n| Ho contato i fogli tornati nella cesta. Ne avevo mandati venti. Ne sono tornati ventitré.
      aren n| E gli altri tre?
      registroX t| Nomi che io non avevo. Qualcuno se li ricordava, e li ha aggiunti.`,
      `registroX n| Alle tre di notte ho fatto per aprire il libro. L'abitudine.
      nives n| E poi?
      registroX t| Poi ho provato a dirne uno a voce alta. È bastato.`][r]), r === 0 ? { pose: 'sitc' } : SED);
    N('arenX2', 9, 8.8, 'right', turns('hzAren2', [`arenX2 n| Quarta pagina. Quattordici Morosi. Li ho conosciuti quasi tutti.
      aren n| Vieni a prendere aria?
      arenX2 n| Finisco la riga e arrivo.`, `arenX2 n| Mi fa male la mano. Era tanto che non mi faceva male per una cosa utile.`, `arenX2 n| Ha chiesto di Dora. Gli ho raccontato di quando si è nascosta nel forno. Spento. Ci è rimasta tre ore.
      aren n| E chi l'ha trovata?
      arenX2 t| Io. Quella volta sì.`][r]), SED);
    N('barcaiolaX', 17, 11.4, 'left', turns('hzLoredana2', `barcaiolaX n| Loredana Sartor. Lo ripeto ogni tanto. Non si sa mai.
      brando n| Me lo ricordo io.
      barcaiolaX f| E allora ogni tanto dillo anche tu.`, `barcaiolaX n| Dalla finestra si vede il ponte fino in fondo. C'è qualcuno piccolo che aspetta. Andate, su.`));
  },
};
const VESTE = {
  spondaH(st, act) { if (F('apA')) st.swap('catenaH', 'catenaH1'); if (muto) return; act(st.prop('funeH'), 'Usa la corda', corda); act(st.prop('catenaH'), F('apA') ? 'Attraversa' : 'Apri', scena(R.catenaA, [A, 20.6, 23, 'right'])); },
  dirittaH(st, act) { if (F('apB')) st.swap('catenaH', 'catenaH1'); if (muto) return; act(st.prop('funeH'), 'Usa la corda', corda); act(st.prop('catenaH'), F('apB') ? 'Attraversa' : 'Apri', scena(R.catenaB, [B, 30.4, 23.4, 'left'])); act(st.prop('garittaH'), 'Fruga', R.garitta); act(st.prop('alboH'), 'Leggi', R.albo); },
  locandaH(st, act) { if (!muto) act(st.prop('olioH'), 'Guarda', R.olio); },
  mezzoH(st, act) { if (!muto && S.flags.parteH === 1) act(st.prop('anagrafeH'), 'Spingi la porta', scena(R.dentro)); },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const Q = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, ...o) => Q.push({ look, x, y, dir, talk: tk, ...Object.assign({}, ...o) })); return Q; };
STORY.exit = (m, to) => !qui() ? una.exit?.(m, to) : m === U ? scena(R.esci) : null;
STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }); una.dress(m, W); };
STORY.shop = async (act, C) => {
  if (!qui()) return una.shop(act, C);
  return D(C, { bottegaX: `| La bottega di Ada. «Torno subito.» Ada è andata a vedere se al ponte nuovo si può mettere un banco.`, fucinaX: `| La fucina. Un cartello nuovo: «Non apro lucchetti altrui».`, casa23: `| La casa numero ventitré. Le tende gialle sono tirate. Sulla porta, un disegno: due omini uguali e una bambina in mezzo.` }[act] || `| Non c'è nessuno.`);
};
Object.assign(CARTELLI, { [A]: [`| «Benvenuti a Ponteluce. I ponti reggono.» La *i* finale è fresca.`, `| «A nord: miniera, chiusa.»`] });
Object.assign(OSSERVA, { [L]: { libreria: [`| Il libro di cucina è aperto alla voce «friggere senza olio». La pagina dice: non si può.`], stufa: [`| La stufa è accesa. La padella è appesa al chiodo, in lutto.`] } });
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
STORY.dopo2 = async W => {
  const squadra = (L, ...arm) => { S.roster = {}; S.party = []; L.forEach((k, i) => { addMember(k, 22); Object.assign(S.roster[k], { wl: 7, arm: arm[i] }); }); healAll(); return { roster: S.roster, party: S.party, eroe: L[0] }; };
  S.flags.altri = squadra(['arenX2', 'barcaiolaX'], 'frac', 'corazzaV'); squadra(['aren', 'brando', 'nives'], 'frac', 'corazzaV', 'frac'); S.eroe = 'aren'; S.flags.sponda = 'A';
  W.enter(A, 21, 22.6, 'right', true); return W.run(scena(R.inizio, [A, 20.4, 25.6, 'right']));
};
