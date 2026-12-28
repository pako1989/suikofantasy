// Prova dello schermo delle sere raccontate in due (src/appaia.js e SERE56 in src/data/story56.js): un solo modo di metterle insieme, ogni errore spiegato, un ricordo in più che non è di nessuna, e lo schermo si usa davvero.
// Uso: python3 -m http.server 8123 & node test/appaia.cjs [cartella per le foto]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), foto = process.argv[2], err = [];
  await Promise.all([['verticale', 412, 860], ['orizzontale', 860, 390], ['stretto', 360, 640]].map(async ([n, w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => err.push(n + ' ' + e.message)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); await p.waitForFunction(() => !document.querySelector('#carica'), null, { timeout: 30000 }).catch(() => {});
    if (n === 'verticale') err.push(...await p.evaluate(async () => {
      const { SERE56 } = await import('/src/data/story56.js'), { soluzioni, contrasto, perche } = await import('/src/appaia.js'), o = [];
      for (const k in SERE56) { const q = SERE56[k], A = Object.keys(q.A), B = Object.keys(q.B), s = soluzioni(q); if (s.length !== 1 || A.some(a => s[0][a] !== q.va[a])) o.push(`${k}: soluzioni ${JSON.stringify(s)}`); if (B.length !== A.length + 1) o.push(`${k}: manca il ricordo in più`);
        if (A.every((a, i) => B[i] === q.va[a])) o.push(k + ': già in ordine'); for (const a of A) for (const x of B) if (q.va[a] !== x && !perche(q, a, x)) o.push(`${k}: ${a} ${x} non spiegato`); if (!A.some(a => B.some(x => q.va[a] !== x && !contrasto(q, a, x)))) o.push(k + ': niente da ragionare'); }
      return o;
    }));
    const misura = async t => { const f = await p.evaluate(() => { const d = document.querySelector('#appaia'), o = [], q = d.getBoundingClientRect(); if (!q.width) return ['non si vede']; if (q.left < 0 || q.right > innerWidth + 1 || q.top < 0 || q.bottom > innerHeight + 1) o.push('riquadro fuori dallo schermo'); for (const e of d.querySelectorAll('.col')) if (e.scrollHeight > e.clientHeight + 1) o.push('si deve scorrere: ' + (e.scrollHeight - e.clientHeight)); for (const e of d.querySelectorAll('button')) { const r = e.getBoundingClientRect(); if (r.width < 90 || r.height < 34) o.push(`pulsante piccolo ${r.width | 0}x${r.height | 0}`); if (r.right > q.right + 1 || r.bottom > q.bottom + 1 || e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) o.push('testo tagliato: ' + e.textContent.slice(0, 30)); } return [...new Set(o)]; }); err.push(...f.map(x => `${n} ${t}: ${x}`)); if (foto) await p.screenshot({ path: `${foto}/${n}-${t}.png` }); };
    const tocca = (c, k) => p.click(`#appaia [data-c="${c}"] .ric[data-k="${k}"]`), dice = () => p.$eval('#appaia .dice', e => e.textContent);
    for (const [k, errori] of [['strada', 0], ['volo', 1], ['latta', 5]]) {
      const q = await p.evaluate(async k => { window.G.auto.on = false; const { appaia } = await import('/src/appaia.js'), { SERE56 } = await import('/src/data/story56.js'); window.esito = null; window.okPrima = window.G.Input.onOk; appaia(SERE56[k]).then(r => { window.esito = r; }); return { va: SERE56[k].va, B: Object.keys(SERE56[k].B), aiuto: SERE56[k].aiuto }; }, k);
      await misura(k); if (!await p.$eval('#appaia .ok', e => e.disabled)) err.push(n + ': si finisce subito'); const A = Object.keys(q.va); await tocca('A', A[0]); await tocca('A', A[0]); if (await p.$('#appaia .si')) err.push(n + ': non si torna indietro');
      const no = q.B.find(x => x !== q.va[A[0]]); for (let e = 0; e < errori; e++) { await tocca('A', A[0]); await tocca('B', no); if (e < 4 && !/stessa sera|Potrebbe/.test(await dice())) err.push(`${n} ${k}: errore non spiegato`); if (!e) await misura(k + '-errore'); }
      if (errori < 5) for (const a of [...A].reverse()) { await tocca('B', q.va[a]); await tocca('A', a); } else if (await dice() !== q.aiuto) err.push(n + ': nessun aiuto'); if (!await p.$('#appaia.fatto')) err.push(`${n} ${k}: non finisce`); await misura(k + '-fatto'); await p.click('#appaia .ok'); await p.waitForFunction(() => window.esito, null, { timeout: 4000 }).catch(() => {});
      const r = await p.evaluate(() => [window.esito?.v, window.esito?.errori, !!document.querySelector('#appaia'), window.G.Input.onOk === window.okPrima]); if (r.join() !== `${errori > 2 ? 0 : errori ? 1 : 2},${errori},false,true`) err.push(`${n} ${k}: ${r}`);
    }
  }));
  console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
