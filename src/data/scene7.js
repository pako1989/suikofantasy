// Il colpo di Zaira: dove e quando succedono le scene di story7.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll, gainXp } from '../state.js';
import { ui } from '../ui.js';
import { CHARS } from './chars.js';
import { T } from '../util.js';
import { STORY, D, F, set, turns, talk } from './story.js';
import './scene6.js';
import { palco } from './scene3.js';
import './looks7.js';
import './chars7.js';
import '../coreo7.js';
import './maps7.js';
import * as R from './story7.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
import { alleSpalle } from '../ronda.js';
import { MAPS } from './maps.js';
const { PALCHI7, NOMI7, SERE } = R;
Object.assign(STORY.names, NOMI7);
const qui = () => S.storia === 'zaira';

let muto = false; // durante una scena gli abitanti li sceglie il palco
// banda: dove si mettono i complici già reclutati, che siano o no nel gruppo che combatte. Chi non è in elenco non si vede.
const P = o => palco({ buio: 1, ...o, prima: C => { for (const e of C.W.ents) if (e.fol) e.hidden = true; for (const [id, x, y, d, q = {}] of o.banda || []) { if (!S.roster[id]) continue; const e = C.W.ents.find(e => e.fol && e.id === id); if (e) { e.hidden = false; C.place(id, x, y, d); Object.assign(e, q); } else C.spawn(id, x, y, d, { compagno: 1, ...q }); } o.prima?.(C); } });
const intorno = (x, y) => [['ortensia', x - 1.5, y + .6, 'up'], ['nino', x + 1.6, y + .6, 'up'], ['pia', x - .6, y + 1.5, 'up'], ['anselmo', x + .8, y + 1.5, 'up']];
const TAVOLO = [['ortensia', 9.8, 8.8, 'right'], ['nino', 15.8, 8.8, 'left'], ['pia', 10.4, 10.8, 'right'], ['anselmo', 13, 7.2, 'down']];
Object.assign(PALCHI7, {
  finestra: P({ map: 'palazzoZ', x: 4, y: 9, dir: 'right', cam: [5, 8.4], cast: [['maggiordomo', 14, 10, 'right']] }),
  calle: P({ map: 'altarivaZ', env: 'notte', x: 22, y: 21, dir: 'right', cam: [24, 19.6], cast: [['fermo', 25.4, 21, 'left'], ['gildano', 27, 20.4, 'left'], ['gildano', 27, 22, 'left', { id: 'g2' }]] }),
  gilda: P({ map: 'gildaZ', x: 12.6, y: 8.2, cam: [13, 6.6], cast: [['clelia', 12.6, 5, 'down', { solid: 0 }], ['fermo', 15.6, 8, 'left']] }),
  teatro: P({ map: 'teatro', x: 14.6, y: 9.4, dir: 'left', cam: [11.6, 7.4], cast: [['vanni', 11, 6.2, 'down'], ['dama', 8.2, 6.2, 'right'], ['ortensia', 12.6, 9.2, 'up'], ['nobile', 5.4, 12.2, 'up', { solid: 0 }], ['nonna', 16, 12.2, 'up', { solid: 0 }], ['anziano', 6.2, 14.4, 'up', { solid: 0 }], ['donna', 15, 14.4, 'up', { solid: 0 }]], banda: [['nino', 16.6, 9.6, 'left'], ['pia', 17.6, 9, 'left'], ['anselmo', 17.8, 10, 'left']] }),
  gondola: P({ map: 'altarivaZ', x: 15.8, y: 24.8, dir: 'right', cam: [18, 23.6], cast: [['nino', 18, 24.3, 'left', { solid: 0 }]], banda: [['ortensia', 15.4, 23.8, 'right'], ['pia', 16.6, 25.4, 'right'], ['anselmo', 15.2, 25.4, 'right']] }),
  botti: P({ map: 'altarivaZ', env: 'tramonto', x: 44.6, y: 37.8, dir: 'right', cam: [44.4, 36.4], cast: [['pia', 46.4, 37.6, 'left']], banda: [['ortensia', 43.8, 38.7, 'right'], ['nino', 45.2, 38.8, 'right'], ['anselmo', 46.6, 38.7, 'left']] }),
  fila: P({ map: 'altarivaZ', x: 38.4, y: 14, dir: 'right', cam: [41, 12], cast: [['anselmo', 40, 13.2, 'down', { pose: 'sit' }], ['nonna', 41.6, 12.4, 'left'], ['donna', 42.8, 12, 'up'], ['contadino', 43.8, 12.4, 'up'], ['minatore', 44.8, 12, 'up'], ['bimba', 42.6, 13.6, 'left']], banda: [['ortensia', 37.4, 14.6, 'right'], ['nino', 36.6, 13.8, 'right'], ['pia', 38.2, 15.4, 'right']] }),
  covo: P({ map: 'covoZ', x: 13, y: 10.8, cam: [12.8, 8.2], banda: TAVOLO }),
  sportello: P({ map: 'monteZ', env: 'interno', x: 21.8, y: 39.6, cam: [22.4, 37.8], cast: [['contabile', 20, 36.6, 'down', { solid: 0 }], ['anziano', 17.8, 41.4, 'up'], ['donna', 18.8, 42.2, 'up']], banda: [['ortensia', 20.2, 39.2, 'up']], prima: C => { C.prop('telo', 24.6, 36.4); } }),
  riva: P({ map: 'altarivaZ', env: 'notte', x: 10.6, y: 20.4, dir: 'right', cam: [11.8, 19.4], banda: [['nino', 9.2, 21, 'right']], prima: C => { C.prop('barca', 13, 20.8); } }),
  prova: P({ map: 'altarivaZ', env: 'notte', x: 44.4, y: 37.8, dir: 'right', cam: [45, 36.2], banda: [['pia', 46.2, 37.7, 'left']] }),
  conti: P({ map: 'covoZ', x: 12, y: 10.6, cam: [13, 8.2], banda: [['anselmo', 13, 7.2, 'down'], ['nino', 20.8, 9.4, 'left', { pose: 'sit' }], ['pia', 20.8, 11.4, 'left', { pose: 'sit' }]] }),
  forno: P({ map: 'fornoZ', x: 8, y: 7.8, cam: [7.4, 6.4], cast: [['geremia', 5.6, 6.2, 'right']] }),
  tetti: P({ map: 'terrazza', env: 'notte', x: 12, y: 7, cam: [13.4, 6.8] }),
  iacqua: P({ map: 'altarivaZ', env: 'notte', x: 13, y: 11.4, dir: 'up', cam: [12.4, 10.6], banda: [['ortensia', 13.6, 12.2, 'up'], ['pia', 12.4, 12.4, 'up'], ['anselmo', 13.2, 13, 'up'], ['nino', 10.4, 11.8, 'right']], prima: C => { if (R.asso('acqua')) C.place('nino', 12.6, 13.4, 'up'); C.prop('barca', 13, 13); } }),
  itetti: P({ map: 'altarivaZ', env: 'notte', x: 46.6, y: 14.2, cam: [45.6, 11.8], banda: [['pia', 47.8, 13.8, 'left'], ['ortensia', 45.2, 14.8, 'up'], ['nino', 44, 14.4, 'up'], ['anselmo', 44.6, 15.6, 'up']] }),
  iporta: P({ map: 'monteZ', env: 'specchi', x: 24.5, y: 41.4, cam: [24.5, 39.4], cast: [['guardiaZ', 24.5, 38.4, 'down'], ['nobile', 19.6, 41, 'right'], ['dama', 20.8, 41, 'left'], ['maschera', 28.6, 40.4, 'left'], ['vedova', 30.6, 41, 'left'], ['nobile', 30, 43, 'up', { id: 'n2' }]], banda: intorno(24.5, 41.6) }),
  silenzio: P({ map: 'monteZ', x: 24.5, y: 5, cam: [24.5, 4.6], banda: [['ortensia', 22.4, 6.4, 'up'], ['nino', 26.6, 6.6, 'up']] }),
  caveau: P({ map: 'cavoZ', x: 11.8, y: 9.6, cam: [11.8, 8.6], banda: [['ortensia', 9.8, 10.2, 'up'], ['nino', 13.8, 10.2, 'up']] }),
  barca: P({ map: 'altarivaZ', env: 'notte', x: 33, y: 28.3, dir: 'right', cam: [34.6, 27.2], banda: [['ortensia', 34.2, 28.2, 'left', { pose: 'sit' }], ['pia', 35.2, 28.3, 'left', { pose: 'sit' }], ['anselmo', 36.3, 28.2, 'left', { pose: 'sit' }], ['nino', 37.4, 28.4, 'left']], prima: C => { for (const e of C.W.stage.props) if (e.k === 'barca' && Math.abs(e.x / T - 34.5) < 1) e.x = 34.3 * T; C.prop('barca', 36.4, 29); } }),
  molo: P({ map: 'moloZ', x: 5, y: 11.4, dir: 'right', cam: [12, 11], cast: [['gildano', 18, 9.4, 'down'], ['gildana', 28, 15, 'left']], banda: [['pia', 6.2, 12.2, 'right'], ['ortensia', 4, 12.2, 'right'], ['nino', 3.6, 11, 'right'], ['anselmo', 5, 13, 'right']] }),
  parata: P({ map: 'moloZ', x: 21, y: 14.2, dir: 'right', cam: [23.6, 13], cast: [['gildana', 25.4, 14.2, 'left'], ['gildano', 26.6, 13.4, 'left']], prima: C => { C.prop('cassa', 17, 10.2, { nofoot: 1 }); }, banda: [['ortensia', 17, 10.3, 'right', { z: 15 }], ['nino', 19.6, 15, 'right'], ['pia', 19.4, 13.8, 'right'], ['anselmo', 18.4, 14.8, 'right']] }),
  parata2: P({ map: 'moloZ', x: 23.6, y: 14.8, dir: 'right', cam: [26, 13.2], cast: [['fermo', 26.6, 14.8, 'left'], ['clelia', 29.8, 14.2, 'left'], ['nonna', 19, 16, 'right'], ['conteZ', 17.6, 15, 'right'], ['maschera', 18.2, 16.4, 'right'], ['donna', 17, 16.2, 'right']], banda: [['ortensia', 21.8, 14, 'right'], ['nino', 21.8, 15.6, 'right'], ['pia', 20.8, 14.8, 'right'], ['anselmo', 20.4, 16, 'right']] }),
  fineC: P({ map: 'moloZ', x: 25, y: 14.8, dir: 'right', cam: [27, 13.4], cast: [['clelia', 28.8, 14.6, 'left', { pose: 'hurt' }], ['nonna', 19, 16, 'right'], ['conteZ', 17.6, 15, 'right'], ['maschera', 18.2, 16.4, 'right'], ['donna', 17, 16.2, 'right']], banda: [['ortensia', 23.2, 14, 'right'], ['nino', 23.4, 15.8, 'right'], ['pia', 22.2, 14.8, 'right'], ['anselmo', 21.8, 16, 'right']], prima: C => { C.prop('cassaG', 38.6, 12.6); } }),
  ripartizione: P({ map: 'altarivaZ', env: 'tramonto', x: 26, y: 21, cam: [26.4, 19.6], banda: [['ortensia', 24.2, 20.6, 'right'], ['nino', 28.6, 21.4, 'left'], ['pia', 25, 22, 'up'], ['anselmo', 27.4, 20.2, 'down']], prima: C => { for (const [k, x, y] of [['cassa', 29.8, 20.4], ['cassa', 30.6, 21], ['barile', 23, 21.4], ['cassa', 22.4, 20.6]]) C.prop(k, x, y); } }),
  davanzale: P({ map: 'altarivaZ', env: 'alba', x: 45.6, y: 23.2, dir: 'right', cam: [44.8, 21.6], prima: C => { C.prop('sacchi', 46.6, 22.4); } }),
  ultima: P({ map: 'altarivaZ', env: 'notte', x: 41, y: 38, dir: 'right', cam: [42, 36.6], banda: [['pia', 42.4, 37.4, 'left', { pose: 'sit' }], ['nino', 43.8, 38, 'left', { pose: 'sit' }], ['ortensia', 45.2, 37.4, 'left', { pose: 'sit' }], ['anselmo', 42.8, 38.6, 'left', { pose: 'sit' }]], prima: C => { C.prop('cassaG', 40, 37.2, { nofoot: 1 }); C.prop('lanterna', 44.4, 37); C.spawn('gildano', 48.8, 38.2, 'left', { id: 'gildano' }); } }),
  mattina: P({ map: 'altarivaZ', env: 'mattina', x: 26, y: 20, soli: 1, cam: [42.6, 36.6], cast: [['gildana', 40, 37.8, 'right'], ['gildano', 38.8, 38.4, 'right']], banda: [['pia', 42, 37.4, 'left'], ['nino', 43.6, 38.2, 'left'], ['ortensia', 45, 37.4, 'left'], ['anselmo', 42.2, 38.6, 'left']] }),
  strada: P({ map: 'primaI', env: 'tramonto', x: 9.6, y: 41.6, dir: 'down', cam: [10, 40.6], prima: C => { C.prop('cassaG', 9.6, 41.2, { nofoot: 1 }); C.pose('zaira', 'sit'); } }),
  piazza: P({ map: 'ponteluce', env: 'giorno', x: 21.6, y: 27.4, dir: 'right', cam: [21.6, 26], cast: [['bimbo', 22.3, 27.6, 'left'], ['bimba', 20.3, 27.8, 'right'], ['bimba', 20.8, 26.5, 'down', { id: 'b2' }], ['bimbo', 22.6, 26.5, 'down', { id: 'b3' }], ['aren', 30, 18.4, 'left'], ['contadino', 28.4, 17.8, 'left'], ['donna', 29, 19, 'left']] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Q = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; } });
  C.scene(); muto = true; try { await run(Q); } finally { muto = false; C.post('wave', 0); }
  if (dopo) { await C.fade(1, 450); C.goto(...(typeof dopo === 'function' ? dopo() : dopo)); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const AL_COVO = ['covoZ', 13, 10.8, 'up'], entra = async (C, ...a) => { await C.fade(1, 260); C.sfx('door'); C.goto(...a); C.save(); await C.fade(0, 300); };

// ---------------------------------------------------------------- Le quattro sere e la notte del colpo
export const sere = () => Object.keys(S.flags.sere || {}).length;
async function tavolo(C) {
  const n = sere();
  if (n >= 4) { if (await C.choose('È martedì sera. Quando si esce di qui non si torna indietro, e nel gruppo che entra si sta in quattro.', ['È ora', 'Non ancora'])) return; return scena(async Q => { await R.vigilia(Q); await R.ingresso(Q); }, () => ['monteZ', ...R.PARTENZA[S.flags.strada]])(C).then(() => C.obj('Raggiungi il caveau. Le guardie vedono solo davanti a sé: alle spalle si possono sorprendere')); }
  const L = Object.entries(SERE).filter(([id, v]) => v[1] <= n && !S.flags.sere?.[id]); const r = await C.choose(`${['Restano quattro sere', 'Restano tre sere', 'Restano due sere', 'Resta una sera'][n]}. Come la usi?`, [...L.map(([, v]) => v[0]), 'Non ancora']); if (!L[r]) return;
  await scena(async Q => { await R.sera(Q, L[r][0]); if (sere() === 2 && !F('sospetto')) await R.sospetto(Q); }, AL_COVO)(C); C.obj(sere() < 4 ? `${['', 'Restano tre sere', 'Restano due sere', 'Resta una sera'][sere()]}. Decidi come usarle al tavolo del piano` : 'È martedì. Quando la banda è pronta, vai al tavolo del piano');
}

// ---------------------------------------------------------------- Le ronde: [chiave, aspetto, percorso, scontro]
const RONDE = {
  palazzoZ: [['maggiordomo', 'maggiordomo', [[10, 10], [22, 10]]]],
  monteZ: [['r1', 'guardiaZ', [[9, 29], [20, 29]], 'rondaZ'], ['r2', 'guardiaZ', [[40, 29], [29, 29]], 'rondaZ'], ['r3', 'guardiaZ', [[19, 39.6], [31, 39.6]], 'rondaZ'], ['r4', 'guardiaZ', [[10, 16.4], [21, 16.4], [21, 20], [10, 20]], 'rondaZ2'], ['r5', 'guardiaZ', [[39.6, 20], [28, 20], [28, 16.4], [39.6, 16.4]], 'rondaZ2']],
  moloZ: [['m1', 'gildana', [[8, 9.4], [18, 9.4]], 'tettiZ'], ['m2', 'gildana', [[38, 9.4], [28, 9.4]], 'tettiZ'], ['m3', 'gildana', [[17, 15.6], [30, 15.6]], 'tettiZ']],
};
const via = (m, k) => { (S.foes ||= {})[m + '_' + k] = 1; };
function guardie(m, W) {
  for (const [k, look, giro, scontro] of RONDE[m] || []) {
    const stato = S.foes?.[m + '_' + k]; if (stato === 1 || (F('meno') && (k === 'r3' || k === 'r2'))) continue;
    const e = W.add({ look, id: k, x: giro[0][0], y: giro[0][1], dir: 'right', solid: 0 });
    if (stato === 2) { e.fuori = 1; e.pose = 'sit'; continue; }
    e.ronda = giro; e.tappa = 1; e.passo = scontro ? 38 : 32; e.still = 1;
    if (!scontro) { e.scoperto = async w => { const C = w.C; C.scene(); await C.emote(k, '!'); await R.maggiordomo(C); await C.fade(1, 300); C.place('zaira', 4, 9.6, 'right'); w.trail = []; w.grace = w.t + 1.5; await C.fade(0, 300); }; continue; }
    e.quando = alleSpalle; e.verb = 'Lega i lacci'; e.talk = async C => { const n = S.flags.lacci || 0; S.flags.lacci = n + 1; e.fuori = 1; e.mv = false; e.pose = 'sit'; e.quando = () => false; S.foes[m + '_' + k] = 2; await R.lacci(C, e, n); C.gold(15); for (const u of gainXp(55, S.roster.zaira.lv)) ui.toast(`${CHARS[u.id].name} sale al livello <b>${u.to}</b>`); C.save(); };
    e.scoperto = async w => { const C = w.C; C.scene(); e.face(w.hero.x - e.x, w.hero.y - e.y); await (m === 'moloZ' ? R.vistoMolo : R.visto)(C, e); await C.battle(scontro); C.music(MAPS[m].music); via(m, k); C.remove(k); w.grace = w.t + 2.5; C.save(); };
  }
}

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const GENTE = {
  altarivaZ(N) {
    if (F('davanzali')) { N('gondoliere', 31.6, 25, 'left', talk(`gondoliere n| Stamattina ho visto un uomo grande e grosso remare a occhi chiusi. Cantava. Piangeva, anche. Però andava dritto.`)); N('maschera', 21, 17, 'right', talk(`maschera n| Il Carnevale è finito ieri. Ma mi è tornato l'orologio di mio padre, e la maschera non me la voglio togliere. Mi si vede la faccia.`)); N('contadino', 40, 13.4, 'up', talk(`contadino n| Il Monte ha chiuso. Dicono che al suo posto ci fanno due case.\ncontadino n| Era ora che lì dentro ci abitasse qualcuno.`)); N('bimba', 28, 20.4, 'down', talk(`bimba n| Sul mio davanzale c'era la mia bambola! Con un nastro di miccia!\nbimba f| La mamma dice di non accenderla.`), { wander: 1.4 }); return; }
    if (!S.roster.nino) N('nino', 18, 24.3, 'left', scena(R.nino, ['altarivaZ', 20.4, 24.6, 'down']), { solid: 0 });
    if (!S.roster.pia) N('pia', 46.4, 37.6, 'left', scena(R.pia, ['altarivaZ', 44.6, 37.9, 'left']));
    if (!S.roster.anselmo) { N('anselmo', 40, 13.2, 'down', scena(R.anselmo, ['altarivaZ', 39, 14.4, 'down']), { pose: 'sit' }); N('contadino', 43.8, 12.4, 'up', talk(`contadino n| Io impegno l'aratro. Così posso comprare i semi. Poi non so con cosa li pianto, ma un problema alla volta.`)); }
    N('nonna', 41.8, 13, 'left', turns('nonnaZ', `nonna n| Ho impegnato il mattarello. Mio marito non se n'è accorto. Mio marito non si accorge di niente, da quando è morto.`, `nonna n| Quaranta corone per il mattarello, e me ne chiedono centoventi. Il mattarello, a quel prezzo, potrebbe almeno stendere la pasta da solo.`));
    N('mercante', 37.6, 20.4, 'down', async C => { await turns('ambZ', `mercante n| Maschere, unguenti, coriandoli! I coriandoli sono le ricevute del Monte tagliate piccole. Portano fortuna. A me.`, `mercante n| Torna spesso. Cioè, spenda spesso.`)(C); await C.shop('zaira'); }, { verb: 'Compra', name: 'Ambulante' });
    N('gondoliere', 31.6, 25, 'left', turns('gonZ', `gondoliere n| Se cerca Passalacqua, è di là. Lo riconosce: è l'unico di noi con le scarpe asciutte.`, `gondoliere n| Di notte passano dei barconi senza luce. Io non li vedo. Mi hanno pagato bene per non vederli, poi hanno smesso di pagarmi, e ho cominciato a vederli.`));
    N('maschera', 21, 17, 'right', turns('masZ', `maschera n| Buonasera, Contessa.\nzaira n| Non sono una contessa.\nmaschera n| Nemmeno io sono un pavone. È Carnevale, faccia un piccolo sforzo.`, `maschera n| Porto questa maschera da tre settimane. Ieri mia moglie mi ha detto che sono molto migliorato.`));
    N('dama', 22, 17, 'left', turns('damZ', `dama n| Martedì bruceranno i carri in mare. È una tradizione antichissima. Ha nove anni.`, `dama n| I carri li offre il Monte. Dicono che il Direttore sia un benefattore. Dicono anche che non esista. Le due cose vanno spesso insieme.`));
    N('bimbo', 30.6, 20.6, 'down', turns('bimZ', `bimbo n| Da grande faccio il ladro!\nzaira n| Ah sì? E la regola numero uno?\nbimbo n| Correre!\nzaira g| ...Quella è la zero.`, `bimbo n| Ho visto un signore nero nero che parla coi cartelli. Gli ho chiesto se aveva quello con scritto «ciao». Ce l'aveva.`), { wander: 1.6 });
    N('guardiaZ', 44.4, 13, 'down', turns('guaZ', `guardiaZ n| Il Monte apre alle nove e chiude un occhio alle cinque.\n| Ci pensa.\nguardiaZ n| Non lo dica in giro, che ho detto dell'occhio.`, `guardiaZ n| Martedì faccio il turno di notte. Guarderò i fuochi dalla finestra. Di spalle al caveau, purtroppo.`));
  },
  covoZ(N) {
    if (!F('covo') || F('notte')) return; const sta = k => !S.party.includes(k);
    if (sta('ortensia')) N('ortensia', 9, 6.2, 'down', turns('ocZ', `ortensia n| Queste maschere mi conoscono tutte. Quella lì ha fatto il Doge per vent'anni. Meglio di tre attori.`, `ortensia n| Se devo aspettare, aspetto in costume.`)); if (sta('nino')) N('nino', 19, 8, 'left', turns('ncZ', `nino n| Ho sentito gocciolare. Ditemi che è il tetto.`, `nino n| Qui è bello. È lontano da tutto quello che è bagnato.`)); if (sta('pia')) N('pia', 6, 11, 'right', turns('pcZ', `pia n| HO MESSO LA POLVERE VICINO ALLA STUFA! COSÌ STA ASCIUTTA!\nzaira s| ...\npia n| SCHERZO! LA FACCIA CHE HAI FATTO!`, `pia n| La polvere è fuori. Al freddo. Sotto una coperta. Sono una professionista.`)); if (sta('anselmo')) N('anselmo', 13, 7.2, 'down', turns('acZ', `anselmo n| Ho rifatto l'ala est. Con il pane duro. Così dura.`, `anselmo n| Chi non viene nel gruppo di quattro resta alla via d'uscita. È un lavoro anche quello. Forse il più difficile: aspettare.`));
  },
  fornoZ(N) { N('geremia', 5.6, 6.2, 'right', async C => { await turns('gerZ', `geremia n| Il pane esce alle sei. Quello di ieri è già finito.\n| Non la guarda. Ma si ferma un momento, con le mani fasciate sul grembiule.`, `geremia n| Corrente. C'è sempre un po' di corrente, da quella finestra. Non la chiudo. Mi sono abituato.`)(C); }); },
};
const VESTE = {
  palazzoZ(st, act, W) { if (muto) return; act(st.prop('scrigno'), 'Apri', scena(R.scrigno, ['altarivaZ', 26.5, 33.4, 'up'])); guardie('palazzoZ', W); },
  covoZ(st, act) { if (F('covo') && !F('notte')) act(st.prop('piano'), 'Il piano', tavolo); },
  monteZ(st, act, W) {
    if (F('porta1')) st.swap('porta1', 'sbarreV1'); else act(st.prop('porta1'), 'La Voce', async C => { await R.porta1(C); C.music('lama'); st.prop('porta1').act = null; C.save(); });
    if (F('porta2')) st.swap('porta2', 'grata1'); else act(st.prop('porta2'), 'Il Peso', async C => { await R.porta2(C); C.music('lama'); st.prop('porta2').act = null; C.save(); });
    act(st.prop('porta3'), 'Il Silenzio', scena(R.porta3, ['cavoZ', 11.8, 11.6, 'up'])); if (!muto) guardie('monteZ', W);
  },
  // Pia e Anselmo sono rimasti alla grata: nel caveau non camminano dietro a Zaira
  cavoZ(st, act, W) {
    if (muto) return; for (const e of W.ents) if (e.fol && /^(pia|anselmo)$/.test(e.id)) e.hidden = true;
    act(st.prop('cassaG'), 'Guarda la cassa', scena(async C => { await R.cassa(C); await R.molo(C); }, ['moloZ', 5, 11.4, 'right']));
    const T7 = [`| «N. 0212. Fisarmonica. Venduta.»\n| Dove stava la fisarmonica la polvere ha ancora la forma dei tasti.`, `| «N. 0877. Culla. Venduta.»\n| Zaira rimette il cartellino al suo posto. Dritto.`, `| «N. 0340. Mattarello. Venduto.»\nortensia n| Chi compra un mattarello usato?\nzaira n| Chi l'ha venduto.`, `| «N. 0655. Medaglia, Regata Grande. Venduta.»\nnino t| Almeno hanno scritto «Grande».`];
    st.props.filter(p => /^pegni/.test(p.k)).slice(0, 4).forEach((p, i) => act(p, 'Leggi il cartellino', talk(T7[i])));
  },
  moloZ(st, act, W) { if (muto) return; for (const n of [0, 1, 2]) if (!S.flags.corde?.[n]) { const p = st.prop('carro' + (n + 1)); act(p, 'Taglia la corda', async C => { const k = await R.carro(C, n); p.act = null; if (k === 3) return scena(async Q => { await R.parata(Q); await R.notteD(Q); }, ['altarivaZ', 26, 22, 'down'])(C); C.save(); }); } guardie('moloZ', W); },
  altarivaZ(st, act) {
    if (!F('davanzali') || muto) return; const casa = (x, y) => st.props.find(p => /^casaA/.test(p.k) && Math.abs(p.x / T - .5 - x) < .6 && Math.abs(p.y / T - 1 - y) < .6);
    for (const [k, x, y] of [['conte', 6, 9], ['nonna', 49, 16], ['vanni', 8, 36]]) { const p = casa(x, y); if (p && !S.flags.pacchi?.[k]) act(p, 'Lascia il pacco', async C => { await R.pacco(C, k); p.act = null; C.save(); }); }
  },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? (m === 'altarivaZ' && F('davanzali') ? 'notte' : null) : una.env?.(m); STORY.noFoes = m => qui() ? false : una.noFoes(m); STORY.exit = (m, to) => qui() ? null : una.exit?.(m, to);
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); if (m.endsWith('Z')) una.dress(m, W); };
STORY.shop = async (act, C) => {
  if (!qui()) return una.shop(act, C); const dav = F('davanzali');
  if (act === 'teatro') { if (!S.roster.ortensia) return scena(R.ortensia, ['altarivaZ', 26.5, 11.4, 'down'])(C); return D(C, dav ? `| Sulla porta un manifesto nuovo, l'inchiostro ancora fresco. «Domani: La cena è servita. Con Ortensia Balbi.»` : `| Dal teatro arriva la voce del Grande Vanni. «Essere, o... o...» Una pausa. Molto lunga.`); }
  if (act === 'monte') return D(C, dav ? `| Il portone è chiuso con le assi. Qualcuno ci ha scritto sopra col gesso: «Pazienza finita».` : `| Il Monte della Pazienza. Sul portone, in ottone lucido: «Si presta a tutti. Si perdona a nessuno.»\nzaira n| Dal davanti si entra solo in un modo, e non è il mio.`);
  if (act === 'circo') return D(C, `| Il tendone è chiuso. Un cartello: «Circo in tournée. L'elefante no: l'elefante era di cartapesta.»`);
  if (act === 'covo') { if (!F('banda')) return D(C, `| Un magazzino abbandonato, pieno di maschere. La serratura è un invito.\nzaira n| Perfetto. Ma prima mi serve qualcuno da nasconderci dentro.`); if (!F('covo')) return scena(R.covo, AL_COVO)(C); if (F('notte')) return D(C, `| Del magazzino restano quattro muri neri. Tra la cenere, una maschera intera. Sorride.`); return entra(C, 'covoZ', 12, 13.4, 'up'); }
  if (act === 'forno') { if (dav && Object.keys(S.flags.pacchi || {}).length === 3) return scena(R.davanzale)(C); if (dav) return D(C, `| Il forno è ancora spento. Prima gli altri pacchi. Questo è l'ultimo: se lo fa adesso, poi dopo non ha più scuse per restare.`); return entra(C, 'fornoZ', 7, 9.2, 'up'); }
};
Object.assign(CARTELLI, {
  altarivaZ: [`| «Monte della Pazienza. Orario: nove, diciassette. Pegni entro martedì grasso, mezzanotte. Dopo, è nostro.» Sotto, a matita: «Anche prima.»`],
  monteZ: [`| «Al deposito si accede in tre passi: la Voce, il Peso, il Silenzio. Il personale è pregato di non cantare, non ingrassare e non cantare.»`],
});
Object.assign(OSSERVA, {
  altarivaZ: { fontana: [`| Una targa di marmo: «Dono del popolo riconoscente.» Il popolo sta finendo di pagarla.`], manifesto: [`| «Teatro delle Vanità. La Principessa e il Mercante. Terza settimana di grande tolleranza del pubblico.»`, `| «Gran Ballo dei Creditori, martedì, al Monte. È gradita la maschera. È gradito il saldo.»`, `| «Fuochi e carri offerti dal Monte della Pazienza.» Qualcuno ha disegnato i baffi alla parola «offerti».`], panca: [`| Una panchina con vista sul canale. Sotto c'è una moneta. È incollata. Zaira riconosce il lavoro: è bello, è di qualcuno del mestiere.`], carroB2: [`| Un drago di cartapesta. Questo è solo di prova. Ha l'aria di saperlo.`] },
  monteZ: { cassetti: [`| Schede, per cognome. Alla lettera B: «Balbi Ortensia, un vestito rosso. Interessi: tre vestiti rossi.»`, `| «Passalacqua Nino, una medaglia. Valore affettivo: alto. Valore: due corone.»`, `| «Zolfanelli Pia, un cornetto acustico. La cliente non ha sentito le condizioni.»`, `| «Quarti Anselmo, impiegato. Rendimento: esatto. Provvedimento: licenziato.»`, `| Un cassetto intero di lettere: «Il Monte le concede altri sei mesi.» Sono tantissime. Stessa mano, stesso timbro, un po' storto.`, `| Fogli bianchi con in fondo la firma del Direttore. Una firma sola, su cento fogli. I sette della data hanno un taglietto in mezzo.`],
    libreria: [`| Registri. In uno c'è un segnalibro di biscotto.`, `| «Regolamento interno del Monte.» È uguale a un altro regolamento che Zaira ha già visto da qualche parte. Anche la macchia di tè.`], pegni0: [`| Uno scaffale pieno, vicino alla porta, ben illuminato. Dietro la prima fila non c'è una seconda fila.`, `| Teiere, scarpe, un violino. Sono incollati alla mensola. Una vetrina.`], pegni1: [`| Cartellini, e niente sopra.`, `| Vuoto. La polvere ha ancora la forma delle cose.`] },
  covoZ: { trucco: [`| Barbe, ciglia, un naso. Il naso ha un'etichetta: «Riserva».`], specchio: [`| Zaira si guarda. Si dà un voto. Non è il massimo, ma si è vista peggio.`], manifesto: [`| «La Suocera Fantasma, ultima replica.» La data è di trent'anni fa.`, `| «Cercasi suggeritrice. Ottima memoria, nessuna ambizione.»`] },
  fornoZ: { cesta: [`| Pani di ieri. Sono tutti caldi.`], camino: [`| Appoggiata al forno c'è un'anta d'armadio con il bordo bruciato. Si vede ancora la maniglia.`], pegni0: [`| Barattoli, uova, uno stampo a forma di gatto. Pulito, mai usato.`] },
  moloZ: { bracere: [`| I soci della Gilda si scaldano le mani a turno. C'è una lista.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.zaira = async W => {
  addMember('zaira', 3); healAll(); W.enter('palazzoZ', 4, 9, 'right', true); return W.run(scena(R.finestra, ['palazzoZ', 4, 9.6, 'right']));
};
