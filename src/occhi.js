// I momenti rivissuti da un altro personaggio (testi in src/data/occhi.js): si mette da parte la partita, si gioca il ricordo, e poi torna tutto com'era.
// La partita vera resta salvata in «auto» prima di cominciare: chiudendo il gioco a metà si riparte dal falò.
import { S, save, elimina } from './state.js';
import { ui, auto } from './ui.js';
import { STORY, D } from './data/story.js';
import { OCCHI, compagni, mappeOcchi } from './data/occhi.js';
import { LEGGENDE } from './data/leggende.js';
import { vale } from './data/diario.js';
let foto = null, tempo = 0;
export const inRicordo = () => S.storia === 'occhi';
// Quelli che si possono rivivere: prima i nuovi
export const aperti = () => S.storia ? [] : OCCHI.filter(o => vale(o.se)), nuovi = () => aperti().filter(o => !(S.occhi || []).includes(o.id));
export const titolo = o => o.leg ? `«${o.t}», raccontata da ${o.di}` : `«${o.t}», secondo ${o.di}`;
// I racconti al falò (src/data/leggende.js) usano lo stesso motore: sentiti in S.racconti, con quanto sono cresciuti
const sentito = o => o.id in (S.racconti || {});
export const daSentire = () => S.storia ? [] : LEGGENDE.filter(o => vale(o.se)), racconti = () => daSentire().filter(o => !sentito(o)), fatta = o => o.leg ? sentito(o) : (S.occhi || []).includes(o.id);
const occhio = id => OCCHI.find(o => o.id === id) || LEGGENDE.find(o => o.id === id);
const adesso = () => occhio(S.flags.ricordo);
const riempi = o => { for (const k in S) delete S[k]; Object.assign(S, o); };
// Parte da dentro una scena (C). Quando la scena finisce i comandi sono di chi si guida nel ricordo
export async function rivivi(C, id) {
  const o = occhio(id), W = C.W; C.save(); foto = JSON.stringify(S); const v = JSON.parse(foto); tempo = v.time;
  const P = { detto: v.flags.detto, duello: v.flags.duello, cella: v.flags.kasimirCella, compagni: compagni(v.roster), casa: v.flags.casaScelta, ione: v.flags.vigiliaIone, grande: !!v.flags.ilaria5, biscotti: v.flags.biscotti, caduta: v.chat?.caduta }; await C.fade(1, 600); await C.card(o.t, `${o.leg ? `Un racconto di ${o.di}` : `Secondo ${o.di}`} · ${o.quando}`, 3200);
  riempi({ v: v.v, partita: v.partita + 'r', storia: 'occhi', eroe: o.chi, diff: v.diff, map: o.map, flags: { ricordo: id, P }, party: [o.chi], roster: {}, items: {}, gold: 0, time: v.time, chests: {}, met: {}, bond: {}, chat: {}, obj: '' });
  W.enter(o.map, o.x, o.y, o.dir, true); C.env(o.env); C.post('sepia', o.leg ? .14 : .28); C.scene(); C.music(o.music); await C.fade(0, 900); await o.inizio(C, P); C.obj(o.obj);
}
// Torna alla partita: `visto` 1 se il ricordo è finito, 0 se si è lasciato a metà
export async function torna(C, visto) {
  const id = S.flags.ricordo, o = occhio(id), grossa = S.flags.grossa || 0, t = S.time; await C.fade(1, 900); C.post('sepia', 0); riempi(JSON.parse(foto)); foto = null; S.time = tempo + Math.max(0, t - tempo);
  if (visto && o.leg) (S.racconti ||= {})[id] = grossa; else if (visto && !(S.occhi ||= []).includes(id)) S.occhi.push(id); C.W.enter(S.map, S.x, S.y, S.dir, true); ui.objective(S.obj); elimina('occhi.auto'); save('auto');
  await C.fade(0, 700); if (visto) ui.toast(o.leg ? `Racconti ascoltati: <b>${Object.keys(S.racconti).length} di ${LEGGENDE.length}</b>` : `Rivissuti: <b>${S.occhi.length} di ${OCCHI.length}</b>`);
}
// Nel ricordo il pulsante del menu serve solo per uscirne
// (finché la domanda è aperta non si cammina e non si parla: due scene insieme bloccherebbero il gioco)
export const esci = async W => { W.lock++; const n = auto.on ? 0 : await ui.choose(adesso().leg ? 'È un racconto: si può smettere di ascoltare.' : 'È un ricordo: non si può cambiare niente.', ['Continua', 'Torna al presente'], { menu: 1 }); W.lock--; if (n === 1) await W.run(C => torna(C, 0)); };
// Una scena del ricordo: se finisce con 'fine', si torna al presente
const scena = f => async C => { const o = adesso(); C.scene(); const r = typeof f === 'string' ? await D(C, f) : await f(C); if (r === 'fine' && adesso() === o) await torna(C, 1); };

// Va chiamata per ultima, quando tutti i capitoli hanno messo i loro agganci: qui devono comandare i ricordi
export function allaccia() {
  mappeOcchi(); const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
  STORY.npcs = m => { if (!inRicordo()) return una.npcs(m); const L = [], o = adesso(); if (o.map === m) o.gente((look, x, y, dir, tk, q = {}) => L.push({ look, x, y, dir, talk: scena(tk), ...q }), S.flags.P); return L; };
  STORY.dress = (m, W) => { if (!inRicordo()) return una.dress(m, W); const o = adesso(); if (o.map !== m) return; o.arredi?.(W.stage, S.flags.P); for (const p of W.stage.props) if (p.act) p.act = { ...p.act, run: scena(p.act.run) }; STORY.zones[m] = (o.zone?.(S.flags.P) || []).map(z => ({ ...z, run: scena(z.run) })); };
  STORY.music = m => inRicordo() ? adesso().music : una.music(m); STORY.env = m => inRicordo() ? adesso().env : una.env?.(m); STORY.noFoes = m => inRicordo() || una.noFoes(m); STORY.exit = (m, to) => inRicordo() ? null : una.exit?.(m, to);
}
