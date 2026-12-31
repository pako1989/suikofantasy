// Capitolo 4: dove e quando succedono le scene di story4.js. Posizioni, inneschi, abitanti e viaggi.
import { S } from '../state.js';
import { STORY, D, F, turns, talk, dentro } from './story.js';
import { PALCHI4, SCENE4, GENTE4, SOSTE4, VOCI4, ascolta } from './story4.js';
import { palco, vai, regia, zitti, ROTTE } from './scene3.js';
import './maps4.js';

const una = { npcs: STORY.npcs, dress: STORY.dress, shop: STORY.shop, music: STORY.music };
const scena = regia(SCENE4), fuori = k => dentro(k) && !S.party.includes(k);
const tende = C => { C.prop('tendaR', 18, 31.4); C.prop('tendaVe', 34, 31.4); C.prop('tavolo', 26, 33); C.prop('cannone', 14.4, 34); C.prop('cannone', 37, 34); };
const barili = C => { for (const [x, y] of [[10.4, 11], [11.6, 10.6], [20.6, 10.6], [21.8, 11], [9.4, 12.4], [22.8, 12.4], [12.6, 11.4]]) C.prop('barile', x, y); };
const GRUPPO = (x, y) => [['nives', x - 3.6, y - .4, 'up'], ['brando', x + 3.9, y - .2, 'up'], ['ione', x + 2.9, y + 2.2, 'up'], ['vera', x - 2.6, y + 1, 'up'], ['oreste', x - 5, y + .8, 'up'], ['latta', x + 5, y + .8, 'up'], ['milo', x - .7, y + 2.4, 'up'], ['corvo', x + 1.2, y + 2.4, 'up']];
Object.assign(PALCHI4, {
  pietra: palco({ map: 'studio', x: 12, y: 11, soli: 1, buio: 1, env: 'roccaN', cam: [12, 7.4], cast: [['vera', 12.8, 8.6, 'up'], ['corvo', 19, 6, 'left']] }),
  disgelo: palco({ map: 'rocca', x: 21, y: 13, buio: 1, cam: [21, 11.4], cast: [['bimba', 23.2, 12.4, 'left'], ['sergente', 17.6, 11.6, 'right'], ['corvo', 25.6, 10, 'left', { pose: 'sit', z: 33 }], ['mela', 19.8, 9.8, 'down']], altri: [['milo', 21.2, 9.8, 'down'], ['nives', 18.8, 14, 'up'], ['fosco', 26.6, 11.2, 'left'], ['runa', 29, 13.4, 'left'], ['ottavia', 25.6, 13.4, 'left'], ['brando', 18.6, 15.6, 'up'], ['kasimir', 27.2, 12.6, 'left'], ['selene', 27.2, 14.4, 'left'], ['celeste', 24.9, 15.3, 'up'], ['ione', 24, 9.8, 'down']], prima: C => { C.prop('traveR', 25.6, 9.4); } }),
  vera: palco({ map: 'lume', x: 19, y: 11.4, cam: [19, 9], cast: [['commissario', 17.4, 9.2, 'up'], ['recluta', 20.6, 9.2, 'up'], ['recluta2', 22, 9.8, 'up']], altri: [['nives', 15.6, 11.6, 'up'], ['fosco', 23, 12, 'up']] }),
  vera2: palco({ map: 'studio', x: 12, y: 11, cam: [12, 8.6], cast: [['vera', 12, 8.6, 'down'], ['mela', 9.2, 10.4, 'right']], altri: [['milo', 7.8, 10.4, 'right'], ['nives', 15.4, 10.6, 'left'], ['latta', 17, 11, 'left'], ['ottavia', 8.6, 12.4, 'up'], ['fosco', 16.2, 12.6, 'up']] }),
  oreste: palco({ map: 'bivio', x: 25.6, y: 15.8, cam: [26.6, 13.6], cast: [['oreste', 27.6, 13.8, 'down'], ['pastora', 31, 14.4, 'left']], altri: [['vera', 22.6, 15.2, 'right'], ['saya', 23, 17.8, 'up'], ['nives', 21.6, 16.6, 'right']] }),
  voci: palco({ map: 'vetraia', x: 26, y: 20.8, cam: [26, 18.4], cast: [['mela', 27.6, 19.6, 'down']], altri: [['vera', 23, 17.8, 'up'], ['latta', 21.6, 18.8, 'right'], ['brando', 29.6, 19.4, 'left'], ['nives', 28.6, 21.4, 'up'], ['oreste', 32, 18.6, 'right'], ['milo', 25, 19.4, 'right'], ['dragan', 20.6, 20.4, 'right'], ['goran', 31, 21.4, 'left'], ['ottavia', 23, 21.6, 'up'], ['ione', 26, 23.4, 'down'], ['kasimir', 21.6, 22, 'right']] }),
  pozzo: palco({ map: 'pozzo', x: 14.5, y: 28.6, cam: [14.5, 26.4], cast: [['mela', 18.6, 27, 'up']], altri: [['vera', 16.6, 27, 'left'], ['ottavia', 12, 30, 'up'], ['brando', 9, 25.8, 'up'], ['goran', 11, 26, 'up'], ['latta', 6.8, 27, 'right'], ['ione', 14, 31.4, 'up'], ['milo', 19.8, 27, 'up'], ['nives', 17.4, 30.2, 'left'], ['celeste', 20, 30, 'left']] }),
  lumi: palco({ map: 'rocca', x: 21, y: 19, env: 'roccaN', cam: [21, 17.4], cast: [['sergente', 21, 15.8, 'down'], ['bimba', 23.4, 16.6, 'left']], altri: [['vera', 24.6, 17.6, 'left'], ['nives', 25.4, 19, 'left'], ['latta', 18, 16.6, 'right'], ['goran', 16, 17.6, 'right'], ['ottavia', 15.6, 19.2, 'right'], ['fosco', 27, 17.4, 'left'], ['runa', 27.4, 20.4, 'left'], ['saya', 17, 21.4, 'up'], ['milo', 22.6, 23, 'up'], ['brando', 19, 22.2, 'up'], ['ione', 25.4, 21.4, 'left'], ['oreste', 14.6, 21.4, 'right']] }),
  vertice: palco({ map: 'vetraia', x: 26, y: 36, env: 'bivio', cam: [26, 33.6], cast: [['tribuno', 23.6, 33, 'right'], ['banchiera', 28.6, 33, 'left'], ['recluta', 20.4, 34.4, 'right'], ['recluta', 19.4, 35.6, 'right', { id: 'r2' }], ['recluta2', 32, 34.4, 'left'], ['recluta2', 33, 35.6, 'left', { id: 'r3' }]], altri: [['vera', 24.4, 34.8, 'up'], ['amalia', 27.8, 34.8, 'up'], ['ottavia', 30, 36.4, 'up'], ['brando', 22.8, 36.4, 'up'], ['ione', 25.3, 38.4, 'up'], ['nives', 26.7, 38.4, 'up']], prima: tende }),
  corvo: palco({ map: 'vetraia', x: 26, y: 27, buio: 1, env: 'vetraiaN', cam: [26, 25], cast: [['corvo', 26.15, 24, 'down', { pose: 'sit', z: 44 }]], altri: [['brando', 24, 26, 'up'], ['ottavia', 28.2, 26.2, 'up'], ['vera', 23.6, 28, 'up'], ['zaira', 25, 29.4, 'up'], ['latta', 26.6, 29, 'up']], prima: C => { C.prop('alberoV3', 26, 23.4); } }),
  veglia: palco({ map: 'vetraia', x: 24.4, y: 35, dir: 'right', buio: 1, env: 'vetraiaN', cam: [26, 33.4], altri: [['ione', 27.8, 34.4, 'left'], ['vera', 22.6, 33, 'right'], ['oreste', 29.6, 32.6, 'left'], ['nives', 23.8, 36.6, 'up'], ['milo', 28.4, 36.6, 'up'], ['corvo', 31.4, 34, 'left'], ['brando', 21, 35, 'right']], prima: C => { C.prop('falo', 26, 34); C.prop('tenda', 20.4, 32); C.prop('tenda', 32, 31.6); } }),
  fronte: palco({ map: 'vetraia', x: 26, y: 33.4, dir: 'down', buio: 1, env: 'frontealba', cam: [26, 34], cast: [['tribuno', 19.6, 35.4, 'right'], ['banchiera', 32.6, 35.4, 'left'], ['recluta', 17.6, 34, 'right'], ['recluta', 17, 36, 'right', { id: 'r2' }], ['recluta2', 34.8, 34, 'left'], ['recluta2', 35.4, 36, 'left', { id: 'r3' }], ['sergente', 26, 31.6, 'down']], altri: [['oreste', 23.6, 33, 'left'], ['brando', 28.6, 33, 'right'], ['nives', 24.8, 31.8, 'down'], ['corvo', 22.4, 31.8, 'left'], ['dragan', 29.8, 31.8, 'right'], ['ottavia', 27.4, 31.8, 'down']], prima: C => { C.prop('cannone', 14.6, 35); C.prop('cannone', 37.4, 35); } }),
  ilaria: palco({ map: 'cuore', x: 16, y: 16.4, cam: [16, 13], cast: [['ilaria', 16, 12, 'down']], altri: GRUPPO(16, 16.4), prima: barili }),
  figlia: palco({ map: 'cuore', x: 14.6, y: 14, dir: 'right', buio: 1, env: 'cuoreL', cam: [16, 12.8], cast: [['ilaria', 16, 12.6, 'down', { pose: 'sit' }], ['ione', 17.6, 13.4, 'left']], altri: GRUPPO(16, 17).filter(q => q[0] !== 'ione'), prima: C => { barili(C); for (const e of C.W.ents) { if (e.fol && e.id === 'ione') e.hidden = true; else if (e.fol && e.id === S.party[3]) e.x -= 14; } } }),
  coro: palco({ map: 'cuore', x: 14.6, y: 14, dir: 'right', env: 'cuoreL', cam: [16, 12.8], cast: [['ilaria', 16, 12.6, 'down'], ['ione', 17.6, 13.4, 'left']], altri: GRUPPO(16, 17).filter(q => q[0] !== 'ione'), prima: C => { barili(C); for (const e of C.W.ents) { if (e.fol && e.id === 'ione') e.hidden = true; else if (e.fol && e.id === S.party[3]) e.x -= 14; } } }),
  dopocoro: palco({ map: 'cuore', x: 16, y: 14.6, buio: 1, env: 'cuoreL', cam: [16, 12.4], cast: [['ilaria', 18, 13.4, 'up']], altri: GRUPPO(16, 16.6) }),
  finale4: palco({ map: 'rocca', x: 21, y: 13, buio: 1, cam: [21, 11.4], cast: [['bimba', 23.4, 12.4, 'left'], ['sergente', 18, 12, 'right'], ['ilaria', 27.4, 11, 'left']], altri: [['ottavia', 26, 14.8, 'left'], ['amalia', 17.8, 15, 'up'], ['fosco', 25, 13.6, 'left'], ['ione', 21, 9.8, 'up'], ['nives', 26.6, 12.8, 'up'], ['corvo', 18.8, 9.8, 'up'], ['oreste', 17.2, 10.2, 'right'], ['vera', 23.2, 10, 'left'], ['latta', 20.4, 15.4, 'up'], ['brando', 24.2, 15.5, 'up']] }),
  corda: palco({ map: 'torre', x: 12, y: 15, soli: 1, buio: 1, cam: [12, 7.6], cast: [['campanaro', 12, 8, 'up']] }),
});

// Nuove tappe della Malanotte: [nome, si vede quando, mappa e posto]
ROTTE.push(['Monte Lume', () => F('cap4'), 'lume', 18, 33, 'up'], ['Il Bivio di Sant\'Orso', () => F('vera'), 'bivio', 3, 16.4, 'right'], ['La Vetraia', () => F('voci'), 'vetraia', 24, 36.6, 'up']);
// Dove si è nei momenti liberi del finale: l'accampamento, la radura prima del Coro, la radura all'alba
const sosta = m => F('fine4') ? null : m === 'vetraia' && F('vertice') && !F('fronte') ? 'campo' : m === 'cuore' && F('figlia4') ? (F('coro4') ? 'coro' : 'figlia') : null;
const SCALA = { lume: [21.6, 33.6], bivio: [4, 13.6], vetraia: [21.4, 37] }, nave = vai('aeronave', 8, 10.4, 'right');
STORY.dress = (m, W) => {
  una.dress(m, W); const st = W.stage, P = (...a) => st.addProp(...a), act = (p, l, run) => { p.act = { l, run }; };
  if (SCALA[m] && (m !== 'vetraia' || F('voci'))) act(P('scaletta', ...SCALA[m], { id: 'scaletta' }), 'Sali a bordo', nave);
  if (m === 'rocca' && F('luci')) { for (let i = 0; i < 5; i++) P(S.flags.luci === 'usa' ? 'lanterna' : 'candelabro', ...[[17.4, 13.4], [24.8, 13.4], [14.6, 19.6], [27.6, 22.6], [20, 25]][i]); }
  if (m === 'vetraia') { act(st.prop('bocca'), 'Scendi', async C => { if (!F('voci')) return D(C, '| Un pozzo largo come una stanza. Dal fondo sale una luce azzurra, e un silenzio pieno di gente.'); await vai('pozzo', 14.6, 6, 'down')(C); }); if (F('fronte') && !F('fine4')) st.setEnv('frontealba'); }
  if (m === 'pozzo') act(P('cartello', 12, 5, { id: 'su' }), 'Risali', vai('vetraia', 26, 20.4, 'down'));
  if (m === 'cuore' && (F('fine4') || F('figlia4'))) st.setEnv('cuoreL');
  if (sosta(m)) st.props = st.props.filter(p => p.k !== 'salvataggio');
  if (sosta(m) === 'figlia') barili({ prop: P });
  if (sosta(m) === 'campo') { st.setEnv('vetraiaN'); act(P('falo', 26, 34, { id: 'falo4' }), 'Siediti al fuoco', scena('veglia', 'vetraia', 26, 28, 'up')); P('tenda', 20.4, 32); P('tenda', 32, 31.6); act(st.prop('scaletta'), 'Sali a bordo', C => D(C, `| La Malanotte aspetta oltre la palude, a luci spente. Stanotte si resta qui.`)); }
  if (F('voci')) for (const v of VOCI4) if (v.map === m) act(P((S.flags.voci4 || []).includes(v.id) ? 'cristalloA' : 'cristalloV', v.x, v.y, { id: v.id }), 'Ascolta', async C => { await ascolta(C, v); const p = st.prop(v.id); if (p) p.k = 'cristalloA'; });
};
STORY.noFoes = (una => m => !!sosta(m) || una(m))(STORY.noFoes);
STORY.exit = (una => (m, to) => {
  const q = sosta(m); if (!q) return una(m, to); if (q === 'coro') return chiudi4;
  return q === 'figlia' ? async C => { await D(C, '| Non adesso. Non senza di lei.'); C.place('aren', 16, 26, 'up'); } : async C => { await D(C, '| Di là ci sono i carri, e gente che litiga in due lingue. Stanotte si resta qui.'); C.place('aren', 3, 20, 'right'); };
})(STORY.exit);
STORY.music = m => sosta(m) ? (sosta(m) === 'campo' ? 'legame' : 'ninna') : m === 'rocca' && F('lumi') && !F('fine4') ? 'memoria' : m === 'cuore' && F('fine4') ? 'ninna' : una.music(m);
const DOPO = { sergente: 'cento', bimba: 'lumi', oste: 'cento', fabbro: 'lumi', bimbo: 'cento' };
const BORDO = {
  vera: [22, 11, 'left', `vera n| Il motore chiede permesso prima di partire, adesso. Gliel'ho insegnato io. Dragan dice che perdiamo dieci minuti. Il motore dice che ne valeva la pena.`, `vera f| Ho dormito cinque ore. Consecutive. Lo pubblicherò.`],
  oreste: [9.6, 9, 'down', `oreste n| Un cavaliere, in cielo! Leandro diceva che sarei caduto dalla sedia, un giorno. Non aveva calcolato l'altezza.`, `oreste n| Il ginocchio, quassù, prevede la pioggia di domani e anche quella di ieri.`],
  corvo: [15.6, 11.6, 'right', `corvo n| Ho mandato a Vostrad un rapporto sulla vostra posizione. Secondo il rapporto siete in mezzo al mare.`, `corvo f| L'albero di maestra è occupato dai gemelli. Mi sono dovuto sedere su una sedia. Come la gente.`],
};
STORY.npcs = m => {
  if (zitti()) return []; let L = una.npcs(m); const N = (look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: typeof tk === 'string' ? talk(tk) : tk, ...o });
  if (F('via') || S.flags.via) L = L.filter(n => !S.flags.via?.[(n.id || n.look).replace(/[AF]$/, '')]);
  if (m === 'rocca' && F('cap4')) { for (const n of L) if (DOPO[n.look] && F(DOPO[n.look])) n.talk = GENTE4.rocca[n.look]; if (F('fine4')) N('ilaria', 33.3, 19.6, 'left', GENTE4.rocca.ilaria); }
  if (m === 'aeronave') for (const k in BORDO) if (fuori(k)) N(k, BORDO[k][0], BORDO[k][1], BORDO[k][2], turns(k + 'A', ...BORDO[k].slice(3)), { id: k + 'A' });
  const Q = SOSTE4[sosta(m)]; if (Q) for (const k in Q) if (k === 'ilaria' || fuori(k)) N(k, ...Q[k], { id: k, ...(sosta(m) === 'figlia' && /ilaria|ione|nives/.test(k) ? { pose: 'sit' } : {}) });
  if (m === 'studio' && F('vera')) N('assistente', 9, 9.4, 'down', GENTE4.lume.assistente);
  if (m === 'lume' && F('vera')) { N('recluta', 15.6, 10.6, 'right', GENTE4.lume.recluta); N('assistente', 24.4, 11, 'left', async C => { await turns('scorte4', `assistente n| Vendo le scorte dell'osservatorio. La dottoressa ha ordinato il triplo di tutto, tre volte.`)(C); await C.shop('lume'); }, { verb: 'Compra', id: 'scorte', name: 'Assistente' }); }
  if (m === 'bivio') { if (F('oreste')) N('pastora', 31, 14, 'left', GENTE4.bivio.pastora); N('viandanteB', 12, 14.4, 'right', GENTE4.bivio.viandanteB); N('carrettiereB', 14.6, 21.4, 'down', async C => { await GENTE4.bivio.carrettiereB(C); await C.shop('bivio'); }, { verb: 'Compra', id: 'carrettiere', name: 'Carrettiere' }); }
  return L.map(n => { if (!n.talk) delete n.talk; return n; });
};
STORY.shop = async (act, C) => {
  if (act !== 'studio') return una.shop(act, C); if (!F('vera')) return scena('vera', 'studio', 12, 12.4, 'down')(C); await vai('studio', 12, 13, 'up')(C);
};
const E = { ...STORY.enter }, apri = async C => { zitti(1); try { await SCENE4[0].run(C); } finally { zitti(0); } await scena('disgelo', 'rocca', 21, 19, 'down')(C); };
STORY.enter.rocca = () => E.rocca?.() || (F('fine3') && !F('cap4') ? apri : F('cento') && !F('lumi') && scena('lumi', 'rocca', 21, 19, 'down'));
STORY.capitolo4 = C => apri(C);
const zone = (m, ...z) => { (STORY.zones[m] ||= []).push(...z); };
zone('bivio', { x: 20, y: 12, w: 13, h: 8, if: () => F('vera') && !F('oreste'), run: scena('oreste', 'bivio', 25.6, 16, 'right') });
zone('vetraia', { x: 17, y: 14, w: 18, h: 11, if: () => F('oreste') && !F('voci'), run: scena('voci', 'vetraia', 26, 21, 'up') }, { x: 14, y: 30, w: 25, h: 10, if: () => F('lumi') && !F('vertice'), run: async C => { if (await C.choose('Oltre gli alberi si vedono due tende, e molti carri. Da qui in poi non si torna indietro fino a domani.', ['Andiamo', 'Prima ci prepariamo'])) { await vai('aeronave', 8, 10.4, 'right')(C); return; } await scena('vertice', 'vetraia', 26, 28, 'down')(C); } });
zone('pozzo', { x: 6, y: 25, w: 17, h: 9, if: () => F('voci') && !F('cento'), run: scena('pozzo', 'pozzo', 14.5, 30, 'up') });
zone('cuore', { x: 9, y: 9, w: 15, h: 11, if: () => F('fronte') && !F('figlia4'), run: scena('ilaria', 'cuore', 14.6, 16.4, 'up') }, { x: 11, y: 8, w: 11, h: 4.3, if: () => F('figlia4') && !F('coro4'), run: scena('coro', 'cuore', 16, 17, 'down') });
const chiudi4 = async C => { await scena('finale4', 'rocca', 21, 19, 'down')(C); C.save(); await STORY.capitolo5(C); };
