// I programmi grafici si preparano durante il titolo: entrando nelle mappe non se ne deve creare nessuno, altrimenti la prima volta il gioco si ferma un attimo.
// Se fallisce: un materiale nuovo in src/tre/ va aggiunto a campioni() in src/tre/mondo.js. Uso: python3 -m http.server 8123 & node test/prepara.cjs [cartella per le foto]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 206, height: 430 } }), err = [], foto = process.argv[2]; p.on('pageerror', e => err.push(e.message)); p.on('console', m => { if (m.type() === 'error') err.push(m.text()); });
  await p.route('**/src/main.js', async r => { const q = await r.fetch(); r.fulfill({ response: q, body: (await q.text()).replace("if (location.hash !== '#prova') { title(); requestAnim", "{ requestAnim") }); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  await p.evaluate(async () => { const { S, g, auto } = window.G, st = await import('/src/state.js'); auto.on = true; st.newGame(); for (const k of ['aren', 'nives']) st.addMember(k, 12); g.mode = 'world'; g.autoK = 3; g.quality(); await g.m3.prepara(); window.chiavi = () => g.m3.R.info.programs.map(q => q.cacheKey); window.note = new Set(window.chiavi()); });
  const MAPPE = await p.evaluate(() => { const M = window.G.MAPS, visti = new Set(), L = []; for (const k in M) { const t = `${M[k].theme}|${M[k].fuori || ''}|${M[k].env}`; if (!visti.has(t)) { visti.add(t); L.push(k); } } return L; });
  for (const m of MAPPE) { // la prima fa nascere anche ombre e finitura, che di norma nascono con il titolo
    const n = await p.evaluate(async m => { const { g, MAPS } = window.G, W = g.world, d = MAPS[m]; W.lock = 0; const q = d.exits?.[0], w = 6; W.enter(m, q ? q.x + (q.x < 2 ? 3 : -1) : w, q ? q.y + (q.y < 2 ? 3 : -1) : w, 'down', true); W.lock = 0; W.unstick?.(); g.r.post.fade[3] = 0; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))); const L = window.chiavi().filter(k => !window.note.has(k)); L.forEach(k => window.note.add(k)); return L.map(k => k.slice(0, 12) + '…' + k.slice(-24)); }, m);
    if (n.length && m !== MAPPE[0]) err.push(`${m} crea ${n.length} programmi: ${n.join(' ; ')}`); if (foto) await p.screenshot({ path: `${foto}/pr_${m}.png` });
  }
  // Quando il gioco abbassa la qualità da solo, le luci cambiano solo a programmi pronti, e la misura si ricorda
  const q = await p.evaluate(async () => { const { g } = window.G, a = g.m3.luci.length; g.autoK = 2; g.quality(); const subito = g.m3.luci.length; for (let i = 0; i < 200 && g.m3.luci.length === a; i++) await new Promise(r => setTimeout(r, 50)); return [a, subito, g.m3.luci.length, g.m3.sc.children.filter(o => o.isPointLight).length]; });
  if (q.join() !== '8,8,5,5') err.push('luci: ' + q); console.log(`${MAPPE.length} mappe, luci ${q}`); console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})().catch(e => { console.log('ERRORE', e); process.exit(1); });
