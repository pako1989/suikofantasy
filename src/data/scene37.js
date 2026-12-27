// Trenta sere: dove e quando succedono le scene di story37.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene36.js';
import { palco } from './scene3.js';
import './looks37.js';
import './chars37.js';
import '../coreo37.js';
import './maps37.js';
import * as R from './story37.js';
const { PALCHI37, NOMI37, COSE37, FAVORI, fattoLt } = R;
Object.assign(STORY.names, NOMI37);
const qui = () => S.storia === 'latta';
let muto = false; // durante una scena la gente la sceglie il palco

// L'automa è seduto contro la cassa: la figura la mette il palco, chi si guida resta nascosto
const pal = (o, su) => palco({ map: 'discaLt', x: 13, y: 11.8, dir: 'down', cam: [14, 11], buio: 1, ...o, cast: [['latta', ...(o.qui || [13, 11.8, 'down'])], ...o.cast], prima: Z => { Z.W.hero.hidden = true; if (!su) Z.pose('latta', 'spento'); if (fattoLt('telo')) telo(Z.W); o.prima?.(Z); } });
const telo = W => { if (!W.stage.prop('palo')) W.stage.addProp('paloLt', 11, 11.6, { id: 'palo' }); };
Object.assign(PALCHI37, {
  buio: pal({ env: 'neroLt', cast: [] }),
  occhio: pal({ env: 'grigioLt', cast: [['teo', 14.6, 11.8, 'left']] }),
  sera: pal({ cast: [['teo', 14.6, 11.8, 'left']] }),
  pioggia: pal({ env: 'pioggiaLt', cast: [['teo', 14.4, 11.8, 'left']] }),
  compra: pal({ cam: [15, 11], cast: [['teo', 14.6, 12, 'right'], ['legaLt', 17, 12, 'left']], prima: Z => Z.W.stage.addProp('carroLt', 16.6, 15.4, { id: 'carro' }) }),
  notte: pal({ cam: [15, 11], cast: [['teo', 14.6, 11.4, 'down'], ['legaLt', 17, 12.4, 'left']], prima: Z => { Z.pose('teo', 'sit'); Z.W.stage.addProp('carroLt', 16.6, 15.4, { id: 'carro' }); } }),
  dopo: pal({ x: 16, y: 7.4, qui: [15.6, 7.2, 'down'], cam: [16.6, 7.8], cast: [['teo', 16.8, 7.8, 'left'], ['genoLt', 18.2, 8.8, 'left']] }, 1),
  mattina: pal({ env: 'alba', cam: [14.6, 11], cast: [['teo', 14.6, 12, 'left'], ['genoLt', 17, 12.4, 'left']] }, 1),
});
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  await C.fade(1, 450); C.goto(...dopo); S.obj = R.OBIETTIVI.giorno; C.save(); C.end(); await C.fade(0, 500);
};
const LIBERO = ['discaLt', 13, 12.6, 'down'];
const apri = scena(async C => { for (const n of [0, 1, 2, 3, 4]) { await R.serata(C, n); await C.fade(1, 700); } }, LIBERO);
const chiudi = scena(async C => { await R.dopoGiorno(C); await C.fade(1, 700); await R.serata(C, 5); await C.fade(1, 700); await R.serata(C, 6); }, LIBERO);

// ---------------------------------------------------------------- La notte in cui cammina da solo: due favori su tre, poi di nuovo seduto
const quanti = () => Object.keys(FAVORI).filter(fattoLt).length;
const favore = k => async C => {
  if (fattoLt(k)) return D(C, 'latta n| (FATTO. NON DEVE SEMBRARE FATTO.)');
  if (quanti() > 1) return D(C, 'latta n| (CARICA: BASSA. MI RESTANO I PASSI PER TORNARE A SEDERMI.)');
  if (await C.choose(FAVORI[k][0], ['Sì', 'No']) !== 0) return;
  if (!fattoLt('topi')) { await D(C, `@sfx passo ; wait 400\n| Zampette. Tre paia di occhi, nel ferro. Abitavano nella sua bobina, e non hanno trovato di meglio.\nlatta n| (BUONASERA. SCUSATE.)`); await C.battle('topiLt'); }
  Object.assign(S.flags.fattiLt ||= {}, { topi: 1, [k]: 1 }); if (k === 'telo') telo(C.W); C.sfx('bolt'); await D(C, FAVORI[k][1]);
  if (quanti() > 1) await D(C, 'latta n| (CARICA: BASSA. TORNO A SEDERMI. TESTA A DESTRA.)'); C.save();
};
const siedi = async C => {
  if (!fattoLt('geno')) return D(C, `| Dalla parte della cuccia si sente un innaffiatoio.\nlatta n| (C'È QUALCUNO. DEVO SAPERE CHI.)`);
  if (!quanti()) return D(C, 'latta n| (NON HO ANCORA FATTO NIENTE PER LUI.)');
  if (await C.choose('Rimettersi seduto e aspettare Teo?', ['Sì', 'Non ancora']) === 0) return chiudi(C);
};
const T = k => C => D(C, COSE37[k]()), NOTE = { posto: ['Siediti', siedi], lavatrice: ['Guarda', favore('cacciavite')], pozza: ['Guarda', T('pozza')], registro: ['Leggi', T('registro')], pressa: ['Guarda', T('pressa')], piatto: ['Guarda', T('piatto')], scatola: ['Guarda', favore('scatola')], teloLt: ['Guarda', favore('telo')], cuccia: ['Guarda', T('piatto')] };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => qui() ? muto ? [] : [{ look: 'genoLt', x: 22.2, y: 13.2, dir: 'left', talk: R.geno }] : una.npcs(m);
STORY.music = m => qui() ? 'ninna' : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto) { if (fattoLt('telo')) telo(W); for (const [id, [l, run]] of Object.entries(NOTE)) { const p = W.stage.prop(id); if (p) p.act = { l, run }; } }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.latta = async W => { addMember('lattaLt', 6); S.party = ['lattaLt']; healAll(); W.enter(...LIBERO, true); return W.run(apri); };
