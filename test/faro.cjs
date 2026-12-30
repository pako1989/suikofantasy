// Prova di «L'ultimo giro di luce»: gli schemi del mare, tre partite fino ai tre finali, lo schermo coi tocchi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/faro.cjs [vere [0|1|2] [giro]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { FIGHTS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS } = await import('/src/data/maps.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story38.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/Fa$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); for (const c of m.chests || []) if (!ITEMS[c[3]]) err.add('forziere ' + c[3]); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // Gli schemi: si possono salvare tutti, e al buio no
    const { soluzione, giro, prima, finito, lanterna } = await import('/src/lanterna.js'); for (const [i, q] of R.MARI.entries()) { const s = soluzione(q); if (s.salve !== q.navi.length) err.add(`schema ${i}: si salvano solo ${s.salve}`); let b = prima(q); while (!finito(b)) b = giro(q, b, null); if (b.navi.filter(n => n.s === 1).length === q.navi.length) err.add('schema troppo facile ' + i); if (q.righe.some(r => r.length !== 7)) err.add('schema storto ' + i); }
    // Tutte in salvo e la verità · tutte sugli scogli e niente indizi, resta acceso · metà e metà, si spegne senza sapere
    const TUTTI = ['registro', 'carta', 'finestra', 'latta'], G = [{ luce: null, ind: TUTTI, alba: 0, fine: 0 }, { luce: () => [], ind: ['registro'], alba: 1, fine: 1 }, { luce: q => q.righe.length === 7 ? [] : soluzione(q).mosse, ind: [], alba: 0, fine: 2 }];
    for (const vario of solo < 0 ? [0, 1, 2] : [solo]) {
      const v = G[vario]; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto'); auto.lanterna = v.luce;
      auto.pick = (q, l) => /difficolt/.test(q || '') ? diff : /ultimo giro/.test(q || '') ? v.alba : 0;
      const casa = (m, n) => { if (W.map !== m) err.add(`${n}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + n); pagina(); };
      const va = (m, x, y) => { W.enter(m, x, y, 'down', true); };
      await inizio(g, 'faro'); casa('cucinaFa', 'inizio'); await usa('scala'); if (S.flags.oraFa) err.add('si accende senza stoppino');
      for (const k of ['orologio', 'stivali', 'pentola', 'stufa', ...v.ind.filter(k => k !== 'latta')]) await usa(k);
      va('capoFa', 20, 11); await usa('muretto'); if (v.ind.includes('latta')) await usa('latta'); await usa('nido'); await usa('nido'); if (!S.flags.stopFa) err.add('manca lo stoppino');
      va('cucinaFa', 8.5, 10); await usa('scala'); casa('cucinaFa', 'dopo la prima ora'); const bagnati = S.flags.naviFa.arenate.length; if (bagnati !== [0, 2, 2][vario]) err.add('naviganti ' + bagnati);
      if (bagnati) for (const k of ['primoFa', 'secFa', 'irideFa']) await parla(k); else if (W.ents.some(e => e.look === 'irideFa')) err.add('gente in cucina che è passata');
      await usa('scala'); casa('cucinaFa', 'dopo la nebbia'); await parla('signFa'); for (const [k, n] of [['bettaFa', 'sposa'], ['tullioFa', 'zattera']]) if (R.arenata(n)) await parla(k); await usa('scala'); casa('cucinaFa', 'dopo il fuoco'); if (S.flags.oraFa !== 3) err.add('ora ' + S.flags.oraFa); await usa('scala'); if (!!S.flags.saFa !== (vario === 0)) err.add('verità ' + S.flags.saFa); if (S.flags.naviFa.salve.length + S.flags.naviFa.arenate.length !== 8) err.add('navi perse');
      if (fine !== 1) err.add('fine ' + fine); if (!finita('faro') || !finiVisti('faro')[v.fine]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('faro.auto')) err.add('nessun salvataggio della storia'); pagina();
      res.push(`${vario}: ${parole} parole, salve ${S.flags.naviFa.salve.length}, scontri ${scontri.join(' ')}, squadra ${Object.entries(S.roster).map(([k, m]) => k + ' ' + m.lv)}`);
    }
    // Lo schermo vero, coi tocchi: la strada migliore si può fare a mano, e si torna indietro
    { auto.on = false; const q = R.MARI[0], M = soluzione(q).mosse; let r = null; lanterna(q).then(x => { r = x; }); const d = () => document.querySelector('#lanterna'), tocca = c => d().querySelector(`.col[data-c="${c}"]`).onclick(), av = () => d().querySelector('.si').click(); av(); d().querySelector('.gesti button').click(); for (const c of M) { if (c !== null) tocca(c); av(); } await new Promise(k => setTimeout(k, 1900)); if (r?.salve.length !== 2 || d()) err.add('schermo del faro: ' + JSON.stringify(r)); auto.on = true; }
    for (const f of ['story38', 'scene38', 'chars38']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
