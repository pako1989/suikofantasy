// Prova della visuale vicina negli scontri: pulsante, caselle più grandi, trascinamento, tocco sulla casella giusta, in 3D e in 2D.
// Uso: python3 -m http.server 8123 & node test/visuale.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), err = [];
  const giro = async g3 => {
    const no = t => err.push(`${g3 ? '3D' : '2D'}: ${t}`), p = await b.newPage({ viewport: { width: 412, height: 860 }, hasTouch: true, isMobile: true }); p.on('pageerror', e => no(e.message)); const w = ms => p.waitForTimeout(ms);
    // In prova il mondo non si disegna: qui il ciclo di gioco serve
    await p.route('**/src/main.js*', async r => { const q = await r.fetch(), t = await q.text(), n = t.replace("if (location.hash !== '#prova') { title(); requestAnimationFrame", "{ if (location.hash !== '#prova') title(); requestAnimationFrame"); if (n === t) no('ciclo di gioco non trovato in main.js'); await r.fulfill({ response: q, body: n }); });
    await p.addInitScript(g3 => localStorage.setItem('suikofantasy.opzioni', JSON.stringify({ g3, q: 1 })), g3); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
    await p.evaluate(async () => { const { g, S } = window.G, st = await import('/src/state.js'); st.newGame(); S.diff = 0; for (const k of ['aren', 'nives', 'brando', 'zaira']) st.addMember(k, 9); st.healAll(); S.flags.nota_intenti = S.flags.nota_auto = 1; g.mode = 'world'; g.world.enter('ponteluce', 22, 18, 'down', true); g.battle('agguato', { story: 1 }); });
    await p.click('#cmd button:has-text("Comincia")', { timeout: 60000 }); await p.waitForFunction(() => { const B = window.G.g.battleV; return B?.cur && !B.cur.side && B.onTap; }, null, { timeout: 60000 }); await w(1000);
    const st = () => p.evaluate(() => { const B = window.G.g.battleV, r = window.G.g.r, X = u => r.toScreen(u.v.x, u.v.y)[0]; return { casella: r.toScreen(B.cur.v.x + 24, B.cur.v.y)[0] - X(B.cur), io: X(B.cur), foe: Math.max(...B.core.alive(1).map(X)) }; });
    const trascina = async (a, z) => { await p.mouse.move(a, 420); await p.mouse.down(); for (let i = 1; i <= 10; i++) await p.mouse.move(a + (z - a) * i / 10, 420); await p.mouse.up(); await w(1200); };
    const a = await st(); await p.tap('#vista'); await w(1500); const v = await st(); if (v.casella < a.casella * 1.3) no(`caselle ${a.casella} -> ${v.casella}`); if (v.io < 10 || v.io > 402) no('chi agisce è fuori dallo schermo');
    await trascina(380, 30); const t = await st(); if (t.foe > 402) no(`trascinando non si vedono i nemici in fondo (${Math.round(t.foe)})`); await trascina(30, 380); const r = await st(); if (Math.abs(r.io - v.io) > 12) no(`la visuale non torna indietro (${Math.round(v.io)} -> ${Math.round(r.io)})`);
    const c = await p.evaluate(() => { const B = window.G.g.battleV, r = window.G.g.r, u = B.cur; return B.cells.filter(q => (q.x !== u.x || q.y !== u.y) && q.c[2] === 1).map(q => ({ x: q.x, y: q.y, s: r.toScreen(u.v.x + (q.x - u.x) * 24, u.v.y + (q.y - u.y) * 24) })).find(k => k.s[0] > 40 && k.s[0] < 370 && document.elementFromPoint(...k.s)?.tagName === 'CANVAS'); });
    await p.touchscreen.tap(...c.s); await w(2000); const d = await p.evaluate(() => { const u = window.G.g.battleV.cur; return u.x + ' ' + u.y; }); if (d !== c.x + ' ' + c.y) no(`tocco su ${c.x} ${c.y}, va a ${d}`);
    await p.tap('#vista'); await w(1500); const f = await st(); if (Math.abs(f.casella - a.casella) > 1.5) no('la visuale normale non torna'); await p.setViewportSize({ width: 860, height: 412 }); await w(300); if (await p.locator('#vista').isVisible()) no('in orizzontale il pulsante non serve');
    // Lampi di luce: la scelta nelle Opzioni vale davvero, e due lampi attaccati fanno un lampo solo
    const la = await p.evaluate(async () => { const { opts } = await import('/src/state.js'), g = window.G.g, P = g.r.post, R = []; for (const k of [1, .3, 0]) { opts.lampi = k; g.lampoT = -1e4; P.flash = 0; g.flash(); R.push(+P.flash.toFixed(2)); } opts.lampi = 1; g.lampoT = -1e4; g.flash(); P.flash = 0; g.flash(); R.push(P.flash); return R.join(); }); if (la !== '0.8,0.24,0,0') no('lampi: ' + la);
    console.log(`${g3 ? '3D' : '2D'}: caselle da ${Math.round(a.casella)} a ${Math.round(v.casella)} pixel`); await p.close();
  };
  await Promise.all([1, 0].map(g3 => giro(g3).catch(e => err.push(e.message)))); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
