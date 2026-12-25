// Prova dei suoni: ogni nome usato nelle scene esiste, ogni luogo sa che rumori fa, e il fondo si accende e si spegne da solo.
// Uso, con un server locale sulla porta 8123: node test/suoni.cjs [elenco]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] }), p = await b.newPage({ viewport: { width: 300, height: 480 } }), err = [];
  p.on('pageerror', e => err.push(e.message)); p.on('console', m => { if (m.type() === 'error') err.push(m.text().slice(0, 200)); });
  const src = path.join(__dirname, '../src'), nomi = new Set(), audio = fs.readFileSync(src + '/audio.js', 'utf8') + fs.readFileSync(src + '/suoni.js', 'utf8');
  for (const d of [src, src + '/data']) for (const f of fs.readdirSync(d)) if (f.endsWith('.js')) for (const m of fs.readFileSync(d + '/' + f, 'utf8').matchAll(/(?:sfx\('|@[^\n`]*?\bsfx )([a-z]+)/g)) nomi.add(m[1]);
  for (const n of nomi) if (!new RegExp('[ {]' + n + ': (\\(\\) =>|\\(t, B\\) =>)').test(audio)) err.push('suono che non esiste: ' + n);
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { g } = window.G, st = await import('/src/state.js'), { MAPS } = await import('/src/data/maps.js'), { ascolta, ambiente, accesi, suolo } = await import('/src/suoni.js'), { Audio } = await import('/src/audio.js'), L = {}, no = [];
    st.newGame(); g.mode = 'world'; const W = g.world; W.lock = 0; for (const m in MAPS) { const s = MAPS[m].save || [MAPS[m].build().rows[0].length / 2, MAPS[m].build().rows.length / 2]; W.enter(m, s[0], s[1], 'down', true); const V = ascolta(W); for (const k in V) if (!(V[k] >= 0 && V[k] <= 1)) no.push(m + ' ' + k + ' ' + V[k]); L[m] = Object.entries(V).filter(v => v[1] > .02).map(([k, v]) => k + ' ' + v.toFixed(2)).join(', '); }
    for (const [m, x, y, a] of [['ponteluce', 27, 18, 'legno'], ['ponteluce', 14, 18, 'pietra'], ['brina', 23, 33, 'neve'], ['locanda', 8, 7, 'legno']]) { W.enter(m, x, y, 'down', true); if (suolo(W.stage, W.hero.x, W.hero.y) !== a) no.push(`passi su ${suolo(W.stage, W.hero.x, W.hero.y)} invece che su ${a}: ${m}`); } Audio.init(); await Audio.ctx.resume(); const passa = async (w, n) => { for (let i = 0; i < n; i++) { ambiente(w, 1, .5); await new Promise(q => setTimeout(q, 480)); } }; W.enter('ponteluce', 24, 18, 'down', true); await passa(W, 2); if (!accesi().includes('acqua')) no.push('sul ponte non si sente il fiume: ' + accesi()); await passa(null, 15); if (accesi().length) no.push('il fondo non si spegne: ' + accesi()); return { L, no };
  });
  if (process.argv[2]) for (const m in r.L) console.log(m.padEnd(14), r.L[m]); err.push(...r.no); console.log(nomi.size, 'suoni,', Object.keys(r.L).length, 'luoghi'); console.log(err.length ? 'PROBLEMI:\n' + err.join('\n') : 'Tutto a posto'); await b.close(); process.exit(err.length ? 1 : 0);
})();
