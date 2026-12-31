// Prova della bacheca della Rocca: tutti i fili dall'inizio alla fine, con ogni riga possibile; chi non c'è non scrive; un passo solo per visita; ci si arriva a piedi; schermo e riapertura.
// Uso: python3 -m http.server 8123 & node test/bacheca.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 360, height: 640 } }); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { g, S, auto, T } = window.G, W = g.world, st = await import('/src/state.js'), { mira } = await import('/test/mira.js'), { LOOKS } = await import('/src/data/looks.js'), Q = await import('/src/data/bacheca.js'), err = [], CAP = ['cap2', 'cap3', 'cap4', 'cap5']; let righe = 0; auto.on = true;
    const TUTTI = [...new Set(Q.FILI.flatMap(f => f.passi.flatMap(q => q.chi)))]; const visita = () => W.enter('rocca', 21, 18, 'up', true);
    for (const scelta of [0, 1]) {
      st.newGame(); g.mode = 'world'; for (const k of ['aren', 'nives']) st.addMember(k, 10); auto.bacheca = (f, L) => { if (L.length < 2 || new Set(L).size !== L.length) err.push('righe ' + f.id); return scelta; };
      visita(); if (W.stage.prop('sugheroB')) err.push('la bacheca c\'è prima del capitolo 2'); S.flags.cap2 = 1; visita(); if (Q.nuoviB().length) err.push('scrive chi non c\'è'); for (const k of TUTTI) st.addMember(k, 10);
      for (const c of CAP) { S.flags[c] = 1; for (let v = 0; v < 3; v++) { visita(); const o = W.stage.prop('sugheroB'); if (!o?.act) { err.push('manca la bacheca'); break; } if (!mira(W, o)) err.push('Azione non prende la bacheca'); const prima = Q.FILI.map(Q.letti); await W.run(o.act.run); Q.FILI.forEach((f, i) => { if (Q.letti(f) - prima[i] > 1) err.push('due passi insieme ' + f.id); }); if (o.segno) err.push('segno dopo aver letto'); } }
      for (const f of Q.FILI) { if (Q.letti(f) !== f.passi.length) err.push(`${f.id}: ${Q.letti(f)} passi`); for (const [k, t] of Q.pagina(f)) { righe++; if (k && k !== 'teo' && !LOOKS[k]) err.push('firma ' + k); if (!t || /undefined|—/.test(t)) err.push('testo ' + t); } if (f.passi.at(-1).scrivi) err.push('ultimo passo con risposta ' + f.id); }
      for (const f of Q.FILI) for (const q of f.passi) for (const [k] of q.txt(scelta)) if (k && !q.chi.includes(k) && !['teo', 'latta', 'brando'].includes(k)) err.push(`${f.id}: firma ${k} senza controllo`);
    }
    // Fuori dalla storia principale non c'è
    S.storia = 'zaira'; if (Q.nuoviB().length) err.push('biglietti in un\'altra storia'); S.storia = undefined;
    // Schermo vero: si apre un filo, si risponde, si torna indietro
    st.newGame(); for (const k of ['aren', ...TUTTI]) st.addMember(k, 10); S.flags.cap2 = 1; S.flags.bachecaV = 1; auto.on = false; const { bacheca } = await import('/src/bacheca.js'); let chiuso = 0; bacheca().then(() => { chiuso = 1; }); const $ = s => [...document.querySelectorAll('#bacheca ' + s)], att = ms => new Promise(q => setTimeout(q, ms));
    if (!$('.filo:not(.comm) em').length) err.push('nessun filo nuovo a schermo'); $('.filo:not(.comm)')[0].click(); if (!$('.riga').length) err.push('nessuna riga da aggiungere'); $('.riga')[0].click(); if (!$('.f.mio').length || $('.riga').length) err.push('la riga non resta'); const m = document.querySelector('#bacheca'); if (m.scrollWidth > m.clientWidth + 1) err.push('esce di lato'); $('.btn.k')[0].click(); $('.btn.k')[0].click(); await att(60); if (!chiuso) err.push('non si chiude');
    window.riapri = () => { bacheca(); $('.filo:not(.comm)')[1].click(); }; return { righe, err };
  }).catch(e => ({ err: [e.stack] }));
  if (process.argv[2]) { await p.evaluate(() => window.riapri()); await p.waitForTimeout(700); await p.screenshot({ path: process.argv[2] + '/bacheca.png' }); }
  console.log(`${r.righe} biglietti letti`); console.log(r.err.length ? 'PROBLEMI\n' + r.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || r.err.length ? 1 : 0);
})();
