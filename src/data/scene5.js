// Capitolo 5: dove e quando succedono le scene di story5.js e finali.js. Posizioni, inneschi, abitanti e viaggi. ATTENZIONE: contiene il finale del gioco.
import { S } from '../state.js';
import { STORY, D, F, turns, talk, dentro } from './story.js';
import { PALCHI5, SCENE5, GENTE5, VENTI, TUTTI_ECHI, ascoltaEco, leggiPorta, torna, palco as vaiPalco } from './story5.js';
import { scelta } from './finali.js';
import { palco, vai, regia, zitti, ROTTE } from './scene3.js';
import './maps5.js';

const una = { npcs: STORY.npcs, dress: STORY.dress, shop: STORY.shop, music: STORY.music };
const scena = regia(SCENE5), fuori = k => dentro(k) && !S.party.includes(k);
// Mette in due file, dietro il gruppo, chi non è in squadra
const folla = (x, y, salta = []) => VENTI.filter(k => !salta.includes(k)).map((k, i) => { const r = Math.floor(i / 7), c = i % 7; return [k, x + (c - 3) * 1.25 + (r % 2) * .6, y + r * 1.05, 'up']; });
const FANTASMA = { a: .62 };
const ESERCITI = [['tribuno', 25.4, 17, 'right'], ['recluta', 24, 16.8, 'right'], ['recluta', 23.4, 17.8, 'right', { id: 'k2' }], ['banchiera', 28.6, 17, 'left'], ['recluta2', 30.2, 16.8, 'left'], ['recluta2', 30.8, 17.8, 'left', { id: 'v2' }]];
const attore = ([l, x, y, d, o = {}]) => [l, x, y, d, { still: 1, ...o }];
// La grotta della stele: Ilaria prima è seduta nella sua cella, poi in piedi
const grotta = posa => palco({ map: 'rocca', x: 21, y: 13, buio: 1, cam: [21, 11], cast: [['bimba', 23.4, 12.4, 'left'], ['sergente', 18, 12, 'right'], ['ilaria', 27.6, 10.6, 'left', posa]], altri: [['fosco', 25, 13.6, 'left'], ['latta', 16.6, 13, 'right'], ['ottavia', 17.2, 14.6, 'up'], ['vera', 23.2, 10, 'left'], ['nives', 26, 12.4, 'up'], ['corvo', 18.8, 9.8, 'up'], ['ione', 21, 9.8, 'up'], ['brando', 24, 15.4, 'up'], ['oreste', 15.6, 11.6, 'right'], ['goran', 19.6, 14.8, 'up'], ['runa', 26.4, 14.6, 'left']] });
// Toglie chi abita la mappa e non c'entra con la scena
const soloLoro = (C, ...k) => { C.W.ents = C.W.ents.filter(e => e.hero || e.fol || k.includes(e.id)); };
// Ione va avanti e indietro davanti al Telaio, come una spola
const spola = C => { const e = C.W.get('ione'), T = 24, y = e.y; e.path = Array.from({ length: 400 }, (_, i) => [(i % 2 ? 14.6 : 18.4) * T + T / 2, y]); e.wspd = 38; };
const SCENA_P = 'ponteluce', festa = C => { C.prop('insegnaB', 17.6, 8.8); };
Object.assign(PALCHI5, {
  rintocco: grotta({ pose: 'sit' }), rintocco2: grotta(),
  valle: palco({ map: 'ponteB', x: 32.5, y: 16, soli: 1, buio: 1, cam: [32.5, 13.6], prima: C => soloLoro(C) }),
  bianca: palco({ map: 'ponteB', x: 20, y: 18.8, dir: 'right', buio: 1, prima: C => { C.W.stage.props = C.W.stage.props.filter(p => p.k !== 'bancarella' || Math.abs(p.x / 24 - 18.4) > 2); }, cam: [25, 16], cast: [...ESERCITI.map(attore), ['gualtiero', 14.6, 10.4, 'down', FANTASMA]], altri: [['ione', 16.8, 20.4, 'right'], ['goran', 17.8, 21, 'right'], ['amalia', 21.4, 17, 'right'], ['corvo', 22, 20.2, 'right'], ['oreste', 19, 21.4, 'right'], ['ottavia', 18.4, 17.2, 'right'], ['dragan', 16.6, 18, 'right'], ['nives', 20.6, 21, 'right'], ['brando', 17, 16.4, 'left'], ['ilaria', 15.4, 19.6, 'right'], ['vera', 19.6, 16.6, 'right']] }),
  base: palco({ map: 'ponteB', x: 32.5, y: 15.6, buio: 1, cam: [32.5, 12.4], altri: folla(32.5, 17) }),
  casa: palco({ map: 'casaP', x: 8, y: 9.4, buio: 1, cam: [8, 7], altri: [['ione', 6.6, 9.4, 'right'], ['ilaria', 8, 11, 'up'], ['nives', 12.4, 8.4, 'left'], ['vera', 3.6, 8, 'right']] }),
  vigilia: palco({ map: 'ponteB', x: 35, y: 17.4, dir: 'up', buio: 1, env: 'biancaS', cam: [35, 15.4], cast: [], altri: [['nives', 32.6, 16.4, 'right'], ['brando', 37.4, 15.4, 'left'], ['latta', 38.6, 16.6, 'left'], ['goran', 39, 17.8, 'left'], ['fosco', 36.4, 14.2, 'left'], ['ottavia', 31.4, 15.4, 'right'], ['runa', 32, 18, 'right'], ['dragan', 33.4, 14.2, 'right'], ['saya', 38, 19, 'left'], ['amalia', 30.6, 16.8, 'right'], ['milo', 33, 19.2, 'up'], ['vera', 40, 16.4, 'left'], ['oreste', 40.2, 18.8, 'left'], ['corvo', 41, 15, 'left'], ['zaira', 36.6, 19.4, 'up'], ['kasimir', 30.2, 18.6, 'right'], ['selene', 29.6, 17.6, 'right'], ['celeste', 34.6, 19.6, 'up'], ['ione', 37, 17.6, 'left'], ['ilaria', 41.4, 17.4, 'left']], prima: C => { for (const e of C.W.ents) if (e.hero || e.fol || e.compagno) e.pose = 'sit'; if (!dentro('ilaria')) C.spawn('ilaria', 26, 18.7, 'right'); } }),
  vigilia2: palco({ map: 'ponteB', x: 26, y: 18.6, dir: 'right', buio: 1, env: 'biancaS', cam: [27, 17], cast: [['ione', 28, 18.6, 'left'], ...ESERCITI.filter(e => e[1] < 24.4 || e[1] > 29).map(attore)], prima: C => { C.prop('lanterna', 27, 20.4); C.W.ents = C.W.ents.filter(e => e.hero || e.fol || e.id === 'ione' || ![e.id, e.look].some(k => VENTI.includes(k) || ['teo', 'mela', 'miloS', 'grigio'].includes(k))); for (const e of C.W.ents) if (e.fol) e.hidden = true; } }),
  soglia0: palco({ map: 'scala', x: 14.5, y: 39.8, cam: [14.5, 38], altri: folla(14.5, 41.2) }), soglia1: palco({ map: 'scala', x: 14.5, y: 25.8, cam: [14.5, 24], altri: folla(14.5, 27.2) }), soglia2: palco({ map: 'scala', x: 14.5, y: 10.8, cam: [14.5, 9], altri: folla(14.5, 12.2) }),
  porte: palco({ map: 'porte', x: 15, y: 15.6, buio: 1, cam: [15, 11.6], cast: [['arenK', 10.4, 10.2, 'right'], ['arenV', 15, 8.4, 'down'], ['arenM', 19.8, 10.2, 'left']], altri: folla(15, 17) }),
  prima: palco({ map: 'casaP', x: 8, y: 9, soli: 1, buio: 1, cam: [8, 6.8], cast: [['arenP', 13, 8.4, 'right'], ['ione', 9.6, 6, 'down'], ['ilariaB', 9.4, 9.8, 'right']] }),
  prima2: palco({ map: 'ponteB', x: 37.6, y: 12, soli: 1, buio: 1, env: 'primo', cam: [36.6, 9], cast: [['arenP', 36, 10.4, 'right'], ['ione', 37.6, 9.6, 'down', { a: .6 }], ['ilariaB', 39.4, 10.6, 'left']], prima: C => { soloLoro(C, 'arenP', 'ione', 'ilariaB'); for (const p of C.W.stage.props) p.o.burn = 0; } }),
  prima3: palco({ map: 'vetta', x: 12, y: 12, soli: 1, buio: 1, env: 'primo', cam: [12, 10.4], cast: [['arenP', 12, 14, 'up'], ['ilariaB', 12, 18.6, 'up']], prima: C => C.prop('funeC', 13.2, 8.4) }),
  porte2: palco({ map: 'porte', x: 15, y: 8, buio: 1, cam: [15, 8.4], cast: [['ione', 18, 9.4, 'left']], altri: folla(15, 11, ['ione']), prima: C => { for (const e of C.W.ents) if (e.fol && e.id === 'ione') e.hidden = true; } }),
  vetta: palco({ map: 'vetta', x: 12, y: 12, buio: 1, cam: [12, 8.6], cast: [['campanaro', 12, 7.6, 'down']], prima: C => C.prop('funeC', 13.2, 7.8), altri: folla(12, 14).map(([k, x, y, d]) => [k, 12 + (x - 12) * .78, y, d]) }),
  vetta2: palco({ map: 'vetta', x: 12, y: 11.4, buio: 1, cam: [12, 8.8], cast: [['arenU', 12, 8.8, 'down', { pose: 'sit' }]], prima: C => C.prop('funeC', 13.2, 7.8), altri: folla(12, 13.4, ['ilaria']).map(([k, x, y, d]) => [k, 12 + (x - 12) * .78, y, d]).concat([['ilaria', 14, 10, 'left']]) }),
  telaio: palco({ map: 'telaio', x: 16.5, y: 13.6, buio: 1, cam: [16.5, 7.6], cast: [['ione', 16.5, 8.8, 'down', { a: .8, z: 26 }]], altri: folla(16.5, 15.2, ['ione']), prima: spola }),
  telaio2: palco({ map: 'telaio', x: 16.5, y: 12, buio: 1, env: 'telaioL', cam: [16.5, 7.8], cast: [['ione', 16.5, 8.8, 'down', { a: .85, z: 14 }]], altri: folla(16.5, 13.8, ['ione']), prima: C => { C.prop('funeC', 18.2, 11); } }),
  // --- i finali ---
  inizio: palco({ map: 'forte', x: 7, y: 23.4, soli: 1, buio: 1, cam: [7, 21.6], cast: [['aren', 5.5, 22.7, 'left', { pose: 'sit', id: 'arenS' }], ['nives', 13, 23.4, 'left'], ['ilaria', 13.6, 20.4, 'left']], prima: C => C.swap('falo', 'falo0') }),
  dopoSilenzio: palco({ map: 'ponteB', x: 27, y: 18.7, dir: 'up', buio: 1, env: 'tramonto', cam: [28, 18.4], cast: [['tribuno', 26, 17, 'right', { pose: 'sit' }], ['banchiera', 28, 17, 'left', { pose: 'sit' }], ['recluta', 23.4, 17.2, 'right'], ['recluta2', 30.6, 17.2, 'left']], altri: folla(35.6, 18.6, ['ione']).filter(q => q[0] !== 'latta' && q[0] !== 'milo') }),
  lattaS: palco({ map: 'ponteB', x: 36, y: 20, soli: 1, buio: 1, env: 'tramonto', cam: [36, 18], cast: [['latta', 35.2, 19.6, 'right'], ['teo', 37.4, 19.6, 'left', { id: 'teo' }]] }),
  funeS: palco({ map: 'circo', x: 13.5, y: 14, soli: 1, buio: 1, env: 'tramonto', cam: [13.5, 8.4], cast: [['milo', 12.46, 9.2, 'right', { z: 74 }], ['mela', 14.29, 9.2, 'left', { z: 86, a: .75 }]] }),
  locandaS: palco({ map: 'locanda', x: 8, y: 9, soli: 1, buio: 1, cam: [7, 5.4], cast: [['brando', 7.4, 5.8, 'down'], ['minatore', 2.4, 7.4, 'right', { pose: 'sit' }], ['contadino', 5.8, 7.8, 'left', { pose: 'sit' }], ['bimba', 10.2, 7.5, 'right', { pose: 'sit' }], ['donna', 13.8, 7.8, 'left', { pose: 'sit' }]] }),
  veraS: palco({ map: 'rocca', x: 21, y: 12, soli: 1, buio: 1, cam: [19.6, 7.6], cast: [['vera', 18.6, 8.6, 'left']] }),
  ottaviaS: palco({ map: 'altariva', x: 26.5, y: 15, soli: 1, buio: 1, cam: [26.5, 12.4], cast: [['ottavia', 26.5, 14.4, 'down'], ['tribuno', 24.4, 15, 'right'], ['banchiera', 28.6, 15, 'left']] }),
  ilariaS: palco({ map: 'casaP', x: 8, y: 9, soli: 1, buio: 1, cam: [7.4, 6.6], cast: [['ilaria', 6.6, 5.6, 'left']] }),
  teoS: palco({ map: 'locanda', x: 8, y: 9, soli: 1, buio: 1, cam: [12, 5.2], cast: [['latta', 13.4, 6, 'down', { pose: 'spento' }], ['teo', 11.8, 6, 'right', { id: 'teo' }]] }),
  ponteS: palco({ map: SCENA_P, x: 27, y: 18.6, soli: 1, buio: 1, env: 'piovaP', cam: [27, 16.8], cast: [['aren', 26.4, 18.4, 'right', { id: 'arenS' }], ['nives', 27.9, 18.4, 'left']] }),
  epilogoS: palco({ map: SCENA_P, x: 27, y: 18.6, soli: 1, buio: 1, env: 'festa', cam: [27, 16.4], cast: [['aren', 27, 18.4, 'up', { id: 'arenS' }]] }),
  cordaM: palco({ map: 'torre', x: 12, y: 15, soli: 1, buio: 1, cam: [12, 9], cast: [['campanaro', 12, 8, 'up'], ['arenM', 12, 17.4, 'up']] }),
  epilogoV: palco({ map: SCENA_P, x: 14, y: 14, soli: 1, buio: 1, cam: [14, 11.2], cast: [['brando', 14.6, 9.6, 'down'], ['fosco', 12.4, 9.8, 'down'], ['latta', 17.6, 10.4, 'left'], ['teo', 18.8, 10.8, 'left', { id: 'teo' }], ['ottavia', 9, 10.4, 'right'], ['corvo', 7.4, 14.6, 'right']], prima: C => { festa(C); for (const [x, y] of [[10.7, 11.8], [14, 14], [17.3, 11.8]]) { C.prop('tavolo', x, y); C.prop('sgabello', x - 1.75, y); C.prop('sgabello', x + 1.75, y); } } }),
  ponteV: palco({ map: SCENA_P, x: 27, y: 18.6, soli: 1, buio: 1, cam: [27, 16.8], cast: [['aren', 21, 18.4, 'right', { id: 'arenS' }], ['ione', 32.6, 18.4, 'left'], ['ilaria', 37, 17.6, 'left'], ['contadino', 20, 19.4, 'right']] }),
  steleV: palco({ map: 'rocca', x: 21, y: 12, soli: 1, buio: 1, env: 'alba', cam: [21, 8], cast: [], prima: C => { for (const [x, y] of [[19.4, 9.4], [20.6, 9.8], [21.8, 9.3], [23, 9.7]]) C.prop('quadratino', x, y); } }),
});

ROTTE.push(['Ponteluce, la torre bianca', () => F('cap5'), 'ponteB', 3.4, 18.6, 'right']);
const nave = vai('aeronave', 8, 10.4, 'right'), GIU = ['ponteB', 32.5, 13.8, 'down'];
STORY.dress = (m, W) => {
  una.dress(m, W); const st = W.stage, P = (...a) => st.addProp(...a), act = (p, l, run) => { p.act = { l, run }; };
  if (m === 'ponteB') {
    act(P('scaletta', 4.6, 15.4, { id: 'scaletta' }), 'Sali a bordo', nave); if (F('casa5')) { st.setEnv('biancaS'); const f = P('falo', 36, 15.4, { id: 'falo5' }); if (!F('vigilia')) act(f, 'Accampati', scena('vigilia', 'ponteB', 35, 17.4, 'up')); }
    if (F('vigilia')) P('lanterna', 27, 20.4);
  }
  if (m === 'casaP' && F('casa5')) { act(P('candelabro', 9.6, 5), 'Guarda', async C => { await D(C, S.flags.casaScelta === 2 ? '| La candela è ancora accesa. Così la trova chi arriva.' : '| La minestra fuma ancora. Sulla porta, l\'ultima tacca è molto più in alto delle altre.'); }); }
  if (m === 'scala') for (const [i, y] of [[1, 36.4], [2, 22.4], [3, 7.4]]) P(F('soglia' + i) ? 'portaBA' : 'portaB', 14.5, y, { id: 'soglia' + i });
};
STORY.music = m => m === 'rocca' && F('cap5') ? 'memoria' : m === 'ponteB' && F('casa5') && !F('vigilia') ? 'legame' : una.music(m);
// Un posto per ogni compagno fuori dal gruppo: se fossero meno, due finirebbero uno sopra l'altro
const POSTI = [[31, 15, 'down'], [34.6, 15, 'down'], [38.4, 15.4, 'left'], [39.6, 16.8, 'left'], [30.4, 20.4, 'up'], [32, 21, 'up'], [33.8, 20.6, 'up'], [35.6, 21.2, 'up'], [37.4, 20.6, 'up'], [39.2, 20.4, 'up'], [40.6, 18.8, 'left'], [41.4, 15.4, 'left'], [42.4, 16.8, 'left'], [43, 19.2, 'left'], [31.6, 22.8, 'up'], [38.4, 22.6, 'up'], [29.2, 23.6, 'up'], [34, 23, 'up'], [36.2, 24, 'up'], [28.6, 18.2, 'right'], [40.6, 21.8, 'left']];
const ECO = { celeste: [40.6, 10.6, 'left'], zaira: [21, 15, 'left'], kasimir: [22.4, 20.4, 'right'], selene: [33, 26, 'down'] }, ALTRI_ECHI = [[8, 23.4], [17, 25.4], [11, 28.6], [40, 24.4], [45.6, 20], [17.6, 9.6], [38, 27], [30, 25], [4, 14], [41, 12]];
STORY.npcs = m => {
  if (zitti()) return []; let L = una.npcs(m); const N = (look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: typeof tk === 'string' ? talk(tk) : tk, ...o });
  if (m === 'rocca' && F('cap5')) { L = L.filter(n => (n.look !== 'ilaria' || !dentro('ilaria')) && !(n.look in GENTE5.compagni && n.look !== 'ilaria')); for (const n of L) if (GENTE5.rocca[n.look]) n.talk = GENTE5.rocca[n.look]; }
  if (m === 'aeronave' && fuori('ilaria')) N('ilaria', 13.4, 11.8, 'right', turns('ilariaA', `ilaria n| Conosco la rotta. L'ho fatta quattro volte a piedi.`, `ilaria t| La tenente Kosel mi ha lasciato metà coperta. Non ha detto niente. L'ha lasciata lì.`), { id: 'ilariaA' });
  if (m === 'ponteB') {
    N('gualtiero', 14.8, 10.4, 'down', GENTE5.bianca.gualtiero, FANTASMA); N('donna', 18.4, 23.6, 'up', async C => { await GENTE5.bianca.donna(C); await C.shop('bianca'); }, { ...FANTASMA, verb: 'Compra', name: 'Una voce' }); N('bimbo', 11.4, 15.4, 'down', GENTE5.bianca.bimbo, FANTASMA);
    for (const [l, x, y, d, o] of ESERCITI.map(attore)) N(l, x, y, d, GENTE5.bianca[l] || GENTE5.bianca.recluta, o);
    if (F('bianca')) { let j = 0; for (const k of TUTTI_ECHI()) { const [x, y, d = 'down'] = ECO[k] || ALTRI_ECHI[j++ % ALTRI_ECHI.length]; N(k, x, y, d, C => ascoltaEco(C, k), { a: (S.flags.echi || []).includes(k) ? .85 : .5, verb: 'Ascolta', id: 'eco_' + k }); } let i = 0; for (const k of VENTI) if (fuori(k)) { const [x, y, d] = POSTI[i++ % POSTI.length]; N(k, x, y, d, talk(GENTE5.compagni[k]), { id: k + 'P' }); } }
  }
  return L.map(n => { if (!n.talk) delete n.talk; return n; });
};
STORY.shop = async (act, C) => {
  if (act === 'casa5') { if (!F('bianca')) return D(C, '| La porta è socchiusa. Da dentro viene odore di minestra.'); if (!F('casa5')) return scena('casa', 'ponteB', 37.6, 9.8, 'down')(C); return vai('casaP', 8, 10.4, 'up')(C); }
  if (act !== 'torre5') return una.shop(act, C); if (!F('bianca')) return D(C, '| Una parete bianca, senza una giuntura.');
  if (!F('vigilia')) return leggiPorta(C); const n = await C.choose('La porta è socchiusa. Dentro si sente ticchettare.', ['Entrare', 'Leggere i nomi sulla pietra', 'Non ancora']); if (n === 1) return leggiPorta(C); if (n === 0) await vai('scala', 14.5, 59.4, 'up')(C);
};
// Con la mappa della cima la scena parte da sola; quella del cuore riporta davanti alla scelta chi ricarica dopo un finale
const E = { ...STORY.enter }, apri = scena('rintocco', 'rocca', 21, 15, 'down');
STORY.enter.rocca = () => F('fine4') && !F('cap5') ? apri : E.rocca?.();
STORY.capitolo5 = apri;
const riprendi = async C => {
  const n = await C.choose('Sei di nuovo davanti alla scelta. Il mondo aspetta.', ['Scegliere ancora', 'Tornare ai piedi della torre, prima della scala']);
  if (n === 0) { zitti(1); try { await vaiPalco(C, 'telaio2'); C.music('memoria'); await C.fade(0, 800); await scelta(C); } finally { zitti(0); } return; }
  torna(C); for (const k of ['soglia1', 'soglia2', 'soglia3', 'porte', 'vetta', 'fine5pronto', 'finaleScelto']) delete S.flags[k]; if (!dentro('ilaria')) { delete S.flags.vigilia; delete S.flags.ilariaNo; } S.foes = {}; C.heal(); C.obj(F('vigilia') ? 'La torre è aperta. Quando sei pronto, entra' : 'Accampati nella piazza di Ponteluce, davanti alla torre'); await vai(...GIU)(C); C.save();
};
STORY.enter.telaio = () => F('fine5pronto') && riprendi;
const zone = (m, ...z) => { (STORY.zones[m] ||= []).push(...z); };
zone('ponteB', { x: 8, y: 0, w: 4, h: 36, if: () => F('cap5') && !F('bianca'), run: scena('bianca', 'ponteB', 20, 19, 'right') });
zone('scala', ...[[1, 37, 34.2], [2, 23, 20.2], [3, 8, 5.2]].map(([i, y, su]) => ({ x: 11, y, w: 8, h: 2.4, if: () => F('vigilia') && !F('soglia' + i), run: scena('soglia' + i, 'scala', 14.5, su, 'up') })));
zone('porte', { x: 9, y: 7, w: 13, h: 10, if: () => F('soglia3') && !F('porte'), run: scena('porte', 'porte', 21, 11.6, 'up') });
zone('vetta', { x: 7, y: 4, w: 10, h: 10.4, if: () => F('porte') && !F('vetta'), run: scena('vetta', 'telaio', 16.5, 28, 'up') });
zone('telaio', { x: 8, y: 9, w: 17, h: 8, if: () => F('vetta') && !F('fine5pronto'), run: scena('cuore', 'telaio', 16.5, 13.6, 'up') });
