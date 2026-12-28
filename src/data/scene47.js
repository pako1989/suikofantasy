// Sotto la terza asse: dove e quando succedono le scene di story47.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene46.js';
import { palco } from './scene3.js';
import './looks47.js';
import './chars47.js';
import '../coreo47.js';
import './maps47.js';
import * as R from './story47.js';
const { PALCHI47, NOMI47, OBIETTIVI47, COSE47, GENTE47, attoAs, aperto, impara } = R;
Object.assign(STORY.names, NOMI47);
const qui = () => S.storia === 'casa';
let muto = false; // durante una scena la gente la sceglie il palco
// Chi non è nel tempo che si gioca resta in S.flags.altriAs; il livello è uno solo per tutti. Il primo è chi si guida
const squadra = (...L) => { const A = { ...S.flags.altriAs, ...S.roster }, lv = Math.max(9, ...Object.values(A).map(m => m.lv)); S.roster = {}; S.party = []; S.eroe = L[0]; for (const k of L) { if (A[k]) { S.roster[k] = A[k]; if (A[k].lv < lv) { A[k].lv = lv; A[k].xp = 0; } if (!S.party.includes(k)) S.party.push(k); delete A[k]; } else { addMember(k, lv); if (!S.party.includes(k)) S.party.push(k); } } S.flags.altriAs = A; healAll(); };
const SCONTRO = { ladriAs: ['gerlandoAs', 'dirceAs'], soldatiAs: ['albinaAs', 'generaleAs'], soldatiTAs: ['albinaAs', 'generaleAs'], pienaAs: ['erminaAs', 'olmoAs'], casaAs: ['eddaAs', 'gerlandoAs', 'albinaAs', 'erminaAs'] };
const pal = (chi, o) => { const p = palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } }); return async C => { await C.fade(1, 350); squadra(chi); return p(C); }; };
// La stanza: chi parla sta entro tre caselle e mezzo dal centro
const MURO = { x: 10.6, y: 5.6, dir: 'up', cam: [10.6, 5.6] }, SALA = { x: 9, y: 7, cam: [9.6, 7.6] }, ORA = 'eddaAs', IERI = 'albinaAs', PRIMA = 'gerlandoAs', PIENA = 'erminaAs';
const OLMO60 = ['olmoAs', 12, 6.2, 'left'], OCA = ['generaleAs', 8.6, 6.8, 'right', { solid: 0 }], G0 = ['olmoGAs', 12.4, 6.6, 'left'];
Object.assign(PALCHI47, {
  sera0: pal(ORA, { map: 'fuori0As', x: 13, y: 12, dir: 'right', cam: [14.2, 10.6], cast: [['olmoGAs', 16, 12.6, 'left']] }),
  asse0: pal(ORA, { map: 'casa0As', x: 6.4, y: 8, dir: 'down', cam: [6.6, 8.8] }), muro0: pal(ORA, { map: 'casa0As', ...MURO }),
  sera60: pal(IERI, { map: 'casa60As', x: 8, y: 8, dir: 'left', cam: [9.8, 8], cast: [['olmoAs', 13.2, 6.2, 'left'], ['generaleAs', 10, 9.4, 'left', { solid: 0 }]] }),
  nicchia60: pal(IERI, { map: 'casa60As', ...MURO, cast: [OLMO60, OCA] }), trova60: pal(IERI, { map: 'casa60As', ...MURO, cast: [OLMO60, OCA] }),
  mattina90: pal(PRIMA, { map: 'casa90As', ...SALA, dir: 'down' }), nicchia90: pal(PRIMA, { map: 'casa90As', ...MURO }),
  notte30: pal(PIENA, { map: 'casa30As', x: 8.4, y: 7, dir: 'right', cam: [10, 7.6], cast: [['leaAs', 12.6, 7.4, 'left']], prima: culla }),
  nicchia30: pal(PIENA, { map: 'casa30As', x: 8.6, y: 6.4, dir: 'right', cam: [10.6, 6.8], cast: [['leaAs', 13.2, 7.4, 'left']], prima: culla }),
  alba60: pal(IERI, { map: 'casa60As', ...MURO, env: 'alba', cast: [['generaleAs', 9, 6.6, 'right', { solid: 0 }]] }),
  scala30: pal(PIENA, { map: 'casa30As', x: 12.4, y: 6.4, dir: 'right', cam: [12, 7.2], cast: [['olmoAs', 14.2, 5.4, 'down'], ['leaAs', 9.4, 7, 'right']], prima: culla }),
  notte0: pal(ORA, { map: 'casaNotteAs', ...MURO, cast: [['olmoGAs', 9.2, 8.8, 'up']] }), parla0: pal(ORA, { map: 'casa0As', ...MURO, cast: [G0] }),
  giorno29: pal(PIENA, { map: 'casa29As', x: 10.6, y: 5.6, dir: 'up', cam: [10.6, 5.8] }), asse29: pal(PIENA, { map: 'casa29As', x: 6.6, y: 8, dir: 'up', cam: [7.2, 8.6] }),
  sei0: pal(ORA, { map: 'casaNotteAs', ...MURO, cast: [G0] }),
  esce0: pal(ORA, { map: 'casaNotteAs', x: 9, y: 6.4, dir: 'right', cam: [10.4, 5.8], env: 'alba', cast: [['olmoGAs', 13, 7, 'left']] }),
  dopo0: pal(ORA, { map: 'casa0As', x: 9, y: 7, dir: 'right', cam: [10.6, 6.8], env: 'mattina', cast: [['leaAs', 11, 6, 'left'], ['olmoGAs', 13.4, 6.4, 'left']] }),
  strada0: pal(ORA, { map: 'salitaAs', x: 11.4, y: 9, dir: 'up', cam: [12.8, 8.4], cast: [['leaAs', 14.6, 9.2, 'up'], ['olmoGAs', 13, 7.8, 'up']] }),
  chiuso0: pal(ORA, { map: 'casa0As', ...MURO, cast: [['olmoGAs', 12.8, 7, 'left']] }),
  trenta0: pal(ORA, { map: 'giardinoAs', x: 13, y: 11.6, dir: 'up', cam: [14.4, 11], cast: [['olmoGAs', 16, 11.8, 'up']] }),
  ultima0: pal(ORA, { map: 'casaInPiediAs', soli: 1, x: 9.6, y: 8, dir: 'right', cam: [10.6, 6], env: 'alba', cast: [['eddaAsV', 9, 6.4, 'right']] }),
});
function culla(C) { C.W.stage.addProp('cullaAs', 11, 8.4, { id: 'cullaVera', nofoot: 1 }); }
// Dove ci si trova quando si torna liberi, e chi si guida, un tempo alla volta
const LIBERO = [[ORA, 'casa0As', 9, 8, 'up'], [IERI, 'casa60As', 9, 7.6, 'up'], [PRIMA, 'casa90As', 9, 7.4, 'up'], [PIENA, 'casa30As', 9, 6.8, 'up'], [ORA, 'casa0As', 9, 7.4, 'up'], [PIENA, 'casa29As', 9, 7.4, 'up']];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const chi = S.eroe; squadra(...SCONTRO[k]); const r = await C.battle(k, o); squadra(chi); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  await C.fade(1, 450); S.flags.attoAs = dopo; const [chi, ...m] = LIBERO[dopo]; squadra(chi); C.goto(...m); S.obj = OBIETTIVI47[dopo]; C.save(); C.end(); await C.fade(0, 500);
};
const apri = scena(R.apertura, 0), PASSI = R.passi.map((p, i) => scena(p, i + 1));
export const visto = k => !!S.flags.vistiAs?.[attoAs() + k];
const DOMANDE = ['Il muro bussa ancora. Appoggiare la mano?', 'Portare Olmo al muro?', 'Chiudere la nicchia?', 'Andare a vedere il muro?', 'Chiedergli la verità?', 'Alzare la terza asse?'];
const avanti = async C => { const n = attoAs(), m = Object.keys(COSE47[n]).filter(k => !visto(k)).length; if (await C.choose(m ? `${DOMANDE[n]} ${m > 1 ? 'C\'è ancora qualcosa da guardare.' : 'Manca una cosa sola da guardare.'}` : DOMANDE[n], ['Sì', 'Non ancora']) === 0) return PASSI[n](C); };
const guarda = k => async C => {
  const n = attoAs(), [, t, F, dentro] = COSE47[n][k]; await D(C, t); for (const f of F) impara(f); (S.flags.vistiAs ||= {})[n + k] = 1;
  if (dentro && !aperto(k) && await C.choose('Guardarci dentro?', ['Lasciare com\'è', 'Aprire']) === 1) { (S.flags.apertiAs ||= {})[k] = 1; C.sfx('door'); await D(C, dentro); }
};
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const POSTI = [{ olmoGAs: ['fuori0As', 17, 13, 'left'] }, { olmoAs: ['casa60As', 14.6, 6, 'down'], generaleAs: ['casa60As', 5, 8, 'right'] }, {}, { leaAs: ['casa30As', 13, 7.6, 'left'] }, { olmoGAs: ['casa0As', 12, 5.6, 'left'] }, { olmoAs: ['casa29As', 14.4, 6, 'down'] }];
STORY.npcs = m => !qui() ? una.npcs(m) : muto || S.flags.finita ? [] : Object.entries(POSTI[attoAs()]).filter(([, p]) => p[0] === m).map(([look, [, x, y, dir]]) => ({ look, x, y, dir, talk: attoAs() === 4 ? avanti : GENTE47[attoAs()][look] }));
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? (attoAs() === 4 && m === 'fuori0As' ? 'notte' : null) : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && !S.flags.finita) {
    const n = attoAs(), P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; }; S.obj = OBIETTIVI47[n];
    for (const k in COSE47[n]) P(k, 'Guarda', guarda(k)); if (n < 4) P('nicchia', 'Ascolta', avanti); if (n === 5) P('asse', 'Solleva', avanti);
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.casa = async W => { squadra(ORA); W.enter('casa0As', 9, 8, 'up', true); return W.run(apri); };
