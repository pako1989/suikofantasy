// Prova di introduzione, intermezzi e mappe del Diario. Uso: node test/racconti.cjs [cartella per le schermate]
const { chromium } = require('playwright'), dir = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 }, deviceScaleFactor: dir ? 2 : 1 }), E = []; p.on('pageerror', e => E.push(e.message)); p.on('console', m => { if (m.type() === 'error') E.push(m.text()); });
  const ok = (v, t) => { console.log((v ? 'ok  ' : 'NO  ') + t); if (!v) E.push(t); }, foto = n => dir && p.screenshot({ path: `${dir}/${n}.png` });
  await p.addInitScript(() => { try { localStorage.setItem('suikofantasy.opzioni', '{"g3":0,"q":1,"txt":3}'); } catch { /* pagina vuota */ } }); // 2D e testo rapido: la prova dura meno
  // Dal titolo: l'introduzione si rivede e poi si torna al titolo
  await p.goto('http://localhost:8123/'); const B = t => p.locator('#titolo .m button', { hasText: t }).first(); await B('Introduzione').waitFor({ timeout: 120000 }); await p.waitForTimeout(1500); await foto('titolo'); await B('Introduzione').click(); await p.waitForSelector('#quadri');
  for (let i = 0; i < 10; i++) { await p.waitForSelector('#quadri .av:not(.hide)', { timeout: 60000 }); if ([0, 2, 4, 6, 8].includes(i)) await foto('intro' + i / 2); await p.locator('#quadri').click({ position: { x: 200, y: 300 } }); await p.waitForTimeout(150); } await p.waitForSelector('#quadri', { state: 'detached', timeout: 60000 }); ok(await B('Opzioni').isVisible(), 'introduzione vista fino in fondo dal titolo');
  await B('Introduzione').click(); await p.waitForSelector('#quadri'); await p.locator('.salta').click(); await p.waitForSelector('#quadri', { state: 'detached', timeout: 30000 }); ok(true, 'introduzione saltata');
  // Nuova partita: difficoltà, introduzione, sogno
  await B('Nuova partita').click(); await p.locator('#scelte button').nth(1).click({ timeout: 60000 }); await p.waitForSelector('#quadri', { timeout: 60000 }); await p.keyboard.press('Escape'); await p.waitForSelector('#quadri', { state: 'detached', timeout: 30000 }); await p.waitForSelector('#dia', { timeout: 60000 }); ok(true, 'nuova partita: introduzione, poi il sogno');
  await p.goto('about:blank'); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 120000 });
  const r = await p.evaluate(async () => {
    const { RACCONTI, SCENE } = await import('/src/data/racconti.js'), { Quadro } = await import('/src/quadri.js'), D = await import('/src/data/mappe.js'), M = await import('/src/mappe.js'), { g, S, MAPS } = G, st = await import('/src/state.js'), out = [];
    for (const k in RACCONTI) for (const [s, ...righe] of RACCONTI[k].quadri) { if (!SCENE[s] || !righe.length) out.push('quadro ' + s); for (const [w, h] of [[206, 430], [430, 206]]) { const q = new Quadro(s, w, h); q.disegna(document.createElement('canvas').getContext('2d'), 3, .5); } }
    const { ILLUSTRAZIONI } = await import('/src/data/illustrazioni.js'), { Illustrazione } = await import('/src/quadri.js'); for (const k in ILLUSTRAZIONI) { const i = new Image(); i.src = `quadri/${k}.webp`; try { await i.decode(); if (!SCENE[k]) throw 0; for (const [w, h] of [[412, 860], [860, 412]]) for (const q of [0, 1]) new Illustrazione(k, i, w, h).disegna(document.createElement('canvas').getContext('2d'), 3, q); } catch { out.push('illustrazione ' + k); } }
    st.newGame(); st.addMember('aren', 1); g.mode = 'world'; g.world.enter('forte', 12, 20, 'down', true); const primi = M.visitati().map(l => l[0]).join(); if (primi !== 'falco') out.push('luoghi all\'inizio: ' + primi);
    for (const m in D.DOVE) { if (!MAPS[m].name) continue; M.pianta(m, g); } if (!g.world.stage.props.length) out.push('scena toccata');
    S.flags.boscoVisto = 1; const c = M.visitati().map(l => l[0]).join(); if (c !== 'falco,sussurri') out.push('partita vecchia: ' + c); return out;
  }); ok(!r.length, 'quadri e mappe ' + r.join('; '));
  ok(!E.length, 'nessun errore ' + E.join(' | ')); await b.close(); console.log(E.length ? 'CI SONO ERRORI' : 'Tutto a posto'); process.exit(E.length ? 1 : 0);
})();
