// Prova del menu «Altre storie» e dell'opzione dei ritratti.
// Uso: python3 -m http.server 8123 & node test/altre.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async () => {
    const { STORIE } = await import('/src/data/storie.js'), { CHARS } = await import('/src/data/chars.js'), { MAPS, STORY } = window.G, { altreStorie } = await import('/src/salvataggi.js'), err = [], m = document.createElement('div'); altreStorie(m, {}); const N = [...m.querySelectorAll('h3')].map(e => e.textContent);
    if (N[0] !== 'Il colpo di Zaira') err.push('prima storia ' + N[0]); if (N.length !== STORIE.length || new Set(N).size !== N.length) err.push('storie nel menu ' + N.length); for (const s of STORIE) { if (typeof STORY[s.id] !== 'function') err.push('senza avvio ' + s.id); if (!CHARS[s.eroe]) err.push('eroe ' + s.eroe); } if (MAPS.forte.name !== 'Forte Falco') err.push('nome del forte');
    return { res: N, err };
  }).catch(e => ({ res: [], err: [e.message] }));
  // Ritratti: anime per chi comincia e, una volta sola, per chi aveva già opzioni salvate; poi vale la scelta fatta
  const R = async o => { await p.evaluate(v => { for (const k of Object.keys(localStorage)) if (/opzioni/.test(k)) localStorage.removeItem(k); if (v) localStorage.setItem('suikofantasy.opzioni', v); }, o && JSON.stringify(o)); await p.reload(); await p.waitForFunction('window.ok'); return p.evaluate(async () => (await import('/src/state.js')).opts.ritratti); };
  for (const [n, o, v] of [['nuovo', null, 1], ['vecchie opzioni', { ritratti: 0, mus: .5 }, 1], ['classici scelti', { ritratti: 0, anime: 1 }, 0]]) { const r = await R(o); if (r !== v) out.err.push(`ritratti, ${n}: ${r}`); }
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
