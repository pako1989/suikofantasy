// Prova del farsi trovare (src/insegui.js, CARTA54 in src/data/story54.js): lo schermo si usa davvero, chi sbaglia sa perché e può riprovare, e alla fine si va avanti comunque.
// Uso: python3 -m http.server 8123 & node test/insegui.cjs [cartella per le foto]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), foto = process.argv[2], err = [];
  await Promise.all([['verticale', 412, 860], ['orizzontale', 860, 390], ['stretto', 360, 640]].map(async ([n, w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => err.push(n + ' ' + e.message)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); await p.waitForFunction(() => !document.querySelector('#carica'), null, { timeout: 30000 }).catch(() => {});
    const misura = async t => {
      const f = await p.evaluate(() => { const d = document.querySelector('#insegui'), o = [], q = d.getBoundingClientRect(), m = d.querySelector('.mappa').getBoundingClientRect(), R = []; if (q.left < 0 || q.right > innerWidth + 1 || q.top < 0 || q.bottom > innerHeight + 1) o.push('riquadro fuori dallo schermo'); if (m.height < 220) o.push('carta bassa ' + m.height);
        for (const e of d.querySelectorAll('button,p')) { const r = e.getBoundingClientRect(); if (!e.textContent) continue; if (!r.width) o.push('largo zero'); if (r.left < q.left || r.right > q.right || r.bottom > q.bottom + 1) o.push('esce: ' + e.textContent); if (e.matches('button') && r.height < 43) o.push('basso: ' + e.textContent); if (e.matches('.luogo')) { if (r.top < m.top || r.bottom > m.bottom) o.push('fuori dalla carta: ' + e.textContent); for (const [k, z] of R) if (r.left < z.right - 1 && r.right > z.left + 1 && r.top < z.bottom - 1 && r.bottom > z.top + 1) o.push(`${k} sopra ${e.textContent}`); R.push([e.textContent, r]); } } return o; });
      for (const x of f) err.push(`${n} ${t}: ${x}`); if (foto) await p.screenshot({ path: `${foto}/ins_${n}_${t}.png` });
    };
    const va = async k => { const qui = await p.$eval('#insegui .luogo.noi', e => e.dataset.k); await p.click(k === qui ? '#insegui .resta' : `#insegui .luogo[data-k="${k}"]`); }, dice = () => p.$eval('#insegui .dice', e => e.textContent);
    for (const errori of [0, 1, 3]) {
      const s = await p.evaluate(async () => { window.G.auto.on = false; const { insegui, soluzione } = await import('/src/insegui.js'), { CARTA54 } = await import('/src/data/story54.js'); window.esito = null; window.okPrima = window.G.Input.onOk; insegui(CARTA54).then(r => { window.esito = r; }); return soluzione(CARTA54); });
      await misura('inizio' + errori); if (!await p.$eval('#insegui .resta', q => q.disabled)) err.push(n + ': ci si ferma dove c\'è vento');
      for (let e = 0; e < errori; e++) { const perche = await p.evaluate(async () => { const Q = await import('/src/insegui.js'), { CARTA54: q } = await import('/src/data/story54.js'), L = [[Q.inizio(q), []]]; for (const [m, v] of L) for (const k of Q.vicini(q, m.noi)) { const z = Q.giorno(q, m, k); if (z.esito === 'ronda') return [...v, k]; if (!z.esito) L.push([z, [...v, k]]); } }); for (const k of perche) await va(k); if (!(e === 2 ? /legna è finita/ : /dogana/i).test(await dice())) err.push(`${n}: non spiega (${await dice()})`); await misura(`errore${errori}${e}`); }
      if (errori < 3) { for (const [i, k] of s.entries()) { await va(k); if (i === 1) await misura('meta' + errori); } if (!await p.$('#insegui.fatto')) err.push(`${n} ${errori}: non finisce`); await misura('fine' + errori); }
      await p.click('#insegui .resta'); await p.waitForFunction(() => window.esito, null, { timeout: 4000 }).catch(() => {}); const r = await p.evaluate(() => [window.esito?.v, window.esito?.errori, !!document.querySelector('#insegui'), window.G.Input.onOk === window.okPrima]); if (r.join() !== `${Math.max(0, 2 - errori)},${errori},false,true`) err.push(`${n} ${errori}: ${r}`);
    }
  }));
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
