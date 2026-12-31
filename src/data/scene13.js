// Il Crepuscolo delle Corone: dove e quando succedono le scene di story13.js. ATTENZIONE: contiene la trama di questa storia.
import { S, addMember, healAll, gainXp } from '../state.js';
import { ui } from '../ui.js';
import { CHARS } from './chars.js';
import { T } from '../util.js';
import { STORY, D, F, turns, talk } from './story.js';
import './scene10.js';
import { palco } from './scene3.js';
import './looks13.js';
import './chars13.js';
import '../coreo13.js';
import './maps13.js';
import * as R from './story13.js';
import { CARTELLI } from './cartelli.js';
import { OSSERVA } from './osserva.js';
import { alleSpalle } from '../ronda.js';
import { MAPS } from './maps.js';
const { PALCHI13, NOMI13 } = R;
Object.assign(STORY.names, NOMI13);
const qui = () => S.storia === 'corone';

let muto = false; // durante una scena gli abitanti li sceglie il palco
const nascondi = W => { for (const e of W.ents) if (e.fol) e.hidden = true; };
const P = o => palco({ buio: 1, ...o, prima: C => { nascondi(C.W); o.prima?.(C); } });
const S1 = { pose: 'sit' }, B = 'borgoE', TR = 'tronoE';
Object.assign(PALCHI13, {
  strada: P({ map: 'colleE', x: 9.6, y: 9, dir: 'right', cam: [15, 8], cast: [['nellaE', 16.6, 8.6, 'left'], ['predoneE', 19.6, 9, 'left'], ['predoneE', 20.8, 10, 'left', { id: 'p2' }], ['anziano', 11.4, 10.6, 'left'], ['donna', 7.4, 10.4, 'left']], prima: C => { C.prop('carroG', 18.6, 7.4); C.prop('bauleT', 12.6, 7); C.prop('sacchi', 13.8, 11.4); } }),
  porta: P({ map: B, x: 21, y: 14, dir: 'up', cam: [21, 12], cast: [['tobiaE', 22.6, 12.4, 'down'], ['nellaE', 19.4, 14.4, 'right']] }),
  te: P({ map: 'studioE', x: 7.4, y: 8, dir: 'right', cam: [9, 7], cast: [['cancE', 11, 8, 'left']] }),
  lavatoio: P({ map: B, x: 29, y: 20.4, dir: 'right', cam: [30, 19.4], cast: [['nellaE', 30.8, 20.4, 'left'], ['donna', 32.6, 20.2, 'left'], ['nonna', 27, 20.2, 'right']] }),
  lettura: P({ map: 'archivioE', x: 18, y: 14.6, cam: [18.4, 12.4], cast: [['vespera', 19.8, 12.6, 'left', S1]] }),
  registro: P({ map: 'archivioE', x: 14.6, y: 7.6, cam: [15.4, 6.8], cast: [['vespera', 16.4, 7.8, 'left']] }),
  fabbro: P({ map: 'cisternaE', x: 15, y: 27, cam: [15.6, 24.6], cast: [['vespera', 16.6, 27.2, 'up'], ['caspian', 15.8, 24, 'down']], prima: C => C.prop('lanterna', 17.2, 23.8) }),
  sbarro: P({ map: 'cisternaE', x: 16, y: 9, cam: [16, 7.4], cast: [['vespera', 14.6, 9.6, 'up'], ['caspian', 17.4, 9.4, 'up'], ['guardiaE', 16, 6.4, 'down'], ['guardiaE', 14, 6.2, 'down', { id: 'g2' }], ['guardiaE', 18, 6.2, 'down', { id: 'g3' }]] }),
  sala: P({ map: TR, x: 15, y: 13, cam: [15, 10.4], cast: [['vespera', 13.4, 13.6, 'up'], ['caspian', 16.6, 13.6, 'up']] }),
  leone: P({ map: TR, x: 13.4, y: 9.8, dir: 'right', cam: [15, 8.6], cast: [['leoneE', 15.6, 9.4, 'down', S1], ['vespera', 12, 10.6, 'right'], ['caspian', 17.6, 10.4, 'left']] }),
  tavolo: P({ map: TR, x: 18.4, y: 13.6, dir: 'right', cam: [19.6, 11.6], cast: [['cancE', 22.8, 12.4, 'left'], ['vespera', 17, 12.6, 'right'], ['caspian', 17.4, 14.8, 'right'], ['leoneE', 20.8, 14.6, 'up']] }),
  alba: P({ map: B, env: 'alba', x: 21, y: 24, soli: 1, cam: [21, 12.6], cast: [['cancE', 21, 11.4, 'down', S1], ['nellaE', 22.8, 12, 'down'], ['soldato', 20, 15.4, 'up'], ['soldatessa', 21.6, 15.6, 'up'], ['soldato', 23.2, 15.4, 'up', { id: 'l3' }]], prima: C => { for (const [x, y] of [[13, 11], [16, 12], [26, 12], [29, 11]]) C.prop('telo', x, y, { nofoot: 1 }); } }),
  forte: P({ map: 'cicognaE', env: 'mattina', x: 15, y: 13, cam: [15.2, 9.8], cast: [['caspian', 13.4, 10.6, 'up'], ['vespera', 16.8, 11, 'up'], ['leoneE', 15.2, 10, 'up']] }),
});

// Esegue una scena, poi rimette il gruppo in un punto da cui si gioca. dopo: [mappa, x, y, direzione]
const scena = (run, dopo) => async C => {
  let tema = null; const Q = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); C.music(tema); return r; },
    join: async (id, lv) => { const e = C.W.get(id), x = e.x / T - .5, y = e.y / T - .8; C.remove(id); await C.join(id, lv); nascondi(C.W); C.spawn(id, x, y, 'left', { solid: 0 }); } });
  C.scene(); muto = true; try { await run(Q); } finally { muto = false; } if (S.flags.finita) return;
  if (dopo) { await C.fade(1, 450); C.goto(...dopo); } C.save(); C.end(); if (dopo) await C.fade(0, 500);
};
const entra = async (C, ...a) => { await C.fade(1, 260); C.sfx('door'); C.goto(...a); C.save(); await C.fade(0, 300); };
const prendi = (p, run) => async C => { C.scene(); await run(C); p.act = null; C.save(); };

// ---------------------------------------------------------------- Le guardie dell'archivio: [chiave, percorso]
const RONDE = [['a1', [[4.4, 13.6], [13.4, 13.6]]], ['a2', [[31, 13.6], [21.4, 13.6]]], ['a3', [[11.6, 8.2], [24, 8.2]]]];
const via = k => { (S.foes ||= {})['archivioE_' + k] = 1; };
function guardie(W) {
  for (const [k, giro] of RONDE) {
    if (S.foes?.['archivioE_' + k]) continue; const e = W.add({ look: 'guardiaE', id: k, x: giro[0][0], y: giro[0][1], dir: 'right', solid: 0 });
    e.ronda = giro; e.tappa = 1; e.passo = 34; e.still = 1; e.quando = alleSpalle; e.verb = 'Manda a casa';
    e.talk = async C => { const n = S.flags.congedi || 0; S.flags.congedi = n + 1; e.fuori = 1; e.mv = false; e.quando = () => false; via(k); C.scene(); await R.aCasa(C, n); await C.vanish(k); for (const u of gainXp(60, S.roster.aethel.lv)) ui.toast(`${CHARS[u.id].name} sale al livello <b>${u.to}</b>`); C.save(); };
    e.scoperto = async w => { const C = w.C, n = S.flags.scoperti || 0; S.flags.scoperti = n + 1; C.scene(); e.face(w.hero.x - e.x, w.hero.y - e.y); await R.visto(C, n); await C.battle('rondaE'); C.music(MAPS.archivioE.music); via(k); C.remove(k); w.grace = w.t + 2.5; C.save(); };
  }
}

// ---------------------------------------------------------------- Mappe: abitanti, oggetti, inneschi
const una = { npcs: STORY.npcs, dress: STORY.dress, music: STORY.music, env: STORY.env, noFoes: STORY.noFoes, exit: STORY.exit, shop: STORY.shop };
const GENTE = {
  borgoE(N) {
    N('nellaE', 29.5, 19.8, 'down', async C => { if (!R.foglio('sapone')) { C.scene(); await R.sapone(C); return C.save(); } return turns('eNella', `nellaE n| Trecento finestre, duecentosessanta lenzuola. Per le altre ho chiesto le tovaglie. I ricchi le avevano già portate via. Le tovaglie, non i figli dei cuochi.`, `nellaE n| Mia figlia sta con la Lega. Ha sposato uno di là. Se domani è sotto la mia finestra, voglio che veda una cosa pulita.`)(C); });
    N('teclaE', 14.4, 21.4, 'down', async C => { C.scene(); await R.aquilone(C); C.save(); }); N('tobiaE', 23, 12.2, 'down', turns('eTobia', `tobiaE n| L'Archivio è aperto. È la prima volta che lo vedo con le finestre spalancate. Esce il fumo.`, `tobiaE n| Domani darò le chiavi a qualcuno. Le ho lucidate. Metà non so che cosa aprono.`, `tobiaE n| Non è l'impero che mi mancherà. È sapere a che ora si chiude.`));
    N('anziano', 14, 19.2, 'down', turns('eAnz', `anziano n| Io resto. Ho visto cambiare quattro bandiere. La panchina è sempre questa.`, `anziano n| La prima bandiera era verde. O forse era sporca.`), S1); N('donna', 34, 20.6, 'down', turns('eDon', `donna n| Mio marito è partito coi carri. Ha preso la credenza. Io ho preso la decisione di restare.`, `donna n| La credenza era brutta.`));
    N('contadino', 9.6, 22.6, 'up', turns('eCon', `contadino n| Carico, scarico, ricarico. Mia moglie vuole portare la vasca. Le ho detto: o la vasca o tua madre.\n| Guarda il carro. C'è la vasca. Dentro c'è la madre.`, `contadino n| Si parte. Tra poco. L'ho detto anche ieri.`)); N('bimbo', 25.4, 15.6, 'down', turns('eBim', `bimbo n| L'imperatore ha la mia età, lo sai? Però lui ha ventidue bottoni. Li ho contati alla parata.`, `bimbo n| Se domani non c'è più l'impero, vale ancora il compito di storia?`), { wander: 1.4 });
    N('mercante', 33, 15, 'down', turns('eMer', `mercante n| Bandierine! Imperiali a metà prezzo, della Lega al doppio! Sono le stesse, basta girarle.`, `mercante n| Ne ho vendute quaranta di tutte e due. Alle stesse persone.`)); N('guardiaE', 17.4, 12.4, 'down', turns('eGua', `guardiaE n| Il Maresciallo ci ha promesso una medaglia a testa, se bruciamo tutto entro l'alba. Ha già cominciato a darle. Le stacca dalla sua giacca.`, `guardiaE n| Questa era per la battaglia di Ponte Alto. Io a Ponte Alto non c'ero. Nemmeno lui, dice mio zio.`));
  },
  archivioE(N) { if (!F('registro')) return; N('guardiaE', 18, 22, 'up', talk(`guardiaE n| Le porte sono chiuse. Ordine del Maresciallo.\naethel n| E tu da che parte stai?\nguardiaE t| Da quella chiusa, purtroppo. Ma la botola non me l'ha nominata nessuno.`)); },
  tronoE(N) {
    if (!F('trovato')) return;
    if (F('ora')) {
      N('leoneE', 13, 10.6, 'down', turns('eLeo2', `leoneE n| Il Maresciallo mi aveva promesso un cavallo vero. Dopo la guerra.\nleoneE t| Non aveva detto quale guerra.`, `leoneE n| Se qualcuno mi cerca, sono dietro il trono.\n| Ci pensa.\nleoneE n| No. Se qualcuno mi cerca, sono qui.`));
      N('cancE', 22.6, 9.4, 'up', async C => { if (await C.choose('Il Cancelliere ha smesso di riempire la stufa. Quello che resta nella pila lo decidete insieme.', ['Ascoltarlo', 'Non ancora'])) return; return scena(R.dilemma)(C); }, { still: 1 }); return;
    }
    N('leoneE', 13, 10.6, 'down', turns('eLeo', `leoneE n| Il Cancelliere mi ha insegnato a leggere. Con i trattati di pace. Le favole non le aveva.\nleoneE n| Finiscono uguale, comunque. Solo che nei trattati si dividono i mulini.`, `leoneE n| Se non sono più l'imperatore, posso mangiare con le mani?\ncaspian d| È obbligatorio.`, `leoneE t| Pesa, la corona. Dietro ho un segno. Dicono che poi passa.`));
    N('cancE', 22.6, 9.4, 'up', async C => { if (await C.choose('Il Cancelliere sta riempiendo la stufa. Quando comincerà questo discorso, non si tornerà indietro.', ['Parlargli adesso', 'Non ancora'])) return; return scena(R.finale, [TR, 19, 13, 'up'])(C); }, { still: 1 });
  },
};
const VESTE = {
  borgoE(st, act) { if (!muto) act(st.prop('avvisoE'), 'Leggi l\'avviso', async C => { C.scene(); await R.avviso(C); C.save(); }); },
  archivioE(st, act, W) {
    if (muto) return; if (!F('registro')) { for (const k of ['sc1', 'sc2', 'sc3']) act(st.prop(k), 'Cerca il registro', async C => { C.scene(); if (await R.scaffale(C, k)) return scena(R.registro, ['archivioE', 15, 8, 'down'])(C); }); guardie(W); }
    else act(st.prop('botolaE'), 'Scendi nella cisterna', scena(R.fabbro, ['cisternaE', 15.6, 26, 'up']));
    for (const [k, p] of [['tavolo', st.prop('zoppaE')], ['cassetto', st.prop('cassE')]]) if (!R.foglio(k)) act(p, 'Guarda meglio', prendi(p, R[k]));
  },
  cisternaE(st, act) { if (muto) return; const p = st.prop('barcaE'); if (R.foglio('barca')) st.props.splice(st.props.indexOf(p), 1); else act(p, 'Raccogli', async C => { await prendi(p, R.barca)(C); st.props.splice(st.props.indexOf(p), 1); }); act(st.prop('scalaE'), 'Sali', scena(async C => { await R.sbarramento(C); await R.sala(C); }, [TR, 15, 13.4, 'up'])); },
  tronoE(st, act) { if (!muto && !F('trovato')) act(st.prop('tronoP'), 'Guarda dietro il trono', scena(R.leone, [TR, 15, 12, 'up'])); },
};
STORY.npcs = m => { if (!qui()) return una.npcs(m); const L = []; if (!muto) GENTE[m]?.((look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: tk, ...o })); return L; };
STORY.music = m => qui() ? null : una.music?.(m); STORY.env = m => qui() ? null : una.env?.(m); STORY.noFoes = m => qui() ? muto : una.noFoes(m);
STORY.exit = (m, to) => !qui() ? una.exit?.(m, to) : m === 'archivioE' && F('registro') ? talk(`| Il portone è sbarrato da fuori. Resta la botola, accanto al forno.`) : null;
STORY.dress = (m, W) => { if (!qui()) return una.dress(m, W); VESTE[m]?.(W.stage, (p, l, run) => { if (p) p.act = { l, run }; }, W); una.dress(m, W); };
STORY.shop = async (act, C) => { if (!qui()) return una.shop(act, C); if (act === 'archivioE') return F('archivio') ? entra(C, 'archivioE', 18, 22.4, 'up') : scena(R.lettura, ['archivioE', 18, 20.6, 'up'])(C); };
Object.assign(CARTELLI, { borgoE: [`| «Avviso alla cittadinanza. Domani all'alba l'impero cessa. Si prega di non correre.»`], colleE: [`| «Solenza, capitale delle Tre Corone.» Il tre è stato corretto due volte.`] });
Object.assign(OSSERVA, {
  borgoE: { fontana: [`| Tre corone di pietra, una per regno. Da una esce l'acqua. Le altre due sono decorative da tempo.`], manifesto: [`| «Il Maresciallo Ferrante racconta: Le mie vittorie. Ingresso libero, uscita a fine spettacolo.»`], lampioneV: [`| Il lampionaio è passato anche stasera. Ha acceso tutto, come sempre.`] },
  archivioE: { libreria: [`| «Tasse sulle finestre.» Seguono nove volumi di finestre.`, `| «Trattati di pace, A-L.» Sono molti. Vuol dire che sono state molte anche le guerre.`, `| «Trattati di pace, M-Z.» Qualcuno ha disegnato un cavallo sul dorso. Un bambino, dall'altezza.`, `| Un ripiano vuoto. Nella polvere c'è ancora il segno dei libri, dritto, uno per uno.`, `| «Nascite.» È lo scaffale più consumato. Venivano tutti a cercare la stessa riga.`, `| «Reclami.» Il primo volume è di duecento anni fa. Riguarda il volume.`], cassetti: [`| Pennini, in ordine di finezza. L'ultimo è così sottile che scrive solo se si è d'accordo.`, `| Timbri. «Approvato.» «Respinto.» «Smarrito.» Quello più consumato è il terzo.`], fornace: [`| Il forno. Era per scaldare i lettori.`] },
  cisternaE: { barile: [`| «Acqua di riserva.» È vuoto. In una cisterna.`] },
  tronoE: { quadro: [`| Il ritratto di Leone Ottavo a cavallo. Il cavallo è venuto molto bene.`], stufa: [`| La stufa della sala del trono. È l'unica cosa ancora accesa, in tutto il palazzo.`], bauleT: [`| Un baule pieno di sole scarpe sinistre. Qualcuno, su una carrozza, si sta arrabbiando.`, `| Argenteria. Troppo pesante. Ci sono anche dei cucchiai da minestra, usati uno solo.`] },
});
// L'avvio: lo chiama storie.js, a partita appena creata
STORY.corone = async W => { addMember('aethel', 3); healAll(); W.enter('colleE', 9.6, 9, 'right', true); return W.run(scena(R.strada, [B, 21, 14.4, 'down'])); };
