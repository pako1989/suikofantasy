// Il consiglio sull'equipaggiamento: non perde oggetti, migliora il voto, e dopo averlo seguito non c'è altro da consigliare
// Uso: python3 -m http.server 8123 & node test/corredo.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const err = await p.evaluate(async () => {
    const { S, newGame, addMember, give, stats } = await import('/src/state.js'), { ITEMS } = await import('/src/data/chars.js'), C = await import('/src/corredo.js'), err = new Set(), ok = (v, t) => { if (!v) err.add(t); };
    const conta = () => { const n = { ...S.items }; for (const id in S.roster) for (const q of ['arm', 'acc']) { const k = S.roster[id][q]; if (k) n[k] = (n[k] || 0) + 1; } return JSON.stringify(Object.entries(n).filter(e => e[1]).sort()); };
    const roba = Object.keys(ITEMS).filter(k => ITEMS[k].slot); let seme = 7; const caso = n => (seme = seme * 16807 % 2147483647) % n;
    for (let g = 0; g < 300; g++) {
      newGame(); for (const id of ['nives', 'oreste', 'vera', 'brando', 'zaira']) addMember(id, 5 + caso(20)); for (let i = 0; i < 8; i++) give(roba[caso(roba.length)]);
      for (const id in S.roster) if (caso(2)) { const k = roba[caso(roba.length)]; S.roster[id][ITEMS[k].slot] = k; }
      const solo = g % 2 ? [S.party[0]] : S.party, riserve = g % 2 === 0, voto = id => ['arm', 'acc'].reduce((a, q) => a + (S.roster[id][q] ? C.voto(id, S.roster[id][q]) : 0), 0), prima = conta(), voti = solo.map(voto);
      C.vesti(solo, riserve); ok(conta() === prima, 'oggetti persi o creati, giro ' + g); solo.forEach((id, i) => ok(voto(id) >= voti[i] - .01, `${id} peggiora, giro ${g}`));
      for (let i = 0; i < 6 && C.consiglio(solo, riserve).length; i++) C.vesti(solo, riserve); ok(!C.consiglio(solo, riserve).length, 'consiglia senza fine, giro ' + g);
      for (const id in S.roster) ok(S.roster[id].pv <= stats(id).pv, 'vita oltre il massimo, giro ' + g);
    }
    return [...err];
  });
  // Bottega: si vende solo quello che non è indossato, a meno del prezzo, e le corone tornano
  await p.evaluate(async () => { const { S, newGame, give, addMember } = await import('/src/state.js'), { openShop, ricavo } = await import('/src/menu.js'); newGame(); addMember('aren', 1); S.items = {}; S.gold = 100; give('cotta'); S.roster.aren.arm = 'giubba'; window.atteso = 100 + ricavo('cotta'); openShop(window.G.g, 'ada'); });
  await p.locator('nav button', { hasText: 'Vendi' }).click(); const voci = await p.locator('main .btn').count(); await p.locator('main .btn').first().click();
  const v = await p.evaluate(() => ({ oro: window.G.S.gold, atteso: window.atteso, zaino: window.G.S.items.cotta || 0, addosso: window.G.S.roster.aren.arm })); if (voci !== 1 || v.oro !== v.atteso || v.oro >= 420 || v.zaino || v.addosso !== 'giubba') err.push('vendita sbagliata ' + JSON.stringify({ voci, ...v }));
  console.log(err.length ? 'PROBLEMI\n' + err.slice(0, 10).join('\n') : 'Tutto a posto'); await b.close(); process.exit(bad || err.length ? 1 : 0);
})();
