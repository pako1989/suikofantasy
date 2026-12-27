// Prova dell'ascolto (src/melodia.js), toccando davvero i tasti: frase giusta, errore, aiuto, a memoria, tastiera, uscita. Uso: python3 -m http.server 8123 & node test/melodia.cjs [cartella per le foto]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), err = [], foto = process.argv[2];
  for (const [w, h] of [[412, 860], [320, 568], [780, 360]]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true }), p = await c.newPage(), n = `${w}x${h}`; p.on('pageerror', e => err.push(n + ' ' + e.message)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
    const apri = (f, o) => p.evaluate(async ([f, o]) => { window.G.auto.on = false; const { melodia } = await import('/src/melodia.js'); window.esito = 'aperta'; window.okPrima = window.G.Input.onOk; melodia(f, 'Butta la pasta', o).then(r => { window.esito = r; }); }, [f, o]);
    const fase = q => p.waitForSelector(`#melodia[data-fase=${q}]`, { timeout: 9000 }), nota = i => p.touchscreen.tap(...Object.values(i)), dove = i => p.evaluate(i => { const r = document.querySelector('#melodia .n' + i).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.bottom - 12 }; }, i), tocca = async i => nota(await dove(i));
    const fine = async (v, t) => { await p.waitForFunction('window.esito !== "aperta"', null, { timeout: 5000 }).catch(() => {}); const r = await p.evaluate(() => [window.esito, !!document.querySelector('#melodia'), window.G.Input.onOk === window.okPrima]); if (r[0] !== v || r[1] || !r[2]) err.push(`${n} ${t}: ${r}`); };
    await apri([0, 2, 3, 2]); await fase('ascolta'); await tocca(4); if (await p.evaluate(() => document.querySelectorAll('.fatte .su').length)) err.push(n + ' tasti attivi durante l\'ascolto'); await p.waitForTimeout(900); if (foto) await p.screenshot({ path: `${foto}/mel_${n}_a.png` });
    const fuori = await p.evaluate(() => [...document.querySelectorAll('#melodia, #melodia button')].filter(e => { const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth + 1 || r.top < 0 || r.bottom > innerHeight + 1 || e.tagName === 'BUTTON' && (r.width < 40 || r.height < 40); }).length); if (fuori) err.push(n + ' tasti fuori schermo o piccoli: ' + fuori);
    await fase('tocca'); for (const i of [0, 2, 3, 2]) await tocca(i); await fine(0, 'frase giusta');
    if (w === 412) {
      await apri([4, 3, 1, 0]); for (let k = 0; k < 2; k++) { await fase('tocca'); await tocca(0); await fase('no'); } await fase('tocca'); if (!await p.evaluate(() => document.querySelector('.n4').classList.contains('aiuto'))) err.push('manca l\'aiuto'); if (foto) await p.screenshot({ path: `${foto}/mel_aiuto.png` }); for (const i of [4, 3, 1, 0]) await tocca(i); await fine(2, 'con errori');
      await apri([1, 2, 0], { memoria: 1 }); if (await p.evaluate(() => document.querySelector('#melodia').dataset.fase) !== 'tocca') err.push('a memoria non parte subito'); for (const k of ['2', '3', '1']) await p.keyboard.press('Digit' + k); await fine(0, 'tastiera');
      await apri([1, 2, 0], { memoria: 1 }); await p.click('#melodia .ri'); await fase('ascolta'); await p.click('#melodia .via'); await fine(null, 'smetti'); await p.waitForTimeout(700);
    } await c.close();
  }
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); process.exit(err.length ? 1 : 0);
})().catch(e => { console.log('ERRORE', e); process.exit(1); });
