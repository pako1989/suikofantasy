// Il conto, per favore: dove e quando succedono le scene di story39.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene38.js';
import { palco } from './scene3.js';
import './looks39.js';
import './chars39.js';
import '../coreo39.js';
import './maps39.js';
import * as R from './story39.js';
const { PALCHI39, NOMI39, OBIETTIVI39, COSE39, CASE, PORTE, giornoBu, portaBu, vistoBu } = R;
Object.assign(STORY.names, NOMI39);
const qui = () => S.storia === 'conti';
let muto = false; // durante una scena la gente la sceglie il palco
// Nelle scene e per strada Brando va da solo: la squadra si fa quando si combatte (SQUADRA)
const SQUADRA = () => ['brandoBu', 'nellaBu', ...S.roster.darioBu ? ['darioBu'] : []];
const pal = o => palco({ buio: 1, ...o, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } }), SALA = { map: 'locBu', x: 10.4, y: 10.8, dir: 'right', cam: [11, 9.6] }, NELLA = ['nellaBu', 12.2, 10.8, 'left'], CASA = { x: 13.4, y: 11, dir: 'up', cam: [13.6, 10] };
const ospiti = () => [['amalia', ['amaliaBu', 8.2, 9.6, 'right']], ['gervaso', ['gervasoBu', 8, 11.8, 'right']], ['dario', ['darioBu', 13.2, 12, 'left']]].filter(([k]) => portaBu(k) === 2).map(q => q[1]);
Object.assign(PALCHI39, {
  vuota: pal({ ...SALA, cast: [NELLA, ['fulviaBu', 9.1, 12, 'right']], prima: Z => { const f = Z.W.ents.find(e => e.look === 'fulviaBu'); if (f && giornoBu()) f.hidden = true; } }),
  cucina: pal({ map: 'locBu', env: 'internoN', x: 4.4, y: 6.4, dir: 'right', cam: [6, 7], cast: [['nellaBu', 6.4, 6.4, 'left']] }),
  strada: pal({ map: 'stradaBu', x: 11, y: 9, dir: 'right', cam: [13, 9], cast: [['ba1Bu', 14, 8.2, 'left'], ['ba2Bu', 14.2, 10, 'left'], ['nellaBu', 9.4, 10, 'right']] }),
  sera: C => pal({ ...SALA, env: 'internoN', cast: [NELLA, ['ba1Bu', 9.6, 12.6, 'right'], ['ba2Bu', 11.6, 12.8, 'left'], ['fulviaBu', 13.4, 9.6, 'left'], ...ospiti()] })(C),
  notte: C => pal({ ...SALA, env: 'internoN', cast: [NELLA, ...ospiti()] })(C),
  amalia: pal({ map: 'casaABu', ...CASA, x: 12.2, y: 10.4, dir: 'right', cast: [['amaliaBu', 13.6, 9, 'down']] }), gervaso: pal({ map: 'casaGBu', ...CASA, cast: [['gervasoBu', 14.8, 9.8, 'down']] }), dario: pal({ map: 'casaDBu', ...CASA, x: 12.2, y: 10.4, dir: 'right', cast: [['darioBu', 13.6, 9, 'down']] }),
});
const LIBERO = ['locBu', 10.4, 11, 'down'], MAPPA = ['casaABu', 'casaGBu', 'casaDBu'];
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { S.party = SQUADRA(); const r = await C.battle(k, o); healAll(); S.party = ['brandoBu']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  healAll(); await C.fade(1, 450); dopo?.(); C.goto(...LIBERO); S.obj = obSala(); C.save(); C.end(); await C.fade(0, 500);
};
const obSala = () => OBIETTIVI39[giornoBu() > 2 ? 'venerdi' : 'sala'];
const apri = scena(R.apertura);
// Una porta al giorno. Dopo l'ultima si arriva a venerdì, e la locanda la apre chi gioca
const bussa = n => scena(async C => { await R.porta(C, CASE[n]); await C.fade(1, 700); await R.sere[n](C); }, () => { S.flags.giornoBu = n + 1; });
const venerdi = scena(async C => { if (portaBu('dario') === 2) addMember('darioBu', 8); await R.venerdi(C); });
const uscio = async C => {
  const n = giornoBu(), q = PORTE[CASE[n]]; if (MAPPA[n] !== C.W.map) return D(C, '| Per oggi, qui, si è già detto quello che si era detto.');
  const v = Object.keys(q.cose).filter(vistoBu).length; if (!v) return D(C, 'brandoBu n| Prima guardo. Le case parlano, basta non avere fretta di bussare.');
  if (await C.choose(v < 3 ? 'C\'è ancora qualcosa da guardare. Bussare lo stesso?' : 'Bussare?', ['Sì', 'Non ancora']) === 0) return bussa(n)(C);
};
const esci = async C => { const n = giornoBu(); if (n > 2) return await C.choose('Sono quasi le sette. Aprire?', ['Sì', 'Non ancora']) === 0 ? venerdi(C) : undefined; if (await C.choose(`Andare ${['da Amalia, al forno', 'da Gervaso, sulla strada vecchia', 'da Dario, al cortile'][n]}?`, ['Sì', 'Non ancora']) !== 0) return; await C.fade(1, 450); C.goto(MAPPA[n], 13.6, 14.6, 'up'); S.obj = OBIETTIVI39.casa; C.save(); await C.fade(0, 500); };
const guarda = k => async C => { await D(C, PORTE[CASE[MAPPA.indexOf(C.W.map)]].cose[k][1]); (S.flags.vistiBu ||= {})[k] = 1; };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => qui() ? muto || m !== 'locBu' ? [] : [{ look: 'nellaBu', x: 7.6, y: 6.4, dir: 'down', talk: C => (giornoBu() > 2 ? R.nellaVen : R.nella)(C) }] : una.npcs(m);
STORY.music = m => qui() ? m === 'locBu' ? 'villaggio' : 'triste' : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto) {
    const P = (id, l, run) => { const p = W.stage.prop(id); if (p) p.act = { l, run }; };
    if (m === 'locBu') { S.obj = obSala(); for (const [id, l] of Object.entries({ muro: 'Conta', barattolo: 'Guarda', storto: 'Guarda', stufa: 'Guarda', banco: 'Guarda' })) P(id, l, COSE39[id]); P('esci', giornoBu() > 2 ? 'Apri' : 'Esci', esci); }
    const n = MAPPA.indexOf(m); if (n >= 0) { for (const k in PORTE[CASE[n]].cose) P(k, 'Guarda', guarda(k)); P('uscio', 'Bussa', uscio); }
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.conti = async W => { for (const k of ['brandoBu', 'nellaBu']) addMember(k, 8); S.party = ['brandoBu']; healAll(); W.enter(...LIBERO, true); return W.run(apri); };
