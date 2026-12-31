// Capitolo 3: dove e quando succedono le scene di story3.js. Qui stanno posizioni, inneschi, abitanti e viaggi.
import { S } from '../state.js';
import { T } from '../util.js';
import { CHARS } from './chars.js';
import { STORY, D, F, turns, talk, dentro } from './story.js';
import { PALCHI, SCENE3, GENTE3, DOPO3 } from './story3.js';
import './maps3.js';

let muto = false; // durante una scena gli abitanti li sceglie il palco
export const zitti = v => v === undefined ? muto : (muto = !!v);
const una = { npcs: STORY.npcs, dress: STORY.dress, shop: STORY.shop, music: STORY.music };
const fuori = k => dentro(k) && !S.party.includes(k);
// Un palco: mappa, posto del gruppo, comparse, compagni non in squadra, inquadratura. buio: la dissolvenza la fa la scena
export const palco = o => async C => {
  await C.fade(1, 350); C.goto(o.map, o.x, o.y, o.dir || 'up'); C.scene(); C.W.ents = C.W.ents.filter(e => !e.foe); C.W.stage.props = C.W.stage.props.filter(p => !/salva|forziere|foglio|cesta/.test(p.k)); if (o.soli) { C.W.hero.hidden = true; for (const e of C.W.ents) if (e.fol) e.hidden = true; } else C.group(o.x, o.y, o.dir || 'up');
  for (const [l, x, y, d, q] of o.cast || []) C.spawn(l, x, y, d, S.storia && CHARS[l] ? { compagno: 1, ...q } : q); for (const [k, x, y, d] of o.altri || []) if (fuori(k)) C.spawn(k, x, y, d, { compagno: 1 }); if (C.W.get('mela')) for (const e of C.W.ents) if (e.id === 'milo') e.look = 'miloS'; o.prima?.(C); { const q = [[o.x, o.y], ...(o.cast || []).map(c => [c[1], c[2]])], [cx, cy] = o.cam || [o.x, o.y - 1.5], v = q.filter(c => Math.abs(c[0] - cx) < 5 && Math.abs(c[1] - cy) < 5); if (v.length) C.W.sgombra(cx, Math.max(...v.map(c => c[1])) + .2, 5.6, 5.5); }
  await C.cam(...(o.cam || [o.x, o.y - 1.5]), 0); if (o.env) C.env(o.env); if (!o.buio) await C.fade(0, 500);
};
// Coppie che girano a tempo di valzer attorno a un punto
const coppie = (C, L, cx, cy) => L.forEach(([a, b], i) => { for (const [j, l] of [a, b].entries()) { const e = C.spawn(l, cx, cy, 'down', { id: 'coppia' + i + j, solid: 0 }), n = 28; e.path = []; for (let k = 0; k < n * 40; k++) { const q = (k / n + i / L.length) * 6.283, w = k * .55 + j * 3.14; e.path.push([(cx + Math.cos(q) * 4) * T + Math.cos(w) * 9, (cy + Math.sin(q) * 2) * T + Math.sin(w) * 5]); } [e.x, e.y] = e.path[0]; e.wspd = 58; } });
const BALLO = [['nobile', 'dama'], ['nobile', 'vedova'], ['dragoK', 'dama'], ['nobile', 'donna']];
const rotti = C => { for (const p of C.W.stage.props) if (p.k === 'specchio') p.k = 'specchioR'; };
Object.assign(PALCHI, {
  tenda: palco({ map: 'tronoK', x: 11.5, y: 16, soli: 1, buio: 1, cam: [11.5, 6.6], cast: [['tribuno', 11.5, 10, 'up'], ['consiglio', 8, 7.4, 'right']] }),
  inverno: palco({ map: 'rocca', x: 21, y: 19, buio: 1, cam: [21, 17], cast: [['sergente', 21, 16, 'down']], altri: [['fosco', 24.4, 17, 'left'], ['runa', 25.4, 18.6, 'left'], ['ottavia', 18, 17, 'right'], ['nives', 17, 18.6, 'right'], ['brando', 24.8, 20.4, 'left'], ['ione', 19.4, 21, 'up'], ['latta', 17, 20.4, 'right'], ['zaira', 26.4, 21, 'left'], ['kasimir', 16, 21.6, 'right'], ['goran', 15.4, 17.4, 'right']] }),
  malanotte: palco({ map: 'brina', x: 36, y: 10.4, cam: [36.6, 7.4], cast: [['dragan', 38, 9, 'left']], altri: [['runa', 33, 10, 'right'], ['teo', 33.8, 8.8, 'right'], ['nives', 33.4, 11.2, 'right'], ['ottavia', 39.4, 10.4, 'left']] }),
  volo: palco({ map: 'aeronave', x: 16, y: 11.4, dir: 'down', cam: [15, 9.4], env: 'volo', altri: [['dragan', 7.4, 10, 'right'], ['nives', 12, 11, 'right'], ['brando', 20.6, 9.6, 'left'], ['ottavia', 18.6, 12.4, 'left'], ['kasimir', 22, 11, 'left'], ['ione', 25, 9.6, 'right']] }),
  vostrad: palco({ map: 'vostrad', x: 23.5, y: 23, cam: [23.5, 20.4], cast: [['saya', 23.5, 19, 'down'], ['dragoK', 21, 18, 'right', { id: 'g1' }], ['dragoK', 26, 18, 'left', { id: 'g2' }], ['dragoK', 21.4, 20.4, 'right', { id: 'g3' }], ['dragoK', 25.8, 20.4, 'left', { id: 'g4' }], ['vedova', 18.6, 22.6, 'right'], ['anziano', 17.4, 22.6, 'right'], ['donna', 16.2, 22.6, 'right'], ['bimba', 15.2, 22.6, 'right']], altri: [['kasimir', 27.4, 23.4, 'up'], ['ione', 28.6, 22.8, 'left']] }),
  selene: async C => dentro('kasimir') ? palco({ map: 'casavohl', x: 8.5, y: 10.4, cam: [8.5, 7.4], cast: [['selene', 11, 7.6, 'left', { pose: 'sit' }]], altri: [['kasimir', 6, 9, 'right']] })(C) : palco({ map: 'vostrad', x: 34, y: 24.6, cam: [34, 22.6], cast: [['selene', 34, 21, 'down', { id: 'selene' }]] })(C),
  trono: palco({ map: 'caldaie', x: 20.5, y: 8, cam: [20.5, 6.6], cast: [['fuochista', 20.5, 5.4, 'down']], altri: [['selene', 18.6, 7, 'right']] }),
  tronoSala: palco({ map: 'tronoK', x: 11.5, y: 11.4, cam: [11.5, 6.8], altri: [['ione', 14.4, 8.6, 'left'], ['saya', 8, 10.4, 'right'], ['kasimir', 15.4, 11, 'left'], ['selene', 16.6, 10, 'left'], ['nives', 7.4, 12, 'right']] }),
  altariva: palco({ map: 'altariva', x: 26.5, y: 14.8, cam: [26.5, 11.6], cast: [['impresario', 26.5, 11.8, 'down'], ['dama', 21, 14, 'up'], ['gondoliere', 32, 14, 'up']], altri: [['ottavia', 29.4, 15, 'up'], ['brando', 23.6, 15, 'up']] }),
  teatro: palco({ map: 'teatro', x: 10.5, y: 10.4, buio: 1, cam: [10.5, 7.4], cast: [['amalia', 10.5, 6.4, 'down'], ['dama', 5, 12, 'up'], ['nobile', 15.6, 12, 'up'], ['banchiera', 14.4, 12, 'up']] }),
  camerino: palco({ map: 'teatro', x: 26.5, y: 9, cam: [26.5, 7], cast: [['amalia', 26.2, 5.8, 'up']], altri: [['ottavia', 24.4, 8, 'right']] }),
  circo: palco({ map: 'circo', x: 13.5, y: 12.4, cam: [13.5, 8.6], cast: [['milo', 12.46, 9.2, 'down', { z: 74, pose: 'sit' }], ['mela', 14.29, 9.2, 'down', { z: 86, pose: 'sit' }]], altri: [['amalia', 17.4, 12.4, 'left'], ['runa', 9, 12.4, 'right'], ['fosco', 19.6, 11.6, 'left'], ['nives', 8.6, 14, 'right']] }),
  piano: palco({ map: 'aeronave', x: 16, y: 11.6, dir: 'up', cam: [16, 9.6], env: 'voloN', altri: [['dragan', 7.4, 10, 'right'], ['ottavia', 16, 8.6, 'down'], ['amalia', 19.4, 9, 'left'], ['zaira', 21.6, 11, 'left'], ['ione', 24.6, 9.6, 'left']] }),
  ballo: palco({ map: 'specchi', x: 14, y: 14.6, buio: 1, cam: [14, 10.8], cast: [['ciambellano', 10.5, 15, 'right'], ['tribuno', 17.1, 12.6, 'left'], ['banchiera', 18.3, 13.6, 'left']], altri: [['brando', 10.9, 16.6, 'up'], ['nives', 12.1, 17.2, 'up'], ['amalia', 16.3, 16.6, 'up'], ['ione', 17.9, 17, 'up']], prima: C => coppie(C, BALLO, 14, 9.8) }),
  maestro: palco({ map: 'galleria', x: 34.4, y: 10.6, cam: [35.4, 7.4], cast: [['jun', 36, 8, 'down']], altri: [['saya', 36.4, 10, 'up'], ['nives', 32.4, 12, 'up']], prima: C => { const j = C.W.get('jun'), y = j.y; j.wspd = 20; j.path = Array.from({ length: 60 }, (_, i) => [j.x + (i % 2 ? 0 : 1) * 30 - 8, y]); } }),
  mezzanotte: palco({ map: 'specchi', x: 14, y: 15.4, cam: [14, 11.4], cast: [['tribuno', 11.7, 11.8, 'right'], ['banchiera', 16.3, 11.8, 'left'], ['consiglio', 9.8, 10.4, 'right', { id: 'campanaro' }], ['consiglio', 18.2, 10.4, 'left', { id: 'riflesso3' }], ['ciambellano', 12.4, 9.4, 'down'], ['nobile', 5.5, 15, 'right', { id: 'o1' }], ['dama', 22.5, 15, 'left', { id: 'o2' }]], altri: [['ottavia', 10.3, 13.7, 'right'], ['amalia', 14, 10.6, 'down'], ['ione', 18, 16, 'up'], ['selene', 18.4, 14.2, 'up'], ['nives', 10.1, 16, 'up']], prima: C => { C.prop('tavoloF', 14, 12.4); } }),
  specchi: palco({ map: 'specchi', x: 14, y: 14, env: 'specchiB', cam: [14, 11], altri: [['milo', 12.9, 11.4, 'side'], ['nives', 10.1, 14, 'right'], ['brando', 8.9, 14, 'right'], ['latta', 18.9, 14, 'left'], ['saya', 20.1, 14, 'left'], ['ione', 17.7, 14, 'left']], cast: [['mela', 15.5, 11.4, 'left'], ['maschera', 18, 10, 'left']] }),
  oblio: palco({ map: 'specchi', x: 14, y: 15.6, buio: 1, env: 'specchiB', cam: [14, 12.4], altri: [['milo', 7.9, 14.6, 'right'], ['ottavia', 12.2, 13.4, 'right'], ['nives', 7.5, 16.6, 'up'], ['amalia', 16.3, 13, 'up'], ['fosco', 18.9, 15.2, 'left'], ['brando', 20.1, 16, 'left'], ['saya', 10.9, 16.2, 'right'], ['ione', 18, 16.8, 'up']], cast: [['mela', 9.3, 14.2, 'down', { a: .7, pose: 'sit' }], ['tribuno', 11.9, 10.6, 'right'], ['banchiera', 16.3, 10.6, 'left']], prima: C => { rotti(C); C.prop('tavoloF', 14, 12.4); } }),
  firma: palco({ map: 'specchi', x: 14, y: 15.6, buio: 1, env: 'specchiB', cam: [14, 12.4], altri: [['milo', 7.9, 14.6, 'right'], ['ottavia', 12.2, 13.4, 'right'], ['nives', 7.5, 16.6, 'up'], ['amalia', 16.3, 13, 'up'], ['fosco', 18.9, 15.2, 'left'], ['brando', 20.1, 16, 'left'], ['saya', 10.9, 16.2, 'right'], ['ione', 18, 16.8, 'up']], cast: [['mela', 9.1, 14.4, 'right', { a: .8 }], ['tribuno', 11.9, 10.6, 'right'], ['banchiera', 16.3, 10.6, 'left']], prima: C => { rotti(C); C.prop('tavoloF', 14, 12.4); } }),
  ninna: palco({ map: 'terrazza', x: 11, y: 9.4, dir: 'right', cam: [14, 8.6], cast: [['ilaria', 15, 8, 'down']], altri: [['nives', 16.6, 8.4, 'left'], ['ione', 14, 13, 'up']] }),
  finale3: palco({ map: 'rocca', x: 21, y: 13, buio: 1, cam: [21, 11.4], cast: [['bimba', 20.4, 15.3, 'up'], ['jun', 24.4, 12, 'left'], ['sergente', 18.4, 12, 'right'], ['mela', 19.6, 10, 'up']], altri: [['saya', 25.6, 12.6, 'left'], ['fosco', 27, 12.8, 'left'], ['milo', 21, 10, 'up'], ['ione', 25, 14, 'up'], ['amalia', 18, 14.8, 'up'], ['dragan', 26.4, 14.2, 'left']] }),
  cornice: palco({ map: 'galleria', x: 36, y: 12, soli: 1, buio: 1, env: 'specchiB', cam: [36, 7.4], cast: [['campanaro', 36, 8, 'up']] }),
});

// Esegue una scena: dopo ogni scontro riaccende luci e musica, poi rimette il gruppo in un punto da cui si gioca
export const regia = SCENE => (id, map, x, y, dir) => async C => {
  let tema = null; const Q = Object.assign(Object.create(C), { music: n => { tema = n; C.music(n); }, battle: async (k, o) => { const r = await C.battle(k, o); await C.fade(0, 350); C.music(tema); return r; }, duel: async (k, o) => { const r = await C.duel(k, o); await C.fade(0, 350); C.music(tema); return r; } });
  muto = true; try { await SCENE.find(s => s.id === id).run(Q); } finally { muto = false; C.post('wave', 0); }
  await C.fade(1, 450); C.goto(map, x, y, dir); C.save(); C.end(); await C.fade(0, 500);
};
const scena = regia(SCENE3);
export const vai = (map, x, y, dir) => async C => { await C.fade(1, 400); C.W.enter(map, x, y, dir); await C.fade(0, 400); };
const nave = vai('aeronave', 8, 10.4, 'right');

// Tappe aggiunte dai capitoli successivi: [nome, si vede quando, mappa, x, y, direzione]
export const ROTTE = [];
async function timone(C) {
  const L = [['La Rocca Sommersa', vai('rocca', 26, 13, 'down')]]; if (F('volo')) L.push(['Vostrad', vai('vostrad', 23.5, 32.6, 'up')]); if (F('trono')) L.push(['Altariva', vai('altariva', 26.5, 34, 'up')]);
  if (F('piano3') && !F('fine3')) L.push(['Il Palazzo dei Cento Specchi', F('ballo') ? vai('specchi', 14, 20, 'up') : scena('ballo', 'specchi', 14, 18, 'up')]);
  for (const [n, se, ...d] of ROTTE) if (se()) L.push([n, vai(...d)]);
  const r = await C.choose('Il timone della Malanotte tira un po\' a sinistra. Dove si va?', [...L.map(l => l[0]), 'Restare in volo']); if (!L[r]) return;
  if (/Specchi/.test(L[r][0]) && !F('ballo') && await C.choose('È la notte più lunga dell\'anno. Una volta al ballo non si torna indietro fino a mezzanotte.', ['Si va al ballo', 'Prima finiamo di prepararci'])) return; await L[r][1](C);
}

STORY.dress = (m, W) => {
  una.dress(m, W); const st = W.stage, P = (...a) => st.addProp(...a), act = (p, l, run) => { p.act = { l, run }; };
  if (m === 'brina' && F('cap3') && !F('dragan')) { P('relitto', 37, 7.4); P('cassa', 33.4, 8); P('barile', 41, 9.4); }
  if (m === 'aeronave') { act(st.prop('timone'), 'Timone', timone); if (F('milo') && !F('fine3')) st.setEnv('voloN'); }
  if (F('dragan')) { const p = { rocca: [27.6, 11.6], vostrad: [25.6, 33.4], altariva: [28.6, 33.4] }[m]; if (p) act(P('scaletta', ...p, { id: 'scaletta' }), 'Sali a bordo', nave); }
  if (m === 'specchi' && F('jun') && !F('fine3')) { const p = P('tavoloF', 14, 12.4, { id: 'firma3' }); if (F('specchi') && !F('firma3')) act(p, 'Alla firma', scena('firma', 'specchi', 14, 17.4, 'down')); }
  if (m === 'specchi' && F('specchi') && !F('fine3')) { rotti({ W }); st.setEnv('specchiB'); st.props = st.props.filter(p => p.k !== 'salvataggio'); }
  if (m === 'tronoK' && F('trono')) st.swap('velo', 'velluto1');
};
STORY.music = m => m === 'rocca' && F('fine3') ? 'legame' : una.music(m);

const BORDO = {
  dragan: [7.6, 10.6, 'left', `dragan r| Rotta sicura, vento buono, neanche un creditore in vista! Mi annoio da morire.`, `dragan n| Se senti fischiare di notte sono io. Se senti fischiare in due, svegliami.`],
  saya: [23, 9.4, 'right', `saya n| Sto in piedi a prua. Il vento sposta tutti. È un buon avversario, non si offende.`, `saya f| Il cuoco mi ha dato una seconda scodella senza che la chiedessi. Non so come ci si difende.`],
  selene: [11, 11.4, 'down', `selene n| Il capitano non ha un registro di bordo. Gliene ho comprato uno. L'ha usato per pareggiare un tavolo.`, `selene n| Dormo quattro ore per notte. È uno spreco inaccettabile. ...Domani proverò cinque.`],
  amalia: [18.6, 9, 'down', `amalia n| Una nave è un palcoscenico che si muove. Ho già inciampato in modo magnifico due volte.`, `amalia f| Qui nessuno si alza in piedi quando entro. Non ha idea di quanto sia riposante.`],
  milo: [13, 11, 'right', `milo r| Dall'albero di maestra si vede tutto! Mela dice...\nmela f| ...di tenersi forte.`, `milo n| Dragan non vuole che facciamo le capriole sul parapetto. Ha detto che il colpo al cuore lo vuole scegliere lui.`],
};
const DOPO = { sergente: 'dragan', bimbo: 'dragan', fabbro: 'saya', oste: 'amalia', bimba: 'milo' };
STORY.npcs = m => {
  if (muto) return []; const L = una.npcs(m), N = (look, x, y, dir, tk, o = {}) => L.push({ look, x, y, dir, talk: typeof tk === 'string' ? talk(tk) : tk, ...o });
  if (m === 'rocca' && F('cap3')) { for (const n of L) if (DOPO[n.look] && F(DOPO[n.look]) && !(n.look === 'fabbro' && !F('ritorno'))) n.talk = GENTE3.rocca[n.look]; if (F('fine3')) { N('jun', 26.6, 18.8, 'left', turns('junF', `jun n| Buongiorno. Mi chiamo Jun, credo. Ogni mattina una ragazza gentile me lo ricorda, e ogni mattina mi fa piacere saperlo.`, `jun f| Spazzo l'ingresso. Oggi ho lasciato un'impronta. La signorina Saya l'ha guardata per un'ora.`)); } }
  if (m === 'aeronave') for (const k in BORDO) if (fuori(k)) N(k, BORDO[k][0], BORDO[k][1], BORDO[k][2], turns(k + 'A', ...BORDO[k].slice(3)), { id: k + 'A' });
  if (m === 'vostrad') {
    const G = GENTE3.vostrad; N('vedova', 18.6, 22.6, 'right', G.vedova); N('filaK', 17.2, 22.6, 'right', turns('donnaK', `filaK n| Il numero della fila è sul polso, col carbone. Il mio è centosei. Ieri era centodieci. Si migliora.`)); N('fuochista', 32.6, 10.4, 'down', G.fuochista); N('imperiale', 28.6, 13.6, 'down', G.imperiale); N('vecchioV', 20.4, 26.4, 'up', G.vecchioV);
    N('pellicciaioK', 29.4, 27.2, 'down', async C => { await turns('pelli', `pellicciaioK n| Pellicce! Vere! Una volta avevano anche un animale dentro, ma erano altri tempi.`, `pellicciaioK n| Compra, compra. Il freddo non fa credito.`)(C); await C.shop('vostrad'); }, { verb: 'Compra', id: 'pellicciaio', name: 'Pellicciaio' });
  }
  if (m === 'altariva' && F('trono')) {
    const G = GENTE3.altariva; if (!F('amalia')) N('impresario', 26.5, 11.8, 'down', null); else { N('impresario', 23.4, 11.4, 'down', G.impresario); N('dama', 21, 17, 'right', G.dama); N('gondoliere', 31.6, 25, 'left', G.gondoliere); N('mercenario', 38, 23.6, 'left', G.mercenario); N('strilloA', 33.5, 18, 'down', G.strilloA, { wander: 1.6 }); }
    N('merciaiaA', 37.6, 20.2, 'down', async C => { await turns('altA', `merciaiaA n| Sete, maschere, unguenti. Il prezzo è scritto piccolo per delicatezza.`)(C); await C.shop('altariva'); }, { verb: 'Compra', id: 'merciaia', name: 'Merciaia' });
  }
  if (m === 'specchi' && F('specchi') && !F('fine3')) {
    const Q = DOPO3[F('firma3') ? 'dopo' : 'prima']; for (const k in Q) if (fuori(k)) N(k, Q[k][0], Q[k][1], Q[k][2], Q[k][3]); N('dama', 23.4, 13.4, 'left', turns('elviraD', `dama s| Il mio vaso! È intero! ...Era intero anche prima?`));
    if (F('firma3')) N('ciambellano', 11, 10.4, 'right', turns('ciambD', `ciambellano f| È firmata! La tregua è firmata! Qualcuno ha visto la ceralacca?`)); else { N('ciambellano', 6.4, 10, 'right', turns('ciambP', `ciambellano t| Cento specchi. Avevo l'inventario. Adesso l'inventario è più semplice.`)); N('tribuno', 11.9, 10.6, 'right'); N('banchiera', 16.3, 10.6, 'left'); }
  }
  if (m === 'specchi' && F('ballo') && !F('specchi') && !F('fine3')) {
    N('ciambellano', 10.6, 16, 'right', turns('ciamb', `ciambellano n| Le Eccellenze sono pregate di non toccare gli specchi. Non per lo sporco. È che poi restano le impronte dalla parte sbagliata.`)); N('tribuno', 8.4, 8.4, 'right', turns('sarnB', `tribuno n| Non ballo. Una volta ho provato. Il tenente Vohl ha dovuto scrivere un rapporto.`)); N('banchiera', 19.4, 7.6, 'left', turns('liviaB', `banchiera n| Una tregua costa meno di una guerra, solo che non si può rivendere. Ci sto riflettendo.`));
    N('nobile', 5.4, 13.4, 'right', turns('nobB', `nobile n| Nel terzo specchio a destra sono molto più magro. Nel quarto non ci sono proprio. Artisti.`)); N('dama', 22.4, 13.6, 'left', turns('elviraB', `dama f| Le piace il vaso? È vero. Pesa quattro chili. La bellezza è collo.`));
  }
  return L.map(n => { if (!n.talk) delete n.talk; return n; });
};
STORY.music = (una => m => m === 'specchi' && F('specchi') && !F('fine3') ? 'ninna' : una(m))(STORY.music);
STORY.exit = (una => (m, to) => {
  if (m !== 'specchi' || !F('specchi') || F('fine3')) return una(m, to); if (to === 'terrazza' && F('firma3')) return chiudi3;
  const su = to === 'galleria'; return async C => { await D(C, F('firma3') ? '| Di là è buio. Ogni tanto si sente cadere una scheggia rimasta indietro.' : '| Non adesso. Al tavolo qualcuno sta già cercando la penna.'); C.place('aren', 14, su ? 3.2 : 22.6, su ? 'down' : 'up'); };
})(STORY.exit);
const calda = vai('caldaie', 20.5, 30.6, 'up');
STORY.shop = async (act, C) => {
  if (act === 'palazzoK') return D(C, F('trono') ? '| Il portone è chiuso. Dietro, qualcuno si sta esercitando a dire «Sua Maestà riposa» con la voce ferma.' : 'dragoK n| Sua Maestà non riceve. Sua Maestà non riceve da dieci settimane. Circolare.');
  if (act === 'fuochisti') return F('trono') ? D(C, 'fuochista n| Meglio di no, signori. Adesso le guardie sono sveglie.') : F('selene') ? calda(C) : D(C, `| Una porticina di ferro, tiepida al tatto. È l'unica cosa tiepida della città. È chiusa da dentro.`);
  if (act === 'vohl') return F('saya') && !F('selene') && dentro('kasimir') ? scena('selene', 'vostrad', 38.5, 20.4, 'down')(C) : D(C, dentro('kasimir') && F('selene') ? '| Casa Vohl. Al chiodo della parete, adesso, è appesa una lettera. La quattordicesima.' : '| Ventidue finestre, una luce sola. Nessuno risponde.');
  if (act === 'teatro') return D(C, F('amalia') ? 'impresario n| Chiuso per successo! Torni quando avremo un\'altra principessa.' : '| Dalla porta del teatro escono risate, e una corrente d\'aria che sa di cipria.');
  if (act === 'circo') return F('amalia') && !F('milo') ? scena('circo', 'altariva', 43, 38.4, 'down')(C) : D(C, F('milo') ? '| Il tendone è vuoto. Su un trapezio qualcuno ha appeso un cartello: «Torniamo subito».' : '| Un tendone rattoppato. Da dentro arriva il cigolio regolare di un trapezio.');
  return una.shop(act, C);
};
const prima = STORY.enter.rocca;
Object.assign(STORY.enter, {
  rocca: () => prima?.() || (F('fine2') && !F('cap3') && (async C => { muto = true; try { await SCENE3[0].run(C); } finally { muto = false; } await scena('inverno', 'rocca', 21, 19, 'down')(C); })),
  aeronave: () => F('dragan') && !F('volo') ? scena('volo', 'aeronave', 8, 10.4, 'right') : F('milo') && !F('piano3') && scena('piano', 'aeronave', 8, 10.4, 'right'),
});
const zone = (m, ...z) => { (STORY.zones[m] ||= []).push(...z); };
zone('brina', { x: 32, y: 6, w: 10, h: 8, if: () => F('cap3') && !F('dragan'), run: async C => { await scena('malanotte', 'aeronave', 8, 10.4, 'right')(C); await STORY.enter.aeronave()(C); } });
zone('vostrad', { x: 16, y: 13, w: 16, h: 13, if: () => F('volo') && !F('saya'), run: scena('vostrad', 'vostrad', 23.5, 24, 'up') }, { x: 30, y: 19, w: 14, h: 7, if: () => F('saya') && !F('selene') && !dentro('kasimir'), run: scena('selene', 'vostrad', 34, 24.6, 'up') });
zone('caldaie', { x: 18, y: 3, w: 6, h: 6, if: () => !F('trono'), run: async C => { await scena('trono', 'aeronave', 8, 10.4, 'right')(C); } });
zone('altariva', { x: 18, y: 10, w: 18, h: 9, if: () => F('trono') && !F('amalia'), run: scena('altariva', 'altariva', 26.5, 13, 'down') });
zone('galleria', { x: 30, y: 5, w: 12, h: 12, if: () => F('ballo') && !F('jun'), run: scena('maestro', 'galleria', 34, 12, 'left') });
zone('specchi', { x: 10, y: 9, w: 8, h: 7, if: () => F('jun') && !F('specchi'), run: async C => { if (await C.choose('Mancano pochi minuti. Il tavolo è pronto, la penna anche.', ['È ora', 'Ancora un momento'])) { C.place('aren', 14, 18.6, 'down'); return; } await scena('mezzanotte', 'specchi', 14, 18, 'up')(C); } });
const chiudi3 = async C => { await scena('ninna', 'rocca', 21, 19, 'down')(C); C.obj('Rientra alla Rocca per cominciare il capitolo 4'); C.save(); await STORY.capitolo4(C); };
