// A ogni punto di riposo: chi parla si siede in un posto libero e distinto, e alla fine tutti tornano dov'erano.
// Uso: python3 -m http.server 8123 &  node test/riposo.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); let male = 0; p.on('pageerror', e => { male++; console.log('ERRORE', e.message); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { g, S, auto, MAPS, T } = window.G, W = g.world, st = await import('/src/state.js'), err = []; let punti = 0; st.newGame(); auto.on = true; g.mode = 'world'; for (const k of ['nives', 'brando', 'ione']) st.addMember(k, 5); S.party = ['aren', 'nives', 'brando']; W.run = async () => {};
    for (const [k, m] of Object.entries(MAPS)) {
      if (!m.save) continue; punti++; W.lock = 0; W.enter(k, m.save[0], m.save[1] + .9, 'up', true); const h = W.hero, n = W.ents.length, qui = [h.x, h.y];
      const torna = W.siediti(['nives', 'ione']), L = [h, W.get('nives'), W.get('ione')];
      for (const e of L) { if (e?.pose !== 'sit') err.push(`${k}: qualcuno non è seduto`); else if (!W.free(e.x, e.y, e)) err.push(`${k}: ${e.look} seduto dentro un ostacolo`); }
      for (let i = 0; i < 3; i++) for (let j = 0; j < i; j++) if (Math.hypot(L[i].x - L[j].x, L[i].y - L[j].y) < T * .8) err.push(`${k}: due seduti nello stesso posto`);
      if (!W.ents.find(e => e.id === 'brando' && e.fol)?.hidden) err.push(`${k}: chi non parla è in scena`);
      torna(); if (h.pose || h.x !== qui[0] || h.y !== qui[1] || W.ents.length !== n || W.ents.some(e => e.fol && (e.hidden || e.pose))) err.push(`${k}: non torna tutto com'era`);
    }
    return { punti, err };
  });
  console.log(r.punti, 'punti di riposo'); for (const e of r.err) console.log(e); console.log(r.err.length || male ? `${r.err.length + male} problemi` : 'Tutto a posto'); await b.close(); process.exit(r.err.length || male ? 1 : 0);
})();
