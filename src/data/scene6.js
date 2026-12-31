// La Capitana: dove e quando succedono le scene di story6.js. ATTENZIONE: contiene la trama di questa storia e quella di tutto il gioco.
import { S, addMember, healAll } from '../state.js';
import { T } from '../util.js';
import { STORY, D, F, set, turns, talk } from './story.js';
import './scene5.js';
import { palco } from './scene3.js';
import './looks6.js';
import './chars6.js';
import '../coreo6.js';
import './maps6.js';
import * as R from './story6.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
const { PALCHI6, NOMI6, FESTA, PASSI, VISITE } = R;
Object.assign(STORY.names, NOMI6);

let muto = false; // durante una scena gli abitanti li sceglie il palco
const P = o => palco({ buio: 1, ...o });
const solo = C => { for (const e of C.W.ents) if (e.fol) e.hidden = true; };
const lanterne = C => { for (const [x, y] of [[10, 13], [14, 13.4], [18, 13], [12, 24], [16, 24], [24.4, 17.2], [27.4, 17.2], [30.4, 17.2], [36, 15], [40, 15]]) C.addProp('corda', x, y); for (const [x, y] of [[11.5, 14.6], [16.5, 14.6], [20, 19], [34, 19.6], [37, 14]]) C.addProp('lanterna', x, y); C.addProp('falo', 9.5, 17.6); };
const gira = (C, id, cx, cy, fase) => { const e = C.W.get(id); if (!e) return; const n = 40; e.path = []; for (let k = 0; k < n * 40; k++) { const w = k / n * 6.283 + fase; e.path.push([(cx + Math.cos(w) * .62 + .5) * T, (cy + Math.sin(w) * .34) * T + 20]); } [e.x, e.y] = e.path[0]; e.wspd = 46; };
// Una stanza qualunque, arredata per la sera
const stanza = (togli, ...metti) => C => { C.W.stage.props = C.W.stage.props.filter(p => !togli.test(p.k)); for (const p of metti) C.prop(...p); };
const lastre = [['dragoK', 34, 9, 'left', { id: 'k1' }]];
Object.assign(PALCHI6, {
  neve: P({ map: 'neveI', x: 15, y: 54, dir: 'down', cam: [15, 52.6] }),
  cancello: P({ map: 'neveI', x: 15, y: 7, cam: [15, 5.4], cast: [['holtG', 15, 4.2, 'down']] }),
  cancello2: P({ map: 'primaI', x: 15, y: 7, cam: [15, 5.4], cast: [['holtG', 15, 4.2, 'down'], ['arenS', 16.4, 7.2, 'up']] }),
  carri: P({ map: 'boscoI', x: 14, y: 8.4, dir: 'right', cam: [13.6, 7.6], cast: [['soldato', 10.6, 7.4, 'right'], ['soldatessa', 17.4, 9.6, 'left'], ['soldato', 7.6, 6.6, 'right', { id: 'milite' }]], prima: C => { C.prop('carroP', 8.6, 9.2); C.prop('carroP', 10.4, 11.4); C.prop('barile', 6.8, 8.2); C.prop('lanterna', 12.4, 8.8); } }),
  arrivo: P({ map: 'ponteI', x: 4, y: 18.4, dir: 'right', cam: [6, 17] }),
  ballo: P({ map: 'ponteI', x: 21.4, y: 18.4, dir: 'right', cam: [24.6, 16.8], cast: [['aren', 27, 18, 'down'], ['ione', 27.8, 18, 'down'], ['nives', 20, 17.4, 'right'], ['bimba', 30, 18.8, 'left'], ['tommaso', 24.2, 17, 'right'], ['agata', 25, 17, 'right']], prima: C => { gira(C, 'aren', 27, 18.2, 0); gira(C, 'ione', 27, 18.2, 3.14); } }),
  dravec: P({ map: 'ponteI', x: 9, y: 28.8, dir: 'left', cam: [7, 27.8], cast: [['dravec', 5.2, 28.8, 'right'], ['imperiale', 4, 28.2, 'right', { id: 'i1' }], ['balestriere', 4, 29.6, 'right', { id: 'i2' }]] }),
  dravec2: P({ map: 'ponteI', x: 9, y: 28.8, dir: 'left', cam: [7, 27.8], cast: [['dravec', 5.2, 28.8, 'right', { pose: 'hurt' }]] }),
  calendario: P({ map: 'ufficioI', x: 5.6, y: 6.6, cam: [6.5, 5.6], cast: [['holt', 8, 6.6, 'left']], prima: solo }),
  casa: P({ map: 'ponteN', x: 37.4, y: 12.4, dir: 'up', cam: [37.4, 10.6], cast: [['ione', 38.2, 9.6, 'down'], ['aren', 36.6, 10, 'down']] }),
  s_holt: P({ map: 'forteI', x: 8.6, y: 22.6, dir: 'left', env: 'notte', cam: [7.4, 21.4], cast: [['holt', 5.6, 22.4, 'right']], prima: solo }),
  s_nives: P({ map: 'casavohl', x: 6.4, y: 7.4, dir: 'right', cam: [8, 6.4], cast: [['nives', 9.6, 7.4, 'left']], prima: C => { solo(C); stanza(/quadro|tavolo|scrivania/, ['pagliericcio', 12.2, 6.2], ['pagliericcio', 12.2, 8.6], ['cassa', 4.6, 4.6])(C); } }),
  s_aren: P({ map: 'forteI', x: 26, y: 21, dir: 'right', cam: [27.4, 19.6], cast: [['aren', 29, 21, 'left']], prima: solo }),
  s_lina: P({ map: 'ponteN', x: 15.6, y: 19.6, dir: 'left', cam: [14, 18], cast: [['bimba', 12.6, 19.8, 'right'], ['bimbo', 12.2, 18.8, 'right']], prima: C => { solo(C); for (let i = 0; i < 6; i++) C.prop('quadratino', 12.4 + i * .7, 20.7); } }),
  s_venn: P({ map: 'casaP', x: 10, y: 9.2, dir: 'left', env: 'internoN', cam: [8, 7], cast: [['tommaso', 6.2, 8.4, 'right'], ['agata', 8, 6.4, 'down']], prima: C => { solo(C); stanza(/lettino|stipite/, ['stufa', 13.6, 4])(C); } }),
  s_celeste: P({ map: 'casavohl', x: 7, y: 7.8, dir: 'right', cam: [8.5, 6.4], cast: [['celeste', 10.2, 7.8, 'left', { pose: 'sit' }]], prima: C => { solo(C); stanza(/quadro|scrivania/, ['vaso', 3, 4.4], ['lettino', 14, 4.4])(C); } }),
  s_brando: P({ map: 'locanda', x: 7.6, y: 6, dir: 'left', env: 'internoN', cam: [6.6, 5.6], cast: [['brando', 5, 6.2, 'right']], prima: C => { solo(C); stanza(/^$/, ['calderone', 3, 6.4])(C); } }),
  s_ione: P({ map: 'ponteN', x: 31.4, y: 22.6, dir: 'left', env: 'tramonto', cam: [30, 21], cast: [['ione', 29.4, 22.4, 'right']], prima: C => { solo(C); C.prop('cassa', 28.2, 23); } }),
  debito: P({ map: 'cellaI', x: 18.5, y: 25.6, cam: [18.5, 24] }),
  scacchi: P({ map: 'cellaI', x: 18.5, y: 7.4, cam: [18.5, 5.6], cast: [['ottavia', 18.8, 5.6, 'down', { solid: 0 }]] }),
  scacchi2: P({ map: 'cellaI', x: 18.5, y: 8, dir: 'down', cam: [18.5, 8], cast: [['gabelliere', 18.5, 10, 'up', { pose: 'hurt' }]] }),
  salita: P({ map: 'valicoI', x: 22, y: 32.4, cam: [22, 30.8] }),
  sarn: P({ map: 'valicoI', x: 24, y: 11.4, cam: [24, 9.4], cast: [['tribuno', 24, 8, 'down'], ['kasimir', 25.6, 8.2, 'down'], ['dragoK', 20, 8.6, 'right', { id: 'k2' }], ...lastre.map(([l, , , d, o]) => [l, 28.4, 8.6, d, o])], prima: C => { C.prop('tavolo', 24.8, 7); C.prop('tenda', 19, 6); C.prop('bracere', 22, 7.4); } }),
  sarn2: P({ map: 'valicoI', x: 24, y: 11.4, cam: [24, 9.4], cast: [['tribuno', 24, 8.6, 'down'], ['kasimir', 25.6, 8.8, 'down']], prima: C => { C.prop('macerie', 28, 7.4); C.prop('macerie', 20, 7); } }),
  vigiliaI: P({ map: 'ufficioI', x: 6.5, y: 7, cam: [6.5, 5.8] }),
  zero: P({ map: 'ponteN', x: 22, y: 18.8, dir: 'right', cam: [23, 17], cast: [['piero', 24.4, 19, 'left'], ['soldato', 25.4, 17.4, 'left'], ['soldato', 25.6, 19.6, 'left', { id: 'milite' }], ['soldatessa', 18.6, 17, 'right']], prima: C => { C.prop('barricata', 29, 17.6); C.prop('barricata', 29, 19.4); } }),
  zero2: P({ map: 'ponteN', x: 24, y: 18.6, dir: 'right', cam: [25, 17], cast: [['soldato', 27.4, 19.6, 'right'], ['soldato', 27.6, 17.6, 'right', { id: 'milite' }], ['soldatessa', 34, 17, 'left']], prima: C => { C.prop('barricata', 29, 17.6); C.prop('barricata', 29, 19.4); C.prop('macerie', 31, 18.6); } }),
  mulino: P({ map: 'ponteN', env: 'grigio', x: 37.4, y: 12.2, cam: [37.4, 10], cast: [['aren', 37.1, 9.2, 'down', { pose: 'sit' }], ['ione', 38, 9.2, 'down', { pose: 'sit' }]] }),
  mulino2: P({ map: 'ponteN', env: 'grigio', x: 37.4, y: 12, dir: 'down', cam: [37.4, 11.4], cast: [['aren', 37.1, 9.2, 'down', { pose: 'sit' }], ['ione', 38, 9.2, 'down', { pose: 'sit' }], ['campanaro', 37.6, 13.8, 'up', { pose: 'sit' }]] }),
  cento: P({ map: 'primaI', x: 15, y: 53.4, dir: 'up', cam: [15, 52] }),
  bambino: P({ map: 'primaI', x: 19.4, y: 27.6, dir: 'right', cam: [21, 26], cast: [['arenB', 22.4, 26.6, 'left', { pose: 'sit' }]], prima: C => { C.prop('sasso', 23.4, 26.8); } }),
  lezione: P({ map: 'forteI', x: 26, y: 21, dir: 'right', env: 'mattina', cam: [27.4, 19.6], cast: [['arenS', 28.6, 21, 'left'], ['cuoco', 24, 17, 'down']] }),
  decisione: P({ map: 'ufficioI', x: 6.5, y: 3.4, dir: 'down', cam: [6.5, 5], prima: C => { C.prop('candelabro', 9.6, 5); } }),
  ultima: P({ map: 'ufficioI', x: 6.5, y: 3.2, dir: 'down', env: 'interno', cam: [6.5, 5], cast: [['aren', 6.1, 6.6, 'up'], ['nives', 7.4, 7, 'up']] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Q = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Q); } finally { muto = false; C.post('wave', 0); }
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } else C.W.sync(); C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const AL_FORTE = ['ufficioI', 6.5, 7.4, 'up'];

// ---------------------------------------------------------------- Il calendario: dieci tappe, dalla prima neve all'ultimo giorno
const TAPPE = [[88, 'casa'], [81, 'sera'], [70, 'sera'], [60, 'debito'], [52, 'sera'], [41, 'sera'], [30, 'valico'], [19, 'sera'], [8, 'sera'], [1, 'zero']];
export const tappa = () => TAPPE[S.flags.tappa || 0];
const GIORNI = { casa: 'Ponteluce, la casa vicino al mulino', debito: 'Portoventa, la Casa del Debito', valico: 'Il Valico di Brina', zero: 'L\'ultimo quadratino' };
const avanti = () => { S.flags.tappa = (S.flags.tappa || 0) + 1; };
const obiettivo = C => { const [g, k] = tappa(); C.obj(k === 'sera' ? `Mancano ${g} giorni. Guarda il calendario e scegli con chi passare la sera` : k === 'zero' ? 'Manca un giorno. Quando sei pronta, guarda il calendario' : `Mancano ${g} giorni. Guarda il calendario quando sei pronta a partire`); };
async function calendario(C) {
  if (F('vigilia6')) { if (await C.choose('Manca una notte. Poi il ponte, fino al tramonto. Da qui non si torna indietro.', ['È ora', 'Non ancora'])) return; return scena(async Q => { avanti(); await R.zero(Q); })(C); }
  const [g, k] = tappa(), n = S.flags.tappa || 0;
  if (k === 'sera') {
    const L = Object.entries(VISITE).filter(([id, v]) => v[1] <= n && !S.flags.viste?.[id]); const r = await C.choose(`Mancano ${g} giorni. Una sera libera. Con chi la passi?`, [...L.map(([, v]) => v[0]), 'Non ancora']); if (!L[r]) return;
    return scena(async Q => { await R.visita(Q, L[r][0]); avanti(); obiettivo(Q); }, AL_FORTE)(C);
  }
  if (await C.choose(`Mancano ${g} ${g === 1 ? 'giorno' : 'giorni'}. ${GIORNI[k]}.`, [k === 'zero' ? 'Si fa il punto' : 'Si parte', 'Non ancora'])) return;
  if (k === 'casa') return scena(async Q => { await R.casa(Q); avanti(); obiettivo(Q); }, AL_FORTE)(C);
  if (k === 'debito') return scena(R.debito)(C);
  if (k === 'valico') return scena(R.salita)(C);
  return scena(async Q => { await R.vigiliaI(Q); set('vigilia6'); Q.obj('È l\'ultima notte. Quando sei pronta, guarda il calendario'); }, AL_FORTE)(C);
}

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const GENTE = {
  ponteI(N) {
    if (F('festa')) return; N('tommaso', 11, 15.6, 'right', turns('tommaso', ...FESTA.tommaso)); N('agata', 12.4, 15.8, 'left', turns('agata', ...FESTA.agata)); N('piero', 21, 21.2, 'up', turns('piero', ...FESTA.piero)); N('oste', 15.6, 9.6, 'down', turns('osteI', ...FESTA.oste)); N('bimba', 17, 20.6, 'down', turns('linaI', ...FESTA.bimba), { wander: 2 }); N('minatore', 13.4, 20.4, 'left', turns('bertoI', ...FESTA.minatore)); N('mercante', 11.5, 20.9, 'down', async C => { await turns('adaI', ...FESTA.mercante)(C); await C.shop('bivio'); }, { verb: 'Compra' }); N('celeste', 38.9, 23.2, 'right', turns('celesteI', ...FESTA.celeste)); N('brando', 7.6, 17.8, 'right', turns('brandoI', ...FESTA.brando)); N('donna', 36.4, 19, 'left', talk('donna f| Una lanterna per ogni persona che manca. Poi si lasciano andare sul fiume. Così sanno la strada.')); N('bimbo', 34.8, 19.6, 'right', talk('bimbo n| Da grande voglio fare il soldato! O il fornaio! O il ponte!'));
    if (!F('ballo')) { N('aren', 27, 18.2, 'right', null, { solid: 0 }); N('ione', 27.8, 18.2, 'left', null, { solid: 0 }); } else { N('aren', 28, 18.8, 'right', talk(`aren n| Capitana! La sua treccia... no, niente. Le sta bene.\nione f| Uno, due, tre. Conta, non parlare.\naren g| Capitana, mi salvi.\nilaria f| No, esploratore. Conti.`)); N('ione', 29, 18.8, 'left', talk('ione f| Ha pestato solo un piede, stavolta. Il mio. Però solo uno.')); }
  },
  forteI(N) {
    if (F('vigilia6')) {
      N('soldato', 15, 25, 'right', turns('darioV', `soldato n| Petra ha detto che domani mi sta accanto. L'ha detto come se fosse un rimprovero.\nilaria f| Lo è. Le stia dietro.`)); N('soldatessa', 20, 25, 'left', turns('petraV', `soldatessa n| Capitana, com'è, domani?\nilaria n| Lungo.\nsoldatessa n| Va bene. Mi porto un panino.`));
      N('cuoco', 8.5, 19.6, 'down', async C => { await turns('ferrandoV', `cuoco n| Ho fatto la minestra per sessanta. Siamo in trenta. Domani sera avranno fame per due.\nilaria t| Domani sera. Sì.`)(C); await C.shop('bivio'); }, { verb: 'Provviste' }); N('fabbro', 25.6, 11.4, 'down', turns('minaV', `fabbro n| Stanotte ho lasciato la fucina accesa. Chi non dorme viene qui, si scalda le mani e fa finta di avere una spada da aggiustare.\nfabbro n| Ne ho già aggiustate undici. Erano tutte a posto.`)); return;
    }
    N('soldato', 15, 25, 'right', turns('darioI', `soldato n| Alt! Parola d'ordine.\nilaria n| L'ho scelta io, Dario.\nsoldato n| ...Risposta esatta.`, `soldato n| La divisa rossa teneva caldo, però. Non lo dica a Holt.`)); N('soldatessa', 20, 25, 'left', turns('petraI', `soldatessa n| Dicono che lei sappia già tutto quello che succederà.\nilaria n| Dicono male.\nsoldatessa n| Peccato. Volevo sapere del rancio.`, `soldatessa f| Dario mi ha chiesto di ballare, alla festa. Gli ho detto di no due volte. La terza no.`));
    N('cuoco', 8.5, 19.6, 'down', async C => { await turns('ferrandoI', `cuoco n| Due piatti anche stasera, capitana?\nilaria n| ...Vediamo.\ncuoco s| «Vediamo»? Mi devo sedere.`, `cuoco n| Il sergente entra di notte a mettere croste nella pentola. Crede che non lo sappia.`)(C); await C.shop('bivio'); }, { verb: 'Provviste' });
    N('fabbro', 25.6, 11.4, 'down', turns('minaI', `fabbro n| Ho ferrato venti cavalli. Con gli zoccoli scoperti, stavolta. Gente meno strana, i soldati.`, `fabbro n| Quella sua spada. L'ha affilata qualcuno che le voleva bene.\nilaria n| L'ho affilata io.\nfabbro n| Ah. Allora qualcuno le ha insegnato.`));
  },
  cellaI(N) { if (!F('ottaviaI')) N('ottavia', 18.8, 5.6, 'down', null, { solid: 0 }); },
  valicoI(N) { if (!F('valico')) { N('tribuno', 24, 7.4, 'down', null); N('kasimir', 25.6, 7.6, 'down', null); } },
  primaI(N) { if (!F('bambino')) N('arenB', 22.4, 26.6, 'left', null); N('holtG', 15, 4.2, 'down', talk('holtG n| Buongiorno. Cerca qualcuno?\nilaria n| Fra un momento, sergente.')); },
};
const qui = () => S.storia === 'capitana'; // le altre storie a parte hanno i loro file
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? false : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
// Cartelli e piccole cose da guardare
Object.assign(CARTELLI, {
  boscoI: [`| «A nord: Forte Falco. Visite: no. Reclute: sempre.» L'ha scritto lei, in un anno in cui era di buon umore.`, `| «A est: Ponteluce. Ponte, locanda, mulino.» Qualcuno ha aggiunto a coltello: «In quest'ordine, se avete sete.»`],
  ponteI: [`| «Benvenuti a Ponteluce. Il ponte regge, la locanda pende.» Qualcuno ci ha appeso una lanterna. Di solito, a quest'ora, il cartello è già cenere.`, `| «A nord: Miniera di Ponteluce. Casco obbligatorio.» Il casco lo porta un ragazzino, in piazza. Balla con quello in testa.`],
  ponteN: [`| «Benvenuti a Ponteluce.» La neve copre il resto.`, `| «A nord: Miniera di Ponteluce.»`],
  forteI: [`| «A sud: Bosco dei Sussurri. Oltre il bosco: Ponteluce.» C'è ancora scritto «Ponteluce». Le piace passare di qui, e controllare.`],
});
Object.assign(OSSERVA, {
  ufficioI: { libreria: [`| In mezzo ai manuali di tattica c'è un libro di fiabe. Lo compra in ogni mondo. In ogni mondo manca la stessa pagina.`, `| I registri della Compagnia. Holt scrive tutto. Anche le volte che lei dimentica di mangiare. Ha una colonna apposta.`], stendardoB: [`| Il falco della Compagnia. L'ha disegnato una bambina di sette anni. Nessuno gliel'ha mai chiesto, e lei non l'ha mai detto.`] },
  forteI: { statua: [`| «Chi cade, lo si rialza.» L'aveva proposto lei come motto. Holt voleva «Chiudere la porta».`] },
  ponteI: { pozzo: [`| Sul bordo del pozzo qualcuno ha lasciato una fetta di pane con l'uva. Bruciata sotto.`], mulino: [`| La ruota gira piano. Se si ascolta bene, ogni sei giri salta un colpo. Una volta ci si addormentava, con quel colpo che mancava.`] },
  valicoI: { carrello: [`| Un carrello pieno di coperte. Su ognuna, un numero. Su una, un nome ricamato male: «Ivo».`] },
});
const VESTE = {
  neveI(st, act) { act(st.prop('carro'), 'Guarda', R.carro); act(st.prop('fienile'), 'Guarda la porta', R.fienile); },
  primaI(st, act, W) {
    act(st.prop('carro'), 'Guarda', talk('| Il carro è ancora qui, senza la neve sopra. Sotto il telo c\'è posto per una persona, se la persona ha sei anni.')); act(st.prop('fienile'), 'Guarda la porta', talk('| VESK. La V è un po\' più grande delle altre lettere. Non ha mai voluto sapere di chi fosse. È gentile, prendere in prestito un nome senza fare domande.'));
    if (F('bambino') && !muto) W.add({ look: 'arenS', x: W.hero.x / T - .5, y: W.hero.y / T, solid: 0, fol: 1, a: 0, spd: 104 });
  },
  ponteI(st, act, W) { lanterne({ addProp: (...a) => st.addProp(...a) }); if (!muto && !F('ballo')) { gira({ W }, 'aren', 27, 18.2, 0); gira({ W }, 'ione', 27, 18.2, 3.14); } },
  ufficioI(st, act) { if (!F('calendario')) return; for (let i = 0; i < 8; i++) st.addProp('quadratino', 3 + i * 1, 3.6 + (i % 2) * .1); act(st.prop('scrivania') || st.props.find(p => p.k === 'scrivania'), 'Calendario', calendario); },
  cellaI(st, act) {
    const g = st.prop('grata'); if (F('grataI')) st.swap('grata', 'grata1'); else act(g, 'Apri', C => R.grata(C).then(() => { if (F('grataI')) g.act = null; }));
    const k = st.addProp('cartello', 30, 14.4, { id: 'gancio' }); if (!F('chiave')) act(k, 'Guarda', async C => { await R.chiave(C); k.act = null; });
  },
  valicoI(st) { st.addProp('tavolo', 24.8, 6.4); st.addProp('tenda', 19, 6); st.addProp('bracere', 22, 7.4); },
};
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); if (VESTE[m] || GENTE[m] || m === 'boscoI') una.dress(m, W); };
Object.assign(STORY.enter, { ponteI: () => !F('arrivo') && scena(R.arrivo) });
const passo = (i, y) => ({ x: 0, y, w: 30, h: 2, if: () => !F('passo' + i), run: async C => { set('passo' + i); await D(C, PASSI[i]); } });
Object.assign(STORY.zones, {
  neveI: [passo(0, 46), passo(1, 37), passo(2, 24), passo(3, 14), { x: 10, y: 3, w: 10, h: 5, if: () => !F('neve'), run: scena(R.forte1) }],
  ponteI: [{ x: 21, y: 16, w: 3, h: 6, if: () => !F('ballo'), run: scena(R.ballo) }, { x: 2, y: 22.4, w: 9, h: 8, if: () => F('ballo') && !F('festa'), run: scena(R.dravec, AL_FORTE) }],
  cellaI: [{ x: 16, y: 4, w: 6, h: 5, if: () => !F('ottaviaI'), run: scena(async C => { await R.scacchi(C); avanti(); obiettivo(C); }, AL_FORTE) }],
  valicoI: [{ x: 14, y: 5, w: 20, h: 6, if: () => !F('valico'), run: scena(async C => { await R.sarn(C); avanti(); obiettivo(C); }, AL_FORTE) }],
  primaI: [{ x: 14, y: 23, w: 12, h: 7, if: () => !F('bambino'), run: scena(R.bambino) }, { x: 10, y: 3, w: 10, h: 5, if: () => F('bambino'), run: scena(R.forte2) }],
});
// L'avvio: la chiama capitana.js, a partita appena creata
STORY.capitana = async W => {
  addMember('ilaria', 22); Object.assign(S.roster.ilaria, { wl: 5, arm: 'mantello', acc: 'spilloro' }); healAll(); S.flags.sembra = 'ilariaB'; W.enter('neveI', 15, 54, 'down', true); return W.run(scena(R.neve));
};
