// Il mondo dopo, capitolo 3: dove e quando succedono le scene di story22.js. L'udienza, e i ricordi in cui si entra. ATTENZIONE: contiene la fine del gioco.
import { inPiu } from './cuore2.js';
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, turns } from './story.js';
import './scene20.js';
import { palco } from './scene3.js';
import './looks22.js';
import './chars22.js';
import './maps22.js';
import '../coreo22.js';
import * as R from './story22.js';
import { OSSERVA } from './osserva.js';
import { REGOLE } from '../abiti.js';
const { PALCHI22, NOMI22, V, detta, conto } = R;
Object.assign(STORY.names, NOMI22);
const qui = () => S.storia === 'dopo3', A = 'lettoUd', L = 'locandaUd', B = 'locandaNUd', N4 = 'lettiUd', T = 'cimaUd', SED = { pose: 'sit' };
{ const prima = Object.getOwnPropertyDescriptor(STORY.names, 'arenX2').get; Object.defineProperty(STORY.names, 'arenX2', { get: () => qui() ? 'L\'altro Aren' : prima(), enumerable: true }); }
Object.defineProperty(STORY.names, 'arenZ', { get: () => 'Il terzo Aren', enumerable: true });
// Abiti: un anno dopo tutti vestono come nel seguito. Nella torre no, e chi tira la corda ha la maschera
const ANNO = { aren: 'arenA1', nives: 'nivesA1', brando: 'brandoA1', ione: 'ioneA1' }, torre = () => S.eroe === 'arenZ';
REGOLE.push(k => qui() && (torre() ? k === 'arenZ' && !S.flags.scesoUd && 'campanaro' : ANNO[k]));

let muto = false; // durante una scena gli abitanti li sceglie il palco
const P = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast })(C);
const altri = () => V() ? [['ione', 16.6, 13.4, 'right'], ['latta', 14.8, 12.6, 'right'], ['teo', 15.4, 14.4, 'right', { id: 'teo' }]] : [['teo', 15.4, 13.6, 'right', { id: 'teo' }]];
const pubblico = (Z = 'left') => [['giudiceX', 24, 6.4, 'down'], ['registroX', 20.8, 8.8, 'right'], ['arenZ', 28.6, 11.4, Z], ['soldatoX', 30.6, 10.2, 'left'], ['doraX', 18.8, 13.4, 'right'], ['barcaiolaX', 31.6, 12.6, 'left'], ['contadino', 30.4, 13.8, 'left'], ['bimba', 17.6, 14.4, 'right'], ...altri()];
const aula = (x, o = {}) => P({ map: A, x, y: 12, dir: 'up', cam: [24, 9.6], cast: () => pubblico(), ...o });
Object.assign(PALCHI22, {
  notte: P({ map: L, x: 11.4, y: 9.4, dir: 'right', soli: 1, cam: [13.6, 7], env: 'internoN', cast: [['aren', 13, 6.2, 'right', { id: 'arenF' }], ['arenX2', 13.2, 8.8, 'right'], ['registroX', 11.2, 6, 'right']], prima: C => { C.W.stage.props = C.W.stage.props.filter(p => p.o.id !== 'postiUd'); C.prop('tavolo', 18.6, 8.4).o.id = 'vuotoUd'; } }),
  aula: aula(23.4, { cast: () => pubblico().slice(1) }), regole: aula(23.4),
  aulaB: aula(23.4), aulaN: aula(23.4), aulaZ: aula(23.4, { cam: [25, 9.8] }), riconto: P({ map: A, x: 23, y: 12.6, dir: 'up', cam: [24, 9.8], cast: () => pubblico().filter(c => c[0] !== 'arenZ') }),
  porta: P({ map: B, x: 5.6, y: 6.6, dir: 'down', cam: [9.6, 8.4], cast: () => ospiti() }),
  sedia: P({ map: N4, x: 14.6, y: 7, dir: 'down', cam: [11.8, 6.4] }),
  sali: C => { muto = false; C.goto(T, 12, 9.4, 'down'); C.scene(); }, scende: P({ map: T, x: 12, y: 13.4, dir: 'down', cam: [12, 11.6], prima: () => { S.flags.scesoUd = 1; } }),
  cena: P({ map: L, x: 11, y: 9.4, dir: 'right', cam: [13, 7.2], env: 'internoN', prima: C => { C.swap('seggioUd', 'seggioUd0'); const z = C.W.get('arenZ'); if (z) { C.place('arenZ', 15.6, 7.2, 'left'); } }, cast: () => [['doraX', 8.8, 7.2, 'right', SED], ['brando', 12.6, 5.7, 'down'], ['registroX', 9.6, 5.7, 'down'], ['soldatoX', 7.6, 6.2, 'right'], ['barcaiolaX', 6.6, 9.6, 'right'], ...(V() ? [['ione', 17.4, 6.2, 'left'], ['latta', 18, 7, 'left'], ['teo', 19.6, 6.4, 'left', { id: 'teo' }]] : [['latta', 20, 5.6, 'left', { pose: 'spento' }], ['teo', 20.6, 7.2, 'up', { id: 'teo' }]])] }),
  porticina: P({ map: A, x: 31.6, y: 11, dir: 'right', cam: [33, 9.6], env: 'notte', soli: 1, cast: [['aren', 32.4, 10.2, 'right', { id: 'aren' }], ['arenX2', 31, 10.6, 'right'], ['arenZ', 31.8, 11.6, 'right'], ['doraX', 33.6, 11, 'up'], ['giudiceX', 36.4, 9.6, 'left']] }),
  // Un ricordo finisce: torna il gruppo di prima
  fuori: () => { const q = S.flags.altri; if (q) { S.roster = q.roster; S.party = q.party; S.eroe = q.eroe; delete S.flags.altri; } healAll(); },
  schiera: C => { S.party = ['aren', 'arenX2', 'arenZ', 'nives']; Object.assign(S.roster.arenZ, { wl: 7, arm: 'frac' }); C.W.followers(); },
});
// Chi ha già trovato posto sta seduto al suo tavolo
const ospiti = () => R.seduti().map(k => { const o = R.OSPITI[k]; return [k, o.x, o.y, o.d, SED]; });

// ---------------------------------------------------------------- Si entra in un ricordo: il gruppo di prima resta in S.flags.altri
const RICORDI = { B: ['brando', B, 7.6, 7, 'down', R.ricordoB], N: ['nives', N4, 10, 7.4, 'down', R.ricordoN], Z: ['arenZ', T, 12, 9.4, 'down', R.ricordoZ] };
const entra = async (C, k) => {
  const [eroe, map, x, y, d, run] = RICORDI[k], m = S.roster[eroe]; C.sfx('time'); C.post('wave', 1); await C.fade(1, 700);
  S.flags.altri = { roster: S.roster, party: S.party, eroe: S.eroe }; S.roster = {}; S.party = []; addMember(eroe, 22); if (m) S.roster[eroe] = { ...m }; S.party = [eroe]; S.eroe = eroe;
  muto = false; C.goto(map, x, y, d); C.scene(); C.post('wave', 0); await C.fade(0, 900); await run(C); C.save();
};
const giudice = async C => {
  if (detta('Z')) return await C.choose('Fare la richiesta al giudice?', ['Sì', 'Non ancora']) ? undefined : R.finale(C);
  if (detta('B') && detta('N')) { await D(C, `giudiceX n| Restano le parti. Il ricorrente non è obbligato.\narenZ n| Lo so.`); if (await C.choose('Si ascolta il ricorrente? Non si potrà tornare indietro.', ['Sì', 'Non ancora'])) return; return entra(C, 'Z'); }
  const O = ['B', 'N'].filter(k => !detta(k)), i = await C.choose('«Chi chiamo?»', [...O.map(k => ({ B: 'Brando, l\'oste', N: 'Nives, il medico' }[k])), 'Non ancora']); if (i >= O.length) return D(C, `giudiceX n| Il fiume può stare in piedi ancora un po'. Io pure.`);
  await D(C, { B: `giudiceX n| L'oste.\nbrando t| Presente. Purtroppo.`, N: `giudiceX n| Il medico.\nnives n| Facciamo in fretta. Alle cinque ho una visita.\ngiudiceX n| Alle cinque di quando?\nnives t| ...Di marzo.` }[O[i]]); return entra(C, O[i]);
};
// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. Se la scena non sposta nessuno resta tutto com'è
const ripresa = [A, 23.4, 11.4, 'up'];
const scena = (run, dopo = ripresa) => async C => {
  let tema = null; const Y = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); if (tema) C.music(tema); return r; } }), da = S.eroe;
  muto = true; try { await run(Y); } finally { muto = false; } if (S.flags.finita) return;
  if (S.eroe === 'aren' && (da !== 'aren' || F('aula') && !S.met.uAula)) { S.met.uAula = 1; C.scene(); await C.fade(1, 450); C.goto(...dopo); C.obj(R.meta()); C.save(); C.end(); await C.fade(0, 500); }
};

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, noFoes: STORY.noFoes, shop: STORY.shop };
const GENTE = {
  lettoUd(N) {
    N('giudiceX', 24, 9.6, 'down', scena(giudice));
    N('arenZ', 28.6, 11.4, 'left', turns('uZ' + (detta('Z') ? 2 : 0) + (detta('B') ? 1 : 0) + (detta('N') ? 1 : 0), ...(detta('Z') ? [`arenZ n| È stretta giusta.
      nives n| È il mio mestiere.
      arenZ t| Lo so. Me lo ricordavo, e non sapevo di chi.`, `arenZ t| Quattro posti, ho chiesto. Adesso vi vedo in faccia tutti, e non so più come si fa a chiederlo.`] : detta('N') ? [`arenZ n| Quel dente. Norina. Che dente era?
      nives n| Uno davanti. Di sopra.
      arenZ t| ...Adesso fischierà, quando dice la esse.
      nives f| Moltissimo.`, `arenZ n| Voi continuate a rispondermi con delle persone. Io ho un numero solo.`] : detta('B') ? [`arenZ n| Quella minestra. Aveva un odore buono, da fuori.
      brando t| È avanzata. Quella sera ne è avanzato un piatto.
      arenZ n| Uno?
      brando t| Uno.`, `arenZ n| Sto bene in piedi. Ci sono abituato.`] : [`arenZ n| Non ce l'ho con voi. Ci tengo a dirlo.
      aren d| Volevi togliere quattro persone.
      arenZ n| Quattro *posti*.
      aren n| È la stessa cosa.
      arenZ t| No, no. I posti si contano. Le persone poi si dimenticano.`, `arenZ n| Quello laggiù, col cappello di latta... No. Mi sembrava. Scusate.`])));
    N('registroX', 20.8, 10, 'right', turns('uReg', `registroX n| Tengo il verbale. È la prima volta che scrivo mentre succede. Di solito copio dopo. È stancante. Le cose non stanno ferme.`, `registroX n| Il primo Numero era una persona, sa? Contava le teste, la sera, prima di chiudere la porta. Poi la gente è diventata tanta, e gli hanno dato un pallottoliere. Poi è rimasto solo il pallottoliere.`, `registroX n| La riga uno del mio libro è vuota. Sarà il margine.`));
    N('soldatoX', 30.8, 10.4, 'left', turns('uEnnio', `soldatoX n| Mi hanno fatto usciere. Non c'è una porta. Ma se ci fosse, la farei rispettare.`, `soldatoX n| Quello seduto lì ha la faccia di chi non ha mai avuto il cambio. Io la conosco, quella faccia.`));
    N('doraX', 18.8, 13.4, 'right', turns('uDora', `doraX n| Ce n'è un altro! Quello però è triste.
      arenX2 n| Un po'.
      doraX n| Io da grande quanti ne ho, di zii Aren?`, `doraX n| Ho guardato i pesci. Loro guardano noi. Secondo me pensano che siamo in un acquario.`, `doraX n| Dentro il pilone c'è un gatto. O un topo grosso. Ho sentito grattare.`));
    N('barcaiolaX', 38.4, 11, 'down', turns('uLor', `barcaiolaX a| Sai che cosa c'è, qui sotto? Remi. I miei remi! Undici! Davo la colpa ai turisti!`, `barcaiolaX n| L'acqua in piedi non mi piace. Una cosa che sta in piedi, prima o poi si siede.`));
    N('contadino', 13.6, 12.6, 'left', turns('uUgo', `contadino f| La dentiera va ancora bene. Ci ho trovato dentro un gambero, ma ci siamo messi d'accordo.`, `contadino n| Trecento anni di roba persa. Se ognuno si riprende la sua, stasera non si passa più dalla porta.`));
    N('bimba', 9.4, 12.4, 'down', turns('uLina', conto() ? `bimba r| Quarantuno scarpe! Tutte destre! Allora non ero io che le perdevo, è il fiume che le *collezionava*!` : `bimba r| Quarantuno scarpe! Tutte destre! Mamma diceva che le perdevo apposta!`, `bimba n| Ne regalo una a chi ha solo la sinistra. Conosci qualcuno?`));
    N('vecchiaX', 14.6, 10, 'right', turns('uTina', `vecchiaX n| Io e Tito siamo venuti a vedere. Lui dice che è il pavimento di casa nostra. In un certo senso.
      gemelloX n| La bussola punta giù.
      vecchiaX n| Giù dove, tesoro?
      gemelloX n| *Giù*.`, `vecchiaX n| Settant'anni a fare lo stesso guanto. A quel ragazzo coi capelli bianchi vorrei dire che poi passa. Però ci vuole l'altro guanto.`)); N('gemelloX', 15.8, 10.8, 'left', turns('uTito', `gemelloX n| Punta giù, verso il pilone. Non ha mai puntato giù.`));
    if (V()) { N('ione', 26.2, 13.8, 'up', detta('Z') ? turns('uIone2', `ione t| Lui di me si ricordava. Io di lui no. Non so se si chiede scusa, per una cosa così.`) : turns('uIone', `ione n| L'acqua, in piedi, fa una nota sola. Bassa. E sotto ce n'è un'altra, più piccola. Come qualcuno che canta contando.
      aren n| Da dove viene?
      ione n| Da sotto. Ma smette, se la ascolti.`, ...inPiu(), `ione n| Quel signore non mi guarda mai. Però si sposta, se ho il sole in faccia.`)); N('latta', 21.6, 14.4, 'up', turns('uLatta', `latta n| TRE AREN. NESSUNO DEI TRE HA FATTO COLAZIONE.\naren n| Come lo sai?\nlatta n| ESPERIENZA.`)); N('teo', 22.8, 15, 'up', turns('uTeo', `teo n| Quell'abaco, là dietro, funziona senza pietre e senza carica. Va avanti perché nessuno gli ha detto di smettere. Mi fa paura.`)); }
    else N('teo', 22.4, 14.6, 'up', turns('uTeoS', `teo n| Sono sceso solo per vedere il meccanismo. Latta è rimasto alla finestra. L'ho girato di qua, così segue.`, `teo n| Quell'abaco va senza pietre. Allora anche... No. Niente. Ogni tanto ci ricasco.`));
  },
  locandaUd(N) {
    if (V()) N('fosco', 7.6, 6.2, 'down', turns('uFosco', `fosco n| Il signore della camera di sopra ha rifatto il letto, signore. Molto bene. Come chi non pensa di tornarci.`, `fosco n| Ha pagato con un pezzo di gesso. L'ho messo in cassa. Non saprei dirle a quanto è il cambio.`));
    else { N('latta', 20, 5.6, 'left', turns('uLattaS', `| Latta è alla finestra, col suo tovagliolo sulle ginocchia. Teo l'ha girato verso il fiume, così segue l'udienza.`), { pose: 'spento' }); N('minatore', 7.6, 6.2, 'down', turns('uBerto', `minatore n| Il signore di sopra ha rifatto il letto. Così bene che ho pensato: questo non dorme. Questo si *allena* a dormire.`)); }
  },
  locandaNUd(N) {
    const x = { donna: [3.4, 7.2], contadino: [6.6, 7.8], minatore: [9.6, 7.6], fabbro: [8, 10.4] };
    for (const k of Object.keys(R.OSPITI)) { const o = R.OSPITI[k]; if (S.flags.posti?.[k]) N(k, o.x, o.y, o.d, R.ospite(k), SED); else N(k, ...x[k], 'up', R.ospite(k)); }
  },
  cimaUd(N) { const x = { arenM: [12, 15, 'up'], nives: [9.8, 13.6, 'up'], brando: [14.4, 12.8, 'left'], latta: [10, 10.6, 'right'] }; for (const k of R.salgono()) N(k, ...x[k], R.voce(k)); },
};
const VESTE = {
  lettoUd(st, act) { act(st.prop('portinaUd'), 'Guarda', C => D(C, `| Una porticina di legno, dentro il pilone del ponte. È chiusa. È alta un metro, e la maniglia è ancora più in basso di dove te l'aspetti.
    aren n| Eccellenza, questa?
    giudiceX n| È agli atti. «Una porta, chiusa.»
    aren n| E che cosa c'è dietro?
    giudiceX n| Non è agli atti.`)); },
  locandaUd(st, act) {
    act(st.prop('seggioUd'), 'Guarda lo sgabello', R.seggio);
    act(st.prop('postiUd'), 'Guarda il tavolo', C => D(C, `| Quattro sedie, e davanti a ogni sedia una cosa. Un mestolo. Una benda. Un tovagliolo piegato. Un pezzetto di gesso.${detta('B') || detta('N') ? '' : '\naren n| Il mestolo ha una tacca.\nbrando n| Tutti i mestoli hanno una tacca.\n| Però se lo rigira in mano un po\' troppo a lungo, e poi lo rimette esattamente dov\'era.'}`));
  },
  locandaNUd(st, act) { for (const id of ['tStufa', 'tPorta', 'tStorto', 'tAngolo']) act(st.prop(id), 'Il tavolo', scena(R.tavolo(id, siede))); act(st.prop('seggioUd'), 'Guarda lo sgabello', R.seggio); },
  lettiUd(st, act) { R.LETTI.forEach((l, i) => act(st.prop('letto' + i), `Vai da: ${l.chi}`, scena(R.letto(i)))); },
  cimaUd(st, act) { act(st.prop('funeUd'), 'La corda', scena(R.corda)); R.COSE22.slice(0, R.giro()).forEach(([k, x, y, t], i) => act(st.addProp(k, x, y, { id: 'cosaUd' + i, nofoot: 1 }), 'Guarda', C => D(C, t))); },
};
let mondo; const siede = k => { const e = mondo.ents.find(q => q.id === k || q.look === k), o = R.OSPITI[k]; if (e) { mondo.C.place(k, o.x, o.y, o.d); mondo.C.pose(k, 'sit'); } };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const Q = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, ...o) => Q.push({ look, x, y, dir, talk: tk, ...Object.assign({}, ...o) })); return Q; };
STORY.noFoes = m => qui() ? muto || !F('aula') || !!S.flags.altri : una.noFoes(m);
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); mondo = W; if (!muto) VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }); una.dress(m, W); };
Object.assign(OSSERVA, { [L]: { libreria: [`| Il libro di cucina è aperto alla voce «porzioni». Qualcuno ha cancellato il 22 e ha scritto: «vedi».`], stufa: [`| La stufa è accesa. Tira bene, adesso. Quest'inverno no.`] } });
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
STORY.dopo3 = async W => {
  ['aren', 'arenX2', 'brando', 'nives'].forEach((k, i) => { addMember(k, 22); Object.assign(S.roster[k], { wl: 7, arm: ['frac', 'frac', 'corazzaV', 'frac'][i] }); }); S.party = ['aren', 'arenX2', 'brando', 'nives']; healAll(); S.eroe = 'aren';
  W.enter(L, 11, 9.4, 'right', true); return W.run(scena(R.inizio));
};
