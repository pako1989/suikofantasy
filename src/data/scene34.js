// Carta bianca: dove e quando succedono le scene di story34.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll } from '../state.js';
import { STORY, D, F } from './story.js';
import './scene33.js';
import { palco } from './scene3.js';
import './looks34.js';
import './chars34.js';
import '../coreo34.js';
import './maps34.js';
import * as R from './story34.js';
const { PALCHI34, NOMI34, VOCI34, giorno } = R;
Object.assign(STORY.names, NOMI34);
const qui = () => S.storia === 'carta', P = 'spiaggiaCb', O = 'sorgenteCb', V = 'costanzaCb';

let muto = false; // durante una scena la gente la sceglie il palco
const pal = o => C => palco({ ...o, buio: 1, cast: typeof o.cast === 'function' ? o.cast() : o.cast, prima: Z => { for (const e of Z.W.ents) if (e.fol) e.hidden = true; o.prima?.(Z); } })(C);
const cosa = (Z, k, x, y) => Z.W.stage.addProp(k, x, y, { id: 's_' + k });
const DUE = (x, y) => [['gaspareCb', x, y, 'right'], ['pilarCb', x + 3.6, y - .6, 'left']];
const nebbia = L => Z => L.forEach(([x, y], i) => Z.spawn('portaCb', x, y, 'left', { cre: 'nebbiaCb', id: 'ne' + i, solid: 0 }));
Object.assign(PALCHI34, {
  ufficio: pal({ map: 'ufficioCb', x: 7.4, y: 8.4, dir: 'right', cam: [9.6, 7], cast: [['lelioCb', 11.4, 8.4, 'left'], ['falkCb', 9.6, 6, 'down']] }),
  spiaggia: pal({ map: P, x: 19, y: 15, dir: 'down', cam: [19.4, 13.6], cast: [['gaspareCb', 22, 15.4, 'left'], ['pilarCb', 16.4, 14.8, 'right']] }),
  bosco: pal({ map: 'boscoCb', x: 13.4, y: 11.6, dir: 'right', cam: [15, 10], cast: DUE(11.4, 12.6), prima: nebbia([[18.4, 10.4], [20, 12.4], [21, 10]]) }),
  relitto: pal({ map: 'boscoCb', x: 13.4, y: 12, dir: 'up', cam: [15, 10], cast: [['gaspareCb', 16.8, 12, 'up'], ['pilarCb', 11.4, 11.4, 'right']], prima: Z => cosa(Z, 'alberoNCb', 15, 9.6) }),
  grotta: pal({ map: 'grottaCb', x: 8.6, y: 8.4, dir: 'up', cam: [9.8, 6.8], cast: [['gaspareCb', 11.8, 8.8, 'left'], ['pilarCb', 10.2, 7.2, 'up']] }),
  ponte: pal({ map: 'torrenteCb', x: 11, y: 11.4, dir: 'right', cam: [13, 10], cast: DUE(9, 12) }),
  palude: pal({ map: 'paludeCb', x: 13, y: 13.4, dir: 'up', cam: [15, 11], cast: () => [['gaspareCb', 15.6, 13.6, 'up'], ['pilarCb', 10.8, 13.4, 'right'], ...(F('correttaCb') ? [] : [['sestiliaCb', 18.2, 12.4, 'left']])], prima: nebbia([[20.6, 13], [22, 11.6]]) }),
  campana: pal({ map: 'boscoCb', x: 13.6, y: 11.8, dir: 'right', cam: [15, 10], cast: [['gaspareCb', 17.6, 11.6, 'left'], ['pilarCb', 12, 12.8, 'right']], prima: Z => cosa(Z, 'campanaCb', 15.6, 10) }),
  pietre: pal({ map: 'altiCb', x: 12, y: 13, dir: 'right', cam: [15, 11], cast: [['gaspareCb', 14, 14.6, 'left'], ['pilarCb', 10.4, 14, 'right']], prima: Z => { for (let i = 0; i < 6; i++) Z.W.stage.addProp('pietraCb', 13.4 + i * 1.8, 11, { id: 'pi' + i }); } }),
  gola: pal({ map: 'golaCb', x: 13, y: 12, dir: 'right', cam: [15, 10.4], cast: [['gaspareCb', 11, 12.8, 'right'], ['pilarCb', 12, 10.6, 'right'], ['sestiliaCb', 17.4, 11.6, 'left'], ['portaCb', 19.4, 12.8, 'left', { id: 'po1' }], ['portaCb', 19.6, 10.4, 'left', { id: 'po2' }]] }),
  gola2: pal({ map: 'golaCb', x: 13, y: 12, dir: 'right', cam: [15, 10.4], cast: [['gaspareCb', 11.6, 12.8, 'right'], ['pilarCb', 12, 10.6, 'right'], ['sestiliaCb', 15.4, 12.6, 'left'], ['ubaldoCb', 17.6, 10.4, 'left']] }),
  villaggio: pal({ map: V, x: 18.4, y: 16, dir: 'right', cam: [20, 14.4], cast: [['oriaCb', 21.6, 15.4, 'left'], ['ubaldoCb', 20, 13.8, 'down'], ['gaspareCb', 19, 18, 'up'], ['pilarCb', 17, 14.6, 'right'], ['sestiliaCb', 17, 17.4, 'right'], ['nuccioCb', 23, 16.6, 'left']] }),
  sorgenteSera: pal({ map: O, env: 'notte', x: 15.6, y: 14.6, dir: 'right', cam: [17, 13], cast: [['gaspareCb', 20, 14.6, 'left'], ['pilarCb', 18.4, 13.4, 'down']], prima: Z => { cosa(Z, 'falo', 17.6, 15.4); cosa(Z, 'gabbianoCb', 14, 14); } }),
  tetto: pal({ map: V, env: 'notte', x: 21.8, y: 12.2, dir: 'up', cam: [22, 11.4], cast: [['gaspareCb', 20, 13, 'right'], ['pilarCb', 22.8, 14, 'up'], ['oriaCb', 19.6, 14.8, 'up']] }),
  nomi: pal({ map: V, env: 'mattina', x: 20, y: 17.4, dir: 'right', cam: [20.6, 15.4], cast: [['nuccioCb', 22, 17.4, 'left'], ['ubaldoCb', 18.4, 15.6, 'down'], ['oriaCb', 23.4, 15.6, 'left'], ['gaspareCb', 17.4, 17.8, 'right'], ['pilarCb', 21, 15, 'down']] }),
  zia: pal({ map: 'altiCb', x: 14, y: 13, dir: 'right', cam: [15.6, 11], cast: [['nuccioCb', 15.6, 12.6, 'right'], ['gaspareCb', 17.4, 13.8, 'up'], ['pilarCb', 12, 13.8, 'right'], ['ubaldoCb', 11, 12.2, 'right']], prima: Z => cosa(Z, 'ziaCb', 18, 11) }),
  zitti: pal({ map: 'altiCb', env: 'grigio', x: 14, y: 13, dir: 'right', cam: [15.6, 11], cast: [['nuccioCb', 16.4, 12.4, 'left'], ['ubaldoCb', 17.8, 13.8, 'left'], ['gaspareCb', 12, 14, 'right'], ['pilarCb', 12.4, 12, 'right']] }),
  coperta: pal({ map: 'altiCb', x: 14, y: 13, dir: 'down', cam: [15.6, 11.4], cast: [['nuccioCb', 17, 14, 'left'], ['pilarCb', 15.6, 12.4, 'down'], ['gaspareCb', 12.4, 13.4, 'right'], ['ubaldoCb', 18.6, 12.2, 'left']] }),
  vetta: pal({ map: 'vettaCb', x: 13.6, y: 11.8, dir: 'right', cam: [16, 10], cast: [['gaspareCb', 11.6, 12.6, 'right'], ['pilarCb', 12.4, 10.4, 'right'], ['nuccioCb', 10, 11.4, 'right'], ['ubaldoCb', 14.6, 13.6, 'right'], ['oriaCb', 16, 11, 'right'], ['falkCb', 18.8, 11.6, 'left']] }),
  dopo: pal({ map: 'vettaCb', env: 'giorno', x: 14.4, y: 11.8, dir: 'right', cam: [16, 10], cast: [['gaspareCb', 12, 12.6, 'right'], ['pilarCb', 12.8, 10.4, 'right'], ['nuccioCb', 15.6, 13, 'up'], ['ubaldoCb', 11.6, 14.2, 'right'], ['oriaCb', 17, 11, 'left'], ['falkCb', 19, 12, 'left'], ['sestiliaCb', 18.8, 9.6, 'left']] }),
  finUfficio: pal({ map: 'ufficioCb', x: 8.6, y: 6.6, dir: 'right', cam: [9.6, 7], cast: [['lelioCb', 10.8, 6.6, 'left'], ['falkCb', 7, 10.4, 'right'], ['oriaCb', 12.4, 10.4, 'left']] }),
  finMacchia: pal({ map: 'ufficioCb', x: 4.4, y: 8.8, dir: 'up', cam: [9, 7.4], cast: [['lelioCb', 14.4, 8.8, 'up'], ['copistaCb', 6.8, 9, 'left']] }),
  finPera: pal({ map: V, x: 19, y: 18, dir: 'right', cam: [20.4, 16], cast: [['oriaCb', 22.4, 17.2, 'left'], ['falkCb', 23.4, 19, 'left'], ['nuccioCb', 20.6, 16.4, 'down'], ['pilarCb', 17.4, 17, 'right'], ['gaspareCb', 17.2, 19, 'right'], ['ubaldoCb', 22.4, 15, 'down']] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Z = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Z); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const SPIAGGIA = [P, 19, 13.6, 'up'], FONTE = [O, 15, 13.6, 'left'], PAESE = [V, 19.6, 17.4, 'down'];
const W4 = 'vettaCb', giornoUno = scena(R.primoGiorno, FONTE), curva = scena(R.controlla, null), giornoDue = scena(async C => { healAll(); await R.secondoGiorno(C); healAll(); }, PAESE), sera = scena(R.gabbiano, PAESE), giornoTre = scena(async C => { healAll(); await R.terzoGiorno(C); healAll(); }, [W4, 14.4, 11.8, 'right']);
const chiedi = (domanda, si, run) => async C => await C.choose(domanda, [si, 'Non ancora']) === 0 && run(C);
const tavolo = C => giorno() === 1 ? chiedi('Il foglio è bianco. Cominciare la strada?', 'Sì, si disegna', giornoUno)(C) : giorno() === 2 ? F('curvaCb') ? chiedi('Disegnare la strada per la valle?', 'Sì, si parte', giornoDue)(C) : curva(C) : F('notteCb') ? chiedi('Disegnare la strada per la cima?', 'Sì, tutti insieme', giornoTre)(C) : D(C, `| Un tavolo fatto con un boccaporto. Nuccio ci ha lasciato i carboncini, in ordine di quanto sono corti.`);

// ---------------------------------------------------------------- Mappe: persone, cose e inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
const GENTE = N => m => {
  if (m === W4) { N('oriaCb', 21, 10.4, 'left', VOCI34.oria); N('falkCb', 23, 13, 'left', VOCI34.falk); N('ubaldoCb', 9.4, 13.4, 'right', VOCI34.ubaldo); N('nuccioCb', 18.4, 14, 'up', VOCI34.nuccio); N('sestiliaCb', 11.4, 9.4, 'down', VOCI34.sestilia); }
  if (m === V) { N('ubaldoCb', 14, 15.6, 'right', VOCI34.ubaldo); N('oriaCb', 26.6, 19, 'left', VOCI34.oria); N('nuccioCb', 23, 14, 'down', VOCI34.nuccio); N('sestiliaCb', 31, 14.4, 'down', VOCI34.sestilia); }
};
const NOTE = {
  [W4]: { tavolo: C => chiedi('Manca solo l\'ultimo pezzo di costa. Finire la carta?', 'Sì, chiudere il cerchio', scena(R.finali))(C) },
  [P]: { tavolo, barca: `| La barca del commodoro. Sul fondo ci sono una coperta da bambina, piegata, e un biglietto da visita: «Falk e Figlia, Navigazione». La seconda parte è stata cancellata, e poi riscritta.` },
  [O]: { tavolo },
  [V]: { tavolo, timone: `| Il timone della Costanza fa da porta. Per entrare bisogna girare a sinistra di un quarto. A destra, si suona il campanello.`, polena: `| La polena non ha più il naso. Al collo le hanno messo una sciarpa. Le galline le vogliono bene.`, ottavio: C => F('notteCb') ? D(C, `| Il trespolo è vuoto. C'è rimasta una piuma, e una testa d'acciuga.`) : chiedi('Ottavio aspetta la copia della sera. Salire sul tetto?', 'Sì, è ora', sera)(C) },
};
const COME = { tavolo: 'Usa', ottavio: 'Sali' };
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE((look, x, y, dir, talk, o = {}) => L.push({ look, x, y, dir, talk: C => D(C, talk()), ...o }))(m); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? m === W4 && F('cimaCb') ? 'giorno' : m === V && F('notteCb') ? 'mattina' : null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (!qui()) return una.dress(m, W);
  if (!muto) for (const [id, t] of Object.entries(NOTE[m] || {})) { const p = W.stage.prop(id); if (p) p.act = { l: COME[id] || 'Guarda', run: typeof t === 'string' ? C => D(C, t) : t }; }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.carta = async W => { for (const k of ['marziaCb', 'gaspareCb', 'pilarCb']) addMember(k, 8); S.party = ['marziaCb', 'gaspareCb', 'pilarCb']; healAll(); W.enter(P, 19, 13.6, 'down', true); return W.run(scena(R.prologo, SPIAGGIA)); };
