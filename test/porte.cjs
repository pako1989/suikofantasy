// Prova delle porte: ogni porta del gioco si apre camminandoci contro, anche se si arriva storti contro lo stipite, e con il pulsante Azione. Controlla anche che ogni mappa si possa disegnare.
// Uso: python3 -m http.server 8123 & node test/porte.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { g, S, MAPS, Input } = window.G, st = await import('/src/state.js'), W = g.world, err = []; let n = 0; g.mode = 'world';
    let aperta = null; W.entra = o => { aperta = o; };
    for (const m in MAPS) for (const o of MAPS[m].doors || []) for (const s of [0, -.75, .75]) {
      st.newGame(); st.addMember('aren', 5); st.addMember('nives', 5); if (/D$/.test(m)) S.storia = 'rotta'; W.lock = 0; W.enter(m, o.x + s, o.y + 1.4, 'up', true); W.ents = W.ents.filter(e => e.hero || e.fol); W.lock = 0; aperta = null; n++;
      if (!W.free(W.hero.x, W.hero.y, W.hero)) { if (!s) err.push(`${m}: davanti alla porta ${o.x},${o.y} non si sta`); continue; }
      Input.on = true; Input.x = 0; Input.y = -1; for (let i = 0; i < 60 && !aperta; i++) { W.lock = 0; W.update(1 / 30); }; Input.y = 0; if (aperta !== o) err.push(`${m}: porta ${o.x},${o.y} chiusa arrivando a ${s}`);
      if (!s) { aperta = null; W.hero.y = (o.y + 1.7) * 24; W.hero.face(0, -1); W.findTarget(); W.ok(); if (aperta !== o) err.push(`${m}: porta ${o.x},${o.y} senza pulsante`); }
    }
    // Una casella di un tipo che terrain.js non conosce, o 'T' senza il bosco attorno (m.forest) non ha un disegno, e la mappa resta nera
    const { ARENAS } = await import('/src/data/maps.js'); for (const L of [MAPS, ARENAS]) for (const [k, m] of Object.entries(L)) { let q; try { q = m.build(); } catch { continue; } if (q.rows.some(r => [...r].includes('T')) && !q.wood) err.push(`${k}: caselle T senza bosco, non si disegna`); const strane = [...new Set(q.rows.join(''))].filter(c => !' #.,:^gsn~LTkmcvifrqwbRuS'.includes(c)); if (strane.length) err.push(`${k}: caselle che non si disegnano: ${strane}`); }
    return { n, err };
  });
  console.log(`${r.n} arrivi alle porte`); console.log(r.err.length ? 'PROBLEMI\n' + r.err.join('\n') : 'Tutto a posto'); await b.close(); process.exit(bad || r.err.length ? 1 : 0);
})();
