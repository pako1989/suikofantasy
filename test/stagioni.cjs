// Prova delle stagioni (src/data/stagioni.js): in ogni capitolo i luoghi hanno terreno, luce e arredi giusti, ci si cammina come prima, e fuori dalla storia principale non cambia niente.
// Uso: python3 -m http.server 8123 & node test/stagioni.cjs [cartella per le foto]
const { chromium } = require('playwright'), dir = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }); let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); }; p.on('pageerror', e => ko(e.stack));
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { S, g, MAPS, auto } = window.G, W = g.world, st = await import('/src/state.js'), { LUOGHI, stagione } = await import('/src/data/stagioni.js'), { ENVS } = await import('/src/data/envs.js'), { PROPS, FOOT } = await import('/src/art/props.js'), { BLOCK } = await import('/src/art/terrain.js'), err = [], det = []; auto.on = true; auto.muto = 1; g.mode = 'world';
    const CAP = [{ cap2: 1, ritorno: 1, consiglio1: 1 }, { cap2: 1, cap3: 1, ritorno: 1, consiglio1: 1 }, { cap2: 1, cap3: 1, cap4: 1, ritorno: 1, consiglio1: 1 }, { cap2: 1, cap3: 1, cap4: 1, cap5: 1, ritorno: 1, consiglio1: 1 }];
    const entra = (m, i, storia) => { st.newGame(); st.addMember('aren', 10); st.addMember('nives', 10); Object.assign(S.flags, CAP[i]); if (storia) S.storia = storia; W.lock = 0; const s = MAPS[m].save; W.enter(m, s[0], s[1] + 1.4, 'down', true); W.lock = 0; return W.stage; };
    for (const m in LUOGHI) {
      const conta = s => s.rows.map(r => r.join ? r.join('') : r).join(''), base = entra(m, 0), terra0 = conta(base), w0 = base.rows[0].length, righe = base.rows.length;
      for (let i = 0; i < 4; i++) {
        const q = LUOGHI[m][i], s = entra(m, i); if (stagione() !== i) err.push(`${m} ${i}: stagione ${stagione()}`); if (s.rows.length !== righe || s.rows[0].length !== w0) err.push(`${m} ${i}: misure`);
        if (q?.env && (!ENVS[q.env] || s.envName !== q.env)) err.push(`${m} ${i}: luce ${s.envName}`); if (!q && s.envName !== MAPS[m].env) err.push(`${m} ${i}: luce cambiata`); for (const a of s.props) if (!PROPS[a.k]) err.push(`${m} ${i}: arredo ${a.k}`);
        const t = conta(s); if (!!q?.t === (t === terra0)) err.push(`${m} ${i}: terreno ${q?.t ? 'uguale' : 'cambiato'}`); const neve = [...t].filter(c => c === 'n').length, erba = [...t].filter(c => c === '.' || c === 'g').length; det.push([m, i, neve, erba]);
        // Dove si cammina: uguale, tranne sotto gli arredi dichiarati
        s.rows.forEach((r, y) => [...r].forEach((c, x) => { if (BLOCK.has(c) !== BLOCK.has(base.rows[y][x])) err.push(`${m} ${i}: passo diverso in ${x},${y}`); })); for (const a of base.props) { const k = q?.a?.(a.k, (a.x - 12) / 24, 0) || a.k; if (String(FOOT[k] || [1, 1]) !== String(FOOT[a.k] || [1, 1])) err.push(`${m} ${i}: ${k} ingombra più di ${a.k}`); }
        for (const e of W.ents) if (!e.hero && !e.fol && !e.foe && e.solid !== 0 && s.solid[Math.floor((e.y - 2) / 24)]?.[Math.floor(e.x / 24)] && q?.piu?.some(a => Math.hypot(a[1] * 24 + 12 - e.x, a[2] * 24 + 24 - e.y) < 30)) err.push(`${m} ${i}: ${e.id} dentro un arredo di stagione`);
        for (const a of q?.piu || []) if (a[3]?.id && !s.prop(a[3].id)?.act) err.push(`${m} ${i}: ${a[3].id} non si guarda`);
      }
      entra(m, 1, 'rotta'); if (stagione() || W.stage.envName === LUOGHI[m][1]?.env) err.push(m + ': cambia anche nelle altre storie'); if (conta(W.stage) !== terra0) err.push(m + ': terreno cambiato nelle altre storie');
    }
    const n = (m, i) => det.find(d => d[0] === m && d[1] === i); if (!(n('rocca', 1)[2] > n('rocca', 2)[2] && n('rocca', 2)[2] > 0 && !n('rocca', 3)[2] && n('varco', 0)[2] > n('varco', 2)[2] && n('varco', 2)[2] > n('varco', 3)[2])) err.push('la neve non si ritira: ' + JSON.stringify(det));
    // Le due cose nuove si guardano davvero, e dal corridoio si passa
    const detto = []; auto.log = (a, t) => detto.push(t); for (const [i, k] of [[1, 'pupazzoW'], [2, 'bucaneveW']]) { entra('rocca', i); await W.run(W.stage.prop(k).act.run); } if (!/berretto/.test(detto.join()) || !/bucaneve/.test(detto.join())) err.push('testi: ' + detto.join(' / ')); auto.log = null;
    entra('rocca', 1); for (const x of [19.4, 21]) for (let y = 27; y < 33; y += .5) if (!W.free(x * 24 + 12, y * 24, W.hero)) err.push(`corridoio chiuso in ${x},${y}`);
    return { err, det };
  }).catch(e => ({ err: [e.stack], det: [] }));
  r.err.forEach(ko); console.log('neve ed erba:', JSON.stringify(r.det));
  if (dir) { require('fs').mkdirSync(dir, { recursive: true }); for (const [i, m, x, y] of [[1, 'rocca', 10, 20], [1, 'rocca', 20.6, 30], [2, 'rocca', 18, 19], [3, 'varco', 15, 20]]) { await p.evaluate(async ([i, m, x, y]) => { const { S, g, auto } = window.G, st = await import('/src/state.js'), W = g.world; auto.on = true; st.newGame(); st.addMember('aren', 10); for (let c = 2; c < 3 + i; c++) S.flags['cap' + c] = 1; Object.assign(S.flags, { ritorno: 1, consiglio1: 1 }); W.lock = 0; W.enter(m, x, y, 'down', true); await g.fade(0, 0); auto.on = false; for (let k = 0; k < 4; k++) g.tick(.3, true); }, [i, m, x, y]); await p.screenshot({ path: `${dir}/${i}_${m}_${x}.png` }); } }
  console.log(bad ? bad + ' errori' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})();
