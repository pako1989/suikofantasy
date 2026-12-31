// I momenti dei capi: ingresso, guardia spezzata, caduta. Con un argomento salva le schermate in quella cartella
const { chromium } = require('playwright'); const dir = process.argv[2]; let err = 0; const no = t => { err++; console.log('ERRORE', t); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const giro = async (id, anim, w = 412, h = 860) => {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => no(id + ' ' + e.message));
    await p.addInitScript(a => localStorage.setItem('suikofantasy.opzioni', JSON.stringify({ g3: 0, q: 1, auto: 0, anim: a, mosse: a ? 0 : 12 })), anim);
    await p.route('**/src/main.js*', async r => { const q = await r.fetch(), t = await q.text(), n = t.replace("if (location.hash !== '#prova') { title(); requestAnimationFrame", "{ if (location.hash !== '#prova') title(); requestAnimationFrame"); if (n === t) no('ciclo di gioco non trovato'); await r.fulfill({ response: q, body: n }); });
    await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 50000 }); const foto = n => dir && p.screenshot({ path: `${dir}/capo_${id}_${w}_${n}.png` });
    await p.evaluate(async id => { const { S, g } = window.G, st = await import('/src/state.js'), { ENEMIES } = await import('/src/data/chars.js'); st.newGame(); for (const k of ['aren', 'nives', 'brando', 'latta']) st.addMember(k, 14); for (const k of ['intenti', 'auto', 'scheda', 'spalle', 'parla', 'marea', 'campo', ...Object.keys(ENEMIES)]) S.flags['nota_' + k] = 1; g.battle(id, {}); }, id);
    await p.waitForFunction('window.G.g.battleV', null, { timeout: 20000 }); await p.evaluate(() => { window.Q = window.G.g.battleV; window.capo = window.Q.core.units.find(v => v.boss); });
    if (anim) {
      await p.waitForSelector('#capo', { timeout: 20000 }); await p.waitForTimeout(700); await foto('entra');
      const q = await p.evaluate(() => { const h = document.querySelector('#capo h2'), r = h.getBoundingClientRect(); return { largo: h.scrollWidth > h.clientWidth, fuori: r.bottom > innerHeight || r.top < 0, nome: h.textContent }; }); if (q.largo || q.fuori) no(id + ' il nome non ci sta: ' + q.nome);
      await p.mouse.click(100, h * .4); await p.waitForTimeout(600); if (await p.$('#capo')) no(id + ' il tocco non chiude l\'ingresso');
    }
    await p.click('#cmd:not(.hide) >> text=Comincia', { timeout: 30000 }).catch(() => no(id + ' non si scelgono i posti')); await p.waitForSelector('#cmd:not(.hide) >> text=Attacca', { timeout: 40000 }).catch(() => no(id + ' lo scontro non comincia')); const dice = await p.evaluate(() => !document.querySelector('#info').classList.contains('hide')); if (dice !== !!anim) no(id + ' suggerimento sulle mosse: ' + dice); if (!anim && await p.$('#capo')) no(id + ' ingresso con le animazioni spente');
    const crepa = await p.evaluate(() => { window.Q.hit({ t: 'rotta', u: window.capo }); return !!document.querySelector('.crepa'); }); if (crepa !== !!anim) no(id + ' crepa: ' + crepa); await p.waitForTimeout(150); await foto('crepa');
    const taglio = await p.evaluate(() => [...document.querySelectorAll('.fl')].some(e => { const r = e.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth; })); if (taglio) no(id + ' scritta fuori dallo schermo'); await p.waitForTimeout(1100);
    await p.evaluate(() => { window.capo.pv = 0; window.f = 0; window.Q.play([{ t: 'ko', u: window.capo }]).then(() => window.f = 1); }); await p.waitForTimeout(700); await foto('cade'); await p.waitForFunction('window.f', null, { timeout: 15000 }).catch(() => no(id + ' la caduta non finisce'));
    const z = await p.evaluate(() => ({ dim: window.Q.dimT, zoom: window.Q.zoomT, l: window.capo.v.lenta })); if (z.dim !== 1 || z.zoom || z.l) no(id + ' resta buio: ' + JSON.stringify(z)); await p.close(); console.log(id, w + '×' + h, anim ? 'con' : 'senza', 'animazioni');
  };
  await Promise.all([giro('custode', 1), giro('esattore', 0)]); await Promise.all([giro('esattore', 1, 360, 640), giro('coro', 1, 860, 412)]);
  // Tutti i capi: il nome intero sta in una schermata stretta
  const p = await b.newPage({ viewport: { width: 360, height: 640 } }); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 50000 });
  const L = await p.evaluate(async () => { const { ENEMIES } = await import('/src/data/chars.js'), { el, ui } = await import('/src/ui.js'); const r = el('div', '#bat', '', ui.root), c = el('div', '#capo', '<h2></h2>', r), h = c.firstChild, B = Object.values(ENEMIES).filter(e => e.boss); return [B.length, B.filter(e => { h.textContent = e.name; return h.scrollWidth > h.clientWidth || h.offsetHeight > 170; }).map(e => e.name)]; });
  if (!L[0] || L[1].length) no('nomi troppo lunghi: ' + L[1].join(', ')); await b.close(); console.log(L[0] + ' capi', err ? err + ' errori' : 'Tutto a posto'); process.exit(err ? 1 : 0);
})().catch(e => { console.log('ERRORE', e.message); process.exit(1); });
