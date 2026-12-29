// Prova degli scontri già vinti (src/vinti.js): si possono saltare solo rigiocando una storia finita, con la stessa esperienza e le stesse corone; mai quelli il cui esito conta.
// Uso: python3 -m http.server 8123 & node test/vinti.cjs [cartella per le schermate]
const { chromium } = require('playwright'), dir = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), E = [], ok = (v, t) => { console.log((v ? 'ok  ' : 'NO  ') + t); if (!v) E.push(t); }; p.on('pageerror', e => E.push(e.stack));
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 90000 }); await p.waitForSelector('#carica', { state: 'detached' });
  const R = await p.evaluate(async () => {
    const { g, S, auto, ui } = window.G, W = g.world, V = await import('/src/vinti.js'), st = await import('/src/data/storie.js'), { FIGHTS } = await import('/src/data/chars.js'), { newGame, addMember } = await import('/src/state.js'), R = [], v = (c, t) => R.push([!!c, t]); auto.on = true;
    const s = st.storia('legno'), parti = id => { newGame(); if (id) S.storia = id; S.eroe = s.eroe; for (const k of ['bertaVq', 'aren', 'nives']) addMember(k, 40); S.party = ['bertaVq', 'aren', 'nives']; S.gold = 0; g.mode = 'world'; W.lock = 0; W.enter('forte', 8, 9, 'down', true); W.lock = 0; };
    const uno = Object.keys(FIGHTS).find(k => /Vq/.test(k) && !FIGHTS[k].meta && !FIGHTS[k].foes.some(f => f.boss)), xp = () => S.party.map(k => S.roster[k].lv + ':' + S.roster[k].xp).join();
    let chiesto = 0, giocato = 0, bv = null; Object.defineProperty(g, 'battleV', { configurable: true, get: () => bv, set: q => { bv = q; if (q) giocato = 1; } }); auto.pick = q => { if (/già vinto/.test(q)) chiesto++; return 1; }; const vero = async o => { giocato = 0; const r = await g.battle(uno, { story: 1, ...o }); return [r, giocato]; };
    parti('legno'); auto.vinti = 1; let q = await vero(); const x1 = xp(), g1 = JSON.parse(localStorage['suikofantasy.legno.vinti'])[uno]; v(q[0] === 'win' && !chiesto && g1?.length === 3, 'la prima volta si combatte, e si ricorda: ' + g1);
    parti('legno'); q = await vero(); v(!chiesto && q[1], 'finché la storia non è finita si combatte sempre'); st.chiudi('legno', 0);
    parti('legno'); q = await vero(); v(chiesto === 1 && !q[1] && q[0] === 'win', 'a storia finita si può andare avanti'); v(xp() === x1 && S.gold === g1[1], `stessa esperienza e stesse corone: ${xp()} ${S.gold}`);
    auto.pick = q => { if (/già vinto/.test(q)) chiesto++; return 0; }; parti('legno'); q = await vero(); v(chiesto === 2 && q[1], 'o combattere di nuovo'); parti('legno'); q = await vero({ noretry: 1 }); v(chiesto === 2 && q[1], 'uno scontro che si può perdere resta da giocare'); v(Object.keys(FIGHTS).filter(k => V.conta(k)).length > 0 && Object.keys(FIGHTS).every(k => V.conta(k) === (FIGHTS[k].meta?.k === 'applauso')), 'e anche quello che dipende dagli applausi');
    parti(); q = await vero(); v(chiesto === 2 && !Object.keys(localStorage).some(k => /vinti/.test(k) && !/legno/.test(k)), 'nella storia principale non cambia niente'); auto.vinti = 0; return R;
  });
  for (const [v, t] of R) ok(v, t);
  await p.evaluate(async () => { const { g, S, auto } = window.G; auto.on = false; S.storia = 'legno'; const id = Object.keys(JSON.parse(localStorage['suikofantasy.legno.vinti']))[0]; window.esito = null; g.battle(id, { story: 1 }).then(r => { window.esito = r; }); }); await p.waitForSelector('#scelte:not(.attesa) button'); if (dir) await p.screenshot({ path: dir + '/vinti.png' });
  await p.evaluate(() => { const { g } = window.G; g.fade = async v => { g.r.post.fade[3] = v; }; }); await p.locator('#scelte button', { hasText: 'Vai avanti' }).click(); await p.waitForFunction("window.esito === 'win'", null, { timeout: 5000 }).then(() => ok(true, 'dal pulsante si va avanti'), () => ok(false, 'il pulsante non va avanti'));
  await b.close(); console.log(E.length ? 'PROBLEMI\n' + E.join('\n') : 'Nessun problema'); process.exit(E.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
