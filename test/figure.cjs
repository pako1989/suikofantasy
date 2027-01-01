// Prova dei personaggi in stile anime: tutte le pose di tutte le schede, il cambio a partita in corso, 3D e 2D, zona piena.
// Uso, con un server locale sulla porta 8123: node test/figure.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 300, height: 480 } }), err = [];
  p.on('pageerror', e => err.push(e.message)); p.on('console', m => { if (/INVALID|Feedback/.test(m.text()) || m.type() === 'error') err.push(m.text().slice(0, 200)); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { g } = window.G, st = await import('/src/state.js'), { LOOKS } = await import('/src/data/looks.js'), A = g.atlas, no = [], POSE = ['down0', 'down1', 'down2', 'down3', 'up0', 'up1', 'up2', 'side0', 'side1', 'side2', 'side3', 'idle', 'idle2', 'wind', 'hit', 'cast', 'hurt', 'sit', 'sitc', 'panca', 'pancac'];
    st.newGame(); g.mode = 'world'; g.world.lock = 0; g.world.enter('ponteluce', 14, 14, 'down', true); const gira = () => { g.tick(1 / 30, true); g.tick(1 / 30, true); }; gira(); const classico = A.vivo('aren:down0');
    st.opts.figure = 1; await g.figure(); gira(); const r0 = () => A.usato; let n = 0, pieni = 0, tardi = 0; for (const k in LOOKS) for (const f of POSE) { let e = A.vivo(k + ':' + f); if (A.pieno) { pieni++; A.frame(); e = A.vivo(k + ':' + f); } n++; if (!e?.tw) no.push(k + ':' + f); else if (e.w < 9 || e.h < (/^sit|spento|^panca/.test(f) ? 26 : 34) || e.ay < (/^sit|spento|^panca/.test(f) ? 24 : 30)) no.push('misure ' + k + ':' + f); }
    gira(); st.opts.g3 = 0; await g.grafica(); gira(); if (!A.vivo('aren:down0').tw) no.push('2D'); st.opts.figure = 0; await g.figure(); gira(); const e = A.vivo('aren:down0'); if (e.tw || e.w !== classico.w || e.h !== classico.h) no.push('ritorno');
    let c = 0; for (const k in LOOKS) for (const f of POSE) if (f !== 'up3') { A.frame(); const q = A.vivo(k + ':' + f); if (!q || q.tw || q.h < 20) no.push('classico ' + k + ':' + f); c++; } if (r0() > A.sh * .75) no.push('foglio quasi pieno: ' + r0() + ' righe fisse su ' + A.sh); st.opts.figure = 1; await g.figure(); st.opts.g3 = 1; await g.grafica(); gira(); { const P = await import('/src/art/portraits.js'), c = document.createElement('canvas'); for (const k in LOOKS) if (!LOOKS[k].cre) try { P.drawPortrait(k, 'n', c, .25); } catch (e) { no.push('ritratto classico di ' + k + ': ' + e.message); } } return { n, pieni, no };
  });
  console.log(r.n, 'figure, zona riempita', r.pieni, 'volte'); err.push(...r.no); console.log(err.length ? 'PROBLEMI:\n' + err.join('\n') : 'Tutto a posto'); await b.close(); process.exit(err.length ? 1 : 0);
})();
