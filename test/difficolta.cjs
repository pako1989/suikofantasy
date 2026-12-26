// Prova delle difficoltà: Storia < Normale < Difficile, la salita comincia dopo i primi scontri, le storie a parte a Normale restano com'erano, nessun capo è un muro.
// Uso: python3 -m http.server 8123 & node test/difficolta.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); }; p.on('pageerror', e => ko(e.stack));
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async () => {
    const { S } = window.G, st = await import('/src/state.js'), { Core } = await import('/src/battle-core.js'), err = [], res = [];
    const nuova = (lv, d, storia, party = ['aren', 'nives', 'brando', 'ione']) => { st.newGame(); if (storia) S.storia = storia; S.diff = d; for (const k of party) st.addMember(k, lv); S.items = { pozione: 4, tisana: 3 }; st.healAll(); };
    const nemico = (id, ...a) => { nuova(...a); const u = new Core(id).units.find(q => q.side); return { f: (u.forza || 1) * st.diff().dmg, vel: u.vel, pv: u.maxPv, gd: u.gdMax }; };
    for (const [id, lv] of [['vostrad1', 14], ['telaio5', 26]]) { const [a, c, d] = [0, 1, 2].map(k => nemico(id, lv, k)); if (!(a.f < c.f && c.f < d.f && a.pv < c.pv && c.pv < d.pv && c.vel < d.vel && c.gd < d.gd)) err.push('ordine ' + id + JSON.stringify([a, c, d])); }
    if (nemico('bosco1', 2, 1).f !== 1) err.push('Normale più duro già all\'inizio'); if (nemico('guerraU2', 9, 1, 'primo').f !== 1) err.push('storie a parte cambiate a Normale');
    // Vittorie del combattimento automatico su 30, senza equipaggiamento: servono solo a scoprire i muri
    for (const [id, party, lv, storia, d, min] of [['custodeU', ['arenG', 'nivesU', 'brandoU'], 5, 'primo', 1, 15], ['custodeU', ['arenG', 'nivesU', 'brandoU'], 5, 'primo', 2, 8], ['capitaniU', ['arenP', 'nivesP', 'brandoP', 'ioneP'], 8, 'primo', 2, 1]]) {
      let w = 0; for (let i = 0; i < 30; i++) { nuova(lv, d, storia, party); const c = new Core(id); let n = 0; while (!c.status() && n++ < 500) { c.intenti(); const q = c.next(); if (q.cast) { c.resolveCast(q.cast); continue; } c.startTurn(q.u); c.exec(q.u, c.ai(q.u)); } w += c.status() === 'win'; } res.push(`${id} a ${st.DIFF[d].n}: ${w}/30`); if (w < min) err.push(`${id} è un muro: ${w}/30`);
    }
    return { err, res };
  }).catch(e => ({ err: [e.stack], res: [] }));
  out.res.forEach(r => console.log(r)); out.err.forEach(ko); console.log(bad ? bad + ' errori' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})();
