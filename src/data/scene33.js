// Pronto, chi parla?: dove e quando succedono le scene di story33.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F } from './story.js';
import './scene32.js';
import { palco } from './scene3.js';
import './looks33.js';
import './chars33.js';
import '../coreo33.js';
import './maps33.js';
import * as R from './story33.js';
const { PALCHI33, NOMI33, VOCI33, notte } = R;
Object.assign(STORY.names, NOMI33);
const qui = () => S.storia === 'centralino', Q = 'centraleLz', P = 'paeseLz', A = 'altaLz';
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => C => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C);
const TURNO = { map: Q, x: 8.6, y: 5.8, dir: 'up', cam: [8.6, 5.8] };
Object.assign(PALCHI33, {
  notteUno: pal({ map: Q, x: 7, y: 6.6, dir: 'right', cam: [8.6, 6], cast: [['amaliaLz', 9.8, 6.6, 'left']] }),
  solaUno: pal({ ...TURNO, cast: [] }),
  palo: pal({ map: A, x: 18.6, y: 11.4, dir: 'up', cam: [20, 9.4], cast: [['brizioLz', 21.8, 10.6, 'left']] }),
  notteDue: pal({ ...TURNO, cast: [['brizioLz', 11.6, 6.4, 'left']] }),
  casa: pal({ map: A, x: 25.8, y: 9.6, dir: 'up', cam: [27.4, 8.4], cast: [['savinaLz', 28, 9, 'left'], ['brizioLz', 24.2, 10.2, 'right']] }),
  casaRovis: pal({ map: A, x: 27.4, y: 9, dir: 'left', cam: [25.6, 9], cast: [['savinaLz', 29.2, 9.4, 'left'], ['brizioLz', 28.2, 10.6, 'left'], ['rovisLz', 23.4, 9.2, 'right'], ['cesoiaLz', 21.8, 10.2, 'right', { id: 'u1' }], ['cesoiaLz', 22, 8.2, 'right', { id: 'u2' }]], prima: () => savina() }),
  notteTre: pal({ ...TURNO, cast: [['brizioLz', 11.6, 6.4, 'left'], ['savinaLz', 5.6, 6.6, 'right']] }),
  crollo: pal({ map: A, env: 'notte', x: 18.8, y: 11, dir: 'up', cam: [20, 9.4], cast: [['brizioLz', 21.8, 10.6, 'left'], ['savinaLz', 17.2, 11.6, 'right']] }),
  alba: pal({ ...TURNO, env: 'interno', dir: 'down', cam: [8.6, 6.8], y: 6.4, cast: [['brizioLz', 11, 6.8, 'down'], ['ersilioLz', 8.6, 9.2, 'up'], ['savinaLz', 5.8, 7.4, 'down']] }),
});
const savina = () => { if (!S.roster.savinaLz) { addMember('savinaLz', S.roster.orsolaLz.lv); if (!S.party.includes('savinaLz')) S.party.push('savinaLz'); healAll(); } };

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const PORTA = [P, 12, 10, 'down'], ALPALO = [A, 19, 11.6, 'down'], ALLACASA = [A, 26.4, 10, 'down'];
const turnoDue = scena(async C => { healAll(); await R.notteDue(C); }, PORTA), turnoTre = scena(async C => { healAll(); await R.ultima(C); }, null);
const alPalo = scena(R.palo, ALPALO), allaCasa = scena(R.casa, ALLACASA);
// La porta della centrale: di giorno non si lavora, finché non c'è un motivo
const centrale = async C => {
  if (S.flags.finita) return D(C, `| Le luci sono tutte spente. Per una volta, nessuno ha bisogno di niente.`);
  if (notte() === 1 && F('paloLz')) return await C.choose('Cominciare il turno di notte?', ['Sì, è ora', 'Non ancora']) === 0 && turnoDue(C);
  if (F('casaLz')) return await C.choose('È l\'ultima notte. Cominciare?', ['Sì, alla centrale', 'Non ancora']) === 0 && turnoTre(C);
  return D(C, `| La centrale di giorno è chiusa. Sul vetro c'è un cartello: «Se è urgente, telefonate».`);
};

// ---------------------------------------------------------------- Mappe: persone, cose e inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const GENTE = N => m => {
  if (m !== P) return; N('palmaLz', 25, 12.4, 'down', VOCI33.palma); N('cosmaLz', 32, 14.4, 'left', VOCI33.cosma); N('vannaLz', 7, 15, 'down', VOCI33.vanna); N('savinaLz', 13.4, 18.6, 'left', VOCI33.savina); N('rovisLz', 26.6, 17.6, 'left', VOCI33.rovis); N('amaliaLz', 14.4, 12, 'right', VOCI33.amalia);
};
const NOTE = {
  [P]: { centraleS: centrale },
  [A]: { palo27: C => F('paloLz') ? D(C, `| Il palo 27. Il cristallo è tiepido, e sta zitto. Ha l'aria di uno che si trattiene.`) : alPalo(C), portaR: C => notte() > 1 && !F('casaLz') ? allaCasa(C) : D(C, `| Una porta in piedi da sola, in mezzo ai sassi. È chiusa a chiave. Al chiodo c'è un campanaccio di capra, e qualcuno lo lucida.`) },
};
const COME = { centraleS: 'Entra', palo27: 'Ascolta', portaR: 'Guarda' };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE((look, x, y, dir, talk, o = {}) => L.push({ look, x, y, dir, talk: C => D(C, talk()), ...o }))(m); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => { if (qui() && !muto) for (const [id, run] of Object.entries(NOTE[m] || {})) { const p = W.stage.prop(id); if (p) p.act = { l: COME[id], run }; } una.dress(m, W); };
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.centralino = async W => { for (const k of ['orsolaLz', 'brizioLz']) addMember(k, 8); S.party = ['orsolaLz', 'brizioLz']; S.flags.notteLz = 1; healAll(); W.enter(P, 12, 10, 'down', true); return W.run(scena(R.prologo, PORTA)); };
