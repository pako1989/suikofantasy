// Partite salvate davvero con versioni vecchie (0.22.27, 0.45.1, 0.100.0): si riaprono, non restano chiuse, menu e numeri sono a posto. E la scheda «Da quando hai salvato».
// Le partite sono in test/vecchie/partite.jsonl, una per riga: { gv: versione, d: il salvataggio com'era }. Non vanno mai ritoccate: servono così come sono.
// Uso, con un server locale sulla porta 8123: node test/vecchie.cjs [cartella per le foto]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), foto = process.argv[2];
(async () => {
  const V = fs.readFileSync(path.join(__dirname, 'vecchie/partite.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)), err = new Set(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); let i = 0;
  const apri = async (w = 412, h = 860) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => err.add(`${p.qui || ''}: ${e.message}`)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); return p; };
  await Promise.all([0, 1].map(async () => {
    const p = await apri(); while (i < V.length) {
      const { gv, d } = V[i++], qui = p.qui = [gv, d.storia || 'princ', d.map, d.obj].join(' | ');
      const R = await p.evaluate(async d => {
        const { g, S, auto, MAPS, STORY } = window.G, W = g.world, st = await import('/src/state.js'), { riporta } = await import('/src/ripresa.js'), M = await import('/src/menu.js'), { ITEMS } = await import('/src/data/chars.js'), { VERSION } = await import('/src/version.js'), R = [], z = ms => new Promise(r => setTimeout(r, ms)), calma = async () => { for (let k = 0; W.lock > 0 && k < 600; k++) await z(50); return W.lock > 0; };
        auto.on = true; auto.err = e => R.push(String(e?.message || e)); const k = st.chiave('auto', d.storia); st.copia(d, k); if (!st.riprendi(k)) return ['non si carica']; if (S.gv !== VERSION) R.push('versione non aggiornata'); if (/in arrivo/.test(S.obj)) R.push('obiettivo di una volta: ' + S.obj);
        W.lock = 0; g.mode = 'world'; W.enter(S.map, S.x, S.y, S.dir); if (await calma()) return [...R, 'la scena non finisce']; const come = riporta(W); if (await calma()) return [...R, 'la ripresa non finisce'];
        const D = MAPS[W.map], via = (D.exits || []).length + (D.doors || []).length + (STORY.zones[W.map] || []).filter(q => !q.if || q.if()).length; if (come !== 'fine' && !via && !W.ents.some(e => e.foe || e.talk && !e.hidden) && !W.stage.props.some(q => q.act)) R.push('niente da fare e nessuna uscita'); if (come === 'fine' && S.obj) R.push('data per finita con un obiettivo aperto');
        const h = W.hero; if (come !== 'fine' && ![[0, 0], [8, 0], [-8, 0], [0, 8], [0, -8]].some(([a, c]) => W.free(h.x + a, h.y + c, h))) R.push('chi si guida non può muoversi');
        for (const q in S.roster) { const s = st.stats(q), m = S.roster[q]; for (const n in s) if (typeof s[n] === 'number' && !Number.isFinite(s[n])) R.push(`${n} di ${q}`); for (const a of ['arm', 'acc']) if (m[a] && !ITEMS[m[a]]) R.push('oggetto che non esiste più: ' + m[a]); } for (const q in S.items) if (!ITEMS[q]) R.push('oggetto che non esiste più: ' + q);
        W.lock = 0; M.openMenu(g); await z(20); const B = () => [...document.querySelectorAll('#menu nav button:not(.x)')], n = B().length; if (n < 5) R.push('menu incompleto'); for (let j = 0; j < n; j++) { const t = B()[j].textContent; B()[j].click(); await z(15); const q = document.querySelector('#menu').textContent.match(/.{0,30}(undefined|NaN|\[object).{0,30}/); if (q) R.push(`${t}: ${q[0]}`); } M.chiudiMenu(); await z(20); return R;
      }, d).catch(e => ['fermata: ' + e.message.slice(0, 160)]); for (const r of R) err.add(`${qui}: ${r}`);
    } await p.close();
  }));
  // La scheda delle cose nuove: tutte per chi non ha versione, solo quelle dopo per chi ce l'ha, nessuna nelle storie a parte e a chi è in pari
  const cap = n => V.find(v => !v.d.storia && !!v.d.flags.cap2 === n > 1).d;
  for (const [w, h] of [[360, 640], [412, 860], [860, 390]]) {
    const p = await apri(w, h), no = (v, t) => { if (!v) err.add(`${w}x${h}: ${t}`); }; await p.waitForFunction(() => !document.querySelector('#carica'), null, { timeout: 60000 }).catch(() => {}); const mostra = (d, gv) => p.evaluate(async ([d, gv]) => { const st = await import('/src/state.js'), m = await import('/src/ripasso.js'); st.copia(d, d.storia ? d.storia + '.auto' : 'auto'); st.load(d.storia ? d.storia + '.auto' : 'auto'); window.G.auto.ripasso = 1; window.agg = null; m.aggiunte(gv).then(v => { window.agg = v; }); await new Promise(r => setTimeout(r, 350)); return [...document.querySelectorAll('#ripasso .ob b')].map(e => e.textContent); }, [d, gv]);
    const dentro = () => p.evaluate(() => [...document.querySelectorAll('#ripasso > div, #ripasso .btn')].every(e => { const r = e.getBoundingClientRect(); return r.width && r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }));
    const A = await mostra(cap(2)); no(A.length === 5 && A.includes('La Rocca si costruisce'), 'cose nuove del capitolo 2: ' + A); no(await dentro(), 'scheda fuori dallo schermo'); if (foto) await p.screenshot({ path: `${foto}/aggiunte-${w}.png` }); await p.click('#ripasso .btn'); no(await p.evaluate(() => window.agg === true && !document.querySelector('#ripasso')), 'la scheda non si chiude');
    const B = await mostra(cap(1)); no(B.length > 1 && !B.includes('La Rocca si costruisce') && !B.includes('Commissioni'), 'cose nuove del capitolo 1: ' + B); await p.keyboard.press('Enter'); await p.waitForTimeout(60); const C = await mostra(cap(2), '0.179.0'); no(C.join() === 'Che cosa c\'è adesso,Accessori', 'dopo la 0.179.0: ' + C); await p.click('#ripasso .btn'); no(!(await mostra(cap(2), '0.999.0')).length, 'scheda a chi è in pari'); no(!(await mostra(V.find(v => v.d.storia).d)).length, 'scheda in una storia a parte'); await p.close();
  }
  console.log(V.length, 'partite vecchie riaperte'); console.log(err.size ? 'PROBLEMI:\n' + [...err].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.size ? 1 : 0);
})();
