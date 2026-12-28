// Prova delle visite (src/visita.js e VISITE in src/data/incarichi10.js): ogni causa sbagliata è smentita da una cosa che si può guardare, e lo schermo si usa davvero.
// Uso: python3 -m http.server 8123 & node test/visita.cjs [cartella per le foto]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), foto = process.argv[2], err = [];
  await Promise.all([['verticale', 412, 860], ['orizzontale', 860, 390], ['stretto', 360, 640]].map(async ([n, w, h]) => {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => err.push(n + ' ' + e.message)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); await p.waitForFunction(() => !document.querySelector('#carica'), null, { timeout: 30000 }).catch(() => {});
    if (n === 'verticale') err.push(...await p.evaluate(async () => {
      const { VISITE } = await import('/src/data/incarichi10.js'), { voto } = await import('/src/visita.js'), o = [];
      for (const k in VISITE) { const q = VISITE[k], g = Object.keys(q.v); if (g.length <= q.guarda) o.push(k + ': si guarda tutto'); if (!q.cause[0].si || q.cause[0].k) o.push(k + ': la prima causa non è quella giusta'); for (const c of q.cause.slice(1)) if (!q.v[c.k] || !c.no) o.push(`${k}: «${c.t}» non è smentita da niente`); if (new Set(q.cause.slice(1).map(c => c.k)).size > q.guarda) o.push(k + ': non basta guardare per capire'); }
      if ([0, 1, 2, 3].map(voto).join() !== '2,1,0,0') o.push('voti'); return o;
    }));
    const misura = async t => { const f = await p.evaluate(() => { const d = document.querySelector('#visita'), o = []; for (const e of [d, ...d.querySelectorAll('button')]) { if (e.hidden) continue; const r = e.getBoundingClientRect(); if (!r.width) o.push('largo zero ' + e.className); if (r.left < 0 || r.right > innerWidth + 1 || r.top < 0 || r.bottom > innerHeight + 1) o.push('fuori: ' + (e.textContent.slice(0, 20))); if (e.tagName === 'BUTTON' && r.height < 43) o.push('basso: ' + e.textContent); } return o; }); for (const x of f) err.push(`${n} ${t}: ${x}`); if (foto) await p.screenshot({ path: `${foto}/vi_${n}_${t}.png` }); };
    const apri = k => p.evaluate(async k => { window.G.auto.on = false; const { visita } = await import('/src/visita.js'), { VISITE } = await import('/src/data/incarichi10.js'); window.esito = null; window.okPrima = window.G.Input.onOk; visita(VISITE[k]).then(r => { window.esito = r; }); }, k), tocca = s => p.click('#visita ' + s);
    for (const [k, prove] of [['sara', [0]], ['berto', [2, 0]], ['oste', [1, 2, 3, 0]]]) {
      await apri(k); if (!await p.$eval('#visita .passa', q => q.disabled)) err.push(n + ': si può dire senza guardare'); await misura(k); const id = await p.$$eval('#visita .tema', q => q.map(x => x.dataset.k)); for (const i of id.slice(0, 3)) await tocca(`[data-k="${i}"]`);
      if (!await p.$eval(`#visita [data-k="${id[3]}"]`, q => q.disabled)) err.push(n + ': si guarda più del dovuto'); await misura(k + '-guardato'); await tocca('.passa'); for (const c of prove) { await tocca(`[data-k="${c}"]`); if (c && !await p.$eval(`#visita [data-k="${c}"]`, q => q.disabled)) err.push(n + ': causa sbagliata ancora aperta'); await misura(k + '-causa' + c); if (c === 2 && k === 'berto') { await tocca('.passa'); await tocca(`[data-k="${id[3]}"]`); await tocca('.passa'); } }
      await tocca('.ok'); await p.waitForFunction(() => window.esito, null, { timeout: 4000 }).catch(() => {}); const r = await p.evaluate(() => [window.esito?.v, !!document.querySelector('#visita'), window.G.Input.onOk === window.okPrima]); if (r.join() !== `${Math.max(0, 3 - prove.length)},false,true`) err.push(`${n} ${k}: ${r}`);
    }
  }));
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
