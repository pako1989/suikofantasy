// Il paese che dimentica: dove e quando succedono le scene di story31.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, set } from './story.js';
import './scene30.js';
import { palco } from './scene3.js';
import './looks31.js';
import './chars31.js';
import '../coreo31.js';
import './maps31.js';
import * as R from './story31.js';
import { FIGHTS } from './chars.js';
import { OSSERVA } from './osserva.js';
const { PALCHI31, NOMI31, VOCI31, giorno, persa, vale, parla, uma } = R;
Object.assign(STORY.names, NOMI31);
const qui = () => S.storia === 'smemora', V = 'sottovoceOb', L = 'lagoOb', A = 'scuolaIOb', Z0 = 'fondoOb';

let muto = false; // durante una scena gli abitanti li sceglie il palco
const pal = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C);
const muta = (x, y) => Z => Z.spawn('matildeOb', x, y, 'down', { cre: 'mutaOb', id: 'muta', solid: 0 });
Object.assign(PALCHI31, {
  strada: pal({ map: 'stradaOb', x: 18.4, y: 12.4, dir: 'left', cam: [17, 11], cast: [['virgilioOb', 14.6, 12.6, 'right']] }),
  arrivo: pal({ map: V, x: 20, y: 18.4, dir: 'right', cam: [20, 16.8], cast: [['virgilioOb', 18, 19.4, 'right'], ['emilioOb', 22.4, 18, 'left'], ['ritaOb', 14.4, 16.4, 'right']] }),
  sera: pal({ map: V, env: 'neveT', x: 20, y: 18, dir: 'up', cam: [20, 15.6], cast: [['emilioOb', 22, 17.6, 'up'], ['virgilioOb', 18.2, 18.6, 'up'], ['faustaOb', 19.6, 9.6, 'down']] }),
  dopoSera: pal({ map: V, env: 'neveT', x: 20, y: 11.6, dir: 'right', cam: [20, 10.4], cast: [['faustaOb', 22, 11.2, 'left'], ['virgilioOb', 18.2, 12.4, 'right']] }),
  stanza: pal({ map: 'stanzaOb', x: 6.8, y: 6.2, dir: 'up', cam: [6.4, 5.4] }),
  mattina: pal({ map: V, x: 20, y: 18.6, dir: 'right', cam: [20, 17], cast: () => [['faustaOb', 22, 18.2, 'left'], ['virgilioOb', 18, 19.2, 'right'], ...(giorno() === 2 ? [['umaOb', 23.4, 17.4, 'down']] : giorno() === 3 ? [['lelloOb', 23.6, 19.4, 'left']] : [['ritaOb', 17, 17.4, 'right'], ['matildeOb', 23.6, 19.6, 'left']])] }),
  scuola: pal({ map: A, x: 15, y: 11.4, dir: 'up', cam: [11, 8], cast: [['virgilioOb', 16.4, 12, 'up'], ['faustaOb', 13.6, 12.2, 'up'], ['umaOb', 14, 6.4, 'down']] }),
  registro: pal({ map: A, x: 13, y: 5.8, dir: 'left', cam: [11.4, 6], cast: [['virgilioOb', 15, 6.4, 'left'], ['faustaOb', 7, 6, 'right'], ['umaOb', 5.4, 6.2, 'right']] }),
  patto: pal({ map: V, x: 20, y: 19.4, dir: 'right', cam: [20.4, 17.8], cast: () => [['emilioOb', 22.4, 19, 'left'], ['ilarioOb', 24.2, 18, 'left'], ['faustaOb', 18.4, 18.2, 'right'], ['ritaOb', 16.4, 17.4, 'right'], ['matildeOb', 25, 19.6, 'left'], persa('amico') ? ['virgilioOb', 31.4, 20.4, 'left'] : ['virgilioOb', 17.6, 20, 'right']] }),
  dopoBianco: pal({ map: L, env: 'grigio', x: 16, y: 11.4, dir: 'right', cam: [17, 11.6], cast: () => [['faustaOb', 17.8, 10.4, 'left'], ['emilioOb', 18, 12.6, 'left'], ['virgilioOb', 15, persa('amico') ? 14.8 : 13, 'right']] }),
  riva: pal({ map: L, x: 16.4, y: 16.2, dir: 'right', cam: [17, 14.8], cast: [['umaOb', 18, 16, 'left'], ['virgilioOb', 14.6, 17.4, 'right'], ['faustaOb', 20, 17.4, 'left']] }),
  fondo: pal({ map: Z0, x: 14, y: 12.6, dir: 'up', cam: [14, 6.6], cast: [['umaOb', 15.6, 12.4, 'up'], ['virgilioOb', 11.6, 13.2, 'up'], ['faustaOb', 17.4, 13.2, 'up']], prima: muta(14, 7) }),
  sedie: pal({ map: Z0, x: 14, y: 12.6, dir: 'up', cam: [14, 6.6], cast: [['umaOb', 15.6, 12.4, 'left'], ['virgilioOb', 10.4, 13.2, 'right'], ['faustaOb', 18.4, 13.2, 'left']], prima: muta(14, 7) }),
  stradaFine: pal({ map: 'stradaOb', x: 18.4, y: 12.4, dir: 'left', cam: [17, 11], cast: [['virgilioOb', 14.6, 12.6, 'right']] }),
  piazza: pal({ map: V, x: 20, y: 18.6, dir: 'right', cam: [20.4, 17.6], cast: [['ritaOb', 22.2, 18.2, 'left'], ['lelloOb', 24, 19, 'left'], ['emilioOb', 18, 17.8, 'right'], ['faustaOb', 16.4, 18.8, 'right'], ['ilarioOb', 23.6, 17.4, 'left'], ['matildeOb', 17.6, 19.8, 'right'], ['virgilioOb', 15, 20, 'right']] }),
  scuolaFine: pal({ map: 'scuola2Ob', x: 12.6, y: 5.9, dir: 'left', cam: [10.6, 7.2], cast: () => [['virgilioOb', 14.4, 7.4, 'left'], ...(S.flags.fineOb === 1 ? [['alunnaOb', 6, 9.4, 'up'], ['alunnoOb', 11.8, 9.4, 'up']] : [])] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione], anche da calcolare alla fine
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  const q = typeof dopo === 'function' ? dopo() : dopo; if (q) { await C.fade(1, 450); C.goto(...q); } C.save(); C.end(); if (q) await C.fade(0, 500);
};
const PIAZZA = [V, 20, 18.8, 'down'];
let andata = 0; const seVa = q => () => andata ? q : null;

// ---------------------------------------------------------------- Il filo dei giorni
const allaSera = scena(async C => { if (!S.roster.faustaOb) { addMember('faustaOb', S.roster.odillaOb.lv); S.party = ['odillaOb', 'virgilioOb', 'faustaOb']; } await R.sera(C); await R.mattina(C, 2); healAll(); }, PIAZZA);
const allaScuola = scena(async C => { andata = await R.scuola(C) !== 0; if (andata) { await R.mattina(C, 3); healAll(); } }, seVa(PIAZZA));
const alPatto = scena(async C => {
  const senza = persa('amico'), Z = Object.assign(Object.create(C), { battle: async (k, o) => { if (senza) S.party = ['odillaOb', 'faustaOb']; try { return await C.battle(k, o); } finally { S.party = ['odillaOb', 'virgilioOb', 'faustaOb']; } } });
  andata = await R.patto(Z) !== 0; if (andata) { await R.mattina(C, 4); healAll(); }
}, seVa(PIAZZA));
const allaRiva = scena(async C => { if (!F('umaOb4')) await uma(C); FIGHTS.mutaOb.lieve = vale('neve') ? .94 : 1; await R.riva(C); }, null);
const conEmilio = async C => { const r = await VOCI31.emilio(C); if (r === 'sera') return allaSera(C); if (r === 'patto') return alPatto(C); };
const conIlario = async C => { if (await VOCI31.ilario(C) !== 'ghiaccio') return; return scena(R.ghiaccio, null)(C); };

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const GENTE = N => m => {
  const g = giorno();
  if (m === V) {
    N('ritaOb', 14.4, 16, 'down', VOCI31.rita); N('lelloOb', 29.6, 15.6, 'left', VOCI31.lello); N('emilioOb', 26, 19.6, 'left', conEmilio); N('matildeOb', 9.6, 22.6, 'right', VOCI31.matilde);
    if (g === 1) N('faustaOb', 18.4, 9, 'down', VOCI31.fausta); if (g < 4) N('umaOb', 23.4, 18.2, 'down', uma);
  }
  if (m === L) { const via = g > 1 && persa('paura') && !F('ghiaccioOb'); N('ilarioOb', via ? 20.6 : 23.6, via ? 11 : 16.4, via ? 'left' : 'up', conIlario); if (g === 4) N('umaOb', 17.4, 16, 'down', allaRiva); }
};
const NOTE = {
  [V]: {
    carroS: C => parla(VOCI31.virgilio())(C),
    fornoS: () => persa('pane') ? `| Il forno di Rita. È spento. Dentro ci sono quattro cose tonde, crude, che nessuno sa più che cosa aspettino.` : `| Il forno di Rita. L'odore arriva fino al lago.\nodillaOb n| Pane di segale. Lo so prima di vederlo.`,
    pozzoS: () => giorno() < 4 ? `| Per terra, col gesso, ci sono sette quadrati in fila. Il primo è vuoto. Negli altri c'è l'impronta di un piede solo.` : `| I quadrati di gesso adesso sono molti di più. Vanno verso il lago.`,
    casaM: `| La casa di Matilde. Dalla finestra si vede un baule, e dal baule esce qualcosa di rosso.`,
    casaE: `| La casa del sindaco. Sul davanzale c'è una corda con dei nodi, uno ogni palmo. Serve per misurare il ghiaccio.\nodillaOb n| È consumata. La usa ancora?`,
    casaF: `| La casa di Fausta. La porta è chiusa con tre biglietti: «Chiudere», «L'hai chiusa», «Non controllare».`,
    casaL: () => persa('porta') ? `| Una casa senza ingresso. Odilla le gira intorno due volte. L'ingresso c'è, e lei ci passa davanti due volte.` : `| La casa di Lello. Sullo stipite ci sono delle righe a matita.`,
    scuolaS: C => giorno() === 1 ? D(C, `| Una casa grande, in fondo al paese, coi vetri rotti. È l'unica che nessuno guarda.\n| Per terra, davanti all'ingresso, la neve è intatta. Lo è da molto tempo.`) : giorno() === 2 ? allaScuola(C) : D(C, `| La casa grande. Adesso Odilla sa quanti gradini ha.`),
    postoS: C => giorno() === 1 ? D(C, `| Il posto di guardia. Un braciere, una tettoia, un registro dei turni. L'ultima pagina è vecchia di dodici anni.`) : giorno() === 2 ? D(C, `faustaOb n| Il mio posto. Da qui si vede il molo.\nodillaOb n| E in dodici anni che cos'ha visto?\nfaustaOb n| Niente. È per questo che ci torno.`) : VOCI31.faustaNome(C),
  },
  [L]: { bucoS: `| Un buco nel ghiaccio, tondo, richiuso da un velo sottile. È vecchio.\nodillaOb n| Vicino non c'è niente. Nemmeno un segno per dire: attenti.` },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const Q = []; if (!muto) GENTE((look, x, y, dir, talk, o = {}) => Q.push({ look, x, y, dir, talk, ...o }))(m); return Q; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? giorno() === 4 && m === V ? 'grigio' : null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (m === V) { if (persa('porta')) W.stage.swap('casaL', 'mutoOb'); if (persa('fuoco')) W.stage.swap('falo', 'falo0'); if (S.flags.fineOb >= 1) W.stage.swap('scuolaS', 'scuolaBOb'); }
  if (!muto) for (const [id, t] of Object.entries(NOTE[m] || {})) { const p = W.stage.prop(id); if (p) p.act = { l: id === 'scuolaS' && giorno() === 2 ? 'La casa grande' : id === 'carroS' ? 'Parla con Virgilio' : 'Guarda', run: async C => { const r = t.length ? t : t(); return typeof r === 'function' ? r(C) : parla(r)(C); } }; }
  una.dress(m, W);
};
Object.assign(OSSERVA, { [V]: { lampione: [`| Il lampione è acceso anche di giorno. Chi doveva spegnerlo si è scordato come si dice.`] } });
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.smemora = async W => { for (const k of ['odillaOb', 'virgilioOb']) addMember(k, 8); S.party = ['odillaOb', 'virgilioOb']; S.flags.capOb = 1; healAll(); W.enter(V, 20, 18.6, 'down', true); return W.run(scena(async C => { await R.prologo(C); await R.arrivo(C); }, PIAZZA)); };
