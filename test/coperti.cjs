// Prova del varco: ogni forziere nascosto dietro alberi o case si scopre quando ci si avvicina, e solo allora.
// Uso: python3 -m http.server 8123 & node test/coperti.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { g, S, MAPS, T } = window.G, W = g.world, st = await import('/src/state.js'), err = []; let n = 0, coperti = 0;
    for (const m in MAPS) for (const [id, x, y] of MAPS[m].chests || []) {
      st.newGame(); S.flags.mondo = 'venti'; W.lock = 0; W.enter(m, x, y, 'up', true); const Z = W.stage, h = W.hero, p = Z.prop('ch' + id); n++; if (!p) { err.push(`${m} ${id}: manca`); continue; }
      const dietro = Z.props.some(q => { const e = Z.A.get('o:' + q.k); return e && e.h > 50 && q !== p && q.y > p.y + 2 && Math.abs(q.x - p.x) < e.w * .4 && p.y > q.y - e.h + 16 && q.y - p.y < 160; });
      W.ents = W.ents.filter(e => !e.talk); for (const q of Z.props) if (q !== p && q.act) q.act = null; h.x = p.x; h.y = p.y - T; W.scoperta(); if (dietro) { coperti++; if (Z.vicina !== p) err.push(`${m} ${id}: coperto e non si scopre`); }
      h.x = p.x + T * 9; W.scoperta(); if (Z.vicina) err.push(`${m} ${id}: si scopre da lontano`);
    }
    return { n, coperti, err };
  });
  for (const e of r.err) { bad++; console.log('ERRORE', e); } console.log(`${r.n} forzieri, ${r.coperti} coperti`); console.log(bad ? bad + ' errori' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})();
