// Prova del fiuto (src/naso.js e NASI in src/data/incarichi11.js): ogni posto ha una risposta sola, chi sbaglia sa che cosa non torna, e lo schermo si usa davvero.
// Uso: python3 -m http.server 8123 & node test/naso.cjs [cartella per le foto]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), foto = process.argv[2], err = [];
  await Promise.all([['verticale', 412, 860], ['orizzontale', 860, 390], ['stretto', 360, 640]].map(async ([n, w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => err.push(n + ' ' + e.message)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); await p.waitForFunction(() => !document.querySelector('#carica'), null, { timeout: 30000 }).catch(() => {});
    if (n === 'verticale') err.push(...await p.evaluate(async () => {
      const { NASI } = await import('/src/data/incarichi11.js'), { soluzioni, giusta, perche, COLORI } = await import('/src/naso.js'), o = [];
      for (const k in NASI) { const q = NASI[k], s = soluzioni(q); if (s.length !== 1 || [...s[0]].sort().join() !== [...q.vero].sort().join()) o.push(`${k}: ${JSON.stringify(s)}`); for (const a in q.gente) { for (const x of q.gente[a].o) if (!COLORI[x]) o.push('colore ' + x); for (const c in q.gente) if (a < c && !giusta(q, [a, c]) && !/«.{12,}»/.test(perche(q, [a, c]))) o.push(`${k}: non spiega ${a} ${c}`); } }
      const conta = {}; for (const g of Object.values(NASI.sacchi.gente)) for (const x of g.o) conta[x] = (conta[x] || 0) + 1; for (const x in conta) if (conta[x] < 2) o.push(x + ': è di una persona sola'); return o;
    }));
    const misura = async t => { const f = await p.evaluate(() => { const d = document.querySelector('#naso'), o = [], q = d.getBoundingClientRect(); if (q.left < 0 || q.right > innerWidth + 1 || q.top < 0 || q.bottom > innerHeight + 1) o.push('riquadro fuori dallo schermo'); if (d.scrollHeight > d.clientHeight + 1) o.push('si deve scorrere: ' + (d.scrollHeight - d.clientHeight)); for (const e of d.querySelectorAll('button,.od,.pers b')) { const r = e.getBoundingClientRect(), c = e.closest('.pers')?.getBoundingClientRect() || q; if (!r.width) o.push('largo zero'); if (r.right > c.right + 1 || r.bottom > c.bottom + 1) o.push('esce: ' + e.textContent); if (e.matches('button') && r.height < 44) o.push('basso: ' + e.textContent); } return o; }); for (const x of f) err.push(`${n} ${t}: ${x}`); if (foto) await p.screenshot({ path: `${foto}/naso_${n}_${t}.png` }); };
    for (const [k, errori] of [['sacchi', 0], ['locanda', 1], ['cascata', 3]]) {
      const q = await p.evaluate(async k => { window.G.auto.on = false; const { naso } = await import('/src/naso.js'), { NASI } = await import('/src/data/incarichi11.js'); window.esito = null; window.okPrima = window.G.Input.onOk; naso(NASI[k]).then(r => { window.esito = r; }); return { vero: NASI[k].vero, altri: Object.keys(NASI[k].gente).filter(x => !NASI[k].vero.includes(x)) }; }, k);
      const metti = async L => { for (const x of await p.$$eval('#naso .pers.si', q => q.map(e => e.dataset.k))) await p.click(`#naso .pers[data-k="${x}"]`); for (const x of L) await p.click(`#naso .pers[data-k="${x}"]`); };
      await misura(k); if (!await p.$eval('#naso .ok', e => e.disabled)) err.push(n + ': si risponde senza scegliere');
      for (let e = 0; e < errori; e++) { await metti([q.vero[0], q.altri[e]]); await p.click('#naso .ok'); if (await p.$('#naso.fatto') || !/«/.test(await p.$eval('#naso .dice', e => e.textContent))) err.push(`${n} ${k}: errore non spiegato`); await misura(k + '-errore' + e); if (e === 2 && !/Lì c'era/.test(await p.$eval('#naso .dice', e => e.textContent))) err.push(n + ': nessun aiuto'); }
      await metti(q.vero); await p.click('#naso .ok'); if (!await p.$('#naso.fatto')) err.push(`${n} ${k}: non finisce`); await misura(k + '-fatto'); await p.click('#naso .ok'); await p.waitForFunction(() => window.esito, null, { timeout: 4000 }).catch(() => {});
      const r = await p.evaluate(() => [window.esito?.v, window.esito?.errori, !!document.querySelector('#naso'), window.G.Input.onOk === window.okPrima]); if (r.join() !== `${Math.max(0, 2 - errori)},${errori},false,true`) err.push(`${n} ${k}: ${r}`);
    }
  }));
  console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
