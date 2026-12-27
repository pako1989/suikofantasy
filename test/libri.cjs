// Prova dei libri illustrati: si trovano e si raggiungono, quelli persi passano allo scaffale della Rocca, si sfogliano con dito, pulsanti e tastiera, stanno nello schermo, si rileggono dal Diario.
// Uso: python3 -m http.server 8123 & node test/libri.cjs [cartella per le schermate]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), dir = process.argv[2]; let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); };
  const apri = async (w, h) => { const p = await b.newPage({ viewport: { width: w, height: h }, hasTouch: true }); p.on('pageerror', e => ko(e.stack)); p.on('console', m => { if (m.type() === 'error') ko(m.text()); }); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); return p; };
  const [p, o] = await Promise.all([apri(412, 860), apri(860, 412)]);
  const out = await p.evaluate(async () => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, MAPS, T } = window.G, W = g.world, st = await import('/src/state.js'), { LIBRI, letti, SCAFFALE } = await import('/src/data/libri.js'), err = [], res = []; let parole = 0, titoli = []; void SCAFFALE; auto.on = true; auto.err = e => err.push(e.stack);
    auto.log = (n, t) => { parole += t.split(/\s+/).length; if (/undefined|NaN|\[object|—/.test(n + t)) err.push('testo: ' + t.slice(0, 80)); }; const passa = (x, y, r) => { const q = 12, h = W.hero, L = [[Math.round(h.x / q), Math.round(h.y / q)]], v = new Set([L[0].join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q - x, j * q - y) <= r) return true; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [i + a, j + c]; if (!v.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { v.add(k.join()); L.push(k); } } } return false; };
    const nuova = (...f) => { st.newGame(); for (const k of ['aren', 'nives', 'brando']) st.addMember(k, 9); for (const k of f) S.flags[k] = true; g.mode = 'world'; }, entra = (m, x, y) => { W.lock = 0; W.enter(m, x, y, 'up', true); W.lock = 0; };
    const vicino = (q, dove) => { if (!passa(q.x, q.y, 34)) err.push('non si raggiunge ' + dove); else if (!mira(W, q)) err.push('Azione non prende ' + dove); for (const z of [...W.stage.props.filter(z => z !== q && z.act), ...W.ents.filter(e => !e.hero && !e.fol && e.talk && !e.wander)]) if (Math.hypot(z.x - q.x, z.y - q.y) < 30) err.push(`${dove}: troppo vicino a ${z.id || z.k || z.look}`); };
    // Ogni libro al suo posto
    nuova('villaggioVisto', 'portoVisto', 'saya', 'amalia'); auto.pick = (q, l) => l.length - 1;
    for (const b of LIBRI) { if (LIBRI.filter(z => z.id === b.id).length > 1) err.push('doppio ' + b.id); if (!b.perso) continue; const e = MAPS[b.map].exits[0]; entra(b.map, e.x + 1, e.y - 1.6); const q = W.stage.prop('libro_' + b.id); if (!q) { err.push('manca ' + b.id); continue; } vicino(q, b.id); await W.run(q.act.run); await W.run(q.act.run); }
    if (letti().length !== 4 || S.items.segnalibro) err.push(`letti ${letti().length}, segnalibro ${S.items.segnalibro}`);
    // Lo scaffale della Rocca, in vari momenti: libero, raggiungibile, con i libri rimasti indietro
    for (const [f, n] of [[['cap2'], 1], [['sera', 'cap2'], 2], [['sera', 'cap2', 'consiglio1', 'ritorno', 'runa', 'goran'], 2], [['sera', 'fine', 'cap2', 'consiglio1', 'ritorno', 'evasione', 'fine2', 'cap3', 'dragan', 'volo', 'milo', 'fine3'], 2], [['sera', 'cap2', 'cap3', 'fine3', 'cap4', 'vera', 'cento', 'fine4'], 5]]) {
      nuova('villaggioVisto', ...f); entra('rocca', 21, 20); const q = W.stage.prop('scaffaleR'); if (!q) { err.push('niente scaffale con ' + f); continue; } vicino(q, 'scaffale con ' + f.at(-1)); let giro = 0; const l0 = auto.log; auto.log = (n, t) => { if (/momi|delfina|ottokar/i.test(n)) err.push('allo scaffale parla ' + n); l0(n, t); }; auto.pick = (t, l) => { if (l.length - 1 !== n) err.push(`scaffale: ${l.length - 1} libri con ${f.at(-1)}`); return giro++; }; await W.run(q.act.run); if (letti().length !== n) err.push(`letti ${letti().length} di ${n}`); auto.log = l0; if (!!S.items.segnalibro !== (n === 5)) err.push('segnalibro con ' + n);
      if (n === 5) { giro = 0; await W.run(q.act.run); if (S.items.segnalibro !== 1) err.push('segnalibro doppio'); S.x = 20; S.y = 20; st.save('auto'); if (st.peek('auto').libri?.length !== 5) err.push('libri non salvati'); }
    }
    nuova('cap2'); S.storia = 'zaira'; entra('rocca', 21, 20); if (W.stage.prop('scaffaleR')) err.push('scaffale in una storia a parte'); nuova(); if (S.libri?.length) err.push('libri rimasti da un\'altra partita'); for (const b of LIBRI) titoli.push(b.t); res.push(`${LIBRI.length} libri, ${LIBRI.reduce((a, b) => a + b.pag.reduce((c, q) => c + q[0].split(/\s+/).length, 0), 0)} parole`);
    return { err, res };
  }).catch(e => ({ err: [e.stack], res: [] })); out.res.forEach(r => console.log(r)); out.err.forEach(ko);
  // Il lettore vero, sui due schermi: ogni pagina sta nello schermo e i disegni si vedono
  await Promise.all([[p, 412, 860], [o, 860, 412]].map(async ([p, w, h]) => {
    const N = await p.evaluate(async () => { window.G.auto.on = false; window.L = (await import('/src/data/libri.js')).LIBRI; window.sf = (await import('/src/libro.js')).sfoglia; return L.length; });
    for (let k = 0; k < N; k++) {
      await p.evaluate(k => { window.fatto = 0; window.sf(window.L[k]).then(() => { window.fatto = 1; }); }, k); const pagine = await p.evaluate(k => window.L[k].pag.length, k);
      for (let i = 0; i <= pagine; i++) {
        await p.waitForTimeout(380); if (dir) await p.screenshot({ path: `${dir}/li_${w}_${k}${i}.png` });
        const e = await p.evaluate(() => { const q = document.querySelector('#libro .pag'), g = document.querySelector('#libro .giro').getBoundingClientRect(), s = q.querySelector('svg').getBoundingClientRect(), B = q.getBoundingClientRect(), n = [...q.querySelectorAll('svg *')].filter(z => /NaN|undefined/.test(z.outerHTML)).length; return { fuori: B.top < 0 || B.right > innerWidth || g.bottom > innerHeight || g.right > innerWidth, taglio: q.scrollHeight - q.clientHeight, s: s.width, n, stretti: [...document.querySelectorAll('#libro button')].some(z => z.getBoundingClientRect().height < 44) }; });
        if (e.fuori || e.taglio > 2 || e.s < 200 || e.n || e.stretti) ko(`${w}x${h} libro ${k} pagina ${i}: ${JSON.stringify(e)}`);
        if (i < pagine) { if (k === 0) await p.click('#libro [aria-label="Pagina seguente"]'); else if (k === 1) await p.keyboard.press('ArrowRight'); else await p.mouse.click(w * .7, h * .4); }
      }
      if (k === 0) { if (!await p.isDisabled('#libro [aria-label="Pagina seguente"]')) ko('oltre l\'ultima pagina'); await p.click('#libro [aria-label="Pagina precedente"]'); if (!/3 di 4/.test(await p.textContent('#libro .giro'))) ko('non torna indietro'); await p.mouse.move(w * .7, h * .4); await p.mouse.down(); await p.mouse.move(w * .3, h * .4, { steps: 3 }); await p.mouse.up(); if (!/4 di 4/.test(await p.textContent('#libro .giro'))) ko('il dito non sfoglia'); }
      if (k === 1) await p.keyboard.press('Escape'); else await p.click('#libro .btn:last-child'); await p.waitForTimeout(30); if (!await p.evaluate(() => window.fatto && !document.querySelector('#libro'))) ko('non si chiude ' + k);
    }
    // Dal Diario
    await p.evaluate(async () => { const { S, ui, g } = window.G, st = await import('/src/state.js'), { diario } = await import('/src/diario.js'); st.newGame(); st.addMember('aren', 5); S.flags.missione = S.flags.villaggioVisto = true; S.libri = ['ponti', 'lupo']; const d = document.createElement('div'); d.id = 'menu'; d.innerHTML = '<nav></nav><main></main>'; ui.root.append(d); diario(d.querySelector('main'), g); [...d.querySelectorAll('.schede button')].find(q => /Lettere/.test(q.textContent)).click(); });
    if (dir) await p.screenshot({ path: `${dir}/li_${w}_diario.png` }); if (await p.locator('.voci .libro').count() !== 2) ko('libri nel Diario'); await p.locator('.voci .libro').nth(1).click(); if (!/lupo/.test(await p.textContent('#libro h3'))) ko('il Diario apre un altro libro'); await p.waitForTimeout(450); await p.click('#libro .btn:last-child'); if (await p.locator('#libro').count()) ko('lettore rimasto aperto'); if (!await p.locator('#menu .schede').count()) ko('il Diario si è chiuso');
  }));
  console.log(bad ? bad + ' errori' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERRORE', e); process.exit(1); });
