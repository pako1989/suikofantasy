// Prova del pulsante Auto: il gruppo combatte da solo fino in fondo, non usa oggetti, si ferma quando qualcuno è in pericolo, contro i capi parte spento.
// Uso: python3 -m http.server 8123 & node test/auto.cjs [cartella per le schermate]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), err = [], dir = process.argv[2];
  const apri = async (nome, scontro, lv, prima = '') => {
    const p = await b.newPage({ viewport: { width: 412, height: 860 }, hasTouch: true, isMobile: true }), no = t => err.push(`${nome}: ${t}`); p.on('pageerror', e => no(e.stack));
    await p.route('**/src/main.js*', async r => { const q = await r.fetch(), t = await q.text(), n = t.replace("if (location.hash !== '#prova') { title(); requestAnimationFrame", "{ if (location.hash !== '#prova') title(); requestAnimationFrame"); if (n === t) no('ciclo di gioco non trovato in main.js'); await r.fulfill({ response: q, body: n }); });
    await p.addInitScript(() => localStorage.setItem('suikofantasy.opzioni', JSON.stringify({ g3: 0, q: 1, vel: 2, anim: 0, auto: 1 }))); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
    await p.evaluate(async ([scontro, lv, prima]) => { const { g, S } = window.G, st = await import('/src/state.js'); st.newGame(); for (const k of ['aren', 'nives', 'brando', 'latta']) st.addMember(k, lv); st.healAll(); S.items = { pozione: 5, sale: 2 }; S.flags.nota_intenti = S.flags.nota_auto = 1; if (prima) for (const k of S.party) S.roster[k].pv = 6; g.mode = 'world'; g.world.enter('ponteluce', 22, 18, 'down', true); const c = S.gold; g.battle(scontro, { story: 1 }).then(r => { window.esito = { r, items: JSON.stringify(S.items), corone: S.gold - c }; }); }, [scontro, lv, prima]);
    await p.waitForFunction(() => window.G.g.battleV?.dA, null, { timeout: 40000 }); return [p, no];
  };
  const stato = p => p.evaluate(() => { const B = window.G.g.battleV; return { auto: B.auto, comando: !!B.onTap, acceso: B.dA.classList.contains('on'), fermato: !!B.fermato }; });
  await Promise.all([
    (async () => { // da solo fino alla vittoria
      const [p, no] = await apri('comune', 'agguato', 9); let s = await stato(p); if (!s.auto || !s.acceso) no('non ricorda la scelta'); await p.waitForTimeout(2500); if (dir) await p.screenshot({ path: `${dir}/auto1.png` });
      await p.waitForSelector('#esito', { timeout: 60000 }); if (dir) await p.screenshot({ path: `${dir}/auto2.png` }); const t = await p.locator('#esito').innerText(); if (!/Ben fatto: .*nessuno a terra/.test(t)) no('meriti: ' + t); await p.waitForTimeout(700); await p.locator('#esito .pri').click();
      await p.waitForFunction('window.esito', null, { timeout: 20000 }); const e = await p.evaluate('window.esito'), I = JSON.parse(e.items); if (e.r !== 'win' || I.pozione < 5 || I.sale < 2) no(JSON.stringify(e)); console.log('comune:', JSON.stringify(e)); await p.close();
    })(),
    (async () => { // contro un capo: spento, poi acceso mentre si sceglie, poi di nuovo spento
      const [p, no] = await apri('capo', 'custode', 14); if ((await stato(p)).auto) no('contro un capo parte acceso'); await p.waitForFunction(() => window.G.g.battleV.onTap, null, { timeout: 40000 }); if (dir) await p.screenshot({ path: `${dir}/auto3.png` });
      const n = await p.evaluate(() => window.G.g.battleV.core.turn); await p.tap('#auto'); await p.waitForFunction(n => window.G.g.battleV.core.turn > n + 3, n, { timeout: 40000 }); if (!(await stato(p)).acceso) no('non si accende'); await p.tap('#auto'); await p.waitForFunction(() => window.G.g.battleV.onTap, null, { timeout: 40000 }); if ((await stato(p)).auto) no('non si spegne'); console.log('capo: acceso e spento a metà scontro');
      const altezza = await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), a = r('#auto'), v = r('#vista'); return a.top >= v.bottom && a.right <= innerWidth && a.height >= 42; }); if (!altezza) no('pulsante coperto o piccolo'); await p.close();
    })(),
    (async () => { // chi è in pericolo ferma l'Auto una volta sola
      const [p, no] = await apri('pericolo', 'agguato', 9, 'x'); await p.waitForFunction(() => window.G.g.battleV.onTap, null, { timeout: 40000 }); let s = await stato(p); if (s.auto || !s.fermato) no('non si ferma'); await p.tap('#auto'); await p.waitForTimeout(1500); s = await stato(p); if (!s.auto) no('non riparte'); console.log('pericolo: si ferma e riparte'); await p.close();
    })(),
  ]);
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Tutto a posto'); await b.close(); process.exit(err.length ? 1 : 0);
})();
