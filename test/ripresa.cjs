// Prova della ripresa: dopo uno scontro vinto, un forziere o l'app messa via, la partita salvata è quella del momento, sul posto.
// Uso: python3 -m http.server 8123 & node test/ripresa.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const err = await p.evaluate(async () => {
    const { g, S } = window.G, st = await import('/src/state.js'), W = g.world, err = [], letto = () => st.peek('auto'), qui = n => { const d = letto(); if (!d || Math.hypot(d.x - (W.hero.x / 24 - .5), d.y - (W.hero.y / 24 - .8)) > .1 || d.map !== W.map) err.push(n + ': posto sbagliato'); return d; };
    st.newGame(); for (const k of ['aren', 'nives']) st.addMember(k, 3); Object.assign(S.flags, { missione: true, partenza: true, boscoVisto: true }); g.mode = 'world'; W.lock = 0; W.enter('bosco', 8, 1.6, 'down');
    for (let i = 0; i < 60 && W.lock; i++) await new Promise(r => setTimeout(r, 50)); W.lock = 0;
    g.battle = async () => { S.gold += 77; return 'win'; }; const lupo = W.ents.find(e => e.foe), ch = lupo.key; W.hero.x = lupo.x; W.hero.y = lupo.y + 10; const oro = S.gold; await W.meet(lupo); let d = qui('scontro'); if (!d.foes[ch] || d.gold !== oro + 77) err.push('lo scontro vinto non resta');
    const f = W.stage.props.find(q => q.o?.id === 'chb1'); W.hero.x = f.x; W.hero.y = f.y + 20; await W.run(f.act.run); d = qui('forziere'); if (!d.chests.b1) err.push('il forziere non resta');
    W.hero.x += 30; g.fissa(); qui('app in secondo piano'); const prima = JSON.stringify(letto()); W.lock = 1; W.hero.x += 40; g.fissa(); if (JSON.stringify(letto()) !== prima) err.push('salva a metà di una scena'); W.lock = 0;
    g.mode = 'battle'; g.fissa(); if (JSON.stringify(letto()) !== prima) err.push('salva a metà di uno scontro'); return err;
  });
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Tutto a posto'); await b.close(); process.exit(bad || err.length ? 1 : 0);
})();
