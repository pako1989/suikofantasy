// Prova dei segnalibri (src/tappe.js): si mettono da soli, contano solo le scelte che lasciano un segno, compaiono a storia finita, e ripartendo si ritrova la partita di allora senza toccare i salvataggi.
// Per riaprire tutti quelli di una storia vera: tools/tappe.cjs. Uso: python3 -m http.server 8123 & node test/tappe.cjs [cartella per le schermate]
const { chromium } = require('playwright'), dir = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), E = [];
  await Promise.all([[412, 860], [360, 640], [860, 390]].map(async ([w, h]) => {
    const x = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dir ? 2 : 1 }), p = await x.newPage(), ok = (v, t) => { console.log(`${v ? 'ok  ' : 'NO  '}${w} ${t}`); if (!v) E.push(`${w} ${t}`); }; p.on('pageerror', e => E.push(e.stack)); p.on('console', m => { if (m.type() === 'error') E.push(m.text()); });
    await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 90000 });
    const r = await p.evaluate(async () => {
      const { g, S, auto, ui, STORY, MAPS } = window.G, W = g.world, T = await import('/src/tappe.js'), { newGame, addMember, save, peek } = await import('/src/state.js'), st = await import('/src/data/storie.js'), R = [], v = (c, t) => R.push([!!c, t]); auto.on = true; g.mode = 'world';
      // Quello che cambia si scrive, e rimettendolo si torna esattamente uguali
      const A = { a: 1, f: { x: 1, y: { z: [1, 2] } }, via: 3 }, B = { a: 2, f: { y: { z: [1] }, n: null }, piu: 'sì' }; v(JSON.stringify(T.rimetti(A, T.cambia(A, B)), Object.keys(B).sort()) === JSON.stringify(B, Object.keys(B).sort()), 'le differenze si rimettono'); v(JSON.stringify(T.cambia(A, A)) === '{}', 'niente differenze, niente da scrivere');
      { const L = Object.keys(T.UNITA).filter(id => !st.storia(id)); v(!L.length, 'le storie divise in parti esistono ' + L); }
      const s = st.storia('bugie'), inizia = async () => { newGame(); S.storia = 'bugie'; S.eroe = s.eroe; T.comincia(); addMember(s.eroe, 20); S.party = [s.eroe]; S.obj = 'Primo giorno'; W.lock = 0; W.enter('pietraSl', 12, 12, 'down', true); W.lock = 0; await W.run(async () => {}); };
      const scena = f => W.run(async () => { await f(); }), scegli = (q, i) => { auto.pick = () => i; return ui.choose(q, ['Uno', 'Due']); };
      const plus = () => JSON.parse(localStorage['suikofantasy.bugie.tappe+'] || '{"L":[]}').L; await inizia(); const una = S.partita; save('p1');
      v(plus().length === 1 && plus()[0].n === 'Giorno 1', 'il primo giorno ha il suo'); await scena(() => scegli('Chiacchiera?', 0)); v(plus().length === 1 && !plus()[0].q, 'una scelta senza conseguenze non conta');
      await scena(async () => { S.flags.prova1 = await scegli('Scelta vera?', 1); }); v(plus().length === 2 && plus()[1].q[0].join() === 'Scelta vera?,Due', 'una scelta che conta ha il suo');
      await scena(async () => { S.flags.giornoSl = 1; S.gold = 77; S.obj = 'Secondo giorno'; }); await scena(async () => { S.flags.prova2 = await scegli('Il secondo?', 0); });
      v(plus().map(q => q.n + (q.q ? '!' : '')).join() === 'Giorno 1,Giorno 1!,Giorno 2!', 'giorni e scelte in ordine: ' + plus().map(q => q.n)); v(!T.tappe('bugie').length, 'prima della fine non si vedono');
      await scena(async () => { await scegli('Ultima?', 1); S.flags.finita = 1; S.obj = ''; S.time += 900; st.chiudi('bugie', 1); save(); }); const L = T.tappe('bugie'); v(L.length === 4 && L[3].q[0][0] === 'Ultima?' && !localStorage['suikofantasy.bugie.tappe+'], 'finita la storia si possono usare, ultima scelta compresa');
      const p1 = localStorage['suikofantasy.bugie.p1']; T.riparti('bugie', 2); const d = peek('bugie.auto'); v(d.gold === 77 && d.flags.giornoSl === 1 && d.flags.prova1 === 1 && !('prova2' in d.flags) && !d.flags.finita && d.tappe === 3 && d.partita === una, 'la partita è quella di allora'); v(localStorage['suikofantasy.bugie.p1'] === p1 && peek('bugie.prima')?.flags.finita, 'i salvataggi restano, e quella finita passa in «Partita precedente»');
      // Da lì, un altro finale: i segnalibri di prima restano, quelli dopo sono quelli nuovi
      for (const k in S) delete S[k]; Object.assign(S, d); W.lock = 0; W.enter('pietraSl', 12, 12, 'down'); for (let i = 0; W.lock && i < 200; i++) await new Promise(r => setTimeout(r, 50)); await scena(async () => { S.flags.prova2 = await scegli('Il secondo, di nuovo?', 1); }); await scena(async () => { S.flags.finita = 1; st.chiudi('bugie', 2); }); const M = T.tappe('bugie');
      v(M.length === 4 && M[2].o === L[2].o && M[3].q[0][0] === 'Il secondo, di nuovo?', 'ripartendo, la strada nuova prende il posto della vecchia da lì in poi: ' + M.length + ' ' + JSON.stringify(M.map(q => q.q)));
      // Una partita cominciata prima di questa versione non ne sostituisce una intera; una partita nuova lasciata a metà non cancella niente
      await inizia(); await scena(async () => { S.flags.a = 1; }); v(T.tappe('bugie').length === 4, 'una partita nuova non cancella i segnalibri finché non finisce'); newGame(); S.storia = 'bugie'; S.eroe = s.eroe; addMember(s.eroe, 20); S.party = [s.eroe]; S.obj = 'x'; W.lock = 0; W.enter('pietraSl', 12, 12, 'down', true); W.lock = 0; await scena(async () => {}); await scena(async () => { S.flags.finita = 1; st.chiudi('bugie', 0); }); v(T.tappe('bugie').length === 4, 'un giro a metà non ne sostituisce uno intero');
      // La storia principale, le passeggiate e i ricordi non ne mettono
      newGame(); addMember('aren', 1); S.party = ['aren']; S.obj = 'x'; W.lock = 0; W.enter('forte', 8, 9, 'down', true); W.lock = 0; await scena(async () => {}); v(!Object.keys(localStorage).some(k => /tappe/.test(k) && !/bugie/.test(k)), 'niente segnalibri nella storia principale'); S.storia = 'giro'; const f = await import('/src/data/finali.js'); f.scrivi({ ...f.visti(), f: { venti: 1 } }); return R;
    });
    for (const [v, t] of r) ok(v, t);
    // Dal titolo, come chi gioca
    await p.goto('about:blank'); await p.goto('http://localhost:8123/'); await p.waitForSelector('#titolo', { timeout: 90000 }); await p.waitForSelector('#carica', { state: 'detached' }); await p.locator('#titolo .m button', { hasText: 'Altre storie' }).click(); ok(await p.locator('#menu button', { hasText: 'Riparti da' }).count() === 1, 'il pulsante c\'è solo per la storia finita');
    const nome = await p.evaluate(async () => { await import('/src/tappe.js'); return (await import('/src/data/storie.js')).storia('bugie').nome; }); await p.locator('#menu button', { hasText: 'Riparti da' }).click(); await p.waitForTimeout(400); const testo = await p.locator('#menu main').innerText(); ok(testo.includes(nome) && /Giorno 1/i.test(testo) && /Avevi scelto: Due/.test(testo), 'l\'elenco dice dove si riparte'); if (dir) await p.screenshot({ path: `${dir}/tappe-${w}.png` });
    ok(await p.evaluate(() => { const m = document.querySelector('#menu main'); return m.scrollWidth <= m.clientWidth + 1 && [...m.querySelectorAll('.btn')].every(q => q.getBoundingClientRect().height >= 40); }), 'niente fuori dallo schermo, pulsanti comodi');
    await p.locator('#menu .tappa', { hasText: 'Scelta vera?' }).locator('button').click(); await p.waitForFunction(async () => { const { S } = await import('/src/state.js'); return S.storia === 'bugie' && S.map === 'pietraSl' && S.tappe === 2 && !('prova1' in S.flags); }, null, { timeout: 60000 }).then(() => ok(true, 'si riparte da lì'), () => ok(false, 'non riparte'));
  }));
  await b.close(); console.log(E.length ? 'PROBLEMI\n' + E.join('\n') : 'Nessun problema'); process.exit(E.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
