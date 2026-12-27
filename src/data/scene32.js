// Traslochi celesti: dove e quando succedono le scene di story32.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F } from './story.js';
import './scene31.js';
import { palco } from './scene3.js';
import './looks32.js';
import './chars32.js';
import '../coreo32.js';
import './maps32.js';
import * as R from './story32.js';
const { PALCHI32, NOMI32, VOCI32, COSE, K, aBordo, caduto, tappa, guarda } = R;
Object.assign(STORY.names, NOMI32);
const qui = () => S.storia === 'trasloco', B = 'bordoTc', V = 'mulinelloTc', Z0 = 'monteTc', P = 'pratoTc';
// Dove finiscono le cose cadute, e dove stanno quelle ancora a bordo
const CADUTE = { [V]: [0, [[17.6, 18.4], [22.8, 18], [25.4, 14], [13.4, 16.4]]], [Z0]: [1, [[22, 16.4], [16.4, 17.6], [25, 17.4], [12.4, 12.4]]], [P]: [2, [[12.4, 14.4], [24.6, 14.6], [21, 18.6], [27, 17]]] };
const STIVA = { piano: ['pianoTc', 5.6, 6.2], nonno: ['nonnoTc', 18.4, 5.4], armadio: ['armadioTc', 9.2, 5.4], cassaforte: ['cassaforteTc', 19.6, 9.8], vasca: ['vascaTc', 16, 5.6], divano: ['divanoTc', 6, 10.2], pendola: ['pendolaTc', 4.4, 7.8], lampadario: ['lampadarioTc', 15.4, 11], ritratto: ['ritrattoTc', 20.8, 7], servizio: ['servizioTc', 9.6, 10.6] };

let muto = false; // durante una scena la gente la sceglie il palco
const oca = (x, y, dir = 'right') => Z => Z.spawn('novizioTc', x, y, dir, { cre: 'ocaTe', id: 'oca', solid: 0 });
const pal = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C);
const DITTA = (x, y) => [['zanobiTc', x, y, 'right'], ['isauraTc', x + 3.6, y - .4, 'left']];
const vicino = Z => Z.W.stage.addProp('palloneBTc', 25, 10, { id: 'palloneB', nofoot: 1 });
Object.assign(PALCHI32, {
  villa: pal({ map: 'villaTc', x: 19, y: 14.4, dir: 'left', cam: [18.6, 12], cast: [['isauraTc', 16.6, 14, 'right'], ['zanobiTc', 20.8, 15.4, 'left']], prima: oca(25.6, 15.4, 'left') }),
  ufficiali: pal({ map: 'villaTc', x: 19, y: 14.4, dir: 'down', cam: [18, 14.4], cast: [['isauraTc', 16.6, 14, 'down'], ['zanobiTc', 21.2, 14.8, 'down'], ['bolliTc', 18, 18.2, 'up'], ['lambertoTc', 20.2, 18.6, 'up'], ['praticanteTc', 15.6, 18.8, 'up', { id: 'p1' }], ['praticanteTc', 14, 17.8, 'right', { id: 'p2' }]], prima: oca(25.6, 15.4, 'left') }),
  bordo: pal({ map: B, x: 12.4, y: 8.8, dir: 'left', cam: [12, 7.6], cast: [['zanobiTc', 10.4, 8.4, 'right'], ['isauraTc', 14.6, 8.4, 'left']], prima: oca(17, 9, 'left') }),
  mulinello: pal({ map: V, x: 11, y: 17, dir: 'right', cam: [11.6, 15.4], cast: [['zanobiTc', 9.2, 17.6, 'right'], ['isauraTc', 10.2, 15.8, 'right'], ['mugnaiaTc', 13.4, 16.6, 'left']], prima: oca(8, 18.4) }),
  nuboli: pal({ map: V, x: 30, y: 12.4, dir: 'right', cam: [31, 10], cast: [['zanobiTc', 31.8, 12.6, 'up'], ['isauraTc', 28.6, 13.2, 'right']], prima: Z => { for (const [x, y, i] of [[33.6, 10.8, 1], [34.6, 12.4, 2], [28.8, 10.6, 3]]) Z.spawn('novizioTc', x, y, 'left', { cre: 'nuboloTc', id: 'nu' + i, solid: 0 }); } }),
  tempesta: pal({ map: B, env: 'piovaP', x: 12.4, y: 8.8, dir: 'left', cam: [12, 7.6], cast: [['zanobiTc', 10.4, 8.4, 'right'], ['isauraTc', 14.6, 8.4, 'left']], prima: oca(17, 9, 'left') }),
  monte: pal({ map: Z0, x: 12, y: 16.6, dir: 'right', cam: [15.4, 13.4], cast: [['zanobiTc', 10.2, 17, 'right'], ['isauraTc', 11, 15.2, 'right'], ['zittoTc', 18, 13.4, 'left'], ['novizioTc', 20, 14, 'left']], prima: oca(9, 18) }),
  erba: pal({ map: Z0, x: 29.6, y: 16.4, dir: 'left', cam: [28, 14.4], cast: [['isauraTc', 27.4, 16.4, 'right'], ['zanobiTc', 31.2, 16.8, 'left']] }),
  abbordaggio: pal({ map: B, x: 12.4, y: 9, dir: 'right', cam: [15, 7.6], cast: [['zanobiTc', 10.6, 8.6, 'right'], ['isauraTc', 11.4, 10.6, 'right'], ['bolliTc', 17.4, 8.2, 'left'], ['lambertoTc', 18.8, 9.2, 'left']], prima: Z => { vicino(Z); oca(13.2, 11)(Z); } }),
  dopoAbbordaggio: pal({ map: B, x: 14, y: 8.8, dir: 'right', cam: [15, 7.6], cast: [['zanobiTc', 11.6, 8.4, 'right'], ['isauraTc', 13, 10.6, 'right'], ['bolliTc', 16.4, 8.4, 'left'], ['lambertoTc', 18.4, 9, 'left']], prima: Z => { vicino(Z); oca(14.6, 11, 'right')(Z); } }),
  prato: pal({ map: P, x: 10.6, y: 16.6, dir: 'right', cam: [14.6, 13.4], cast: [['isauraTc', 12, 15.6, 'right'], ['zanobiTc', 9, 17.6, 'right'], ['bolliTc', 6.8, 19, 'right']], prima: oca(13.4, 17.6) }),
  porta: pal({ map: P, x: 18, y: 12.6, dir: 'right', cam: [19.4, 10.6], cast: [['isauraTc', 19.4, 11.6, 'up'], ['zanobiTc', 16.4, 13, 'right'], ['bolliTc', 22.6, 13, 'left'], ['lambertoTc', 25.4, 13.6, 'left']], prima: oca(20.8, 13.4, 'left') }),
  casetta: pal({ map: P, x: 18, y: 12.6, dir: 'right', cam: [19.6, 11.2], cast: [['isauraTc', 20, 12.2, 'left'], ['zanobiTc', 16.4, 13, 'right'], ['bolliTc', 22.6, 12.8, 'left'], ['lambertoTc', 23.8, 14.2, 'left']], prima: Z => { Z.W.stage.addProp('cassettoTc', 26, 13.4, { id: 'cassetto' }); oca(20.8, 14, 'left')(Z); } }),
  finVilla: pal({ map: 'villaTc', x: 21, y: 14, dir: 'left', cam: [18.6, 12], cast: [['isauraTc', 18, 12.6, 'down'], ['lambertoTc', 16, 13.6, 'right'], ['zanobiTc', 22.6, 15, 'left'], ['bolliTc', 20, 16, 'up'], ['mugnaiaTc', 14, 15.4, 'right'], ['bandistaTc', 13, 14, 'right'], ['novizioTc', 15.6, 16.4, 'right', { id: 'nov' }]], prima: oca(18, 14.6) }),
  finCasetta: pal({ map: P, x: 16.6, y: 13.4, dir: 'right', cam: [18.6, 11.4], cast: [['isauraTc', 19.4, 11.6, 'down'], ['zanobiTc', 17.8, 14.4, 'right']], prima: Z => { const k = S.flags.sceltaTc; Z.W.stage.addProp(STIVA[k][0], 23, 12.6, { id: 'una' }); oca(20.6, 14.2, 'left')(Z); } }),
  finCielo: pal({ map: B, x: 12.4, y: 8.8, dir: 'right', cam: [12, 7.6], cast: [['zanobiTc', 10.4, 8.4, 'right'], ['isauraTc', 14.6, 8.4, 'left']], prima: Z => { oca(17, 9, 'left')(Z); Z.spawn('novizioTc', 21.6, 6, 'left', { cre: 'nuboloTc', id: 'nu', solid: 0 }); } }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const PONTE = [B, 12.6, 9.4, 'down'];
const aMulinello = scena(R.mulinello, [V, 10.4, 17.4, 'right']), sulMulino = scena(R.nuboli, PONTE), giuDalCielo = scena(async C => { healAll(); await R.tempesta(C); }, [Z0, 12, 17, 'right']);
const nellOrto = scena(async C => { await R.erba(C); }, [P, 10.6, 17, 'right']), allaPorta = scena(R.bussa, null);
const accendi = async C => { if (await C.choose('Accendere il bruciatore?', ['Sì, si riparte', 'Non ancora']) !== 0) return; return (F('notteTc') ? giuDalCielo : aMulinello)(C); };
const pallone = async C => { const v = tappa() === 1 ? [VOCI32.isaura1, VOCI32.zanobi1] : [VOCI32.isaura2, VOCI32.zanobi1], r = await C.choose('Accanto al pallone', ['Parla con Isaura', 'Parla con Zanobi', 'Niente']); if (r < 2) await D(C, v[r]()); };

// ---------------------------------------------------------------- Mappe: persone, cose e inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const GENTE = N => m => {
  if (m === V) { N('mugnaiaTc', 27, 12, 'left', VOCI32.mugnaia); N('bandistaTc', 19, 14.4, 'down', VOCI32.bandista); }
  if (m === Z0) { N('zittoTc', 18, 13, 'down', VOCI32.priore); N('novizioTc', 22.6, 13.6, 'left', VOCI32.novizio); }
};
const NOTE = {
  [B]: { bruciatore: accendi }, [V]: { mulinoS: sulMulino, palloneS: pallone }, [Z0]: { erba: nellOrto, palloneS: pallone, monastero: `| Sulla porta c'è una targa: «Bussare con il pensiero».` },
  [P]: { casetta: allaPorta, palloneS: `| Il pallone, a terra, si è afflosciato di lato. Sul fianco adesso c'è scritto solo: «Consegniamo».` },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const Q = []; if (!muto) GENTE((look, x, y, dir, talk, o = {}) => Q.push({ look, x, y, dir, talk: C => D(C, talk()), ...o }))(m); return Q; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? m === B && F('notteTc') && tappa() === 1 ? 'voloN' : null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
const COME = { bruciatore: 'Accendi', mulinoS: 'Sali sul mulino', erba: 'Raccogli', casetta: 'Bussa' };
STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W); const st = W.stage;
  if (CADUTE[m]) { const [n, L] = CADUTE[m]; caduto(n).forEach((k, i) => { const p = st.addProp(STIVA[k][0], ...L[i], { id: 'c_' + k }); if (!muto) p.act = { l: 'Guarda', run: guarda(k) }; }); }
  if (m === B) for (const k of K.filter(aBordo)) { const p = st.addProp(...STIVA[k], { id: 'b_' + k }); if (!muto) p.act = { l: 'Guarda', run: C => D(C, `| ${COSE[k].a}\n${COSE[k].r}`) }; }
  if (!muto) for (const [id, t] of Object.entries(NOTE[m] || {})) { const p = st.prop(id); if (p) p.act = { l: COME[id] || 'Guarda', run: typeof t === 'string' ? C => D(C, t) : t }; }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.trasloco = async W => { for (const k of ['nillaTc', 'zanobiTc', 'isauraTc']) addMember(k, 8); S.party = ['nillaTc', 'zanobiTc', 'isauraTc']; S.flags.capTc = 1; healAll(); W.enter(B, 12.6, 9.4, 'down', true); return W.run(scena(R.prologo, PONTE)); };
