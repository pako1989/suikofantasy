// Un coperto in più: dove e quando succedono le scene di story27.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, talk } from './story.js';
import './scene26.js';
import { palco } from './scene3.js';
import './looks27.js';
import './chars27.js';
import '../coreo27.js';
import './maps27.js';
import * as R from './story27.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
const { PALCHI27, NOMI27, VOCI27, COSE27, giorno } = R;
Object.assign(STORY.names, NOMI27);
const qui = () => S.storia === 'coperto', T = 'trattCu', P = 'passoCu', N0 = 'internoN';

let muto = false; // durante una scena gli abitanti li sceglie il palco
const pal = o => palco({ buio: 1, ...o, prima: C => { for (const e of C.W.ents) if (e.fol) e.hidden = true; o.prima?.(C); } });
const cre = (look, k, x, y, dir, id) => C => C.spawn(look, x, y, dir, { cre: k, id, solid: 0 }), insieme = (...L) => C => L.forEach(f => f(C));
const airone = cre('olgaCu', 'aironeCu', 19.8, 9.6, 'left', 'airone'), notte = o => pal({ map: T, env: N0, x: 8, y: 6, dir: 'right', cam: [11.4, 8], ...o });
Object.assign(PALCHI27, {
  arrivo: pal({ map: P, x: 22, y: 13, dir: 'up', cam: [22, 11.4], cast: [['foscaCu', 23.8, 12, 'left'], ['corradoCu', 20, 13.4, 'right']] }),
  cucina: pal({ map: T, x: 6, y: 5.6, dir: 'right', cam: [8.6, 6.8], cast: [['corradoCu', 10.2, 7, 'left']] }),
  notte1: notte({ cast: [['tappoCu', 13.4, 9.4, 'left']], prima: airone }),
  mattina: pal({ map: P, env: 'mattina', x: 22, y: 10.4, dir: 'down', cam: [22, 10.6], cast: [['corradoCu', 23.4, 12, 'up']] }),
  notte2: notte({ cast: [['tappoCu', 13.6, 9, 'left']], prima: airone }),
  mattina3: pal({ map: P, env: 'mattina', x: 21, y: 15.6, dir: 'down', cam: [22, 16.4], cast: [['corradoCu', 23, 16.6, 'left'], ['foscaCu', 21, 18.2, 'up']] }),
  notte3: notte({ cast: [['tappoCu', 10.4, 9.4, 'right']], prima: airone }),
  mattina4: pal({ map: T, env: 'mattina', x: 8, y: 6.4, dir: 'right', cam: [11, 7.6], cast: [['olgaCu', 10.2, 5.4, 'down'], ['corradoCu', 13.8, 8.2, 'left']] }),
  notte4: notte({ cast: [['tappoCu', 9.6, 9.4, 'right'], ['corradoCu', 8.6, 8, 'right'], ['olgaCu', 8, 4.8, 'down']], prima: insieme(cre('olindoCu', 'orsoCu', 6, 8.8, 'right', 'orsoN'), cre('zaffiraCu', 'volpeCu', 13.4, 8.4, 'left', 'volpeN'), cre('learcoCu', 'civettaCu', 18, 7.8, 'left', 'civettaN'), cre('adeleCu', 'istriceCu', 15, 11, 'left', 'istr1'), cre('egidioCu', 'istriceCu', 12.6, 11.4, 'right', 'istr2')) }),
  penna: notte({ soli: 1, x: 16, y: 9, cam: [15, 8.6], cast: [['olgaCu', 12, 8.6, 'right'], ['tappoCu', 14, 11.2, 'right'], ['corradoCu', 9.6, 9, 'right']], prima: cre('tessaCu', 'uccelloCu', 17, 9.4, 'left', 'uccello') }),
  tavola: pal({ map: P, x: 17, y: 12.2, dir: 'down', cam: [19, 13.4], cast: [['olgaCu', 19, 11.8, 'down'], ['zaffiraCu', 21.2, 12.4, 'left'], ['learcoCu', 23.4, 12.6, 'left'], ['adeleCu', 20.4, 15.8, 'up'], ['egidioCu', 22, 15.8, 'up'], ['foscaCu', 24.6, 15, 'left'], ['olindoCu', 16.2, 15.8, 'up'], ['corradoCu', 18, 15.9, 'up']], prima: C => { for (const x of [15.6, 18, 20.4, 22.8]) C.prop('tavolaCu', x, 14.4); } }),
  bussa: notte({ x: 11, y: 9.4, dir: 'down', cam: [11, 9.6], cast: [['tappoCu', 8.4, 8.6, 'right'], ['olgaCu', 7, 6, 'down'], ['cappottoCu', 11, 11.8, 'up']] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const NOTTI = [null, R.notte1, R.notte2, R.notte3, R.notte4], MATTINE = [null, null, R.mattina2, R.mattina3, R.mattina4];
// Il lume: chiude il giorno e apre la notte. Prima dell'ultima si avvisa di chi manca nel registro
const lume = async C => {
  if (F('vegliaCu')) { if (await C.choose('Fuori schiarisce. Spegnere il lume?', ['Spegnilo', 'Ancora un momento'])) return; return scena(async Z => { await Z.fade(1, 500); await R.mattina4(Z); healAll(); }, [T, 9, 6.4, 'right'])(C); }
  const g = giorno(), manca = g === 4 && R.esatti() < 4 ? ' Qualcosa, nel registro, non torna ancora.' : '';
  if (await C.choose(g === 4 ? `È l'ultima notte. Dopo non si torna indietro.${manca}` : 'Accendere il lume e aspettare mezzanotte?', ['Accendi', 'Non ancora'])) return;
  C.sfx('fire'); if (g === 4) return scena(R.notte4)(C); await scena(async Z => { await Z.fade(1, 600); await NOTTI[g](Z); healAll(); if (g < 3) { await Z.fade(1, 700); await MATTINE[g + 1](Z); } }, g < 3 ? [P, 22, 11, 'down'] : [T, 9, 6.4, 'right'])(C);
};

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const parla = k => C => VOCI27[k]()(C);
const GENTE = {
  passoCu(N) {
    N('olindoCu', 6.4, 15.4, 'down', parla('olindoCu')); N('zaffiraCu', 38, 15, 'down', parla('zaffiraCu')); N('learcoCu', 12, 29, 'down', parla('learcoCu')); N('adeleCu', 32.6, 28.6, 'right', parla('adeleCu')); N('egidioCu', 38, 28.6, 'left', parla('egidioCu')); N('foscaCu', 26.6, 19.6, 'down', parla('foscaCu'));
    if (giorno() === 1) N('corradoCu', 18, 13, 'right', talk(`corradoCu n| Domani, se vuoi, andiamo a castagne. Stasera chiudi bene. ...Il pranzo mi ha messo fame.`));
    if (giorno() > 1) N('tappoCu', 28.4, 10.6, 'left', R.ciotola, { cre: 'tassoCu', id: 'tasso', name: 'Il tasso' });
  },
  trattCu(N) { if (F('vegliaCu') || giorno() === 4) N('olgaCu', 11.4, 4.8, 'down', parla('olgaCu')); },
};
const RACCOLTA = { ricciCu: ['castagna', 'Raccogli', R.castagne], fungaiaCu: ['fungo', 'Raccogli', R.funghi], arniaCu: ['miele', 'Prendi il miele', R.miele], erbeCu: ['erbe', 'Raccogli', R.erbe] };
const VESTE = {
  passoCu(st, act) { act(st.prop('cestaCu'), 'Guarda', R.croste); act(st.prop('cotognoCu'), 'Guarda', R.cotogno); act(st.prop('ciotolaCu'), 'Guarda', R.ciotola); for (const k in COSE27) act(st.prop(k), 'Guarda', talk(COSE27[k])); },
  boscoCu(st, act) {
    for (const k in RACCOLTA) { const [cosa, l, run] = RACCOLTA[k]; if (!R.ho(cosa)) act(st.prop(k), l, scena(async C => { await run(C); st.prop(k).act = null; })); }
    if (giorno() < 3) st.props = st.props.filter(p => p.k !== 'ormeCu'); else if (!F('ormeCu')) act(st.prop('ormeCu'), 'Guarda le orme', scena(async C => { await R.orme(C); st.prop('ormeCu').act = null; }));
  },
  trattCu(st, act) { act(st.prop('lumeCu'), F('vegliaCu') ? 'Spegni il lume' : 'Accendi il lume', lume); act(st.prop('bancoRCu'), 'Il registro', R.registro); act(st.prop('fornelliCu'), 'Guarda', C => D(C, `| In dispensa: ${R.dispensa().map(k => R.nomeCosa(k)).join(', ')}.`)); act(st.prop('ultimaCu'), 'Guarda', talk(() => F('veritaCu') ? `| L'ultima tavola. La lampada è ancora accesa. Non aspetta più nessuno: fa luce e basta.` : `| L'ultima tavola. La lampada resta accesa anche di giorno. Sulla sedia c'è una piuma grigia.`)); },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => !qui() ? una.env?.(m) : m === T && F('vegliaCu') ? N0 : m === P && giorno() === 4 ? 'tramonto' : null; STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => { if (!qui()) return una.exit?.(m, to); if (m === P && to === 'boscoCu' && giorno() === 1) return C => D(C, `tessaCu n| Il bosco. Da sola, con una bestia in giro. No. Domani, con Corrado.`); if (m === T && F('vegliaCu')) return C => D(C, `tessaCu n| È ancora buio. Meglio aspettare l'alba, dentro.`); return null; };
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); if (!muto) VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
Object.assign(CARTELLI, { passoCu: [`| «Passo Tardivo, 1240 metri. Trattoria (di notte). Locanda (di giorno). Bestia (a vostro rischio).»`] });
Object.assign(OSSERVA, {
  trattCu: { tavolaCu: [`| Due piatti, un bicchiere. La tovaglia è rammendata con un filo di pelo.`], libreria: [`| Quarant'anni di ricette. Nessuna ha un titolo. Solo: «per lui», «per lei», «per quello grosso».`], stufa: [`| La stufa. Davanti c'è un cuscino, consumato da qualcosa di piccolo.`] },
  passoCu: { bancarella: [`| Il banco di Fosca: olio, candele, acciughe. Un cartello dice «Non si fa credito». Sotto, più piccolo: «Quasi mai».`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.coperto = async W => { addMember('tessaCu', 8); healAll(); W.enter(P, 22, 13, 'up', true); return W.run(scena(R.arrivo, [P, 22, 11, 'down'])); };
