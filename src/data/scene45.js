// Venerdì da Brando: dove e quando succedono le scene di story45.js. ATTENZIONE: contiene la fine di altre storie.
import { S, addMember, healAll } from '../state.js';
import { STORY, D } from './story.js';
import './scene44.js';
import { palco } from './scene3.js';
import './maps45.js';
import * as R from './story45.js';
const { PALCHI45, OBIETTIVI45, COSE45, OSPITI, presenti, sentito, pronti, come } = R, qui = () => S.storia === 'venerdi';
let muto = false; // durante una scena la gente la sceglie il palco
// Cinque da una parte e quattro dall'altra. Runa sta in fondo, perché il lupo occupa parecchio
const POSTI = { corvo: [6.4, 7.8, 'down'], selene: [8.2, 7.8, 'down'], ottavia: [10, 7.8, 'down'], latta: [11.8, 7.8, 'down'], saya: [13.6, 7.8, 'down'], goran: [7, 10.9, 'up'], oreste: [8.9, 10.9, 'up'], fosco: [10.8, 10.9, 'up'], runa: [12.8, 10.9, 'up'] };
const TAVOLA = { corvo: 6.7, goran: 7.55, selene: 8.4, fosco: 9.25, ottavia: 10.1, runa: 10.95, latta: 11.8, oreste: 12.65, saya: 13.5 };
// Quello che ognuno ha portato, secondo il suo finale. Runa col secondo porta un cuscino, e sta per terra
const DONI = { corvo: ['ficoVn', 'nodoVn', 'mappaVn'], selene: ['paneVn', 'bustaVn', 'calzaVn'], runa: ['listelloVn', 'cuscinoVn', 'ossoVn'], goran: ['cardineVn', 'chiodiVn', 'bicchiereVn'], fosco: ['vasettoVn', 'scodellaVn', 'manigliaVn'], latta: ['tazzeVn', 'tazzeVn', 'tazzeVn'], ottavia: ['torreVn', 'banderuolaVn', 'compitoVn'], oreste: ['ramoVn', 'quadernoVn', 'battenteVn'], saya: ['sassoVn', 'registroVn', 'listaVn'] };
const doni = W => { for (const k of presenti()) if (sentito(k) && !W.stage.prop('dono_' + k)) { const n = DONI[k][come(OSPITI[k])]; if (n === 'cuscinoVn') W.stage.addProp(n, 3.4, 5.4, { id: 'dono_' + k, nofoot: 1, solid: 0 }); else W.stage.addProp(n, TAVOLA[k], 9.45, { id: 'dono_' + k, nofoot: 1, solid: 0 }); } };
// Le sedie libere; con «tutte», quando a tavola non c'è ancora nessuno, o non c'è più
const sedie = (W, tutte) => { for (const k in POSTI) if ((tutte || !presenti().includes(k)) && !W.stage.prop('sedia_' + k)) W.stage.addProp('sediaBu', POSTI[k][0], POSTI[k][1], { id: 'sedia_' + k }).act = { l: 'Guarda', run: COSE45.sedia }; };
const cast = () => presenti().map(k => [k, ...POSTI[k]]), pal = o => palco({ buio: 1, map: 'locVn', ...o, prima: Z => { sedie(Z.W, o.tutte); doni(Z.W); if (o.tutte > 1) Z.W.stage.addProp('sediaBu', 14.8, 9.4, { id: 'nona' }); } });
Object.assign(PALCHI45, {
  prima: pal({ tutte: 1, x: 8.8, y: 7.2, dir: 'right', cam: [10, 8.6], cast: [['nellaBu', 11.2, 7.2, 'left']] }),
  arrivi: C => pal({ x: 9, y: 12.6, dir: 'right', cam: [10, 9.6], cast: [['nellaBu', 11.4, 12.6, 'left'], ...cast()] })(C),
  cena: C => pal({ x: 5.9, y: 9.4, dir: 'right', cam: [10, 9.2], cast: [['nellaBu', 14.2, 9.4, 'left'], ...cast()] })(C),
  tardi: C => pal({ tutte: presenti().length < Object.keys(POSTI).length ? 1 : 2, x: 8.6, y: 12.4, dir: 'right', cam: [10, 10.4], cast: [['nellaBu', 12.8, 12.4, 'left']] })(C),
});
const apri = async C => { C.scene(); muto = true; try { await R.apertura(C); } finally { muto = false; } healAll(); await C.fade(1, 450); C.goto('locVn', 10, 12.8, 'up'); C.save(); C.end(); await C.fade(0, 500); };
const servi = async C => {
  if (!pronti()) return D(C, '| La minestra borbotta. Ha ancora qualcosa da dire, e anche gli ospiti.');
  if (await C.choose('Portare in tavola?', ['Sì', 'Ancora un giro']) !== 0) return; C.scene(); muto = true; try { await R.cena(C); } finally { muto = false; }
};
// Dopo ogni chiacchiera: quello che uno ha portato compare in tavola, e l'obiettivo cambia quando si è sentito tutti
const segna = W => { doni(W); S.obj = pronti() ? OBIETTIVI45.servi : OBIETTIVI45.giro; }, con = f => async C => { await f(C); segna(C.W); C.save(); };
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit };
STORY.npcs = m => !qui() ? una.npcs(m) : muto || m !== 'locVn' ? [] : [{ look: 'nellaBu', x: 4.6, y: 7, dir: 'right', talk: con(R.nella) }, ...presenti().map(k => ({ look: k, x: POSTI[k][0], y: POSTI[k][1], dir: POSTI[k][2], talk: con(R.parla(k)) }))];
STORY.music = m => qui() ? 'villaggio' : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? true : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => {
  if (qui() && !muto && m === 'locVn') {
    sedie(W); segna(W);
    for (const [id, l, run] of [['muro', 'Conta', COSE45.muro], ['banco', 'Guarda', COSE45.banco], ['stufa', 'Servi', servi]]) W.stage.prop(id).act = { l, run };
  }
  una.dress(m, W);
};
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.venerdi = async W => { addMember('brando', 9); S.party = ['brando']; healAll(); W.enter('locVn', 10, 12.8, 'up', true); return W.run(apri); };
