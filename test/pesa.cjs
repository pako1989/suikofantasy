// Prova della bilancia (src/pesa.js), toccando davvero i pulsanti: si trova il peso falso in tre pesate, un'indicazione sbagliata conta, si può smettere. Uso: python3 -m http.server 8123 & node test/pesa.cjs [cartella per le foto]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), err = [], foto = process.argv[2];
  for (const [w, h] of [[412, 860], [320, 568], [780, 360]]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await c.newPage(), n = `${w}x${h}`; p.on('pageerror', e => err.push(n + ' ' + e.message)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
    const apri = falso => p.evaluate(async falso => { window.G.auto.on = false; const { pesa } = await import('/src/pesa.js'); window.esito = 'aperta'; window.okPrima = window.G.Input.onOk; pesa(8, 'Otto pesi, uno no', { falso }).then(r => { window.esito = r; }); }, falso);
    const peso = i => p.tap(`#pesa .pesi button:nth-child(${i})`), tasto = k => p.tap('#pesa .' + k), dice = () => p.textContent('#pesa p');
    // Mette i pesi a sinistra e a destra, pesa e legge da che parte scende
    const prova = async (L, R) => { await tasto('togli'); for (const i of L) await peso(i); for (const i of R) { await peso(i); await peso(i); } await tasto('vai'); const t = await dice(); return /sinistra/.test(t) ? L : /destra/.test(t) ? R : null; };
    const fine = async (v, t) => { await p.waitForFunction('window.esito !== "aperta"', null, { timeout: 5000 }).catch(() => {}); const r = await p.evaluate(() => [window.esito, !!document.querySelector('#pesa'), window.G.Input.onOk === window.okPrima]); if (r[0] !== v || r[1] || !r[2]) err.push(`${n} ${t}: ${r}`); };
    for (const falso of w === 412 ? [0, 1, 2, 3, 4, 5, 6, 7] : [6]) {
      await apri(falso); if (!await p.isDisabled('#pesa .vai')) err.push(n + ' si pesa a piatti vuoti');
      const g = await prova([1, 2, 3], [4, 5, 6]), D = g || [7, 8, 0]; let e; if (g) e = (await prova([D[0]], [D[1]]) || [D[2]])[0]; else e = (await prova([7], [8]))[0];
      if (foto && falso === 6) { await p.waitForTimeout(700); await p.screenshot({ path: `${foto}/pesa_${n}.png` }); }
      const fuori = await p.evaluate(() => { const d = document.querySelector('#pesa'); return [d, ...d.querySelectorAll('button')].filter(e => { const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth + 1 || r.top < 0 || r.bottom > innerHeight + 1 || e.tagName === 'BUTTON' && (r.width < 40 || r.height < 40); }).length + (d.scrollHeight > d.clientHeight + 1 ? 100 : 0); }); if (fuori) err.push(n + ' pulsanti fuori schermo o piccoli: ' + fuori);
      if (e !== falso + 1) err.push(`${n} trovato ${e}, era ${falso + 1}`); await tasto('dico'); await peso(e); await fine(2, 'peso ' + (falso + 1));
    }
    if (w === 412) { await apri(4); await tasto('dico'); await peso(1); if (!/giusto/.test(await dice())) err.push('indicazione sbagliata'); if (await prova([5], [1, 2]) + '' !== '1,2') err.push('due pesi non battono uno'); await tasto('dico'); await tasto('dico'); await tasto('dico'); await peso(5); await fine(2, 'con uno sbaglio'); await apri(0); await tasto('via'); await fine(null, 'smetti'); }
    await c.close();
  }
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); process.exit(err.length ? 1 : 0);
})().catch(e => { console.log('ERRORE', e); process.exit(1); });
