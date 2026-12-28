// Prova dei primi passi (src/passi.js): chi comincia e resta fermo vede come si cammina e a che cosa serve Azione; chi lo fa da solo, o giocava già, non vede niente.
// Uso: python3 -m http.server 8123 & node test/passi.cjs [cartella per le foto]
const { chromium } = require('playwright'), foto = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), err = [];
  for (const [w, h] of [[412, 860], [360, 640], [860, 390]]) {
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true }), p = await c.newPage(), n = `${w}x${h}: `, no = (v, t) => { if (!v) err.push(n + t); }; p.setDefaultTimeout(20000); p.on('pageerror', e => err.push(n + e.message));
    if (foto) await p.route('**/src/main.js*', async r => { const q = await r.fetch(); await r.fulfill({ response: q, body: (await q.text()).replace("if (location.hash !== '#prova') { title(); requestAnimationFrame", "{ if (location.hash !== '#prova') title(); requestAnimationFrame") }); });
    await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); await p.waitForFunction(() => !document.querySelector('#carica'), null, { timeout: 60000 });
    const entra = q => p.evaluate(async q => { const st = window.st = await import('/src/state.js'), { g } = window.G; delete st.opts.impara; delete st.opts.guida; Object.assign(st.opts, q); st.newGame(); st.addMember('aren', 1); st.S.party = ['aren']; st.S.obj = 'Presentati alla capitana Ilaria, nel palazzo a nord'; g.mode = 'world'; await g.world.enter('forte', 20, 22, 'down', true); g.world.lock = 0; g.fd = null; g.r.post.fade[3] = 0; window.G.ui.showHud(true); }, q);
    if (!foto) await p.evaluate(() => { setInterval(() => window.G.g.tick(.05), 50); });
    const vede = () => p.evaluate(() => document.querySelector('#passi')?.textContent || ''), scatta = k => foto && p.screenshot({ path: `${foto}/passi${w}_${k}.png` });
    // 1. Chi resta fermo
    await entra({}); no(!await vede(), 'il suggerimento esce subito'); await p.waitForFunction(() => document.querySelector('#passi.cammina')); no(/trascina/.test(await vede()), 'non dice di trascinare'); await p.waitForTimeout(500); await scatta('cammina');
    const pulito = () => p.evaluate(() => { const r = document.querySelector('#passi').getBoundingClientRect(), q = s => document.querySelector(s).getBoundingClientRect(), tocca = a => !(a.right <= r.x || a.x >= r.right || a.bottom <= r.y || a.y >= r.bottom); const vero = s => q(s).width > 20; return vero('#pad') && vero('#act') && vero('#ob') && r.width > 60 && r.x >= 0 && r.right <= innerWidth && r.y >= 0 && r.bottom <= innerHeight && !tocca(q('#pad')) && !tocca(q('#act')) && !tocca(q('#ob')); }); no(await pulito(), 'copre qualcosa o esce dallo schermo');
    // Si cammina davvero, col dito sopra il suggerimento: non deve fermarlo
    const trascina = async (dx, dy, ms) => { const B = await p.evaluate(() => { const r = document.querySelector('#passi')?.getBoundingClientRect(); return r ? [r.x + r.width / 2, r.y + r.height / 2] : [innerWidth * .4, innerHeight * .6]; }), s = await c.newCDPSession(p), t = (type, x, y) => s.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }); await t('touchStart', ...B); await t('touchMove', B[0] + dx, B[1] + dy); await p.waitForTimeout(ms); await t('touchEnd'); };
    const x0 = await p.evaluate(() => window.G.g.world.hero.x + window.G.g.world.hero.y); for (let i = 0; i < 6 && await p.evaluate(() => !window.st.opts.impara); i++) await trascina(i % 2 ? 40 : -40, i % 3 ? 20 : -30, 700);
    no(await p.evaluate(x => window.G.g.world.hero.x + window.G.g.world.hero.y !== x, x0), 'il personaggio non si muove'); no(await p.evaluate(() => window.st.opts.impara === 1), 'camminare non basta'); no(!await p.evaluate(() => document.querySelector('#passi.cammina')), 'il suggerimento resta');
    // 2. Azione: lontano da tutto non se ne parla, vicino a qualcuno sì, e usandola finisce
    const e = await p.evaluate(() => { const W = window.G.g.world, q = W.ents.find(e => e.talk && !e.fol && !e.hidden && !e.foe); q.wander = 0; q.mv = false; for (const [dx, dy, d, f] of [[0, 26, 'up'], [-26, 0, 'side', false], [26, 0, 'side', true], [0, -26, 'down']]) if (W.free(q.x + dx, q.y + dy, W.hero)) { Object.assign(W.hero, { x: q.x + dx, y: q.y + dy, dir: d, flip: !!f }); W.snap(); return q.look; } return ''; });
    no(e, 'nessuno con cui parlare'); await p.waitForFunction(() => document.querySelector('#passi.azione')); await p.waitForTimeout(500); no(await pulito(), 'quello di Azione copre qualcosa'); await scatta('azione');
    await p.tap('#act'); await p.waitForFunction(() => window.st.opts.impara === 2); no(!await vede(), 'resta dopo aver usato Azione'); no(await p.evaluate(() => { const o = JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k => /opzioni/.test(k)))); return o.impara === 2; }), 'non è salvato');
    // 3. Chi giocava già, e chi cammina subito
    await p.evaluate(() => { for (let i = 0; i < 30; i++) window.G.ui.adv?.(); }); await entra({ guida: 1 }); await p.waitForTimeout(2200); no(!await vede(), 'compare a chi giocava già');
    await c.close();
  }
  await b.close(); if (err.length) { console.log('PROBLEMI\n' + err.join('\n')); process.exit(1); } console.log('Primi passi a posto su tre schermi');
})();
