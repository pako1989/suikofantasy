// Cose spaiate, capitolo 1: dove e quando succedono le scene di story52.js, e le tre case di notte. ATTENZIONE: viene dopo «Il mondo dopo».
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import './scene51.js';
import { palco } from './scene3.js';
import './looks52.js';
import './chars52.js';
import './maps52.js';
import * as R from './story52.js';
import { sorveglia, smetti } from '../sonno.js';
import { ui } from '../ui.js';
const { PALCHI52, NOMI52, CASE52, ORDINE52, SCRICCHIOLII, V, messi, fatta, fatte, meta } = R;
Object.assign(STORY.names, NOMI52);
const qui = () => S.storia === 'spai1', LV = 25, P = 'ponteCs', CASA = { ada: 'bottegaCs', ugo: 'casaUgoCs', mina: 'fucinaCs' }, DI = Object.fromEntries(Object.entries(CASA).map(([k, m]) => [m, k])), LETTO = { ada: [12.4, 7.4, 'left'], ugo: [9.6, 7, 'down'], mina: [9.6, 6.6, 'left'] }, SOGLIA = { ada: [6, 14], ugo: [44, 16], mina: [6.4, 28] };
let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => C => palco({ buio: 1, ...o, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C);
const SED = { pose: 'sit' }, SOFF = { map: 'soffittaCs', x: 5.6, y: 7.2, dir: 'right', cam: [7.4, 6.6] }, LATTA = () => V() ? [['latta', 20, 16.4, 'left']] : [];
Object.assign(PALCHI52, {
  soffitta: pal({ ...SOFF, prima: Z => { Z.W.hero.pose = 'sit'; } }),
  soffitta2: pal({ ...SOFF, env: 'internoN', cast: [['brando', 8.4, 7.2, 'left']] }),
  piazza: pal({ map: P, env: 'giorno', x: 14.4, y: 16.6, dir: 'up', cam: [15.4, 15.4], cast: () => [['brando', 16, 16.8, 'up'], ['mercante', 12.2, 14.6, 'right'], ['contadino', 13.9, 13.8, 'down'], ['donna', 15.6, 14, 'down'], ['fabbro', 17.4, 14, 'down'], ['teo', 19.6, 15, 'left'], ['doraX', 12.4, 16.8, 'up'], ...LATTA()] }),
  finestra: pal({ map: P, env: 'notte', x: 13, y: 10.6, dir: 'up', cam: [14.2, 9.8], cast: [['doraX', 16.2, 9.2, 'left'], ['brando', 16.8, 15.6, 'up']] }),
  tetti: pal({ map: P, env: 'notte', x: 7.4, y: 15.2, dir: 'up', cam: [8, 14], cast: [['brando', 12.6, 15.8, 'left'], ['voceCs', 6, 13.2, 'down', { pose: 'sit' }]], prima: Z => { const e = Z.W.get('voceCs'); if (e) e.z = 74; } }),
  pozzo: pal({ map: P, env: 'notte', x: 31.6, y: 15.2, dir: 'right', cam: [32.4, 14], cast: [['brando', 33.8, 15.2, 'left']], prima: Z => { Z.prop('portaCs', 32.5, 12.6); } }),
  ufficio: pal({ map: 'ufficioCs', x: 10, y: 10, dir: 'up', cam: [11, 8], cast: [['brando', 12, 10.4, 'up']] }),
  ufficio2: pal({ map: 'ufficio2Cs', x: 10.6, y: 5.4, dir: 'up', cam: [11, 6], cast: [['brando', 13, 7.4, 'up'], ['voceCs', 12, 4.8, 'left']] }),
  mezzogiorno: pal({ map: P, env: 'giorno', x: 14.4, y: 16.6, dir: 'up', cam: [15.2, 15.4], cast: [['brando', 16.4, 17, 'up'], ['mercante', 12.2, 14.6, 'right'], ['contadino', 13.9, 13.8, 'down'], ['donna', 15.7, 14, 'down'], ['fabbro', 17.4, 14.2, 'down'], ['soldato', 18.7, 15.5, 'left'], ['soldatessa', 18.9, 17, 'left'], ['nives', 12.6, 16.6, 'right']] }),
  locanda: pal({ map: 'locandaCs', x: 9.2, y: 7.6, dir: 'right', cam: [11.2, 7.4], cast: [['brando', 13, 7.6, 'left', SED]], prima: Z => { Z.W.hero.pose = 'sit'; } }),
});
// Da una scena si torna sempre fuori, di notte, davanti a una porta
const scena = (run, dove) => async C => {
  smetti(); let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { S.party = ['zaira', 'brando']; healAll(); const r = await C.battle(k, o); healAll(); S.party = ['zaira']; C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  await C.fade(1, 400); C.goto(P, ...dove, 'down'); S.obj = meta(); C.save(); C.end(); await C.fade(0, 500);
};
const inizio = scena(R.inizio, [15.4, 15.4]), finestra = scena(R.finestra, [14.2, 11]), tetti = scena(R.tetti, [9, 15.6]), porta = scena(R.porta, [31, 15.4]), mattina = scena(R.mattina, [15.4, 15.4]), locanda = scena(R.locanda, [15.4, 15.4]);
// ---------------------------------------------------------------- Le case
const rumori = k => S.flags.rumoriCs?.[k] || 0, ormai = k => rumori(k) >= SCRICCHIOLII, resta = k => Object.keys(CASE52[k].cose).filter(c => !messi(k)[c]);
const veglia = (W, k) => sorveglia(W, { chi: CASE52[k].chi, max: SCRICCHIOLII, rumori: () => rumori(k), scricchiola: () => { (S.flags.rumoriCs ||= {})[k] = rumori(k) + 1; }, sveglia: async C => { await D(C, R.sveglia(k)); } });
const inCasa = k => async C => {
  await C.fade(1, 400); C.goto(CASA[k], 8, 9.4, 'up'); await C.fade(0, 500); await D(C, R.entra(k)); await D(C, `| In tasca, per questa casa, ci sono due cose.\n${Object.values(CASE52[k].cose).map(c => '| ' + c.o).join('\n')}`);
  if (!F('impCs')) { set('impCs'); await D(C, `zaira n| (Prima si guarda, poi si posa. Ogni cosa dove il padrone giurerebbe di averla lasciata.)\nzaira n| (E quando chi dorme si muove, *ferme*. Mani, piedi, pensieri.)`); }
  S.obj = `Guarda la stanza e rimetti a posto ${resta(k).map(c => CASE52[k].cose[c].n).join(' e ')}`; C.save();
};
const tocca = (k, p) => async C => {
  const q = CASE52[k], m = (S.flags.messiCs ||= {})[k] ||= {}; if (ormai(k)) await D(C, `| Non c'è più tempo per guardare: ${q.posti[p].l}.`); else { await D(C, q.posti[p].t); ((S.flags.vistiCs ||= {})[k] ||= {})[p] = 1; }
  const L = Object.keys(q.cose).filter(c => !m[c] || m[c] === p); if (!L.length) return;
  const r = await C.choose(`Posare qualcosa qui? (${q.posti[p].l})`, [...L.map(c => (m[c] ? 'Riprendi ' : 'Posa ') + q.cose[c].n), 'Lascia stare']); if (r === L.length) return;
  if (m[L[r]]) delete m[L[r]]; else m[L[r]] = p; C.sfx('passo'); const n = resta(k); S.obj = n.length ? `Guarda la stanza e rimetti a posto ${n.map(c => q.cose[c].n).join(' e ')}` : 'Esci dalla porta, in punta di piedi'; ui.toast(m[L[r]] ? `Posato: ${q.cose[L[r]].n}` : `Di nuovo in tasca: ${q.cose[L[r]].n}`);
};
const esci = k => async C => {
  const dentro = () => C.walk('zaira', 8, 9, 60), n = resta(k); if (n.length) { await D(C, `zaira n| (Ho ancora in tasca ${n.map(c => CASE52[k].cose[c].n).join(' e ')}.)`); return dentro(); }
  if (await C.choose('Uscire? Dopo non si torna indietro.', ['Esci', 'Ancora un\'occhiata']) !== 0) return dentro();
  smetti(); await D(C, R.esce(k)); (S.flags.fatteCs ||= {})[k] = 1; if (fatte() === 1 && !F('finestraCs')) return finestra(C); if (fatte() === 2 && !F('tettiCs')) return tetti(C);
  await C.fade(1, 400); C.goto(P, ...SOGLIA[k], 'down'); S.obj = meta(); C.save(); await C.fade(0, 500);
};
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
STORY.npcs = m => !qui() ? una.npcs(m) : muto || F('finita') ? [] : m === P ? F('sera52') ? [['mercante', 9, 14.6, 'right'], ['contadino', 20.6, 16.4, 'left'], ['fabbro', 11.4, 17.6, 'up'], ['donna', 17.4, 12.6, 'down']].map(([k, x, y, dir]) => ({ look: k, x, y, dir, talk: C => turns('sera52' + k, ...R.SERA52[k]())(C) })) : [{ look: 'brando', x: F('alba52') ? 28.4 : 16.8, y: 15.6, dir: F('alba52') ? 'right' : 'left', talk: C => F('alba52') ? turns('brandoCs2', ...R.brandoA)(C) : fatte() === 3 ? porta(C) : turns('brandoCs', ...R.brandoN)(C), segno: fatte() === 3 && !F('alba52') }] : DI[m] ? [{ look: CASE52[DI[m]].chi, x: LETTO[DI[m]][0], y: LETTO[DI[m]][1], dir: LETTO[DI[m]][2], pose: 'sitc', still: 1, talk: C => D(C, CASE52[DI[m]].dorme) }] : [];
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? m === P && F('sera52') && !muto ? 'tramonto' : null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? DI[m] ? esci(DI[m]) : null : una.exit?.(m, to);
STORY.shop = async (act, C) => {
  if (!qui()) return una.shop(act, C); if (act === 'csLocanda') return F('sera52') ? locanda(C) : D(C, `| Da Brando. Le luci sono spente, tranne una. La lascia sempre accesa, per chi arriva tardi.`); if (act === 'csMulino') return F('alba52') && !F('sera52') ? mattina(C) : D(C, F('sera52') ? `| Il mulino. Sulla scala c'è ancora un po' di fuliggine, a forma di piede.` : `| Il mulino. La soffitta è lassù, il sacco è qui, sulla spalla.`);
  return fatta(act) ? D(C, F('sera52') ? `| Stasera la porta è aperta. Per una volta non serve entrare.` : `| ${CASE52[act].nome} dorme. Meglio non esagerare.`) : inCasa(act)(C);
};
STORY.dress = (m, W) => {
  if (qui()) { const k = DI[m]; if (k && !muto) { for (const p in CASE52[k].posti) { const q = W.stage.prop(p); if (q) q.act = { l: 'Guarda', run: tocca(k, p) }; } veglia(W, k); } else smetti(); }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata e con il mondo già scelto
STORY.spai1 = async W => { for (const k of ['zaira', 'brando']) { addMember(k, LV); Object.assign(S.roster[k], { wl: 7, arm: k === 'brando' ? 'corazzaV' : 'frac' }); } S.party = ['zaira']; healAll(); S.eroe = 'zaira'; W.enter(P, 15.4, 15.4, 'down', true); return W.run(inizio); };
